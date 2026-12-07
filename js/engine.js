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
    const pool = buildCandidatePool(subject, semester, targetConcepts, schoolType, 8);

    const selected = [];
    const usedStems = new Set();
    const templateCounts = {};
    const angleCounts = {};
    const conceptCounts = {};
    const tierCounts = { C: 0, B: 0, A: 0, S: 0 };
    const targetPerConcept = FIXED_QUESTION_COUNT / targetConcepts.length;

    const addSelected = item => {
      usedStems.add(item.question);
      const tplKey = item.templateId || item.id;
      templateCounts[tplKey] = (templateCounts[tplKey] || 0) + 1;
      angleCounts[item.angle] = (angleCounts[item.angle] || 0) + 1;
      conceptCounts[item.conceptTag] = (conceptCounts[item.conceptTag] || 0) + 1;
      if (tierCounts[item.tier] !== undefined) tierCounts[item.tier]++;
      selected.push(item);
    };

    // 英文全系列強制 100% 壓軸挑戰題（S=100%）＋固定 20% 短文閱讀問答（6題＝2篇×3題）
    const isEnglishChallenge = subject === 'english';

    // 私中精準高強度配額：C=0%、中階 B≈13.3%（4題）、進階 A=50%（15題）、壓軸挑戰 S≥35%（11題）；高熟練度加碼至 S=40%（12題）
    let privateQuota = null;
    if (isEnglishChallenge) {
      privateQuota = { S: FIXED_QUESTION_COUNT, A: 0, B: 0 };
    } else if (schoolType === '私立國中') {
      const avgMastery = targetConcepts.reduce((acc, c) => {
        const s = NS.readMasteryScore(mastery, subject, c);
        return acc + (typeof s === 'number' ? s : 65);
      }, 0) / Math.max(1, targetConcepts.length);
      privateQuota = avgMastery >= 85
        ? { S: 12, A: 15, B: 3 }
        : { S: 11, A: 15, B: 4 };
    }

    // 優先將題組以完整組別納入（英文固定納 2 組共 6 題＝20% 短文閱讀問答；國文最多 3 組；他科最多 2 組）
    const groupBundles = new Map();
    pool.forEach(q => {
      if (q.groupId) {
        if (!groupBundles.has(q.groupId)) groupBundles.set(q.groupId, []);
        groupBundles.get(q.groupId).push(q);
      }
    });
    const shuffledGroupIds = shuffleArray(Array.from(groupBundles.keys()));
    const maxGroups = subject === 'chinese' ? 3 : 2;
    const usedPassages = new Set();
    let groupsAdded = 0;
    for (const gid of shuffledGroupIds) {
      if (groupsAdded >= maxGroups) break;
      const items = groupBundles.get(gid).sort((a, b) => (a.groupOrder ?? 0) - (b.groupOrder ?? 0));
      if (items.length === 0 || selected.length + items.length > FIXED_QUESTION_COUNT) continue;
      const pKey = items[0].passageTitle || gid;
      if (usedPassages.has(pKey)) continue;
      if (privateQuota) {
        const addB = items.filter(it => it.tier === 'B').length;
        if (tierCounts.B + addB > privateQuota.B) continue;
      }
      usedPassages.add(pKey);
      items.forEach(addSelected);
      groupsAdded++;
    }

    const pickWeighted = candidates => {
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
      return chosen;
    };

    const standalonePool = pool.filter(q => !q.groupId);
    const maxTemplateLimits = [2, 3, 4, 6, 8];

    if (privateQuota) {
      // 私立國中嚴格依 S(壓軸≥35%) → A(進階50%) → B(中階≤15%) 補足高強度配額
      const tierPlan = ['S', 'A', 'B'];
      for (const targetTier of tierPlan) {
        for (const maxPerTemplate of maxTemplateLimits) {
          while (tierCounts[targetTier] < privateQuota[targetTier] && selected.length < FIXED_QUESTION_COUNT) {
            const candidates = standalonePool.filter(q => {
              if (q.tier !== targetTier || usedStems.has(q.question)) return false;
              const tplKey = q.templateId || q.id;
              return (templateCounts[tplKey] || 0) < maxPerTemplate;
            });
            if (candidates.length === 0) break;
            addSelected(pickWeighted(candidates));
          }
          if (tierCounts[targetTier] >= privateQuota[targetTier] || selected.length >= FIXED_QUESTION_COUNT) break;
        }
      }
    }

    // 公立國中照權重抽取；私立國中若有剩餘空位則優先從高強度 S → A → B 遞補至滿 30 題
    const fallbackOrder = privateQuota ? ['S', 'A', 'B'] : [null];
    for (const prefTier of fallbackOrder) {
      for (const maxPerTemplate of maxTemplateLimits) {
        while (selected.length < FIXED_QUESTION_COUNT) {
          const candidates = standalonePool.filter(q => {
            if (usedStems.has(q.question)) return false;
            if (prefTier && q.tier !== prefTier) return false;
            const tplKey = q.templateId || q.id;
            return (templateCounts[tplKey] || 0) < maxPerTemplate;
          });
          if (candidates.length === 0) break;
          addSelected(pickWeighted(candidates));
        }
        if (selected.length >= FIXED_QUESTION_COUNT) break;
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

  /**
   * ============================================================================
   * 會考總複習模式（CAP）設定、跨冊／社會合科抽卷引擎與預估等第換算
   * ============================================================================
   */
  const CAP_CONFIG = {
    subjects: {
      chinese: { id: 'chinese', name: '國文', fullQuestions: 42, fullMinutes: 70, subList: ['chinese'] },
      english: { id: 'english', name: '英文', fullQuestions: 43, fullMinutes: 60, subList: ['english'] },
      math: { id: 'math', name: '數學', fullQuestions: 27, fullMinutes: 80, subList: ['math'] },
      science: { id: 'science', name: '自然', fullQuestions: 50, fullMinutes: 70, subList: ['science'] },
      social: { id: 'social', name: '社會', fullQuestions: 54, fullMinutes: 70, subList: ['history', 'geography', 'civics'] }
    },
    subjectOrder: ['chinese', 'english', 'math', 'science', 'social'],
    socialSubModes: {
      all: { id: 'all', name: '歷＋地＋公合卷（1:1:1）', subList: ['history', 'geography', 'civics'] },
      history: { id: 'history', name: '單練歷史', subList: ['history'] },
      geography: { id: 'geography', name: '單練地理', subList: ['geography'] },
      civics: { id: 'civics', name: '單練公民', subList: ['civics'] }
    },
    ranges: {
      m1: { id: 'm1', name: '第 1～2 冊（一模）', shortName: '第 1～2 冊', semesters: ['七上', '七下'] },
      m2: { id: 'm2', name: '第 1～4 冊（二模）', shortName: '第 1～4 冊', semesters: ['七上', '七下', '八上', '八下'] },
      m3: { id: 'm3', name: '第 1～5 冊（三模）', shortName: '第 1～5 冊', semesters: ['七上', '七下', '八上', '八下', '九上'] },
      all: { id: 'all', name: '全六冊總複習', shortName: '全六冊', semesters: ['七上', '七下', '八上', '八下', '九上', '九下'] },
      weak: { id: 'weak', name: '跨冊弱點爆破（<70分）', shortName: '弱點爆破', semesters: ['七上', '七下', '八上', '八下', '九上', '九下'], weakOnly: true }
    },
    formats: {
      quick30: { id: 'quick30', name: '30 題速刷', minutes: 45 },
      full: { id: 'full', name: '仿真會考全真卷' }
    },
    targets: {
      a_plus: { id: 'a_plus', name: '穩固精熟（保 A / A+）', ratios: { C: 0.05, B: 0.30, A: 0.45, S: 0.20 }, excludeC: false },
      five_a_pp: { id: 'five_a_pp', name: '5A++ 滿分衝刺', ratios: { C: 0, B: 0.133, A: 0.50, S: 0.367 }, excludeC: true }
    }
  };

  NS.CAP_CONFIG = CAP_CONFIG;

  NS.getCapExamSpec = function (capSubject, formatId) {
    const subCfg = CAP_CONFIG.subjects[capSubject] || CAP_CONFIG.subjects.math;
    if (formatId === 'full') {
      return { questionCount: subCfg.fullQuestions, minutes: subCfg.fullMinutes, label: `${subCfg.fullQuestions} 題 · ${subCfg.fullMinutes} 分鐘` };
    }
    return { questionCount: 30, minutes: 45, label: '30 題 · 45 分鐘' };
  };

  function buildCapQuotaCounts(totalCount, targetId) {
    const tCfg = CAP_CONFIG.targets[targetId] || CAP_CONFIG.targets.five_a_pp;
    if (tCfg.excludeC) {
      const s = Math.ceil(totalCount * 0.35);
      const a = Math.round(totalCount * 0.50);
      const b = Math.max(0, totalCount - s - a);
      return { C: 0, B: b, A: a, S: s };
    }
    const c = Math.max(0, Math.round(totalCount * tCfg.ratios.C));
    const s = Math.round(totalCount * tCfg.ratios.S);
    const a = Math.round(totalCount * tCfg.ratios.A);
    const b = Math.max(0, totalCount - c - a - s);
    return { C: c, B: b, A: a, S: s };
  }

  function pickCapQuestionsForSingleSubject({ subject, semesters, count, targetId, weakOnly, mastery }) {
    const tCfg = CAP_CONFIG.targets[targetId] || CAP_CONFIG.targets.five_a_pp;
    const isExcludeC = !!tCfg.excludeC;
    const pool = [];
    const seenStems = new Set();

    semesters.forEach(semester => {
      const allConcepts = NS.getSemesterAllConcepts(semester, subject);
      const semPool = buildCandidatePool(subject, semester, allConcepts, isExcludeC ? '私立國中' : '公立國中', 4);
      semPool.forEach(q => {
        if (!seenStems.has(q.question)) {
          seenStems.add(q.question);
          pool.push(q);
        }
      });
    });

    const isEnglishChallenge = subject === 'english';
    const quota = isEnglishChallenge
      ? { C: 0, B: 0, A: 0, S: count }
      : buildCapQuotaCounts(count, targetId);
    const selected = [];
    const usedStems = new Set();
    const templateCounts = {};
    const semesterCounts = {};
    const conceptCounts = {};
    const tierCounts = { C: 0, B: 0, A: 0, S: 0 };
    const targetPerSem = count / Math.max(1, semesters.length);

    const addSelected = item => {
      usedStems.add(item.question);
      const tplKey = `${item.semester}::${item.templateId || item.id}`;
      templateCounts[tplKey] = (templateCounts[tplKey] || 0) + 1;
      semesterCounts[item.semester] = (semesterCounts[item.semester] || 0) + 1;
      conceptCounts[item.conceptTag] = (conceptCounts[item.conceptTag] || 0) + 1;
      if (tierCounts[item.tier] !== undefined) tierCounts[item.tier]++;
      selected.push(item);
    };

    // 納入跨冊共讀題組（英文固定 20% 短文閱讀問答：30題=2篇6題、43題=3篇9題，並依文章標題去重避免同篇跨冊重複）
    const groupBundles = new Map();
    pool.forEach(q => {
      if (q.groupId) {
        const gKey = `${q.semester}::${q.groupId}`;
        if (!groupBundles.has(gKey)) groupBundles.set(gKey, []);
        groupBundles.get(gKey).push(q);
      }
    });
    const maxGroups = isEnglishChallenge
      ? Math.max(1, Math.round((count * 0.2) / 3))
      : (count >= 40 ? 3 : count >= 25 ? 2 : 1);
    const usedPassageTitles = new Set();
    let groupsAdded = 0;
    for (const gKey of shuffleArray(Array.from(groupBundles.keys()))) {
      if (groupsAdded >= maxGroups) break;
      const items = groupBundles.get(gKey).sort((a, b) => (a.groupOrder ?? 0) - (b.groupOrder ?? 0));
      if (items.length === 0 || selected.length + items.length > count) continue;
      const pTitle = items[0].passageTitle || gKey;
      if (usedPassageTitles.has(pTitle)) continue;
      const addB = items.filter(it => it.tier === 'B').length;
      const addC = items.filter(it => it.tier === 'C').length;
      if (tierCounts.B + addB > quota.B || tierCounts.C + addC > quota.C) continue;
      usedPassageTitles.add(pTitle);
      items.forEach(addSelected);
      groupsAdded++;
    }

    const scoreCapWeight = q => {
      let w = 14;
      const mScore = NS.readMasteryScore(mastery, subject, q.conceptTag);
      if (weakOnly) {
        if (typeof mScore === 'number' && mScore < 70) w += 70;
        else if (typeof mScore === 'number' && mScore < 80) w += 20;
      } else {
        if (typeof mScore === 'number' && mScore < 60) w += 28;
        else if (typeof mScore === 'number' && mScore < 75) w += 12;
      }
      const semUsed = semesterCounts[q.semester] || 0;
      if (semUsed < targetPerSem * 0.7) w += 16;
      else if (semUsed > targetPerSem * 1.4) w *= 0.35;

      const cUsed = conceptCounts[q.conceptTag] || 0;
      if (cUsed >= 3) w *= 0.4;
      return Math.max(1, w);
    };

    const pickWeighted = candidates => {
      const weighted = candidates.map(q => ({ question: q, weight: scoreCapWeight(q) }));
      const total = weighted.reduce((sum, x) => sum + x.weight, 0);
      let r = Math.random() * total;
      for (const item of weighted) {
        r -= item.weight;
        if (r <= 0) return item.question;
      }
      return weighted[0].question;
    };

    const standalonePool = pool.filter(q => !q.groupId);
    const tierPlan = isExcludeC ? ['S', 'A', 'B'] : ['S', 'A', 'B', 'C'];
    const maxLimits = [1, 2, 3, 5, 8];

    for (const targetTier of tierPlan) {
      for (const maxPerTpl of maxLimits) {
        while (tierCounts[targetTier] < quota[targetTier] && selected.length < count) {
          const candidates = standalonePool.filter(q => {
            if (q.tier !== targetTier || usedStems.has(q.question)) return false;
            const tplKey = `${q.semester}::${q.templateId || q.id}`;
            return (templateCounts[tplKey] || 0) < maxPerTpl;
          });
          if (candidates.length === 0) break;
          addSelected(pickWeighted(candidates));
        }
        if (tierCounts[targetTier] >= quota[targetTier] || selected.length >= count) break;
      }
    }

    // 保底補足至 count 題（優先高強度 S -> A -> B -> C）
    for (const prefTier of tierPlan) {
      for (const maxPerTpl of maxLimits) {
        while (selected.length < count) {
          const candidates = standalonePool.filter(q => {
            if (q.tier !== prefTier || usedStems.has(q.question)) return false;
            const tplKey = `${q.semester}::${q.templateId || q.id}`;
            return (templateCounts[tplKey] || 0) < maxPerTpl;
          });
          if (candidates.length === 0) break;
          addSelected(pickWeighted(candidates));
        }
        if (selected.length >= count) break;
      }
      if (selected.length >= count) break;
    }

    return selected;
  }

  /**
   * 產生「會考總複習」跨冊模擬考卷（支援 5 大考科、社會三科合卷 1:1:1、30 題速刷與全真規格）
   */
  NS.generateCapExamQuestions = function ({
    capSubject = 'math',
    socialSubMode = 'all',
    rangeId = 'all',
    formatId = 'quick30',
    targetId = 'five_a_pp',
    mastery = {}
  }) {
    const subCfg = CAP_CONFIG.subjects[capSubject] || CAP_CONFIG.subjects.math;
    const rangeCfg = CAP_CONFIG.ranges[rangeId] || CAP_CONFIG.ranges.all;
    const spec = NS.getCapExamSpec(capSubject, formatId);
    const totalCount = spec.questionCount;

    let subList = subCfg.subList;
    if (capSubject === 'social') {
      subList = (CAP_CONFIG.socialSubModes[socialSubMode] || CAP_CONFIG.socialSubModes.all).subList;
    }

    const allSelected = [];
    if (subList.length === 1) {
      allSelected.push(
        ...pickCapQuestionsForSingleSubject({
          subject: subList[0],
          semesters: rangeCfg.semesters,
          count: totalCount,
          targetId,
          weakOnly: !!rangeCfg.weakOnly,
          mastery
        })
      );
    } else {
      // 社會合科：歷史、地理、公民嚴格 1:1:1 分配題數
      const base = Math.floor(totalCount / subList.length);
      let rem = totalCount - base * subList.length;
      subList.forEach(sub => {
        const subCount = base + (rem > 0 ? 1 : 0);
        if (rem > 0) rem--;
        allSelected.push(
          ...pickCapQuestionsForSingleSubject({
            subject: sub,
            semesters: rangeCfg.semesters,
            count: subCount,
            targetId,
            weakOnly: !!rangeCfg.weakOnly,
            mastery
          })
        );
      });
    }

    const choiceQs = orderSectionQuestions(allSelected.filter(q => q.type === 'choice'));
    const fillQs = orderSectionQuestions(allSelected.filter(q => q.type !== 'choice'));
    const ordered = [...choiceQs, ...fillQs];

    const tierSummary = { C: 0, B: 0, A: 0, S: 0 };
    const conceptCounts = {};
    const semesterCounts = {};
    const subCounts = {};
    ordered.forEach(q => {
      if (tierSummary[q.tier] !== undefined) tierSummary[q.tier]++;
      conceptCounts[q.conceptTag] = (conceptCounts[q.conceptTag] || 0) + 1;
      semesterCounts[q.semester] = (semesterCounts[q.semester] || 0) + 1;
      subCounts[q.subject] = (subCounts[q.subject] || 0) + 1;
    });

    return {
      questions: ordered,
      meta: {
        choiceCount: choiceQs.length,
        fillCount: fillQs.length,
        tierSummary,
        conceptCounts,
        semesterCounts,
        subCounts,
        timeLimitMinutes: spec.minutes,
        targetQuestionCount: totalCount
      }
    };
  };

  /**
   * 依台灣近年全國國中教育會考各科容錯常模換算「預估會考等第（A++ ～ C）」
   */
  NS.estimateCapGrade = function (capSubject, correctCount, totalCount) {
    const total = Math.max(1, Number(totalCount) || 30);
    const correct = Math.max(0, Math.min(total, Number(correctCount) || 0));
    const rate = correct / total;

    // 貼近台灣近年會考各科三等級四標示比例常模（國社略嚴、數自稍寬）
    const cutoffsBySub = {
      chinese: [0.94, 0.89, 0.84, 0.75, 0.63, 0.42],
      english: [0.95, 0.90, 0.84, 0.74, 0.60, 0.38],
      math: [0.92, 0.86, 0.80, 0.68, 0.55, 0.38],
      science: [0.92, 0.86, 0.80, 0.68, 0.54, 0.36],
      social: [0.94, 0.89, 0.84, 0.73, 0.60, 0.38]
    };
    const cutoffs = cutoffsBySub[capSubject] || cutoffsBySub.social;
    const grades = [
      { grade: 'A++', label: '精熟最高標', badgeClass: 'bg-amber-500 text-white border-amber-600' },
      { grade: 'A+', label: '精熟前段', badgeClass: 'bg-emerald-600 text-white border-emerald-700' },
      { grade: 'A', label: '精熟門檻', badgeClass: 'bg-teal-600 text-white border-teal-700' },
      { grade: 'B++', label: '基礎高標', badgeClass: 'bg-sky-600 text-white border-sky-700' },
      { grade: 'B+', label: '基礎中上', badgeClass: 'bg-slate-600 text-white border-slate-700' },
      { grade: 'B', label: '基礎達標', badgeClass: 'bg-stone-500 text-white border-stone-600' },
      { grade: 'C', label: '待加強', badgeClass: 'bg-rose-600 text-white border-rose-700' }
    ];

    let idx = grades.length - 1;
    for (let i = 0; i < cutoffs.length; i++) {
      if (rate >= cutoffs[i]) {
        idx = i;
        break;
      }
    }

    const picked = grades[idx];
    const aPlusPlusNeed = Math.ceil(total * cutoffs[0]);
    let toNextMessage = '已達全國會考 A++ 滿級分門檻，請保持手感和審題細心度！';
    if (idx > 0) {
      const nextCutoff = cutoffs[idx - 1];
      const nextNeed = Math.ceil(total * nextCutoff);
      const diffNext = Math.max(1, nextNeed - correct);
      const diffTop = Math.max(1, aPlusPlusNeed - correct);
      toNextMessage =
        idx === 1
          ? `距離 A++ 滿級分僅差 ${diffTop} 題，訂正下方弱項就能穩拿 A++！`
          : `距離升級「${grades[idx - 1].grade}」差 ${diffNext} 題（距 A++ 差 ${diffTop} 題）。`;
    }

    return {
      ...picked,
      correct,
      total,
      ratePct: Math.round(rate * 100),
      toNextMessage
    };
  };
})(window);
