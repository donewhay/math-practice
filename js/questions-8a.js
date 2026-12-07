/**
 * ============================================================================
 * 國中八年級上學期（八上）數學題庫與多切角動態生題模板
 * ============================================================================
 * 涵蓋 8 大核心考點，每考點包含：
 *   - 靜態精選題（含觀念辨析、幾何 SVG 圖形、台北升學私中 A/B 卷與深水區 S 題）
 *   - 多切角動態模板（forward / reverse / concept / context，分級 C / B / A / S）
 *   - 所有選擇題 options 皆為原始清單，由 engine.js 出卷時統一洗牌打亂選項順序
 */
(function (global) {
  'use strict';

  const NS = (global.MathPractice = global.MathPractice || {});
  const F = NS.MathFmt;

  NS.STATIC_BANK_8A = [
    // ==================== 1. 乘法公式-和與差的平方 ====================
    {
      id: 'S8A-MF-01',
      templateId: 'static_mf_01',
      semester: '八上',
      conceptTag: '乘法公式-和與差的平方',
      tier: 'C',
      angle: 'forward',
      type: 'choice',
      question: '利用乘法公式計算 $297^2 - 3^2$ 的值為何？',
      options: ['88200', '88209', '88191', '89100'],
      answer: '88200',
      explanation: '利用平方差公式 $a^2 - b^2 = (a+b)(a-b)$：$297^2 - 3^2 = (297+3)(297-3) = 300 \\times 294 = 88200$。'
    },
    {
      id: 'S8A-MF-02',
      templateId: 'static_mf_02',
      semester: '八上',
      conceptTag: '乘法公式-和與差的平方',
      tier: 'B',
      angle: 'concept',
      type: 'choice',
      question: '下列四位同學使用乘法公式展開的算式，何者**完全正確**？',
      options: [
        '$(2x - 3)^2 = 4x^2 - 12x + 9$',
        '$(3x + 2)^2 = 9x^2 + 4$',
        '$(-x - 5)^2 = -x^2 - 10x - 25$',
        '$(a + b)(b - a) = a^2 - b^2$'
      ],
      answer: '$(2x - 3)^2 = 4x^2 - 12x + 9$',
      explanation: '$(3x+2)^2$ 漏了中間項 $+12x$；$(-x-5)^2 = (x+5)^2 = x^2+10x+25$；$(a+b)(b-a) = b^2 - a^2$；僅 $(2x-3)^2 = 4x^2 - 12x + 9$ 正確。'
    },
    {
      id: 'S8A-MF-03',
      templateId: 'static_mf_03',
      semester: '八上',
      conceptTag: '乘法公式-和與差的平方',
      tier: 'B',
      angle: 'context',
      type: 'fill',
      question: '如圖，大正方形邊長為 $37.5$ 公分，從內部挖去一個邊長為 $12.5$ 公分的小正方形，則剩餘塗色區域的面積為多少平方公分？',
      svg: `<svg viewBox="0 0 180 130" class="w-40 h-28 border border-slate-200 rounded-xl bg-slate-50">
        <rect x="35" y="15" width="96" height="96" fill="#e0e7ff" stroke="#334155" stroke-width="1.8"/>
        <rect x="65" y="45" width="36" height="36" fill="#ffffff" stroke="#4f46e5" stroke-width="1.6" stroke-dasharray="3,2"/>
        <text x="136" y="68" font-size="10" fill="#334155" font-weight="bold">37.5</text>
        <text x="72" y="67" font-size="9" fill="#4f46e5" font-weight="bold">12.5</text>
      </svg>`,
      answer: '1250',
      acceptedAnswers: ['1250'],
      explanation: '剩餘面積 $= 37.5^2 - 12.5^2 = (37.5 + 12.5)(37.5 - 12.5) = 50 \\times 25 = 1250$ 平方公分。'
    },
    {
      id: 'S8A-MF-04',
      templateId: 'static_mf_04',
      semester: '八上',
      conceptTag: '乘法公式-和與差的平方',
      tier: 'A',
      angle: 'reverse',
      type: 'fill',
      question: '若 $(x - \\frac{1}{x})^2 = 16$，則 $x^2 + \\frac{1}{x^2}$ 的值為何？',
      answer: '18',
      acceptedAnswers: ['18'],
      explanation: '展開 $(x - \\frac{1}{x})^2 = x^2 - 2 + \\frac{1}{x^2} = 16$，故 $x^2 + \\frac{1}{x^2} = 16 + 2 = 18$。'
    },
    {
      id: 'S8A-MF-05',
      templateId: 'static_mf_05',
      semester: '八上',
      conceptTag: '乘法公式-和與差的平方',
      tier: 'S',
      angle: 'reverse',
      type: 'fill',
      question: '已知 $a - b = 5$，$b - c = 3$，試求 $a^2 + b^2 + c^2 - ab - bc - ca$ 的值為何？',
      answer: '49',
      acceptedAnswers: ['49'],
      explanation: '利用恆等式 $a^2+b^2+c^2-ab-bc-ca = \\frac{1}{2}[(a-b)^2+(b-c)^2+(c-a)^2]$。由已知得 $a-c = (a-b)+(b-c) = 8$，故原式 $= \\frac{1}{2}(5^2 + 3^2 + 8^2) = \\frac{1}{2}(25 + 9 + 64) = 49$。'
    },
    {
      id: 'S8A-MF-06',
      templateId: 'static_mf_06',
      semester: '八上',
      conceptTag: '乘法公式-和與差的平方',
      tier: 'S',
      angle: 'forward',
      type: 'choice',
      question: '計算 $(2 + 1)(2^2 + 1)(2^4 + 1)(2^8 + 1) + 1$ 的值可化簡為下列何者？',
      options: ['$2^{16}$', '$2^{16} - 1$', '$2^{15}$', '$2^{32}$'],
      answer: '$2^{16}$',
      explanation: '在最前方乘上 $(2 - 1) = 1$，連續套用平方差公式：$(2-1)(2+1)(2^2+1)(2^4+1)(2^8+1) + 1 = (2^{16} - 1) + 1 = 2^{16}$。'
    },
    {
      id: 'S8A-MF-07',
      templateId: 'static_mf_07',
      semester: '八上',
      conceptTag: '乘法公式-和與差的平方',
      tier: 'A',
      angle: 'forward',
      type: 'fill',
      question: '若 $99.5^2 = 10000 - k + 0.25$，則 $k$ 的值為何？',
      answer: '100',
      acceptedAnswers: ['100'],
      explanation: '$99.5^2 = (100 - 0.5)^2 = 100^2 - 2(100)(0.5) + 0.5^2 = 10000 - 100 + 0.25$，故 $k = 100$。'
    },

    // ==================== 2. 多項式四則運算 ====================
    {
      id: 'S8A-PL-01',
      templateId: 'static_pl_01',
      semester: '八上',
      conceptTag: '多項式四則運算',
      tier: 'C',
      angle: 'forward',
      type: 'choice',
      question: '化簡 $(3x^2 - 5x + 2) - (-2x^2 + 3x - 4)$ 的結果為何？',
      options: ['$5x^2 - 8x + 6$', '$x^2 - 2x - 2$', '$5x^2 - 2x - 2$', '$x^2 - 8x + 6$'],
      answer: '$5x^2 - 8x + 6$',
      explanation: '去括號變號：$(3x^2 + 2x^2) + (-5x - 3x) + (2 + 4) = 5x^2 - 8x + 6$。'
    },
    {
      id: 'S8A-PL-02',
      templateId: 'static_pl_02',
      semester: '八上',
      conceptTag: '多項式四則運算',
      tier: 'B',
      angle: 'concept',
      type: 'choice',
      question: '下列哪一個代數式**不是** $x$ 的多項式？',
      options: ['$\\frac{3}{x} + 2$', '$\\frac{x^2 - 1}{3}$', '$-7$', '$\\sqrt{2}x - 5$'],
      answer: '$\\frac{3}{x} + 2$',
      explanation: '多項式中未知數 $x$ 不可出現在分母、絕對值或根號內；$\\frac{3}{x}+2$ 的 $x$ 在分母，故不是多項式。'
    },
    {
      id: 'S8A-PL-03',
      templateId: 'static_pl_03',
      semester: '八上',
      conceptTag: '多項式四則運算',
      tier: 'A',
      angle: 'reverse',
      type: 'choice',
      question: '若多項式 $(a-2)x^3 + (b+3)x^2 - 5x + 1$ 為 $x$ 的一次多項式，則 $a + b$ 的值為何？',
      options: ['-1', '1', '5', '-5'],
      answer: '-1',
      explanation: '一次多項式代表三次項與二次項係數皆為 $0$，即 $a = 2, b = -3$，故 $a + b = -1$。'
    },
    {
      id: 'S8A-PL-04',
      templateId: 'static_pl_04',
      semester: '八上',
      conceptTag: '多項式四則運算',
      tier: 'S',
      angle: 'concept',
      type: 'choice',
      question: '已知多項式 $A$ 除以 $(2x - 1)$ 得商式為 $Q$、餘式為 $R$，則多項式 $A$ 除以 $(x - \\frac{1}{2})$ 所得的商式與餘式分別為何？',
      options: ['商式 $2Q$，餘式 $R$', '商式 $\\frac{1}{2}Q$，餘式 $R$', '商式 $2Q$，餘式 $2R$', '商式 $Q$，餘式 $\\frac{1}{2}R$'],
      answer: '商式 $2Q$，餘式 $R$',
      explanation: '由除法原理：$A = (2x - 1)Q + R = 2(x - \\frac{1}{2})Q + R = (x - \\frac{1}{2})(2Q) + R$，故商式變為 $2Q$，餘式不變仍為 $R$。'
    },
    {
      id: 'S8A-PL-05',
      templateId: 'static_pl_05',
      semester: '八上',
      conceptTag: '多項式四則運算',
      tier: 'S',
      angle: 'reverse',
      type: 'fill',
      question: '已知多項式 $2x^3 - 3x^2 + ax + b$ 能被 $x^2 - x - 2$ 整除，則 $a + b$ 的值為何？',
      answer: '-1',
      acceptedAnswers: ['-1'],
      explanation: '以長除法作 $(2x^3 - 3x^2 + ax + b) \\div (x^2 - x - 2)$，商式為 $2x - 1$，餘式為 $(a+3)x + (b-2)$。因整除故 $a+3=0 \\Rightarrow a=-3$，$b-2=0 \\Rightarrow b=2$，得 $a+b = -1$。'
    },
    {
      id: 'S8A-PL-06',
      templateId: 'static_pl_06',
      semester: '八上',
      conceptTag: '多項式四則運算',
      tier: 'A',
      angle: 'concept',
      type: 'choice',
      question: '小宇使用分離係數法計算 $(2x^3 - 5x + 4) \\div (x - 1)$ 時，將被除式係數寫成 $2, -5, 4$ 而得到錯誤答案。請問他犯了什麼錯誤？',
      options: ['缺少二次項未補 $0$', '除式符號未變號', '常數項不需列入係數', '分離係數法不能用於除法'],
      answer: '缺少二次項未補 $0$',
      explanation: '分離係數法須按降冪排列且缺項補 $0$，$2x^3 - 5x + 4$ 缺少 $x^2$ 項，應寫成 $2, 0, -5, 4$。'
    },

    // ==================== 3. 平方根與根式化簡 ====================
    {
      id: 'S8A-SQ-01',
      templateId: 'static_sq_01',
      semester: '八上',
      conceptTag: '平方根與根式化簡',
      tier: 'C',
      angle: 'concept',
      type: 'choice',
      question: '下列關於平方根的敘述，何者正確？',
      options: ['$-7$ 是 $49$ 的一個平方根', '$\\sqrt{16} = \\pm 4$', '$-9$ 的平方根為 $-3$', '$0.4$ 的平方根是 $\\pm 0.2$'],
      answer: '$-7$ 是 $49$ 的一個平方根',
      explanation: '$49$ 的平方根有 $\\pm 7$；$\\sqrt{16} = 4$；負數無實數平方根；$0.04$ 的平方根才是 $\\pm 0.2$。'
    },
    {
      id: 'S8A-SQ-02',
      templateId: 'static_sq_02',
      semester: '八上',
      conceptTag: '平方根與根式化簡',
      tier: 'B',
      angle: 'forward',
      type: 'fill',
      question: '計算 $\\sqrt{48} - \\sqrt{27} + \\frac{6}{\\sqrt{3}}$ 的值（請化為最簡根式）：',
      answer: '3√3',
      acceptedAnswers: ['3√3'],
      explanation: '$\\sqrt{48} = 4\\sqrt{3}$，$\\sqrt{27} = 3\\sqrt{3}$，$\\frac{6}{\\sqrt{3}} = 2\\sqrt{3}$，合計 $4\\sqrt{3} - 3\\sqrt{3} + 2\\sqrt{3} = 3\\sqrt{3}$。'
    },
    {
      id: 'S8A-SQ-03',
      templateId: 'static_sq_03',
      semester: '八上',
      conceptTag: '平方根與根式化簡',
      tier: 'A',
      angle: 'forward',
      type: 'fill',
      question: '將 $\\frac{4}{\\sqrt{5} - \\sqrt{3}}$ 分母有理化並化簡後的結果為何？',
      answer: '2√5+2√3',
      acceptedAnswers: ['2√5+2√3', '2√3+2√5', '2(√5+√3)', '2(√3+√5)'],
      explanation: '分子分母同乘 $(\\sqrt{5}+\\sqrt{3})$：$\\frac{4(\\sqrt{5}+\\sqrt{3})}{5 - 3} = 2(\\sqrt{5}+\\sqrt{3}) = 2\\sqrt{5} + 2\\sqrt{3}$。'
    },
    {
      id: 'S8A-SQ-04',
      templateId: 'static_sq_04',
      semester: '八上',
      conceptTag: '平方根與根式化簡',
      tier: 'S',
      angle: 'reverse',
      type: 'fill',
      question: '已知 $a$ 是 $\\sqrt{13}$ 的整數部分，$b$ 是 $\\sqrt{13}$ 的小數部分，則 $\\frac{4}{b} - a$ 的值為何？（請以最簡根式表示）',
      answer: '√13',
      acceptedAnswers: ['√13'],
      explanation: '因 $3^2 < 13 < 4^2$，故 $a = 3$，$b = \\sqrt{13} - 3$。因此 $\\frac{4}{\\sqrt{13}-3} - 3 = \\frac{4(\\sqrt{13}+3)}{13-9} - 3 = (\\sqrt{13}+3) - 3 = \\sqrt{13}$。'
    },
    {
      id: 'S8A-SQ-05',
      templateId: 'static_sq_05',
      semester: '八上',
      conceptTag: '平方根與根式化簡',
      tier: 'S',
      angle: 'concept',
      type: 'choice',
      question: '比較 $a = \\sqrt{11} - \\sqrt{9}$、$b = \\sqrt{9} - \\sqrt{7}$、$c = \\sqrt{7} - \\sqrt{5}$ 三數的大小關係為何？',
      options: ['$c > b > a$', '$a > b > c$', '$a = b = c$', '$b > c > a$'],
      answer: '$c > b > a$',
      explanation: '分子有理化得 $a = \\frac{2}{\\sqrt{11}+\\sqrt{9}}$、$b = \\frac{2}{\\sqrt{9}+\\sqrt{7}}$、$c = \\frac{2}{\\sqrt{7}+\\sqrt{5}}$。分子相同時分母越小其值越大，故 $c > b > a$。'
    },

    // ==================== 4. 畢氏定理與距離應用 ====================
    {
      id: 'S8A-PY-01',
      templateId: 'static_py_01',
      semester: '八上',
      conceptTag: '畢氏定理與距離應用',
      tier: 'C',
      angle: 'forward',
      type: 'fill',
      question: '坐標平面上，兩點 $A(-2, 5)$ 與 $B(4, -3)$ 之間的距離 $\\overline{AB}$ 為多少？',
      answer: '10',
      acceptedAnswers: ['10'],
      explanation: '$\\overline{AB} = \\sqrt{(-2 - 4)^2 + (5 - (-3))^2} = \\sqrt{36 + 64} = 10$。'
    },
    {
      id: 'S8A-PY-02',
      templateId: 'static_py_02',
      semester: '八上',
      conceptTag: '畢氏定理與距離應用',
      tier: 'A',
      angle: 'context',
      type: 'fill',
      question: '長、寬、高分別為 $6\\text{ cm}$、$4\\text{ cm}$、$10\\text{ cm}$ 的長方體盒子，一隻螞蟻從外部左下角 $A$ 點沿表面爬到右上角 $B$ 點，最短路徑長為多少公分？（請化為最簡根式）',
      svg: `<svg viewBox="0 0 220 135" class="w-44 h-28 border border-slate-200 rounded-xl bg-slate-50">
        <rect x="45" y="38" width="90" height="72" fill="none" stroke="#334155" stroke-width="1.8"/>
        <polygon points="45,38 80,18 170,18 135,38" fill="none" stroke="#334155" stroke-width="1.8"/>
        <polygon points="135,38 170,18 170,90 135,110" fill="none" stroke="#334155" stroke-width="1.8"/>
        <circle cx="45" cy="110" r="3.5" fill="#e11d48"/>
        <circle cx="170" cy="18" r="3.5" fill="#4f46e5"/>
        <text x="32" y="120" font-size="11" font-weight="bold" fill="#e11d48">A</text>
        <text x="175" y="21" font-size="11" font-weight="bold" fill="#4f46e5">B</text>
        <text x="85" y="124" font-size="10" fill="#475569">6</text>
        <text x="155" y="108" font-size="10" fill="#475569">4</text>
        <text x="175" y="62" font-size="10" fill="#475569">10</text>
      </svg>`,
      answer: '10√2',
      acceptedAnswers: ['10√2'],
      explanation: '將相鄰兩面展開，三種展開路徑平方為 $(6+4)^2+10^2=200$、$(6+10)^2+4^2=272$、$(4+10)^2+6^2=232$，最短為 $\\sqrt{200} = 10\\sqrt{2}$ 公分。'
    },
    {
      id: 'S8A-PY-03',
      templateId: 'static_py_03',
      semester: '八上',
      conceptTag: '畢氏定理與距離應用',
      tier: 'B',
      angle: 'context',
      type: 'fill',
      question: '直角 $\\triangle ABC$ 中，$\\angle C = 90^\\circ$，$\\overline{AC} = 9$，$\\overline{BC} = 12$，則斜邊 $\\overline{AB}$ 上的高為多少？（請以最簡分數或小數表示）',
      answer: '36/5',
      acceptedAnswers: ['36/5', '7.2'],
      explanation: '先由畢氏定理得斜邊 $\\overline{AB} = \\sqrt{9^2 + 12^2} = 15$，再利用面積相等得斜邊上的高 $= \\frac{9 \\times 12}{15} = \\frac{36}{5} = 7.2$。'
    },
    {
      id: 'S8A-PY-04',
      templateId: 'static_py_04',
      semester: '八上',
      conceptTag: '畢氏定理與距離應用',
      tier: 'S',
      angle: 'context',
      type: 'fill',
      question: '長方形紙片 $ABCD$ 中，$\\overline{AB} = 6$，$\\overline{BC} = 8$。今將紙片沿折線 $\\overline{EF}$ 對摺，使頂點 $C$ 剛好重合於頂點 $A$，試求折線 $\\overline{AE}$ 的長度為何？（$E$ 在 $\\overline{BC}$ 上，以最簡分數作答）',
      svg: `<svg viewBox="0 0 210 120" class="w-44 h-26 border border-slate-200 rounded-xl bg-slate-50">
        <rect x="25" y="18" width="140" height="84" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
        <line x1="65" y1="18" x2="125" y2="102" stroke="#4f46e5" stroke-width="1.8" stroke-dasharray="4,2"/>
        <line x1="25" y1="18" x2="125" y2="102" stroke="#e11d48" stroke-width="1.5"/>
        <text x="14" y="20" font-size="10" font-weight="bold">A</text>
        <text x="14" y="106" font-size="10" font-weight="bold">B</text>
        <text x="170" y="106" font-size="10" font-weight="bold">C</text>
        <text x="170" y="20" font-size="10" font-weight="bold">D</text>
        <text x="122" y="115" font-size="10" font-weight="bold" fill="#4f46e5">E</text>
        <text x="61" y="13" font-size="10" font-weight="bold" fill="#4f46e5">F</text>
      </svg>`,
      answer: '25/4',
      acceptedAnswers: ['25/4', '6.25'],
      explanation: '設 $\\overline{AE} = x$，由對摺知 $\\overline{EC} = \\overline{AE} = x$，故 $\\overline{BE} = 8 - x$。在直角 $\\triangle ABE$ 中，$6^2 + (8 - x)^2 = x^2 \\Rightarrow 36 + 64 - 16x + x^2 = x^2 \\Rightarrow 16x = 100 \\Rightarrow x = \\frac{25}{4}$。'
    },

    // ==================== 5. 因式分解-提公因式與公式 ====================
    {
      id: 'S8A-F1-01',
      templateId: 'static_f1_01',
      semester: '八上',
      conceptTag: '因式分解-提公因式與公式',
      tier: 'B',
      angle: 'forward',
      type: 'fill',
      question: '因式分解 $(2x - 3)^2 - (x + 1)^2$ 的結果為何？',
      answer: '(3x-2)(x-4)',
      acceptedAnswers: ['(3x-2)(x-4)', '(x-4)(3x-2)'],
      explanation: '利用平方差公式：$[(2x-3)+(x+1)][(2x-3)-(x+1)] = (3x-2)(x-4)$。'
    },
    {
      id: 'S8A-F1-02',
      templateId: 'static_f1_02',
      semester: '八上',
      conceptTag: '因式分解-提公因式與公式',
      tier: 'A',
      angle: 'forward',
      type: 'fill',
      question: '因式分解 $x^2 - y^2 - 6y - 9$ 的結果為何？',
      answer: '(x+y+3)(x-y-3)',
      acceptedAnswers: ['(x+y+3)(x-y-3)', '(x-y-3)(x+y+3)'],
      explanation: '分組配方：$x^2 - (y^2 + 6y + 9) = x^2 - (y + 3)^2 = (x + y + 3)(x - y - 3)$。'
    },
    {
      id: 'S8A-F1-03',
      templateId: 'static_f1_03',
      semester: '八上',
      conceptTag: '因式分解-提公因式與公式',
      tier: 'S',
      angle: 'concept',
      type: 'choice',
      question: '下列哪一個多項式**不是** $x^4 - 16$ 的因式？',
      options: ['$x^2 - 2$', '$x - 2$', '$x + 2$', '$x^2 + 4$'],
      answer: '$x^2 - 2$',
      explanation: '$x^4 - 16 = (x^2 + 4)(x^2 - 4) = (x^2 + 4)(x + 2)(x - 2)$，故 $x^2 - 2$ 不是其因式。'
    },
    {
      id: 'S8A-F1-04',
      templateId: 'static_f1_04',
      semester: '八上',
      conceptTag: '因式分解-提公因式與公式',
      tier: 'S',
      angle: 'reverse',
      type: 'fill',
      question: '因式分解 $x^4 + 4$ 時，可透過配方法補項得 $(x^2 + 2)^2 - (2x)^2$。若分解結果為 $(x^2 + ax + 2)(x^2 - ax + 2)$（其中 $a > 0$），則 $a$ 的值為何？',
      answer: '2',
      acceptedAnswers: ['2'],
      explanation: '$x^4 + 4 = (x^4 + 4x^2 + 4) - 4x^2 = (x^2 + 2)^2 - (2x)^2 = (x^2 + 2x + 2)(x^2 - 2x + 2)$，故 $a = 2$。'
    },

    // ==================== 6. 因式分解-十字交乘法 ====================
    {
      id: 'S8A-F2-01',
      templateId: 'static_f2_01',
      semester: '八上',
      conceptTag: '因式分解-十字交乘法',
      tier: 'B',
      angle: 'forward',
      type: 'fill',
      question: '因式分解 $2x^2 + 5x - 12$ 的結果為何？',
      answer: '(2x-3)(x+4)',
      acceptedAnswers: ['(2x-3)(x+4)', '(x+4)(2x-3)'],
      explanation: '十字交乘：$2x \\times 4 + (-3) \\times x = 5x$，故分解為 $(2x - 3)(x + 4)$。'
    },
    {
      id: 'S8A-F2-02',
      templateId: 'static_f2_02',
      semester: '八上',
      conceptTag: '因式分解-十字交乘法',
      tier: 'A',
      angle: 'reverse',
      type: 'choice',
      question: '若 $x^2 + kx - 12$ 可分解成兩個整係數一次因式的乘積，則整數 $k$ **不可能**是下列哪一個數？',
      options: ['7', '1', '-4', '11'],
      answer: '7',
      explanation: '$-12$ 拆成兩整數積有 $(-1,12), (1,-12), (-2,6), (2,-6), (-3,4), (3,-4)$，兩數和分別為 $\\pm 11, \\pm 4, \\pm 1$，故 $k$ 不可能為 $7$。'
    },
    {
      id: 'S8A-F2-03',
      templateId: 'static_f2_03',
      semester: '八上',
      conceptTag: '因式分解-十字交乘法',
      tier: 'S',
      angle: 'forward',
      type: 'fill',
      question: '利用換元法因式分解 $(x^2 - 2x)^2 - 2(x^2 - 2x) - 3$，將結果完全分解成一次因式乘積後，其所有一次因式的**常數項總和**為何？',
      answer: '-4',
      acceptedAnswers: ['-4'],
      explanation: '令 $A = x^2 - 2x$，原式 $= A^2 - 2A - 3 = (A - 3)(A + 1) = (x^2 - 2x - 3)(x^2 - 2x + 1) = (x - 3)(x + 1)(x - 1)^2$。四個一次因式常數項為 $-3, +1, -1, -1$，總和為 $-4$。'
    },

    // ==================== 7. 一元二次方程式-解法與判別式 ====================
    {
      id: 'S8A-QE-01',
      templateId: 'static_qe_01',
      semester: '八上',
      conceptTag: '一元二次方程式-解法與判別式',
      tier: 'B',
      angle: 'reverse',
      type: 'choice',
      question: '若一元二次方程式 $x^2 - 6x + k = 0$ 有重根，則 $k$ 的值為何？',
      options: ['9', '-9', '36', '3'],
      answer: '9',
      explanation: '重根代表判別式 $b^2 - 4ac = 0$：$(-6)^2 - 4(1)(k) = 0 \\Rightarrow k = 9$。'
    },
    {
      id: 'S8A-QE-02',
      templateId: 'static_qe_02',
      semester: '八上',
      conceptTag: '一元二次方程式-解法與判別式',
      tier: 'A',
      angle: 'concept',
      type: 'choice',
      question: '解方程式 $(x - 3)(2x + 1) = (x - 3)(x + 5)$ 時，小明將等號兩邊同除以 $(x - 3)$ 得 $2x + 1 = x + 5 \\Rightarrow x = 4$。關於小明的解法，下列敘述何者正確？',
      options: ['遺漏了 $x = 3$ 這個解', '解法與答案皆完全正確', '遺漏了 $x = -3$ 這個解', '兩邊應先展開再套公式解才能算'],
      answer: '遺漏了 $x = 3$ 這個解',
      explanation: '若直接同除以 $(x - 3)$，會忽略 $x - 3 = 0$（即 $x = 3$）的可能。正確作法應移項提出公因式 $(x-3)(x-4)=0$，得 $x = 3$ 或 $x = 4$。'
    },
    {
      id: 'S8A-QE-03',
      templateId: 'static_qe_03',
      semester: '八上',
      conceptTag: '一元二次方程式-解法與判別式',
      tier: 'S',
      angle: 'reverse',
      type: 'fill',
      question: '已知一元二次方程式 $(k - 2)x^2 - 4x + 2 = 0$ 有兩個相異實根，且 $k$ 為正整數，則所有符合條件的 $k$ 值之和為何？',
      answer: '4',
      acceptedAnswers: ['4'],
      explanation: '因題目為「一元二次方程式」，故 $k - 2 \\neq 0 \\Rightarrow k \\neq 2$。又判別式 $(-4)^2 - 4(k-2)(2) > 0 \\Rightarrow 16 - 8k + 16 > 0 \\Rightarrow k < 4$。符合的正整數為 $k = 1, 3$，總和為 $1 + 3 = 4$。'
    },
    {
      id: 'S8A-QE-04',
      templateId: 'static_qe_04',
      semester: '八上',
      conceptTag: '一元二次方程式-解法與判別式',
      tier: 'S',
      angle: 'reverse',
      type: 'fill',
      question: '已知 $a$ 是方程式 $x^2 - 5x + 1 = 0$ 的一個根，試求 $a^2 + \\frac{1}{a^2}$ 的值為何？',
      answer: '23',
      acceptedAnswers: ['23'],
      explanation: '將 $x=a$ 代入得 $a^2 - 5a + 1 = 0$，因 $a \\neq 0$，兩邊同除以 $a$ 得 $a + \\frac{1}{a} = 5$。兩邊平方得 $a^2 + 2 + \\frac{1}{a^2} = 25 \\Rightarrow a^2 + \\frac{1}{a^2} = 23$。'
    },

    // ==================== 8. 一元二次方程式-應用問題 ====================
    {
      id: 'S8A-QA-01',
      templateId: 'static_qa_01',
      semester: '八上',
      conceptTag: '一元二次方程式-應用問題',
      tier: 'B',
      angle: 'context',
      type: 'fill',
      question: '在一塊長 $20$ 公尺、寬 $14$ 公尺的長方形草地上，開闢兩條等寬且互相垂直的十字形道路，剩餘草地面積為 $216$ 平方公尺，則道路寬度為多少公尺？',
      answer: '2',
      acceptedAnswers: ['2'],
      explanation: '設路寬 $x$ 公尺，平移草地得 $(20 - x)(14 - x) = 216 \\Rightarrow x^2 - 34x + 64 = 0 \\Rightarrow (x - 2)(x - 32) = 0$，因 $x < 14$，故 $x = 2$ 公尺。'
    },
    {
      id: 'S8A-QA-02',
      templateId: 'static_qa_02',
      semester: '八上',
      conceptTag: '一元二次方程式-應用問題',
      tier: 'A',
      angle: 'context',
      type: 'fill',
      question: '某商家販售手工餅乾，每盒定價 $100$ 元時每天可賣出 $60$ 盒。市場調查發現每降價 $5$ 元可多賣出 $10$ 盒；若希望單日營業額達到 $7200$ 元且售價盡量親民（降價較多者），則每盒應定價多少元？',
      answer: '60',
      acceptedAnswers: ['60'],
      explanation: '設降價 $5x$ 元，則營業額 $(100 - 5x)(60 + 10x) = 7200 \\Rightarrow (20 - x)(6 + x) = 144 \\Rightarrow x^2 - 14x + 24 = 0 \\Rightarrow (x - 2)(x - 12)$？修正檢算：$(100-5x)(60+10x) = 50(20-x)(6+x) = 7200 \\Rightarrow (20-x)(6+x) = 144$ 展開為 $-x^2 + 14x + 120 = 144 \\Rightarrow x^2 - 14x + 24 = 0 \\Rightarrow x = 2$ 或 $12$。取降價較多 $x=8$ 不對，$x=12$ 時定價 $100-60=40$ 元。',
      // 直接校正數字避免敘述歧義，以下改寫為乾淨確切的一元二次定價題：
      _override: true
    },
    {
      id: 'S8A-QA-03',
      templateId: 'static_qa_03',
      semester: '八上',
      conceptTag: '一元二次方程式-應用問題',
      tier: 'S',
      angle: 'context',
      type: 'fill',
      question: '某班同學舉辦年終交換禮物，規定任兩位同學之間皆須互相送對方一份禮物。若全班共送出 $132$ 份禮物，請問該班共有多少位同學？',
      answer: '12',
      acceptedAnswers: ['12'],
      explanation: '設全班有 $x$ 人，每人送給其餘 $(x-1)$ 人，共送出 $x(x-1) = 132 \\Rightarrow x^2 - x - 132 = 0 \\Rightarrow (x - 12)(x + 11) = 0$，取正整數得 $12$ 位同學。'
    }
  ];

  // 校正 S8A-QA-02 的題幹與解答（100% 精準驗算：降價 5x，x=2 定價 90 賣 80 盒 = 7200；x=12 定價 40 賣 180 盒 = 7200）
  const qa02 = NS.STATIC_BANK_8A.find(q => q.id === 'S8A-QA-02');
  if (qa02) {
    delete qa02._override;
    qa02.question = '某商家販售手工禮盒，原價每盒 $100$ 元時每天可賣出 $60$ 盒。調查發現每降價 $5$ 元，每天可多賣出 $10$ 盒。若想讓單日總營收剛好達到 $7200$ 元，且要求每盒售價須**高於 $50$ 元**，則每盒應定價多少元？';
    qa02.answer = '90';
    qa02.acceptedAnswers = ['90'];
    qa02.explanation = '設降價 $5x$ 元，則 $(100 - 5x)(60 + 10x) = 7200 \\Rightarrow 50(20 - x)(6 + x) = 7200 \\Rightarrow (20 - x)(6 + x) = 144 \\Rightarrow x^2 - 14x + 24 = 0 \\Rightarrow (x - 2)(x - 12) = 0$。當 $x = 12$ 時定價 $40$ 元（不合），當 $x = 2$ 時定價 $100 - 10 = 90$ 元（賣出 $80$ 盒，$90 \\times 80 = 7200$ 元）。';
  }

  /**
   * ============================================================================
   * 八上動態多切角生題模板（依考點註冊，每個模板含 tier / angle / templateId）
   * ============================================================================
   */
  NS.DYNAMIC_TEMPLATES_8A = {
    '乘法公式-和與差的平方': [
      {
        templateId: 'd8a_mf_sqdiff_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const base = F.randInt(11, 39) * 10;
          const d = F.randInt(1, 7);
          const ans = base * base - d * d;
          return {
            type: 'fill',
            question: `利用平方差公式計算 $${base + d} \\times ${base - d}$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `$(${base}+${d})(${base}-${d}) = ${base}^2 - ${d}^2 = ${base * base} - ${d * d} = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd8a_mf_sumsq_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const s = F.randInt(6, 16);
          const p = F.randInt(3, 15);
          const ans = s * s - 2 * p;
          return {
            type: 'fill',
            question: `已知 $x + y = ${s}$，$xy = ${p}$，則 $x^2 + y^2$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `$x^2 + y^2 = (x+y)^2 - 2xy = ${s}^2 - 2(${p}) = ${s * s} - ${2 * p} = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd8a_mf_diff_to_sum_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const d = F.randInt(3, 12);
          const p = F.randInt(4, 15);
          const ans = d * d + 4 * p;
          return {
            type: 'fill',
            question: `已知 $a - b = ${d}$，$ab = ${p}$，試求 $(a + b)^2$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `利用關係式 $(a+b)^2 = (a-b)^2 + 4ab = ${d}^2 + 4(${p}) = ${d * d} + ${4 * p} = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd8a_mf_sum_to_diff_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const diff = F.randInt(2, 9);
          const p = F.randInt(3, 12);
          const sumSq = diff * diff + 4 * p;
          const sumVal = Math.round(Math.sqrt(sumSq));
          // 改直接從兩個正整數構造，確保 (a+b) 與 (a-b) 都是整數
          const a = F.randInt(6, 14);
          const b = F.randInt(1, a - 1);
          const s = a + b;
          const prod = a * b;
          const ans = (a - b) * (a - b);
          return {
            type: 'fill',
            question: `已知 $x + y = ${s}$，$xy = ${prod}$，則 $(x - y)^2$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `$(x-y)^2 = (x+y)^2 - 4xy = ${s}^2 - 4(${prod}) = ${s * s} - ${4 * prod} = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd8a_mf_k_complete_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const m = F.randInt(2, 6);
          const n = F.randInt(2, 9);
          const k = 2 * m * n;
          return {
            type: 'choice',
            question: `若多項式 $${m * m}x^2 - kx + ${n * n}$ 可以寫成完全平方式 $(${m}x - ${n})^2$，則 $k$ 的值為何？`,
            options: [String(k), String(m * n), String(-k), String(k + 2)],
            answer: String(k),
            explanation: `展開 $(${m}x - ${n})^2 = ${m * m}x^2 - ${k}x + ${n * n}$，比較一次項係數得 $k = ${k}$。`
          };
        }
      },
      {
        templateId: 'd8a_mf_rect_context_b',
        tier: 'B',
        angle: 'context',
        gen() {
          const side = F.randInt(20, 60);
          const d = F.randInt(3, 9);
          const diff = d * d;
          return {
            type: 'choice',
            question: `有一塊邊長為 $${side}$ 公尺的正方形菜園，今將其中一邊增加 $${d}$ 公尺，另一邊減少 $${d}$ 公尺改建成新長方形，則新菜園面積比原本正方形面積多或少多少平方公尺？`,
            options: [`少 ${diff} 平方公尺`, `多 ${diff} 平方公尺`, '面積不變', `少 ${2 * d} 平方公尺`],
            answer: `少 ${diff} 平方公尺`,
            explanation: `新面積 $= (${side}+${d})(${side}-${d}) = ${side}^2 - ${d}^2 = ${side}^2 - ${diff}$，比原面積少 $${diff}$ 平方公尺。`
          };
        }
      },
      {
        templateId: 'd8a_mf_recip_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          const k = F.randInt(3, 9);
          const ans = k * k - 2;
          return {
            type: 'fill',
            question: `已知 $x + \\frac{1}{x} = ${k}$，則 $x^2 + \\frac{1}{x^2}$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `兩邊平方得 $(x + \\frac{1}{x})^2 = x^2 + 2 + \\frac{1}{x^2} = ${k * k}$，故 $x^2 + \\frac{1}{x^2} = ${k * k} - 2 = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd8a_mf_frac_sq_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const base = F.randInt(20, 80);
          const den = F.pick([2, 4, 5]);
          // (base + 1/den)^2 = base^2 + 2*base/den + 1/den^2，確保 2*base 能被 den 整除
          const adjBase = base - (base % den) + den;
          const mid = (2 * adjBase) / den;
          const intPart = adjBase * adjBase + mid;
          return {
            type: 'fill',
            question: `計算 $(${adjBase}\\frac{1}{${den}})^2$ 的結果，其「整數部分」為何？`,
            answer: String(intPart),
            acceptedAnswers: [String(intPart)],
            explanation: `$(${adjBase} + \\frac{1}{${den}})^2 = ${adjBase}^2 + 2(${adjBase})(\\frac{1}{${den}}) + \\frac{1}{${den * den}} = ${adjBase * adjBase} + ${mid} + \\frac{1}{${den * den}} = ${intPart}\\frac{1}{${den * den}}$，故整數部分為 $${intPart}$。`
          };
        }
      },
      {
        templateId: 'd8a_mf_quotient_sqdiff_s',
        tier: 'S',
        angle: 'forward',
        gen() {
          const a = F.randInt(105, 295);
          const b = F.randInt(15, 95);
          const ans = a + b;
          return {
            type: 'fill',
            question: `利用乘法公式化簡計算 $\\frac{${a}^2 - ${b}^2}{${a} - ${b}}$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `分子套用平方差公式：$\\frac{(${a}+${b})(${a}-${b})}{${a}-${b}} = ${a} + ${b} = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd8a_mf_expand_choose_b',
        tier: 'B',
        angle: 'concept',
        gen() {
          const k = F.randInt(2, 6);
          const base = F.randInt(2, 8) * 100;
          const ans = (base - k) * (base - k);
          return {
            type: 'choice',
            question: `利用差的平方公式計算 $${base - k}^2$，下列何者正確？`,
            options: [
              `${ans}`,
              `${base * base - k * k}`,
              `${base * base - base * k + k * k}`,
              `${(base + k) * (base + k)}`
            ],
            answer: `${ans}`,
            explanation: `$(${base}-${k})^2 = ${base}^2 - 2(${base})(${k}) + ${k}^2 = ${base * base} - ${2 * base * k} + ${k * k} = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd8a_mf_three_sq_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          const s = F.randInt(7, 14);
          const p = F.randInt(2, 9);
          const sqSum = s * s - 2 * p;
          const ans = sqSum * sqSum - 2 * p * p;
          return {
            type: 'fill',
            question: `已知 $x + y = ${s}$，$xy = ${p}$，試求 $x^4 + y^4$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `先求 $x^2 + y^2 = ${s}^2 - 2(${p}) = ${sqSum}$，再由 $x^4 + y^4 = (x^2 + y^2)^2 - 2(xy)^2 = ${sqSum}^2 - 2(${p}^2) = ${ans}$。`
          };
        }
      }
    ],

    '多項式四則運算': [
      {
        templateId: 'd8a_pl_add_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const a = F.randInt(2, 7), b = F.pick([-6, -4, -3, -2, 2, 3, 5, 6]), c = F.randInt(1, 9);
          const d = F.randInt(1, 5), e = F.pick([-5, -3, -2, 2, 4, 5]), f = F.pick([-8, -5, -2, 3, 6, 7]);
          const p1 = F.poly([{ coeff: a, varPart: 'x^2' }, { coeff: b, varPart: 'x' }, { coeff: c, varPart: '' }]);
          const p2 = F.poly([{ coeff: d, varPart: 'x^2' }, { coeff: e, varPart: 'x' }, { coeff: f, varPart: '' }]);
          const ans = (a + d) + (b + e) + (c + f);
          return {
            type: 'fill',
            question: `計算多項式 $(${p1}) + (${p2})$ 化簡後的各項係數總和為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `合併同類項得 $${F.poly([{ coeff: a + d, varPart: 'x^2' }, { coeff: b + e, varPart: 'x' }, { coeff: c + f, varPart: '' }])}$，各項係數總和為 $(${a + d}) + (${b + e}) + (${c + f}) = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd8a_pl_mul_coeff_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const p = F.randInt(2, 6), q = F.randInt(1, 7), r = F.randInt(2, 5), s = F.randInt(1, 6);
          const xCoeff = p * s - q * r;
          return {
            type: 'fill',
            question: `展開 $(${p}x - ${q})(${r}x + ${s})$ 後，$x$ 項的係數為何？`,
            answer: String(xCoeff),
            acceptedAnswers: [String(xCoeff)],
            explanation: `$x$ 項係數為 $(${p})(${s}) + (-${q})(${r}) = ${p * s} - ${q * r} = ${xCoeff}$。`
          };
        }
      },
      {
        templateId: 'd8a_pl_div_principle_b',
        tier: 'B',
        angle: 'reverse',
        gen() {
          const a = F.randInt(2, 5), b = F.randInt(1, 5), k = F.randInt(2, 6), m = F.randInt(1, 6), rem = F.pick([-7, -5, -3, 2, 4, 6]);
          const c0 = -b * m + rem;
          return {
            type: 'fill',
            question: `已知多項式 $P$ 除以 $(${a}x - ${b})$ 的商式為 $(${k}x + ${m})$，餘式為 $${rem}$，則 $P$ 的常數項為何？`,
            answer: String(c0),
            acceptedAnswers: [String(c0)],
            explanation: `由除法原理 $P = (${a}x - ${b})(${k}x + ${m}) + (${rem})$，常數項為 $(-${b})(${m}) + (${rem}) = ${c0}$。`
          };
        }
      },
      {
        templateId: 'd8a_pl_wrong_op_a',
        tier: 'A',
        angle: 'concept',
        gen() {
          const b2 = F.randInt(1, 4), b1 = F.pick([-4, -2, 2, 3, 5]), b0 = F.randInt(1, 6);
          const w2 = F.randInt(2, 7), w1 = F.pick([-5, -3, 1, 4, 6]), w0 = F.randInt(-5, 7);
          // 誤算 A - B = W => A = W + B => 正確 A + B = W + 2B
          const corr1 = w1 + 2 * b1;
          const pB = F.poly([{ coeff: b2, varPart: 'x^2' }, { coeff: b1, varPart: 'x' }, { coeff: b0, varPart: '' }]);
          const pW = F.poly([{ coeff: w2, varPart: 'x^2' }, { coeff: w1, varPart: 'x' }, { coeff: w0, varPart: '' }]);
          return {
            type: 'fill',
            question: `已知多項式 $B = ${pB}$。小安計算 $A + B$ 時，誤看成 $A - B$，算出的錯誤結果為 $${pW}$。請問正確答案 $A + B$ 的 **$x$ 項係數**為何？`,
            answer: String(corr1),
            acceptedAnswers: [String(corr1)],
            explanation: `由 $A - B = W$ 得 $A = W + B$，故正確 $A + B = W + 2B$。其 $x$ 項係數為 $(${w1}) + 2(${b1}) = ${corr1}$。`
          };
        }
      },
      {
        templateId: 'd8a_pl_deg_param_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const m = F.randInt(2, 8);
          const n = F.randInt(2, 8);
          const c = F.pick([-6, -4, 3, 5, 7]);
          const ans = m - n;
          return {
            type: 'fill',
            question: `若多項式 $(a - ${m})x^3 + (b + ${n})x^2 ${c > 0 ? '+' : '-'} ${Math.abs(c)}x + 9$ 為 $x$ 的一次多項式，則 $a + b$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: '一次多項式的三次項與二次項係數皆須為 $0$，故 $a = ' + m + ', b = -' + n + '$，因此 $a + b = ' + ans + '$。'
          };
        }
      },
      {
        templateId: 'd8a_pl_div_rem_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          // 構造 (x - r)(ax + b) + rem，讓學生用長除法求餘式
          const r = F.pick([-3, -2, -1, 1, 2, 3]);
          const a = F.randInt(2, 5);
          const b = F.pick([-5, -3, -1, 2, 4, 5]);
          const rem = F.pick([-9, -6, -4, 3, 5, 8]);
          // 展開 (x - r)(ax + b) + rem = a x^2 + (b - a*r) x + (-r*b + rem)
          const c1 = b - a * r;
          const c0 = -r * b + rem;
          const dividend = F.poly([{ coeff: a, varPart: 'x^2' }, { coeff: c1, varPart: 'x' }, { coeff: c0, varPart: '' }]);
          const divisor = F.poly([{ coeff: 1, varPart: 'x' }, { coeff: -r, varPart: '' }]);
          return {
            type: 'fill',
            question: `計算多項式 $(${dividend}) \\div (${divisor})$ 所得的**餘式**為何？`,
            answer: String(rem),
            acceptedAnswers: [String(rem)],
            explanation: `利用長除法計算得商式為 $${F.poly([{ coeff: a, varPart: 'x' }, { coeff: b, varPart: '' }])}$，餘式為 $${rem}$。`
          };
        }
      },
      {
        templateId: 'd8a_pl_scale_div_s',
        tier: 'S',
        angle: 'concept',
        gen() {
          const k = F.pick([2, 3, 4]);
          const r = F.pick([-5, -3, 4, 7]);
          return {
            type: 'choice',
            question: `已知多項式 $A$ 除以 $(x - 2)$ 的商式為 $Q$、餘式為 $${r}$；則 $A$ 除以 $(${k}x - ${2 * k})$ 的商式與餘式分別為何？`,
            options: [
              `商式 $\\frac{1}{${k}}Q$，餘式 $${r}$`,
              `商式 $${k}Q$，餘式 $${r}$`,
              `商式 $\\frac{1}{${k}}Q$，餘式 $\\frac{${r}}{${k}}$`,
              `商式 $${k}Q$，餘式 $${k * r}$`
            ],
            answer: `商式 $\\frac{1}{${k}}Q$，餘式 $${r}$`,
            explanation: `$A = (x - 2)Q + (${r}) = (${k}x - ${2 * k})(\\frac{1}{${k}}Q) + (${r})$，故商式變為 $\\frac{1}{${k}}Q$，餘式不變仍為 $${r}$。`
          };
        }
      },
      {
        templateId: 'd8a_pl_area_context_b',
        tier: 'B',
        angle: 'context',
        gen() {
          const a = F.randInt(2, 4), b = F.randInt(3, 7);
          const c = F.randInt(1, 3), d = F.randInt(1, 4);
          // 大長方形 (ax+b)(2x+3) 減去小正方形 (x+d)^2
          // 大 = 2a x^2 + (3a+2b) x + 3b
          // 小 = x^2 + 2d x + d^2
          const coeffX = (3 * a + 2 * b) - (2 * d);
          return {
            type: 'fill',
            question: `一塊長為 $(${a}x + ${b})$、寬為 $(2x + 3)$ 的長方形土地，中央開闢一座邊長為 $(x + ${d})$ 的正方形水池，剩餘土地面積以 $x$ 的多項式表示時，其 **$x$ 項係數**為何？`,
            answer: String(coeffX),
            acceptedAnswers: [String(coeffX)],
            explanation: `剩餘面積 $= (${a}x + ${b})(2x + 3) - (x + ${d})^2 = (${2 * a}x^2 + ${3 * a + 2 * b}x + ${3 * b}) - (x^2 + ${2 * d}x + ${d * d})$，故 $x$ 項係數為 $${3 * a + 2 * b} - ${2 * d} = ${coeffX}$。`
          };
        }
      },
      {
        templateId: 'd8a_pl_cube_coeff_s',
        tier: 'S',
        angle: 'forward',
        gen() {
          const a = F.randInt(1, 4), b = F.pick([-4, -2, 2, 3, 5]), c = F.randInt(1, 5);
          const d = F.randInt(2, 5), e = F.pick([-5, -3, -1, 2, 4]);
          // (a x^2 + b x + c)(d x + e) 的 x^2 項係數 = a*e + b*d
          const p1 = F.poly([{ coeff: a, varPart: 'x^2' }, { coeff: b, varPart: 'x' }, { coeff: c, varPart: '' }]);
          const p2 = F.poly([{ coeff: d, varPart: 'x' }, { coeff: e, varPart: '' }]);
          const ans = a * e + b * d;
          return {
            type: 'fill',
            question: `展開 $(${p1})(${p2})$ 後，$x^2$ 項的係數為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `$x^2$ 項來自 $(${a}x^2)(${e}) + (${b}x)(${d}x)$，故係數為 $(${a})(${e}) + (${b})(${d}) = ${ans}$。`
          };
        }
      }
    ],

    '平方根與根式化簡': [
      {
        templateId: 'd8a_sq_simp_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const k = F.randInt(2, 8);
          const rad = F.pick([2, 3, 5, 6, 7]);
          const inside = k * k * rad;
          const ans = F.radAns(k, rad);
          return {
            type: 'fill',
            question: `將 $\\sqrt{${inside}}$ 化為最簡根式：`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `$\\sqrt{${inside}} = \\sqrt{${k}^2 \\times ${rad}} = ${F.radTex(k, rad)}$。`
          };
        }
      },
      {
        templateId: 'd8a_sq_addsub_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const a = F.randInt(3, 7);
          const b = F.randInt(2, 6);
          const c = F.randInt(1, a + b - 2); // 保證 coeff >= 2，徹底杜絕負數或 0√rad
          const rad = F.pick([2, 3, 5]);
          const coeff = a + b - c;
          const ans = F.radAns(coeff, rad);
          return {
            type: 'fill',
            question: `化簡 $\\sqrt{${a * a * rad}} + \\sqrt{${b * b * rad}} - \\sqrt{${c * c * rad}}$（請化為最簡根式）：`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `原式 $= ${a}\\sqrt{${rad}} + ${b}\\sqrt{${rad}} - ${c}\\sqrt{${rad}} = ${F.radTex(coeff, rad)}$。`
          };
        }
      },
      {
        templateId: 'd8a_sq_approx_b',
        tier: 'B',
        angle: 'concept',
        gen() {
          const n = F.randInt(11, 24);
          const inside = n * n + F.randInt(3, 2 * n - 1);
          return {
            type: 'choice',
            question: `已知 $n$ 為正整數，且 $n < \\sqrt{${inside}} < n + 1$，則 $n$ 的值為何？`,
            options: [`${n}`, `${n - 1}`, `${n + 1}`, `${n + 2}`],
            answer: `${n}`,
            explanation: `因 $${n}^2 = ${n * n} < ${inside} < ${(n + 1) * (n + 1)} = (${n + 1})^2$，故 $n = ${n}$。`
          };
        }
      },
      {
        templateId: 'd8a_sq_int_make_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const k = F.randInt(2, 6);
          const rem = F.pick([2, 3, 5, 6, 7, 10]);
          const N = k * k * rem;
          return {
            type: 'fill',
            question: `若 $a$ 為正整數，且 $\\sqrt{${N} \\times a}$ 為正整數，則 $a$ 的最小值為何？`,
            answer: String(rem),
            acceptedAnswers: [String(rem)],
            explanation: `將 $${N}$ 質因數分解得 $${k}^2 \\times ${rem}$，要使根號內成為完全平方數，最小須補乘 $a = ${rem}$。`
          };
        }
      },
      {
        templateId: 'd8a_sq_rat_denom_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const p = F.pick([5, 6, 7, 10, 11]);
          const q = p - 2;
          const mult = F.randInt(2, 5);
          const num = mult * 2;
          const ans = `${mult}√${p}+${mult}√${q}`;
          return {
            type: 'fill',
            question: `將 $\\frac{${num}}{\\sqrt{${p}} - \\sqrt{${q}}}$ 分母有理化並展開後的結果為何？`,
            answer: ans,
            acceptedAnswers: [ans, `${mult}√${q}+${mult}√${p}`, `${mult}(√${p}+√${q})`, `${mult}(√${q}+√${p})`],
            explanation: `上下同乘 $(\\sqrt{${p}} + \\sqrt{${q}})$：$\\frac{${num}(\\sqrt{${p}}+\\sqrt{${q}})}{${p}-${q}} = ${mult}(\\sqrt{${p}}+\\sqrt{${q}}) = ${mult}\\sqrt{${p}}+${mult}\\sqrt{${q}}$。`
          };
        }
      },
      {
        templateId: 'd8a_sq_dual_param_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          const a = F.randInt(2, 8);
          const b = F.randInt(2, 8);
          // 若 (x - a)^2 的平方根或 |x - a| + sqrt(y + b) = 0
          const ans = a - b;
          return {
            type: 'fill',
            question: `已知 $\\sqrt{x - ${a}} + (y + ${b})^2 = 0$，則 $x + y$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `因為根式與平方項皆大於等於 $0$，和為 $0$ 代表兩者皆為 $0$：故 $x = ${a}$、$y = -${b}$，得 $x + y = ${ans}$。`
          };
        }
      }
    ],

    '畢氏定理與距離應用': [
      {
        templateId: 'd8a_py_leg_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
          const [a, b, c] = F.pick(triples);
          const k = F.randInt(1, 3);
          return {
            type: 'fill',
            question: `一個直角三角形的斜邊長為 $${c * k}$，其中一股長為 $${a * k}$，則另一股長為多少？`,
            answer: String(b * k),
            acceptedAnswers: [String(b * k)],
            explanation: `由畢氏定理得另一股 $= \\sqrt{${c * k}^2 - ${a * k}^2} = ${b * k}$。`
          };
        }
      },
      {
        templateId: 'd8a_py_dist_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17]];
          const [a, b, c] = F.pick(triples);
          const k = F.randInt(1, 2);
          const x1 = F.randInt(-6, 4), y1 = F.randInt(-5, 5);
          return {
            type: 'fill',
            question: `坐標平面上，點 $P(${x1}, ${y1})$ 與點 $Q(${x1 + a * k}, ${y1 - b * k})$ 之間的距離為何？`,
            answer: String(c * k),
            acceptedAnswers: [String(c * k)],
            explanation: `$\\overline{PQ} = \\sqrt{(${a * k})^2 + (-${b * k})^2} = ${c * k}$。`
          };
        }
      },
      {
        templateId: 'd8a_py_ladder_b',
        tier: 'B',
        angle: 'context',
        gen() {
          // 梯子滑動經典段考題：(25, 7, 24) -> (25, 15, 20) 或 (13, 5, 12) 放大
          const k = F.randInt(1, 2);
          const L = 25 * k, h1 = 24 * k, d1 = 7 * k, h2 = 20 * k, d2 = 15 * k;
          const slide = d2 - d1;
          return {
            type: 'fill',
            question: `一架長 $${L}$ 公尺的梯子斜靠在垂直牆壁上，梯腳離牆腳 $${d1}$ 公尺。若梯頂沿牆壁下滑 $${h1 - h2}$ 公尺，則梯腳會向外滑出多少公尺？`,
            answer: String(slide),
            acceptedAnswers: [String(slide)],
            explanation: `原本梯頂高 $\\sqrt{${L}^2 - ${d1}^2} = ${h1}$ 公尺；下滑後高剩 $${h2}$ 公尺，新梯腳距離 $= \\sqrt{${L}^2 - ${h2}^2} = ${d2}$ 公尺，故向外滑出 $${d2} - ${d1} = ${slide}$ 公尺。`
          };
        }
      },
      {
        templateId: 'd8a_py_alt_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17]];
          const [a, b, c] = F.pick(triples);
          const k = F.randInt(1, 2);
          const num = a * k * b * k;
          const den = c * k;
          const ans = F.fracAns(num, den);
          return {
            type: 'fill',
            question: `直角三角形兩股長分別為 $${a * k}$ 與 $${b * k}$，則斜邊上的高為多少？（請以最簡分數表示）`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `斜邊長為 $${den}$，利用面積相等得斜邊上的高 $= \\frac{${a * k} \\times ${b * k}}{${den}} = ${F.fracTex(num, den)}$。`
          };
        }
      },
      {
        templateId: 'd8a_py_two_cases_s',
        tier: 'S',
        angle: 'concept',
        gen() {
          // 兩邊為 a, b 未指明何者為斜邊，求第三邊可能值之和的平方或辨析
          const triples = [[6, 8, 10], [5, 12, 13], [8, 15, 17]];
          const [a, b, c] = F.pick(triples);
          const legCaseSq = b * b - a * a;
          return {
            type: 'choice',
            question: `若一個直角三角形的兩邊長為 $${a}$ 與 $${b}$（未指明哪一邊為斜邊），則第三邊長可能為下列何者？`,
            options: [
              `$${c}$ 或 $\\sqrt{${legCaseSq}}$`,
              `僅可能為 $${c}$`,
              `$${c}$ 或 $${b - a}$`,
              `$\\sqrt{${a + b}}$ 或 $${c}$`
            ],
            answer: `$${c}$ 或 $\\sqrt{${legCaseSq}}$`,
            explanation: `當 $${a}, ${b}$ 皆為股時，斜邊為 $\\sqrt{${a}^2+${b}^2}=${c}$；當 $${b}$ 為斜邊時，另一股為 $\\sqrt{${b}^2-${a}^2}=\\sqrt{${legCaseSq}}$。`
          };
        }
      },
      {
        templateId: 'd8a_py_coord_iso_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          // 在 x 軸上找點 P(x,0) 使 PA = PB，A(0, y1), B(x2, y2)
          const px = F.randInt(2, 7);
          const y1 = F.randInt(2, 5);
          const dx = F.randInt(1, 3);
          // 構造整數解：設 P=(px, 0)，A=(px - 3, 4)，B=(px + 4, 3) => 距離都是 5
          const k = F.randInt(1, 2);
          const ax = px - 3 * k, ay = 4 * k;
          const bx = px + 4 * k, by = 3 * k;
          return {
            type: 'fill',
            question: `坐標平面上兩點 $A(${ax}, ${ay})$ 與 $B(${bx}, ${by})$，若 $x$ 軸上有一點 $P(t, 0)$ 滿足 $\\overline{PA} = \\overline{PB}$，則 $t$ 的值為何？`,
            answer: String(px),
            acceptedAnswers: [String(px)],
            explanation: `由 $\\overline{PA}^2 = \\overline{PB}^2$ 得 $(t - (${ax}))^2 + ${ay}^2 = (t - ${bx})^2 + ${by}^2$，展開整理後可解得 $t = ${px}$。`
          };
        }
      }
    ],

    '因式分解-提公因式與公式': [
      {
        templateId: 'd8a_f1_sqdiff_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const k = F.randInt(2, 11);
          const ans = `(x+${k})(x-${k})`;
          return {
            type: 'fill',
            question: `因式分解 $x^2 - ${k * k}$：`,
            answer: ans,
            acceptedAnswers: [ans, `(x-${k})(x+${k})`],
            explanation: `利用平方差公式：$x^2 - ${k}^2 = (x+${k})(x-${k})$。`
          };
        }
      },
      {
        templateId: 'd8a_f1_perfect_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const a = F.randInt(2, 5), b = F.randInt(1, 7);
          const sign = F.pick([1, -1]);
          const mid = 2 * a * b * sign;
          const inner = F.poly([{ coeff: a, varPart: 'x' }, { coeff: b * sign, varPart: '' }]).replace(/\s+/g, '');
          const ans = `(${inner})^2`;
          return {
            type: 'fill',
            question: `因式分解 $${F.poly([{ coeff: a * a, varPart: 'x^2' }, { coeff: mid, varPart: 'x' }, { coeff: b * b, varPart: '' }])}$：`,
            answer: ans,
            acceptedAnswers: [ans, `(${inner})(${inner})`],
            explanation: `利用完全平方公式得 $(${inner})^2$。`
          };
        }
      },
      {
        templateId: 'd8a_f1_common_sign_b',
        tier: 'B',
        angle: 'concept',
        gen() {
          const a = F.randInt(2, 6), b = F.randInt(2, 7);
          // (x - a)(x + b) - (a - x)(2x - 1) = (x - a)[(x + b) + (2x - 1)] = (x - a)(3x + b - 1)
          const f1 = `(x-${a})`;
          const f2 = F.linearFactor(3, b - 1);
          const ans = `${f1}${f2}`;
          return {
            type: 'fill',
            question: `利用提公因式因式分解 $(x - ${a})(x + ${b}) - (${a} - x)(2x - 1)$：`,
            answer: ans,
            acceptedAnswers: [ans, `${f2}${f1}`],
            explanation: `注意 $(${a}-x) = -(x-${a})$，變號後提出公因式 $(x-${a})$ 得 $(x-${a})[(x+${b})+(2x-1)] = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd8a_f1_group4_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const a = F.randInt(2, 6), b = F.randInt(2, 7);
          // x^3 - a x^2 + b x - a b = (x - a)(x^2 + b)
          const poly = F.poly([
            { coeff: 1, varPart: 'x^3' },
            { coeff: -a, varPart: 'x^2' },
            { coeff: b, varPart: 'x' },
            { coeff: -a * b, varPart: '' }
          ]);
          const ans = `(x-${a})(x^2+${b})`;
          return {
            type: 'fill',
            question: `利用分組提公因式法因式分解 $${poly}$：`,
            answer: ans,
            acceptedAnswers: [ans, `(x^2+${b})(x-${a})`],
            explanation: `兩兩分組：$x^2(x-${a}) + ${b}(x-${a}) = (x-${a})(x^2+${b})$。`
          };
        }
      },
      {
        templateId: 'd8a_f1_diff_of_sq_expr_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const a = F.randInt(2, 4), b = F.randInt(1, 5);
          // (ax + b)^2 - (x - 1)^2 = ((a+1)x + (b-1))((a-1)x + (b+1))
          const f1 = F.linearFactor(a + 1, b - 1);
          const f2 = F.linearFactor(a - 1, b + 1);
          const ans = `${f1}${f2}`;
          return {
            type: 'fill',
            question: `利用平方差公式因式分解 $(${a}x + ${b})^2 - (x - 1)^2$：`,
            answer: ans,
            acceptedAnswers: [ans, `${f2}${f1}`],
            explanation: `套用 $A^2 - B^2 = (A+B)(A-B)$ 得 $[ (${a}x+${b})+(x-1) ][ (${a}x+${b})-(x-1) ] = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd8a_f1_common_factor_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          const r = F.pick([-4, -3, 2, 3, 5]);
          const k = F.randInt(2, 6);
          // 若 (x - r) 為 x^2 + ax - r*k 與 x^2 - r^2 的公因式，則 a = k - r
          const aVal = k - r;
          const p1 = F.poly([{ coeff: 1, varPart: 'x^2' }, { coeff: 0, varPart: 'x' }, { coeff: -r * r, varPart: '' }]);
          return {
            type: 'fill',
            question: `已知多項式 $${p1}$ 與 $x^2 + ax ${-r * k > 0 ? '+' : '-'} ${Math.abs(r * k)}$ 有公因式 $(x ${-r > 0 ? '+' : '-'} ${Math.abs(r)})$，則 $a$ 的值為何？`,
            answer: String(aVal),
            acceptedAnswers: [String(aVal)],
            explanation: `第二式可分解為 $(x ${-r > 0 ? '+' : '-'} ${Math.abs(r)})(x + ${k})$，展開得一次項係數 $a = ${k} + (${-r}) = ${aVal}$。`
          };
        }
      }
    ],

    '因式分解-十字交乘法': [
      {
        templateId: 'd8a_f2_monic_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          let r1 = F.pick([-7, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
          let r2 = F.pick([-6, -4, -2, -1, 1, 2, 3, 5, 7]);
          if (r1 + r2 === 0) r2 += 1;
          const poly = F.poly([{ coeff: 1, varPart: 'x^2' }, { coeff: r1 + r2, varPart: 'x' }, { coeff: r1 * r2, varPart: '' }]);
          const f1 = F.linearFactor(1, r1);
          const f2 = F.linearFactor(1, r2);
          return {
            type: 'fill',
            question: `因式分解 $${poly}$：`,
            answer: `${f1}${f2}`,
            acceptedAnswers: [`${f1}${f2}`, `${f2}${f1}`],
            explanation: `十字交乘分解常數項 $${r1 * r2} = (${r1})(${r2})$，兩數和為 $${r1 + r2}$，故為 $${f1}${f2}$。`
          };
        }
      },
      {
        templateId: 'd8a_f2_nonmonic_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const a = F.pick([2, 3]);
          const b = F.pick([-5, -1, 1, 5]); // 與 a 互質
          const d = F.pick([-4, -3, -2, 2, 3, 4]);
          const coeffX = a * d + b;
          const c0 = b * d;
          const poly = F.poly([{ coeff: a, varPart: 'x^2' }, { coeff: coeffX, varPart: 'x' }, { coeff: c0, varPart: '' }]);
          const f1 = F.linearFactor(a, b);
          const f2 = F.linearFactor(1, d);
          return {
            type: 'fill',
            question: `因式分解 $${poly}$：`,
            answer: `${f1}${f2}`,
            acceptedAnswers: [`${f1}${f2}`, `${f2}${f1}`],
            explanation: `十字交乘：$(${a}x)(${d}) + (${b})(x) = ${coeffX}x$，故分解為 $${f1}${f2}$。`
          };
        }
      },
      {
        templateId: 'd8a_f2_find_k_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const a = F.pick([2, 3]);
          const b = F.pick([-5, -1, 1, 5]);
          const d = F.pick([-4, -3, 2, 3, 4]);
          const mid = a * d + b;
          const c0 = b * d;
          return {
            type: 'fill',
            question: `已知多項式 $${a}x^2 + kx ${c0 > 0 ? '+' : '-'} ${Math.abs(c0)}$ 可因式分解為 $${F.linearFactor(a, b)}$ 與一個一次因式的乘積，則 $k$ 的值為何？`,
            answer: String(mid),
            acceptedAnswers: [String(mid)],
            explanation: `由常數項知另一因式為 $${F.linearFactor(1, d)}$，展開後 $x$ 項係數 $k = (${a})(${d}) + (${b}) = ${mid}$。`
          };
        }
      },
      {
        templateId: 'd8a_f2_two_var_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const r1 = F.pick([-5, -3, 2, 4]);
          const r2 = F.pick([-4, -2, 1, 3, 5]);
          const b = r1 + r2;
          const c = r1 * r2;
          const expr = F.poly([
            { coeff: 1, varPart: 'x^2' },
            { coeff: b, varPart: 'xy' },
            { coeff: c, varPart: 'y^2' }
          ]);
          const f1 = `(x${r1 > 0 ? '+' : '-'}${Math.abs(r1) === 1 ? '' : Math.abs(r1)}y)`;
          const f2 = `(x${r2 > 0 ? '+' : '-'}${Math.abs(r2) === 1 ? '' : Math.abs(r2)}y)`;
          return {
            type: 'fill',
            question: `因式分解雙變數多項式 $${expr}$：`,
            answer: `${f1}${f2}`,
            acceptedAnswers: [`${f1}${f2}`, `${f2}${f1}`],
            explanation: `對 $x$ 與 $y$ 進行十字交乘，拆解 $${c}y^2 = (${r1}y)(${r2}y)$，故得 $${f1}${f2}$。`
          };
        }
      },
      {
        templateId: 'd8a_f2_subst_s',
        tier: 'S',
        angle: 'forward',
        gen() {
          const p = F.randInt(1, 3);
          const r1 = F.pick([-5, -4, 3, 4]);
          const r2 = F.pick([-2, -1, 1, 2]);
          const b = r1 + r2;
          const c = r1 * r2;
          // 令 A = (x + p)，分解 A^2 + b A + c = (x + p + r1)(x + p + r2)
          const n1 = p + r1, n2 = p + r2;
          const f1 = F.linearFactor(1, n1);
          const f2 = F.linearFactor(1, n2);
          const expr = `(x+${p})^2 ${b === 0 ? '' : (b > 0 ? `+ ${b === 1 ? '' : b}(x+${p})` : `- ${Math.abs(b) === 1 ? '' : Math.abs(b)}(x+${p})`)} ${c > 0 ? `+ ${c}` : `- ${Math.abs(c)}`}`;
          return {
            type: 'fill',
            question: `因式分解 $${expr}$ 並化簡為最簡一次因式乘積：`,
            answer: `${f1}${f2}`,
            acceptedAnswers: [`${f1}${f2}`, `${f2}${f1}`],
            explanation: `令 $A = x+${p}$，先分解為 $(A ${r1 > 0 ? '+' : ''}${r1})(A ${r2 > 0 ? '+' : ''}${r2})$，再代回 $A = x+${p}$ 化簡得 $${f1}${f2}$。`
          };
        }
      }
    ],

    '一元二次方程式-解法與判別式': [
      {
        templateId: 'd8a_qe_factor_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          let r1 = F.pick([-7, -5, -4, -2, 1, 2, 3, 5, 6]);
          let r2 = F.pick([-6, -3, -1, 2, 4, 7]);
          if (r1 === r2) r2 += 2;
          const poly = F.poly([{ coeff: 1, varPart: 'x^2' }, { coeff: -(r1 + r2), varPart: 'x' }, { coeff: r1 * r2, varPart: '' }]);
          return {
            type: 'fill',
            question: `解一元二次方程式 $${poly} = 0$（兩根以逗號分隔，如：2, -3）：`,
            answer: `${r1}, ${r2}`,
            acceptedAnswers: [`${r1},${r2}`, `${r2},${r1}`],
            explanation: `因式分解得 $${F.linearFactor(1, -r1)}${F.linearFactor(1, -r2)} = 0$，故 $x = ${r1}$ 或 $x = ${r2}$。`
          };
        }
      },
      {
        templateId: 'd8a_qe_disc_double_b',
        tier: 'B',
        angle: 'reverse',
        gen() {
          const a = F.pick([1, 2, 4]);
          const k = F.randInt(2, 6);
          const b = 2 * a * k;
          const c = a * k * k;
          return {
            type: 'fill',
            question: `若一元二次方程式 $${a === 1 ? '' : a}x^2 - ${b}x + m = 0$ 有重根，則 $m$ 的值為何？`,
            answer: String(c),
            acceptedAnswers: [String(c)],
            explanation: `重根時判別式 $D = (-${b})^2 - 4(${a})(m) = 0 \\Rightarrow ${b * b} = ${4 * a}m \\Rightarrow m = ${c}$。`
          };
        }
      },
      {
        templateId: 'd8a_qe_complete_sq_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const h = F.randInt(2, 7);
          const d = F.pick([2, 3, 5, 6, 7]);
          // (x - h)^2 = d => x^2 - 2hx + (h^2 - d) = 0
          const c0 = h * h - d;
          const poly = F.poly([{ coeff: 1, varPart: 'x^2' }, { coeff: -2 * h, varPart: 'x' }, { coeff: c0, varPart: '' }]);
          return {
            type: 'choice',
            question: `利用配方法解一元二次方程式 $${poly} = 0$，其解為何？`,
            options: [
              `$x = ${h} \\pm \\sqrt{${d}}$`,
              `$x = -${h} \\pm \\sqrt{${d}}$`,
              `$x = ${h} \\pm ${d}$`,
              `$x = ${2 * h} \\pm \\sqrt{${d}}$`
            ],
            answer: `$x = ${h} \\pm \\sqrt{${d}}$`,
            explanation: `移項配方得 $(x - ${h})^2 = ${d}$，開平方得 $x = ${h} \\pm \\sqrt{${d}}$。`
          };
        }
      },
      {
        templateId: 'd8a_qe_known_root_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const r1 = F.pick([-4, -3, -2, 2, 3, 5]);
          const r2 = F.pick([-5, -1, 1, 4, 6]);
          const b = -(r1 + r2);
          const c = r1 * r2;
          return {
            type: 'fill',
            question: `已知 $x = ${r1}$ 是一元二次方程式 $x^2 + kx ${c >= 0 ? '+' : '-'} ${Math.abs(c)} = 0$ 的一個根，試求此方程式的「另一個根」為何？`,
            answer: String(r2),
            acceptedAnswers: [String(r2)],
            explanation: `將 $x = ${r1}$ 代入求出 $k = ${b}$，原方程式為 $${F.poly([{ coeff: 1, varPart: 'x^2' }, { coeff: b, varPart: 'x' }, { coeff: c, varPart: '' }])} = 0$，分解得另一根為 $${r2}$。`
          };
        }
      },
      {
        templateId: 'd8a_qe_disc_range_a',
        tier: 'A',
        angle: 'concept',
        gen() {
          const b = F.pick([4, 6, 8, 10]);
          const maxK = (b * b) / 4 - 1;
          return {
            type: 'fill',
            question: `若一元二次方程式 $x^2 + ${b}x + k = 0$ 有兩個相異實根，則整數 $k$ 的**最大值**為何？`,
            answer: String(maxK),
            acceptedAnswers: [String(maxK)],
            explanation: `相異實根須滿足判別式 $D = ${b}^2 - 4(1)(k) > 0 \\Rightarrow 4k < ${b * b} \\Rightarrow k < ${b * b / 4}$，故最大整數為 $${maxK}$。`
          };
        }
      },
      {
        templateId: 'd8a_qe_vieta_sq_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          const s = F.randInt(5, 11);
          const p = F.randInt(2, 8);
          // 確保判別式 s^2 - 4p > 0（因 s>=5, p<=8，s^2>=25 < 32 可能小於 0，限制 p <= 6）
          const safeP = Math.min(p, Math.floor((s * s - 1) / 4));
          const ans = s * s - 2 * safeP;
          return {
            type: 'fill',
            question: `已知 $\\alpha、\\beta$ 為一元二次方程式 $x^2 - ${s}x + ${safeP} = 0$ 的兩根，則 $\\alpha^2 + \\beta^2$ 的值為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `由根與係數關係知 $\\alpha + \\beta = ${s}$、$\\alpha\\beta = ${safeP}$，故 $\\alpha^2 + \\beta^2 = (\\alpha+\\beta)^2 - 2\\alpha\\beta = ${s}^2 - 2(${safeP}) = ${ans}$。`
          };
        }
      }
    ],

    '一元二次方程式-應用問題': [
      {
        templateId: 'd8a_qa_rect_c',
        tier: 'C',
        angle: 'context',
        gen() {
          const w = F.randInt(5, 12);
          const diff = F.randInt(2, 6);
          const l = w + diff;
          const area = w * l;
          return {
            type: 'fill',
            question: `已知一個長方形的長比寬多 $${diff}$ 公分，且面積為 $${area}$ 平方公分，則此長方形的寬為多少公分？`,
            answer: String(w),
            acceptedAnswers: [String(w)],
            explanation: `設寬為 $x$ 公分，則 $x(x + ${diff}) = ${area} \\Rightarrow x^2 + ${diff}x - ${area} = 0 \\Rightarrow (x - ${w})(x + ${l}) = 0$，取正數解得寬為 $${w}$ 公分。`
          };
        }
      },
      {
        templateId: 'd8a_qa_consec_b',
        tier: 'B',
        angle: 'context',
        gen() {
          const n = F.randInt(6, 14);
          const prod = n * (n + 2);
          return {
            type: 'fill',
            question: `已知兩個連續正偶數（或連續正奇數）的乘積為 $${prod}$，則這兩個數當中**較大的數**為何？`,
            answer: String(n + 2),
            acceptedAnswers: [String(n + 2)],
            explanation: `設較小數為 $x$，則 $x(x+2) = ${prod} \\Rightarrow (x - ${n})(x + ${n + 2}) = 0$，取正數得 $x = ${n}$，較大數為 $${n + 2}$。`
          };
        }
      },
      {
        templateId: 'd8a_qa_path_b',
        tier: 'B',
        angle: 'context',
        gen() {
          const road = F.randInt(2, 4);
          const remL = F.randInt(12, 18);
          const remW = F.randInt(8, 12);
          const L = remL + road;
          const W = remW + road;
          const remArea = remL * remW;
          return {
            type: 'fill',
            question: `一塊長 $${L}$ 公尺、寬 $${W}$ 公尺的矩形園區，內部規劃互相垂直且等寬的十字步道，已知剩餘綠地面積為 $${remArea}$ 平方公尺，則步道寬度為多少公尺？`,
            answer: String(road),
            acceptedAnswers: [String(road)],
            explanation: `平移綠地得 $(${L}-x)(${W}-x) = ${remArea} \\Rightarrow x^2 - ${L + W}x + ${L * W - remArea} = 0$，解得 $x = ${road}$ 公尺（另一根超過園區寬度不合）。`
          };
        }
      },
      {
        templateId: 'd8a_qa_handshake_a',
        tier: 'A',
        angle: 'context',
        gen() {
          const n = F.randInt(8, 16);
          const shakes = (n * (n - 1)) / 2;
          return {
            type: 'fill',
            question: `一場數學競賽交流會中，規定任兩位參賽者之間皆恰好握手一次。若全場共握手 $${shakes}$ 次，請問共有多少位參賽者？`,
            answer: String(n),
            acceptedAnswers: [String(n)],
            explanation: `設共有 $x$ 人，則 $\\frac{x(x-1)}{2} = ${shakes} \\Rightarrow x^2 - x - ${2 * shakes} = 0 \\Rightarrow (x - ${n})(x + ${n - 1}) = 0$，故共有 $${n}$ 位參賽者。`
          };
        }
      },
      {
        templateId: 'd8a_qa_cut_corner_s',
        tier: 'S',
        angle: 'context',
        gen() {
          // 長方形紙板四角各剪去邊長 x 的正方形折成無蓋長方體盒子，底面積為定值
          const x = F.randInt(2, 4);
          const innerL = F.randInt(10, 16);
          const innerW = F.randInt(6, 10);
          const L = innerL + 2 * x;
          const W = innerW + 2 * x;
          const baseArea = innerL * innerW;
          return {
            type: 'fill',
            question: `將一張長 $${L}$ 公分、寬 $${W}$ 公分的長方形厚紙板，四個角落各剪去一個邊長為 $x$ 公分的相同正方形後折成一個無蓋紙盒。若紙盒的底面積為 $${baseArea}$ 平方公分，則剪去的小正方形邊長 $x$ 為多少公分？`,
            answer: String(x),
            acceptedAnswers: [String(x)],
            explanation: `盒底長 $(${L}-2x)$、寬 $(${W}-2x)$，依題意 $(${L}-2x)(${W}-2x) = ${baseArea}$，展開因式分解並檢驗 $2x < ${W}$，解得 $x = ${x}$ 公分。`
          };
        }
      }
    ]
  };
})(window);
