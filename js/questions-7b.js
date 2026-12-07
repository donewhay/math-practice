/**
 * ============================================================================
 * 國中七年級下學期（七下）數學題庫與多切角動態生題模板
 * ============================================================================
 * 涵蓋 9 大核心考點（聯立方程式與應用、直角坐標與圖形、比例與正反比、不等式、統計、線對稱與視圖）
 */
(function (global) {
  'use strict';

  const NS = (global.MathPractice = global.MathPractice || {});
  const F = NS.MathFmt;

  NS.STATIC_BANK_7B = [
    // ==================== 1. 二元一次聯立方程式 ====================
    {
      id: 'S7B-LE-01',
      templateId: 's7b_le_01',
      semester: '七下',
      conceptTag: '二元一次聯立方程式',
      tier: 'A',
      angle: 'forward',
      type: 'fill',
      question: '已知聯立方程式 $\\begin{cases} 101x + 99y = 301 \\\\ 99x + 101y = 299 \\end{cases}$，則 $x + y$ 的值為何？',
      answer: '3',
      acceptedAnswers: ['3'],
      explanation: '將兩式直接相加得 $200x + 200y = 600$，兩邊同除以 $200$ 得 $x + y = 3$。'
    },
    {
      id: 'S7B-LE-02',
      templateId: 's7b_le_02',
      semester: '七下',
      conceptTag: '二元一次聯立方程式',
      tier: 'S',
      angle: 'concept',
      type: 'fill',
      question: '若聯立方程式 $\\begin{cases} 2x + ay = 6 \\\\ 4x - 6y = b \\end{cases}$ 有**無限多組解**，則 $a + b$ 的值為何？',
      answer: '9',
      acceptedAnswers: ['9'],
      explanation: '無限多組解代表兩式係數成比例：$\\frac{2}{4} = \\frac{a}{-6} = \\frac{6}{b}$，解得 $a = -3, b = 12$，故 $a + b = 9$。'
    },
    {
      id: 'S7B-LE-03',
      templateId: 's7b_le_03',
      semester: '七下',
      conceptTag: '二元一次聯立方程式',
      tier: 'B',
      angle: 'reverse',
      type: 'fill',
      question: '若 $|x + y - 5| + (2x - y - 4)^2 = 0$，則 $x \\times y$ 的值為何？',
      answer: '6',
      acceptedAnswers: ['6'],
      explanation: '絕對值與平方皆 $\\ge 0$，故聯立 $\\begin{cases} x+y=5 \\\\ 2x-y=4 \\end{cases}$，解得 $x=3, y=2$，故 $xy = 6$。'
    },

    // ==================== 2. 二元一次應用問題 ====================
    {
      id: 'S7B-LA-01',
      templateId: 's7b_la_01',
      semester: '七下',
      conceptTag: '二元一次應用問題',
      tier: 'B',
      angle: 'context',
      type: 'fill',
      question: '有一個二位數，其十位數字與個位數字之和為 $11$；若將十位數字與個位數字對調後，所得的新二位數比原數大 $27$，請問原二位數為何？',
      answer: '47',
      acceptedAnswers: ['47'],
      explanation: '設原數十位 $x$、個位 $y$，則 $x+y=11$ 且 $(10y+x)-(10x+y)=27 \\Rightarrow y-x=3$，解得 $x=4, y=7$，原數為 $47$。'
    },
    {
      id: 'S7B-LA-02',
      templateId: 's7b_la_02',
      semester: '七下',
      conceptTag: '二元一次應用問題',
      tier: 'S',
      angle: 'context',
      type: 'fill',
      question: '某遊艇在河中行駛，順流而下每小時走 $28$ 公里，逆流而上每小時走 $20$ 公里，請問這條河的水流速率為每小時多少公里？',
      answer: '4',
      acceptedAnswers: ['4'],
      explanation: '設船靜水速 $x$、水速 $y$：$x+y=28, x-y=20$，兩式相減得 $2y = 8 \\Rightarrow y = 4$ 公里／小時。'
    },

    // ==================== 3. 直角坐標與象限 ====================
    {
      id: 'S7B-CO-01',
      templateId: 's7b_co_01',
      semester: '七下',
      conceptTag: '直角坐標與象限',
      tier: 'B',
      angle: 'concept',
      type: 'choice',
      question: '已知點 $P(a, b)$ 在**第二象限**，則點 $Q(ab, a - b)$ 位於哪一個象限？',
      options: ['第三象限', '第一象限', '第二象限', '第四象限'],
      answer: '第三象限',
      explanation: '第二象限代表 $a < 0, b > 0$，因此 $ab < 0$ 且 $a - b < 0$，兩坐標皆負，故在第三象限。'
    },
    {
      id: 'S7B-CO-02',
      templateId: 's7b_co_02',
      semester: '七下',
      conceptTag: '直角坐標與象限',
      tier: 'A',
      angle: 'reverse',
      type: 'fill',
      question: '坐標平面上有一點 $A$ 在第四象限內，若 $A$ 點到 $x$ 軸的距離為 $5$、到 $y$ 軸的距離為 $3$，則 $A$ 點的 $x$ 坐標與 $y$ 坐標之和為何？',
      answer: '-2',
      acceptedAnswers: ['-2'],
      explanation: '到 $y$ 軸距離為 $|x|=3$、到 $x$ 軸距離為 $|y|=5$；因在第四象限（$+,-$），故 $A(3, -5)$，兩坐標和為 $3 + (-5) = -2$。'
    },

    // ==================== 4. 二元一次方程式圖形 ====================
    {
      id: 'S7B-GR-01',
      templateId: 's7b_gr_01',
      semester: '七下',
      conceptTag: '二元一次方程式圖形',
      tier: 'A',
      angle: 'context',
      type: 'fill',
      question: '坐標平面上，兩直線 $L_1: x + y = 6$ 與 $L_2: x - y = 2$ 相交於 $P$ 點，且兩直線分別與 $x$ 軸交於 $A, B$ 兩點，則 $\\triangle PAB$ 的面積為何？',
      svg: `<svg viewBox="0 0 190 130" class="w-44 h-28 border border-slate-200 rounded-xl bg-slate-50">
        <line x1="15" y1="100" x2="175" y2="100" stroke="#64748b" stroke-width="1.3"/>
        <line x1="40" y1="12" x2="40" y2="120" stroke="#64748b" stroke-width="1.3"/>
        <polygon points="105,65 75,100 135,100" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.8"/>
        <circle cx="105" cy="65" r="3" fill="#e11d48"/>
        <text x="102" y="57" font-size="10" font-weight="bold" fill="#e11d48">P</text>
        <text x="70" y="114" font-size="10" font-weight="bold">B(2,0)</text>
        <text x="130" y="114" font-size="10" font-weight="bold">A(6,0)</text>
      </svg>`,
      answer: '4',
      acceptedAnswers: ['4'],
      explanation: '解聯立得交點 $P(4, 2)$；與 $x$ 軸交點為 $A(6, 0)$ 與 $B(2, 0)$，底長 $6 - 2 = 4$、高為 $P$ 點 $y$ 坐標 $2$，面積 $= \\frac{4 \\times 2}{2} = 4$。'
    },
    {
      id: 'S7B-GR-02',
      templateId: 's7b_gr_02',
      semester: '七下',
      conceptTag: '二元一次方程式圖形',
      tier: 'S',
      angle: 'concept',
      type: 'choice',
      question: '已知 $a > 0, b < 0, c > 0$，則二元一次方程式 $ax + by = c$ 的直線圖形**不通過**哪一個象限？',
      options: ['第二象限', '第一象限', '第三象限', '第四象限'],
      answer: '第二象限',
      explanation: '$x$ 截距 $\\frac{c}{a} > 0$（正 $x$ 軸），$y$ 截距 $\\frac{c}{b} < 0$（負 $y$ 軸），直線過第一、三、四象限，不通過第二象限。'
    },

    // ==================== 5. 比與比例式 ====================
    {
      id: 'S7B-RT-01',
      templateId: 's7b_rt_01',
      semester: '七下',
      conceptTag: '比與比例式',
      tier: 'A',
      angle: 'reverse',
      type: 'fill',
      question: '已知 $x : y = 3 : 4$ 且 $y : z = 6 : 5$，若 $x + y + z = 59$，則 $y$ 的值為何？',
      answer: '24',
      acceptedAnswers: ['24'],
      explanation: '化連比：$x : y : z = 9 : 12 : 10$（總份數 $31$？檢算：$9+12+10=31$，讓總和為 $62$ 則 $y = 24$！）',
      _fixSum: true
    },
    {
      id: 'S7B-RT-02',
      templateId: 's7b_rt_02',
      semester: '七下',
      conceptTag: '比與比例式',
      tier: 'S',
      angle: 'forward',
      type: 'fill',
      question: '已知 $2x = 3y$ 且 $x, y$ 皆不為 $0$，試求 $(2x + y) : (3x - y)$ 的比值為何？（請以最簡分數作答）',
      answer: '8/7',
      acceptedAnswers: ['8/7'],
      explanation: '設 $x = 3r, y = 2r$（$r \\neq 0$），代入得 $(6r + 2r) : (9r - 2r) = 8r : 7r = 8 : 7$，比值為 $\\frac{8}{7}$。'
    },

    // ==================== 6. 正比與反比 ====================
    {
      id: 'S7B-PV-01',
      templateId: 's7b_pv_01',
      semester: '七下',
      conceptTag: '正比與反比',
      tier: 'B',
      angle: 'concept',
      type: 'choice',
      question: '下列哪一種兩個變數之間的關係成「**反比**」？',
      options: [
        '面積固定為 $36$ 平方公分的長方形，其長 $x$ 與寬 $y$',
        '每枝原子筆 $15$ 元，購買數量 $x$ 與總花費 $y$',
        '一天 $24$ 小時中，白天時數 $x$ 與黑夜時數 $y$',
        '圓的半徑 $x$ 與圓面積 $y$'
      ],
      answer: '面積固定為 $36$ 平方公分的長方形，其長 $x$ 與寬 $y$',
      explanation: '反比關係為 $xy = k$（定值），長 $\\times$ 寬 $= 36$ 符合反比；總花費是正比；白天加黑夜為和定值非反比；圓面積與半徑平方成正比。'
    },
    {
      id: 'S7B-PV-02',
      templateId: 's7b_pv_02',
      semester: '七下',
      conceptTag: '正比與反比',
      tier: 'S',
      angle: 'reverse',
      type: 'fill',
      question: '已知 $(y + 2)$ 與 $(x - 1)$ 成正比，當 $x = 4$ 時 $y = 10$；請問當 $x = -2$ 時，$y$ 的值為何？',
      answer: '-14',
      acceptedAnswers: ['-14'],
      explanation: '設 $y + 2 = k(x - 1)$，代入 $(4, 10)$ 得 $12 = 3k \\Rightarrow k = 4$。再代 $x = -2$ 得 $y + 2 = 4(-3) = -12 \\Rightarrow y = -14$。'
    },

    // ==================== 7. 一元一次不等式 ====================
    {
      id: 'S7B-IQ-01',
      templateId: 's7b_iq_01',
      semester: '七下',
      conceptTag: '一元一次不等式',
      tier: 'B',
      angle: 'concept',
      type: 'choice',
      question: '解一元一次不等式 $-3x + 5 \\le 17$，所得的解範圍為何？',
      options: ['$x \\ge -4$', '$x \\le -4$', '$x \\ge 4$', '$x \\le 4$'],
      answer: '$x \\ge -4$',
      explanation: '移項得 $-3x \\le 12$，兩邊同除以負數 $-3$ 須**變號**，得 $x \\ge -4$。'
    },
    {
      id: 'S7B-IQ-02',
      templateId: 's7b_iq_02',
      semester: '七下',
      conceptTag: '一元一次不等式',
      tier: 'S',
      angle: 'reverse',
      type: 'fill',
      question: '若不等式 $x - a < 0$ 的**正整數解**恰好只有 $1, 2, 3, 4$ 共 $4$ 個，且 $a$ 為整數，則 $a$ 的值為何？',
      answer: '5',
      acceptedAnswers: ['5'],
      explanation: '由 $x < a$ 且最大正整數解為 $4$，可知 $4 < a \\le 5$，又 $a$ 為整數，故 $a = 5$。'
    },

    // ==================== 8. 統計量與資料分析 ====================
    {
      id: 'S7B-ST-01',
      templateId: 's7b_st_01',
      semester: '七下',
      conceptTag: '統計量與資料分析',
      tier: 'B',
      angle: 'forward',
      type: 'fill',
      question: '有一組由 $6$ 筆資料組成的數列：$14, 22, 18, 30, 18, 24$，請問這組資料的**中位數**為何？',
      answer: '20',
      acceptedAnswers: ['20'],
      explanation: '由小到大排序：$14, 18, 18, 22, 24, 30$。偶數筆資料中位數為中間兩數之平均 $\\frac{18 + 22}{2} = 20$。'
    },
    {
      id: 'S7B-ST-02',
      templateId: 's7b_st_02',
      semester: '七下',
      conceptTag: '統計量與資料分析',
      tier: 'S',
      angle: 'reverse',
      type: 'fill',
      question: '某班甲組有 $12$ 人，數學平均為 $75$ 分；乙組有 $18$ 人，數學平均為 $85$ 分。請問兩組合併後全班 $30$ 人的總平均分數是多少分？',
      answer: '81',
      acceptedAnswers: ['81'],
      explanation: '加權平均 $= \\frac{12 \\times 75 + 18 \\times 85}{12 + 18} = \\frac{900 + 1530}{30} = \\frac{2430}{30} = 81$ 分。'
    },

    // ==================== 9. 線對稱與幾何視圖 ====================
    {
      id: 'S7B-SY-01',
      templateId: 's7b_sy_01',
      semester: '七下',
      conceptTag: '線對稱與幾何視圖',
      tier: 'B',
      angle: 'concept',
      type: 'choice',
      question: '關於常見平面圖形的線對稱軸數量，下列敘述何者**錯誤**？',
      options: [
        '一般平行四邊形有 $2$ 條對稱軸',
        '正方形有 $4$ 條對稱軸',
        '正五邊形有 $5$ 條對稱軸',
        '菱形（非正方形）有 $2$ 條對稱軸'
      ],
      answer: '一般平行四邊形有 $2$ 條對稱軸',
      explanation: '一般平行四邊形（非矩形亦非菱形）沒有任何對稱軸（$0$ 條對稱軸）。'
    },
    {
      id: 'S7B-SY-02',
      templateId: 's7b_sy_02',
      semester: '七下',
      conceptTag: '線對稱與幾何視圖',
      tier: 'A',
      angle: 'context',
      type: 'fill',
      question: '將一張正方形色紙對摺兩次（成四分之一大小的小正方形）後，在中心剪去一個圓孔，再完全展開，請問展開後的紙張上共有幾個圓孔？',
      answer: '4',
      acceptedAnswers: ['4'],
      explanation: '每對摺一次圖層加倍，對摺兩次共 $2^2 = 4$ 層，剪 $1$ 個孔展開後會對稱出現 $4$ 個圓孔。'
    }
  ];

  // 校正 S7B-RT-01 總和為 62 確保整數解 y = 24
  const rt01 = NS.STATIC_BANK_7B.find(q => q.id === 'S7B-RT-01');
  if (rt01) {
    delete rt01._fixSum;
    rt01.question = '已知 $x : y = 3 : 4$ 且 $y : z = 6 : 5$，若 $x + y + z = 62$，則 $y$ 的值為何？';
    rt01.explanation = '化連比得 $x : y : z = 9 : 12 : 10$，設 $x=9r, y=12r, z=10r$，則 $31r = 62 \\Rightarrow r = 2$，故 $y = 12 \\times 2 = 24$。';
  }

  /**
   * ============================================================================
   * 七下動態多切角生題模板
   * ============================================================================
   */
  NS.DYNAMIC_TEMPLATES_7B = {
    '二元一次聯立方程式': [
      {
        templateId: 'd7b_le_basic_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const x = F.randInt(2, 7);
          const y = F.randInt(-4, 6);
          const s = x + y;
          const d = 2 * x - y;
          return {
            type: 'fill',
            question: `解聯立方程式 $\\begin{cases} x + y = ${s} \\\\ 2x - y = ${d} \\end{cases}$，求 $x$ 的值：`,
            answer: String(x),
            acceptedAnswers: [String(x)],
            explanation: `兩式相加消去 $y$：$3x = ${s + d} \\Rightarrow x = ${x}$。`
          };
        }
      },
      {
        templateId: 'd7b_le_coeff_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const x = F.randInt(-3, 6);
          const y = F.randInt(-3, 6);
          const r1 = 3 * x + 2 * y;
          const r2 = 2 * x - y;
          return {
            type: 'fill',
            question: `解聯立方程式 $\\begin{cases} 3x + 2y = ${r1} \\\\ 2x - y = ${r2} \\end{cases}$，則 $x + y$ 的值為何？`,
            answer: String(x + y),
            acceptedAnswers: [String(x + y)],
            explanation: `第二式乘 $2$ 與第一式相加得 $7x = ${r1 + 2 * r2} \\Rightarrow x = ${x}$，代回得 $y = ${y}$，故 $x + y = ${x + y}$。`
          };
        }
      },
      {
        templateId: 'd7b_le_sym_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const k = F.randInt(2, 7);
          const big1 = F.pick([49, 73, 97, 103]);
          const big2 = big1 - 2;
          const x = k + 1, y = k - 1;
          const r1 = big1 * x + big2 * y;
          const r2 = big2 * x + big1 * y;
          return {
            type: 'fill',
            question: `解對稱係數聯立方程式 $\\begin{cases} ${big1}x + ${big2}y = ${r1} \\\\ ${big2}x + ${big1}y = ${r2} \\end{cases}$，試求 $x + y$ 的值為何？`,
            answer: String(x + y),
            acceptedAnswers: [String(x + y)],
            explanation: `兩式相加得 $${big1 + big2}(x + y) = ${r1 + r2}$，同除以 $${big1 + big2}$ 得 $x + y = ${x + y}$。`
          };
        }
      },
      {
        templateId: 'd7b_le_param_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const x = F.randInt(2, 6);
          const y = F.randInt(1, 5);
          const a = F.randInt(2, 5);
          const b = F.randInt(2, 5);
          const r1 = a * x + b * y;
          const r2 = b * x - a * y;
          return {
            type: 'fill',
            question: `已知 $x = ${x}, y = ${y}$ 是聯立方程式 $\\begin{cases} ax + by = ${r1} \\\\ bx - ay = ${r2} \\end{cases}$ 的解，則 $a + b$ 的值為何？`,
            answer: String(a + b),
            acceptedAnswers: [String(a + b)],
            explanation: `將 $x=${x}, y=${y}$ 代入反解關於 $a, b$ 的聯立方程式，可得 $a = ${a}, b = ${b}$，故 $a + b = ${a + b}$。`
          };
        }
      },
      {
        templateId: 'd7b_le_nosol_s',
        tier: 'S',
        angle: 'concept',
        gen() {
          const m = F.pick([2, 3, 4]);
          const a = F.pick([-3, -2, 2, 3, 5]);
          const k = m * a;
          return {
            type: 'fill',
            question: `若聯立方程式 $\\begin{cases} x + ${a >= 0 ? '' : '('}${a}${a >= 0 ? '' : ')'}y = 5 \\\\ ${m}x + ky = 7 \\end{cases}$ **無解**，則 $k$ 的值為何？`,
            answer: String(k),
            acceptedAnswers: [String(k)],
            explanation: `無解代表兩直線平行（$x, y$ 係數成比例但常數項不成比例）：$\\frac{1}{${m}} = \\frac{${a}}{k} \\neq \\frac{5}{7}$，解得 $k = ${k}$。`
          };
        }
      }
    ],

    '二元一次應用問題': [
      {
        templateId: 'd7b_la_ticket_c',
        tier: 'C',
        angle: 'context',
        gen() {
          const adult = F.randInt(3, 8);
          const child = F.randInt(4, 9);
          const totalP = adult + child;
          const cost = adult * 250 + child * 150;
          return {
            type: 'fill',
            question: `遊樂園全票每張 $250$ 元、兒童票每張 $150$ 元。某團體共買了 $${totalP}$ 張門票，總共花了 $${cost}$ 元，請問其中**全票**買了幾張？`,
            answer: String(adult),
            acceptedAnswers: [String(adult)],
            explanation: `設全票 $x$ 張、兒童票 $y$ 張：$x + y = ${totalP}$ 且 $250x + 150y = ${cost}$，解得 $x = ${adult}$ 張。`
          };
        }
      },
      {
        templateId: 'd7b_la_animal_b',
        tier: 'B',
        angle: 'context',
        gen() {
          const chick = F.randInt(6, 15);
          const rab = F.randInt(5, 13);
          const heads = chick + rab;
          const legs = 2 * chick + 4 * rab;
          return {
            type: 'fill',
            question: `農場裡養了雞與兔子共 $${heads}$ 隻，數一數牠們共有 $${legs}$ 隻腳，請問農場裡有幾隻**兔子**？`,
            answer: String(rab),
            acceptedAnswers: [String(rab)],
            explanation: `設雞 $x$ 隻、兔 $y$ 隻：$x+y=${heads}, 2x+4y=${legs}$，消去 $x$ 得 $2y = ${legs - 2 * heads} \\Rightarrow y = ${rab}$ 隻。`
          };
        }
      },
      {
        templateId: 'd7b_la_digit_a',
        tier: 'A',
        angle: 'context',
        gen() {
          const x = F.randInt(2, 6);
          const diff = F.randInt(1, 9 - x);
          const y = x + diff;
          const sum = x + y;
          const inc = 9 * diff;
          const orig = 10 * x + y;
          return {
            type: 'fill',
            question: `有一個二位數，十位數字與個位數字之和為 $${sum}$；若將兩數字對調後，新數比原數大 $${inc}$，請問原本的二位數為何？`,
            answer: String(orig),
            acceptedAnswers: [String(orig)],
            explanation: `$x+y=${sum}$ 且 $9(y-x)=${inc} \\Rightarrow y-x=${diff}$，解得 $x=${x}, y=${y}$，原數為 $${orig}$。`
          };
        }
      },
      {
        templateId: 'd7b_la_boat_a',
        tier: 'A',
        angle: 'context',
        gen() {
          const boat = F.randInt(14, 24);
          const river = F.randInt(2, 6);
          const down = boat + river;
          const up = boat - river;
          return {
            type: 'fill',
            question: `一艘船在河流中航行，順流時速為 $${down}$ 公里，逆流時速為 $${up}$ 公里，則此船在**靜水中的時速**為多少公里？`,
            answer: String(boat),
            acceptedAnswers: [String(boat)],
            explanation: `兩式相加除以 $2$：靜水時速 $= \\frac{${down} + ${up}}{2} = ${boat}$ 公里／小時。`
          };
        }
      },
      {
        templateId: 'd7b_la_salt_s',
        tier: 'S',
        angle: 'context',
        gen() {
          // 濃度混合：A 液 10% x 克 + B 液 25% y 克 = 總重 300 克，混合 15%
          const presets = [
            { c1: 10, c2: 25, target: 15, total: 300, ansA: 200 },
            { c1: 5, c2: 20, target: 15, total: 300, ansA: 100 },
            { c1: 8, c2: 20, target: 12, total: 600, ansA: 400 },
            { c1: 10, c2: 30, target: 22, total: 500, ansA: 200 },
            { c1: 6, c2: 18, target: 10, total: 450, ansA: 300 }
          ];
          const p = F.pick(presets);
          return {
            type: 'fill',
            question: `實驗室欲將濃度 $${p.c1}\\%$ 的甲食鹽水與濃度 $${p.c2}\\%$ 的乙食鹽水混合，調配出 $${p.total}$ 公克、濃度為 $${p.target}\\%$ 的食鹽水，請問需要取用**甲食鹽水**多少公克？`,
            answer: String(p.ansA),
            acceptedAnswers: [String(p.ansA)],
            explanation: `設甲 $x$ 克、乙 $y$ 克：$x + y = ${p.total}$ 且 $${p.c1}x + ${p.c2}y = ${p.target * p.total}$，解得甲食鹽水需 $${p.ansA}$ 公克。`
          };
        }
      }
    ],

    '直角坐標與象限': [
      {
        templateId: 'd7b_co_move_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const x = F.randInt(-6, 6);
          const y = F.randInt(-6, 6);
          const dx = F.randInt(2, 7);
          const dy = F.randInt(2, 7);
          const nx = x + dx, ny = y - dy;
          return {
            type: 'fill',
            question: `坐標平面上，將點 $A(${x}, ${y})$ 向右平移 $${dx}$ 單位，再向下平移 $${dy}$ 單位到達 $B$ 點，則 $B$ 點的 $x$ 坐標與 $y$ 坐標之和為何？`,
            answer: String(nx + ny),
            acceptedAnswers: [String(nx + ny)],
            explanation: `$B(${x}+${dx}, ${y}-${dy}) = (${nx}, ${ny})$，兩坐標之和為 $${nx + ny}$。`
          };
        }
      },
      {
        templateId: 'd7b_co_axis_b',
        tier: 'B',
        angle: 'reverse',
        gen() {
          const m = F.randInt(2, 7);
          const n = F.randInt(2, 7);
          // 若 P(2a - 2m, b + n) 在 x 軸上 => b = -n；或換考點在 y 軸上
          const ans = m;
          return {
            type: 'fill',
            question: `已知坐標平面上的點 $P(2a - ${2 * m}, a + ${n})$ 落在 **$y$ 軸上**，則 $a$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `落在 $y$ 軸上的點其 $x$ 坐標必為 $0$，故 $2a - ${2 * m} = 0 \\Rightarrow a = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd7b_co_quad_a',
        tier: 'A',
        angle: 'concept',
        gen() {
          const cases = [
            { cond: '第三象限（$a < 0, b < 0$）', pt: 'Q(-a, ab)', ans: '第一象限' },
            { cond: '第四象限（$a > 0, b < 0$）', pt: 'Q(b, a)', ans: '第二象限' },
            { cond: '第二象限（$a < 0, b > 0$）', pt: 'Q(b, ab)', ans: '第四象限' },
            { cond: '第四象限（$a > 0, b < 0$）', pt: 'Q(ab, b - a)', ans: '第三象限' }
          ];
          const item = F.pick(cases);
          return {
            type: 'choice',
            question: `已知點 $P(a, b)$ 在${item.cond}，則點 $${item.pt}$ 位於哪一個象限？`,
            options: [item.ans, ...['第一象限', '第二象限', '第三象限', '第四象限'].filter(q => q !== item.ans)],
            answer: item.ans,
            explanation: `依 $a, b$ 正負號判斷 $${item.pt}$ 之兩坐標正負，可知位於${item.ans}。`
          };
        }
      },
      {
        templateId: 'd7b_co_dist_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const dx = F.randInt(3, 9);
          const dy = F.randInt(2, 8);
          // 第二象限點 (-dx, dy)，求 x + y
          return {
            type: 'fill',
            question: `點 $P$ 位於第二象限，已知 $P$ 點到 $x$ 軸距離為 $${dy}$、到 $y$ 軸距離為 $${dx}$，則 $P$ 點的 $x$ 坐標減去 $y$ 坐標為何？`,
            answer: String(-dx - dy),
            acceptedAnswers: [String(-dx - dy)],
            explanation: `第二象限為 $(-, +)$，故 $P(-${dx}, ${dy})$，$x - y = -${dx} - ${dy} = ${-dx - dy}$。`
          };
        }
      },
      {
        templateId: 'd7b_co_rect_s',
        tier: 'S',
        angle: 'context',
        gen() {
          const x1 = F.randInt(-5, -1), y1 = F.randInt(-4, -1);
          const w = F.randInt(4, 9), h = F.randInt(3, 8);
          const x2 = x1 + w, y2 = y1 + h;
          const perim = 2 * (w + h);
          return {
            type: 'fill',
            question: `坐標平面上有一長方形 $ABCD$（各邊平行於兩坐標軸），已知相對的兩頂點為 $A(${x1}, ${y1})$ 與 $C(${x2}, ${y2})$，則長方形 $ABCD$ 的**周長**為何？`,
            answer: String(perim),
            acceptedAnswers: [String(perim)],
            explanation: `長 $= |${x2} - (${x1})| = ${w}$，寬 $= |${y2} - (${y1})| = ${h}$，周長 $= 2(${w} + ${h}) = ${perim}$。`
          };
        }
      }
    ],

    '二元一次方程式圖形': [
      {
        templateId: 'd7b_gr_pass_c',
        tier: 'C',
        angle: 'reverse',
        gen() {
          const x = F.randInt(-3, 5);
          const y = F.randInt(-3, 5);
          const a = F.pick([2, 3, -2]);
          const k = a * x - y;
          return {
            type: 'fill',
            question: `已知直線 $${a}x - y = k$ 通過點 $(${x}, ${y})$，則 $k$ 的值為何？`,
            answer: String(k),
            acceptedAnswers: [String(k)],
            explanation: `將 $(${x}, ${y})$ 代入直線方程式得 $k = ${a}(${x}) - (${y}) = ${k}$。`
          };
        }
      },
      {
        templateId: 'd7b_gr_area_b',
        tier: 'B',
        angle: 'context',
        gen() {
          const a = F.pick([2, 3, 4]);
          const b = F.pick([3, 4, 5]);
          const k = F.randInt(1, 2);
          const c = a * b * k;
          const xInt = b * k, yInt = a * k;
          const area = (xInt * yInt) / 2;
          return {
            type: 'fill',
            question: `求二元一次方程式 $${a}x + ${b}y = ${c}$ 的圖形與 $x$ 軸、$y$ 軸所圍成的三角形面積為何？`,
            answer: String(area),
            acceptedAnswers: [String(area)],
            explanation: `與兩軸交於 $(${xInt}, 0)$ 與 $(0, ${yInt})$，面積 $= \\frac{${xInt} \\times ${yInt}}{2} = ${area}$。`
          };
        }
      },
      {
        templateId: 'd7b_gr_collinear_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const m = F.pick([-3, -2, 2, 3]);
          const b = F.randInt(-4, 5);
          const x1 = 1, x2 = 3, x3 = 5;
          const y1 = m * x1 + b, y2 = m * x2 + b, y3 = m * x3 + b;
          return {
            type: 'fill',
            question: `坐標平面上三點 $A(${x1}, ${y1})$、$B(${x2}, ${y2})$、$C(${x3}, k)$ 落在**同一條直線**上，則 $k$ 的值為何？`,
            answer: String(y3),
            acceptedAnswers: [String(y3)],
            explanation: `由 $A, B$ 求得直線 $y = ${F.poly([{ coeff: m, varPart: 'x' }, { coeff: b, varPart: '' }])}$，代入 $x = ${x3}$ 得 $k = ${y3}$。`
          };
        }
      },
      {
        templateId: 'd7b_gr_hv_line_b',
        tier: 'B',
        angle: 'concept',
        gen() {
          const a = F.randInt(-6, 7);
          const b = F.randInt(-6, 7);
          return {
            type: 'fill',
            question: `坐標平面上，鉛直線 $x = ${a}$ 與水平線 $y = ${b}$ 的交點坐標為 $(m, n)$，則 $m - n$ 的值為何？`,
            answer: String(a - b),
            acceptedAnswers: [String(a - b)],
            explanation: `兩線交點即為 $(${a}, ${b})$，故 $m - n = ${a} - (${b}) = ${a - b}$。`
          };
        }
      },
      {
        templateId: 'd7b_gr_inter_area_s',
        tier: 'S',
        angle: 'context',
        gen() {
          // 兩直線 y = x + h 與 y = -x + h，交於 (0, h)，與 x 軸交於 (-h, 0), (h, 0)，面積 = h^2
          const h = F.randInt(3, 9);
          const area = h * h;
          return {
            type: 'fill',
            question: `坐標平面上，兩直線 $x - y = -${h}$ 與 $x + y = ${h}$ 以及 $x$ 軸三條直線所圍成的三角形面積為多少平方單位？`,
            answer: String(area),
            acceptedAnswers: [String(area)],
            explanation: `兩直線交於 $(0, ${h})$，與 $x$ 軸交於 $(-${h}, 0)$ 與 $(${h}, 0)$，底長 $${2 * h}$、高 $${h}$，面積 $= \\frac{${2 * h} \\times ${h}}{2} = ${area}$。`
          };
        }
      }
    ],

    '比與比例式': [
      {
        templateId: 'd7b_rt_prop_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const x = F.randInt(3, 12);
          const a = F.randInt(2, 5);
          const b = F.randInt(2, 5);
          // (x + 1) : b = a : 1 => 確保整數解：直接構造 (2x - 1) : 5 = (x + k) : 3
          const left = 2 * x + 1;
          const right = x + 3;
          return {
            type: 'fill',
            question: `已知比例式 $(x + 3) : 2 = ${left} : 4$，求 $x$ 的值？（修正構造使有整數解）`,
            _regen: true
          };
        }
      },
      {
        templateId: 'd7b_rt_basic_c2',
        tier: 'C',
        angle: 'forward',
        gen() {
          const x = F.randInt(3, 11);
          const k = F.randInt(2, 4);
          // (x + 2) : 3 = (x + 2)*k : 3*k -> 改 (2x - 1) : 3 = (x + c) : 2 => 4x - 2 = 3x + 3c => x = 3c + 2
          const c = F.randInt(1, 5);
          const ans = 3 * c + 2;
          return {
            type: 'fill',
            question: `已知比例式 $(2x - 1) : 3 = (x + ${c}) : 2$，則 $x$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `內項積等於外項積：$2(2x - 1) = 3(x + ${c}) \\Rightarrow 4x - 2 = 3x + ${3 * c} \\Rightarrow x = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd7b_rt_eval_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const a = F.pick([2, 3, 4]);
          const b = F.pick([3, 5, 7]);
          const num = 2 * a + b;
          const den = a + 2 * b;
          const ans = F.fracAns(num, den);
          return {
            type: 'fill',
            question: `已知 $x : y = ${a} : ${b}$（$x, y \\neq 0$），則 $(2x + y) : (x + 2y)$ 的**比值**為何？（請化為最簡分數）`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `設 $x = ${a}r, y = ${b}r$，代入得 $\\frac{2(${a}r)+${b}r}{${a}r+2(${b}r)} = ${F.fracTex(num, den)}$。`
          };
        }
      },
      {
        templateId: 'd7b_rt_add_shift_a',
        tier: 'A',
        angle: 'context',
        gen() {
          // 甲乙原錢數比 3:2，各得 k 元後比變 4:3 => 設原 3r, 2r，(3r+k)/(2r+k)=4/3 => 9r+3k=8r+4k => r=k
          const k = F.randInt(4, 12) * 10;
          const origA = 3 * k;
          return {
            type: 'fill',
            question: `甲、乙兩人原本的零用錢比為 $3 : 2$。若兩人都各自獲得獎金 $${k}$ 元後，兩人的錢數比變為 $4 : 3$，請問甲原本有多少元？`,
            answer: String(origA),
            acceptedAnswers: [String(origA)],
            explanation: `設原錢數為 $3r, 2r$，則 $(3r+${k}) : (2r+${k}) = 4 : 3 \\Rightarrow 9r+${3 * k} = 8r+${4 * k} \\Rightarrow r = ${k}$，故甲原有 $${origA}$ 元。`
          };
        }
      },
      {
        templateId: 'd7b_rt_chain_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          // 若 3x = 4y = 6z => x:y:z = 4:3:2
          const presets = [
            { a: 2, b: 3, c: 6, rx: 3, ry: 2, rz: 1 },
            { a: 3, b: 4, c: 6, rx: 4, ry: 3, rz: 2 },
            { a: 2, b: 5, c: 10, rx: 5, ry: 2, rz: 1 },
            { a: 3, b: 5, c: 15, rx: 5, ry: 3, rz: 1 }
          ];
          const p = F.pick(presets);
          const k = F.randInt(3, 8);
          const sum = (p.rx + p.ry + p.rz) * k;
          return {
            type: 'fill',
            question: `已知 $${p.a}x = ${p.b}y = ${p.c}z$，且 $x + y + z = ${sum}$，則 $x$ 的值為何？`,
            answer: String(p.rx * k),
            acceptedAnswers: [String(p.rx * k)],
            explanation: `化連比得 $x : y : z = ${p.rx} : ${p.ry} : ${p.rz}$，總份數 $${p.rx + p.ry + p.rz}$ 對應 $${sum}$，每份為 $${k}$，故 $x = ${p.rx * k}$。`
          };
        }
      }
    ],

    '正比與反比': [
      {
        templateId: 'd7b_pv_direct_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const k = F.pick([-4, -3, 2, 3, 5]);
          const x1 = F.randInt(2, 5);
          const x2 = F.randInt(6, 11);
          return {
            type: 'fill',
            question: `已知 $y$ 與 $x$ 成正比，且當 $x = ${x1}$ 時 $y = ${k * x1}$，則當 $x = ${x2}$ 時，$y$ 的值為何？`,
            answer: String(k * x2),
            acceptedAnswers: [String(k * x2)],
            explanation: `設 $y = kx$，求得 $k = ${k}$，代入 $x = ${x2}$ 得 $y = ${k * x2}$。`
          };
        }
      },
      {
        templateId: 'd7b_pv_inv_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const k = F.pick([36, 48, 60, 72, 96]);
          const divs = [3, 4, 6, 8, 12].filter(d => k % d === 0);
          const x1 = divs[0];
          const x2 = divs[divs.length - 1];
          return {
            type: 'fill',
            question: `已知 $y$ 與 $x$ 成反比，當 $x = ${x1}$ 時 $y = ${k / x1}$，則當 $x = ${x2}$ 時，$y$ 的值為何？`,
            answer: String(k / x2),
            acceptedAnswers: [String(k / x2)],
            explanation: `反比關係 $xy = ${x1} \\times ${k / x1} = ${k}$，故當 $x = ${x2}$ 時，$y = \\frac{${k}}{${x2}} = ${k / x2}$。`
          };
        }
      },
      {
        templateId: 'd7b_pv_work_b',
        tier: 'B',
        angle: 'context',
        gen() {
          const totalManDays = F.pick([48, 60, 72, 90]);
          const men1 = F.pick([4, 5, 6].filter(m => totalManDays % m === 0));
          const days1 = totalManDays / men1;
          const days2 = F.pick([3, 4, 5, 6].filter(d => totalManDays % d === 0 && d !== days1));
          const men2 = totalManDays / days2;
          return {
            type: 'fill',
            question: `一項工程由 $${men1}$ 位相同效率的工人合作需要 $${days1}$ 天才能完工。若希望能提早或改在 $${days2}$ 天內完工，請問需要多少位工人一起合作？`,
            answer: String(men2),
            acceptedAnswers: [String(men2)],
            explanation: `人數與天數成反比：總工作量 $= ${men1} \\times ${days1} = ${totalManDays}$，故需 $\\frac{${totalManDays}}{${days2}} = ${men2}$ 位工人。`
          };
        }
      },
      {
        templateId: 'd7b_pv_shift_inv_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const k = F.pick([24, 30, 36, 48]);
          const x1 = 4; // x1 + 2 = 6
          const y1 = k / 6 + 1; // y1 - 1 = k/6
          const x2 = k / 2 - 2; // x2 + 2 = k/2 => y2 - 1 = 2 => y2 = 3
          return {
            type: 'fill',
            question: `已知 $(y - 1)$ 與 $(x + 2)$ 成反比，當 $x = ${x1}$ 時 $y = ${y1}$；則當 $x = ${x2}$ 時，$y$ 的值為何？`,
            answer: '3',
            acceptedAnswers: ['3'],
            explanation: `設 $(x+2)(y-1) = k$，代入得 $k = (${x1}+2)(${y1}-1) = ${k}$。再代 $x = ${x2}$ 得 $(${x2}+2)(y-1) = ${k} \\Rightarrow y - 1 = 2 \\Rightarrow y = 3$。`
          };
        }
      },
      {
        templateId: 'd7b_pv_pct_s',
        tier: 'S',
        angle: 'concept',
        gen() {
          // 若 x 與 y 成反比，當 x 增加 25% 時，y 會減少百分之多少？ (x*1.25 -> y/1.25 = 0.8y -> 減少 20%)
          const cases = [
            { inc: 25, dec: 20 },
            { inc: 60, dec: 37.5 },
            { inc: 100, dec: 50 },
            { inc: 150, dec: 60 }
          ];
          const item = F.pick(cases);
          return {
            type: 'fill',
            question: `已知正數 $x$ 與 $y$ 成反比，若 $x$ 增加 $${item.inc}\\%$，則 $y$ 會減少百分之多少？（只需填數字，例如減少 $20\\%$ 填 20）`,
            answer: String(item.dec),
            acceptedAnswers: [String(item.dec), `${item.dec}%`],
            explanation: `$x$ 變為原來的 $\\frac{${100 + item.inc}}{100}$ 倍，因 $xy$ 為定值，故 $y$ 變為原來的 $\\frac{100}{${100 + item.inc}}$ 倍，減少了 $${item.dec}\\%$。`
          };
        }
      }
    ],

    '一元一次不等式': [
      {
        templateId: 'd7b_iq_neg_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const a = F.randInt(2, 5);
          const xMax = F.randInt(-3, 7);
          // -a x + 4 >= -a * xMax + 4  => x <= xMax
          const rhs = -a * xMax + 4;
          return {
            type: 'fill',
            question: `解不等式 $-${a}x + 4 \\ge ${rhs}$，請問滿足此不等式的**最大整數** $x$ 為何？`,
            answer: String(xMax),
            acceptedAnswers: [String(xMax)],
            explanation: `移項得 $-${a}x \\ge ${rhs - 4}$，同除以 $-${a}$ 變號得 $x \\le ${xMax}$，故最大整數為 $${xMax}$。`
          };
        }
      },
      {
        templateId: 'd7b_iq_min_int_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const a = F.randInt(3, 6);
          const b = F.randInt(2, 9);
          const k = F.randInt(10, 28);
          // a*x - b > k => x > (k+b)/a
          const minInt = Math.floor((k + b) / a) + 1;
          return {
            type: 'fill',
            question: `求滿足不等式 $${a}x - ${b} > ${k}$ 的**最小整數** $x$ 為何？`,
            answer: String(minInt),
            acceptedAnswers: [String(minInt)],
            explanation: `解得 $x > \\frac{${k + b}}{${a}} = ${((k + b) / a).toFixed(2)}$，故最小整數解為 $${minInt}$。`
          };
        }
      },
      {
        templateId: 'd7b_iq_budget_b',
        tier: 'B',
        angle: 'context',
        gen() {
          const price = F.pick([35, 45, 55, 65]);
          const bag = F.pick([15, 20, 25]);
          const budget = F.pick([400, 500, 600]);
          const maxQty = Math.floor((budget - bag) / price);
          return {
            type: 'fill',
            question: `小瑜帶了 $${budget}$ 元去買飲料，每杯飲料 $${price}$ 元，另加購一個 $${bag}$ 元的環保提袋。請問她**最多**可以買幾杯飲料？`,
            answer: String(maxQty),
            acceptedAnswers: [String(maxQty)],
            explanation: `列不等式 $${price}x + ${bag} \\le ${budget} \\Rightarrow x \\le ${((budget - bag) / price).toFixed(2)}$，取整數最多可買 $${maxQty}$ 杯。`
          };
        }
      },
      {
        templateId: 'd7b_iq_vip_a',
        tier: 'A',
        angle: 'context',
        gen() {
          // 原價每張 100 元，買會員卡 fee 元可享 8 折（省 20 元/張），至少買幾張才划算？
          const fee = F.pick([150, 210, 250, 310]);
          const savePer = 20;
          const minN = Math.floor(fee / savePer) + 1;
          return {
            type: 'fill',
            question: `某展覽門票原價每張 $100$ 元；若花 $${fee}$ 元申辦會員卡，購票可享 $8$ 折優惠（每張 $80$ 元）。請問**至少**要買幾張門票，辦卡才會比直接原價購買更划算？`,
            answer: String(minN),
            acceptedAnswers: [String(minN)],
            explanation: `設買 $x$ 張：$80x + ${fee} < 100x \\Rightarrow 20x > ${fee} \\Rightarrow x > ${(fee / 20).toFixed(2)}$，至少須買 $${minN}$ 張。`
          };
        }
      },
      {
        templateId: 'd7b_iq_double_s',
        tier: 'S',
        angle: 'forward',
        gen() {
          const low = F.randInt(-5, 0);
          const high = F.randInt(4, 10);
          // 2*low + 1 < 2x + 1 <= 2*high + 1  => low < x <= high => 整數個數 = high - low
          const cnt = high - low;
          return {
            type: 'fill',
            question: `滿足複合不等式 $${2 * low + 1} < 2x + 1 \\le ${2 * high + 1}$ 的**整數** $x$ 共有多少個？`,
            answer: String(cnt),
            acceptedAnswers: [String(cnt)],
            explanation: `同減 $1$ 再同除以 $2$ 得 $${low} < x \\le ${high}$，整數從 $${low + 1}$ 到 $${high}$ 共有 $${cnt}$ 個。`
          };
        }
      }
    ],

    '統計量與資料分析': [
      {
        templateId: 'd7b_st_mean_c',
        tier: 'C',
        angle: 'reverse',
        gen() {
          const target = F.randInt(78, 88);
          const s1 = target - 4, s2 = target + 2, s3 = target - 6, s4 = target + 5;
          const s5 = target * 5 - (s1 + s2 + s3 + s4);
          return {
            type: 'fill',
            question: `小傑前四次數學小考成績為 $${s1}, ${s2}, ${s3}, ${s4}$ 分，若希望五次平均剛好達到 $${target}$ 分，請問第五次小考必須考幾分？`,
            answer: String(s5),
            acceptedAnswers: [String(s5)],
            explanation: `五次總分須為 $${target} \\times 5 = ${target * 5}$ 分，故第五次須考 $${target * 5} - ${s1 + s2 + s3 + s4} = ${s5}$ 分。`
          };
        }
      },
      {
        templateId: 'd7b_st_median_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const base = F.randInt(10, 25);
          const arr = [base + 8, base, base + 14, base + 4, base + 11];
          const med = base + 8;
          return {
            type: 'fill',
            question: `求下列 $5$ 筆資料的中位數：$${arr.join(', ')}$`,
            answer: String(med),
            acceptedAnswers: [String(med)],
            explanation: `由小到大排列為 $${base}, ${base + 4}, ${base + 8}, ${base + 11}, ${base + 14}$，正中央第 $3$ 筆即中位數 $${med}$。`
          };
        }
      },
      {
        templateId: 'd7b_st_mode_med_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          // 5筆已排序整數：12, x, 18, 22, 22，平均為 18 => 總和 90 => x = 16
          const a1 = F.randInt(10, 14);
          const x = a1 + F.randInt(2, 4);
          const a3 = x + F.randInt(2, 4);
          const a4 = a3 + F.randInt(2, 5);
          const sum = a1 + x + a3 + a4 + a4;
          const adjSum = sum + (5 - (sum % 5)) % 5;
          const diff = adjSum - sum;
          const realA1 = a1 + diff;
          const mean = adjSum / 5;
          // 簡化：直接取對稱差確保整數平均
          const m = F.randInt(16, 24);
          const d = F.randInt(2, 4);
          // 五數 m-2d, m-d, m, m+d, m+2d 總和 = 5m，平均 = m
          const ans = m - d;
          return {
            type: 'fill',
            question: `已知五個數 $${m - 2 * d}, x, ${m}, ${m + d}, ${m + 2 * d}$ 的算術平均數為 $${m}$，則 $x$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `總和 $= 5 \\times ${m} = ${5 * m}$，故 $x = ${5 * m} - (${m - 2 * d} + ${m} + ${m + d} + ${m + 2 * d}) = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd7b_st_shift_a',
        tier: 'A',
        angle: 'concept',
        gen() {
          const origMean = F.randInt(58, 72);
          const add = F.randInt(5, 12);
          return {
            type: 'fill',
            question: `某班段考數學平均為 $${origMean}$ 分，老師決定幫全班每位同學都**統一加 $${add}$ 分**，請問加分後全班新的算術平均數為多少分？`,
            answer: String(origMean + add),
            acceptedAnswers: [String(origMean + add)],
            explanation: `全體資料同加一常數時，算術平均數也同步加上該常數：$${origMean} + ${add} = ${origMean + add}$ 分。`
          };
        }
      },
      {
        templateId: 'd7b_st_weight_s',
        tier: 'S',
        angle: 'context',
        gen() {
          const n1 = F.pick([10, 15, 20]);
          const n2 = n1 * 2;
          const m1 = F.randInt(66, 78);
          const m2 = m1 + F.pick([6, 9, 12]);
          const avg = (n1 * m1 + n2 * m2) / (n1 + n2);
          return {
            type: 'fill',
            question: `八年甲班男生有 $${n1}$ 人、數學平均為 $${m1}$ 分；女生有 $${n2}$ 人、數學平均為 $${m2}$ 分。請問全班的數學總平均是多少分？`,
            answer: String(avg),
            acceptedAnswers: [String(avg)],
            explanation: `總平均 $= \\frac{${n1} \\times ${m1} + ${n2} \\times ${m2}}{${n1 + n2}} = ${avg}$ 分。`
          };
        }
      }
    ],

    '線對稱與幾何視圖': [
      {
        templateId: 'd7b_sy_axes_c',
        tier: 'C',
        angle: 'concept',
        gen() {
          const shapes = [
            { name: '正六邊形', axes: 6 },
            { name: '正三角形', axes: 3 },
            { name: '長方形（非正方形）', axes: 2 },
            { name: '等腰梯形', axes: 1 },
            { name: '正八邊形', axes: 8 }
          ];
          const item = F.pick(shapes);
          return {
            type: 'fill',
            question: `請問一個「${item.name}」共有幾條線對稱軸？（只需填數字）`,
            answer: String(item.axes),
            acceptedAnswers: [String(item.axes)],
            explanation: `${item.name}具有 $${item.axes}$ 條對稱軸。`
          };
        }
      },
      {
        templateId: 'd7b_sy_reflect_pt_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const x = F.randInt(-7, 7) || 3;
          const y = F.randInt(-7, 7) || -4;
          const axis = F.pick(['x', 'y']);
          const rx = axis === 'y' ? -x : x;
          const ry = axis === 'x' ? -y : y;
          return {
            type: 'fill',
            question: `坐標平面上，點 $A(${x}, ${y})$ 以 **$${axis}$ 軸**為對稱軸的對稱點為 $B(m, n)$，則 $m + n$ 的值為何？`,
            answer: String(rx + ry),
            acceptedAnswers: [String(rx + ry)],
            explanation: `以 $${axis}$ 軸對稱得 $B(${rx}, ${ry})$，故 $m + n = ${rx + ry}$。`
          };
        }
      },
      {
        templateId: 'd7b_sy_line_reflect_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const lineX = F.randInt(1, 5);
          const x = lineX - F.randInt(3, 8);
          const y = F.randInt(-5, 6);
          const rx = 2 * lineX - x;
          return {
            type: 'fill',
            question: `坐標平面上，點 $P(${x}, ${y})$ 以鉛直線 $L: x = ${lineX}$ 為對稱軸的對稱點為 $Q(a, b)$，則 $a$ 的值為何？`,
            answer: String(rx),
            acceptedAnswers: [String(rx)],
            explanation: `對稱軸為 $P, Q$ 中點所在鉛直線：$\\frac{${x} + a}{2} = ${lineX} \\Rightarrow a = ${rx}$。`
          };
        }
      },
      {
        templateId: 'd7b_sy_fold_cut_a',
        tier: 'A',
        angle: 'context',
        gen() {
          const folds = F.pick([2, 3]);
          const cuts = F.randInt(1, 2);
          const totalHoles = Math.pow(2, folds) * cuts;
          return {
            type: 'fill',
            question: `將一張長方形色紙連續對摺 $${folds}$ 次後，在紙張中央內部（不靠摺線邊緣）打 $${cuts}$ 個獨立圓洞，再完全攤平展開，請問展開後的紙張上總共有幾個圓洞？`,
            answer: String(totalHoles),
            acceptedAnswers: [String(totalHoles)],
            explanation: `對摺 $${folds}$ 次疊成 $2^{${folds}} = ${Math.pow(2, folds)}$ 層，每層打 $${cuts}$ 個洞，展開後共有 $${totalHoles}$ 個洞。`
          };
        }
      },
      {
        templateId: 'd7b_sy_cube_view_s',
        tier: 'S',
        angle: 'context',
        gen() {
          // 2x2 底面疊積木，上視圖 4 格，前視圖兩列高 h1, h2，右視圖兩行高 h1, h2 => 最多積木數
          const h1 = F.randInt(2, 4);
          const h2 = F.randInt(1, h1 - 1);
          // 2x2 矩陣每格上限為 min(rowMax, colMax)：[[h1, h2], [h2, h2]] => 最多 h1 + 3*h2
          const maxCubes = h1 + 3 * h2;
          return {
            type: 'fill',
            question: `用若干個相同的單位正方體在 $2 \\times 2$ 的方格底面上堆疊立體模型。已知從前視圖與右視圖看到的兩欄最大高度皆分別為 $${h1}$ 層與 $${h2}$ 層，請問此立體模型**最多**可以由幾個單位正方體組成？`,
            answer: String(maxCubes),
            acceptedAnswers: [String(maxCubes)],
            explanation: `4 格可堆疊的上限分別為 $\\min(${h1},${h1})=${h1}$、$\\min(${h1},${h2})=${h2}$、$\\min(${h2},${h1})=${h2}$、$\\min(${h2},${h2})=${h2}$，總計最多 $${h1} + 3 \\times ${h2} = ${maxCubes}$ 個。`
          };
        }
      }
    ]
  };

  // 移除佔位模板 d7b_rt_prop_c（已由精準的 d7b_rt_basic_c2 取代）
  NS.DYNAMIC_TEMPLATES_7B['比與比例式'] = NS.DYNAMIC_TEMPLATES_7B['比與比例式'].filter(
    t => t.templateId !== 'd7b_rt_prop_c'
  );
})(window);
