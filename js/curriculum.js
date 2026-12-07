/**
 * ============================================================================
 * 台灣 108 課綱國中全科（七～九年級全六冊）課程註冊表與分級規範
 * ============================================================================
 * 主科目：國文 / 英文 / 數學 / 自然 / 歷史 / 地理 / 公民
 * 結構：NS.CURRICULUM_BY_SUBJECT[subjectId][semester][version][examScope]
 */
(function (global) {
  'use strict';

  const NS = (global.MathPractice = global.MathPractice || {});

  /**
   * 題目難度與卷別分級定義
   */
  NS.TIER_META = {
    C: { code: 'C', label: '基礎（C 卷）', shortLabel: '基礎', badgeClass: 'bg-slate-100 text-slate-600' },
    B: { code: 'B', label: '中階（B 卷）', shortLabel: '中階', badgeClass: 'bg-sky-50 text-sky-700' },
    A: { code: 'A', label: '進階（A 卷）', shortLabel: '進階', badgeClass: 'bg-indigo-50 text-indigo-700' },
    S: { code: 'S', label: '深水區（私中壓軸）', shortLabel: '壓軸', badgeClass: 'bg-amber-50 text-amber-800' }
  };

  NS.ANGLE_LABELS = {
    forward: '正向應用',
    reverse: '逆向推敲',
    concept: '觀念辨析',
    context: '情境閱讀'
  };

  NS.SEMESTER_META = {
    '七上': { grade: '7', term: 'U', shortLabel: '七上', title: '國中七年級上學期' },
    '七下': { grade: '7', term: 'D', shortLabel: '七下', title: '國中七年級下學期' },
    '八上': { grade: '8', term: 'U', shortLabel: '八上', title: '國中八年級上學期' },
    '八下': { grade: '8', term: 'D', shortLabel: '八下', title: '國中八年級下學期' },
    '九上': { grade: '9', term: 'U', shortLabel: '九上', title: '國中九年級上學期' },
    '九下': { grade: '9', term: 'D', shortLabel: '九下', title: '國中九年級下學期' }
  };

  /**
   * 七大主科目定義（直接列於主科目列）
   */
  NS.SUBJECT_ORDER = ['chinese', 'english', 'math', 'science', 'history', 'geography', 'civics'];

  NS.SUBJECTS = {
    chinese: {
      id: 'chinese',
      name: '國文',
      code: 'C',
      badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
      hasMathToolbar: false,
      choiceSectionTitle: '壹、單選題（字音字形、語文常識與文意理解）',
      fillSectionTitle: '貳、國字注音與成語填空題',
      fillPlaceholder: '請輸入國字、注音或成語...',
      errorReasons: ['字音字形不熟', '成語語義誤解', '文意閱讀偏差', '粗心漏看題意']
    },
    english: {
      id: 'english',
      name: '英文',
      code: 'E',
      badgeClass: 'bg-violet-50 text-violet-700 border-violet-200',
      hasMathToolbar: false,
      choiceSectionTitle: '壹、高階字彙、挑戰文法與 20% 短文閱讀問答',
      fillSectionTitle: '貳、高難度文意字彙與不規則動詞填空',
      fillPlaceholder: '請輸入英文單字或片語（不分大小寫）...',
      errorReasons: ['單字拼寫不熟', '文法時態錯誤', '句意閱讀誤解', '粗心漏看題意']
    },
    math: {
      id: 'math',
      name: '數學',
      code: 'M',
      badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      hasMathToolbar: true,
      choiceSectionTitle: '壹、選擇題',
      fillSectionTitle: '貳、填充與計算題',
      fillPlaceholder: '請輸入答案（如 3√2、-5/4、2, -3）...',
      errorReasons: ['計算粗心', '觀念不清', '公式遺忘', '題意誤解']
    },
    science: {
      id: 'science',
      name: '自然',
      code: 'N',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      hasMathToolbar: true,
      choiceSectionTitle: '壹、單選題（觀念、圖表與實驗探析）',
      fillSectionTitle: '貳、科學計算與名詞填空',
      fillPlaceholder: '請輸入數值、化學式或名詞...',
      errorReasons: ['計算粗心', '實驗原理不清', '公式定律遺忘', '圖表判讀錯誤'],
      semesterSubtitle: {
        '七上': '自然（生物）',
        '七下': '自然（生物）',
        '八上': '自然（理化）',
        '八下': '自然（理化）',
        '九上': '自然（理化＋地科）',
        '九下': '自然（理化＋地科）'
      }
    },
    history: {
      id: 'history',
      name: '歷史',
      code: 'H',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
      hasMathToolbar: false,
      choiceSectionTitle: '壹、選擇題（史實、時序與史料判讀）',
      fillSectionTitle: '貳、歷史名詞填充題',
      fillPlaceholder: '請輸入歷史名詞或朝代...',
      errorReasons: ['朝代時序混淆', '史實因果不清', '史料圖表誤判', '粗心漏看題意']
    },
    geography: {
      id: 'geography',
      name: '地理',
      code: 'G',
      badgeClass: 'bg-teal-50 text-teal-700 border-teal-200',
      hasMathToolbar: false,
      choiceSectionTitle: '壹、選擇題（區域地理與圖表判讀）',
      fillSectionTitle: '貳、地理名詞填充題',
      fillPlaceholder: '請輸入地名或地理名詞...',
      errorReasons: ['地圖空間混淆', '氣候地形觀念不清', '圖表數據誤判', '粗心漏看題意']
    },
    civics: {
      id: 'civics',
      name: '公民',
      code: 'V',
      badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
      hasMathToolbar: false,
      choiceSectionTitle: '壹、選擇題（生活情境、法政與經濟）',
      fillSectionTitle: '貳、公民觀念填充題',
      fillPlaceholder: '請輸入公民名詞...',
      errorReasons: ['法律制度觀念不清', '經濟政治名詞混淆', '情境套用錯誤', '粗心漏看題意']
    }
  };

  /**
   * 各科題庫統一註冊容器（由各科 js/questions-*.js 註冊）
   * bankMap[subjectId][semester] = { staticBank: [], dynamicTemplates: {} }
   */
  NS.CURRICULUM_BY_SUBJECT = NS.CURRICULUM_BY_SUBJECT || {};
  NS.QUESTION_BANKS = NS.QUESTION_BANKS || {};

  NS.registerSubjectCurriculum = function (subjectId, curriculumMap) {
    NS.CURRICULUM_BY_SUBJECT[subjectId] = curriculumMap;
  };

  NS.registerQuestionBank = function (subjectId, semester, staticBank, dynamicTemplates) {
    if (!NS.QUESTION_BANKS[subjectId]) NS.QUESTION_BANKS[subjectId] = {};
    if (!NS.QUESTION_BANKS[subjectId][semester]) {
      NS.QUESTION_BANKS[subjectId][semester] = {
        staticBank: [],
        dynamicTemplates: {}
      };
    }
    const bucket = NS.QUESTION_BANKS[subjectId][semester];
    if (Array.isArray(staticBank) && staticBank.length > 0) {
      bucket.staticBank = bucket.staticBank.concat(staticBank);
    }
    if (dynamicTemplates && typeof dynamicTemplates === 'object') {
      Object.entries(dynamicTemplates).forEach(([concept, list]) => {
        if (!bucket.dynamicTemplates[concept]) bucket.dynamicTemplates[concept] = [];
        bucket.dynamicTemplates[concept] = bucket.dynamicTemplates[concept].concat(list || []);
      });
    }
  };

  /**
   * 檢查某科目是否已完成題庫建置（若該科目有註冊課綱且至少有題庫，即視為 ready）
   */
  NS.isSubjectReady = function (subjectId) {
    const cur = NS.CURRICULUM_BY_SUBJECT[subjectId];
    if (!cur) return false;
    if (subjectId === 'math') return true;
    const banks = NS.QUESTION_BANKS[subjectId];
    return !!(banks && Object.keys(banks).length > 0);
  };

  NS.getSubjectDisplayName = function (subjectId, semester) {
    const meta = NS.SUBJECTS[subjectId];
    if (!meta) return '數學';
    if (semester && meta.semesterSubtitle && meta.semesterSubtitle[semester]) {
      return meta.semesterSubtitle[semester];
    }
    return meta.name;
  };

  NS.getExamCodePrefix = function (subjectId, semester) {
    const subCode = NS.SUBJECTS[subjectId]?.code || 'M';
    const sem = NS.SEMESTER_META[semester] || { grade: '8', term: 'U' };
    return `${subCode}${sem.grade}-${sem.term}`;
  };

  NS.getCurriculumScope = function (subjectId, semester, version, scope) {
    return NS.CURRICULUM_BY_SUBJECT[subjectId]?.[semester]?.[version]?.[scope] || null;
  };

  NS.getSemesterAllConcepts = function (semester, subjectId = 'math') {
    const semObj = NS.CURRICULUM_BY_SUBJECT[subjectId]?.[semester];
    if (!semObj) return [];
    const set = new Set();
    Object.values(semObj).forEach(verObj => {
      Object.values(verObj).forEach(examObj => {
        examObj.concepts.forEach(c => set.add(c));
      });
    });
    return Array.from(set);
  };

  /**
   * ==================== 數學科七～九年級 108 課綱對照表 ====================
   */
  const MATH_CURRICULUM = {
    '七上': {
      '康軒': {
        '第一次段考': {
          units: '1-1 負數與數線、1-2 整數的加減、1-3 整數的乘除與四則運算、1-4 指數記法與科學記號',
          concepts: ['負數數線與絕對值', '整數四則與指數律', '科學記號與位數']
        },
        '第二次段考': {
          units: '2-1 質因數分解、2-2 最大公因數與最小公倍數、2-3 分數的加減、2-4 分數的乘除與四則運算',
          concepts: ['質因數分解與標準分解式', '最大公因數與最小公倍數', '分數四則與指數運算']
        },
        '第三次段考': {
          units: '3-1 代數式的化簡、3-2 解一元一次方程式、3-3 應用問題',
          concepts: ['一元一次式化簡', '一元一次方程式解法', '一元一次方程式應用問題']
        }
      },
      '南一': {
        '第一次段考': {
          units: '1-1 正負數與數線、1-2 整數的加減、1-3 整數的乘除、1-4 指數記法與科學記號',
          concepts: ['負數數線與絕對值', '整數四則與指數律', '科學記號與位數']
        },
        '第二次段考': {
          units: '2-1 因數與倍數、2-2 最大公因數與最小公倍數、2-3 分數的四則運算',
          concepts: ['質因數分解與標準分解式', '最大公因數與最小公倍數', '分數四則與指數運算']
        },
        '第三次段考': {
          units: '3-1 以符號列式與化簡、3-2 一元一次方程式的列式與求解、3-3 應用問題',
          concepts: ['一元一次式化簡', '一元一次方程式解法', '一元一次方程式應用問題']
        }
      },
      '翰林': {
        '第一次段考': {
          units: '1-1 數與數線、1-2 整數的加減運算、1-3 整數的乘除與四則運算、1-4 指數記法與科學記號',
          concepts: ['負數數線與絕對值', '整數四則與指數律', '科學記號與位數']
        },
        '第二次段考': {
          units: '2-1 質因數分解、2-2 公因數與公倍數、2-3 分數的四則運算與指數律',
          concepts: ['質因數分解與標準分解式', '最大公因數與最小公倍數', '分數四則與指數運算']
        },
        '第三次段考': {
          units: '3-1 式子的運算、3-2 解一元一次方程式、3-3 應用問題',
          concepts: ['一元一次式化簡', '一元一次方程式解法', '一元一次方程式應用問題']
        }
      }
    },
    '七下': {
      '康軒': {
        '第一次段考': {
          units: '1-1 二元一次方程式、1-2 解二元一次聯立方程式、1-3 應用問題、2-1 直角坐標平面',
          concepts: ['二元一次聯立方程式', '二元一次應用問題', '直角坐標與象限']
        },
        '第二次段考': {
          units: '2-2 二元一次方程式的圖形、3-1 比例式、3-2 正比與反比',
          concepts: ['二元一次方程式圖形', '比與比例式', '正比與反比']
        },
        '第三次段考': {
          units: '4-1 認識一元一次不等式、4-2 解一元一次不等式、第5章 統計、第6章 線對稱與三視圖',
          concepts: ['一元一次不等式', '統計量與資料分析', '線對稱與幾何視圖']
        }
      },
      '南一': {
        '第一次段考': {
          units: '1-1 二元一次方程式、1-2 解二元一次聯立方程式、1-3 聯立方程式應用、2-1 平面直角坐標系',
          concepts: ['二元一次聯立方程式', '二元一次應用問題', '直角坐標與象限']
        },
        '第二次段考': {
          units: '2-2 二元一次方程式的圖形、3-1 比例式、3-2 正比與反比',
          concepts: ['二元一次方程式圖形', '比與比例式', '正比與反比']
        },
        '第三次段考': {
          units: '4-1～4-2 一元一次不等式與應用、第5章 統計圖表與資料分析、第6章 線對稱與三視圖',
          concepts: ['一元一次不等式', '統計量與資料分析', '線對稱與幾何視圖']
        }
      },
      '翰林': {
        '第一次段考': {
          units: '1-1～1-3 二元一次聯立方程式與應用、2-1 直角坐標平面',
          concepts: ['二元一次聯立方程式', '二元一次應用問題', '直角坐標與象限']
        },
        '第二次段考': {
          units: '2-2 二元一次方程式的圖形、3-1 比例式、3-2 正比與反比',
          concepts: ['二元一次方程式圖形', '比與比例式', '正比與反比']
        },
        '第三次段考': {
          units: '4-1～4-2 一元一次不等式、5-1 統計圖表與平均數中位數眾數、6-1 線對稱與三視圖',
          concepts: ['一元一次不等式', '統計量與資料分析', '線對稱與幾何視圖']
        }
      }
    },
    '八上': {
      '康軒': {
        '第一次段考': {
          units: '1-1 乘法公式、1-2 多項式的加減、1-3 多項式的乘除',
          concepts: ['乘法公式-和與差的平方', '多項式四則運算']
        },
        '第二次段考': {
          units: '2-1 平方根與近似值、2-2 根式的運算、2-3 畢氏定理、3-1 提公因式與乘法公式作因式分解',
          concepts: ['平方根與根式化簡', '畢氏定理與距離應用', '因式分解-提公因式與公式']
        },
        '第三次段考': {
          units: '3-2 十字交乘法作因式分解、4-1 因式分解解一元二次方程式、4-2 配方法與公式解、4-3 應用問題',
          concepts: ['因式分解-十字交乘法', '一元二次方程式-解法與判別式', '一元二次方程式-應用問題']
        }
      },
      '南一': {
        '第一次段考': {
          units: '1-1 乘法公式、1-2 多項式與其加減、1-3 多項式的乘除',
          concepts: ['乘法公式-和與差的平方', '多項式四則運算']
        },
        '第二次段考': {
          units: '2-1 平方根與近似值、2-2 根式的運算、2-3 畢氏定理',
          concepts: ['平方根與根式化簡', '畢氏定理與距離應用']
        },
        '第三次段考': {
          units: '3-1～3-2 因式分解、4-1～4-3 一元二次方程式與應用問題',
          concepts: ['因式分解-提公因式與公式', '因式分解-十字交乘法', '一元二次方程式-解法與判別式', '一元二次方程式-應用問題']
        }
      },
      '翰林': {
        '第一次段考': {
          units: '1-1 乘法公式、1-2 多項式加減、1-3 多項式乘除',
          concepts: ['乘法公式-和與差的平方', '多項式四則運算']
        },
        '第二次段考': {
          units: '第2章 二次方根與畢氏定理、3-1 提公因式與乘法公式作因式分解',
          concepts: ['平方根與根式化簡', '畢氏定理與距離應用', '因式分解-提公因式與公式']
        },
        '第三次段考': {
          units: '3-2 十字交乘法作因式分解、第4章 一元二次方程式與應用問題',
          concepts: ['因式分解-十字交乘法', '一元二次方程式-解法與判別式', '一元二次方程式-應用問題']
        }
      }
    },
    '八下': {
      '康軒': {
        '第一次段考': {
          units: '1-1 等差數列、1-2 等差級數、1-3 等比數列、2-1 線型函數與函數圖形',
          concepts: ['等差數列與等差中項', '等差級數求和', '線型函數與圖形']
        },
        '第二次段考': {
          units: '3-1 內角與外角、3-2 尺規作圖、3-3 三角形全等性質、3-4 中垂線與角平分線',
          concepts: ['三角形內角與外角', '三角形全等性質', '中垂線與角平分線性質']
        },
        '第三次段考': {
          units: '3-5 三角形的邊角關係、4-1 平行、4-2 平行四邊形、4-3 特殊四邊形的性質',
          concepts: ['三角形邊角關係', '平行線截角性質', '平行四邊形與特殊四邊形']
        }
      },
      '南一': {
        '第一次段考': {
          units: '1-1 等差數列、1-2 等差級數、1-3 等比數列、第2章 線型函數與其圖形',
          concepts: ['等差數列與等差中項', '等差級數求和', '線型函數與圖形']
        },
        '第二次段考': {
          units: '3-1 內角與外角、3-2 尺規作圖、3-3 三角形全等、3-4 垂直平分線與角平分線',
          concepts: ['三角形內角與外角', '三角形全等性質', '中垂線與角平分線性質']
        },
        '第三次段考': {
          units: '3-5 三角形的邊角關係、4-1 平行線、4-2 平行四邊形、4-3 特殊四邊形',
          concepts: ['三角形邊角關係', '平行線截角性質', '平行四邊形與特殊四邊形']
        }
      },
      '翰林': {
        '第一次段考': {
          units: '1-1 等差數列、1-2 等差級數、1-3 等比數列、第2章 線型函數與其圖形',
          concepts: ['等差數列與等差中項', '等差級數求和', '線型函數與圖形']
        },
        '第二次段考': {
          units: '3-1 內角與外角、3-2 尺規作圖、3-3 全等三角形、3-4 中垂線與角平分線性質',
          concepts: ['三角形內角與外角', '三角形全等性質', '中垂線與角平分線性質']
        },
        '第三次段考': {
          units: '3-5 三角形的邊角關係、4-1 平行、4-2 平行四邊形、4-3 特殊四邊形',
          concepts: ['三角形邊角關係', '平行線截角性質', '平行四邊形與特殊四邊形']
        }
      }
    },
    '九上': {
      '康軒': {
        '第一次段考': {
          units: '1-1 連比、1-2 比例線段、1-3 縮放與相似、1-4 相似三角形的應用',
          concepts: ['平行線截比例線段', '相似三角形性質與面積比', '相似形與測量應用']
        },
        '第二次段考': {
          units: '2-1 點、直線、圓之間的位置關係、2-2 圓心角、圓周角與圓內接四邊形',
          concepts: ['點線圓與切線性質', '圓心角與圓周角', '圓內接四邊形與切線綜合']
        },
        '第三次段考': {
          units: '3-1 推理證明、3-2 三角形的外心、內心與重心',
          concepts: ['三角形外心與內心', '三角形重心與面積', '幾何推理與三心綜合']
        }
      },
      '南一': {
        '第一次段考': {
          units: '1-1 連比例、1-2 比例線段、1-3 相似多邊形與相似三角形、1-4 相似三角形的應用',
          concepts: ['平行線截比例線段', '相似三角形性質與面積比', '相似形與測量應用']
        },
        '第二次段考': {
          units: '2-1 點、線、圓的關係與切線性質、2-2 圓心角、圓周角與圓內接四邊形',
          concepts: ['點線圓與切線性質', '圓心角與圓周角', '圓內接四邊形與切線綜合']
        },
        '第三次段考': {
          units: '3-1 幾何與代數推理證明、3-2 三角形的外心、內心與重心',
          concepts: ['三角形外心與內心', '三角形重心與面積', '幾何推理與三心綜合']
        }
      },
      '翰林': {
        '第一次段考': {
          units: '1-1 比例線段、1-2 縮放與相似、1-3 相似三角形的應用',
          concepts: ['平行線截比例線段', '相似三角形性質與面積比', '相似形與測量應用']
        },
        '第二次段考': {
          units: '2-1 點、直線、圓之間的位置關係、2-2 圓心角、圓周角與圓內接四邊形',
          concepts: ['點線圓與切線性質', '圓心角與圓周角', '圓內接四邊形與切線綜合']
        },
        '第三次段考': {
          units: '3-1 證明與推理、3-2 三角形的外心、內心與重心',
          concepts: ['三角形外心與內心', '三角形重心與面積', '幾何推理與三心綜合']
        }
      }
    },
    '九下': {
      '康軒': {
        '第一次段考': {
          units: '1-1 二次函數的圖形與平移、1-2 二次函數的最大值與最小值、1-3 應用問題',
          concepts: ['二次函數圖形與平移', '二次函數配方與極值', '二次函數應用問題']
        },
        '第二次段考': {
          units: '2-1 資料的分析（四分位數與盒狀圖）、2-2 機率',
          concepts: ['四分位數與盒狀圖', '機率與樹狀圖計算']
        },
        '第三次段考': {
          units: '3-1 角柱與圓柱、3-2 角錐與圓錐、九下全冊綜合演練',
          concepts: ['柱體與錐體體積表面積', '圓錐展開圖與立體應用', '九下二次函數與機率綜合']
        }
      },
      '南一': {
        '第一次段考': {
          units: '1-1 二次函數及其圖形、1-2 二次函數的配方法與極值、1-3 二次函數應用',
          concepts: ['二次函數圖形與平移', '二次函數配方與極值', '二次函數應用問題']
        },
        '第二次段考': {
          units: '2-1 四分位數與盒狀圖、2-2 機率與統計綜合',
          concepts: ['四分位數與盒狀圖', '機率與樹狀圖計算']
        },
        '第三次段考': {
          units: '3-1 空間中的立體圖形（柱體與錐體）、九下會考衝刺綜合',
          concepts: ['柱體與錐體體積表面積', '圓錐展開圖與立體應用', '九下二次函數與機率綜合']
        }
      },
      '翰林': {
        '第一次段考': {
          units: '1-1 二次函數與其圖形、1-2 二次函數的最大值與最小值',
          concepts: ['二次函數圖形與平移', '二次函數配方與極值', '二次函數應用問題']
        },
        '第二次段考': {
          units: '2-1 統計資料分析（四分位數與盒狀圖）、2-2 機率',
          concepts: ['四分位數與盒狀圖', '機率與樹狀圖計算']
        },
        '第三次段考': {
          units: '3-1 立體圖形（角柱、圓柱、角錐、圓錐）、九下全冊綜合',
          concepts: ['柱體與錐體體積表面積', '圓錐展開圖與立體應用', '九下二次函數與機率綜合']
        }
      }
    }
  };

  NS.CURRICULUM_MAP = MATH_CURRICULUM;
  NS.registerSubjectCurriculum('math', MATH_CURRICULUM);

  /**
   * 常用數學與科學格式化工具
   */
  NS.MathFmt = {
    randInt(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    pick(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    },
    gcd(a, b) {
      a = Math.abs(a);
      b = Math.abs(b);
      while (b !== 0) {
        const t = b;
        b = a % b;
        a = t;
      }
      return a || 1;
    },
    lcm(a, b) {
      return Math.abs(a * b) / this.gcd(a, b);
    },
    poly(terms) {
      const parts = [];
      terms.forEach(({ coeff, varPart }) => {
        if (coeff === 0) return;
        const absVal = Math.abs(coeff);
        const sign = coeff < 0 ? '-' : '+';
        let body = '';
        if (varPart) {
          body = absVal === 1 ? varPart : `${absVal}${varPart}`;
        } else {
          body = String(absVal);
        }
        if (parts.length === 0) {
          parts.push(coeff < 0 ? `-${body}` : body);
        } else {
          parts.push(` ${sign} ${body}`);
        }
      });
      return parts.length > 0 ? parts.join('') : '0';
    },
    radTex(coeff, inside) {
      if (coeff === 0) return '0';
      if (inside === 1) return String(coeff);
      if (coeff === 1) return `\\sqrt{${inside}}`;
      if (coeff === -1) return `-\\sqrt{${inside}}`;
      return `${coeff}\\sqrt{${inside}}`;
    },
    radAns(coeff, inside) {
      if (coeff === 0) return '0';
      if (inside === 1) return String(coeff);
      if (coeff === 1) return `√${inside}`;
      if (coeff === -1) return `-√${inside}`;
      return `${coeff}√${inside}`;
    },
    fracTex(num, den) {
      if (den < 0) {
        num = -num;
        den = -den;
      }
      const g = this.gcd(num, den);
      num /= g;
      den /= g;
      if (den === 1) return String(num);
      if (num < 0) return `-\\frac{${Math.abs(num)}}{${den}}`;
      return `\\frac{${num}}{${den}}`;
    },
    fracAns(num, den) {
      if (den < 0) {
        num = -num;
        den = -den;
      }
      const g = this.gcd(num, den);
      num /= g;
      den /= g;
      if (den === 1) return String(num);
      return `${num}/${den}`;
    },
    linearFactor(a, b) {
      return `(${this.poly([{ coeff: a, varPart: 'x' }, { coeff: b, varPart: '' }]).replace(/\s+/g, '')})`;
    }
  };
})(window);
