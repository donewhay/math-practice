/**
 * ============================================================================
 * 國中九年級上學期（九上）數學題庫與多切角動態生題模板
 * ============================================================================
 * 涵蓋 9 大核心考點（比例線段、相似三角形與面積比、相似測量應用、點線圓與切線、圓心角圓周角、圓內接四邊形與切線綜合、外心內心、重心、三心綜合推理）
 */
(function (global) {
  'use strict';

  const NS = (global.MathPractice = global.MathPractice || {});
  const F = NS.MathFmt;

  NS.STATIC_BANK_9A = [
    // ==================== 1. 平行線截比例線段 ====================
    {
      id: 'S9A-PS-01',
      templateId: 's9a_ps_01',
      semester: '九上',
      conceptTag: '平行線截比例線段',
      tier: 'B',
      angle: 'context',
      type: 'fill',
      question: '如圖，$\\triangle ABC$ 中，$\\overline{DE} \\parallel \\overline{BC}$。若 $\\overline{AD} = 6$、$\\overline{DB} = 4$、$\\overline{AE} = 9$，則 $\\overline{EC}$ 的長度為多少？',
      svg: `<svg viewBox="0 0 200 130" class="w-44 h-28 border border-slate-200 rounded-xl bg-slate-50">
        <polygon points="100,14 28,114 172,114" fill="none" stroke="#334155" stroke-width="1.8"/>
        <line x1="57" y1="74" x2="143" y2="74" stroke="#4f46e5" stroke-width="1.8"/>
        <text x="96" y="11" font-size="10" font-weight="bold">A</text>
        <text x="17" y="119" font-size="10" font-weight="bold">B</text>
        <text x="175" y="119" font-size="10" font-weight="bold">C</text>
        <text x="44" y="75" font-size="10" font-weight="bold" fill="#4f46e5">D</text>
        <text x="148" y="75" font-size="10" font-weight="bold" fill="#4f46e5">E</text>
      </svg>`,
      answer: '6',
      acceptedAnswers: ['6'],
      explanation: '由平行線截比例線段知 $\\overline{AD} : \\overline{DB} = \\overline{AE} : \\overline{EC} \\Rightarrow 6 : 4 = 9 : \\overline{EC} \\Rightarrow \\overline{EC} = 6$。'
    },
    {
      id: 'S9A-PS-02',
      templateId: 's9a_ps_02',
      semester: '九上',
      conceptTag: '平行線截比例線段',
      tier: 'S',
      angle: 'context',
      type: 'fill',
      question: '梯形 $ABCD$ 中，$\\overline{AD} \\parallel \\overline{BC}$，$\\overline{AD} = 6$，$\\overline{BC} = 16$。若點 $E, F$ 分別在兩腰 $\\overline{AB}, \\overline{CD}$ 上且 $\\overline{EF} \\parallel \\overline{BC}$，已知 $\\overline{AE} : \\overline{EB} = 2 : 3$，則 $\\overline{EF}$ 的長度為何？',
      answer: '10',
      acceptedAnswers: ['10'],
      explanation: '利用梯形比例截線公式：$\\overline{EF} = \\frac{3 \\times 6 + 2 \\times 16}{2 + 3} = \\frac{18 + 32}{5} = 10$。'
    },

    // ==================== 2. 相似三角形性質與面積比 ====================
    {
      id: 'S9A-SM-01',
      templateId: 's9a_sm_01',
      semester: '九上',
      conceptTag: '相似三角形性質與面積比',
      tier: 'B',
      angle: 'concept',
      type: 'choice',
      question: '下列哪一組條件**一定**可以保證兩個三角形相似？',
      options: [
        '兩個等腰直角三角形',
        '兩個等腰三角形',
        '兩個直角三角形',
        '周長相等的兩個三角形'
      ],
      answer: '兩個等腰直角三角形',
      explanation: '所有等腰直角三角形的三內角皆為 $45^\\circ, 45^\\circ, 90^\\circ$，必滿足 AA 相似性質。'
    },
    {
      id: 'S9A-SM-02',
      templateId: 's9a_sm_02',
      semester: '九上',
      conceptTag: '相似三角形性質與面積比',
      tier: 'S',
      angle: 'context',
      type: 'fill',
      question: '直角 $\\triangle ABC$ 中，$\\angle BAC = 90^\\circ$，作斜邊上的高 $\\overline{AD} \\perp \\overline{BC}$ 於 $D$ 點。若 $\\overline{BD} = 4$、$\\overline{CD} = 9$，則高 $\\overline{AD}$ 的長度為多少？',
      answer: '6',
      acceptedAnswers: ['6'],
      explanation: '由母子相似性質（$\\triangle ABD \\sim \\triangle CAD$）得 $\\overline{AD}^2 = \\overline{BD} \\times \\overline{CD} = 4 \\times 9 = 36 \\Rightarrow \\overline{AD} = 6$。'
    },

    // ==================== 3. 相似形與測量應用 ====================
    {
      id: 'S9A-SA-01',
      templateId: 's9a_sa_01',
      semester: '九上',
      conceptTag: '相似形與測量應用',
      tier: 'A',
      angle: 'context',
      type: 'fill',
      question: '梯形 $ABCD$ 中，$\\overline{AD} \\parallel \\overline{BC}$，兩對角線交於 $O$ 點。已知 $\\overline{AD} : \\overline{BC} = 2 : 3$，且 $\\triangle AOD$ 的面積為 $12$，則整個梯形 $ABCD$ 的面積為多少？',
      answer: '75',
      acceptedAnswers: ['75'],
      explanation: '由 $\\triangle AOD \\sim \\triangle COB$ 知面積比為 $2^2 : 3^2 = 4 : 9$，故 $\\triangle COB = 27$；兩側同高三角形 $\\triangle AOB = \\triangle DOC = 12 \\times \\frac{3}{2} = 18$，總面積 $= 12 + 27 + 18 + 18 = 75$。'
    },
    {
      id: 'S9A-SA-02',
      templateId: 's9a_sa_02',
      semester: '九上',
      conceptTag: '相似形與測量應用',
      tier: 'B',
      angle: 'context',
      type: 'fill',
      question: '小哲身高 $160$ 公分，站在路燈旁時測得自己的影長為 $2$ 公尺；同一時刻旁邊一棵大樹的影長為 $7.5$ 公尺，請問這棵大樹的高度為多少公尺？',
      answer: '6',
      acceptedAnswers: ['6'],
      explanation: '人高 $1.6$ 公尺，由相似三角形邊長成比例：$\\frac{1.6}{2} = \\frac{h}{7.5} \\Rightarrow h = 0.8 \\times 7.5 = 6$ 公尺。'
    },

    // ==================== 4. 點線圓與切線性質 ====================
    {
      id: 'S9A-CT-01',
      templateId: 's9a_ct_01',
      semester: '九上',
      conceptTag: '點線圓與切線性質',
      tier: 'B',
      angle: 'context',
      type: 'fill',
      question: '已知四邊形 $ABCD$ 為圓 $O$ 的**外切四邊形**，若 $\\overline{AB} = 8$、$\\overline{BC} = 11$、$\\overline{CD} = 9$，則 $\\overline{AD}$ 的長度為多少？',
      answer: '6',
      acceptedAnswers: ['6'],
      explanation: '圓外切四邊形兩組對邊之和相等：$\\overline{AB} + \\overline{CD} = \\overline{BC} + \\overline{AD} \\Rightarrow 8 + 9 = 11 + \\overline{AD} \\Rightarrow \\overline{AD} = 6$。'
    },
    {
      id: 'S9A-CT-02',
      templateId: 's9a_ct_02',
      semester: '九上',
      conceptTag: '點線圓與切線性質',
      tier: 'S',
      angle: 'context',
      type: 'fill',
      question: '坐標平面上兩圓 $O_1, O_2$ 的半徑分別為 $9$ 與 $3$，連心線段長 $\\overline{O_1O_2} = 10$，則此兩圓的**外公切線段長**為何？',
      answer: '8',
      acceptedAnswers: ['8'],
      explanation: '外公切線段長 $= \\sqrt{\\overline{O_1O_2}^2 - (R - r)^2} = \\sqrt{10^2 - (9 - 3)^2} = \\sqrt{100 - 36} = 8$。'
    },

    // ==================== 5. 圓心角與圓周角 ====================
    {
      id: 'S9A-CA-01',
      templateId: 's9a_ca_01',
      semester: '九上',
      conceptTag: '圓心角與圓周角',
      tier: 'B',
      angle: 'context',
      type: 'fill',
      question: '如圖，$A, B, C$ 三點在圓 $O$ 上，若圓心角 $\\angle AOB = 116^\\circ$，則圓周角 $\\angle ACB$ 為多少度？（只需填數字）',
      svg: `<svg viewBox="0 0 180 130" class="w-40 h-28 border border-slate-200 rounded-xl bg-slate-50">
        <circle cx="90" cy="65" r="46" fill="none" stroke="#334155" stroke-width="1.8"/>
        <circle cx="90" cy="65" r="2.5" fill="#e11d48"/>
        <line x1="90" y1="65" x2="50" y2="88" stroke="#e11d48" stroke-width="1.5"/>
        <line x1="90" y1="65" x2="130" y2="88" stroke="#e11d48" stroke-width="1.5"/>
        <line x1="90" y1="19" x2="50" y2="88" stroke="#4f46e5" stroke-width="1.5"/>
        <line x1="90" y1="19" x2="130" y2="88" stroke="#4f46e5" stroke-width="1.5"/>
        <text x="86" y="14" font-size="10" font-weight="bold" fill="#4f46e5">C</text>
        <text x="38" y="96" font-size="10" font-weight="bold">A</text>
        <text x="133" y="96" font-size="10" font-weight="bold">B</text>
        <text x="95" y="66" font-size="10" font-weight="bold" fill="#e11d48">O</text>
      </svg>`,
      answer: '58',
      acceptedAnswers: ['58', '58°'],
      explanation: '同弧所對圓周角為圓心角的一半：$\\angle ACB = \\frac{116^\\circ}{2} = 58^\\circ$。'
    },
    {
      id: 'S9A-CA-02',
      templateId: 's9a_ca_02',
      semester: '九上',
      conceptTag: '圓心角與圓周角',
      tier: 'S',
      angle: 'reverse',
      type: 'fill',
      question: '圓 $O$ 內兩弦 $\\overline{AB}$ 與 $\\overline{CD}$ 延長後交於圓外一點 $P$。已知弧 $\\overparen{AC} = 110^\\circ$、弧 $\\overparen{BD} = 34^\\circ$，則圓外角 $\\angle P$ 為多少度？（只需填數字）',
      answer: '38',
      acceptedAnswers: ['38', '38°'],
      explanation: '圓外角等於所夾兩弧度數差的一半：$\\angle P = \\frac{110^\\circ - 34^\\circ}{2} = 38^\\circ$。'
    },

    // ==================== 6. 圓內接四邊形與切線綜合 ====================
    {
      id: 'S9A-CQ-01',
      templateId: 's9a_cq_01',
      semester: '九上',
      conceptTag: '圓內接四邊形與切線綜合',
      tier: 'B',
      angle: 'forward',
      type: 'fill',
      question: '四邊形 $ABCD$ 為圓內接四邊形，若 $\\angle A = 74^\\circ$，延長 $\\overline{BC}$ 至 $E$ 點，則外角 $\\angle DCE$ 為多少度？（只需填數字）',
      answer: '74',
      acceptedAnswers: ['74', '74°'],
      explanation: '圓內接四邊形之外角等於其內對角，故 $\\angle DCE = \\angle A = 74^\\circ$。'
    },
    {
      id: 'S9A-CQ-02',
      templateId: 's9a_cq_02',
      semester: '九上',
      conceptTag: '圓內接四邊形與切線綜合',
      tier: 'S',
      angle: 'context',
      type: 'fill',
      question: '四邊形 $ABCD$ 的四邊皆與圓 $O$ 相切（圓外切四邊形）。已知 $\\overline{AB} = 9$、$\\overline{BC} = 13$、$\\overline{CD} = 11$，若此圓的半徑為 $4$，則四邊形 $ABCD$ 的**面積**為多少？',
      answer: '80',
      acceptedAnswers: ['80'],
      explanation: '由圓外切四邊形對邊和相等：$\\overline{AB} + \\overline{CD} = \\overline{BC} + \\overline{DA} \\Rightarrow 9 + 11 = 13 + \\overline{DA} \\Rightarrow \\overline{DA} = 7$。周長 $= 9+13+11+7 = 40$，面積 $= \\frac{1}{2} \\times 周長 \\times r = \\frac{1}{2} \\times 40 \\times 4 = 80$。'
    },

    // ==================== 7. 三角形外心與內心 ====================
    {
      id: 'S9A-OI-01',
      templateId: 's9a_oi_01',
      semester: '九上',
      conceptTag: '三角形外心與內心',
      tier: 'B',
      angle: 'forward',
      type: 'fill',
      question: '直角 $\\triangle ABC$ 的三邊長分別為 $6, 8, 10$，則此三角形的**外接圓半徑 $R$ 與內切圓半徑 $r$ 之和**為何？',
      answer: '7',
      acceptedAnswers: ['7'],
      explanation: '直角三角形外接圓半徑 $R = \\frac{10}{2} = 5$，內切圓半徑 $r = \\frac{6 + 8 - 10}{2} = 2$，故 $R + r = 7$。'
    },
    {
      id: 'S9A-OI-02',
      templateId: 's9a_oi_02',
      semester: '九上',
      conceptTag: '三角形外心與內心',
      tier: 'S',
      angle: 'concept',
      type: 'fill',
      question: '鈍角 $\\triangle ABC$ 中，$\\angle A = 125^\\circ$，若 $O$ 點為 $\\triangle ABC$ 的**外心**，則 $\\angle BOC$ 為多少度？（只需填數字）',
      answer: '110',
      acceptedAnswers: ['110', '110°'],
      explanation: '鈍角三角形的外心在三角形外部，所對優弧為 $2 \\times 125^\\circ = 250^\\circ$，故劣弧所對圓心角 $\\angle BOC = 360^\\circ - 250^\\circ = 110^\\circ$。'
    },

    // ==================== 8. 三角形重心與面積 ====================
    {
      id: 'S9A-CG-01',
      templateId: 's9a_cg_01',
      semester: '九上',
      conceptTag: '三角形重心與面積',
      tier: 'B',
      angle: 'forward',
      type: 'fill',
      question: '$G$ 為 $\\triangle ABC$ 的重心，已知中線 $\\overline{AD} = 18$，則重心到頂點的線段長 $\\overline{AG}$ 為多少？',
      answer: '12',
      acceptedAnswers: ['12'],
      explanation: '重心將中線分為 $2 : 1$，故 $\\overline{AG} = \\frac{2}{3} \\times 18 = 12$。'
    },
    {
      id: 'S9A-CG-02',
      templateId: 's9a_cg_02',
      semester: '九上',
      conceptTag: '三角形重心與面積',
      tier: 'S',
      angle: 'context',
      type: 'fill',
      question: '平行四邊形 $ABCD$ 的面積為 $48$，取 $\\overline{BC}$ 中點 $E$、$\\overline{CD}$ 中點 $F$，連接 $\\overline{AE}, \\overline{AF}$ 分別交對角線 $\\overline{BD}$ 於 $P, Q$ 兩點，則 $\\triangle APQ$ 的面積為何？',
      answer: '8',
      acceptedAnswers: ['8'],
      explanation: '$P, Q$ 分別為 $\\triangle ABC$ 與 $\\triangle ACD$ 的重心，將 $\\overline{BD}$ 三等分（$\\overline{BP}=\\overline{PQ}=\\overline{QD}$）。$\\triangle ABD$ 面積 $= 24$，故 $\\triangle APQ = \\frac{1}{3} \\times 24 = 8$。'
    },

    // ==================== 9. 幾何推理與三心綜合 ====================
    {
      id: 'S9A-GN-01',
      templateId: 's9a_gn_01',
      semester: '九上',
      conceptTag: '幾何推理與三心綜合',
      tier: 'A',
      angle: 'concept',
      type: 'choice',
      question: '關於三角形的外心、內心與重心，下列敘述何者**完全正確**？',
      options: [
        '正三角形的外心、內心、重心為同一點，且外接圓半徑是內切圓半徑的 $2$ 倍',
        '所有三角形的外心一定都落在三角形內部',
        '三角形的內心到三個頂點等距離',
        '直角三角形的重心落在斜邊中點上'
      ],
      answer: '正三角形的外心、內心、重心為同一點，且外接圓半徑是內切圓半徑的 $2$ 倍',
      explanation: '鈍角三角形外心在外部；內心是到三「邊」等距；直角三角形斜邊中點是「外心」而非重心。'
    },
    {
      id: 'S9A-GN-02',
      templateId: 's9a_gn_02',
      semester: '九上',
      conceptTag: '幾何推理與三心綜合',
      tier: 'S',
      angle: 'reverse',
      type: 'fill',
      question: '直角 $\\triangle ABC$ 的兩股長為 $9$ 與 $12$，已知 $O$ 為外心、$G$ 為重心，則線段 $\\overline{OG}$ 的長度為何？（請以最簡分數或小數作答）',
      answer: '5/2',
      acceptedAnswers: ['5/2', '2.5'],
      explanation: '斜邊長 $= \\sqrt{9^2 + 12^2} = 15$。外心 $O$ 為斜邊中點，斜邊中線長 $= \\frac{15}{2}$，重心 $G$ 位於中線上距 $O$ 點 $\\frac{1}{3}$ 處，故 $\\overline{OG} = \\frac{1}{3} \\times \\frac{15}{2} = \\frac{5}{2}$。'
    }
  ];

  /**
   * ============================================================================
   * 九上動態多切角生題模板
   * ============================================================================
   */
  NS.DYNAMIC_TEMPLATES_9A = {
    '平行線截比例線段': [
      {
        templateId: 'd9a_ps_tri_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const r1 = F.randInt(2, 5);
          const r2 = F.randInt(2, 5);
          const k1 = F.randInt(2, 4);
          const k2 = F.randInt(2, 5);
          const ad = r1 * k1, db = r2 * k1;
          const ae = r1 * k2, ec = r2 * k2;
          return {
            type: 'fill',
            question: `$\\triangle ABC$ 中，$\\overline{DE} \\parallel \\overline{BC}$（$D$ 在 $\\overline{AB}$、$E$ 在 $\\overline{AC}$ 上）。已知 $\\overline{AD} = ${ad}$、$\\overline{DB} = ${db}$、$\\overline{AE} = ${ae}$，則 $\\overline{EC}$ 的長度為何？`,
            answer: String(ec),
            acceptedAnswers: [String(ec)],
            explanation: `由平行線截比例線段：$\\frac{${ad}}{${db}} = \\frac{${ae}}{\\overline{EC}} \\Rightarrow \\overline{EC} = ${ec}$。`
          };
        }
      },
      {
        templateId: 'd9a_ps_mid_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const a = F.randInt(6, 12) * 2;
          const b = F.randInt(7, 13) * 2;
          const c = F.randInt(8, 14) * 2;
          // 確保符合三角不等式：取固定倍數縮放的合法三角形
          const baseT = F.pick([[6, 8, 10], [5, 7, 8], [7, 9, 10], [8, 10, 12]]);
          const k = F.randInt(2, 3);
          const p = (baseT[0] + baseT[1] + baseT[2]) * k;
          const midP = p / 2;
          return {
            type: 'fill',
            question: `$\\triangle ABC$ 的三邊長分別為 $${baseT[0] * k}$、$${baseT[1] * k}$、$${baseT[2] * k}$，依序連接三邊中點形成新的 $\\triangle DEF$，則 $\\triangle DEF$ 的周長為多少？`,
            answer: String(midP),
            acceptedAnswers: [String(midP)],
            explanation: `三角形兩邊中點連線長等於第三邊的一半，故中點三角形周長為原三角形周長的一半 $= \\frac{${p}}{2} = ${midP}$。`
          };
        }
      },
      {
        templateId: 'd9a_ps_xshape_a',
        tier: 'A',
        angle: 'context',
        gen() {
          const r1 = F.randInt(2, 5);
          const r2 = F.randInt(3, 6);
          const k = F.randInt(2, 4);
          const ad = r1 * k, bc = r2 * k;
          const oa = r1 * 2, oc = r2 * 2;
          return {
            type: 'fill',
            question: `梯形 $ABCD$ 中，$\\overline{AD} \\parallel \\overline{BC}$，對角線 $\\overline{AC}$ 與 $\\overline{BD}$ 交於 $O$ 點。若 $\\overline{AD} = ${ad}$、$\\overline{BC} = ${bc}$、$\\overline{OA} = ${oa}$，則 $\\overline{OC}$ 的長度為多少？`,
            answer: String(oc),
            acceptedAnswers: [String(oc)],
            explanation: `由 X 字形相似 $\\triangle OAD \\sim \\triangle OCB$ 得 $\\frac{\\overline{OA}}{\\overline{OC}} = \\frac{\\overline{AD}}{\\overline{BC}} = \\frac{${ad}}{${bc}} \\Rightarrow \\overline{OC} = ${oc}$。`
          };
        }
      },
      {
        templateId: 'd9a_ps_bisect_s',
        tier: 'S',
        angle: 'context',
        gen() {
          // 內角平分線分對邊比例：AB : AC = BD : DC
          const ab = F.pick([6, 8, 9, 10, 12]);
          const ac = F.pick([9, 12, 15, 16]);
          const g = F.gcd(ab, ac);
          const p = ab / g, q = ac / g;
          const k = F.randInt(2, 3);
          const bc = (p + q) * k;
          const bd = p * k;
          return {
            type: 'fill',
            question: `$\\triangle ABC$ 中，$\\overline{AD}$ 為 $\\angle BAC$ 的內角平分線並交 $\\overline{BC}$ 於 $D$ 點。已知 $\\overline{AB} = ${ab}$、$\\overline{AC} = ${ac}$、$\\overline{BC} = ${bc}$，則 $\\overline{BD}$ 的長度為何？`,
            answer: String(bd),
            acceptedAnswers: [String(bd)],
            explanation: `由內角平分線性質知 $\\overline{BD} : \\overline{DC} = \\overline{AB} : \\overline{AC} = ${p} : ${q}$，故 $\\overline{BD} = ${bc} \\times \\frac{${p}}{${p + q}} = ${bd}$。`
          };
        }
      }
    ],

    '相似三角形性質與面積比': [
      {
        templateId: 'd9a_sm_area_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const r1 = F.randInt(2, 5);
          const r2 = r1 + F.randInt(1, 3);
          const unit = F.randInt(2, 5);
          const a1 = r1 * r1 * unit;
          const a2 = r2 * r2 * unit;
          return {
            type: 'fill',
            question: `已知 $\\triangle ABC \\sim \\triangle DEF$，對應邊長比 $\\overline{AB} : \\overline{DE} = ${r1} : ${r2}$。若 $\\triangle ABC$ 的面積為 $${a1}$，則 $\\triangle DEF$ 的面積為多少？`,
            answer: String(a2),
            acceptedAnswers: [String(a2)],
            explanation: `相似三角形面積比等於邊長平方比 $${r1}^2 : ${r2}^2 = ${r1 * r1} : ${r2 * r2}$，故 $\\triangle DEF$ 面積 $= ${a2}$。`
          };
        }
      },
      {
        templateId: 'd9a_sm_rev_ratio_b',
        tier: 'B',
        angle: 'reverse',
        gen() {
          const r1 = F.randInt(2, 6);
          const r2 = r1 + F.randInt(1, 4);
          const p1 = F.randInt(3, 6) * r1;
          const p2 = (p1 / r1) * r2;
          return {
            type: 'fill',
            question: `已知兩個相似三角形的面積比為 $${r1 * r1} : ${r2 * r2}$，若較小三角形的周長為 $${p1}$，則較大三角形的周長為多少？`,
            answer: String(p2),
            acceptedAnswers: [String(p2)],
            explanation: `面積比開平方即為邊長與周長比 $${r1} : ${r2}$，故較大周長 $= ${p1} \\times \\frac{${r2}}{${r1}} = ${p2}$。`
          };
        }
      },
      {
        templateId: 'd9a_sm_trap_cut_a',
        tier: 'A',
        angle: 'context',
        gen() {
          // △ABC 中 DE // BC，AD : DB = m : n，則 △ADE : 四邊形 DBCE = m^2 : ((m+n)^2 - m^2)
          const m = F.randInt(2, 4);
          const n = F.randInt(1, 3);
          const k = F.randInt(2, 4);
          const smallArea = m * m * k;
          const quadArea = ((m + n) * (m + n) - m * m) * k;
          return {
            type: 'fill',
            question: `$\\triangle ABC$ 中，$\\overline{DE} \\parallel \\overline{BC}$ 且 $\\overline{AD} : \\overline{DB} = ${m} : ${n}$。若 $\\triangle ADE$ 的面積為 $${smallArea}$，則下方梯形 $DBCE$ 的面積為何？`,
            answer: String(quadArea),
            acceptedAnswers: [String(quadArea)],
            explanation: `$\\triangle ADE \\sim \\triangle ABC$，邊長比 $${m} : ${m + n}$，面積比 $${m * m} : ${(m + n) * (m + n)}$。$\\triangle ABC$ 面積為 $${(m + n) * (m + n) * k}$，減去 $\\triangle ADE$ 得梯形面積 $${quadArea}$。`
          };
        }
      },
      {
        templateId: 'd9a_sm_proj_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          // 母子相似：AB^2 = BD * BC
          const bd = F.pick([3, 4, 5, 6]);
          const mul = F.pick([3, 4, 9]);
          // 選完美平方：bd * bc = square => 令 bd = k * p^2, bc = k * q^2
          const presets = [
            { bd: 4, cd: 5, ab: 6 },
            { bd: 3, cd: 9, ab: 6 },
            { bd: 4, cd: 12, ab: 8 },
            { bd: 9, cd: 7, ab: 12 },
            { bd: 5, cd: 15, ab: 10 }
          ];
          const item = F.pick(presets);
          return {
            type: 'fill',
            question: `直角 $\\triangle ABC$ 中，$\\angle BAC = 90^\\circ$，$\\overline{AD} \\perp \\overline{BC}$ 於 $D$ 點。若 $\\overline{BD} = ${item.bd}$、$\\overline{CD} = ${item.cd}$，則股長 $\\overline{AB}$ 為多少？`,
            answer: String(item.ab),
            acceptedAnswers: [String(item.ab)],
            explanation: `由母子相似 $\\triangle ABD \\sim \\triangle CBA$ 得 $\\overline{AB}^2 = \\overline{BD} \\times \\overline{BC} = ${item.bd} \\times (${item.bd} + ${item.cd}) = ${item.ab * item.ab} \\Rightarrow \\overline{AB} = ${item.ab}$。`
          };
        }
      }
    ],

    '相似形與測量應用': [
      {
        templateId: 'd9a_sa_shadow_c',
        tier: 'C',
        angle: 'context',
        gen() {
          const stickH = F.pick([1.5, 2]);
          const stickS = F.pick([1, 1.2, 2]);
          const mult = F.randInt(4, 9);
          const treeS = Number((stickS * mult).toFixed(1));
          const treeH = Number((stickH * mult).toFixed(1));
          return {
            type: 'fill',
            question: `同一時間陽光下，一根垂直立於地面長 $${stickH}$ 公尺的竹竿影長為 $${stickS}$ 公尺；若旁邊教學大樓的影長為 $${treeS}$ 公尺，則大樓高度為多少公尺？`,
            answer: String(treeH),
            acceptedAnswers: [String(treeH)],
            explanation: `由相似比例得大樓高度 $= ${stickH} \\times \\frac{${treeS}}{${stickS}} = ${treeH}$ 公尺。`
          };
        }
      },
      {
        templateId: 'd9a_sa_mirror_b',
        tier: 'B',
        angle: 'context',
        gen() {
          const eyeH = 1.5;
          const d1 = F.pick([2, 3]);
          const mult = F.randInt(4, 8);
          const d2 = d1 * mult;
          const flagH = eyeH * mult;
          return {
            type: 'fill',
            question: `小均將平面鏡平放在地面上，他站在離鏡子 $${d1}$ 公尺處（眼睛距地面 $1.5$ 公尺），剛好可從鏡中看到離鏡子 $${d2}$ 公尺處的旗桿頂端，請問旗桿高度為多少公尺？`,
            answer: String(flagH),
            acceptedAnswers: [String(flagH)],
            explanation: `由入射角等於反射角得兩直角三角形相似：$\\frac{1.5}{${d1}} = \\frac{h}{${d2}} \\Rightarrow h = ${flagH}$ 公尺。`
          };
        }
      },
      {
        templateId: 'd9a_sa_scale_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const scale = F.pick([200, 500, 1000]);
          const mapArea = F.randInt(4, 15);
          // 實際面積（平方公尺）= mapArea * scale^2 / 10000
          const realSqM = (mapArea * scale * scale) / 10000;
          return {
            type: 'fill',
            question: `一張比例尺為 $1 : ${scale}$ 的校園地圖上，籃球場的圖上面積為 $${mapArea}$ 平方公分，請問籃球場的**實際面積**為多少平方公尺？`,
            answer: String(realSqM),
            acceptedAnswers: [String(realSqM)],
            explanation: `面積比為比例尺平方 $1 : ${scale}^2$，實際面積 $= ${mapArea} \\times ${scale * scale} \\text{ cm}^2 = ${realSqM}$ 平方公尺。`
          };
        }
      },
      {
        templateId: 'd9a_sa_inscribed_sq_s',
        tier: 'S',
        angle: 'context',
        gen() {
          // 三角形底 b、高 h，內接正方形邊長 x = (b * h) / (b + h)
          const presets = [
            { b: 12, h: 6, x: 4 },
            { b: 15, h: 10, x: 6 },
            { b: 20, h: 5, x: 4 },
            { b: 12, h: 12, x: 6 },
            { b: 24, h: 8, x: 6 }
          ];
          const p = F.pick(presets);
          return {
            type: 'fill',
            question: `$\\triangle ABC$ 的底邊 $\\overline{BC} = ${p.b}$、底邊上的高為 $${p.h}$。今在三角形內部作一個內接正方形 $DEFG$（一邊落在 $\\overline{BC}$ 上，另兩頂點分別在 $\\overline{AB}, \\overline{AC}$ 上），則此內接正方形的邊長為多少？`,
            answer: String(p.x),
            acceptedAnswers: [String(p.x)],
            explanation: `設正方形邊長 $x$，由上方小三角形與原三角形相似得 $\\frac{x}{${p.b}} = \\frac{${p.h} - x}{${p.h}} \\Rightarrow x = \\frac{${p.b} \\times ${p.h}}{${p.b} + ${p.h}} = ${p.x}$。`
          };
        }
      }
    ],

    '點線圓與切線性質': [
      {
        templateId: 'd9a_ct_chord_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17]];
          const [d, half, r] = F.pick(triples);
          const k = F.randInt(1, 2);
          return {
            type: 'fill',
            question: `圓 $O$ 的半徑為 $${r * k}$，已知圓內一弦 $\\overline{AB}$ 的弦心距為 $${d * k}$，則弦 $\\overline{AB}$ 的長度為多少？`,
            answer: String(2 * half * k),
            acceptedAnswers: [String(2 * half * k)],
            explanation: `由垂徑定理與畢氏定理，半弦長 $= \\sqrt{${r * k}^2 - ${d * k}^2} = ${half * k}$，故弦長 $\\overline{AB} = ${2 * half * k}$。`
          };
        }
      },
      {
        templateId: 'd9a_ct_tanlen_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17]];
          const [r, t, op] = F.pick(triples);
          const k = F.randInt(1, 2);
          return {
            type: 'fill',
            question: `圓 $O$ 半徑為 $${r * k}$，自圓外一點 $P$ 作圓的切線切圓於 $A$ 點。若 $\\overline{OP} = ${op * k}$，則切線段長 $\\overline{PA}$ 為多少？`,
            answer: String(t * k),
            acceptedAnswers: [String(t * k)],
            explanation: `切線垂直於切點半徑（$\\angle OAP = 90^\\circ$），由畢氏定理得 $\\overline{PA} = \\sqrt{${op * k}^2 - ${r * k}^2} = ${t * k}$。`
          };
        }
      },
      {
        templateId: 'd9a_ct_quad_perim_a',
        tier: 'A',
        angle: 'context',
        gen() {
          const ab = F.randInt(7, 15);
          const cd = F.randInt(8, 16);
          const perim = 2 * (ab + cd);
          return {
            type: 'fill',
            question: `已知四邊形 $ABCD$ 為圓 $O$ 的外切四邊形，若其中一組對邊 $\\overline{AB} = ${ab}$、$\\overline{CD} = ${cd}$，則四邊形 $ABCD$ 的**周長**為多少？`,
            answer: String(perim),
            acceptedAnswers: [String(perim)],
            explanation: `圓外切四邊形兩組對邊之和相等：$\\overline{BC} + \\overline{AD} = \\overline{AB} + \\overline{CD} = ${ab + cd}$，故周長 $= 2(${ab + cd}) = ${perim}$。`
          };
        }
      },
      {
        templateId: 'd9a_ct_in_tan_s',
        tier: 'S',
        angle: 'context',
        gen() {
          // 兩圓內公切線長：sqrt(d^2 - (R + r)^2)
          const presets = [
            { R: 5, r: 3, d: 10, ans: 6 },
            { R: 7, r: 5, d: 13, ans: 5 },
            { R: 9, r: 6, d: 17, ans: 8 },
            { R: 6, r: 2, d: 10, ans: 6 }
          ];
          const p = F.pick(presets);
          return {
            type: 'fill',
            question: `兩圓 $O_1, O_2$ 的半徑分別為 $${p.R}$ 與 $${p.r}$，連心線長 $\\overline{O_1O_2} = ${p.d}$，試求此兩圓的**內公切線段長**為何？`,
            answer: String(p.ans),
            acceptedAnswers: [String(p.ans)],
            explanation: `內公切線段長 $= \\sqrt{\\overline{O_1O_2}^2 - (R + r)^2} = \\sqrt{${p.d}^2 - (${p.R} + ${p.r})^2} = ${p.ans}$。`
          };
        }
      }
    ],

    '圓心角與圓周角': [
      {
        templateId: 'd9a_ca_half_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const insc = F.randInt(24, 72);
          return {
            type: 'fill',
            question: `在圓 $O$ 上，$A, B, C$ 三點滿足圓周角 $\\angle ACB = ${insc}^\\circ$，則同弧所對的圓心角 $\\angle AOB$ 為多少度？（只需填數字）`,
            answer: String(2 * insc),
            acceptedAnswers: [String(2 * insc), `${2 * insc}°`],
            explanation: `圓心角為同弧圓周角的 $2$ 倍：$\\angle AOB = 2 \\times ${insc}^\\circ = ${2 * insc}^\\circ$。`
          };
        }
      },
      {
        templateId: 'd9a_ca_semi_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const angA = F.randInt(25, 65);
          const angB = 90 - angA;
          return {
            type: 'fill',
            question: `已知 $\\overline{AB}$ 為圓 $O$ 的**直徑**，$C$ 為圓周上異於 $A, B$ 的一點。若 $\\angle CAB = ${angA}^\\circ$，則 $\\angle ABC$ 為多少度？（只需填數字）`,
            answer: String(angB),
            acceptedAnswers: [String(angB), `${angB}°`],
            explanation: `半圓所對圓周角為直角（$\\angle ACB = 90^\\circ$），故 $\\angle ABC = 90^\\circ - ${angA}^\\circ = ${angB}^\\circ$。`
          };
        }
      },
      {
        templateId: 'd9a_ca_in_ang_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const arc1 = F.randInt(25, 65) * 2;
          const arc2 = F.randInt(20, 55) * 2;
          const ans = (arc1 + arc2) / 2;
          return {
            type: 'fill',
            question: `圓內兩弦 $\\overline{AB}$ 與 $\\overline{CD}$ 交於圓內一點 $P$。已知弧 $\\overparen{AC} = ${arc1}^\\circ$、弧 $\\overparen{BD} = ${arc2}^\\circ$，則圓內角 $\\angle APC$ 為多少度？（只需填數字）`,
            answer: String(ans),
            acceptedAnswers: [String(ans), `${ans}°`],
            explanation: `圓內角等於所對兩弧度數之和的一半：$\\angle APC = \\frac{${arc1}^\\circ + ${arc2}^\\circ}{2} = ${ans}^\\circ$。`
          };
        }
      },
      {
        templateId: 'd9a_ca_out_rev_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          const pDeg = F.randInt(20, 42);
          const smallArc = F.randInt(24, 52);
          const bigArc = smallArc + 2 * pDeg;
          return {
            type: 'fill',
            question: `自圓外一點 $P$ 作兩割線分別交圓於 $A, B$ 與 $C, D$（$A, C$ 較近 $P$）。已知 $\\angle P = ${pDeg}^\\circ$ 且較小弧 $\\overparen{AC} = ${smallArc}^\\circ$，則較大弧 $\\overparen{BD}$ 的度數為何？（只需填數字）`,
            answer: String(bigArc),
            acceptedAnswers: [String(bigArc), `${bigArc}°`],
            explanation: `由圓外角公式 $\\frac{\\overparen{BD} - ${smallArc}^\\circ}{2} = ${pDeg}^\\circ \\Rightarrow \\overparen{BD} = ${bigArc}^\\circ$。`
          };
        }
      }
    ],

    '圓內接四邊形與切線綜合': [
      {
        templateId: 'd9a_cq_opp_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const a = F.randInt(58, 122);
          const c = 180 - a;
          return {
            type: 'fill',
            question: `圓內接四邊形 $ABCD$ 中，若 $\\angle A = ${a}^\\circ$，則對角 $\\angle C$ 為多少度？（只需填數字）`,
            answer: String(c),
            acceptedAnswers: [String(c), `${c}°`],
            explanation: `圓內接四邊形對角互補，故 $\\angle C = 180^\\circ - ${a}^\\circ = ${c}^\\circ$。`
          };
        }
      },
      {
        templateId: 'd9a_cq_circum_quad_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const ab = F.randInt(6, 15);
          const cd = F.randInt(7, 16);
          const bc = F.randInt(5, ab + cd - 4);
          const da = ab + cd - bc;
          return {
            type: 'fill',
            question: `圓外切四邊形 $ABCD$ 中，已知 $\\overline{AB} = ${ab}$、$\\overline{BC} = ${bc}$、$\\overline{CD} = ${cd}$，則 $\\overline{DA}$ 的長度為多少？`,
            answer: String(da),
            acceptedAnswers: [String(da)],
            explanation: `圓外切四邊形兩組對邊和相等：$\\overline{AB} + \\overline{CD} = \\overline{BC} + \\overline{DA} \\Rightarrow ${ab} + ${cd} = ${bc} + \\overline{DA} \\Rightarrow \\overline{DA} = ${da}$。`
          };
        }
      },
      {
        templateId: 'd9a_cq_power_in_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const pa = F.randInt(3, 8);
          const pb = F.randInt(4, 9);
          const prod = pa * pb;
          const divs = [];
          for (let d = 2; d <= 12; d++) {
            if (prod % d === 0 && d !== pa && d !== pb) divs.push(d);
          }
          const pc = divs.length > 0 ? F.pick(divs) : pa;
          const pd = prod / pc;
          return {
            type: 'fill',
            question: `圓內兩弦 $\\overline{AB}$ 與 $\\overline{CD}$ 交於 $P$ 點。若 $\\overline{PA} = ${pa}$、$\\overline{PB} = ${pb}$、$\\overline{PC} = ${pc}$，則 $\\overline{PD}$ 的長度為多少？`,
            answer: String(pd),
            acceptedAnswers: [String(pd)],
            explanation: `由圓內冪性質（$\\triangle PAC \\sim \\triangle PDB$）：$\\overline{PA} \\times \\overline{PB} = \\overline{PC} \\times \\overline{PD} \\Rightarrow ${pa} \\times ${pb} = ${pc} \\times \\overline{PD} \\Rightarrow \\overline{PD} = ${pd}$。`
          };
        }
      },
      {
        templateId: 'd9a_cq_ratio_s',
        tier: 'S',
        angle: 'reverse',
        gen() {
          // 圓內接四邊形 ∠A : ∠B : ∠C = 2 : 3 : 4 (因 A+C = 6份 = 180 => 每份30 => B=90, D=90)
          const presets = [
            { rA: 2, rB: 3, rC: 4, ansD: 90 },
            { rA: 3, rB: 4, rC: 6, ansD: 100 },
            { rA: 4, rB: 5, rC: 5, ansD: 80 },
            { rA: 2, rB: 5, rC: 7, ansD: 80 }
          ];
          const p = F.pick(presets);
          return {
            type: 'fill',
            question: `圓內接四邊形 $ABCD$ 中，已知 $\\angle A : \\angle B : \\angle C = ${p.rA} : ${p.rB} : ${p.rC}$，則 $\\angle D$ 為多少度？（只需填數字）`,
            answer: String(p.ansD),
            acceptedAnswers: [String(p.ansD), `${p.ansD}°`],
            explanation: `因 $\\angle A + \\angle C = 180^\\circ$，得每份為 $\\frac{180^\\circ}{${p.rA + p.rC}} = ${180 / (p.rA + p.rC)}^\\circ$，故 $\\angle B = ${p.rB * (180 / (p.rA + p.rC))}^\\circ$，$\\angle D = 180^\\circ - \\angle B = ${p.ansD}^\\circ$。`
          };
        }
      }
    ],

    '三角形外心與內心': [
      {
        templateId: 'd9a_oi_rt_r_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
          const [a, b, c] = F.pick(triples);
          const k = F.randInt(1, 2);
          const r = ((a + b - c) * k) / 2;
          return {
            type: 'fill',
            question: `直角三角形的三邊長分別為 $${a * k}, ${b * k}, ${c * k}$，則此直角三角形的**內切圓半徑**為多少？`,
            answer: String(r),
            acceptedAnswers: [String(r)],
            explanation: `直角三角形內切圓半徑 $r = \\frac{a + b - c}{2} = \\frac{${a * k} + ${b * k} - ${c * k}}{2} = ${r}$。`
          };
        }
      },
      {
        templateId: 'd9a_oi_area_r_b',
        tier: 'B',
        angle: 'reverse',
        gen() {
          const r = F.randInt(2, 6);
          const perim = F.randInt(12, 24) * 2;
          const area = (r * perim) / 2;
          return {
            type: 'fill',
            question: `已知 $\\triangle ABC$ 的周長為 $${perim}$、面積為 $${area}$，則 $\\triangle ABC$ 的**內切圓半徑**為多少？`,
            answer: String(r),
            acceptedAnswers: [String(r)],
            explanation: `由公式 $\\text{面積} = \\frac{1}{2} \\times \\text{周長} \\times r \\Rightarrow ${area} = \\frac{1}{2} \\times ${perim} \\times r \\Rightarrow r = ${r}$。`
          };
        }
      },
      {
        templateId: 'd9a_oi_acute_o_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const angA = F.randInt(42, 78);
          const angBOC = 2 * angA;
          return {
            type: 'fill',
            question: `銳角 $\\triangle ABC$ 中，已知 $\\angle A = ${angA}^\\circ$，$O$ 點為其外心，則 $\\angle BOC$ 為多少度？（只需填數字）`,
            answer: String(angBOC),
            acceptedAnswers: [String(angBOC), `${angBOC}°`],
            explanation: `銳角三角形外心在內部，$\\angle BOC$ 為同弧圓心角 $= 2\\angle A = ${angBOC}^\\circ$。`
          };
        }
      },
      {
        templateId: 'd9a_oi_in_ratio_s',
        tier: 'S',
        angle: 'context',
        gen() {
          // 內心 I 到三邊等距，故 △AIB : △BIC : △CIA = AB : BC : CA
          const presets = [
            { ab: 5, bc: 6, ca: 7, k: 3 },
            { ab: 4, bc: 5, ca: 6, k: 4 },
            { ab: 6, bc: 8, ca: 10, k: 2 },
            { ab: 5, bc: 7, ca: 8, k: 3 }
          ];
          const p = F.pick(presets);
          const total = (p.ab + p.bc + p.ca) * p.k;
          const ans = p.bc * p.k;
          return {
            type: 'fill',
            question: `$I$ 點為 $\\triangle ABC$ 的內心，已知三邊長 $\\overline{AB} = ${p.ab}$、$\\overline{BC} = ${p.bc}$、$\\overline{CA} = ${p.ca}$，且 $\\triangle ABC$ 總面積為 $${total}$，則 $\\triangle BIC$ 的面積為何？`,
            answer: String(ans),
            acceptedAnswers: [String(ans)],
            explanation: `內心到三邊等距，故三個小三角形面積比等於三邊長比 $${p.ab} : ${p.bc} : ${p.ca}$，因此 $\\triangle BIC = ${total} \\times \\frac{${p.bc}}{${p.ab + p.bc + p.ca}} = ${ans}$。`
          };
        }
      }
    ],

    '三角形重心與面積': [
      {
        templateId: 'd9a_cg_med_c',
        tier: 'C',
        angle: 'forward',
        gen() {
          const gd = F.randInt(3, 9);
          const ad = 3 * gd;
          return {
            type: 'fill',
            question: `$G$ 為 $\\triangle ABC$ 的重心，$\\overline{AD}$ 為中線。若 $\\overline{GD} = ${gd}$，則中線總長 $\\overline{AD}$ 為多少？`,
            answer: String(ad),
            acceptedAnswers: [String(ad)],
            explanation: `重心分中線 $\\overline{AG} : \\overline{GD} = 2 : 1$，故 $\\overline{AD} = 3 \\times ${gd} = ${ad}$。`
          };
        }
      },
      {
        templateId: 'd9a_cg_area6_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const unit = F.randInt(4, 14);
          const total = 6 * unit;
          return {
            type: 'fill',
            question: `$G$ 為 $\\triangle ABC$ 的重心，已知 $\\triangle ABC$ 的面積為 $${total}$，則 $\\triangle ABG$ 的面積為多少？`,
            answer: String(2 * unit),
            acceptedAnswers: [String(2 * unit)],
            explanation: `重心與三頂點連線將原三角形平分為 $3$ 塊等面積三角形，故 $\\triangle ABG = \\frac{${total}}{3} = ${2 * unit}$。`
          };
        }
      },
      {
        templateId: 'd9a_cg_coord_a',
        tier: 'A',
        angle: 'forward',
        gen() {
          const gx = F.randInt(-3, 5);
          const gy = F.randInt(-3, 5);
          const x1 = F.randInt(-4, 4), x2 = F.randInt(-4, 4), x3 = 3 * gx - x1 - x2;
          const y1 = F.randInt(-4, 4), y2 = F.randInt(-4, 4), y3 = 3 * gy - y1 - y2;
          const fmtTerm = v => (v < 0 ? `(${v})` : String(v));
          return {
            type: 'fill',
            question: `坐標平面上 $\\triangle ABC$ 的三頂點為 $A(${x1}, ${y1})$、$B(${x2}, ${y2})$、$C(${x3}, ${y3})$，若重心為 $G(m, n)$，則 $m + n$ 的值為何？`,
            answer: String(gx + gy),
            acceptedAnswers: [String(gx + gy)],
            explanation: `重心坐標為三頂點坐標平均：$G(\\frac{${x1}+${fmtTerm(x2)}+${fmtTerm(x3)}}{3}, \\frac{${y1}+${fmtTerm(y2)}+${fmtTerm(y3)}}{3}) = (${gx}, ${gy})$，故 $m + n = ${gx + gy}$。`
          };
        }
      },
      {
        templateId: 'd9a_cg_rt_med_s',
        tier: 'S',
        angle: 'context',
        gen() {
          // 直角三角形兩股 6k, 8k (斜邊 10k)，重心到直角頂點距離 CG = (2/3)*(5k) = 10k/3
          const k = F.pick([3, 6]); // 讓 10k/3 必為整數
          const a = 6 * (k / 3), b = 8 * (k / 3), c = 10 * (k / 3);
          // 再放大 3 倍確保整數：兩股 18, 24 斜邊 30 => CG = 10；或兩股 9, 12 斜邊 15 => CG = 5
          const presets = [
            { a: 9, b: 12, c: 15, ans: 5 },
            { a: 18, b: 24, c: 30, ans: 10 },
            { a: 15, b: 36, c: 39, ans: 13 },
            { a: 24, b: 45, c: 51, ans: 17 }
          ];
          const p = F.pick(presets);
          return {
            type: 'fill',
            question: `直角 $\\triangle ABC$ 中，$\\angle C = 90^\\circ$，兩股長 $\\overline{AC} = ${p.a}$、$\\overline{BC} = ${p.b}$。若 $G$ 為 $\\triangle ABC$ 的重心，則線段 $\\overline{CG}$ 的長度為何？`,
            answer: String(p.ans),
            acceptedAnswers: [String(p.ans)],
            explanation: `斜邊長 $= ${p.c}$，斜邊上的中線長為斜邊一半 $= \\frac{${p.c}}{2}$，故 $\\overline{CG} = \\frac{2}{3} \\times \\frac{${p.c}}{2} = \\frac{${p.c}}{3} = ${p.ans}$。`
          };
        }
      }
    ],

    '幾何推理與三心綜合': [
      {
        templateId: 'd9a_gn_equi_r_b',
        tier: 'B',
        angle: 'forward',
        gen() {
          const r = F.randInt(3, 9);
          return {
            type: 'fill',
            question: `已知某正三角形的內切圓半徑為 $${r}$，則其外接圓半徑與內切圓半徑之和為何？`,
            answer: String(3 * r),
            acceptedAnswers: [String(3 * r)],
            explanation: `正三角形三心合一，外接圓半徑 $R = 2r = ${2 * r}$，故 $R + r = ${3 * r}$。`
          };
        }
      },
      {
        templateId: 'd9a_gn_parity_b',
        tier: 'B',
        angle: 'concept',
        gen() {
          const cases = [
            { desc: '若 $a$ 為奇數、$b$ 為偶數，則下列何者**必為奇數**？', ans: '$a^2 + 2b$', opts: ['$a^2 + 2b$', '$a \\times b$', '$a + b + 1$', '$2a + b$'] },
            { desc: '任意三個連續整數的乘積，**一定**是下列哪一個數的倍數？', ans: '$6$', opts: ['$6$', '$4$', '$8$', '$9$'] },
            { desc: '若 $n$ 為正整數，則 $(2n + 1)^2 - 1$ 必為下列哪一個數的倍數？', ans: '$8$', opts: ['$8$', '$6$', '$9$', '$12$'] }
          ];
          const item = F.pick(cases);
          return {
            type: 'choice',
            question: item.desc,
            options: item.opts,
            answer: item.ans,
            explanation: `依整數奇偶性與代數展開推理驗證，正確答案為 ${item.ans}。`
          };
        }
      },
      {
        templateId: 'd9a_gn_iso_og_a',
        tier: 'A',
        angle: 'context',
        gen() {
          // 等腰三角形底 12、腰 10 => 高 8；重心 G 距底 8/3；求外接圓半徑 R: R^2 = (8-R)^2 + 6^2 => 16R = 100 => R = 25/4
          const presets = [
            { side: 10, base: 12, h: 8, R: '25/4' },
            { side: 13, base: 10, h: 12, R: '169/24' },
            { side: 5, base: 6, h: 4, R: '25/8' },
            { side: 17, base: 16, h: 15, R: '289/30' }
          ];
          const p = F.pick(presets);
          return {
            type: 'fill',
            question: `等腰 $\\triangle ABC$ 中，腰長 $\\overline{AB} = \\overline{AC} = ${p.side}$，底邊 $\\overline{BC} = ${p.base}$，試求此等腰三角形的**外接圓半徑**為何？（請以最簡分數作答）`,
            answer: p.R,
            acceptedAnswers: [p.R],
            explanation: `底邊上的高 $h = ${p.h}$，設外接圓半徑 $R$，由畢氏定理 $R^2 = (${p.h} - R)^2 + (${p.base / 2})^2$ 解得 $R = ${p.R}$。`
          };
        }
      },
      {
        templateId: 'd9a_gn_rt_og_s',
        tier: 'S',
        angle: 'context',
        gen() {
          // 直角三角形外心 O 與重心 G 距離 = c / 6
          const presets = [
            { a: 12, b: 16, c: 20, ans: '10/3' },
            { a: 18, b: 24, c: 30, ans: '5' },
            { a: 10, b: 24, c: 26, ans: '13/3' },
            { a: 15, b: 36, c: 39, ans: '13/2' }
          ];
          const p = F.pick(presets);
          return {
            type: 'fill',
            question: `直角 $\\triangle ABC$ 的兩股長為 $${p.a}$ 與 $${p.b}$，若 $O$ 為外心、$G$ 為重心，則線段 $\\overline{OG}$ 的長度為何？（請化為最簡分數或整數）`,
            answer: p.ans,
            acceptedAnswers: [p.ans],
            explanation: `斜邊長 $= ${p.c}$，外心 $O$ 在斜邊中點，斜邊中線長 $\\frac{${p.c}}{2}$，而 $\\overline{OG} = \\frac{1}{3} \\times \\frac{${p.c}}{2} = \\frac{${p.c}}{6} = ${p.ans}$。`
          };
        }
      }
    ]
  };
})(window);
