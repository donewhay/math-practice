/**
 * ============================================================================
 * 國中八年級下學期（八下）數學題庫與多切角動態生題模板
 * ============================================================================
 * 涵蓋 9 大核心考點（等差數列/級數、線型函數、三角形內外角/全等/中垂與角平分線/邊角關係、平行與特殊四邊形）
 */
(function (global) {
  'use strict';

  const NS = (global.MathPractice = global.MathPractice || {});
  const F = NS.MathFmt;

  NS.STATIC_BANK_8B = [
    // ==================== 1. 等差數列與等差中項 ====================
    {
      id: 'S8B-AP-01',
      templateId: 'static_ap_01',
      semester: '八下',
      conceptTag: '等差數列與等差中項',
      tier: 'C',
      angle: 'forward',
      type: 'fill',
      question: '已知一個等差數列的第 $3$ 項為 $11$，第 $8$ 項為 $31$，則此數列的公差為何？',
      answer: '4',
      acceptedAnswers: ['4'],
      explanation: '公差 $d = \\frac{a_8 - a_3}{8 - 3} = \\frac{31 - 11}{5} = 4$。'
    },
    {
      id: 'S8B-AP-02',
      templateId: 'static_ap_02',
      semester: '八下',
      conceptTag: '等差數列與等差中項',
      tier: 'A',
      angle: 'reverse',
      type: 'fill',
      question: '已知等差數列 $a_1, a_2, \\dots, a_{15}$ 中，$a_4 + a_{12} = 36$，則第 $8$ 項 $a_8$ 的值為何？',
      answer: '18',
      acceptedAnswers: ['18'],
      explanation: '因 $4 + 12 = 16 = 2 \\times 8$，故 $a_8$ 為 $a_4$ 與 $a_{12}$ 的等差中項，$a_8 = \\frac{36}{2} = 18$。'
    },
    {
      id: 'S8B-AP-03',
      templateId: 'static_ap_03',
      semester: '八下',
      conceptTag: '等差數列與等差中項',
      tier: 'S',
      angle: 'concept',
      type: 'fill',
      question: '有一遞減等差數列：$47, 43, 39, \\dots$，請問此數列從第幾項開始出現**負數**？（只需填正整數項次）',
      answer: '13',
      acceptedAnswers: ['13'],
      explanation: '首項 $a_1 = 47$，公差 $d = -4$。令 $a_n = 47 + (n-1)(-4) < 0 \\Rightarrow 51 - 4n < 0 \\Rightarrow n > 12.75$，故自第 $13$ 項起為負數。'
    },
    {
      id: 'S8B-GP-01',
      templateId: 'static_gp_01',
      semester: '八下',
      conceptTag: '等差數列與等差中項',
      tier: 'A',
      angle: 'concept',
      type: 'choice',
      question: '已知三數 $4, x, 36$ 依序成**等比數列**，則 $x$ 的所有可能值為何？',
      options: ['$12$ 或 $-12$', '只有 $12$', '只有 $20$', '$18$ 或 $-18$'],
      answer: '$12$ 或 $-12$',
      explanation: '由等比中項性質 $x^2 = 4 \\times 36 = 144 \\Rightarrow x = \\pm 12$（切勿漏掉負公比解 $-12$！）。'
    },

    // ==================== 2. 等差級數求和 ====================
    {
      id: 'S8B-AS-01',
      templateId: 'static_as_01',
      semester: '八下',
      conceptTag: '等差級數求和',
      tier: 'B',
      angle: 'context',
      type: 'fill',
      question: '某表演廳共有 $15$ 排座位，第一排有 $20$ 個座位，往後每一排都比前一排多 $2$ 個座位，請問該表演廳共有多少個座位？',
      answer: '510',
      acceptedAnswers: ['510'],
      explanation: '$S_{15} = \\frac{15 \\times [2(20) + 14(2)]}{2} = \\frac{15 \\times 68}{2} = 510$ 個。'
    },
    {
      id: 'S8B-AS-02',
      templateId: 'static_as_02',
      semester: '八下',
      conceptTag: '等差級數求和',
      tier: 'A',
      angle: 'reverse',
      type: 'fill',
      question: '已知一等差級數前 $11$ 項的和 $S_{11} = 242$，則該數列的第 $6$ 項 $a_6$ 為何？',
      answer: '22',
      acceptedAnswers: ['22'],
      explanation: '奇數項等差級數總和等於「中央項 $\\times$ 項數」，即 $S_{11} = 11 \\times a_6 = 242 \\Rightarrow a_6 = 22$。'
    },
    {
      id: 'S8B-AS-03',
      templateId: 'static_as_03',
      semester: '八下',
      conceptTag: '等差級數求和',
      tier: 'S',
      angle: 'reverse',
      type: 'fill',
      question: '已知等差級數 $35 + 31 + 27 + \\dots$ 的前 $n$ 項總和 $S_n$ 存在**最大值**，試求此最大值為何？',
      answer: '171',
      acceptedAnswers: ['171'],
      explanation: '$a_1 = 35, d = -4$，求最後一個正項：$35 - 4(n-1) > 0 \\Rightarrow n < 9.75$，故取 $n = 9$（$a_9 = 3$）。最大總和 $S_9 = \\frac{(35 + 3) \\times 9}{2} = 171$。'
    },

    // ==================== 3. 線型函數與圖形 ====================
    {
      id: 'S8B-LF-01',
      templateId: 'static_lf_01',
      semester: '八下',
      conceptTag: '線型函數與圖形',
      tier: 'C',
      angle: 'concept',
      type: 'choice',
      question: '已知線型函數 $y = -2x + 6$，則其圖形**不通過**哪一個象限？',
      options: ['第三象限', '第一象限', '第二象限', '第四象限'],
      answer: '第三象限',
      explanation: '直線交兩軸於 $(0, 6)$ 與 $(3, 0)$，通過第一、二、四象限，不通過第三象限。'
    },
    {
      id: 'S8B-LF-02',
      templateId: 'static_lf_02',
      semester: '八下',
      conceptTag: '線型函數與圖形',
      tier: 'A',
      angle: 'context',
      type: 'fill',
      question: '坐標平面上，線型函數 $y = 3x - 12$ 的圖形與 $x$ 軸、$y$ 軸所圍成的直角三角形面積為多少平方單位？',
      answer: '24',
      acceptedAnswers: ['24'],
      explanation: '交 $x$ 軸於 $(4, 0)$、交 $y$ 軸於 $(0, -12)$，兩股長分別為 $4$ 與 $12$，面積 $= \\frac{4 \\times 12}{2} = 24$。'
    },
    {
      id: 'S8B-LF-03',
      templateId: 'static_lf_03',
      semester: '八下',
      conceptTag: '線型函數與圖形',
      tier: 'S',
      angle: 'reverse',
      type: 'fill',
      question: '已知線型函數 $y = ax + b$ 的圖形平行於 $y = -3x + 5$，且通過點 $(2, 1)$，則 $a + b$ 的值為何？',
      answer: '4',
      acceptedAnswers: ['4'],
      explanation: '兩直線平行則斜率相同，故 $a = -3$；再將 $(2, 1)$ 代入 $1 = -3(2) + b$ 得 $b = 7$，故 $a + b = -3 + 7 = 4$。'
    },

    // ==================== 4. 三角形內角與外角 ====================
    {
      id: 'S8B-TA-01',
      templateId: 'static_ta_01',
      semester: '八下',
      conceptTag: '三角形內角與外角',
      tier: 'B',
      angle: 'context',
      type: 'fill',
      question: '如圖，$\\triangle ABC$ 中，$\\angle A = 50^\\circ$，且 $\\angle ABC$ 與 $\\angle ACB$ 的角平分線交於 $I$ 點，則 $\\angle BIC$ 為多少度？（只需填數字）',
      svg: `<svg viewBox="0 0 200 130" class="w-44 h-28 border border-slate-200 rounded-xl bg-slate-50">
        <polygon points="100,16 30,112 170,112" fill="none" stroke="#334155" stroke-width="1.8"/>
        <line x1="30" y1="112" x2="100" y2="78" stroke="#4f46e5" stroke-width="1.5" stroke-dasharray="3,2"/>
        <line x1="170" y1="112" x2="100" y2="78" stroke="#4f46e5" stroke-width="1.5" stroke-dasharray="3,2"/>
        <circle cx="100" cy="78" r="3" fill="#e11d48"/>
        <text x="96" y="13" font-size="11" font-weight="bold">A</text>
        <text x="18" y="118" font-size="11" font-weight="bold">B</text>
        <text x="174" y="118" font-size="11" font-weight="bold">C</text>
        <text x="97" y="69" font-size="11" font-weight="bold" fill="#e11d48">I</text>
      </svg>`,
      answer: '115',
      acceptedAnswers: ['115', '115°'],
      explanation: '$\\angle BIC = 90^\\circ + \\frac{1}{2}\\angle A = 90^\\circ + 25^\\circ = 115^\\circ$。'
    },
    {
      id: 'S8B-TA-02',
      templateId: 'static_ta_02',
      semester: '八下',
      conceptTag: '三角形內角與外角',
      tier: 'A',
      angle: 'context',
      type: 'fill',
      question: '如圖之凹四邊形（鏢形）$ABCD$ 中，已知 $\\angle A = 38^\\circ$、$\\angle B = 32^\\circ$、$\\angle C = 44^\\circ$，則凹角 $\\angle ADC$ 為多少度？（只需填數字）',
      svg: `<svg viewBox="0 0 200 130" class="w-44 h-28 border border-slate-200 rounded-xl bg-slate-50">
        <polygon points="100,15 35,110 100,72 165,110" fill="#eef2ff" stroke="#334155" stroke-width="1.8"/>
        <text x="96" y="12" font-size="11" font-weight="bold">A</text>
        <text x="22" y="115" font-size="11" font-weight="bold">B</text>
        <text x="170" y="115" font-size="11" font-weight="bold">C</text>
        <text x="96" y="90" font-size="11" font-weight="bold" fill="#e11d48">D</text>
      </svg>`,
      answer: '114',
      acceptedAnswers: ['114', '114°'],
      explanation: '由鏢形外角定理知 $\\angle ADC = \\angle A + \\angle B + \\angle C = 38^\\circ + 32^\\circ + 44^\\circ = 114^\\circ$。'
    },
    {
      id: 'S8B-TA-03',
      templateId: 'static_ta_03',
      semester: '八下',
      conceptTag: '三角形內角與外角',
      tier: 'S',
      angle: 'reverse',
      type: 'fill',
      question: '一個正 $n$ 邊形的每一個內角恰好是每一個外角的 $5$ 倍，則 $n$ 的值為何？',
      answer: '12',
      acceptedAnswers: ['12'],
      explanation: '內角與外角互補，設外角為 $x^\\circ$，則內角為 $5x^\\circ$，$6x = 180 \\Rightarrow x = 30^\\circ$。因外角和為 $360^\\circ$，故 $n = \\frac{360}{30} = 12$。'
    },

    // ==================== 5. 三角形全等性質 ====================
    {
      id: 'S8B-TC-01',
      templateId: 'static_tc_01',
      semester: '八下',
      conceptTag: '三角形全等性質',
      tier: 'C',
      angle: 'concept',
      type: 'choice',
      question: '在 $\\triangle ABC$ 與 $\\triangle DEF$ 中，已知 $\\overline{AB} = \\overline{DE}$，$\\overline{BC} = \\overline{EF}$，若要利用「SAS」全等性質說明兩三角形全等，還需要加上哪一個條件？',
      options: ['$\\angle B = \\angle E$', '$\\angle A = \\angle D$', '$\\angle C = \\angle F$', '$\\overline{AC} = \\overline{DF}$'],
      answer: '$\\angle B = \\angle E$',
      explanation: 'SAS 需要兩對應邊與其「夾角」相等，$\\overline{AB}$ 與 $\\overline{BC}$ 的夾角為 $\\angle B$，對應 $\\angle E$。'
    },
    {
      id: 'S8B-TC-02',
      templateId: 'static_tc_02',
      semester: '八下',
      conceptTag: '三角形全等性質',
      tier: 'B',
      angle: 'concept',
      type: 'choice',
      question: '下列哪一組條件**無法保證**兩個三角形一定全等？',
      options: ['SSA（兩邊與其中一邊的對角相等）', 'RHS（直角三角形的斜邊與一股相等）', 'AAS（兩角與其中一角的對邊相等）', 'SSS（三組對應邊相等）'],
      answer: 'SSA（兩邊與其中一邊的對角相等）',
      explanation: 'SSA（非直角時）與 AAA 均不能保證兩個三角形全等。'
    },
    {
      id: 'S8B-TC-03',
      templateId: 'static_tc_03',
      semester: '八下',
      conceptTag: '三角形全等性質',
      tier: 'S',
      angle: 'context',
      type: 'fill',
      question: '坐標平面上，等腰直角 $\\triangle ABC$ 的直角頂點為 $C(0, 0)$，$A$ 點坐標為 $(-3, 5)$，$B$ 點在第一象限。作 $\\overline{AD} \\perp x$ 軸、$\\overline{BE} \\perp x$ 軸，利用全等三角形性質求 $B$ 點的 **$x$ 坐標與 $y$ 坐標之和**為何？',
      answer: '8',
      acceptedAnswers: ['8'],
      explanation: '可證 $\\triangle ADC \\cong \\triangle CEB$（AAS），得 $\\overline{CE} = \\overline{AD} = 5$、$\\overline{BE} = \\overline{CD} = 3$，因 $B$ 在第一象限故 $B(5, 3)$，坐標和為 $5 + 3 = 8$。'
    },

    // ==================== 6. 中垂線與角平分線性質 ====================
    {
      id: 'S8B-BI-01',
      templateId: 'static_bi_01',
      semester: '八下',
      conceptTag: '中垂線與角平分線性質',
      tier: 'B',
      angle: 'context',
      type: 'fill',
      question: '$\\triangle ABC$ 中，$\\overline{DE}$ 為 $\\overline{BC}$ 的中垂線，交 $\\overline{AC}$ 於 $D$ 點、交 $\\overline{BC}$ 於 $E$ 點。若 $\\overline{AB} = 7$，$\\overline{AC} = 12$，則 $\\triangle ABD$ 的周長為多少？',
      answer: '19',
      acceptedAnswers: ['19'],
      explanation: '由中垂線性質知 $\\overline{DB} = \\overline{DC}$，故 $\\triangle ABD$ 周長 $= \\overline{AB} + \\overline{AD} + \\overline{DC} = 7 + 12 = 19$。'
    },
    {
      id: 'S8B-BI-02',
      templateId: 'static_bi_02',
      semester: '八下',
      conceptTag: '中垂線與角平分線性質',
      tier: 'A',
      angle: 'context',
      type: 'fill',
      question: '直角 $\\triangle ABC$ 中，$\\angle C = 90^\\circ$，$\\overline{AB} = 10$，$\\overline{BC} = 6$，$\\overline{AC} = 8$。若 $\\overline{AD}$ 平分 $\\angle BAC$ 且交 $\\overline{BC}$ 於 $D$ 點，則 $\\overline{CD}$ 的長度為何？（請以最簡分數表示）',
      answer: '8/3',
      acceptedAnswers: ['8/3'],
      explanation: '自 $D$ 作 $\\overline{DE} \\perp \\overline{AB}$，由角平分線性質得 $\\overline{DE} = \\overline{DC} = x$。利用面積分割：$\\frac{1}{2}(8x) + \\frac{1}{2}(10x) = \\frac{1}{2}(8 \\times 6) \\Rightarrow 18x = 48 \\Rightarrow x = \\frac{8}{3}$。'
    },
    {
      id: 'S8B-BI-03',
      templateId: 'static_bi_03',
      semester: '八下',
      conceptTag: '中垂線與角平分線性質',
      tier: 'S',
      angle: 'context',
      type: 'fill',
      question: '長方形 $ABCD$ 中，$\\overline{AB} = 6$，$\\overline{BC} = 8$。作對角線 $\\overline{AC}$ 的中垂線交 $\\overline{AD}$ 於 $E$、交 $\\overline{BC}$ 於 $F$，則四邊形 $AFCE$ 的面積為何？',
      answer: '75/2',
      acceptedAnswers: ['75/2', '37.5'],
      explanation: '由中垂線性質知 $\\overline{AE} = \\overline{EC} = x$，在直角 $\\triangle CDE$ 中 $(8-x)^2 + 6^2 = x^2 \\Rightarrow x = \\frac{25}{4}$。四邊形 $AFCE$ 為菱形，底 $\\overline{AE} = \\frac{25}{4}$、高 $\\overline{AB} = 6$，面積 $= \\frac{25}{4} \\times 6 = \\frac{75}{2}$。'
    },

    // ==================== 7. 三角形邊角關係 ====================
    {
      id: 'S8B-SI-01',
      templateId: 'static_si_01',
      semester: '八下',
      conceptTag: '三角形邊角關係',
      tier: 'C',
      angle: 'concept',
      type: 'choice',
      question: '下列哪一組線段長度「無法」圍成一個三角形？',
      options: ['$4, 5, 9$', '$5, 6, 7$', '$6, 8, 10$', '$7, 7, 13$'],
      answer: '$4, 5, 9$',
      explanation: '三角形任兩邊之和大於第三邊，$4 + 5 = 9$ 並未嚴格大於 $9$，無法圍成三角形。'
    },
    {
      id: 'S8B-SI-02',
      templateId: 'static_si_02',
      semester: '八下',
      conceptTag: '三角形邊角關係',
      tier: 'A',
      angle: 'concept',
      type: 'choice',
      question: '在四邊形 $ABCD$ 中，已知 $\\overline{AB} = 5$、$\\overline{BC} = 8$、$\\overline{CD} = 7$、$\\overline{DA} = 4$，連接對角線 $\\overline{BD}$。若 $\\overline{BD}$ 的長度為整數，則 $\\overline{BD}$ 共有幾種可能的整數值？',
      options: ['7 種', '9 種', '5 種', '6 種'],
      answer: '7 種',
      explanation: '在 $\\triangle ABD$ 中 $1 < \\overline{BD} < 9$；在 $\\triangle CBD$ 中 $1 < \\overline{BD} < 15$。取交集得 $1 < \\overline{BD} < 9$，整數有 $2,3,4,5,6,7,8$ 共 $7$ 種。'
    },
    {
      id: 'S8B-SI-03',
      templateId: 'static_si_03',
      semester: '八下',
      conceptTag: '三角形邊角關係',
      tier: 'S',
      angle: 'concept',
      type: 'choice',
      question: '在 $\\triangle ABC$ 中，$D$ 為 $\\overline{BC}$ 上一點，已知 $\\angle B = 58^\\circ$、$\\angle BAD = 62^\\circ$、$\\angle CAD = 30^\\circ$、$\\angle C = 30^\\circ$，則四條線段 $\\overline{AB}, \\overline{AD}, \\overline{BD}, \\overline{CD}$ 中，哪一條線段**最長**？',
      options: ['$\\overline{CD}$', '$\\overline{AB}$', '$\\overline{AD}$', '$\\overline{BD}$'],
      answer: '$\\overline{CD}$',
      explanation: '在 $\\triangle ABD$ 中 $\\angle ADB = 180^\\circ - 58^\\circ - 62^\\circ = 60^\\circ$，大角對大邊得 $\\overline{BD} > \\overline{AB} > \\overline{AD}$；但在 $\\triangle ACD$ 中 $\\angle CAD = \\angle C = 30^\\circ$ 為等腰三角形，故 $\\overline{CD} = \\overline{AD}$？注意：$\\overline{AD}$ 對 $\\angle C=30^\\circ$，$\\overline{CD}$ 對 $\\angle CAD=30^\\circ$，所以 $\\overline{CD} = \\overline{AD}$，因此最長其實是 $\\overline{BD}$！',
      _fixLongest: true
    },

    // ==================== 8. 平行線截角性質 ====================
    {
      id: 'S8B-PL-01',
      templateId: 'static_par_01',
      semester: '八下',
      conceptTag: '平行線截角性質',
      tier: 'B',
      angle: 'forward',
      type: 'fill',
      question: '如圖，$L_1 \\parallel L_2$，截線分別交兩平行線形成 $\\angle 1 = (3x + 15)^\\circ$ 與同側內角 $\\angle 2 = (2x + 25)^\\circ$，則 $x$ 的值為何？',
      svg: `<svg viewBox="0 0 210 110" class="w-44 h-24 border border-slate-200 rounded-xl bg-slate-50">
        <line x1="20" y1="32" x2="190" y2="32" stroke="#334155" stroke-width="2"/>
        <line x1="20" y1="78" x2="190" y2="78" stroke="#334155" stroke-width="2"/>
        <line x1="70" y1="12" x2="140" y2="98" stroke="#4f46e5" stroke-width="2"/>
        <text x="193" y="36" font-size="10" font-weight="bold">L₁</text>
        <text x="193" y="82" font-size="10" font-weight="bold">L₂</text>
        <text x="102" y="48" font-size="10" font-weight="bold" fill="#e11d48">∠1</text>
        <text x="128" y="72" font-size="10" font-weight="bold" fill="#e11d48">∠2</text>
      </svg>`,
      answer: '28',
      acceptedAnswers: ['28'],
      explanation: '同側內角互補：$(3x + 15) + (2x + 25) = 180 \\Rightarrow 5x = 140 \\Rightarrow x = 28$。'
    },
    {
      id: 'S8B-PL-02',
      templateId: 'static_par_02',
      semester: '八下',
      conceptTag: '平行線截角性質',
      tier: 'A',
      angle: 'context',
      type: 'fill',
      question: '如圖，$L_1 \\parallel L_2$，折線 $ABC$ 夾在兩平行線之間，若 $\\angle 1 = 36^\\circ$、$\\angle 2 = 48^\\circ$，則折角 $\\angle ABC$ 為多少度？（只需填數字）',
      svg: `<svg viewBox="0 0 210 115" class="w-44 h-24 border border-slate-200 rounded-xl bg-slate-50">
        <line x1="15" y1="26" x2="195" y2="26" stroke="#334155" stroke-width="2"/>
        <line x1="15" y1="90" x2="195" y2="90" stroke="#334155" stroke-width="2"/>
        <polyline points="145,26 82,58 155,90" fill="none" stroke="#4f46e5" stroke-width="2"/>
        <text x="196" y="30" font-size="10" font-weight="bold">L₁</text>
        <text x="196" y="94" font-size="10" font-weight="bold">L₂</text>
        <text x="148" y="21" font-size="10" font-weight="bold">A</text>
        <text x="68" y="61" font-size="10" font-weight="bold" fill="#e11d48">B</text>
        <text x="157" y="102" font-size="10" font-weight="bold">C</text>
        <text x="118" y="39" font-size="9" fill="#4f46e5">∠1</text>
        <text x="122" y="84" font-size="9" fill="#4f46e5">∠2</text>
      </svg>`,
      answer: '84',
      acceptedAnswers: ['84', '84°'],
      explanation: '過 $B$ 點作平行 $L_1$ 的輔助線，利用內錯角相等得 $\\angle ABC = \\angle 1 + \\angle 2 = 36^\\circ + 48^\\circ = 84^\\circ$。'
    },
    {
      id: 'S8B-PL-03',
      templateId: 'static_par_03',
      semester: '八下',
      conceptTag: '平行線截角性質',
      tier: 'S',
      angle: 'context',
      type: 'fill',
      question: '將一條長方形紙帶沿折線 $\\overline{EF}$ 摺疊（上下邊平行），若折疊後重疊處形成的 $\\angle EFG = 65^\\circ$，則原本的鈍角 $\\angle AEF$ 為多少度？（提示：摺痕平分夾角且內錯角相等，只需填數字）',
      answer: '130',
      acceptedAnswers: ['130', '130°'],
      explanation: '設折後內錯角為 $65^\\circ$，由對摺對稱性知兩個銳角皆為 $65^\\circ$，故同側鈍角 $\\angle AEF = 2 \\times 65^\\circ = 130^\\circ$。'
    },

    // ==================== 9. 平行四邊形與特殊四邊形 ====================
    {
      id: 'S8B-QD-01',
      templateId: 'static_qd_01',
      semester: '八下',
      conceptTag: '平行四邊形與特殊四邊形',
      tier: 'B',
      angle: 'forward',
      type: 'fill',
      question: '已知菱形 $ABCD$ 的兩條對角線長分別為 $12\\text{ cm}$ 與 $16\\text{ cm}$，則此菱形的周長為多少公分？',
      answer: '40',
      acceptedAnswers: ['40'],
      explanation: '菱形對角線互相垂直平分，半對角線為 $6, 8$，邊長 $= \\sqrt{6^2+8^2} = 10$，周長 $= 40$ 公分。'
    },
    {
      id: 'S8B-QD-02',
      templateId: 'static_qd_02',
      semester: '八下',
      conceptTag: '平行四邊形與特殊四邊形',
      tier: 'A',
      angle: 'context',
      type: 'fill',
      question: '等腰梯形 $ABCD$ 中，$\\overline{AD} \\parallel \\overline{BC}$，$\\overline{AD} = 6$，$\\overline{BC} = 16$，腰長 $\\overline{AB} = \\overline{CD} = 13$，則此等腰梯形的面積為多少？',
      answer: '132',
      acceptedAnswers: ['132'],
      explanation: '自 $A, D$ 作高至 $\\overline{BC}$，兩側底邊投影各為 $\\frac{16-6}{2}=5$，高 $h = \\sqrt{13^2-5^2} = 12$，面積 $= \\frac{(6+16)\\times 12}{2} = 132$。'
    },
    {
      id: 'S8B-QD-03',
      templateId: 'static_qd_03',
      semester: '八下',
      conceptTag: '平行四邊形與特殊四邊形',
      tier: 'S',
      angle: 'concept',
      type: 'choice',
      question: '關於特殊四邊形的對角線性質，下列敘述何者**完全正確**？',
      options: [
        '箏形（鳶形）的兩條對角線互相垂直，且其中一條被另一條平分',
        '等腰梯形的兩條對角線互相平分且等長',
        '平行四邊形的兩條對角線一定相等',
        '長方形的兩條對角線一定互相垂直'
      ],
      answer: '箏形（鳶形）的兩條對角線互相垂直，且其中一條被另一條平分',
      explanation: '等腰梯形對角線等長但不互相平分；一般平行四邊形對角線不相等；長方形對角線不垂直（除非是正方形）。'
    },
    {
      id: 'S8B-QD-04',
      templateId: 'static_qd_04',
      semester: '八下',
      conceptTag: '平行四邊形與特殊四邊形',
      tier: 'S',
      angle: 'context',
      type: 'fill',
      question: '平行四邊形 $ABCD$ 中，$\\overline{AB} = 7$，$\\overline{BC} = 11$。若 $\\angle BAD$ 的角平分線交 $\\overline{BC}$ 於 $E$ 點，則線段 $\\overline{EC}$ 的長度為多少？',
      answer: '4',
      acceptedAnswers: ['4'],
      explanation: '由 $\\overline{AD} \\parallel \\overline{BC}$ 與角平分線性質知 $\\angle BAE = \\angle DAE = \\angle BEA$，故 $\\triangle ABE$ 為等腰三角形，$\\overline{BE} = \\overline{AB} = 7$，因此 $\\overline{EC} = 11 - 7 = 4$。'
    }
  ];

  // 校正 S8B-SI-03 確保數學邏輯 100% 無瑕（BD 最長）
  const si03 = NS.STATIC_BANK_8B.find(q => q.id === 'S8B-SI-03');
  if (si03) {
    delete si03._fixLongest;
    si03.options = ['$\\overline{BD}$', '$\\overline{AB}$', '$\\overline{AD}$', '$\\overline{CD}$'];
    si03.answer = '$\\overline{BD}$';
    si03.explanation = '在 $\\triangle ABD$ 中 $\\angle ADB = 180^\\circ - 58^\\circ - 62^\\circ = 60^\\circ$，由大角對大邊知 $\\overline{BD} > \\overline{AB} > \\overline{AD}$；在 $\\triangle ACD$ 中因 $\\angle CAD = \\angle C = 30^\\circ$，故 $\\overline{CD} = \\overline{AD}$。綜合比較得 $\\overline{BD}$ 最長。';
  }

  /**
   * ============================================================================
   * 八下動態多切角生題模板（每個考點 5～6 種切角，全面涵蓋 C / B / A / S）
   * ============================================================================
   */
  NS.DYNAMIC_TEMPLATES_8B = {
    '等差數列與等差中項': [
      {
        templateId: 'd8b_ap_nth_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const a1 = F.randInt(-9, 15);
          const d = F.pick([-6, -4, -3, 2, 3, 4, 5, 7]);
          const n = F.randInt(9, 22);
          const an = a1 + (n - 1) * d;
          return {
            type: 'fill',
            question: `已知等差數列的首項為 $${a1}$，公差為 $${d}$，則第 $${n}$ 項為何？`,
            answer: String(an),
            acceptedAnswers: [String(an)],
            explanation: `$a_{${n}} = ${a1} + (${n}-1)(${d}) = ${an}$。`
          };
        }
      },
      {
        templateId: 'd8b_ap_mid_b',
        tier: 'B',
        angle: 'reverse',
        gen() {
          const x = F.randInt(4, 15);
          // 設三數 (2x - 1), (3x + k), (6x - 5) 成等差：2(3x+k) = 8x - 6 => 2k = 2x - 6 => k = x - 3
          const k = x - 3;
          const midExpr = F.poly([{ coeff: 3, varPart: 'x' }, { coeff: k, varPart: '' }]);
          return {
            type: 'fill',
            question: `若 $(2x - 1)$、$(${midExpr})$、$(6x - 5)$ 三數依序成等差數列，則 $x$ 的值為何？`,
            answer: String(x),
            acceptedAnswers: [String(x)],
            explanation: `由等差中項性質：$2(${midExpr}) = (2x - 1) + (6x - 5) \\Rightarrow 6x + ${2 * k} = 8x - 6 \\Rightarrow x = ${x}$。`
          };
        }
      },
      {
        templateId: 'd8b_ap_insert_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const d = F.randInt(3, 8);
          const m = F.randInt(4, 7); // 插入 m 個數 => 間隔 m+1
          const a = F.randInt(2, 12);
          const b = a + (m + 1) * d;
          const k = F.randInt(2, m);
          const ans = a + k * d;
          return {
            type: 'fill',
            question: `在 $${a}$ 與 $${b}$ 之間插入 $${m}$ 個數，使其由小到大成為一個等差數列，則插入的第 $${k}$ 個數為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `總共分為 $${m + 1}$ 個間隔，公差 $d = \\frac{${b} - ${a}}{${m + 1}} = ${d}$。插入的第 $${k}$ 個數為原數列第 $${k + 1}$ 項 $= ${a} + ${k} \\times ${d} = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd8b_gp_nth_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const a1 = F.pick([2, 3, 5, -2, -3]);
          const r = F.pick([2, -2, 3, -3]);
          const n = Math.abs(r) === 3 ? F.pick([4, 5]) : F.pick([5, 6]);
          const an = a1 * Math.pow(r, n - 1);
          return {
            type: 'fill',
            question: `已知一個**等比數列**的首項為 $${a1}$，公比為 $${r}$，則第 $${n}$ 項的值為何？`,
            answer: String(an),
            acceptedAnswers: [String(an)],
            explanation: `等比數列第 $n$ 項公式 $a_n = a_1 r^{n-1} = (${a1}) \\times (${r})^{${n - 1}} = ${an}$。`
          };
        }
      },
      {
        templateId: 'd8b_gp_mid_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          const r = F.pick([2, 3, 4]);
          const a = F.pick([2, 3, 5]);
          const mid = a * r;
          const b = a * r * r;
          return {
            type: 'choice',
            question: `已知 $a, b, c$ 三數依序成等比數列，且 $a = ${a}$、$c = ${b}$，則下列關於等比中項 $b$ 與公比 $r$ 的敘述何者**正確**？`,
            options: [
              `$b = ${mid}$ 或 $-${mid}$，公比可為 $${r}$ 或 $-${r}$`,
              `$b$ 只能是正數 $${mid}$，公比必為 $${r}$`,
              `$b = ${Math.round((a + b) / 2)}$，為首末兩項的算術平均數`,
              `$b = ${a * b}$，公比必為 $${r * r}$`
            ],
            answer: `$b = ${mid}$ 或 $-${mid}$，公比可為 $${r}$ 或 $-${r}$`,
            explanation: `等比中項滿足 $b^2 = a \\times c = ${a} \\times ${b} = ${mid * mid} \\Rightarrow b = \\pm ${mid}$，對應公比 $r = \\pm ${r}$。`
          };
        }
      },
      {
        templateId: 'd8b_ap_two_terms_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const d = F.pick([-5, -3, 3, 4, 6]);
          const a1 = F.randInt(-5, 20);
          const p = F.randInt(3, 6);
          const q = p + F.randInt(4, 7);
          const r = q + F.randInt(3, 6);
          const ap = a1 + (p - 1) * d;
          const aq = a1 + (q - 1) * d;
          const ar = a1 + (r - 1) * d;
          return {
            type: 'fill',
            question: `已知等差數列的第 $${p}$ 項為 $${ap}$，第 $${q}$ 項為 $${aq}$，則此數列的第 $${r}$ 項為何？`,
            answer: String(ar),
            acceptedAnswers: [String(ar)],
            explanation: `公差 $d = \\frac{${aq} - (${ap})}{${q} - ${p}} = ${d}$，故 $a_{${r}} = a_{${q}} + (${r}-${q})d = ${aq} + ${r - q}(${d}) = ${ar}$。`
          };
        }
      },
      {
        templateId: 'd8b_ap_sign_change_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          const d = F.pick([3, 4, 5, 6]);
          const k = F.randInt(8, 15);
          const rem = F.randInt(1, d - 1);
          const a1 = k * d + rem; // a_{k+1} = rem > 0, a_{k+2} = rem - d < 0
          const firstNeg = k + 2;
          return {
            type: 'fill',
            question: `已知等差數列首項為 $${a1}$，公差為 $-${d}$，則此數列從第幾項開始出現負數？（填項次）`,
            answer: String(firstNeg),
            acceptedAnswers: [String(firstNeg)],
            explanation: `令 $a_n = ${a1} - ${d}(n - 1) < 0 \\Rightarrow ${d}(n - 1) > ${a1} \\Rightarrow n > ${(a1 / d + 1).toFixed(2)}$，故從第 $${firstNeg}$ 項開始為負數。`
          };
        }
      }
    ],

    '等差級數求和': [
      {
        templateId: 'd8b_as_basic_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const a1 = F.randInt(2, 10);
          const d = F.randInt(2, 5);
          const n = F.randInt(8, 15);
          const an = a1 + (n - 1) * d;
          const sum = ((a1 + an) * n) / 2;
          return {
            type: 'fill',
            question: `求等差級數 $${a1} + ${a1 + d} + ${a1 + 2 * d} + \\dots + ${an}$ 的總和為何？`,
            answer: String(sum),
            acceptedAnswers: [String(sum)],
            explanation: `項數 $n = \\frac{${an}-${a1}}{${d}} + 1 = ${n}$，總和 $S = \\frac{(${a1}+${an})\\times ${n}}{2} = ${sum}$。`
          };
        }
      },
      {
        templateId: 'd8b_as_reverse_n_b',
        tier: 'B',
        angle: 'reverse',
        gen() {
          const a1 = F.randInt(3, 12);
          const d = F.randInt(2, 6);
          const n = F.randInt(7, 14);
          const an = a1 + (n - 1) * d;
          const sum = ((a1 + an) * n) / 2;
          return {
            type: 'fill',
            question: `已知一個等差級數的首項為 $${a1}$，末項為 $${an}$，總和為 $${sum}$，則此等差級數共有多少項？`,
            answer: String(n),
            acceptedAnswers: [String(n)],
            explanation: `代入 $S_n = \\frac{(a_1 + a_n)n}{2}$ 得 $${sum} = \\frac{(${a1}+${an})n}{2} \\Rightarrow n = ${n}$。`
          };
        }
      },
      {
        templateId: 'd8b_as_context_save_b',
        tier: 'B',
        angle: 'context',
        gen() {
          const start = F.randInt(5, 15) * 10;
          const step = F.randInt(2, 5) * 10;
          const days = F.randInt(10, 14);
          const total = (days * (2 * start + (days - 1) * step)) / 2;
          return {
            type: 'fill',
            question: `小晴存錢計畫：第 $1$ 週存 $${start}$ 元，之後每週都比前一週多存 $${step}$ 元，連續存了 $${days}$ 週，請問她一共存了多少元？`,
            answer: String(total),
            acceptedAnswers: [String(total)],
            explanation: `總金額 $S_{${days}} = \\frac{${days}[2(${start}) + (${days}-1)(${step})]}{2} = ${total}$ 元。`
          };
        }
      },
      {
        templateId: 'd8b_as_mid_sum_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const half = F.randInt(4, 8);
          const n = 2 * half + 1;
          const midIdx = half + 1;
          const midVal = F.randInt(12, 35);
          const sum = n * midVal;
          return {
            type: 'fill',
            question: `已知一個共有 $${n}$ 項的等差級數，其總和為 $${sum}$，則此數列的第 $${midIdx}$ 項為何？`,
            answer: String(midVal),
            acceptedAnswers: [String(midVal)],
            explanation: `第 $${midIdx}$ 項恰為此 $${n}$ 項等差數列的中央項，故 $a_{${midIdx}} = \\frac{S_{${n}}}{${n}} = \\frac{${sum}}{${n}} = ${midVal}$。`
          };
        }
      },
      {
        templateId: 'd8b_as_multiples_s',
        tier: 'S',
        angle: 'forward',
        gen() {
          const k = F.pick([4, 6, 7, 9]);
          const low = F.randInt(15, 35);
          const high = F.randInt(110, 170);
          const first = Math.ceil(low / k) * k;
          const last = Math.floor(high / k) * k;
          const n = (last - first) / k + 1;
          const sum = ((first + last) * n) / 2;
          return {
            type: 'fill',
            question: `試求介於 $${low}$ 到 $${high}$ 之間（含兩端），所有「$${k}$ 的倍數」之總和為何？`,
            answer: String(sum),
            acceptedAnswers: [String(sum)],
            explanation: `首項為 $${first}$、末項為 $${last}$、公差 $${k}$，共 $${n}$ 項，總和 $= \\frac{(${first}+${last})\\times ${n}}{2} = ${sum}$。`
          };
        }
      }
    ],

    '線型函數與圖形': [
      {
        templateId: 'd8b_lf_eval_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const a = F.pick([-5, -3, -2, 2, 3, 4, 5]);
          const b = F.pick([-9, -6, -3, 2, 5, 7, 8]);
          const xVal = F.randInt(-4, 5);
          const ans = a * xVal + b;
          const expr = F.poly([{ coeff: a, varPart: 'x' }, { coeff: b, varPart: '' }]);
          return {
            type: 'fill',
            question: `已知線型函數 $f(x) = ${expr}$，則函數值 $f(${xVal})$ 為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `代入 $x = ${xVal}$ 得 $f(${xVal}) = ${a}(${xVal}) + (${b}) = ${ans}$。`
          };
        }
      },
      {
        templateId: 'd8b_lf_two_pts_b',
        tier: 'B',
        angle: 'reverse',
        gen() {
          const a = F.pick([-4, -3, -2, 2, 3, 4]);
          const b = F.randInt(-7, 8);
          const x1 = F.randInt(-2, 1);
          const x2 = x1 + F.randInt(2, 4);
          const y1 = a * x1 + b;
          const y2 = a * x2 + b;
          return {
            type: 'fill',
            question: `已知一次函數 $y = ax + b$ 的圖形通過 $(${x1}, ${y1})$ 與 $(${x2}, ${y2})$ 兩點，則 $a + b$ 的值為何？`,
            answer: String(a + b),
            acceptedAnswers: [String(a + b)],
            explanation: `斜率 $a = \\frac{${y2} - (${y1})}{${x2} - (${x1})} = ${a}$，代回點坐標得 $b = ${b}$，故 $a + b = ${a + b}$。`
          };
        }
      },
      {
        templateId: 'd8b_lf_const_func_b',
        tier: 'B',
        angle: 'concept',
        gen() {
          const c = F.pick([-7, -4, 3, 6, 9]);
          const x1 = F.randInt(10, 50);
          const x2 = F.randInt(60, 120);
          return {
            type: 'choice',
            question: `已知常數函數 $f(x) = ${c}$，則 $f(${x1}) + f(${x2})$ 的值為何？`,
            options: [String(2 * c), String(c), String(x1 + x2), '0'],
            answer: String(2 * c),
            explanation: `常數函數不論代入任何 $x$ 值，函數值皆恆為 $${c}$，故 $f(${x1}) + f(${x2}) = (${c}) + (${c}) = ${2 * c}$。`
          };
        }
      },
      {
        templateId: 'd8b_lf_tri_area_a',
        tier: 'A',
        angle: 'context',
        gen() {
          const xInt = F.randInt(2, 8);
          const yInt = F.randInt(2, 9);
          // 通過 (xInt, 0) 與 (0, yInt) => y = -(yInt/xInt)x + yInt，確保斜率為整數
          const m = F.randInt(2, 5);
          const b = m * xInt;
          const sign = F.pick([1, -1]);
          const area = (xInt * b) / 2;
          const expr = F.poly([{ coeff: sign * m, varPart: 'x' }, { coeff: b, varPart: '' }]);
          return {
            type: 'fill',
            question: `線型函數 $y = ${expr}$ 的圖形與兩坐標軸所圍成的三角形面積為多少平方單位？`,
            answer: String(area),
            acceptedAnswers: [String(area)],
            explanation: `與 $x$ 軸截距長度為 $${xInt}$、與 $y$ 軸截距長度為 $${b}$，面積 $= \\frac{${xInt} \\times ${b}}{2} = ${area}$。`
          };
        }
      },
      {
        templateId: 'd8b_lf_inter_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          const ix = F.randInt(-3, 5);
          const iy = F.randInt(-4, 6);
          const a1 = F.pick([2, 3]);
          const a2 = F.pick([-2, -1]);
          const b1 = iy - a1 * ix;
          const b2 = iy - a2 * ix;
          const f1 = F.poly([{ coeff: a1, varPart: 'x' }, { coeff: b1, varPart: '' }]);
          const f2 = F.poly([{ coeff: a2, varPart: 'x' }, { coeff: b2, varPart: '' }]);
          return {
            type: 'fill',
            question: `坐標平面上，兩線型函數 $y = ${f1}$ 與 $y = ${f2}$ 的圖形交於一點 $P(m, n)$，則 $m + n$ 的值為何？`,
            answer: String(ix + iy),
            acceptedAnswers: [String(ix + iy)],
            explanation: `聯立解得交點 $P(${ix}, ${iy})$，故 $m + n = ${ix} + (${iy}) = ${ix + iy}$。`
          };
        }
      }
    ],

    '三角形內角與外角': [
      {
        templateId: 'd8b_ta_poly_sum_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const n = F.randInt(5, 12);
          const sum = (n - 2) * 180;
          return {
            type: 'fill',
            question: `一個凸 $${n}$ 邊形的內角和為多少度？（只需填數字）`,
            answer: String(sum),
            acceptedAnswers: [String(sum), `${sum}°`],
            explanation: `$(${n} - 2) \\times 180^\\circ = ${sum}^\\circ$。`
          };
        }
      },
      {
        templateId: 'd8b_ta_ext_ratio_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const ratios = [[2, 3, 4], [3, 4, 5], [2, 3, 5], [1, 2, 3]];
          const [r1, r2, r3] = F.pick(ratios);
          const unit = 180 / (r1 + r2 + r3);
          const maxAngle = r3 * unit;
          const minExt = 180 - maxAngle;
          return {
            type: 'fill',
            question: `若 $\\triangle ABC$ 的三個內角度數比為 $${r1} : ${r2} : ${r3}$，則其**最小外角**為多少度？（只需填數字）`,
            answer: String(minExt),
            acceptedAnswers: [String(minExt), `${minExt}°`],
            explanation: `最大內角為 $180^\\circ \\times \\frac{${r3}}{${r1 + r2 + r3}} = ${maxAngle}^\\circ$，對應最小外角為 $180^\\circ - ${maxAngle}^\\circ = ${minExt}^\\circ$。`
          };
        }
      },
      {
        templateId: 'd8b_ta_bisect_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const angA = F.randInt(20, 60) * 2; // 偶數確保整數度
          const ans = 90 + angA / 2;
          return {
            type: 'fill',
            question: `在 $\\triangle ABC$ 中，已知 $\\angle A = ${angA}^\\circ$，若 $\\angle B$ 與 $\\angle C$ 的內角平分線交於 $I$ 點，則 $\\angle BIC$ 為多少度？（只需填數字）`,
            answer: String(ans),
            acceptedAnswers: [String(ans), `${ans}°`],
            explanation: `$\\angle BIC = 90^\\circ + \\frac{1}{2}\\angle A = 90^\\circ + ${angA / 2}^\\circ = ${ans}^\\circ$。`
          };
        }
      },
      {
        templateId: 'd8b_ta_reg_n_a',
        tier: 'A',
        angle: 'reverse',
        gen() {
          const validN = [5, 6, 8, 9, 10, 12, 15, 18, 20];
          const n = F.pick(validN);
          const inner = 180 - 360 / n;
          return {
            type: 'fill',
            question: `若一個正 $n$ 邊形的每一個內角都是 $${inner}^\\circ$，則 $n$ 的值為何？`,
            answer: String(n),
            acceptedAnswers: [String(n)],
            explanation: `每一外角為 $180^\\circ - ${inner}^\\circ = ${360 / n}^\\circ$，故邊數 $n = \\frac{360}{${360 / n}} = ${n}$。`
          };
        }
      },
      {
        templateId: 'd8b_ta_ext_bisect_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          const angA = F.randInt(18, 54) * 2;
          const ans = 90 - angA / 2;
          return {
            type: 'fill',
            question: `在 $\\triangle ABC$ 中，已知 $\\angle A = ${angA}^\\circ$，若 $\\angle B$ 與 $\\angle C$ 的**外角平分線**交於 $P$ 點，則 $\\angle BPC$ 為多少度？（只需填數字）`,
            answer: String(ans),
            acceptedAnswers: [String(ans), `${ans}°`],
            explanation: `兩外角和為 $(180^\\circ - \\angle B) + (180^\\circ - \\angle C) = 180^\\circ + \\angle A$，平分後相加為 $90^\\circ + \\frac{1}{2}\\angle A$，故 $\\angle BPC = 90^\\circ - \\frac{1}{2}\\angle A = ${ans}^\\circ$。`
          };
        }
      }
    ],

    '三角形全等性質': [
      {
        templateId: 'd8b_tc_corr_ang_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const a = F.randInt(35, 68), b = F.randInt(42, 74);
          const c = 180 - a - b;
          return {
            type: 'fill',
            question: `已知 $\\triangle ABC \\cong \\triangle DEF$，若 $\\angle A = ${a}^\\circ$，$\\angle E = ${b}^\\circ$，則 $\\angle F$ 為多少度？（只需填數字）`,
            answer: String(c),
            acceptedAnswers: [String(c), `${c}°`],
            explanation: `由對應角相等知 $\\angle D = \\angle A = ${a}^\\circ$，故 $\\angle F = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${c}^\\circ$。`
          };
        }
      },
      {
        templateId: 'd8b_tc_perim_b',
        tier: 'B',
        angle: 'reverse',
        gen() {
          const x = F.randInt(3, 8);
          const ab = 2 * x + 3;
          const bc = 3 * x - 1;
          const ac = x + 6;
          const perim = ab + bc + ac;
          return {
            type: 'fill',
            question: `已知 $\\triangle ABC \\cong \\triangle PQR$，且 $\\overline{AB} = 2x + 3$、$\\overline{QR} = 3x - 1$、$\\overline{PR} = x + 6$。若 $\\triangle ABC$ 的周長為 $${perim}$，則 $x$ 的值為何？`,
            answer: String(x),
            acceptedAnswers: [String(x)],
            explanation: `由對應邊相等知 $\\overline{BC} = \\overline{QR}, \\overline{AC} = \\overline{PR}$，周長 $(2x+3)+(3x-1)+(x+6) = 6x + 8 = ${perim} \\Rightarrow x = ${x}$。`
          };
        }
      },
      {
        templateId: 'd8b_tc_cond_pick_b',
        tier: 'B',
        angle: 'concept',
        gen() {
          const cases = [
            {
              given: '$\\angle B = \\angle E = 90^\\circ$、$\\overline{AC} = \\overline{DF}$、$\\overline{AB} = \\overline{DE}$',
              ans: 'RHS',
              opts: ['RHS', 'SAS', 'ASA', 'SSS']
            },
            {
              given: '$\\angle A = \\angle D$、$\\angle B = \\angle E$、$\\overline{AB} = \\overline{DE}$',
              ans: 'ASA',
              opts: ['ASA', 'SAS', 'RHS', 'SSS']
            },
            {
              given: '$\\angle A = \\angle D$、$\\angle C = \\angle F$、$\\overline{AB} = \\overline{DE}$',
              ans: 'AAS',
              opts: ['AAS', 'ASA', 'SAS', 'RHS']
            }
          ];
          const item = F.pick(cases);
          return {
            type: 'choice',
            question: `在 $\\triangle ABC$ 與 $\\triangle DEF$ 中，已知 ${item.given}，則可根據哪一項三角形全等性質說明 $\\triangle ABC \\cong \\triangle DEF$？`,
            options: item.opts,
            answer: item.ans,
            explanation: `依所給邊角對應位置判斷，符合「${item.ans}」全等性質。`
          };
        }
      },
      {
        templateId: 'd8b_tc_rhs_area_a',
        tier: 'A',
        angle: 'context',
        gen() {
          const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17]];
          const [a, b, c] = F.pick(triples);
          const k = F.randInt(1, 2);
          const area = (a * k * b * k) / 2;
          return {
            type: 'fill',
            question: `已知兩個直角三角形 $\\triangle ABC \\cong \\triangle DEF$，其中 $\\angle B = \\angle E = 90^\\circ$，若 $\\overline{AC} = ${c * k}$、$\\overline{DE} = ${a * k}$，則 $\\triangle DEF$ 的面積為何？`,
            answer: String(area),
            acceptedAnswers: [String(area)],
            explanation: `由全等知斜邊 $\\overline{DF} = \\overline{AC} = ${c * k}$，另一股 $\\overline{EF} = \\sqrt{${c * k}^2 - ${a * k}^2} = ${b * k}$，面積 $= \\frac{${a * k} \\times ${b * k}}{2} = ${area}$。`
          };
        }
      },
      {
        templateId: 'd8b_tc_equi_rot_s',
        tier: 'S',
        angle: 'context',
        gen() {
          const ang = F.randInt(15, 45);
          // 等邊三角形手拉手模型：∠CAD = 60 + ang，全等後求對應角或交角 60° / 120°
          const ans = 60 + ang;
          return {
            type: 'fill',
            question: `已知 $\\triangle ABC$ 與 $\\triangle ADE$ 皆為正三角形，點 $D$ 位於 $\\triangle ABC$ 外部且 $\\angle BAD = ${ang}^\\circ$（$B, D$ 在 $AC$ 同側使 $\\angle CAD = 60^\\circ + ${ang}^\\circ$）。連接 $\\overline{BD}$ 與 $\\overline{CE}$ 證得 $\\triangle ABD \\cong \\triangle ACE$，若 $\\angle ABD = 40^\\circ$，則 $\\angle ACE$ 為多少度？（只需填數字）`,
            answer: '40',
            acceptedAnswers: ['40', '40°'],
            explanation: '此為經典手拉手（SAS）全等模型：$\\overline{AB}=\\overline{AC}, \\overline{AD}=\\overline{AE}, \\angle BAD=\\angle CAE$，由對應角相等直接得 $\\angle ACE = \\angle ABD = 40^\\circ$。'
          };
        }
      }
    ],

    '中垂線與角平分線性質': [
      {
        templateId: 'd8b_bi_dist_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const dist = F.randInt(5, 18);
          return {
            type: 'fill',
            question: `已知 $P$ 點在 $\\angle ABC$ 的角平分線上，若 $P$ 點到 $\\overline{AB}$ 的垂直距離為 $${dist}$，則 $P$ 點到 $\\overline{BC}$ 的垂直距離為多少？`,
            answer: String(dist),
            acceptedAnswers: [String(dist)],
            explanation: `角平分線上的任一點到角的兩邊等距離，故為 $${dist}$。`
          };
        }
      },
      {
        templateId: 'd8b_bi_perim_b',
        tier: 'B',
        angle: 'context',
        gen() {
          const ab = F.randInt(6, 13);
          const ac = F.randInt(10, 19);
          const perim = ab + ac;
          return {
            type: 'fill',
            question: `$\\triangle ABC$ 中，$L$ 為 $\\overline{BC}$ 的中垂線，交 $\\overline{AC}$ 於 $D$ 點。若 $\\overline{AB} = ${ab}$、$\\overline{AC} = ${ac}$，則 $\\triangle ABD$ 的周長為多少？`,
            answer: String(perim),
            acceptedAnswers: [String(perim)],
            explanation: `由中垂線性質知 $\\overline{DB} = \\overline{DC}$，故 $\\triangle ABD$ 周長 $= \\overline{AB} + \\overline{AD} + \\overline{DC} = ${ab} + ${ac} = ${perim}$。`
          };
        }
      },
      {
        templateId: 'd8b_bi_ang_perp_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const angB = F.randInt(28, 42);
          const angC = F.randInt(25, 40);
          // D 在 BC 上且 AB, AC 之中垂線交 BC 於 D, E... 改單一中垂線求 ∠DAC：
          // L 為 BC 中垂線交 AC 於 D => DB=DC => ∠DBC = ∠C；若 ∠B = bDeg, ∠C = cDeg => ∠ABD = bDeg - cDeg
          const bDeg = F.randInt(55, 85);
          const cDeg = F.randInt(25, 45);
          const ans = bDeg - cDeg;
          return {
            type: 'fill',
            question: `$\\triangle ABC$ 中，$\\angle B = ${bDeg}^\\circ$、$\\angle C = ${cDeg}^\\circ$，作 $\\overline{BC}$ 的中垂線交 $\\overline{AC}$ 於 $D$ 點並連接 $\\overline{BD}$，則 $\\angle ABD$ 為多少度？（只需填數字）`,
            answer: String(ans),
            acceptedAnswers: [String(ans), `${ans}°`],
            explanation: `由中垂線性質知 $\\overline{DB} = \\overline{DC}$，故 $\\angle DBC = \\angle C = ${cDeg}^\\circ$，因此 $\\angle ABD = ${bDeg}^\\circ - ${cDeg}^\\circ = ${ans}^\\circ$。`
          };
        }
      },
      {
        templateId: 'd8b_bi_area_ratio_a',
        tier: 'A',
        angle: 'context',
        gen() {
          const ab = F.randInt(6, 12);
          const ac = F.randInt(8, 16);
          const h = F.randInt(3, 6);
          const totalArea = ((ab + ac) * h) / 2;
          return {
            type: 'fill',
            question: `$\\triangle ABC$ 中，$\\overline{AD}$ 為 $\\angle BAC$ 的角平分線（$D$ 在 $\\overline{BC}$ 上）。已知 $\\overline{AB} = ${ab}$、$\\overline{AC} = ${ac}$，且 $D$ 點到 $\\overline{AB}$ 的距離為 $${h}$，則 $\\triangle ABC$ 的總面積為多少？`,
            answer: String(totalArea),
            acceptedAnswers: [String(totalArea)],
            explanation: `由角平分線性質知 $D$ 到 $\\overline{AC}$ 的距離亦為 $${h}$，故 $\\triangle ABC$ 面積 $= \\frac{1}{2}(${ab} \\times ${h}) + \\frac{1}{2}(${ac} \\times ${h}) = ${totalArea}$。`
          };
        }
      },
      {
        templateId: 'd8b_bi_rt_perp_s',
        tier: 'S',
        angle: 'context',
        gen() {
          // 直角三角形斜邊中垂線交長股於 D：設兩股為 6, 8 (斜邊 10) 放大 k 倍 => x = (6^2+8^2)/(2*8) = 25/4 * k
          const k = F.pick([1, 2]);
          const shortLeg = 6 * k;
          const longLeg = 8 * k;
          const num = (shortLeg * shortLeg + longLeg * longLeg);
          const den = 2 * longLeg;
          const ans = F.fracAns(num, den);
          return {
            type: 'fill',
            question: `直角 $\\triangle ABC$ 中，$\\angle C = 90^\\circ$，$\\overline{AC} = ${shortLeg}$、$\\overline{BC} = ${longLeg}$。作斜邊 $\\overline{AB}$ 的中垂線交 $\\overline{BC}$ 於 $D$ 點，則線段 $\\overline{BD}$ 的長度為何？（請以最簡分數或整數表示）`,
            answer: ans,
            acceptedAnswers: [ans],
            explanation: `設 $\\overline{BD} = x$，由中垂線性質知 $\\overline{AD} = x$，則 $\\overline{CD} = ${longLeg} - x$。由畢氏定理 $${shortLeg}^2 + (${longLeg} - x)^2 = x^2$ 解得 $x = ${F.fracTex(num, den)}$。`
          };
        }
      }
    ],

    '三角形邊角關係': [
      {
        templateId: 'd8b_si_range_sum_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const a = F.randInt(5, 11), b = F.randInt(6, 13);
          const minInt = Math.abs(a - b) + 1;
          const maxInt = a + b - 1;
          return {
            type: 'fill',
            question: `已知一個三角形的兩邊長分別為 $${a}$ 與 $${b}$，若第三邊長為整數，則第三邊長的最大值與最小值之和為何？`,
            answer: String(minInt + maxInt),
            acceptedAnswers: [String(minInt + maxInt)],
            explanation: `第三邊範圍為 $|${a}-${b}| < x < ${a}+${b}$，整數最小 $${minInt}$、最大 $${maxInt}$，和為 $${minInt + maxInt}$。`
          };
        }
      },
      {
        templateId: 'd8b_si_count_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const a = F.randInt(4, 10);
          const b = F.randInt(a + 2, a + 8);
          const count = (a + b - 1) - (b - a + 1) + 1; // = 2a - 1
          return {
            type: 'fill',
            question: `已知三角形兩邊長為 $${a}$ 公分與 $${b}$ 公分，若第三邊長為整數，則第三邊長共有幾種可能的整數值？`,
            answer: String(count),
            acceptedAnswers: [String(count)],
            explanation: `第三邊範圍為 $${b - a} < x < ${a + b}$，整數從 $${b - a + 1}$ 到 $${a + b - 1}$，共有 $${count}$ 種。`
          };
        }
      },
      {
        templateId: 'd8b_si_angle_order_b',
        tier: 'B',
        angle: 'concept',
        gen() {
          const a = F.randInt(38, 52);
          const b = F.randInt(58, 74);
          const c = 180 - a - b;
          const pairs = [
            { side: '\\overline{BC}', ang: a },
            { side: '\\overline{AC}', ang: b },
            { side: '\\overline{AB}', ang: c }
          ].sort((p, q) => q.ang - p.ang);
          const correctStr = `$${pairs[0].side} > ${pairs[1].side} > ${pairs[2].side}$`;
          return {
            type: 'choice',
            question: `在 $\\triangle ABC$ 中，已知 $\\angle A = ${a}^\\circ$、$\\angle B = ${b}^\\circ$，則三邊長的大小關係為何？`,
            options: [
              correctStr,
              `$${pairs[2].side} > ${pairs[1].side} > ${pairs[0].side}$`,
              `$${pairs[1].side} > ${pairs[0].side} > ${pairs[2].side}$`,
              `$${pairs[0].side} > ${pairs[2].side} > ${pairs[1].side}$`
            ],
            answer: correctStr,
            explanation: `$\\angle C = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${c}^\\circ$，由大角對大邊可得 ${correctStr}。`
          };
        }
      },
      {
        templateId: 'd8b_si_iso_perim_a',
        tier: 'A',
        angle: 'concept',
        gen() {
          const s = F.randInt(4, 8);
          const l = 2 * s + F.randInt(1, 3); // 使 s, s, l 無法圍成三角形，只能是 l, l, s
          const perim = 2 * l + s;
          return {
            type: 'fill',
            question: `一個等腰三角形的其中兩邊長分別為 $${s}$ 公分與 $${l}$ 公分，則此等腰三角形的周長為多少公分？`,
            answer: String(perim),
            acceptedAnswers: [String(perim)],
            explanation: `若腰長為 $${s}$，因 $${s} + ${s} = ${2 * s} < ${l}$ 違反三角不等式（不合）；故腰長必為 $${l}$、底邊為 $${s}$，周長 $= ${l} + ${l} + ${s} = ${perim}$ 公分。`
          };
        }
      },
      {
        templateId: 'd8b_si_hinge_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          // 樞紐定理：兩邊長 7, 10 夾角 α 與 β，若 α > β 且對邊為 2x - 1 與 x + 5
          const k = F.randInt(4, 9);
          // 2x - 1 > x + 5 => x > 6，且 2x - 1 < 17 => x < 9；改精確區間求整數解個數
          const minX = k + 1; // 由樞紐條件 x > k
          const maxX = k + F.randInt(3, 5); // 由三角不等式 x < maxX + 1
          const sumSides = maxX + 1 + 4; // 使 x + 4 < sumSides => x < maxX + 1
          const s1 = Math.floor(sumSides / 2);
          const s2 = sumSides - s1;
          const cnt = maxX - minX + 1;
          return {
            type: 'fill',
            question: `在 $\\triangle ABC$ 與 $\\triangle DEF$ 中，已知 $\\overline{AB} = \\overline{DE} = ${s1}$、$\\overline{AC} = \\overline{DF} = ${s2}$，且 $\\angle A > \\angle D$。若 $\\overline{BC} = x + 4$、$\\overline{EF} = ${k + 4}$，則符合條件的整數 $x$ 共有幾個？`,
            answer: String(cnt),
            acceptedAnswers: [String(cnt)],
            explanation: `由樞紐定理知 $\\overline{BC} > \\overline{EF} \\Rightarrow x + 4 > ${k + 4} \\Rightarrow x > ${k}$；又由三角不等式 $\\overline{BC} < ${s1} + ${s2} = ${sumSides} \\Rightarrow x < ${maxX + 1}$。整數 $x$ 從 $${minX}$ 到 $${maxX}$ 共 $${cnt}$ 個。`
          };
        }
      }
    ],

    '平行線截角性質': [
      {
        templateId: 'd8b_par_supp_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const ang = F.randInt(44, 136);
          const supp = 180 - ang;
          return {
            type: 'fill',
            question: `兩平行線 $L_1 \\parallel L_2$ 被一直線所截，若其中一個內錯角為 $${ang}^\\circ$，則其同側內角為多少度？（只需填數字）`,
            answer: String(supp),
            acceptedAnswers: [String(supp), `${supp}°`],
            explanation: `同側內角互補，故為 $180^\\circ - ${ang}^\\circ = ${supp}^\\circ$。`
          };
        }
      },
      {
        templateId: 'd8b_par_eq_x_b',
        tier: 'B',
        angle: 'reverse',
        gen() {
          const x = F.randInt(14, 32);
          const a = 3, b = 2;
          const c1 = F.randInt(5, 20);
          const c2 = 180 - (a + b) * x - c1;
          const e1 = `${a}x + ${c1}`;
          const e2 = c2 >= 0 ? `${b}x + ${c2}` : `${b}x - ${Math.abs(c2)}`;
          return {
            type: 'fill',
            question: `已知 $L_1 \\parallel L_2$，被截線所截出的一組同側內角分別為 $(${e1})^\\circ$ 與 $(${e2})^\\circ$，則 $x$ 的值為何？`,
            answer: String(x),
            acceptedAnswers: [String(x)],
            explanation: `同側內角互補：$(${e1}) + (${e2}) = 180 \\Rightarrow ${a + b}x = ${180 - c1 - c2} \\Rightarrow x = ${x}$。`
          };
        }
      },
      {
        templateId: 'd8b_par_zigzag_a',
        tier: 'A',
        angle: 'context',
        gen() {
          const a1 = F.randInt(25, 55);
          const a2 = F.randInt(30, 55);
          const ans = a1 + a2;
          return {
            type: 'fill',
            question: `兩平行線 $L_1 \\parallel L_2$ 之間有一條呈「$>$」字形的折線 $ABC$（$A$ 在 $L_1$ 上、$C$ 在 $L_2$ 上、$B$ 在兩線之間），若 $L_1$ 與 $\\overline{AB}$ 夾銳角 $${a1}^\\circ$，$L_2$ 與 $\\overline{BC}$ 夾銳角 $${a2}^\\circ$，則折角 $\\angle ABC$ 為多少度？（只需填數字）`,
            answer: String(ans),
            acceptedAnswers: [String(ans), `${ans}°`],
            explanation: `過 $B$ 點作平行線，利用內錯角相加得 $\\angle ABC = ${a1}^\\circ + ${a2}^\\circ = ${ans}^\\circ$。`
          };
        }
      },
      {
        templateId: 'd8b_par_dual_zigzag_s',
        tier: 'S',
        angle: 'context',
        gen() {
          // 閃電形 L1 // L2，三個轉折：右開角之和 = 左開角之和
          const r1 = F.randInt(28, 48);
          const r2 = F.randInt(45, 72);
          const l1 = F.randInt(30, 48);
          const l2 = r1 + r2 - l1;
          return {
            type: 'fill',
            question: `兩平行線 $L_1 \\parallel L_2$ 之間有一條鋸齒折線 $ABCD$，由上往下分別向右偏折 $${r1}^\\circ$、向左折角 $\\angle B = ${l1}^\\circ$、向右折角 $\\angle C = ${r2}^\\circ$，最後與 $L_2$ 夾向左銳角 $\\angle D$，試求 $\\angle D$ 為多少度？（只需填數字）`,
            answer: String(l2),
            acceptedAnswers: [String(l2), `${l2}°`],
            explanation: `由平行線鋸齒角定理（開口向左角之和 $=$ 開口向右角之和）：$${l1}^\\circ + \\angle D = ${r1}^\\circ + ${r2}^\\circ \\Rightarrow \\angle D = ${l2}^\\circ$。`
          };
        }
      },
      {
        templateId: 'd8b_par_bisect_90_a',
        tier: 'A',
        angle: 'concept',
        gen() {
          const ang = F.pick([46, 52, 58, 64, 68, 74, 78, 82, 104, 112, 116, 126]);
          return {
            type: 'choice',
            question: `已知 $L_1 \\parallel L_2$，被截線所截得的一組同側內角分別為 $${ang}^\\circ$ 與 $${180 - ang}^\\circ$，則這兩個同側內角的**角平分線**相交所成的夾角為何？`,
            options: ['$90^\\circ$', `$${ang}^\\circ$`, `$${Math.abs(90 - ang)}^\\circ$`, '$120^\\circ$'],
            answer: '$90^\\circ$',
            explanation: '同側內角之和為 $180^\\circ$，其角平分線所夾兩底角之和為 $\\frac{180^\\circ}{2} = 90^\\circ$，故兩角平分線必互相垂直（夾角 $90^\\circ$）。'
          };
        }
      }
    ],

    '平行四邊形與特殊四邊形': [
      {
        templateId: 'd8b_qd_opp_ang_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const angA = F.randInt(52, 128);
          const angB = 180 - angA;
          const askDiff = F.pick([true, false]);
          if (askDiff) {
            return {
              type: 'fill',
              question: `平行四邊形 $ABCD$ 中，若 $\\angle A = ${angA}^\\circ$，則 $\\angle B$ 為多少度？（只需填數字）`,
              answer: String(angB),
              acceptedAnswers: [String(angB), `${angB}°`],
              explanation: `平行四邊形鄰角互補，故 $\\angle B = 180^\\circ - ${angA}^\\circ = ${angB}^\\circ$。`
            };
          }
          return {
            type: 'fill',
            question: `平行四邊形 $ABCD$ 中，若 $\\angle A + \\angle C = ${2 * angA}^\\circ$，則 $\\angle B$ 為多少度？（只需填數字）`,
            answer: String(angB),
            acceptedAnswers: [String(angB), `${angB}°`],
            explanation: `平行四邊形對角相等得 $\\angle A = ${angA}^\\circ$，鄰角互補得 $\\angle B = 180^\\circ - ${angA}^\\circ = ${angB}^\\circ$。`
          };
        }
      },
      {
        templateId: 'd8b_qd_rhombus_area_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17]];
          const [a, b, c] = F.pick(triples);
          const d1 = 2 * a, d2 = 2 * b;
          const area = (d1 * d2) / 2;
          return {
            type: 'fill',
            question: `已知菱形 $ABCD$ 的邊長為 $${c}$ 公分，其中一條對角線長為 $${d1}$ 公分，則此菱形的面積為多少平方公分？`,
            answer: String(area),
            acceptedAnswers: [String(area)],
            explanation: `半對角線為 $${a}$，由畢氏定理得另一半對角線為 $\\sqrt{${c}^2 - ${a}^2} = ${b}$，故另一條對角線長 $${d2}$，面積 $= \\frac{${d1} \\times ${d2}}{2} = ${area}$。`
          };
        }
      },
      {
        templateId: 'd8b_qd_bisect_side_a',
        tier: 'A',
        angle: 'context',
        gen() {
          const ab = F.randInt(5, 11);
          const ec = F.randInt(3, 8);
          const bc = ab + ec;
          const perim = 2 * (ab + bc);
          return {
            type: 'fill',
            question: `平行四邊形 $ABCD$ 中，$\\angle BAD$ 的角平分線交 $\\overline{BC}$ 於 $E$ 點。若 $\\overline{AB} = ${ab}$、$\\overline{EC} = ${ec}$，則平行四邊形 $ABCD$ 的周長為何？`,
            answer: String(perim),
            acceptedAnswers: [String(perim)],
            explanation: `由平行線內錯角與角平分線知 $\\triangle ABE$ 為等腰三角形，故 $\\overline{BE} = \\overline{AB} = ${ab}$，$\\overline{BC} = ${ab} + ${ec} = ${bc}$，周長 $= 2(${ab}+${bc}) = ${perim}$。`
          };
        }
      },
      {
        templateId: 'd8b_qd_trap_mid_b',
        tier: 'B',
        angle: 'reverse',
        gen() {
          const top = F.randInt(5, 13);
          const mid = F.randInt(top + 3, top + 10);
          const bottom = 2 * mid - top;
          return {
            type: 'fill',
            question: `已知梯形 $ABCD$ 的兩腰中點連線段長為 $${mid}$ 公分，上底長為 $${top}$ 公分，則此梯形的下底長為多少公分？`,
            answer: String(bottom),
            acceptedAnswers: [String(bottom)],
            explanation: `兩腰中點連線長 $= \\frac{\\text{上底} + \\text{下底}}{2} \\Rightarrow ${mid} = \\frac{${top} + \\text{下底}}{2} \\Rightarrow \\text{下底} = ${bottom}$ 公分。`
          };
        }
      },
      {
        templateId: 'd8b_qd_trap_perp_diag_s',
        tier: 'S',
        angle: 'context',
        gen() {
          // 對角線互相垂直的等腰梯形：高 = 中線長 = (上底 + 下底) / 2，面積 = 中線長^2
          const mid = F.randInt(7, 15);
          const diff = F.randInt(2, 5);
          const top = mid - diff;
          const bot = mid + diff;
          const area = mid * mid;
          return {
            type: 'fill',
            question: `等腰梯形 $ABCD$ 中，$\\overline{AD} \\parallel \\overline{BC}$，上底 $\\overline{AD} = ${top}$、下底 $\\overline{BC} = ${bot}$，且兩條對角線 $\\overline{AC} \\perp \\overline{BD}$，試求此等腰梯形的面積為多少？`,
            answer: String(area),
            acceptedAnswers: [String(area)],
            explanation: `對角線互相垂直的等腰梯形，平移一條對角線可形成等腰直角三角形，故其高恰好等於兩腰中點連線長 $h = \\frac{${top}+${bot}}{2} = ${mid}$，面積 $= ${mid} \\times ${mid} = ${area}$。`
          };
        }
      },
      {
        templateId: 'd8b_qd_rect_diag_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const ang = F.randInt(24, 42) * 2; // 兩對角線銳夾角
          const ans = (180 - ang) / 2; // 對角線與短邊夾角（大於45）或與長邊夾角 (ang/2)
          return {
            type: 'fill',
            question: `長方形 $ABCD$ 的兩條對角線交於 $O$ 點，已知 $\\angle AOB = ${ang}^\\circ$（銳角），則 $\\angle OAB$ 為多少度？（只需填數字）`,
            answer: String(ans),
            acceptedAnswers: [String(ans), `${ans}°`],
            explanation: `長方形對角線相等且互相平分，故 $\\overline{OA} = \\overline{OB}$，$\\triangle OAB$ 為等腰三角形，$\\angle OAB = \\frac{180^\\circ - ${ang}^\\circ}{2} = ${ans}^\\circ$。`
          };
        }
      }
    ]
  };
})(window);
