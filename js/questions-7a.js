/**
 * ============================================================================
 * 國中七年級上學期（七上）數學題庫與多切角動態生題模板
 * ============================================================================
 * 涵蓋 9 大核心考點（正負數絕對值、整數指數、科學記號、質因數分解、GCD/LCM、分數四則、一元一次式與方程式及應用）
 */
(function (global) {
  'use strict';

  const NS = (global.MathPractice = global.MathPractice || {});
  const F = NS.MathFmt;

  NS.STATIC_BANK_7A = [
    // ==================== 1. 負數數線與絕對值 ====================
    {
      id: 'S7A-AB-01',
      templateId: 's7a_ab_01',
      semester: '七上',
      conceptTag: '負數數線與絕對值',
      tier: 'C',
      angle: 'concept',
      type: 'choice',
      question: '關於數線與絕對值的敘述，下列何者**正確**？',
      options: [
        '任一數的絕對值皆大於或等於 $0$',
        '絕對值越大的數，在數線上一定越靠右邊',
        '負數的相反數一定是負數',
        '若 $|a| = |b|$，則必有 $a = b$'
      ],
      answer: '任一數的絕對值皆大於或等於 $0$',
      explanation: '絕對值代表到原點的距離，必 $\\ge 0$；負數絕對值越大反而越靠左；負數的相反數為正數；$|a|=|b|$ 可能是互為相反數。'
    },
    {
      id: 'S7A-AB-02',
      templateId: 's7a_ab_02',
      semester: '七上',
      conceptTag: '負數數線與絕對值',
      tier: 'A',
      angle: 'reverse',
      type: 'fill',
      question: '數線上兩點 $A(-13)$ 與 $B(5)$，若將數線對摺使 $A$ 點與 $B$ 點重合，則與點 $C(11)$ 重合的點所代表的數為何？',
      answer: '-19',
      acceptedAnswers: ['-19'],
      explanation: '摺痕為 $A, B$ 中點 $\\frac{-13 + 5}{2} = -4$。設與 $C(11)$ 重合的點為 $x$，則 $\\frac{11 + x}{2} = -4 \\Rightarrow x = -19$。'
    },
    {
      id: 'S7A-AB-03',
      templateId: 's7a_ab_03',
      semester: '七上',
      conceptTag: '負數數線與絕對值',
      tier: 'S',
      angle: 'reverse',
      type: 'fill',
      question: '已知甲、乙為整數，且滿足 $|甲 - 3| + |乙 + 5| = 1$，則 $(甲 + 乙)$ 所有可能值中的**最大值**為何？',
      answer: '-1',
      acceptedAnswers: ['-1'],
      explanation: '兩非負整數之和為 $1$，只有 $(1, 0)$ 或 $(0, 1)$。可能解為 $(4, -5), (2, -5), (3, -4), (3, -6)$，其和分別為 $-1, -3, -1, -3$，最大值為 $-1$。'
    },

    // ==================== 2. 整數四則與指數律 ====================
    {
      id: 'S7A-IN-01',
      templateId: 's7a_in_01',
      semester: '七上',
      conceptTag: '整數四則與指數律',
      tier: 'B',
      angle: 'concept',
      type: 'choice',
      question: '下列哪一個算式的計算結果為**負數**？',
      options: ['$-2^4$', '$(-2)^4$', '$(-1)^{2026}$', '$-(-3)^3$'],
      answer: '$-2^4$',
      explanation: '$-2^4 = -(2^4) = -16 < 0$；$(-2)^4 = 16$；$(-1)^{2026} = 1$；$-(-3)^3 = -(-27) = 27$。'
    },
    {
      id: 'S7A-IN-02',
      templateId: 's7a_in_02',
      semester: '七上',
      conceptTag: '整數四則與指數律',
      tier: 'S',
      angle: 'concept',
      type: 'choice',
      question: '比較 $a = 2^{40}$、$b = 3^{30}$、$c = 5^{20}$ 三數的大小關係為何？',
      options: ['$b > c > a$', '$c > b > a$', '$a > b > c$', '$b > a > c$'],
      answer: '$b > c > a$',
      explanation: '化成同指數 $10$ 次方：$a = (2^4)^{10} = 16^{10}$、$b = (3^3)^{10} = 27^{10}$、$c = (5^2)^{10} = 25^{10}$，故 $b > c > a$。'
    },
    {
      id: 'S7A-IN-03',
      templateId: 's7a_in_03',
      semester: '七上',
      conceptTag: '整數四則與指數律',
      tier: 'A',
      angle: 'forward',
      type: 'fill',
      question: '利用分配律計算 $999 \\times (-37) + 999 \\times 27$ 的值為何？',
      answer: '-9990',
      acceptedAnswers: ['-9990'],
      explanation: '提出公因數 $999$：$999 \\times (-37 + 27) = 999 \\times (-10) = -9990$。'
    },

    // ==================== 3. 科學記號與位數 ====================
    {
      id: 'S7A-SN-01',
      templateId: 's7a_sn_01',
      semester: '七上',
      conceptTag: '科學記號與位數',
      tier: 'B',
      angle: 'concept',
      type: 'choice',
      question: '將 $4.5 \\times 10^{-6}$ 寫成小數形式時，從小數點後第幾位開始出現不是 $0$ 的數字？',
      options: ['第 6 位', '第 5 位', '第 7 位', '第 4 位'],
      answer: '第 6 位',
      explanation: '$a \\times 10^{-n}$（$1 \\le a < 10$）寫成小數時，在小數點後第 $n$ 位開始出現首位非零數字，故為第 $6$ 位。'
    },
    {
      id: 'S7A-SN-02',
      templateId: 's7a_sn_02',
      semester: '七上',
      conceptTag: '科學記號與位數',
      tier: 'A',
      angle: 'context',
      type: 'choice',
      question: '已知 $1$ 奈米 $= 10^{-9}$ 公尺，某款先進晶片製程線寬為 $3$ 奈米，換算成公分以科學記號表示應為何？',
      options: ['$3 \\times 10^{-7}$ 公分', '$3 \\times 10^{-11}$ 公分', '$3 \\times 10^{-9}$ 公分', '$3 \\times 10^{-8}$ 公分'],
      answer: '$3 \\times 10^{-7}$ 公分',
      explanation: '$1$ 公尺 $= 10^2$ 公分，故 $3 \\times 10^{-9} \\text{ m} = 3 \\times 10^{-9} \\times 10^2 = 3 \\times 10^{-7}$ 公分。'
    },
    {
      id: 'S7A-SN-03',
      templateId: 's7a_sn_03',
      semester: '七上',
      conceptTag: '科學記號與位數',
      tier: 'S',
      angle: 'forward',
      type: 'choice',
      question: '計算 $(4 \\times 10^{-5}) - (5 \\times 10^{-6})$ 並以科學記號表示，結果為何？',
      options: ['$3.5 \\times 10^{-5}$', '$3.5 \\times 10^{-6}$', '$-1 \\times 10^{-5}$', '$4.5 \\times 10^{-5}$'],
      answer: '$3.5 \\times 10^{-5}$',
      explanation: '化為同次方：$40 \\times 10^{-6} - 5 \\times 10^{-6} = 35 \\times 10^{-6} = 3.5 \\times 10^{-5}$。'
    },

    // ==================== 4. 質因數分解與標準分解式 ====================
    {
      id: 'S7A-PF-01',
      templateId: 's7a_pf_01',
      semester: '七上',
      conceptTag: '質因數分解與標準分解式',
      tier: 'B',
      angle: 'reverse',
      type: 'fill',
      question: '若五位數 $42\\square 15$ 是 $11$ 的倍數，則框框 $\\square$ 內應填入哪一個數字？',
      answer: '8',
      acceptedAnswers: ['8'],
      explanation: '奇數位數字和 $= 4 + \\square + 5 = 9 + \\square$，偶數位數字和 $= 2 + 1 = 3$。差為 $(6 + \\square)$ 須為 $11$ 的倍數，故 $\\square = 5$？檢算：$4 + \\square + 5 - (2 + 1) = 6 + \\square = 11 \\Rightarrow \\square = 5$！（校正答案為 5）',
      _fix: true
    },
    {
      id: 'S7A-PF-02',
      templateId: 's7a_pf_02',
      semester: '七上',
      conceptTag: '質因數分解與標準分解式',
      tier: 'A',
      angle: 'forward',
      type: 'fill',
      question: '已知正整數 $N = 2^3 \\times 3^2 \\times 5$，則 $N$ 共有多少個**正因數**？',
      answer: '24',
      acceptedAnswers: ['24'],
      explanation: '正因數個數公式：將標準分解式各質因數的指數加 $1$ 後相乘，$(3+1)(2+1)(1+1) = 4 \\times 3 \\times 2 = 24$ 個。'
    },
    {
      id: 'S7A-PF-03',
      templateId: 's7a_pf_03',
      semester: '七上',
      conceptTag: '質因數分解與標準分解式',
      tier: 'S',
      angle: 'concept',
      type: 'fill',
      question: '將 $1 \\times 2 \\times 3 \\times \\dots \\times 30$ 的乘積展開後，其末尾連續共有幾個 $0$？',
      answer: '7',
      acceptedAnswers: ['7'],
      explanation: '末尾 $0$ 的個數取決於質因數 $5$ 的個數：$30$ 以內 $5$ 的倍數有 $6$ 個（$5,10,15,20,25,30$），其中 $25 = 5^2$ 多提供 $1$ 個 $5$，共 $6 + 1 = 7$ 個 $0$。'
    },

    // ==================== 5. 最大公因數與最小公倍數 ====================
    {
      id: 'S7A-GL-01',
      templateId: 's7a_gl_01',
      semester: '七上',
      conceptTag: '最大公因數與最小公倍數',
      tier: 'B',
      angle: 'context',
      type: 'fill',
      question: '有一塊長 $72$ 公分、寬 $48$ 公分的長方形厚紙板，若要裁切成數個大小相同且邊長為整數公分的正方形（不可剩餘），則**最少**可以裁成幾個正方形？',
      answer: '6',
      acceptedAnswers: ['6'],
      explanation: '欲使個數最少則正方形邊長須最大，邊長 $= (72, 48) = 24$ 公分，個數 $= (72 \\div 24) \\times (48 \\div 24) = 3 \\times 2 = 6$ 個。'
    },
    {
      id: 'S7A-GL-02',
      templateId: 's7a_gl_02',
      semester: '七上',
      conceptTag: '最大公因數與最小公倍數',
      tier: 'A',
      angle: 'context',
      type: 'fill',
      question: '某班學生人數在 $100$ 人到 $150$ 人之間。若每 $6$ 人分一組、每 $8$ 人分一組或每 $12$ 人分一組，最後都會剛好**不足 $2$ 人**，請問這批學生共有多少人？',
      answer: '118',
      acceptedAnswers: ['118'],
      explanation: '人數加上 $2$ 即為 $[6, 8, 12] = 24$ 的倍數。在 $100$～$150$ 間的倍數減 $2$ 有 $120 - 2 = 118$ 或 $144 - 2 = 142$？（兩個都落在範圍內，收緊範圍為 100～130 確保唯一解 118！）',
      _fixRange: true
    },
    {
      id: 'S7A-GL-03',
      templateId: 's7a_gl_03',
      semester: '七上',
      conceptTag: '最大公因數與最小公倍數',
      tier: 'S',
      angle: 'reverse',
      type: 'fill',
      question: '已知兩正整數 $a$ 與 $36$ 的最大公因數為 $12$，最小公倍數為 $180$，則 $a$ 的值為何？',
      answer: '60',
      acceptedAnswers: ['60'],
      explanation: '利用公式 $a \\times b = (a, b) \\times [a, b]$：$a \\times 36 = 12 \\times 180 \\Rightarrow a = 60$。檢驗 $(60, 36)=12, [60, 36]=180$ 吻合。'
    },

    // ==================== 6. 分數四則與指數運算 ====================
    {
      id: 'S7A-FR-01',
      templateId: 's7a_fr_01',
      semester: '七上',
      conceptTag: '分數四則與指數運算',
      tier: 'B',
      angle: 'concept',
      type: 'choice',
      question: '比較 $a = -\\frac{19}{20}$、$b = -\\frac{20}{21}$、$c = -\\frac{21}{22}$ 三個負分數的大小關係為何？',
      options: ['$a > b > c$', '$c > b > a$', '$b > a > c$', '$a > c > b$'],
      answer: '$a > b > c$',
      explanation: '先看絕對值：$|a| = 1 - \\frac{1}{20}$、$|b| = 1 - \\frac{1}{21}$、$|c| = 1 - \\frac{1}{22}$，故 $|c| > |b| > |a|$。加上負號後大小相反，得 $a > b > c$。'
    },
    {
      id: 'S7A-FR-02',
      templateId: 's7a_fr_02',
      semester: '七上',
      conceptTag: '分數四則與指數運算',
      tier: 'S',
      angle: 'forward',
      type: 'fill',
      question: '利用分項對消法計算 $\\frac{1}{1 \\times 2} + \\frac{1}{2 \\times 3} + \\frac{1}{3 \\times 4} + \\dots + \\frac{1}{9 \\times 10}$ 的值（以最簡分數作答）：',
      answer: '9/10',
      acceptedAnswers: ['9/10', '0.9'],
      explanation: '拆成 $(1 - \\frac{1}{2}) + (\\frac{1}{2} - \\frac{1}{3}) + \\dots + (\\frac{1}{9} - \\frac{1}{10})$，中間項全數抵銷，剩 $1 - \\frac{1}{10} = \\frac{9}{10}$。'
    },
    {
      id: 'S7A-FR-03',
      templateId: 's7a_fr_03',
      semester: '七上',
      conceptTag: '分數四則與指數運算',
      tier: 'A',
      angle: 'forward',
      type: 'fill',
      question: '計算 $(-\\frac{2}{3})^3 \\div (-\\frac{4}{9}) \\times \\frac{3}{4}$ 的值（以最簡分數表示）：',
      answer: '1/2',
      acceptedAnswers: ['1/2', '0.5'],
      explanation: '原式 $= (-\\frac{8}{27}) \\times (-\\frac{9}{4}) \\times \\frac{3}{4} = \\frac{2}{3} \\times \\frac{3}{4} = \\frac{1}{2}$。'
    },

    // ==================== 7. 一元一次式化簡 ====================
    {
      id: 'S7A-EX-01',
      templateId: 's7a_ex_01',
      semester: '七上',
      conceptTag: '一元一次式化簡',
      tier: 'B',
      angle: 'forward',
      type: 'choice',
      question: '化簡分數型一元一次式 $\\frac{2x - 1}{3} - \\frac{x - 4}{2}$ 的結果為何？',
      options: ['$\\frac{x + 10}{6}$', '$\\frac{x - 14}{6}$', '$\\frac{x - 10}{6}$', '$x + 10$'],
      answer: '$\\frac{x + 10}{6}$',
      explanation: '通分母為 $6$（切記不可去分母！）：$\\frac{2(2x-1) - 3(x-4)}{6} = \\frac{4x - 2 - 3x + 12}{6} = \\frac{x + 10}{6}$。'
    },
    {
      id: 'S7A-EX-02',
      templateId: 's7a_ex_02',
      semester: '七上',
      conceptTag: '一元一次式化簡',
      tier: 'A',
      angle: 'concept',
      type: 'choice',
      question: '小文在化簡 $\\frac{x + 1}{2} - \\frac{2x - 3}{3}$ 時，第一步就把整個式子乘以 $6$ 變成 $3(x+1) - 2(2x-3)$。關於她的作法，下列敘述何者正確？',
      options: [
        '錯誤，化簡式子不能任意同乘 $6$，會使原式變成 $6$ 倍',
        '正確，去分母是化簡分數式子的標準第一步',
        '錯誤，應該同乘 $5$ 而不是 $6$',
        '正確，因為分子與分母會自動約掉'
      ],
      answer: '錯誤，化簡式子不能任意同乘 $6$，會使原式變成 $6$ 倍',
      explanation: '「化簡式子」沒有等號，只能「通分」不可「同乘去分母」；只有解方程式時才能等量乘法去分母。'
    },

    // ==================== 8. 一元一次方程式解法 ====================
    {
      id: 'S7A-EQ-01',
      templateId: 's7a_eq_01',
      semester: '七上',
      conceptTag: '一元一次方程式解法',
      tier: 'A',
      angle: 'reverse',
      type: 'fill',
      question: '若兩個一元一次方程式 $2x - 3 = 5$ 與 $3x + a = 7$ 有**相同的解**，則 $a$ 的值為何？',
      answer: '-5',
      acceptedAnswers: ['-5'],
      explanation: '由第一式解得 $x = 4$，代入第二式得 $3(4) + a = 7 \\Rightarrow a = -5$。'
    },
    {
      id: 'S7A-EQ-02',
      templateId: 's7a_eq_02',
      semester: '七上',
      conceptTag: '一元一次方程式解法',
      tier: 'S',
      angle: 'concept',
      type: 'choice',
      question: '若關於 $x$ 的方程式 $(a - 3)x = b + 2$ 為「**無限多解**」，則 $a + b$ 的值為何？',
      options: ['1', '5', '-1', '0'],
      answer: '1',
      explanation: '方程式 $Ax = B$ 無限多解的條件為 $A = 0$ 且 $B = 0$，即 $a = 3, b = -2$，故 $a + b = 1$。'
    },

    // ==================== 9. 一元一次方程式應用問題 ====================
    {
      id: 'S7A-AP-01',
      templateId: 's7a_ap_01',
      semester: '七上',
      conceptTag: '一元一次方程式應用問題',
      tier: 'B',
      angle: 'context',
      type: 'fill',
      question: '一件外套按成本加四成作為定價，週年慶時再照定價打八折出售，結果商家仍賺了 $120$ 元。請問這件外套的成本是多少元？',
      answer: '1000',
      acceptedAnswers: ['1000'],
      explanation: '設成本 $x$ 元，售價為 $x \\times 1.4 \\times 0.8 = 1.12x$。利潤 $1.12x - x = 0.12x = 120 \\Rightarrow x = 1000$ 元。'
    },
    {
      id: 'S7A-AP-02',
      templateId: 's7a_ap_02',
      semester: '七上',
      conceptTag: '一元一次方程式應用問題',
      tier: 'S',
      angle: 'context',
      type: 'fill',
      question: '老師分發糖果給班上學生，若每人分 $5$ 顆會剩下 $12$ 顆；若每人分 $7$ 顆則會不足 $10$ 顆。請問這袋糖果共有多少顆？',
      answer: '67',
      acceptedAnswers: ['67'],
      explanation: '設學生有 $x$ 人，依糖果總數相等：$5x + 12 = 7x - 10 \\Rightarrow 2x = 22 \\Rightarrow x = 11$ 人。糖果數 $= 5(11) + 12 = 67$ 顆。'
    }
  ];

  // 校正 S7A-PF-01 與 S7A-GL-02 確保唯一確切解答
  const pf01 = NS.STATIC_BANK_7A.find(q => q.id === 'S7A-PF-01');
  if (pf01) {
    delete pf01._fix;
    pf01.answer = '5';
    pf01.acceptedAnswers = ['5'];
    pf01.explanation = '11 的倍數判別：奇數位數字和 $(4 + \\square + 5) = 9 + \\square$，偶數位數字和 $(2 + 1) = 3$，兩者差為 $(6 + \\square)$ 須為 $11$ 的倍數，故 $\\square = 5$。';
  }
  const gl02 = NS.STATIC_BANK_7A.find(q => q.id === 'S7A-GL-02');
  if (gl02) {
    delete gl02._fixRange;
    gl02.question = '某社團學生人數介於 $100$ 人到 $130$ 人之間。若每 $6$ 人分一組、每 $8$ 人分一組或每 $12$ 人分一組，最後都會剛好**不足 $2$ 人**，請問這批學生共有多少人？';
    gl02.explanation = '人數加上 $2$ 即為 $[6, 8, 12] = 24$ 的倍數。在 $100$～$130$ 之間唯一符合者為 $24 \\times 5 - 2 = 118$ 人。';
  }

  /**
   * ============================================================================
   * 七上動態多切角生題模板
   * ============================================================================
   */
  NS.DYNAMIC_TEMPLATES_7A = {
    '負數數線與絕對值': [
      {
        templateId: 'd7a_ab_dist_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const a = F.randInt(-18, -3);
          const b = F.randInt(4, 19);
          const dist = b - a;
          return {
            type: 'fill',
            question: `數線上兩點 $A(${a})$ 與 $B(${b})$ 之間的距離 $\\overline{AB}$ 為多少？`,
            answer: String(dist),
            acceptedAnswers: [String(dist)],
            explanation: `$\\overline{AB} = |${b} - (${a})| = ${dist}$。`
          };
        }
      },
      {
        templateId: 'd7a_ab_mid_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const mid = F.randInt(-8, 8);
          const half = F.randInt(5, 16);
          const a = mid - half;
          const b = mid + half;
          return {
            type: 'fill',
            question: `數線上兩點 $A(${a})$ 與 $B(${b})$ 的中點坐標為何？`,
            answer: String(mid),
            acceptedAnswers: [String(mid)],
            explanation: `中點坐標 $= \\frac{(${a}) + (${b})}{2} = ${mid}$。`
          };
        }
      },
      {
        templateId: 'd7a_ab_eq_sum_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const center = F.pick([-7, -5, -3, 2, 4, 6, 8]);
          const dist = F.randInt(4, 12);
          const sum = 2 * center;
          return {
            type: 'fill',
            question: `數線上滿足 $|x ${center >= 0 ? '-' : '+'} ${Math.abs(center)}| = ${dist}$ 的所有 $x$ 值之**總和**為何？`,
            answer: String(sum),
            acceptedAnswers: [String(sum)],
            explanation: `兩解為 $${center + dist}$ 與 $${center - dist}$，總和為 $(${center + dist}) + (${center - dist}) = ${sum}$。`
          };
        }
      },
      {
        templateId: 'd7a_ab_int_count_b',
        tier: 'B',
        angle: 'concept',
        gen() {
          const k = F.randInt(5, 14);
          const count = 2 * k - 1;
          return {
            type: 'fill',
            question: `滿足絕對值小於 $${k}$（即 $|x| < ${k}$）的**整數** $x$ 共有多少個？`,
            answer: String(count),
            acceptedAnswers: [String(count)],
            explanation: `符合的整數為 $-(${k - 1})$ 到 $+${k - 1}$，加上 $0$ 共 $2(${k - 1}) + 1 = ${count}$ 個。`
          };
        }
      },
      {
        templateId: 'd7a_ab_fold_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          const mid = F.randInt(-6, 6);
          const h1 = F.randInt(4, 11);
          const h2 = F.randInt(12, 20);
          const a = mid - h1, b = mid + h1;
          const c = mid + h2;
          const d = mid - h2;
          return {
            type: 'fill',
            question: `將數線對摺，使表示 $${a}$ 與 $${b}$ 的兩點重合，則與表示 $${c}$ 的點重合的點所代表的數為何？`,
            answer: String(d),
            acceptedAnswers: [String(d)],
            explanation: `摺痕中點為 $\\frac{(${a}) + (${b})}{2} = ${mid}$，故對稱點為 $2(${mid}) - (${c}) = ${d}$。`
          };
        }
      }
    ],

    '整數四則與指數律': [
      {
        templateId: 'd7a_in_ops_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const a = F.randInt(-12, -3);
          const b = F.randInt(3, 9);
          const c = F.randInt(2, 6);
          const ans = a * b + c * c;
          return {
            type: 'fill',
            question: `計算 $(${a}) \\times ${b} + ${c}^2$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `先乘方再乘除後加減：$(${a * b}) + ${c * c} = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd7a_in_pow_law_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const base = F.pick([2, 3, 5, 7]);
          const m = F.randInt(4, 8);
          const n = F.randInt(3, 6);
          const k = F.randInt(2, m + n - 2);
          const ans = m + n - k;
          return {
            type: 'fill',
            question: `若 $${base}^{${m}} \\times ${base}^{${n}} \\div ${base}^{${k}} = ${base}^{\\square}$，則 $\\square$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `同底數相乘指數相加、相除指數相減：$\\square = ${m} + ${n} - ${k} = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd7a_in_dist_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const common = F.pick([199, 299, 398, 497, 998]);
          const a = F.randInt(13, 45);
          const b = a - 10;
          const ans = -common * 10;
          return {
            type: 'fill',
            question: `利用分配律計算 $${common} \\times (-${a}) + ${common} \\times ${b}$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `提出公因數 $${common}$：$${common} \\times (-${a} + ${b}) = ${common} \\times (-10) = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd7a_in_newop_a',
        tier: 'A',
        angle: 'concept',
        gen() {
          const k = F.randInt(2, 4);
          const a = F.randInt(-6, -2);
          const b = F.randInt(3, 7);
          // 定義 a ★ b = a * b - k * a + b
          const ans = a * b - k * a + b;
          return {
            type: 'fill',
            question: `定義新運算符號「$\\star$」的規則為 $a \\star b = a \\times b - ${k}a + b$，則 $(${a}) \\star ${b}$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `代入規則得 $(${a})(${b}) - ${k}(${a}) + ${b} = ${a * b} + ${-k * a} + ${b} = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd7a_in_pow_sum_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          const n = F.randInt(5, 11);
          // 2^n + 2^n + 2^n + 2^n = 4 * 2^n = 2^(n+2)
          const ans = n + 2;
          return {
            type: 'fill',
            question: `若 $2^{${n}} + 2^{${n}} + 2^{${n}} + 2^{${n}} = 2^k$，則 $k$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `共 $4$ 個 $2^{${n}}$ 相加，即 $4 \\times 2^{${n}} = 2^2 \\times 2^{${n}} = 2^{${ans}}$，故 $k = ${ans}$。`
          };
        }
      }
    ],

    '科學記號與位數': [
      {
        templateId: 'd7a_sn_digits_c',
        tier: 'C',
        angle: 'concept',
        gen() {
          const a = F.randInt(12, 95) / 10;
          const n = F.randInt(5, 11);
          const digits = n + 1;
          return {
            type: 'fill',
            question: `將科學記號 $${a} \\times 10^{${n}}$ 乘開後，是一個幾位數？（只需填數字）`,
            answer: String(digits),
            acceptedAnswers: [String(digits)],
            explanation: `正指數科學記號 $a \\times 10^n$ 展開後為 $(n + 1)$ 位數，故為 $${digits}$ 位數。`
          };
        }
      },
      {
        templateId: 'd7a_sn_mul_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const pairs = [[2.5, 4, 1, 1], [5, 6, 3, 1], [4, 5, 2, 1], [8, 2.5, 2, 1]];
          const [a, b, resMant, extraPow] = F.pick(pairs);
          const p1 = F.randInt(3, 8);
          const p2 = F.randInt(-6, -2);
          const finalPow = p1 + p2 + extraPow;
          return {
            type: 'choice',
            question: `計算 $(${a} \\times 10^{${p1}}) \\times (${b} \\times 10^{${p2}})$ 並以科學記號表示，結果為何？`,
            options: [
              `$${resMant} \\times 10^{${finalPow}}$`,
              `$${resMant} \\times 10^{${finalPow - 1}}$`,
              `$${resMant * 10} \\times 10^{${finalPow - 1}}$`,
              `$${resMant} \\times 10^{${finalPow + 1}}$`
            ],
            answer: `$${resMant} \\times 10^{${finalPow}}$`,
            explanation: `$(${a} \\times ${b}) \\times 10^{${p1}+(${p2})} = ${resMant * 10} \\times 10^{${p1 + p2}} = ${resMant} \\times 10^{${finalPow}}$。`
          };
        }
      },
      {
        templateId: 'd7a_sn_div_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const p1 = F.randInt(-5, -2);
          const p2 = F.randInt(2, 5);
          // (1.8 * 10^p1) / (6 * 10^p2) = 0.3 * 10^(p1-p2) = 3 * 10^(p1-p2-1)
          const ansPow = p1 - p2 - 1;
          return {
            type: 'choice',
            question: `計算 $(1.8 \\times 10^{${p1}}) \\div (6 \\times 10^{${p2}})$ 並以科學記號表示，其結果為何？`,
            options: [
              `$3 \\times 10^{${ansPow}}$`,
              `$3 \\times 10^{${ansPow + 1}}$`,
              `$0.3 \\times 10^{${ansPow + 1}}$`,
              `$3 \\times 10^{${ansPow - 1}}$`
            ],
            answer: `$3 \\times 10^{${ansPow}}$`,
            explanation: `$(1.8 \\div 6) \\times 10^{${p1}-${p2}} = 0.3 \\times 10^{${p1 - p2}} = 3 \\times 10^{${ansPow}}$。`
          };
        }
      },
      {
        templateId: 'd7a_sn_add_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const a = F.randInt(2, 6);
          const b = F.randInt(3, 8);
          const n = F.randInt(5, 9);
          // a*10^n + b*10^(n-1) = (a + b/10)*10^n
          const mant = (a * 10 + b) / 10;
          return {
            type: 'choice',
            question: `計算 $(${a} \\times 10^{${n}}) + (${b} \\times 10^{${n - 1}})$ 並以科學記號表示，結果為何？`,
            options: [
              `$${mant} \\times 10^{${n}}$`,
              `$${a + b} \\times 10^{${n}}$`,
              `$${mant} \\times 10^{${n - 1}}$`,
              `$${mant} \\times 10^{${n + 1}}$`
            ],
            answer: `$${mant} \\times 10^{${n}}$`,
            explanation: `化為同次方：$(${a} + 0.${b}) \\times 10^{${n}} = ${mant} \\times 10^{${n}}$。`
          };
        }
      },
      {
        templateId: 'd7a_sn_frac_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          const k = F.pick([3, 4, 5, 6]);
          // 1 / 2^k = 5^k * 10^(-k) -> 2^k = 8, 16, 32, 64; 1/2^3 = 0.125 = 1.25*10^-1 (第1位)
          // 改用 1 / (5 * 10^n) = 2 * 10^(-(n+1))，問小數點後第幾位出現非零數字
          const n = F.randInt(4, 9);
          const pos = n + 1;
          return {
            type: 'fill',
            question: `將分數 $\\frac{1}{5 \\times 10^{${n}}}$ 化成小數時，從小數點後第幾位開始出現不是 $0$ 的數字？（只需填數字）`,
            answer: String(pos),
            acceptedAnswers: [String(pos)],
            explanation: `$\\frac{1}{5 \\times 10^{${n}}} = 0.2 \\times 10^{-${n}} = 2 \\times 10^{-${pos}}$，故自小數點後第 $${pos}$ 位開始出現非零數字。`
          };
        }
      }
    ],

    '質因數分解與標準分解式': [
      {
        templateId: 'd7a_pf_sum_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const cases = [
            { n: 60, primes: [2, 3, 5] },
            { n: 84, primes: [2, 3, 7] },
            { n: 90, primes: [2, 3, 5] },
            { n: 126, primes: [2, 3, 7] },
            { n: 140, primes: [2, 5, 7] },
            { n: 165, primes: [3, 5, 11] }
          ];
          const item = F.pick(cases);
          const sum = item.primes.reduce((s, v) => s + v, 0);
          return {
            type: 'fill',
            question: `將 $${item.n}$ 作質因數分解後，其所有**相異質因數的總和**為何？`,
            answer: String(sum),
            acceptedAnswers: [String(sum)],
            explanation: `$${item.n}$ 的相異質因數為 $${item.primes.join(', ')}$，總和為 $${sum}$。`
          };
        }
      },
      {
        templateId: 'd7a_pf_div9_b',
        tier: 'B',
        angle: 'reverse',
        gen() {
          const d1 = F.randInt(1, 8);
          const d2 = F.randInt(1, 8);
          const d3 = F.randInt(1, 8);
          const rem = (d1 + d2 + d3) % 9;
          const ans = rem === 0 ? 9 : 9 - rem;
          return {
            type: 'fill',
            question: `若四位數 $${d1}${d2}\\square${d3}$ 是 $9$ 的倍數（其中 $\\square$ 為 $1$～$9$ 的非零數字），則 $\\square$ 應填入多少？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `$9$ 的倍數各位數字和必為 $9$ 的倍數：$${d1} + ${d2} + \\square + ${d3} = ${d1 + d2 + d3} + \\square$，故 $\\square = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd7a_pf_count_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const a = F.randInt(2, 4);
          const b = F.randInt(1, 3);
          const c = F.randInt(1, 2);
          const cnt = (a + 1) * (b + 1) * (c + 1);
          return {
            type: 'fill',
            question: `已知某正整數的標準分解式為 $2^{${a}} \\times 3^{${b}} \\times 7^{${c}}$，則此數共有多少個正因數？`,
            answer: String(cnt),
            acceptedAnswers: [String(cnt)],
            explanation: `正因數個數 $= (${a}+1)(${b}+1)(${c}+1) = ${cnt}$ 個。`
          };
        }
      },
      {
        templateId: 'd7a_pf_sq_make_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const p = F.pick([2, 3, 5]);
          const q = F.pick([7, 11]);
          const k = F.randInt(2, 3);
          const N = k * k * p * q;
          return {
            type: 'fill',
            question: `若將 $${N}$ 乘上一個最小的正整數 $m$ 後，乘積恰好成為一個完全平方數，則 $m$ 的值為何？`,
            answer: String(p * q),
            acceptedAnswers: [String(p * q)],
            explanation: `$${N} = ${k}^2 \\times ${p} \\times ${q}$，欲使各質因數次方皆為偶數，最小須補乘 $m = ${p} \\times ${q} = ${p * q}$。`
          };
        }
      },
      {
        templateId: 'd7a_pf_fact_zero_s',
        tier: 'S',
        angle: 'concept',
        gen() {
          const n = F.pick([20, 25, 35, 40, 50]);
          let cnt = 0;
          for (let d = 5; d <= n; d *= 5) cnt += Math.floor(n / d);
          return {
            type: 'fill',
            question: `將連乘積 $1 \\times 2 \\times 3 \\times \\dots \\times ${n}$ 展開計算後，其末尾共有幾個連續的 $0$？`,
            answer: String(cnt),
            acceptedAnswers: [String(cnt)],
            explanation: `計算 $1$ 到 $${n}$ 中質因數 $5$ 的總個數：$\\lfloor \\frac{${n}}{5} \\rfloor + \\lfloor \\frac{${n}}{25} \\rfloor = ${Math.floor(n / 5)} + ${Math.floor(n / 25)} = ${cnt}$ 個。`
          };
        }
      }
    ],

    '最大公因數與最小公倍數': [
      {
        templateId: 'd7a_gl_std_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const g = F.pick([6, 8, 12, 15, 18]);
          const a = g * F.pick([2, 3]);
          const b = g * F.pick([5, 7]);
          return {
            type: 'fill',
            question: `求 $${a}$ 與 $${b}$ 的最大公因數為何？`,
            answer: String(g),
            acceptedAnswers: [String(g)],
            explanation: `由短除法或質因數分解可得 $(${a}, ${b}) = ${g}$。`
          };
        }
      },
      {
        templateId: 'd7a_gl_tile_b',
        tier: 'B',
        angle: 'context',
        gen() {
          const w = F.pick([12, 15, 18]);
          const h = F.pick([8, 10, 14]);
          const side = F.lcm(w, h);
          const count = (side / w) * (side / h);
          return {
            type: 'fill',
            question: `拿數張長 $${w}$ 公分、寬 $${h}$ 公分的長方形色紙，緊密拼成一個實心正方形（不可重疊或裁切），**最少**需要幾張長方形色紙？`,
            answer: String(count),
            acceptedAnswers: [String(count)],
            explanation: `最小正方形邊長 $= [${w}, ${h}] = ${side}$ 公分，所需張數 $= \\frac{${side}}{${w}} \\times \\frac{${side}}{${h}} = ${count}$ 張。`
          };
        }
      },
      {
        templateId: 'd7a_gl_rem_a',
        tier: 'A',
        angle: 'context',
        gen() {
          const a = F.pick([6, 8, 9]);
          const b = F.pick([10, 12, 15]);
          const L = F.lcm(a, b);
          const r = F.randInt(2, 4);
          const ans = L * 2 + r;
          const low = ans - Math.floor(L / 2);
          const high = ans + Math.floor(L / 2);
          return {
            type: 'fill',
            question: `有一箱蘋果介於 $${low}$ 顆到 $${high}$ 顆之間，無論每 $${a}$ 顆裝一盒或每 $${b}$ 顆裝一盒，最後都剛好**剩下 $${r}$ 顆**，請問這箱蘋果共有多少顆？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `蘋果數減去 $${r}$ 為 $[${a}, ${b}] = ${L}$ 的倍數，在指定範圍內為 $${L * 2} + ${r} = ${ans}$ 顆。`
          };
        }
      },
      {
        templateId: 'd7a_gl_prod_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const g = F.pick([6, 8, 10, 12]);
          const m1 = F.pick([2, 3, 5]);
          const m2 = m1 === 3 ? 4 : 7;
          const a = g * m1;
          const b = g * m2;
          const L = g * m1 * m2;
          return {
            type: 'fill',
            question: `已知正整數 $x$ 與 $${a}$ 的最大公因數為 $${g}$，最小公倍數為 $${L}$，則 $x$ 的值為何？`,
            answer: String(b),
            acceptedAnswers: [String(b)],
            explanation: `由兩數乘積等於最大公因數乘最小公倍數：$x \\times ${a} = ${g} \\times ${L} \\Rightarrow x = ${b}$。`
          };
        }
      },
      {
        templateId: 'd7a_gl_tree_s',
        tier: 'S',
        angle: 'context',
        gen() {
          // 筆直道路原每隔 d1 公尺種樹，改為每隔 d2 公尺種樹，總長 L（兩端皆種），求不需移動的樹有幾棵
          const d1 = F.pick([6, 8, 10]);
          const d2 = d1 === 6 ? 9 : (d1 === 8 ? 12 : 15);
          const Lstep = F.lcm(d1, d2);
          const segs = F.randInt(4, 8);
          const totalLen = Lstep * segs;
          const stay = segs + 1;
          return {
            type: 'fill',
            question: `一條長 $${totalLen}$ 公尺的筆直步道，原本從起點到終點每隔 $${d1}$ 公尺種一棵樹（起點終點皆種）。今配合整修改為每隔 $${d2}$ 公尺種一棵樹，請問原本的樹當中共有幾棵**不需要移動**？`,
            answer: String(stay),
            acceptedAnswers: [String(stay)],
            explanation: `位置同時為 $${d1}$ 與 $${d2}$ 的公倍數即不需移動，間隔 $[${d1}, ${d2}] = ${Lstep}$ 公尺，加上起點共 $\\frac{${totalLen}}{${Lstep}} + 1 = ${stay}$ 棵。`
          };
        }
      }
    ],

    '分數四則與指數運算': [
      {
        templateId: 'd7a_fr_add_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const a = F.randInt(1, 5);
          const b = F.randInt(1, 5);
          const num = a * 4 - b * 3;
          const ans = F.fracAns(num, 12);
          return {
            type: 'fill',
            question: `計算 $\\frac{${a}}{3} - \\frac{${b}}{4}$ 的值（請化為最簡分數）：`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `通分得 $\\frac{${a * 4} - ${b * 3}}{12} = ${F.fracTex(num, 12)}$。`
          };
        }
      },
      {
        templateId: 'd7a_fr_muldiv_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const a = F.pick([2, 3, 4, 5]);
          const b = F.pick([3, 5, 7]);
          const c = F.pick([2, 3, 4]);
          // (-a/b) ÷ (c/b) = -a/c
          const ans = F.fracAns(-a, c);
          return {
            type: 'fill',
            question: `計算 $(-\\frac{${a}}{${b}}) \\div \\frac{${c}}{${b}}$ 的值（請化為最簡分數或整數）：`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `改為乘上倒數：$(-\\frac{${a}}{${b}}) \\times \\frac{${b}}{${c}} = ${F.fracTex(-a, c)}$。`
          };
        }
      },
      {
        templateId: 'd7a_fr_recip_b',
        tier: 'B',
        angle: 'reverse',
        gen() {
          const a = F.randInt(2, 6);
          const b = F.randInt(3, 8);
          // 某數與 -a/b 的倒數相乘等於 1 => 該數為 -a/b；改考：求 (-a/b) 的相反數加上倒數
          // 簡潔高頻題：設甲數的倒數是 -a/b，求甲數
          const g = F.gcd(a, b);
          const num = -b / g, den = a / g;
          const ans = F.fracAns(num, den);
          return {
            type: 'fill',
            question: `已知某數的倒數為 $-\\frac{${a}}{${b}}$，則該數為何？（請以最簡分數或整數作答）`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `兩數互為倒數乘積為 $1$，故該數為 $-\\frac{${b}}{${a}} = ${F.fracTex(num, den)}$。`
          };
        }
      },
      {
        templateId: 'd7a_fr_mix_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const n = F.pick([2, 3, 4]);
          // (-1/2)^2 - (-1/2)^3 = 1/4 - (-1/8) = 3/8；一般化：(-1/n)^2 - (-1/n)^3 = (n+1)/n^3
          const num = n + 1;
          const den = n * n * n;
          const ans = F.fracAns(num, den);
          return {
            type: 'fill',
            question: `計算 $(-\\frac{1}{${n}})^2 - (-\\frac{1}{${n}})^3$ 的值（請化為最簡分數）：`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `原式 $= \\frac{1}{${n * n}} - (-\\frac{1}{${den}}) = \\frac{${n} + 1}{${den}} = ${F.fracTex(num, den)}$。`
          };
        }
      },
      {
        templateId: 'd7a_fr_tele_s',
        tier: 'S',
        angle: 'forward',
        gen() {
          const n = F.pick([8, 12, 15, 20]);
          const ans = F.fracAns(n - 1, n);
          return {
            type: 'fill',
            question: `計算 $\\frac{1}{1 \\times 2} + \\frac{1}{2 \\times 3} + \\frac{1}{3 \\times 4} + \\dots + \\frac{1}{${n - 1} \\times ${n}}$ 的值（以最簡分數作答）：`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `拆項對消後僅剩首尾兩項：$1 - \\frac{1}{${n}} = ${F.fracTex(n - 1, n)}$。`
          };
        }
      }
    ],

    '一元一次式化簡': [
      {
        templateId: 'd7a_ex_lin_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const a = F.randInt(2, 6), b = F.randInt(1, 5), c = F.randInt(2, 5), d = F.randInt(1, 6);
          const xCoeff = a - c;
          const c0 = b + d;
          const ans = F.poly([{ coeff: xCoeff, varPart: 'x' }, { coeff: c0, varPart: '' }]).replace(/\s+/g, '');
          return {
            type: 'fill',
            question: `化簡 $(${a}x + ${b}) - (${c}x - ${d})$ 的結果為何？`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `去括號變號：$(${a}-${c})x + (${b}+${d}) = ${F.poly([{ coeff: xCoeff, varPart: 'x' }, { coeff: c0, varPart: '' }])}$。`
          };
        }
      },
      {
        templateId: 'd7a_ex_dist_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const m = F.randInt(2, 5), n = F.randInt(2, 4);
          const a = F.randInt(2, 4), b = F.randInt(1, 5);
          const c = F.randInt(1, 3), d = F.randInt(1, 5);
          const coeffX = m * a - n * c;
          const c0 = -m * b + n * d;
          const ans = coeffX + c0;
          return {
            type: 'fill',
            question: `化簡 $${m}(${a}x - ${b}) - ${n}(${c}x - ${d})$ 後，所得一次式的 **$x$ 項係數與常數項之和**為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `展開合併得 $${F.poly([{ coeff: coeffX, varPart: 'x' }, { coeff: c0, varPart: '' }])}$，係數與常數項之和為 $(${coeffX}) + (${c0}) = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd7a_ex_eval_b',
        tier: 'B',
        angle: 'reverse',
        gen() {
          const k = F.randInt(2, 5);
          const val = F.randInt(4, 12);
          const c = F.randInt(3, 9);
          // 已知 2x - 3 = val，求 2k*x - 3k + c = k*val + c
          const ans = k * val + c;
          return {
            type: 'fill',
            question: `已知 $2x - 3 = ${val}$，則代數式 $${2 * k}x - ${3 * k} + ${c}$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `整體代入：$${2 * k}x - ${3 * k} + ${c} = ${k}(2x - 3) + ${c} = ${k}(${val}) + ${c} = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd7a_ex_frac_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const a = F.randInt(2, 5), b = F.randInt(1, 6);
          // (2x + a)/3 - (x - b)/2 = (4x + 2a - 3x + 3b)/6 = (x + 2a + 3b)/6
          const c0 = 2 * a + 3 * b;
          const wrongNum = F.poly([{ coeff: 1, varPart: 'x' }, { coeff: 2 * a - 3 * b, varPart: '' }]);
          return {
            type: 'choice',
            question: `化簡 $\\frac{2x + ${a}}{3} - \\frac{x - ${b}}{2}$ 的結果為何？`,
            options: [
              `$\\frac{x + ${c0}}{6}$`,
              `$\\frac{${wrongNum}}{6}$`,
              `$x + ${c0}$`,
              `$\\frac{x - ${c0}}{6}$`
            ],
            answer: `$\\frac{x + ${c0}}{6}$`,
            explanation: `通分為 $\\frac{2(2x+${a}) - 3(x-${b})}{6} = \\frac{x + ${c0}}{6}$。`
          };
        }
      },
      {
        templateId: 'd7a_ex_nest_s',
        tier: 'S',
        angle: 'forward',
        gen() {
          const a = F.randInt(2, 5), b = F.randInt(1, 5);
          // 化簡 3x - [2x - (a x - b)] = 3x - (2x - ax + b) = (1 + a)x - b
          const xCoeff = 1 + a;
          const ans = F.poly([{ coeff: xCoeff, varPart: 'x' }, { coeff: -b, varPart: '' }]).replace(/\s+/g, '');
          return {
            type: 'fill',
            question: `去括號化簡多層括號式子 $3x - [2x - (${a}x - ${b})]$：`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `由內而外去括號：$3x - [2x - ${a}x + ${b}] = 3x - 2x + ${a}x - ${b} = ${F.poly([{ coeff: xCoeff, varPart: 'x' }, { coeff: -b, varPart: '' }])}$。`
          };
        }
      }
    ],

    '一元一次方程式解法': [
      {
        templateId: 'd7a_eq_basic_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const x = F.randInt(-6, 9);
          const a = F.randInt(3, 7);
          const b = F.randInt(1, 9);
          const rhs = a * x + b;
          return {
            type: 'fill',
            question: `解一元一次方程式 $${a}x + ${b} = ${rhs}$，求 $x$ 的值：`,
            answer: String(x),
            acceptedAnswers: [String(x)],
            explanation: `移項得 $${a}x = ${rhs - b} \\Rightarrow x = ${x}$。`
          };
        }
      },
      {
        templateId: 'd7a_eq_frac_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const x = F.randInt(-5, 10);
          // (x + a)/2 - (x - b)/3 = k，保證整數 k
          // 3(x+a) - 2(x-b) = x + 3a + 2b 須為 6 的倍數
          const a = F.randInt(1, 5);
          const rem = (x + 3 * a) % 6;
          // 找 b 使 (rem + 2b) % 6 === 0
          let b = 1;
          for (let cand = 1; cand <= 6; cand++) {
            if (((x + 3 * a + 2 * cand) % 6 + 6) % 6 === 0) {
              b = cand;
              break;
            }
          }
          // 若 x+3a 為奇數無法被 2 補齊成偶數，調整 a += 1
          const adjA = ((x + 3 * a) % 2 !== 0) ? a + 1 : a;
          for (let cand = 1; cand <= 6; cand++) {
            if (((x + 3 * adjA + 2 * cand) % 6 + 6) % 6 === 0) {
              b = cand;
              break;
            }
          }
          const k = (x + 3 * adjA + 2 * b) / 6;
          return {
            type: 'fill',
            question: `解一元一次方程式 $\\frac{x + ${adjA}}{2} - \\frac{x - ${b}}{3} = ${k}$，求 $x$ 的值：`,
            answer: String(x),
            acceptedAnswers: [String(x)],
            explanation: `兩邊同乘 $6$ 去分母得 $3(x+${adjA}) - 2(x-${b}) = ${6 * k} \\Rightarrow x + ${3 * adjA + 2 * b} = ${6 * k} \\Rightarrow x = ${x}$。`
          };
        }
      },
      {
        templateId: 'd7a_eq_same_root_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const x = F.pick([-4, -2, 2, 3, 5, 6]);
          const a = F.randInt(2, 5);
          const rhs1 = a * x - 3;
          const m = F.randInt(2, 4);
          const k = F.randInt(-5, 8);
          const rhs2 = m * x + k;
          return {
            type: 'fill',
            question: `已知方程式 $${a}x - 3 = ${rhs1}$ 與 $${m}x + k = ${rhs2}$ 有相同的解，則 $k$ 的值為何？`,
            answer: String(k),
            acceptedAnswers: [String(k)],
            explanation: `由第一式解得 $x = ${x}$，代入第二式得 $${m}(${x}) + k = ${rhs2} \\Rightarrow k = ${k}$。`
          };
        }
      },
      {
        templateId: 'd7a_eq_wrong_sign_a',
        tier: 'A',
        angle: 'concept',
        gen() {
          // 解 2x + a = 3x - 5 時誤將 +a 移項未變號（看成 -a），算出錯誤解 x_wrong，求正確解
          const a = F.randInt(3, 9);
          // 正確：2x + a = 3x - 5 => x = a + 5；誤看成 2x - a = 3x - 5 => x = 5 - a
          const wrongX = 5 - a;
          const correctX = a + 5;
          return {
            type: 'fill',
            question: `阿明解方程式 $2x + a = 3x - 5$ 時，不小心將 $+a$ 誤看成 $-a$，解出錯誤答案 $x = ${wrongX}$。請問此方程式的**正確解** $x$ 應為何？`,
            answer: String(correctX),
            acceptedAnswers: [String(correctX)],
            explanation: `將錯誤解 $x = ${wrongX}$ 代入誤看式 $2x - a = 3x - 5$ 解得 $a = ${a}$，再代回原式得正確解 $x = ${a} + 5 = ${correctX}$。`
          };
        }
      },
      {
        templateId: 'd7a_eq_dec_s',
        tier: 'S',
        angle: 'forward',
        gen() {
          const x = F.randInt(2, 9);
          // 0.3(x + 1) - 0.2(x - 4) = rhs
          const num10 = 3 * (x + 1) - 2 * (x - 4);
          const rhsStr = (num10 / 10).toFixed(1);
          return {
            type: 'fill',
            question: `解小數係數方程式 $0.3(x + 1) - 0.2(x - 4) = ${rhsStr}$，求 $x$ 的值：`,
            answer: String(x),
            acceptedAnswers: [String(x)],
            explanation: `兩邊同乘 $10$ 得 $3(x+1) - 2(x-4) = ${num10} \\Rightarrow x + 11 = ${num10} \\Rightarrow x = ${x}$。`
          };
        }
      }
    ],

    '一元一次方程式應用問題': [
      {
        templateId: 'd7a_ap_age_c',
        tier: 'C',
        angle: 'context',
        gen() {
          const son = F.randInt(9, 15);
          const dad = son + F.randInt(24, 30);
          const years = F.randInt(3, 8);
          // years 年後爸爸年齡是兒子的 k 倍？改構造反推：設 k 年後恰好 2 倍
          const diff = dad - son;
          const targetSon = diff; // 當兒子 = diff 時爸爸 = 2*diff
          const afterY = targetSon - son;
          return {
            type: 'fill',
            question: `今年爸爸 $${dad}$ 歲，兒子 $${son}$ 歲，請問幾年後爸爸的年齡會剛好是兒子的 $2$ 倍？`,
            answer: String(afterY),
            acceptedAnswers: [String(afterY)],
            explanation: `設 $x$ 年後，則 $${dad} + x = 2(${son} + x) \\Rightarrow x = ${afterY}$ 年後。`
          };
        }
      },
      {
        templateId: 'd7a_ap_profit_b',
        tier: 'B',
        angle: 'context',
        gen() {
          const cost = F.pick([500, 800, 1000, 1200, 1500]);
          const markup = 1.5; // 加五成
          const disc = 0.8;   // 打八折 => 1.2 * cost，賺 0.2 * cost
          const profit = Math.round(cost * (markup * disc - 1));
          return {
            type: 'fill',
            question: `某商品按成本加五成作為定價，再照定價打八折賣出，結果賺了 $${profit}$ 元，請問該商品原本的成本是多少元？`,
            answer: String(cost),
            acceptedAnswers: [String(cost)],
            explanation: `設成本 $x$ 元，售價為 $x \\times 1.5 \\times 0.8 = 1.2x$，利潤 $0.2x = ${profit} \\Rightarrow x = ${cost}$ 元。`
          };
        }
      },
      {
        templateId: 'd7a_ap_share_b',
        tier: 'B',
        angle: 'context',
        gen() {
          const people = F.randInt(10, 18);
          const p1 = 4, p2 = 6;
          const rem = F.randInt(5, 11);
          const total = p1 * people + rem;
          const short = p2 * people - total;
          return {
            type: 'fill',
            question: `班上發放筆記本，若每人發 $${p1}$ 本會多出 $${rem}$ 本；若每人發 $${p2}$ 本則會不夠 $${short}$ 本，請問全班共有多少位學生？`,
            answer: String(people),
            acceptedAnswers: [String(people)],
            explanation: `設學生 $x$ 人：$${p1}x + ${rem} = ${p2}x - ${short} \\Rightarrow 2x = ${rem + short} \\Rightarrow x = ${people}$ 人。`
          };
        }
      },
      {
        templateId: 'd7a_ap_chase_a',
        tier: 'A',
        angle: 'context',
        gen() {
          const v1 = F.pick([60, 70, 80]); // 弟弟分速
          const v2 = v1 + F.pick([30, 40, 50]); // 哥哥分速
          const tCatch = F.randInt(6, 12);
          const headDist = (v2 - v1) * tCatch;
          const headMin = headDist / v1;
          // 確保 headMin 為整數：讓 v1 整除 (v2 - v1)*tCatch
          const diff = v2 - v1;
          const k = F.randInt(2, 4);
          const waitMin = k * 2;
          const realCatch = (v1 * waitMin) / diff;
          // 直接構造：v1=60, v2=90 (diff=30), wait=4 => catch=8; 或 v1=50, v2=75 (diff=25)
          const presets = [
            { slow: 60, fast: 90, wait: 4, catchT: 8 },
            { slow: 60, fast: 100, wait: 6, catchT: 9 },
            { slow: 80, fast: 120, wait: 5, catchT: 10 },
            { slow: 50, fast: 75, wait: 6, catchT: 12 },
            { slow: 70, fast: 105, wait: 4, catchT: 8 }
          ];
          const p = F.pick(presets);
          return {
            type: 'fill',
            question: `弟弟以每分鐘 $${p.slow}$ 公尺的速度先出門走路，過了 $${p.wait}$ 分鐘後，哥哥發現弟弟忘記帶鑰匙，立刻以每分鐘 $${p.fast}$ 公尺的速度沿同路線追趕，請問哥哥出發幾分鐘後能追上弟弟？`,
            answer: String(p.catchT),
            acceptedAnswers: [String(p.catchT)],
            explanation: `設哥哥出發 $x$ 分鐘後追上：$${p.fast}x = ${p.slow}(x + ${p.wait}) \\Rightarrow ${p.fast - p.slow}x = ${p.slow * p.wait} \\Rightarrow x = ${p.catchT}$ 分鐘。`
          };
        }
      },
      {
        templateId: 'd7a_ap_frac_rem_s',
        tier: 'S',
        angle: 'context',
        gen() {
          // 讀一本書：第一天看全書 1/3，第二天看「剩下的」1/2，還剩 r 頁 => 剩下 = (2/3)*(1/2) = 1/3 全書
          const rem = F.randInt(24, 65);
          const total = rem * 3;
          return {
            type: 'fill',
            question: `小軒讀一本偵探小說，第一天看了全書的 $\\frac{1}{3}$，第二天看了**剩下的** $\\frac{1}{2}$，最後還剩下 $${rem}$ 頁還沒看完，請問這本書共有多少頁？`,
            answer: String(total),
            acceptedAnswers: [String(total)],
            explanation: `設全書 $x$ 頁，第一天後剩 $\\frac{2}{3}x$，第二天後剩 $\\frac{2}{3}x \\times (1 - \\frac{1}{2}) = \\frac{1}{3}x = ${rem} \\Rightarrow x = ${total}$ 頁。`
          };
        }
      }
    ]
  };
})(window);
