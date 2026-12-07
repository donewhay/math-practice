/**
 * ============================================================================
 * 國中九年級下學期（九下）數學題庫與多切角動態生題模板
 * ============================================================================
 * 涵蓋 8 大核心考點（二次函數圖形平移、配方極值、二次函數應用、四分位數與盒狀圖、機率與樹狀圖、柱體錐體、圓錐展開圖、九下跨單元綜合）
 */
(function (global) {
  'use strict';

  const NS = (global.MathPractice = global.MathPractice || {});
  const F = NS.MathFmt;

  NS.STATIC_BANK_9B = [
    // ==================== 1. 二次函數圖形與平移 ====================
    {
      id: 'S9B-QF-01',
      templateId: 's9b_qf_01',
      semester: '九下',
      conceptTag: '二次函數圖形與平移',
      tier: 'B',
      angle: 'concept',
      type: 'choice',
      question: '下列四個二次函數的拋物線圖形中，哪一個的**開口最小**（最窄）？',
      options: ['$y = -4x^2 + 3$', '$y = 2x^2 - 5$', '$y = \\frac{1}{2}x^2 + 1$', '$y = -3x^2$'],
      answer: '$y = -4x^2 + 3$',
      explanation: '開口大小取決於二次項係數的絕對值 $|a|$，$|a|$ 越大開口越小。$|-4| = 4$ 最大，故開口最小。'
    },
    {
      id: 'S9B-QF-02',
      templateId: 's9b_qf_02',
      semester: '九下',
      conceptTag: '二次函數圖形與平移',
      tier: 'A',
      angle: 'reverse',
      type: 'fill',
      question: '將二次函數 $y = 2(x - 1)^2 + 3$ 的圖形向左平移 $4$ 單位、再向下平移 $5$ 單位後，所得新拋物線的頂點為 $(h, k)$，則 $h + k$ 的值為何？',
      answer: '-5',
      acceptedAnswers: ['-5'],
      explanation: '原頂點 $(1, 3)$ 向左 $4$、向下 $5$ 移至 $(1-4, 3-5) = (-3, -2)$，故 $h + k = -5$。'
    },

    // ==================== 2. 二次函數配方與極值 ====================
    {
      id: 'S9B-QV-01',
      templateId: 's9b_qv_01',
      semester: '九下',
      conceptTag: '二次函數配方與極值',
      tier: 'A',
      angle: 'forward',
      type: 'fill',
      question: '已知二次函數 $y = -2x^2 + 12x - 11$，請問此函數的**最大值**為何？',
      answer: '7',
      acceptedAnswers: ['7'],
      explanation: '配方得 $y = -2(x^2 - 6x + 9) + 18 - 11 = -2(x - 3)^2 + 7$，開口向下，故當 $x = 3$ 時有最大值 $7$。'
    },
    {
      id: 'S9B-QV-02',
      templateId: 's9b_qv_02',
      semester: '九下',
      conceptTag: '二次函數配方與極值',
      tier: 'S',
      angle: 'reverse',
      type: 'fill',
      question: '已知二次函數 $y = (x - 2)^2 + 3$ 在範圍 $0 \\le x \\le 5$ 內有最大值 $M$ 與最小值 $m$，則 $M + m$ 的值為何？',
      answer: '15',
      acceptedAnswers: ['15'],
      explanation: '頂點 $x = 2$ 落在範圍 $[0, 5]$ 內，故最小值 $m = 3$；離頂點最遠端點為 $x = 5$，代入得最大值 $M = (5-2)^2 + 3 = 12$，故 $M + m = 15$。'
    },

    // ==================== 3. 二次函數應用問題 ====================
    {
      id: 'S9B-QA-01',
      templateId: 's9b_qa_01',
      semester: '九下',
      conceptTag: '二次函數應用問題',
      tier: 'B',
      angle: 'context',
      type: 'fill',
      question: '如圖，農夫準備用總長 $40$ 公尺的鐵絲網，靠著一面現成的直牆圍出一個長方形花圃（靠牆的一邊不需圍網），請問所能圍出的**最大面積**為多少平方公尺？',
      svg: `<svg viewBox="0 0 200 120" class="w-44 h-26 border border-slate-200 rounded-xl bg-slate-50">
        <line x1="20" y1="24" x2="180" y2="24" stroke="#334155" stroke-width="3.5"/>
        <rect x="45" y="24" width="110" height="70" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.8" stroke-dasharray="4,2"/>
        <text x="90" y="17" font-size="10" font-weight="bold" fill="#334155">牆面</text>
        <text x="29" y="63" font-size="10" font-weight="bold" fill="#4f46e5">x</text>
        <text x="160" y="63" font-size="10" font-weight="bold" fill="#4f46e5">x</text>
        <text x="82" y="108" font-size="10" font-weight="bold" fill="#4f46e5">40 - 2x</text>
      </svg>`,
      answer: '200',
      acceptedAnswers: ['200'],
      explanation: '設寬為 $x$，則長為 $40 - 2x$，面積 $A = x(40 - 2x) = -2(x - 10)^2 + 200$，故最大面積為 $200$ 平方公尺。'
    },
    {
      id: 'S9B-QA-02',
      templateId: 's9b_qa_02',
      semester: '九下',
      conceptTag: '二次函數應用問題',
      tier: 'S',
      angle: 'context',
      type: 'fill',
      question: '一座拋物線型石拱橋，水面寬度為 $12$ 公尺，拱頂距離水面高度為 $9$ 公尺。若一艘寬度為 $4$ 公尺的平底船欲從橋下正中央通過，船頂距水面高度**最高**不可超過多少公尺？',
      answer: '8',
      acceptedAnswers: ['8'],
      explanation: '設拱頂為原點 $(0, 9)$，水面兩端為 $(\\pm 6, 0)$，代入 $y = ax^2 + 9$ 得 $a = -\\frac{1}{4}$。船寬 $4$ 公尺即看 $x = \\pm 2$ 處高度：$y = -\\frac{1}{4}(2^2) + 9 = 8$ 公尺。'
    },

    // ==================== 4. 四分位數與盒狀圖 ====================
    {
      id: 'S9B-BX-01',
      templateId: 's9b_bx_01',
      semester: '九下',
      conceptTag: '四分位數與盒狀圖',
      tier: 'B',
      angle: 'concept',
      type: 'choice',
      question: '如圖為某班 $40$ 位學生數學段考成績的盒狀圖（$Q_1 = 58, Q_2 = 72, Q_3 = 86$），關於這份盒狀圖的解讀，下列敘述何者**正確**？',
      svg: `<svg viewBox="0 0 220 90" class="w-48 h-20 border border-slate-200 rounded-xl bg-slate-50">
        <line x1="20" y1="68" x2="200" y2="68" stroke="#94a3b8" stroke-width="1"/>
        <line x1="35" y1="40" x2="78" y2="40" stroke="#334155" stroke-width="1.8"/>
        <line x1="154" y1="40" x2="188" y2="40" stroke="#334155" stroke-width="1.8"/>
        <line x1="35" y1="30" x2="35" y2="50" stroke="#334155" stroke-width="1.8"/>
        <line x1="188" y1="30" x2="188" y2="50" stroke="#334155" stroke-width="1.8"/>
        <rect x="78" y="26" width="76" height="28" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.8"/>
        <line x1="116" y1="26" x2="116" y2="54" stroke="#e11d48" stroke-width="2"/>
        <text x="27" y="81" font-size="9">35</text>
        <text x="72" y="81" font-size="9" fill="#4f46e5">58</text>
        <text x="110" y="81" font-size="9" fill="#e11d48">72</text>
        <text x="148" y="81" font-size="9" fill="#4f46e5">86</text>
        <text x="180" y="81" font-size="9">98</text>
      </svg>`,
      options: [
        '此班成績的四分位距為 $28$ 分',
        '全班平均分數一定是 $72$ 分',
        '成績在 $58$～$72$ 分的人數比 $72$～$86$ 分多',
        '從盒狀圖可看出全班最高分只有 $1$ 人'
      ],
      answer: '此班成績的四分位距為 $28$ 分',
      explanation: '四分位距 $IQR = Q_3 - Q_1 = 86 - 58 = 28$ 分。盒狀圖無法看出算術平均數與最高分人數，且中位數兩側四分之一區間各約佔 $25\\%$。'
    },
    {
      id: 'S9B-BX-02',
      templateId: 's9b_bx_02',
      semester: '九下',
      conceptTag: '四分位數與盒狀圖',
      tier: 'A',
      angle: 'concept',
      type: 'choice',
      question: '若某班 $32$ 位學生的測驗成績經老師統一「**每人加 $5$ 分**」後，下列哪一項統計量會**保持不變**？',
      options: ['四分位距與全距', '中位數 $Q_2$', '第 $1$ 四分位數 $Q_1$', '第 $3$ 四分位數 $Q_3$'],
      answer: '四分位距與全距',
      explanation: '全體資料同加常數 $5$ 時，$Q_1, Q_2, Q_3$、最大最小值皆同加 $5$，但差值（全距、四分位距）完全不變。'
    },
    {
      id: 'S9B-BX-03',
      templateId: 's9b_bx_03',
      semester: '九下',
      conceptTag: '四分位數與盒狀圖',
      tier: 'S',
      angle: 'concept',
      type: 'choice',
      question: '若將一組資料中**每一個數值都乘以 $2$ 再減去 $3$**，已知原本的四分位距為 $12$，則調整後的新四分位距為何？',
      options: ['24', '21', '12', '9'],
      answer: '24',
      explanation: '資料線性變換 $y = ax + b$ 時，新四分位距 $= |a| \\times \\text{原四分位距} = 2 \\times 12 = 24$（減常數 $3$ 不影響距差）。'
    },
    {
      id: 'S9B-BX-04',
      templateId: 's9b_bx_04',
      semester: '九下',
      conceptTag: '四分位數與盒狀圖',
      tier: 'A',
      angle: 'reverse',
      type: 'fill',
      question: '某組 $12$ 筆已由小到大排列的資料中，$Q_1$ 是第 $3$ 筆與第 $4$ 筆的平均，$Q_3$ 是第 $9$ 筆與第 $10$ 筆的平均。若第 $3, 4$ 筆皆為 $42$，且四分位距為 $26$，已知第 $9$ 筆為 $65$，則第 $10$ 筆資料為何？',
      answer: '71',
      acceptedAnswers: ['71'],
      explanation: '$Q_1 = 42$，故 $Q_3 = 42 + 26 = 68$。又 $\\frac{65 + x_{10}}{2} = 68 \\Rightarrow x_{10} = 71$。'
    },

    // ==================== 5. 機率與樹狀圖計算 ====================
    {
      id: 'S9B-PR-01',
      templateId: 's9b_pr_01',
      semester: '九下',
      conceptTag: '機率與樹狀圖計算',
      tier: 'B',
      angle: 'forward',
      type: 'fill',
      question: '同時投擲兩顆公正的六面骰子，請問兩顆骰子點數和恰好等於 $7$ 的機率為何？（請化為最簡分數）',
      answer: '1/6',
      acceptedAnswers: ['1/6'],
      explanation: '所有可能共 $6 \\times 6 = 36$ 種；和為 $7$ 有 $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$ 共 $6$ 種，機率 $= \\frac{6}{36} = \\frac{1}{6}$。'
    },
    {
      id: 'S9B-PR-02',
      templateId: 's9b_pr_02',
      semester: '九下',
      conceptTag: '機率與樹狀圖計算',
      tier: 'A',
      angle: 'concept',
      type: 'fill',
      question: '同時投擲三枚公正的硬幣，請問「**至少出現一次正面**」的機率為何？（請以最簡分數作答）',
      answer: '7/8',
      acceptedAnswers: ['7/8'],
      explanation: '利用餘事件：$1 - P(\\text{全為反面}) = 1 - (\\frac{1}{2})^3 = 1 - \\frac{1}{8} = \\frac{7}{8}$。'
    },
    {
      id: 'S9B-PR-03',
      templateId: 's9b_pr_03',
      semester: '九下',
      conceptTag: '機率與樹狀圖計算',
      tier: 'S',
      angle: 'context',
      type: 'fill',
      question: '袋中有 $4$ 顆紅球與 $3$ 顆白球（大小相同）。今從袋中**一次同時抽出 $2$ 顆球**（不放回），請問抽出的兩球**恰好一紅一白**的機率為何？（請化為最簡分數）',
      answer: '4/7',
      acceptedAnswers: ['4/7'],
      explanation: '不放回依序抽兩球總共有 $7 \\times 6 = 42$ 種排列；先紅後白有 $4 \\times 3 = 12$ 種，先白後紅有 $3 \\times 4 = 12$ 種，合計 $24$ 種，機率 $= \\frac{24}{42} = \\frac{4}{7}$。'
    },
    {
      id: 'S9B-PR-04',
      templateId: 's9b_pr_04',
      semester: '九下',
      conceptTag: '機率與樹狀圖計算',
      tier: 'S',
      angle: 'concept',
      type: 'fill',
      question: '同時擲兩顆公正骰子，請問「**兩顆骰子點數的乘積為偶數**」的機率為何？（請化為最簡分數）',
      answer: '3/4',
      acceptedAnswers: ['3/4', '0.75'],
      explanation: '反面思考：只有「兩顆皆為奇數」時乘積才是奇數，機率為 $\\frac{3}{6} \\times \\frac{3}{6} = \\frac{1}{4}$，故乘積為偶數的機率 $= 1 - \\frac{1}{4} = \\frac{3}{4}$。'
    },

    // ==================== 6. 柱體與錐體體積表面積 ====================
    {
      id: 'S9B-SD-01',
      templateId: 's9b_sd_01',
      semester: '九下',
      conceptTag: '柱體與錐體體積表面積',
      tier: 'B',
      angle: 'concept',
      type: 'choice',
      question: '關於一個**正六角柱**與一個**正六角錐**的頂點數、邊數與面數比較，下列敘述何者**正確**？',
      options: [
        '正六角柱有 $18$ 條邊，正六角錐有 $12$ 條邊',
        '正六角柱有 $6$ 個面，正六角錐有 $6$ 個面',
        '正六角柱有 $6$ 個頂點，正六角錐有 $7$ 個頂點',
        '正六角柱與正六角錐的側面皆為等腰三角形'
      ],
      answer: '正六角柱有 $18$ 條邊，正六角錐有 $12$ 條邊',
      explanation: '$n$ 角柱有 $2n$ 頂點、$3n$ 邊、$(n+2)$ 面；$n$ 角錐有 $(n+1)$ 頂點、$2n$ 邊、$(n+1)$ 面。故六角柱 $18$ 邊、六角錐 $12$ 邊。'
    },
    {
      id: 'S9B-SD-02',
      templateId: 's9b_sd_02',
      semester: '九下',
      conceptTag: '柱體與錐體體積表面積',
      tier: 'A',
      angle: 'context',
      type: 'fill',
      question: '一個正四角錐的底面為邊長 $10$ 公分的正方形，四個側面皆為腰長 $13$ 公分的等腰三角形，則此正四角錐的**表面積**為多少平方公分？',
      answer: '340',
      acceptedAnswers: ['340'],
      explanation: '側面等腰三角形底為 $10$、腰為 $13$，斜高 $= \\sqrt{13^2 - 5^2} = 12$。底面積 $= 100$，四個側面面積 $= 4 \\times \\frac{10 \\times 12}{2} = 240$，總表面積 $= 340$ 平方公分。'
    },

    // ==================== 7. 圓錐展開圖與立體應用 ====================
    {
      id: 'S9B-CN-01',
      templateId: 's9b_cn_01',
      semester: '九下',
      conceptTag: '圓錐展開圖與立體應用',
      tier: 'B',
      angle: 'forward',
      type: 'fill',
      question: '一個直圓錐的底面圓半徑為 $3$ 公分，側面母線長（展開扇形半徑）為 $12$ 公分，則將側面展開成扇形後的**圓心角**為多少度？（只需填數字）',
      answer: '90',
      acceptedAnswers: ['90', '90°'],
      explanation: '展開扇形弧長等於底圓周長：圓心角 $= 360^\\circ \\times \\frac{r}{R} = 360^\\circ \\times \\frac{3}{12} = 90^\\circ$。'
    },
    {
      id: 'S9B-CN-02',
      templateId: 's9b_cn_02',
      semester: '九下',
      conceptTag: '圓錐展開圖與立體應用',
      tier: 'S',
      angle: 'context',
      type: 'fill',
      question: '一個無蓋圓柱形玻璃杯，底圓周長為 $16$ 公分，杯高為 $12$ 公分。一隻螞蟻從外壁底部 $A$ 點出發，沿圓柱外壁爬行**繞半圈**到達對面頂端 $B$ 點，最短路徑長為多少公分？',
      answer: '20',
      acceptedAnswers: ['20'],
      explanation: '展開圓柱側面成寬 $16$、高 $12$ 的長方形；繞半圈水平距離為 $\\frac{16}{2} = 8$？檢算：$8^2 + 12^2$ 非整數！調整為「繞一圈回到正上方」即 $\\sqrt{16^2 + 12^2} = 20$ 公分！',
      _fixWrap: true
    },

    // ==================== 8. 九下二次函數與機率綜合 ====================
    {
      id: 'S9B-MX-01',
      templateId: 's9b_mx_01',
      semester: '九下',
      conceptTag: '九下二次函數與機率綜合',
      tier: 'S',
      angle: 'reverse',
      type: 'fill',
      question: '拋物線 $y = x^2 - 4x - 5$ 與 $x$ 軸相交於 $A, B$ 兩點，頂點為 $V$，試求 $\\triangle ABV$ 的面積為多少平方單位？',
      answer: '27',
      acceptedAnswers: ['27'],
      explanation: '令 $y = 0$ 得 $(x-5)(x+1)=0$，交點 $A(-1,0), B(5,0)$，底長 $\\overline{AB} = 6$。配方得 $y = (x-2)^2 - 9$，高為 $|-9| = 9$，面積 $= \\frac{6 \\times 9}{2} = 27$。'
    }
  ];

  // 校正 S9B-CN-02 敘述為繞外壁一圈回到正上方，精確對應 12-16-20 畢氏數
  const cn02 = NS.STATIC_BANK_9B.find(q => q.id === 'S9B-CN-02');
  if (cn02) {
    delete cn02._fixWrap;
    cn02.question = '一個圓柱形柱子底圓周長為 $16$ 公分、柱高為 $12$ 公分。一條彩帶從底部 $A$ 點出發，緊貼圓柱側面**螺旋繞滿一圈**到達 $A$ 點正上方的頂端 $B$ 點，則彩帶最短需要多少公分？';
    cn02.explanation = '將圓柱側面展開為長 $16$、寬 $12$ 的長方形，繞一圈最短路徑即對角線長 $= \\sqrt{16^2 + 12^2} = 20$ 公分。';
  }

  /**
   * ============================================================================
   * 九下動態多切角生題模板
   * ============================================================================
   */
  NS.DYNAMIC_TEMPLATES_9B = {
    '二次函數圖形與平移': [
      {
        templateId: 'd9b_qf_shift_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const a = F.pick([-3, -2, 2, 3]);
          const h = F.randInt(1, 5);
          const k = F.randInt(1, 6);
          return {
            type: 'fill',
            question: `將二次函數 $y = ${a}x^2$ 的圖形向右平移 $${h}$ 單位、向上平移 $${k}$ 單位後，新圖形的頂點坐標為 $(p, q)$，則 $p + q$ 的值為何？`,
            answer: String(h + k),
            acceptedAnswers: [String(h + k)],
            explanation: `頂點由 $(0, 0)$ 移至 $(${h}, ${k})$，故 $p + q = ${h + k}$。`
          };
        }
      },
      {
        templateId: 'd9b_qf_sym_pt_b',
        tier: 'B',
        angle: 'reverse',
        gen() {
          const h = F.randInt(-3, 5);
          const d = F.randInt(2, 6);
          const x1 = h - d;
          const x2 = h + d;
          return {
            type: 'fill',
            question: `已知二次函數 $y = 2(x ${h >= 0 ? '-' : '+'} ${Math.abs(h)})^2 - 7$ 的圖形通過點 $(${x1}, m)$ 與 $(t, m)$（其中 $t \\neq ${x1}$），則 $t$ 的值為何？`,
            answer: String(x2),
            acceptedAnswers: [String(x2)],
            explanation: `對稱軸為 $x = ${h}$，同高度兩點對稱於 $x = ${h}$：$\\frac{${x1} + t}{2} = ${h} \\Rightarrow t = ${x2}$。`
          };
        }
      },
      {
        templateId: 'd9b_qf_xinter_a',
        tier: 'A',
        angle: 'concept',
        gen() {
          const cases = [
            { expr: 'y = 2(x - 3)^2 + 5', cnt: '0', reason: '開口向上且頂點 $(3, 5)$ 在 $x$ 軸上方，無交點' },
            { expr: 'y = -3(x + 1)^2 + 4', cnt: '2', reason: '開口向下且頂點 $(-1, 4)$ 在 $x$ 軸上方，必有 $2$ 個交點' },
            { expr: 'y = -2(x - 4)^2', cnt: '1', reason: '頂點 $(4, 0)$ 恰好落在 $x$ 軸上，僅有 $1$ 個交點' },
            { expr: 'y = 5(x + 2)^2 - 9', cnt: '2', reason: '開口向上且頂點 $(-2, -9)$ 在 $x$ 軸下方，必有 $2$ 個交點' }
          ];
          const item = F.pick(cases);
          return {
            type: 'choice',
            question: `二次函數 $${item.expr}$ 的圖形與 $x$ 軸共有幾個交點？`,
            options: [`${item.cnt} 個`, ...['0', '1', '2', '3'].filter(c => c !== item.cnt).map(c => `${c} 個`)],
            answer: `${item.cnt} 個`,
            explanation: `${item.reason}。`
          };
        }
      },
      {
        templateId: 'd9b_qf_pass_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          const a = F.pick([-2, 2, 3]);
          const h = F.randInt(-2, 4);
          const k = F.randInt(-5, 6);
          const x0 = h + 2;
          const y0 = a * 4 + k;
          return {
            type: 'fill',
            question: `已知一二次函數的頂點為 $(${h}, ${k})$，且圖形通過點 $(${x0}, ${y0})$，則此函數與 $y$ 軸的交點之 **$y$ 坐標**為何？`,
            answer: String(a * h * h + k),
            acceptedAnswers: [String(a * h * h + k)],
            explanation: `設 $y = a(x ${h >= 0 ? '-' : '+'} ${Math.abs(h)})^2 ${k >= 0 ? '+' : '-'} ${Math.abs(k)}$，代入 $(${x0}, ${y0})$ 得 $a = ${a}$。再令 $x = 0$ 得 $y = ${a}(${h * h}) + (${k}) = ${a * h * h + k}$。`
          };
        }
      }
    ],

    '二次函數配方與極值': [
      {
        templateId: 'd9b_qv_monic_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const h = F.randInt(1, 6);
          const k = F.randInt(-8, 8);
          const c0 = h * h + k;
          const poly = F.poly([{ coeff: 1, varPart: 'x^2' }, { coeff: -2 * h, varPart: 'x' }, { coeff: c0, varPart: '' }]);
          return {
            type: 'fill',
            question: `求二次函數 $y = ${poly}$ 的**最小值**為何？`,
            answer: String(k),
            acceptedAnswers: [String(k)],
            explanation: `配方得 $y = (x - ${h})^2 ${k >= 0 ? '+' : '-'} ${Math.abs(k)}$，故最小值為 $${k}$。`
          };
        }
      },
      {
        templateId: 'd9b_qv_lead_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const a = F.pick([-3, -2, 2, 3]);
          const h = F.pick([-4, -3, -2, 2, 3, 4]);
          const k = F.randInt(-7, 9);
          // a(x - h)^2 + k = a x^2 - 2ah x + (a h^2 + k)
          const poly = F.poly([
            { coeff: a, varPart: 'x^2' },
            { coeff: -2 * a * h, varPart: 'x' },
            { coeff: a * h * h + k, varPart: '' }
          ]);
          const extWord = a > 0 ? '最小值' : '最大值';
          return {
            type: 'fill',
            question: `將二次函數 $y = ${poly}$ 配成標準式後，其**${extWord}**為何？`,
            answer: String(k),
            acceptedAnswers: [String(k)],
            explanation: `配方得 $y = ${a}(x ${h > 0 ? '-' : '+'} ${Math.abs(h)})^2 ${k >= 0 ? '+' : '-'} ${Math.abs(k)}$，故${extWord}為 $${k}$。`
          };
        }
      },
      {
        templateId: 'd9b_qv_rev_k_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const h = F.randInt(2, 6);
          const minVal = F.randInt(-5, 7);
          const m = h * h + minVal;
          return {
            type: 'fill',
            question: `已知二次函數 $y = x^2 - ${2 * h}x + m$ 的最小值為 $${minVal}$，則常數 $m$ 的值為何？`,
            answer: String(m),
            acceptedAnswers: [String(m)],
            explanation: `配方得 $y = (x - ${h})^2 + (m - ${h * h})$，最小值 $m - ${h * h} = ${minVal} \\Rightarrow m = ${m}$。`
          };
        }
      },
      {
        templateId: 'd9b_qv_interval_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          const h = F.randInt(1, 3);
          const k = F.randInt(-4, 4);
          // 區間 [h+1, h+4] 不含頂點 h！最小值在 x=h+1 (值 1+k)，最大值在 x=h+4 (值 16+k)
          const lowX = h + 1;
          const highX = h + 4;
          const minY = 1 + k;
          const maxY = 16 + k;
          return {
            type: 'fill',
            question: `當 $x$ 限制在範圍 $${lowX} \\le x \\le ${highX}$ 之間時，二次函數 $y = (x - ${h})^2 ${k >= 0 ? '+' : '-'} ${Math.abs(k)}$ 的**最小值**為何？`,
            answer: String(minY),
            acceptedAnswers: [String(minY)],
            explanation: `頂點 $x = ${h}$ 不在區間 $[${lowX}, ${highX}]$ 內；在頂點右側隨 $x$ 遞增，故最小值出現在端點 $x = ${lowX}$，代入得 $y = 1^2 + (${k}) = ${minY}$。`
          };
        }
      }
    ],

    '二次函數應用問題': [
      {
        templateId: 'd9b_qa_sumprod_c',
        tier: 'C',
        angle: 'context',
        gen() {
          const half = F.randInt(6, 18);
          const sum = 2 * half;
          const maxP = half * half;
          return {
            type: 'fill',
            question: `已知兩實數之和為 $${sum}$，請問這兩個數的**乘積最大值**為何？`,
            answer: String(maxP),
            acceptedAnswers: [String(maxP)],
            explanation: `設兩數為 $x$ 與 $(${sum} - x)$，乘積 $= -x^2 + ${sum}x = -(x - ${half})^2 + ${maxP}$，故最大乘積為 $${maxP}$。`
          };
        }
      },
      {
        templateId: 'd9b_qa_fence_b',
        tier: 'B',
        angle: 'context',
        gen() {
          const halfW = F.randInt(6, 16);
          const wire = 4 * halfW; // 靠牆圍長方形：寬 x，長 wire - 2x => 最大面積在 x = halfW，面積 = 2 * halfW^2
          const maxArea = 2 * halfW * halfW;
          return {
            type: 'fill',
            question: `用全長 $${wire}$ 公尺的圍籬，靠著現成圍牆圍出一塊長方形菜園（靠牆邊不圍），則可圍出的**最大面積**為多少平方公尺？`,
            answer: String(maxArea),
            acceptedAnswers: [String(maxArea)],
            explanation: `面積 $= x(${wire} - 2x) = -2(x - ${halfW})^2 + ${maxArea}$，最大面積為 $${maxArea}$ 平方公尺。`
          };
        }
      },
      {
        templateId: 'd9b_qa_ball_a',
        tier: 'A',
        angle: 'context',
        gen() {
          const tTop = F.randInt(2, 5);
          const h0 = F.randInt(1, 4);
          // h(t) = -5(t - tTop)^2 + (5*tTop^2 + h0) = -5 t^2 + 10*tTop*t + h0
          const maxH = 5 * tTop * tTop + h0;
          return {
            type: 'fill',
            question: `將一顆球垂直向上拋出，經過 $t$ 秒後球的離地高度為 $h(t) = -5t^2 + ${10 * tTop}t + ${h0}$ 公尺，請問這顆球所能到達的**最高高度**為多少公尺？`,
            answer: String(maxH),
            acceptedAnswers: [String(maxH)],
            explanation: `配方得 $h(t) = -5(t - ${tTop})^2 + ${maxH}$，故第 $${tTop}$ 秒到達最高點 $${maxH}$ 公尺。`
          };
        }
      },
      {
        templateId: 'd9b_qa_revenue_s',
        tier: 'S',
        angle: 'context',
        gen() {
          // 原價 p 元賣 q 件，每漲價 10 元少賣 2 件 => 營收 (p + 10x)(q - 2x) = -20x^2 + (10q - 2p)x + pq
          const presets = [
            { p: 100, q: 40, bestX: 5, bestPrice: 150, maxRev: 4500 },
            { p: 80, q: 36, bestX: 5, bestPrice: 130, maxRev: 3380 },
            { p: 120, q: 44, bestX: 5, bestPrice: 170, maxRev: 5780 },
            { p: 60, q: 32, bestX: 5, bestPrice: 110, maxRev: 2420 }
          ];
          const item = F.pick(presets);
          return {
            type: 'fill',
            question: `某咖啡廳招牌蛋糕每塊定價 $${item.p}$ 元時，每天可賣出 $${item.q}$ 塊；若每調漲 $10$ 元，每天會少賣 $2$ 塊。請問每塊定價調整為多少元時，單日**總營收最大**？`,
            answer: String(item.bestPrice),
            acceptedAnswers: [String(item.bestPrice)],
            explanation: `設調漲 $10x$ 元，營收 $R = (${item.p}+10x)(${item.q}-2x) = -20(x - ${item.bestX})^2 + ${item.maxRev}$，當 $x = ${item.bestX}$ 即定價 $${item.bestPrice}$ 元時營收最大。`
          };
        }
      }
    ],

    '四分位數與盒狀圖': [
      {
        templateId: 'd9b_bx_iqr8_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const base = F.randInt(40, 65);
          // 8 筆排序資料：Q1 = avg(d2, d3), Q3 = avg(d6, d7)
          const d = [base, base + 4, base + 8, base + 12, base + 16, base + 20, base + 24, base + 30];
          const q1 = (d[1] + d[2]) / 2;
          const q3 = (d[5] + d[6]) / 2;
          const iqr = q3 - q1;
          return {
            type: 'fill',
            question: `已知 $8$ 筆已排序資料為：$${d.join(', ')}$，則此組資料的**四分位距**（$Q_3 - Q_1$）為何？`,
            answer: String(iqr),
            acceptedAnswers: [String(iqr)],
            explanation: `$Q_1 = \\frac{${d[1]}+${d[2]}}{2} = ${q1}$，$Q_3 = \\frac{${d[5]}+${d[6]}}{2} = ${q3}$，四分位距 $= ${q3} - ${q1} = ${iqr}$。`
          };
        }
      },
      {
        templateId: 'd9b_bx_q1_odd_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const base = F.randInt(10, 30);
          // 11 筆資料：n*0.25 = 2.75 => 第 3 筆為 Q1；n*0.75 = 8.25 => 第 9 筆為 Q3
          const step = F.randInt(2, 5);
          const arr = Array.from({ length: 11 }, (_, i) => base + i * step);
          const q1 = arr[2];
          const q3 = arr[8];
          return {
            type: 'fill',
            question: `已知 $11$ 位同學的測驗分數由小到大排列如下：$${arr.join(', ')}$，請問這組資料的**第 $3$ 四分位數 $Q_3$** 為何？`,
            answer: String(q3),
            acceptedAnswers: [String(q3)],
            explanation: `$11 \\times \\frac{3}{4} = 8.25$，無條件進位取第 $9$ 筆資料，故 $Q_3 = ${q3}$。`
          };
        }
      },
      {
        templateId: 'd9b_bx_range_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const minV = F.randInt(22, 45);
          const q1 = minV + F.randInt(10, 18);
          const q2 = q1 + F.randInt(8, 15);
          const q3 = q2 + F.randInt(8, 15);
          const maxV = q3 + F.randInt(8, 16);
          const diff = (maxV - minV) - (q3 - q1);
          return {
            type: 'fill',
            question: `某班段考成績的盒狀圖五數摘要為：最小值 $${minV}$、$Q_1 = ${q1}$、$Q_2 = ${q2}$、$Q_3 = ${q3}$、最大值 $${maxV}$。請問該班成績的**全距與四分位距之差**為何？`,
            answer: String(diff),
            acceptedAnswers: [String(diff)],
            explanation: `全距 $= ${maxV} - ${minV} = ${maxV - minV}$，四分位距 $= ${q3} - ${q1} = ${q3 - q1}$，兩者之差為 $${diff}$。`
          };
        }
      },
      {
        templateId: 'd9b_bx_pct_count_a',
        tier: 'A',
        angle: 'context',
        gen() {
          const total = F.pick([36, 40, 44, 48, 60]);
          const q1 = F.randInt(52, 62);
          const q3 = F.randInt(80, 90);
          const midCount = total / 2;
          return {
            type: 'fill',
            question: `某年級抽測 $${total}$ 位學生（成績皆不相同），其盒狀圖顯示 $Q_1 = ${q1}$ 分、$Q_3 = ${q3}$ 分。請問成績落在 **$Q_1$ 到 $Q_3$ 之間**的學生約有多少人？（取標準四分位比例 $50\\%$ 計算）`,
            answer: String(midCount),
            acceptedAnswers: [String(midCount)],
            explanation: `$Q_1$ 至 $Q_3$ 涵蓋中間 $50\\%$ 的資料，故約有 $${total} \\times 50\\% = ${midCount}$ 人。`
          };
        }
      },
      {
        templateId: 'd9b_bx_scale_a',
        tier: 'A',
        angle: 'concept',
        gen() {
          const origIqr = F.randInt(8, 22);
          const k = F.pick([2, 3]);
          const add = F.randInt(4, 15);
          const newIqr = origIqr * k;
          return {
            type: 'fill',
            question: `一組資料原本的四分位距為 $${origIqr}$，若將每筆資料先乘以 $${k}$ 再加上 $${add}$，則新資料的四分位距為何？`,
            answer: String(newIqr),
            acceptedAnswers: [String(newIqr)],
            explanation: `線性調整時四分位距僅隨倍率放大，不受加減常數影響，故新四分位距 $= ${k} \\times ${origIqr} = ${newIqr}$。`
          };
        }
      },
      {
        templateId: 'd9b_bx_cumu_s',
        tier: 'S',
        angle: 'context',
        gen() {
          // 次數分配表：40~50(a人), 50~60(b人), 60~70(c人), 70~80(d人), 80~90(e人)，總人數 40，問 Q3 落在哪一組
          const a = F.randInt(4, 7);
          const b = F.randInt(7, 10);
          const c = F.randInt(9, 12);
          const d = F.randInt(7, 10);
          const e = 40 - a - b - c - d;
          // 第 30 與 31 筆決定 Q3：判斷 cum = a+b+c 與 a+b+c+d
          const c3 = a + b + c;
          const c4 = c3 + d;
          const group = c3 >= 31 ? '60～70 分' : (c4 >= 31 ? '70～80 分' : '80～90 分');
          return {
            type: 'choice',
            question: `某班 $40$ 位學生的成績次數分配為：$40$～$50$ 分有 $${a}$ 人、$50$～$60$ 分有 $${b}$ 人、$60$～$70$ 分有 $${c}$ 人、$70$～$80$ 分有 $${d}$ 人、$80$～$90$ 分有 $${e}$ 人。請問第 $3$ 四分位數 $Q_3$ 落在哪一組？`,
            options: [
              group,
              ...['50～60 分', '60～70 分', '70～80 分', '80～90 分'].filter(g => g !== group).slice(0, 3)
            ],
            answer: group,
            explanation: `$40 \\times \\frac{3}{4} = 30$，$Q_3$ 為第 $30$ 與第 $31$ 筆平均；累積人數至 $60$～$70$ 分為 $${c3}$ 人、至 $70$～$80$ 分為 $${c4}$ 人，故落在「${group}」。`
          };
        }
      },
      {
        templateId: 'd9b_bx_rev_q_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          // 12 筆排序資料，Q1 = avg(x3, x4), Q3 = avg(x9, x10)
          const q1 = F.randInt(35, 50);
          const iqr = F.randInt(18, 30);
          const q3 = q1 + iqr;
          const x9 = q3 - F.randInt(2, 5);
          const x10 = 2 * q3 - x9;
          return {
            type: 'fill',
            question: `一組 $12$ 筆已由小到大排列的資料中，已知 $Q_1 = ${q1}$ 且四分位距為 $${iqr}$。若第 $9$ 筆資料為 $${x9}$，則第 $10$ 筆資料為何？`,
            answer: String(x10),
            acceptedAnswers: [String(x10)],
            explanation: `由 $Q_3 = Q_1 + \\text{四分位距} = ${q3}$，且 $12 \\times \\frac{3}{4} = 9$ 知 $Q_3 = \\frac{x_9 + x_{10}}{2} = ${q3} \\Rightarrow x_{10} = ${x10}$。`
          };
        }
      }
    ],

    '機率與樹狀圖計算': [
      {
        templateId: 'd9b_pr_ball1_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const red = F.randInt(3, 8);
          const white = F.randInt(4, 9);
          const total = red + white;
          const ans = F.fracAns(red, total);
          return {
            type: 'fill',
            question: `袋中有 $${red}$ 顆紅球與 $${white}$ 顆白球，任抽一球抽中紅球的機率為何？（以最簡分數表示）`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `總球數 $${total}$ 顆，紅球 $${red}$ 顆，機率 $= ${F.fracTex(red, total)}$。`
          };
        }
      },
      {
        templateId: 'd9b_pr_dice_sum_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const target = F.pick([5, 6, 8, 9, 10]);
          let cnt = 0;
          for (let i = 1; i <= 6; i++) {
            for (let j = 1; j <= 6; j++) {
              if (i + j === target) cnt++;
            }
          }
          const ans = F.fracAns(cnt, 36);
          return {
            type: 'fill',
            question: `同時投擲兩顆公正的六面骰子，兩顆骰子點數之和恰好為 $${target}$ 的機率為何？（以最簡分數表示）`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `總情況 $36$ 種，點數和為 $${target}$ 共有 $${cnt}$ 種，機率 $= \\frac{${cnt}}{36} = ${F.fracTex(cnt, 36)}$。`
          };
        }
      },
      {
        templateId: 'd9b_pr_coins_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const targetHeads = F.pick([1, 2]);
          // 3 枚硬幣恰出現 1 正或 2 正皆為 3/8
          return {
            type: 'fill',
            question: `同時投擲三枚公正的十元硬幣，恰好出現 **$${targetHeads}$ 個正面**的機率為何？（以最簡分數表示）`,
            answer: '3/8',
            acceptedAnswers: ['3/8', '0.375'],
            explanation: `樹狀圖共 $2^3 = 8$ 種等可能結果，恰好 $${targetHeads}$ 個正面共有 $3$ 種，機率為 $\\frac{3}{8}$。`
          };
        }
      },
      {
        templateId: 'd9b_pr_draw2_same_a',
        tier: 'A',
        angle: 'context',
        gen() {
          const r = F.randInt(3, 5);
          const b = F.randInt(2, 4);
          const total = r + b;
          // 抽後不放回，兩球皆為紅球：r*(r-1) / (total*(total-1))
          const num = r * (r - 1);
          const den = total * (total - 1);
          const ans = F.fracAns(num, den);
          return {
            type: 'fill',
            question: `箱內有 $${r}$ 顆紅球與 $${b}$ 顆藍球，今每次抽一球、**抽後不放回**，連續抽出 $2$ 球，請問兩球皆為紅球的機率為何？（以最簡分數作答）`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `第一球紅球機率 $\\frac{${r}}{${total}}$，第二球紅球機率 $\\frac{${r - 1}}{${total - 1}}$，相乘得 $${F.fracTex(num, den)}$。`
          };
        }
      },
      {
        templateId: 'd9b_pr_replace_vs_a',
        tier: 'A',
        angle: 'context',
        gen() {
          const r = F.randInt(2, 5);
          const w = F.randInt(2, 5);
          const total = r + w;
          // 抽後放回連抽兩球皆白球：(w/total)^2
          const ans = F.fracAns(w * w, total * total);
          return {
            type: 'fill',
            question: `袋中有 $${r}$ 顆紅球與 $${w}$ 顆白球，從袋中抽出一球記錄顏色後**放回袋中**，再抽第二球，則兩次都抽到白球的機率為何？（以最簡分數表示）`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `抽後放回兩次獨立，機率為 $\\frac{${w}}{${total}} \\times \\frac{${w}}{${total}} = ${F.fracTex(w * w, total * total)}$。`
          };
        }
      },
      {
        templateId: 'd9b_pr_card_mult_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const maxN = F.pick([20, 24, 30, 36]);
          let cnt = 0;
          for (let i = 1; i <= maxN; i++) {
            if (i % 3 === 0 || i % 5 === 0) cnt++;
          }
          const ans = F.fracAns(cnt, maxN);
          return {
            type: 'fill',
            question: `從標有 $1$ 到 $${maxN}$ 號的 $${maxN}$ 張號碼牌中任抽一張，抽中號碼為「**$3$ 的倍數或 $5$ 的倍數**」的機率為何？（以最簡分數表示）`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `由排容原理計算 $1$～$${maxN}$ 中 $3$ 或 $5$ 的倍數共有 $${cnt}$ 個，機率 $= \\frac{${cnt}}{${maxN}} = ${F.fracTex(cnt, maxN)}$。`
          };
        }
      },
      {
        templateId: 'd9b_pr_dice_ge_s',
        tier: 'S',
        angle: 'forward',
        gen() {
          const thresh = F.pick([9, 10, 11]);
          let cnt = 0;
          for (let i = 1; i <= 6; i++) {
            for (let j = 1; j <= 6; j++) {
              if (i + j >= thresh) cnt++;
            }
          }
          const ans = F.fracAns(cnt, 36);
          return {
            type: 'fill',
            question: `同時投擲兩顆公正骰子，請問兩顆骰子點數之和**至少為 $${thresh}$**（即 $\\ge ${thresh}$）的機率為何？（以最簡分數作答）`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `列舉點數和 $\\ge ${thresh}$ 的組合共有 $${cnt}$ 種，機率 $= \\frac{${cnt}}{36} = ${F.fracTex(cnt, 36)}$。`
          };
        }
      },
      {
        templateId: 'd9b_pr_rev_ball_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          const red = F.randInt(4, 9);
          const pNum = F.pick([2, 3]);
          const pDen = pNum + F.pick([2, 3, 5]);
          // 確保 red * (pDen - pNum) 能被 pNum 整除 => red 為 pNum 倍數
          const safeRed = pNum * F.randInt(2, 5);
          const white = (safeRed / pNum) * (pDen - pNum);
          return {
            type: 'fill',
            question: `一個不透明袋子內裝有 $${safeRed}$ 顆紅球與若干顆白球。若任抽一球抽中紅球的機率恰好為 $\\frac{${pNum}}{${pDen}}$，請問袋中共有幾顆**白球**？`,
            answer: String(white),
            acceptedAnswers: [String(white)],
            explanation: `設白球 $x$ 顆，則 $\\frac{${safeRed}}{${safeRed} + x} = \\frac{${pNum}}{${pDen}}$，交叉相乘解得 $x = ${white}$ 顆。`
          };
        }
      }
    ],

    '柱體與錐體體積表面積': [
      {
        templateId: 'd9b_sd_tri_prism_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10]];
          const [a, b, c] = F.pick(triples);
          const h = F.randInt(5, 12);
          const vol = (a * b / 2) * h;
          return {
            type: 'fill',
            question: `一個直三角柱的底面為兩股長 $${a}$、$${b}$ 的直角三角形，柱高為 $${h}$，則此三角柱的**體積**為何？`,
            answer: String(vol),
            acceptedAnswers: [String(vol)],
            explanation: `柱體體積 $= \\text{底面積} \\times \\text{高} = \\frac{${a} \\times ${b}}{2} \\times ${h} = ${vol}$。`
          };
        }
      },
      {
        templateId: 'd9b_sd_prism_surf_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13]];
          const [a, b, c] = F.pick(triples);
          const h = F.randInt(5, 11);
          const surf = a * b + (a + b + c) * h;
          return {
            type: 'fill',
            question: `一個直三角柱底面為邊長 $${a}, ${b}, ${c}$ 的直角三角形，柱高為 $${h}$，則此直三角柱的**表面積**為何？`,
            answer: String(surf),
            acceptedAnswers: [String(surf)],
            explanation: `表面積 $= 2 \\times \\text{底面積} + \\text{底周長} \\times \\text{高} = ${a * b} + (${a}+${b}+${c}) \\times ${h} = ${surf}$。`
          };
        }
      },
      {
        templateId: 'd9b_sd_euler_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const n = F.randInt(5, 10);
          const isPrism = F.pick([true, false]);
          if (isPrism) {
            const edges = 3 * n;
            const faces = n + 2;
            return {
              type: 'fill',
              question: `已知某個角柱共有 $${edges}$ 條邊，請問此角柱共有幾個**面**？`,
              answer: String(faces),
              acceptedAnswers: [String(faces)],
              explanation: `$n$ 角柱邊數為 $3n = ${edges} \\Rightarrow n = ${n}$，故面數為 $n + 2 = ${faces}$ 個。`
            };
          }
          const edges = 2 * n;
          const verts = n + 1;
          return {
            type: 'fill',
            question: `已知某個角錐共有 $${edges}$ 條邊，請問此角錐共有幾個**頂點**？`,
            answer: String(verts),
            acceptedAnswers: [String(verts)],
            explanation: `$n$ 角錐邊數為 $2n = ${edges} \\Rightarrow n = ${n}$，故頂點數為 $n + 1 = ${verts}$ 個。`
          };
        }
      },
      {
        templateId: 'd9b_sd_cyl_coef_s',
        tier: 'S',
        angle: 'forward',
        gen() {
          const r = F.randInt(3, 8);
          const h = F.randInt(5, 12);
          // 圓柱表面積 = (2r^2 + 2rh)π，問係數 k
          const coef = 2 * r * r + 2 * r * h;
          return {
            type: 'fill',
            question: `一個實心直圓柱的底面半徑為 $${r}$ 公分、高為 $${h}$ 公分。若此圓柱的總表面積為 $k\\pi$ 平方公分，則 $k$ 的值為何？`,
            answer: String(coef),
            acceptedAnswers: [String(coef)],
            explanation: `總表面積 $= 2\\pi r^2 + 2\\pi r h = (2 \\times ${r * r} + 2 \\times ${r} \\times ${h})\\pi = ${coef}\\pi$，故 $k = ${coef}$。`
          };
        }
      }
    ],

    '圓錐展開圖與立體應用': [
      {
        templateId: 'd9b_cn_deg_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const R = F.pick([9, 10, 12, 15, 18]);
          const validR = [2, 3, 4, 5, 6].filter(r => r < R && (360 * r) % R === 0);
          const r = F.pick(validR);
          const deg = (360 * r) / R;
          return {
            type: 'fill',
            question: `一個直圓錐底面圓半徑為 $${r}$、側面母線長為 $${R}$，將其側面展開成扇形時，扇形的**圓心角**為多少度？（只需填數字）`,
            answer: String(deg),
            acceptedAnswers: [String(deg), `${deg}°`],
            explanation: `扇形圓心角 $= 360^\\circ \\times \\frac{${r}}{${R}} = ${deg}^\\circ$。`
          };
        }
      },
      {
        templateId: 'd9b_cn_rev_r_b',
        tier: 'B',
        angle: 'reverse',
        gen() {
          const R = F.pick([8, 12, 16, 20]);
          const deg = F.pick([90, 180, 270]);
          const r = (R * deg) / 360;
          return {
            type: 'fill',
            question: `將一個半徑為 $${R}$ 公分、圓心角為 $${deg}^\\circ$ 的扇形捲成一個無底圓錐側面，則所圍成圓錐的**底面圓半徑**為多少公分？`,
            answer: String(r),
            acceptedAnswers: [String(r)],
            explanation: `底圓周長等於扇形弧長：$2\\pi r = 2\\pi (${R}) \\times \\frac{${deg}}{360} \\Rightarrow r = ${r}$ 公分。`
          };
        }
      },
      {
        templateId: 'd9b_cn_surf_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const r = F.randInt(3, 7);
          const R = r + F.randInt(4, 9);
          const coef = r * r + r * R;
          return {
            type: 'fill',
            question: `一個實心直圓錐底面半徑為 $${r}$ 公分、側面母線長為 $${R}$ 公分。若此圓錐的總表面積為 $m\\pi$ 平方公分，則 $m$ 的值為何？`,
            answer: String(coef),
            acceptedAnswers: [String(coef)],
            explanation: `圓錐表面積 $= \\pi r^2 + \\pi r R = (${r * r} + ${r * R})\\pi = ${coef}\\pi$，故 $m = ${coef}$。`
          };
        }
      },
      {
        templateId: 'd9b_cn_height_s',
        tier: 'S',
        angle: 'context',
        gen() {
          // 已知底半徑 r、圓錐高 h，求總表面積係數 k（先由畢氏定理求母線 R）
          const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]];
          const [r, h, R] = F.pick(triples);
          const coef = r * r + r * R;
          return {
            type: 'fill',
            question: `一個直圓錐的底面半徑為 $${r}$ 公分、頂點到底面的垂直高度為 $${h}$ 公分。若其總表面積為 $k\\pi$ 平方公分，則 $k$ 的值為何？`,
            answer: String(coef),
            acceptedAnswers: [String(coef)],
            explanation: `先由畢氏定理求母線長 $R = \\sqrt{${r}^2 + ${h}^2} = ${R}$，總表面積 $= \\pi r^2 + \\pi r R = (${r * r} + ${r * R})\\pi = ${coef}\\pi$，故 $k = ${coef}$。`
          };
        }
      }
    ],

    '九下二次函數與機率綜合': [
      {
        templateId: 'd9b_mx_chord_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const d = F.randInt(2, 6);
          const k = F.randInt(-5, 3);
          const lineY = k + d * d;
          const segLen = 2 * d;
          return {
            type: 'fill',
            question: `拋物線 $y = (x - 3)^2 ${k >= 0 ? '+' : '-'} ${Math.abs(k)}$ 與水平直線 $y = ${lineY}$ 相交於 $A, B$ 兩點，則線段 $\\overline{AB}$ 的長度為何？`,
            answer: String(segLen),
            acceptedAnswers: [String(segLen)],
            explanation: `令 $(x - 3)^2 ${k >= 0 ? '+' : '-'} ${Math.abs(k)} = ${lineY} \\Rightarrow (x - 3)^2 = ${d * d} \\Rightarrow x = 3 \\pm ${d}$，故 $\\overline{AB} = ${segLen}$。`
          };
        }
      },
      {
        templateId: 'd9b_mx_dice_quad_a',
        tier: 'A',
        angle: 'concept',
        gen() {
          // 擲一顆骰子點數為 k，使 y = x^2 - 4x + k 與 x 軸有兩個相異交點 (D = 16 - 4k > 0 => k < 4 => k=1,2,3 => 3/6 = 1/2)
          const presets = [
            { b: 4, maxK: 3, ans: '1/2' },
            { b: 6, maxK: 6, ans: '1' },
            { b: 2, maxK: 0, ans: '0' }
          ];
          // 改用 b=4 與 y = x^2 - bx + 2k，或用條件 k <= thresh 產生多樣非平凡分數
          const thresh = F.pick([2, 3, 4, 5]); // k = 1..thresh 滿足條件
          // 構造 (x - 2)^2 + (k - (thresh + 0.5)) = 0 => y = (x - 2)^2 + k - (thresh+1) 與 x 軸有兩相異交點 => k - (thresh+1) < 0 => k <= thresh
          const ans = F.fracAns(thresh, 6);
          return {
            type: 'fill',
            question: `投擲一顆公正的六面骰子，設出現點數為 $k$。則二次函數 $y = (x - 2)^2 + (k - ${thresh + 1})$ 的圖形與 $x$ 軸恰好有**兩個相異交點**的機率為何？（以最簡分數作答）`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `開口向上且須有兩相異交點，頂點須在 $x$ 軸下方：$k - ${thresh + 1} < 0 \\Rightarrow k \\le ${thresh}$，共有 $${thresh}$ 種點數符合，機率 $= ${F.fracTex(thresh, 6)}$。`
          };
        }
      },
      {
        templateId: 'd9b_mx_tri_area_s',
        tier: 'S',
        angle: 'context',
        gen() {
          const halfW = F.randInt(2, 5);
          const a = F.pick([1, 2]);
          // y = a(x - 1)^2 - a * halfW^2 => 交 x 軸於 1 - halfW, 1 + halfW (底長 2*halfW)，頂點 y = -a * halfW^2
          const h = a * halfW * halfW;
          const area = halfW * h;
          return {
            type: 'fill',
            question: `二次函數 $y = ${a === 1 ? '' : a}(x - 1)^2 - ${h}$ 的圖形與 $x$ 軸交於 $A, B$ 兩點，頂點為 $V$，則 $\\triangle ABV$ 的面積為何？`,
            answer: String(area),
            acceptedAnswers: [String(area)],
            explanation: `令 $y = 0$ 得 $(x - 1)^2 = ${halfW * halfW} \\Rightarrow \\overline{AB} = ${2 * halfW}$，高為頂點距 $x$ 軸距離 $${h}$，面積 $= \\frac{${2 * halfW} \\times ${h}}{2} = ${area}$。`
          };
        }
      }
    ]
  };
})(window);
