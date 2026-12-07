/**
 * ============================================================================
 * 核心出卷引擎、私中 A/B 卷過濾器、同考點變形題生成 & 數學等價答案批改引擎
 * ============================================================================
 */
(function (global) {
  'use strict';

  const NS = (global.MathPractice = global.MathPractice || {});

  const FIXED_QUESTION_COUNT = 30;
  const FIXED_TIME_MINUTES = 45;
  const TIER_ORDER = { C: 0, B: 1, A: 2, S: 3 };

  NS.FIXED_QUESTION_COUNT = FIXED_QUESTION_COUNT;
  NS.FIXED_TIME_MINUTES = FIXED_TIME_MINUTES;

  /**
   * Fisher-Yates 洗牌演算法（用於確保所有選擇題答案均勻隨機分布在 A/B/C/D）
   */
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  /**
   * 安全複製題目並打亂選擇題選項
   */
  function finalizeQuestionInstance(rawQ, uniqueSuffix) {
    const q = {
      ...rawQ,
      id: uniqueSuffix ? `${rawQ.templateId || rawQ.id}-${uniqueSuffix}` : rawQ.id
    };
    if (q.type === 'choice' && Array.isArray(q.options)) {
      q.options = shuffleArray(q.options);
    }
    if (Array.isArray(q.acceptedAnswers)) {
      q.acceptedAnswers = q.acceptedAnswers.slice();
    }
    return q;
  }

  function getStaticBankBySemester(semester) {
    const map = {
      '七上': NS.STATIC_BANK_7A,
      '七下': NS.STATIC_BANK_7B,
      '八上': NS.STATIC_BANK_8A,
      '八下': NS.STATIC_BANK_8B,
      '九上': NS.STATIC_BANK_9A,
      '九下': NS.STATIC_BANK_9B
    };
    return map[semester] || [];
  }

  function getDynamicTemplatesBySemester(semester) {
    const map = {
      '七上': NS.DYNAMIC_TEMPLATES_7A,
      '七下': NS.DYNAMIC_TEMPLATES_7B,
      '八上': NS.DYNAMIC_TEMPLATES_8A,
      '八下': NS.DYNAMIC_TEMPLATES_8B,
      '九上': NS.DYNAMIC_TEMPLATES_9A,
      '九下': NS.DYNAMIC_TEMPLATES_9B
    };
    return map[semester] || {};
  }

  /**
   * 根據目標考點與學校類型生成候選題池
   * 私立國中模式：嚴格過濾排除 tier === 'C'（C 卷基礎題）
   */
  function buildCandidatePool(semester, targetConcepts, schoolType, poolSizePerTemplate = 4) {
    const isPrivate = schoolType === '私立國中';
    const staticBank = getStaticBankBySemester(semester).filter(
      q => targetConcepts.includes(q.conceptTag) && (!isPrivate || q.tier !== 'C')
    );

    const dynamicMap = getDynamicTemplatesBySemester(semester);
    const pool = [];
    const seenStems = new Set();

    // 1. 加入靜態題
    staticBank.forEach((q, idx) => {
      if (!seenStems.has(q.question)) {
        seenStems.add(q.question);
        pool.push(finalizeQuestionInstance(q, `S${idx}`));
      }
    });

    // 2. 依各考點的所有合規動態模板生成足夠多樣化的候選實例
    targetConcepts.forEach(concept => {
      const templates = (dynamicMap[concept] || []).filter(t => !isPrivate || t.tier !== 'C');
      templates.forEach(tpl => {
        let generated = 0;
        let attempts = 0;
        while (generated < poolSizePerTemplate && attempts < poolSizePerTemplate * 8) {
          attempts++;
          const body = tpl.gen();
          if (!body || !body.question || seenStems.has(body.question)) continue;
          seenStems.add(body.question);
          const fullQ = {
            id: `${tpl.templateId}-${Date.now()}-${generated}`,
            templateId: tpl.templateId,
            semester,
            conceptTag: concept,
            tier: tpl.tier,
            angle: tpl.angle,
            ...body
          };
          pool.push(finalizeQuestionInstance(fullQ, `${Date.now().toString(36)}-${pool.length}`));
          generated++;
        }
      });
    });

    return pool;
  }

  /**
   * 計算單題在滾動式配題中的抽樣權重
   */
  function computeQuestionWeight(q, schoolType, masteryMap, angleCounts, conceptCounts, targetPerConcept) {
    const masteryScore = typeof masteryMap[q.conceptTag] === 'number' ? masteryMap[q.conceptTag] : 65;
    let weight = 12;

    // 1. 滾動式弱點加權（低熟練度大幅拉高比重）
    if (masteryScore < 60) {
      weight += 26;
    } else if (masteryScore < 75) {
      weight += 10;
    }

    // 2. 依公／私中與熟練度調配難度（C / B / A / S）
    if (schoolType === '私立國中') {
      // 私立國中已排除 C 卷，依熟練度調配 B / A / S（台北升學私中強度）
      if (masteryScore < 60) {
        if (q.tier === 'B') weight += 18;
        if (q.tier === 'A') weight += 10;
        if (q.tier === 'S') weight += 2;
      } else if (masteryScore >= 85) {
        if (q.tier === 'S') weight += 22;
        if (q.tier === 'A') weight += 16;
        if (q.tier === 'B') weight -= 4;
      } else {
        if (q.tier === 'A') weight += 18;
        if (q.tier === 'B') weight += 12;
        if (q.tier === 'S') weight += 10;
      }
    } else {
      // 公立國中：依熟練度動態調整 C / B / A / S 比例
      if (masteryScore < 60) {
        if (q.tier === 'C') weight += 18;
        if (q.tier === 'B') weight += 14;
        if (q.tier === 'A') weight -= 3;
        if (q.tier === 'S') weight -= 8;
      } else if (masteryScore >= 85) {
        if (q.tier === 'A') weight += 16;
        if (q.tier === 'S') weight += 14;
        if (q.tier === 'B') weight += 6;
        if (q.tier === 'C') weight -= 8;
      } else {
        if (q.tier === 'B') weight += 14;
        if (q.tier === 'A') weight += 10;
        if (q.tier === 'C') weight += 6;
        if (q.tier === 'S') weight -= 3;
      }
    }

    // 3. 切角多樣性補償（尚未出現或出現較少的切角加權）
    const angleCount = angleCounts[q.angle] || 0;
    weight += Math.max(0, 8 - angleCount * 2);

    // 4. 考點均勻性防呆（避免單一考點佔滿整份卷子，仍保留弱點傾向）
    const cCount = conceptCounts[q.conceptTag] || 0;
    if (cCount > targetPerConcept * 1.45) {
      weight *= 0.35;
    }

    return Math.max(1, weight);
  }

  /**
   * 產生 30 題模擬段考試卷
   */
  NS.generateExamQuestions = function ({ semester, schoolType, version, scope, mastery = {} }) {
    const scopeInfo = NS.CURRICULUM_MAP[semester]?.[version]?.[scope];
    if (!scopeInfo) {
      throw new Error(`找不到對應課綱：${semester} / ${version} / ${scope}`);
    }
    const targetConcepts = scopeInfo.concepts;
    const pool = buildCandidatePool(semester, targetConcepts, schoolType, 6);

    const selected = [];
    const usedStems = new Set();
    const templateCounts = {};
    const angleCounts = {};
    const conceptCounts = {};
    const targetPerConcept = FIXED_QUESTION_COUNT / targetConcepts.length;

    // 漸進式模板重複上限：優先每模板最多 2 題，若考點較少才放寬至 3、4 題，保證必滿 30 題
    const maxTemplateLimits = [2, 3, 4, 6];

    for (const maxPerTemplate of maxTemplateLimits) {
      while (selected.length < FIXED_QUESTION_COUNT) {
        const candidates = pool.filter(q => {
          if (usedStems.has(q.question)) return false;
          const tplKey = q.templateId || q.id;
          return (templateCounts[tplKey] || 0) < maxPerTemplate;
        });
        if (candidates.length === 0) break;

        const weighted = candidates.map(q => ({
          question: q,
          weight: computeQuestionWeight(q, schoolType, mastery, angleCounts, conceptCounts, targetPerConcept)
        }));

        const totalWeight = weighted.reduce((sum, item) => sum + item.weight, 0);
        let r = Math.random() * totalWeight;
        let chosen = weighted[0].question;
        for (const item of weighted) {
          r -= item.weight;
          if (r <= 0) {
            chosen = item.question;
            break;
          }
        }

        usedStems.add(chosen.question);
        const tplKey = chosen.templateId || chosen.id;
        templateCounts[tplKey] = (templateCounts[tplKey] || 0) + 1;
        angleCounts[chosen.angle] = (angleCounts[chosen.angle] || 0) + 1;
        conceptCounts[chosen.conceptTag] = (conceptCounts[chosen.conceptTag] || 0) + 1;
        selected.push(chosen);
      }
      if (selected.length >= FIXED_QUESTION_COUNT) break;
    }

    // 依台灣段考排版習慣排序：第一部分選擇題、第二部分填充與計算題；各部分內部由淺入深（C -> B -> A -> S）
    const choiceQs = selected
      .filter(q => q.type === 'choice')
      .sort((a, b) => (TIER_ORDER[a.tier] ?? 1) - (TIER_ORDER[b.tier] ?? 1));
    const fillQs = selected
      .filter(q => q.type !== 'choice')
      .sort((a, b) => (TIER_ORDER[a.tier] ?? 1) - (TIER_ORDER[b.tier] ?? 1));

    const ordered = [...choiceQs, ...fillQs];

    // 計算統計摘要
    const tierSummary = { C: 0, B: 0, A: 0, S: 0 };
    ordered.forEach(q => {
      if (tierSummary[q.tier] !== undefined) tierSummary[q.tier]++;
    });

    return {
      questions: ordered,
      meta: {
        choiceCount: choiceQs.length,
        fillCount: fillQs.length,
        tierSummary,
        conceptCounts
      }
    };
  };

  /**
   * 產生同考點變形練習題（供錯題訂正閉環使用）
   */
  NS.generateVariantQuestion = function (originalQuestion, schoolType = '公立國中') {
    const semester = originalQuestion.semester;
    const concept = originalQuestion.conceptTag;
    const isPrivate = schoolType === '私立國中';
    const dynamicMap = getDynamicTemplatesBySemester(semester);
    const templates = (dynamicMap[concept] || []).filter(t => !isPrivate || t.tier !== 'C');

    // 優先從同考點的不同模板抽一題，若無則用原模板重新產生不同數值
    const otherTemplates = templates.filter(t => t.templateId !== originalQuestion.templateId);
    const orderedTemplates = [...shuffleArray(otherTemplates), ...templates.filter(t => t.templateId === originalQuestion.templateId)];

    for (const tpl of orderedTemplates) {
      for (let attempt = 0; attempt < 10; attempt++) {
        const body = tpl.gen();
        if (body && body.question && body.question !== originalQuestion.question) {
          return finalizeQuestionInstance({
            id: `VAR-${tpl.templateId}-${Date.now()}`,
            templateId: tpl.templateId,
            semester,
            conceptTag: concept,
            tier: tpl.tier,
            angle: tpl.angle,
            ...body
          });
        }
      }
    }

    // 備案：從同考點靜態題庫找不同題幹
    const staticFallback = getStaticBankBySemester(semester).filter(
      q => q.conceptTag === concept && q.question !== originalQuestion.question && (!isPrivate || q.tier !== 'C')
    );
    if (staticFallback.length > 0) {
      return finalizeQuestionInstance(staticFallback[Math.floor(Math.random() * staticFallback.length)], `VAR-${Date.now()}`);
    }

    // 最終備案：重作原題（選擇題重新洗牌）
    return finalizeQuestionInstance(originalQuestion, `RETRY-${Date.now()}`);
  };

  /**
   * ============================================================================
   * 升級版數學等價答案解析與批改引擎
   * ============================================================================
   */
  NS.normalizeMathAnswer = function (raw) {
    if (raw === null || raw === undefined) return '';
    return String(raw)
      .trim()
      // 全形轉半形
      .replace(/[！-～]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
      .replace(/　/g, '')
      .replace(/（/g, '(')
      .replace(/）/g, ')')
      .replace(/，|、|；|;/g, ',')
      .replace(/－|—|–|−/g, '-')
      .replace(/＋/g, '+')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/°|度|公分|公尺|平方公分|平方公尺|平方單位|元|人|位|個|種/g, '')
      .replace(/\$/g, '')
      .replace(/\\pm|\+-/g, '±')
      .replace(/\\sqrt\{([^}]+)\}/g, '√$1')
      .replace(/sqrt\(([^)]+)\)/gi, '√$1')
      .replace(/sqrt(\d+)/gi, '√$1')
      .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1/$2')
      .replace(/\\overline\{([^}]+)\}/g, '$1')
      .replace(/\\angle/g, '∠')
      .replace(/\\triangle/g, '△')
      .replace(/\s+/g, '')
      .toLowerCase();
  };

  /**
   * 嘗試把單一純數值或分數轉成有限浮點數（例如 "-36/5" => -7.2）
   */
  function tryParseNumber(expr) {
    if (!expr) return null;
    if (/^[+-]?\d+(\.\d+)?$/.test(expr)) {
      return parseFloat(expr);
    }
    const fracMatch = expr.match(/^([+-]?\d+)\/([+-]?\d+)$/);
    if (fracMatch) {
      const den = parseFloat(fracMatch[2]);
      if (den === 0) return null;
      return parseFloat(fracMatch[1]) / den;
    }
    return null;
  }

  /**
   * 將乘積式因式分解答案展開為正規化因子陣列以支援交換律，例如：
   * "(2x-3)(x+4)" -> ["(2x-3)", "(x+4)"]
   * "(2x+3)^2"    -> ["(2x+3)", "(2x+3)"]
   */
  function extractProductFactors(normExpr) {
    const clean = normExpr.replace(/\*/g, '');
    const factors = [];
    let i = 0;
    while (i < clean.length) {
      if (clean[i] === '(') {
        let depth = 0;
        let start = i;
        while (i < clean.length) {
          if (clean[i] === '(') depth++;
          else if (clean[i] === ')') depth--;
          i++;
          if (depth === 0) break;
        }
        if (depth !== 0) return null;
        const factorStr = clean.slice(start, i);
        let power = 1;
        if (clean[i] === '^' && /\d/.test(clean[i + 1] || '')) {
          power = parseInt(clean[i + 1], 10);
          i += 2;
        }
        for (let p = 0; p < power; p++) {
          factors.push(factorStr);
        }
      } else {
        return null;
      }
    }
    return factors.length >= 2 ? factors.sort() : null;
  }

  /**
   * 拆解多根清單（支援 "2, -3"、"2或-3"、"x=2或x=-3"）
   */
  function extractRootList(normExpr) {
    const replaced = normExpr.replace(/或|or/g, ',');
    if (!replaced.includes(',')) return null;
    return replaced
      .split(',')
      .map(s => s.replace(/^[a-z]=/, '').trim())
      .filter(Boolean)
      .sort();
  }

  /**
   * 簡易加項交換律（如 2√5+2√3 與 2√3+2√5，或 x^2-3x+2 與 2-3x+x^2）
   */
  function splitAdditiveTerms(normExpr) {
    if (normExpr.includes('(') || normExpr.includes(')') || normExpr.includes(',')) return null;
    const normalized = normExpr.replace(/^\+/, '');
    const terms = normalized.match(/[+-]?[^+-]+/g);
    if (!terms || terms.length < 2) return null;
    return terms.map(t => (t.startsWith('+') || t.startsWith('-') ? t : `+${t}`)).sort();
  }

  function isEquivalentSingle(userNorm, validNorm) {
    if (!userNorm || !validNorm) return false;
    if (userNorm === validNorm) return true;

    // 去除開頭 "x=" / "a=" 等前綴再比一次
    const uStrip = userNorm.replace(/^[a-z]=/, '');
    const vStrip = validNorm.replace(/^[a-z]=/, '');
    if (uStrip === vStrip) return true;

    // 1. 數值與分數等價（如 36/5 === 7.2 === 72/10）
    const uNum = tryParseNumber(uStrip);
    const vNum = tryParseNumber(vStrip);
    if (uNum !== null && vNum !== null && Math.abs(uNum - vNum) < 1e-9) {
      return true;
    }

    // 2. 多根順序無關
    const uRoots = extractRootList(userNorm);
    const vRoots = extractRootList(validNorm);
    if (uRoots && vRoots && uRoots.length === vRoots.length) {
      const allMatch = uRoots.every((r, idx) => {
        const rn = tryParseNumber(r);
        const vn = tryParseNumber(vRoots[idx]);
        if (rn !== null && vn !== null) return Math.abs(rn - vn) < 1e-9;
        return r === vRoots[idx];
      });
      if (allMatch) return true;
    }

    // 3. 因式分解乘積交換律與次方展開
    const uFactors = extractProductFactors(uStrip);
    const vFactors = extractProductFactors(vStrip);
    if (uFactors && vFactors && uFactors.length === vFactors.length) {
      if (uFactors.every((f, idx) => f === vFactors[idx])) return true;
    }

    // 4. 加法項次交換律（例如 2√5+2√3 === 2√3+2√5）
    const uTerms = splitAdditiveTerms(uStrip);
    const vTerms = splitAdditiveTerms(vStrip);
    if (uTerms && vTerms && uTerms.length === vTerms.length) {
      if (uTerms.every((t, idx) => t === vTerms[idx])) return true;
    }

    return false;
  }

  /**
   * 判定單題作答是否正確
   */
  NS.checkQuestionCorrect = function (question, userRawAns) {
    if (!userRawAns || String(userRawAns).trim() === '') return false;

    if (question.type === 'choice') {
      return NS.normalizeMathAnswer(userRawAns) === NS.normalizeMathAnswer(question.answer);
    }

    const userNorm = NS.normalizeMathAnswer(userRawAns);
    const validList = Array.isArray(question.acceptedAnswers) && question.acceptedAnswers.length > 0
      ? question.acceptedAnswers
      : [question.answer];

    return validList.some(valid => isEquivalentSingle(userNorm, NS.normalizeMathAnswer(valid)));
  };

  /**
   * 將學生在填空題輸入的純文字即時轉為乾淨的 KaTeX 預覽字串
   */
  NS.inputToPreviewTex = function (raw) {
    if (!raw || !String(raw).trim()) return '';
    let s = String(raw)
      .trim()
      .replace(/（/g, '(')
      .replace(/）/g, ')')
      .replace(/，/g, ', ')
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/\+-/g, '\\pm ')
      .replace(/±/g, '\\pm ')
      .replace(/sqrt\(([^)]+)\)/gi, '\\sqrt{$1}')
      .replace(/√(\d+)/g, '\\sqrt{$1}')
      .replace(/√\(([^)]+)\)/g, '\\sqrt{$1}')
      .replace(/°/g, '^\\circ');

    // 簡單單一分數 a/b 轉 \frac{a}{b}
    if (/^-?\d+\/\d+$/.test(s)) {
      const neg = s.startsWith('-');
      const [num, den] = s.replace(/^-/, '').split('/');
      s = `${neg ? '-' : ''}\\frac{${num}}{${den}}`;
    }
    return s;
  };
})(window);
