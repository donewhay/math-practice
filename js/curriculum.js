/**
 * ============================================================================
 * 台灣 108 課綱課程對照表與分級規範（預留七、九年級與多科目擴充層級）
 * ============================================================================
 * 結構設計：
 *   window.MathPractice.CURRICULUM[subject][grade][semester][version][examScope]
 *   目前啟用 subject = 'math', grade = '8'（八上／八下）
 */
(function (global) {
  'use strict';

  const NS = (global.MathPractice = global.MathPractice || {});

  /**
   * 題目難度與卷別分級定義：
   * - C：基礎觀念／課本例題（公立基礎、私立國中強制排除）
   * - B：中階段考常考題（B 卷主力）
   * - A：進階變化與跨觀念題（A 卷主力）
   * - S：台北升學私中深水區／段考壓軸題
   */
  NS.TIER_META = {
    C: { code: 'C', label: '基礎（C 卷）', shortLabel: '基礎', badgeClass: 'bg-slate-100 text-slate-600' },
    B: { code: 'B', label: '中階（B 卷）', shortLabel: '中階', badgeClass: 'bg-sky-50 text-sky-700' },
    A: { code: 'A', label: '進階（A 卷）', shortLabel: '進階', badgeClass: 'bg-indigo-50 text-indigo-700' },
    S: { code: 'S', label: '深水區（私中壓軸）', shortLabel: '壓軸', badgeClass: 'bg-amber-50 text-amber-800' }
  };

  /**
   * 出題切角標籤（用於控制單張試卷切角多樣性）
   */
  NS.ANGLE_LABELS = {
    forward: '正向計算',
    reverse: '逆向求參數',
    concept: '觀念辨析／找謬誤',
    context: '生活／幾何情境'
  };

  /**
   * 八年級數學 108 課綱版本對照表（康軒 / 南一 / 翰林）
   */
  NS.CURRICULUM_MAP = {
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
          units: '1-1 等差數列、1-2 等差級數、2-1 線型函數與函數圖形',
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
          units: '1-1 等差數列、1-2 等差級數、第2章 線型函數與其圖形',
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
          units: '第1章 等差數列與等差級數、第2章 線型函數與其圖形',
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
    }
  };

  /**
   * 未來擴充多科目／多年級的統一註冊介面（v1 預設註冊八年級數學）
   */
  NS.SUBJECT_REGISTRY = {
    math: {
      id: 'math',
      name: '數學',
      grades: {
        '8': {
          label: '國中八年級',
          semesters: ['八上', '八下'],
          curriculum: NS.CURRICULUM_MAP
        }
      }
    }
  };

  /**
   * 取得指定學期的所有考點列表
   */
  NS.getSemesterAllConcepts = function (semester) {
    const semObj = NS.CURRICULUM_MAP[semester];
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
   * 常用數學文字格式化工具（供各冊題庫與動態模板共用，徹底根除 +0x、+1x、-1x、重複負號）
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
    /**
     * 格式化單一多項式（例如 poly([1, -1, 0]) => "x^2 - x"）
     * terms: Array<{ coeff: number, varPart: string }>，依降冪排列
     */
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
    /**
     * 格式化最簡根式係數與被開方數（例如 rad(1, 3) => "\\sqrt{3}"，plain => "√3"）
     */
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
    /**
     * 格式化最簡分數
     */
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
    /**
     * 將線性因式 (ax + b) 格式化（無 spaces，適用於答案與題目）
     */
    linearFactor(a, b) {
      return `(${this.poly([{ coeff: a, varPart: 'x' }, { coeff: b, varPart: '' }]).replace(/\s+/g, '')})`;
    }
  };
})(window);
