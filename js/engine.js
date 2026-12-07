/**
 * ============================================================================
 * 全科通用出卷引擎、私中 A/B 卷過濾器、題組排布、變形題生成 & 多科等價批改引擎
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

  function finalizeQuestionInstance(rawQ, uniqueSuffix, subject) {
    const q = {
      ...rawQ,
      subject: rawQ.subject || subject || 'math',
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

  function getStaticBank(subject, semester) {
    if (NS.QUESTION_BANKS?.[subject]?.[semester]?.staticBank) {
      return NS.QUESTION_BANKS[subject][semester].staticBank;
    }
    if (subject === 'math') {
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
    return [];
  }

  function getDynamicTemplates(subject, semester) {
    if (NS.QUESTION_BANKS?.[subject]?.[semester]?.dynamicTemplates) {
      return NS.QUESTION_BANKS[subject][semester].dynamicTemplates;
    }
    if (subject === 'math') {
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
    return {};
  }

  /**
   * 統一熟練度讀寫 key（數學相容舊版純 conceptTag，他科使用 subject::conceptTag 避免撞名）
   */
  NS.makeMasteryKey = function (subject, conceptTag) {
    return subject === 'math' ? conceptTag : `${subject}::${conceptTag}`;
  };

  NS.readMasteryScore = function (masteryMap, subject, conceptTag) {
    if (!masteryMap) return undefined;
    const key = NS.makeMasteryKey(subject, conceptTag);
    if (typeof masteryMap[key] === 'number') return masteryMap[key];
    if (subject === 'math' && typeof masteryMap[`math::${conceptTag}`] === 'number') {
      return masteryMap[`math::${conceptTag}`];
    }
    return undefined;
  };

  /**
   * 建立候選題池（私立國中嚴格過濾排除 tier === 'C'）
   */
  function buildCandidatePool(subject, semester, targetConcepts, schoolType, poolSizePerTemplate = 6) {
    const isPrivate = schoolType === '私立國中';
    const staticBank = getStaticBank(subject, semester).filter(
      q => targetConcepts.includes(q.conceptTag) && (!isPrivate || q.tier !== 'C')
    );

    const dynamicMap = getDynamicTemplates(subject, semester);
    const pool = [];
    const seenStems = new Set();

    staticBank.forEach((q, idx) => {
      if (!seenStems.has(q.question)) {
        seenStems.add(q.question);
        pool.push(finalizeQuestionInstance(q, `S${idx}`, subject));
      }
    });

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
            subject,
            semester,
            conceptTag: concept,
            tier: tpl.tier,
            angle: tpl.angle,
            ...body
          };
          pool.push(finalizeQuestionInstance(fullQ, `${Date.now().toString(36)}-${pool.length}`, subject));
          generated++;
        }
      });
    });

    return pool;
  }

  function computeQuestionWeight(q, subject, schoolType, masteryMap, angleCounts, conceptCounts, targetPerConcept) {
    const rawMastery = NS.readMasteryScore(masteryMap, subject, q.conceptTag);
    const masteryScore = typeof rawMastery === 'number' ? rawMastery : 65;
    let weight = 12;

    if (masteryScore < 60) {
      weight += 26;
    } else if (masteryScore < 75) {
      weight += 10;
    }

    if (schoolType === '私立國中') {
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

    const angleCount = angleCounts[q.angle] || 0;
    weight += Math.max(0, 8 - angleCount * 2);

    const cCount = conceptCounts[q.conceptTag] || 0;
    if (cCount > targetPerConcept * 1.45) {
      weight *= 0.35;
    }

    return Math.max(1, weight);
  }

  /**
   * 排序單一題型區：普通題由淺入深，同 groupId 的題組排在該區後半並保持連續
   */
  function orderSectionQuestions(list) {
    const standalone = list
      .filter(q => !q.groupId)
      .sort((a, b) => (TIER_ORDER[a.tier] ?? 1) - (TIER_ORDER[b.tier] ?? 1));

    const groupsMap = new Map();
    list
      .filter(q => !!q.groupId)
      .forEach(q => {
        if (!groupsMap.has(q.groupId)) groupsMap.set(q.groupId, []);
        groupsMap.get(q.groupId).push(q);
      });

    const grouped = [];
    groupsMap.forEach(items => {
      items.sort((a, b) => (a.groupOrder ?? 0) - (b.groupOrder ?? 0));
      grouped.push(...items);
    });

    return [...standalone, ...grouped];
  }

  /**
   * 產生 30 題模擬段考試卷（支援全科）
   */
  NS.generateExamQuestions = function ({ subject = 'math', semester, schoolType, version, scope, mastery = {} }) {
    const scopeInfo = NS.getCurriculumScope(subject, semester, version, scope);
    if (!scopeInfo) {
      throw new Error(`找不到對應課綱：${subject} / ${semester} / ${version} / ${scope}`);
    }
    const targetConcepts = scopeInfo.concepts;
    const pool = buildCandidatePool(subject, semester, targetConcepts, schoolType, 6);

    const selected = [];
    const usedStems = new Set();
    const templateCounts = {};
    const angleCounts = {};
    const conceptCounts = {};
    const targetPerConcept = FIXED_QUESTION_COUNT / targetConcepts.length;

    // 優先將題組以完整組別納入（每張試卷最多納 2 組共讀題組，貼近段考閱讀測驗手感）
    const groupBundles = new Map();
    pool.forEach(q => {
      if (q.groupId) {
        if (!groupBundles.has(q.groupId)) groupBundles.set(q.groupId, []);
        groupBundles.get(q.groupId).push(q);
      }
    });
    const shuffledGroupIds = shuffleArray(Array.from(groupBundles.keys()));
    const maxGroups = subject === 'chinese' ? 3 : 2;
    let groupsAdded = 0;
    for (const gid of shuffledGroupIds) {
      if (groupsAdded >= maxGroups) break;
      const items = groupBundles.get(gid).sort((a, b) => (a.groupOrder ?? 0) - (b.groupOrder ?? 0));
      if (items.length > 0 && selected.length + items.length <= FIXED_QUESTION_COUNT) {
        items.forEach(item => {
          usedStems.add(item.question);
          const tplKey = item.templateId || item.id;
          templateCounts[tplKey] = (templateCounts[tplKey] || 0) + 1;
          angleCounts[item.angle] = (angleCounts[item.angle] || 0) + 1;
          conceptCounts[item.conceptTag] = (conceptCounts[item.conceptTag] || 0) + 1;
          selected.push(item);
        });
        groupsAdded++;
      }
    }

    // 漸進式模板重複上限抽取其餘獨立題目，保證必滿 30 題不重複
    const standalonePool = pool.filter(q => !q.groupId);
    const maxTemplateLimits = [2, 3, 4, 6];

    for (const maxPerTemplate of maxTemplateLimits) {
      while (selected.length < FIXED_QUESTION_COUNT) {
        const candidates = standalonePool.filter(q => {
          if (usedStems.has(q.question)) return false;
          const tplKey = q.templateId || q.id;
          return (templateCounts[tplKey] || 0) < maxPerTemplate;
        });
        if (candidates.length === 0) break;

        const weighted = candidates.map(q => ({
          question: q,
          weight: computeQuestionWeight(q, subject, schoolType, mastery, angleCounts, conceptCounts, targetPerConcept)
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

    const choiceQs = orderSectionQuestions(selected.filter(q => q.type === 'choice'));
    const fillQs = orderSectionQuestions(selected.filter(q => q.type !== 'choice'));
    const ordered = [...choiceQs, ...fillQs];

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
   * 產生同考點變形練習題（支援全科）
   */
  NS.generateVariantQuestion = function (originalQuestion, schoolType = '公立國中') {
    const subject = originalQuestion.subject || 'math';
    const semester = originalQuestion.semester;
    const concept = originalQuestion.conceptTag;
    const isPrivate = schoolType === '私立國中';
    const dynamicMap = getDynamicTemplates(subject, semester);
    const templates = (dynamicMap[concept] || []).filter(t => !isPrivate || t.tier !== 'C');

    const otherTemplates = templates.filter(t => t.templateId !== originalQuestion.templateId);
    const orderedTemplates = [
      ...shuffleArray(otherTemplates),
      ...templates.filter(t => t.templateId === originalQuestion.templateId)
    ];

    for (const tpl of orderedTemplates) {
      for (let attempt = 0; attempt < 10; attempt++) {
        const body = tpl.gen();
        if (body && body.question && body.question !== originalQuestion.question) {
          return finalizeQuestionInstance(
            {
              id: `VAR-${tpl.templateId}-${Date.now()}`,
              templateId: tpl.templateId,
              subject,
              semester,
              conceptTag: concept,
              tier: tpl.tier,
              angle: tpl.angle,
              ...body
            },
            null,
            subject
          );
        }
      }
    }

    const staticFallback = getStaticBank(subject, semester).filter(
      q => q.conceptTag === concept && q.question !== originalQuestion.question && (!isPrivate || q.tier !== 'C')
    );
    if (staticFallback.length > 0) {
      return finalizeQuestionInstance(
        staticFallback[Math.floor(Math.random() * staticFallback.length)],
        `VAR-${Date.now()}`,
        subject
      );
    }

    return finalizeQuestionInstance(originalQuestion, `RETRY-${Date.now()}`, subject);
  };

  /**
   * ============================================================================
   * 升級版多科等價答案解析與批改引擎
   * ============================================================================
   */
  NS.normalizeMathAnswer = function (raw) {
    if (raw === null || raw === undefined) return '';
    return String(raw)
      .trim()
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
      .replace(/°|度|公分|公尺|平方公分|平方公尺|平方單位|元|人|位|個|種|公克|公斤|焦耳|牛頓|瓦特|伏特|安培|歐姆|赫茲/g, '')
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

  function normalizeTextAnswer(raw) {
    if (raw === null || raw === undefined) return '';
    return String(raw)
      .trim()
      .replace(/[！-～]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
      .replace(/　/g, ' ')
      .replace(/[。，、！？?!.,'"`「」『』()（）]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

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

  function extractProductFactors(normExpr) {
    const clean = normExpr.replace(/\*/g, '');
    const factors = [];
    let i = 0;
    while (i < clean.length) {
      if (clean[i] === '(') {
        let depth = 0;
        const start = i;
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

  function extractRootList(normExpr) {
    const replaced = normExpr.replace(/或|or/g, ',');
    if (!replaced.includes(',')) return null;
    return replaced
      .split(',')
      .map(s => s.replace(/^[a-z]=/, '').trim())
      .filter(Boolean)
      .sort();
  }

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

    const uStrip = userNorm.replace(/^[a-z]=/, '');
    const vStrip = validNorm.replace(/^[a-z]=/, '');
    if (uStrip === vStrip) return true;

    const uNum = tryParseNumber(uStrip);
    const vNum = tryParseNumber(vStrip);
    if (uNum !== null && vNum !== null && Math.abs(uNum - vNum) < 1e-9) {
      return true;
    }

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

    const uFactors = extractProductFactors(uStrip);
    const vFactors = extractProductFactors(vStrip);
    if (uFactors && vFactors && uFactors.length === vFactors.length) {
      if (uFactors.every((f, idx) => f === vFactors[idx])) return true;
    }

    const uTerms = splitAdditiveTerms(uStrip);
    const vTerms = splitAdditiveTerms(vStrip);
    if (uTerms && vTerms && uTerms.length === vTerms.length) {
      if (uTerms.every((t, idx) => t === vTerms[idx])) return true;
    }

    return false;
  }

  NS.checkQuestionCorrect = function (question, userRawAns) {
    if (!userRawAns || String(userRawAns).trim() === '') return false;

    const subject = question.subject || 'math';

    if (question.type === 'choice') {
      if (subject === 'math' || subject === 'science') {
        return NS.normalizeMathAnswer(userRawAns) === NS.normalizeMathAnswer(question.answer);
      }
      return normalizeTextAnswer(userRawAns) === normalizeTextAnswer(question.answer);
    }

    const validList = Array.isArray(question.acceptedAnswers) && question.acceptedAnswers.length > 0
      ? question.acceptedAnswers
      : [question.answer];

    if (subject === 'math' || subject === 'science') {
      const userNorm = NS.normalizeMathAnswer(userRawAns);
      if (validList.some(valid => isEquivalentSingle(userNorm, NS.normalizeMathAnswer(valid)))) {
        return true;
      }
    }

    const userText = normalizeTextAnswer(userRawAns);
    return validList.some(valid => normalizeTextAnswer(valid) === userText);
  };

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

    if (/^-?\d+\/\d+$/.test(s)) {
      const neg = s.startsWith('-');
      const [num, den] = s.replace(/^-/, '').split('/');
      s = `${neg ? '-' : ''}\\frac{${num}}{${den}}`;
    }
    return s;
  };
})(window);
