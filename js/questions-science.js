/**
 * ============================================================================
 * 國中七～九年級「自然科」全六冊課綱對照、核心題庫與多切角動態生題引擎
 * ============================================================================
 * 七上／七下：生物
 * 八上／八下：理化
 * 九上／九下：理化＋地球科學
 */
(function (global) {
  'use strict';

  const NS = (global.MathPractice = global.MathPractice || {});
  const F = NS.MathFmt;

  function make3Ver(e1u, e1c, e2u, e2c, e3u, e3c) {
    return {
      '康軒': {
        '第一次段考': { units: e1u[0], concepts: e1c },
        '第二次段考': { units: e2u[0], concepts: e2c },
        '第三次段考': { units: e3u[0], concepts: e3c }
      },
      '南一': {
        '第一次段考': { units: e1u[1] || e1u[0], concepts: e1c },
        '第二次段考': { units: e2u[1] || e2u[0], concepts: e2c },
        '第三次段考': { units: e3u[1] || e3u[0], concepts: e3c }
      },
      '翰林': {
        '第一次段考': { units: e1u[2] || e1u[0], concepts: e1c },
        '第二次段考': { units: e2u[2] || e2u[0], concepts: e2c },
        '第三次段考': { units: e3u[2] || e3u[0], concepts: e3c }
      }
    };
  }

  const SCIENCE_CURRICULUM = {
    '七上': make3Ver(
      [
        '第1～2章：生命現象、顯微鏡使用、細胞構造與物質進出細胞',
        '第1～2章：探究自然、細胞與顯微鏡、生物體組成層次',
        '第1～2章：生命世界與科學方法、顯微鏡與細胞層次'
      ],
      ['細胞與顯微鏡實驗'],
      [
        '第3～4章：養分與酵素、植物光合作用與運輸、人體消化循環與防禦',
        '第3～4章：養分酵素、植物製造養分與動植物運輸系統',
        '第3～4章：生物體的營養（酵素／光合／消化）與運輸防禦'
      ],
      ['酵素與光合作用', '消化與循環運輸系統'],
      [
        '第5～6章：神經系統、內分泌系統、感應協調與體溫血糖排泄恆定',
        '第5～6章：生物的協調作用（神經／激素）與生理恆定性',
        '第5～6章：神經內分泌協調作用與體溫血糖水分恆定性'
      ],
      ['神經內分泌與恆定性']
    ),
    '七下': make3Ver(
      [
        '第1～2章：細胞分裂與減數分裂、無性／有性生殖、孟德爾遺傳與人類遺傳',
        '第1～2章：生物的生殖、孟德爾遺傳法則與性別血型突變',
        '第1～2章：生殖方式、遺傳法則與基因科技'
      ],
      ['生殖與孟德爾遺傳'],
      [
        '第3～4章：化石證據與天擇演化論、二名法學名與五界生物分類',
        '第3～4章：演化理論與形形色色的生物分類多樣性',
        '第3～4章：生物的演化證據與生物分類多樣性'
      ],
      ['演化分類與生物多樣性'],
      [
        '第5～6章：族群群集捉放法、生態系能量金字塔、碳氮循環與生態保育',
        '第5～6章：生物與環境交互關係、能量流動與生態保育',
        '第5～6章：族群與群集、生態系物質循環與環境保育'
      ],
      ['生態系與物質循環']
    ),
    '八上': make3Ver(
      [
        '第1～2章：基本測量天平密度、物質三態分離、重量百分濃度與溶解度',
        '第1～2章：科學測量密度、物質的世界、純物質混合物與水溶液',
        '第1～2章：進入科學世界（測量密度）、物質狀態與水溶液濃度'
      ],
      ['密度與水溶液濃度'],
      [
        '第3～4章：波動與聲音（波速回聲樂音）、光的反射折射與凸透鏡成像',
        '第3～4章：波動特性與聲音、光學反射折射與透鏡成像',
        '第3～4章：波動與聲音現象、光與面鏡透鏡成像'
      ],
      ['波動聲音與光學透鏡'],
      [
        '第5～6章：溫度熱量比熱與熱平衡、元素週期表、原子結構與化學式',
        '第5～6章：溫度與熱學計算、物質組成元素與原子結構',
        '第5～6章：溫度與熱傳播比熱、元素週期表與原子分子'
      ],
      ['熱量比熱與原子結構']
    ),
    '八下': make3Ver(
      [
        '第1～2章：質量守恆、原子量分子量莫耳計量、氧化還原與活性序列',
        '第1～2章：化學反應與莫耳計量、氧化還原反應與煉鐵',
        '第1～2章：化學反應與質量守恆、氧化還原反應'
      ],
      ['化學計量與氧化還原'],
      [
        '第3～4章：電解質酸鹼鹽與pH中和滴定、反應速率催化劑與化學平衡',
        '第3～4章：電解質與酸鹼鹽、反應速率與可逆反應平衡',
        '第3～4章：電解質酸鹼中和、反應速率與化學平衡'
      ],
      ['酸鹼電解質與反應速率'],
      [
        '第5～6章：有機化合物皂化與聚合物、力摩擦力、壓力與阿基米德浮力',
        '第5～6章：有機化合物與聚合物、力學平衡、壓力與浮力原理',
        '第5～6章：生活中常見有機物、力摩擦力、壓力與浮力'
      ],
      ['有機物與力學壓力浮力']
    ),
    '九上': make3Ver(
      [
        '第1～2章：直線運動（位置位移、v-t 圖、自由落體）、牛頓三大定律與萬有引力',
        '第1～2章：直線運動與加速度、力與牛頓運動三大定律',
        '第1～2章：直線運動分析、牛頓運動定律與圓周萬有引力'
      ],
      ['直線運動與牛頓定律'],
      [
        '第3～4章：功功率力學能與簡單機械（槓桿滑輪）、靜電電路與歐姆定律串並聯',
        '第3～4章：功與能及簡單機械、靜電與基本電路歐姆定律',
        '第3～4章：功與能量轉換機械、靜電與串並聯歐姆定律'
      ],
      ['功與能及簡單機械', '靜電電路與歐姆定律'],
      [
        '第5～7章：水陸地貌三大岩石、板塊地震地質史、太陽系晝夜四季日月食潮汐',
        '第5～7章：地貌岩石與板塊構造、宇宙太陽系與日地月運動',
        '第5～7章：固態地球板塊地震、星等天文與日地月相對運動'
      ],
      ['地質板塊與天文現象']
    ),
    '九下': make3Ver(
      [
        '第1章 電的應用：電流熱效應、電能電功率度數、家庭用電、鋅銅電池與電解電鍍',
        '第1章 電與生活：電功率焦耳定律、化學電池與電流化學效應電解',
        '第1章 電的應用：電能電功率安全用電、電池與電解電鍍'
      ],
      ['電功率與電池電解'],
      [
        '第2章 電流與磁現象：磁場磁力線、安培右手定則、馬達受力與法拉第電磁感應',
        '第2章 電流的磁效應：磁場、載流導線磁場與受力、電磁感應發電機',
        '第2章 電與磁：電流磁效應、直流馬達與電磁感應現象'
      ],
      ['電流磁效應與電磁感應'],
      [
        '第3～4章：大氣分層氣壓鋒面、臺灣天氣災害（梅雨颱風焚風）、聖嬰與全球暖化',
        '第3～4章：千變萬化的天氣、海氣交互作用與全球氣候變遷永續',
        '第3～4章：多變的大氣天氣現象、洋流聖嬰與全球暖化因應'
      ],
      ['大氣天氣與全球變遷']
    )
  };

  NS.registerSubjectCurriculum('science', SCIENCE_CURRICULUM);

  /**
   * ============================================================================
   * 靜態精選題庫（含 SVG 實驗圖、化學反應與台北升學私中探究題組）
   * ============================================================================
   */
  const SCIENCE_STATIC_BY_CONCEPT = {
    '細胞與顯微鏡實驗': [
      {
        tier: 'B', angle: 'concept', type: 'choice',
        question: '使用複式顯微鏡觀察玻片標本時，若在視野中看到字母「p」位於**右上方**，欲將其移至視野中央，且實際標本上的字母為何？',
        options: ['玻片往右上方移動；實際字母為「d」', '玻片往左下方移動；實際字母為「d」', '玻片往右上方移動；實際字母為「b」', '玻片往左下方移動；實際字母為「q」'],
        answer: '玻片往右上方移動；實際字母為「d」',
        explanation: '複式顯微鏡呈「上下顛倒、左右相反」的倒立像（旋轉 $180^\\circ$），故「p」實際為「d」，且物像偏右上方時玻片須往**同方向（右上方）**移動。'
      },
      {
        tier: 'A', angle: 'concept', type: 'choice',
        question: '將人的口腔皮膜細胞與洋蔥表皮細胞同時放入「純水」中靜置一段時間，下列哪一項觀察結果**正確**？',
        options: ['口腔皮膜細胞會脹破，洋蔥表皮細胞因有細胞壁保護而不易破裂', '兩者皆會萎縮變小', '洋蔥表皮細胞會脹破，口腔皮膜細胞維持原狀', '兩者均完全沒有水分進出'],
        answer: '口腔皮膜細胞會脹破，洋蔥表皮細胞因有細胞壁保護而不易破裂',
        explanation: '純水屬低張溶液，水分由滲透作用進入細胞；動物細胞無細胞壁會脹破，植物細胞有細胞壁支撐不易破裂。'
      },
      {
        tier: 'S', angle: 'context', type: 'choice',
        question: '將複式顯微鏡的物鏡由 $10\\times$ 切換為 $40\\times$ 高倍物鏡後，關於視野變化的敘述何者**正確**？',
        options: ['視野範圍變小、亮度變暗，應調大光圈或改用凹面鏡，並只轉動細調節輪', '視野範圍變大、亮度變亮，並轉動粗調節輪對焦', '視野範圍變小、亮度變暗，且細胞數目變多', '視野亮度不變，但物像變為正立像'],
        answer: '視野範圍變小、亮度變暗，應調大光圈或改用凹面鏡，並只轉動細調節輪',
        explanation: '高倍鏡放大倍率提高，進光量減少故變暗、觀察範圍縮小且看到的細胞數目變少；為避免壓碎玻片，高倍鏡下**嚴禁使用粗調節輪**。'
      }
    ],
    '酵素與光合作用': [
      {
        tier: 'B', angle: 'concept', type: 'choice',
        question: '關於生物體內「酵素（酶）」的特性，下列敘述何者**錯誤**？',
        options: ['酵素在反應過程中會被消耗完畢，不可重複使用', '酵素主要成分為蛋白質，具有專一性', '過高的溫度會使酵素永久變性而失去活性', '不同酵素各有其最適合作用的酸鹼值（pH 值）'],
        answer: '酵素在反應過程中會被消耗完畢，不可重複使用',
        explanation: '酵素屬於生物催化劑，可加速化學反應並在反應後維持原狀，**可重複使用**。'
      },
      {
        tier: 'A', angle: 'context', type: 'choice',
        question: '進行「葉片光合作用澱粉測定」實驗時，將葉片放入**酒精中隔水加熱**的主要目的為何？',
        options: ['溶解葉綠素以利後續滴加碘液時觀察顏色變化，且隔水加熱可避免酒精直接起火', '將葉片中的澱粉完全分解成葡萄糖', '殺死葉片上的細菌並使氣孔張開', '讓葉片吸收更多二氧化碳以加速反應'],
        answer: '溶解葉綠素以利後續滴加碘液時觀察顏色變化，且隔水加熱可避免酒精直接起火',
        explanation: '葉綠素溶於酒精不溶於水，脫色後滴碘液遇澱粉呈藍黑色才清晰；酒精易燃故須隔水加熱。'
      },
      {
        tier: 'S', angle: 'concept', type: 'choice',
        question: '比較植物光合作用的「光反應」與「碳反應（暗反應）」，下列配對何者**正確**？',
        options: ['光反應分解水產生氧氣；碳反應利用二氧化碳合成葡萄糖', '光反應產生二氧化碳；碳反應產生氧氣', '碳反應只能在完全沒有光線的夜晚進行', '兩階段皆在葉肉細胞的粒線體中進行'],
        answer: '光反應分解水產生氧氣；碳反應利用二氧化碳合成葡萄糖',
        explanation: '光合作用皆在葉綠體進行；光反應需光分解 $\\text{H}_2\\text{O}$ 釋出 $\\text{O}_2$，碳反應不直接需光但需光反應提供能量以將 $\\text{CO}_2$ 合成葡萄糖。'
      }
    ],
    '消化與循環運輸系統': [
      {
        tier: 'B', angle: 'concept', type: 'choice',
        question: '人體消化系統中，下列哪一組消化液「**不含任何消化酵素**」，但卻能乳化脂質協助消化？',
        options: ['膽汁', '胃液', '胰液', '腸液'],
        answer: '膽汁',
        explanation: '膽汁由肝臟分泌、膽囊儲存，不含酵素，但可將大油滴乳化成小油滴以增加與胰液中解脂酶的接觸面積。'
      },
      {
        tier: 'A', angle: 'concept', type: 'choice',
        question: '比較人體的動脈、靜脈與微血管，關於「肺動脈」與「肺靜脈」內血液含氧量的敘述何者**正確**？',
        options: ['肺動脈內流的是缺氧血；肺靜脈內流的是充氧血', '所有動脈內流的都是充氧血', '肺靜脈連接右心房，將血送往全身', '肺動脈內具有瓣膜可防止血液逆流'],
        answer: '肺動脈內流的是缺氧血；肺靜脈內流的是充氧血',
        explanation: '肺動脈將右心室的缺氧血送往肺部進行氣體交換；肺靜脈將肺部換氣後的充氧血送回左心房。'
      }
    ],
    '神經內分泌與恆定性': [
      {
        tier: 'S', angle: 'context', type: 'choice',
        question: '當人手不慎觸碰到滾燙茶壺時，會「立刻縮手並感覺到燙痛」。關於此反應的神經傳導中樞，下列敘述何者**正確**？',
        options: ['立刻縮手由「脊髓」控制（反射），感覺燙痛則由「大腦」意識產生', '縮手與感覺燙痛皆由大腦同時發出指令', '由小腦控制縮手以維持身體平衡', '由腦幹控制縮手反射'],
        answer: '立刻縮手由「脊髓」控制（反射），感覺燙痛則由「大腦」意識產生',
        explanation: '四肢軀幹反射中樞為脊髓（路徑短反應快），同時神經衝動向上傳至大腦才產生痛覺。'
      }
    ],
    '生殖與孟德爾遺傳': [
      {
        tier: 'B', angle: 'concept', type: 'choice',
        question: '比較「細胞分裂」與「減數分裂」的結果，若某生物體細胞具有 $2n = 16$ 條染色體，則經減數分裂後產生的單一配子含有幾條染色體？',
        options: ['8 條', '16 條', '32 條', '4 條'],
        answer: '8 條',
        explanation: '減數分裂經過一次染色體複製與兩次連續分裂，子細胞染色體數目減半（$n = 8$ 條）且不具同源染色體。'
      },
      {
        tier: 'A', angle: 'context', type: 'choice',
        question: '人類 ABO 血型遺傳中，若父親為 A 型（基因型 $I^A i$）、母親為 B 型（基因型 $I^B i$），則他們所生子女**可能出現**的血型有哪些？',
        options: ['A 型、B 型、AB 型、O 型四種皆有可能', '只可能出現 A 型與 B 型', '只可能出現 AB 型與 O 型', '只可能出現 A 型、B 型與 AB 型'],
        answer: 'A 型、B 型、AB 型、O 型四種皆有可能',
        explanation: '棋盤格配對結果為 $I^A I^B$（AB 型）、$I^A i$（A 型）、$I^B i$（B 型）、$ii$（O 型），四種血型各佔 $\\frac{1}{4}$。'
      }
    ],
    '演化分類與生物多樣性': [
      {
        tier: 'B', angle: 'concept', type: 'choice',
        question: '依林奈「二名法」規範，臺灣黑熊的學名為 *Ursus thibetanus*，關於此學名的敘述何者**正確**？',
        options: ['*Ursus* 為屬名（首字大寫），*thibetanus* 為種小名（全小寫）', '*Ursus* 為種小名，*thibetanus* 為屬名', '兩個字的字首皆必須大寫', '不同種的生物絕不會有相同的屬名'],
        answer: '*Ursus* 為屬名（首字大寫），*thibetanus* 為種小名（全小寫）',
        explanation: '學名由「屬名（名詞、首字大寫）＋種小名（形容詞、全小寫）」組成，同屬不同種的生物親緣關係較近。'
      },
      {
        tier: 'A', angle: 'concept', type: 'choice',
        question: '依據達爾文「天擇說」，長頸鹿之所以演化出長脖子，最符合天擇理論的解釋為何？',
        options: ['原始族群中個體頸長原本就有差異，高枝葉環境中長頸個體較易存活並繁衍後代', '長頸鹿為了吃高處樹葉不斷拉長脖子，再把拉長的性狀遺傳給後代', '長頸鹿主動突變出長脖子基因以適應環境', '短頸長頸鹿全部遷徙到沒有樹的草原'],
        answer: '原始族群中個體頸長原本就有差異，高枝葉環境中長頸個體較易存活並繁衍後代',
        explanation: '「用進廢退」為拉馬克學說；達爾文天擇說強調族群原具「個體差異」，環境篩選出適應者留下後代。'
      }
    ],
    '生態系與物質循環': [
      {
        tier: 'B', angle: 'concept', type: 'choice',
        question: '在陸域生態系的「能量金字塔」中，由生產者傳遞到初級消費者、再傳遞到次級消費者時，每一階層大約只有多少比例的能量能被下一階層利用？',
        options: ['約 $10\\%$', '約 $50\\%$', '約 $90\\%$', '完全 $100\\%$ 傳遞'],
        answer: '約 $10\\%$',
        explanation: '依十分之一定律，能量在食物鏈傳遞過程中約 $90\\%$ 散失為呼吸熱能或未被攝食，僅約 $10\\%$ 傳至下一階層。'
      },
      {
        tier: 'S', angle: 'concept', type: 'choice',
        question: '關於「生物放大作用（生物累積）」，若某水域遭受不易分解的重金屬（如汞）汙染，食物鏈「藻類 → 小蝦 → 小魚 → 大魚 → 水鳥」中，哪一種生物體內的重金屬濃度**最高**？',
        options: ['水鳥', '藻類', '小蝦', '每種生物體內濃度完全相同'],
        answer: '水鳥',
        explanation: '不易分解的脂溶性毒物或重金屬會沿食物鏈逐級累積，位於最高消費階層的「水鳥」體內濃度最高。'
      }
    ],
    '密度與水溶液濃度': [
      {
        tier: 'A', angle: 'concept', type: 'choice',
        question: '將一塊密度為 $2.7\\text{ g/cm}^3$ 的均勻實心鋁塊切成體積比為 $1 : 2$ 的甲、乙兩小塊，則甲、乙兩塊的**密度比**為何？',
        options: ['$1 : 1$', '$1 : 2$', '$2 : 1$', '$1 : 4$'],
        answer: '$1 : 1$',
        explanation: '密度為純物質的固有特性，只要材質均勻且溫度不變，切割後質量與體積成正比縮減，密度完全不變（皆為 $2.7\\text{ g/cm}^3$）。'
      }
    ],
    '波動聲音與光學透鏡': [
      {
        tier: 'A', angle: 'context', type: 'choice',
        question: '如圖，一焦距為 $10\\text{ cm}$ 的凸透鏡，今將點燃的蠟燭置於鏡前 $15\\text{ cm}$ 處（介於 $F$ 與 $2F$ 之間），則在鏡後紙屏上會形成何種像？',
        svg: `<svg viewBox="0 0 220 95" class="w-48 h-22 border border-slate-200 rounded-xl bg-slate-50">
          <line x1="10" y1="50" x2="210" y2="50" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>
          <ellipse cx="110" cy="50" rx="6" ry="34" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.8"/>
          <line x1="65" y1="50" x2="65" y2="25" stroke="#e11d48" stroke-width="2"/>
          <polygon points="65,20 61,28 69,28" fill="#e11d48"/>
          <circle cx="80" cy="50" r="2.2" fill="#334155"/><text x="76" y="64" font-size="9">F</text>
          <circle cx="50" cy="50" r="2.2" fill="#334155"/><text x="44" y="64" font-size="9">2F</text>
          <circle cx="140" cy="50" r="2.2" fill="#334155"/><text x="136" y="64" font-size="9">F</text>
          <circle cx="170" cy="50" r="2.2" fill="#334155"/><text x="164" y="64" font-size="9">2F</text>
        </svg>`,
        options: ['倒立放大實像', '倒立縮小實像', '正立放大虛像', '倒立等大實像'],
        answer: '倒立放大實像',
        explanation: '物距 $p = 15\\text{ cm}$ 落在 $F < p < 2F$（$10 < 15 < 20$）之間，凸透鏡成像於鏡後 $2F$ 之外，呈「倒立放大實像」（投影機原理）。'
      }
    ],
    '化學計量與氧化還原': [
      {
        tier: 'A', angle: 'concept', type: 'choice',
        question: '在反應 $2\\text{Mg} + \\text{CO}_2 \\to 2\\text{MgO} + \\text{C}$ 中，關於氧化劑與還原劑的判斷，下列何者**正確**？',
        options: ['$\\text{Mg}$ 被氧化，是還原劑；$\\text{CO}_2$ 被還原，是氧化劑', '$\\text{Mg}$ 是氧化劑；$\\text{CO}_2$ 是還原劑', '此反應不屬於氧化還原反應', '碳的活性大於鎂，故可將氧搶走'],
        answer: '$\\text{Mg}$ 被氧化，是還原劑；$\\text{CO}_2$ 被還原，是氧化劑',
        explanation: '鎂活性大於碳，搶走 $\\text{CO}_2$ 的氧而本身氧化，故 $\\text{Mg}$ 為還原劑、$\\text{CO}_2$ 失去氧被還原為氧化劑。'
      }
    ],
    '酸鹼電解質與反應速率': [
      {
        tier: 'S', angle: 'concept', type: 'choice',
        question: '室溫下，將一杯 $\\text{pH} = 3$ 的鹽酸水溶液以純水稀釋至體積變為原來的 $100$ 倍後，此溶液的新 $\\text{pH}$ 值約為何？',
        options: ['$\\text{pH} = 5$', '$\\text{pH} = 1$', '$\\text{pH} = 300$', '$\\text{pH} = 6$'],
        answer: '$\\text{pH} = 5$',
        explanation: '體積變為 $100 = 10^2$ 倍，氫離子濃度 $[\\text{H}^+]$ 降為 $10^{-3} \\div 10^2 = 10^{-5}\\text{ M}$，故 $\\text{pH} = 5$。'
      }
    ],
    '地質板塊與天文現象': [
      {
        tier: 'A', angle: 'concept', type: 'choice',
        question: '臺灣位於哪兩個主要板塊的交界處，且屬於哪一種板塊邊界類型？',
        options: ['歐亞板塊與菲律賓海板塊的「聚合性板塊邊界」', '太平洋板塊與歐亞板塊的「張裂性板塊邊界」', '北美板塊與歐亞板塊的「錯動性板塊邊界」', '印澳板塊與南極洲板塊的「聚合性板塊邊界」'],
        answer: '歐亞板塊與菲律賓海板塊的「聚合性板塊邊界」',
        explanation: '菲律賓海板塊向西北擠壓歐亞板塊，形成聚合性板塊邊界，造就臺灣高山林立與頻繁地震。'
      },
      {
        tier: 'S', angle: 'concept', type: 'choice',
        question: '關於「日食」與「月食」發生時的月相與農曆日期，下列配對何者**正確**？',
        options: ['日食發生在朔（農曆初一）；月食發生在望（農曆十五）', '日食發生在望（農曆十五）；月食發生在朔（農曆初一）', '日食與月食皆發生在上下弦月', '每逢農曆初一與十五一定都會發生日食與月食'],
        answer: '日食發生在朔（農曆初一）；月食發生在望（農曆十五）',
        explanation: '日食時月球在日地之間（朔、初一）；月食時地球在日月之間（望、十五）。因白道與黃道有約 $5^\\circ$ 夾角，並非每月皆發生。'
      }
    ],
    '大氣天氣與全球變遷': [
      {
        tier: 'A', angle: 'concept', type: 'choice',
        question: '在北半球地面天氣圖上，關於「高氣壓中心」與「低氣壓中心」的氣流流動方向，下列敘述何者**正確**？',
        options: ['北半球低氣壓中心空氣逆時針向內輻合並上升，易成雲致雨', '北半球高氣壓中心空氣逆時針向外流出，天氣陰雨', '北半球低氣壓中心空氣順時針向下沉降，天氣晴朗', '南北半球高低氣壓的旋轉方向完全相同'],
        answer: '北半球低氣壓中心空氣逆時針向內輻合並上升，易成雲致雨',
        explanation: '受科氏力影響，北半球低氣壓為逆時針輻合上升（陰雨）；高氣壓為順時針輻散下沉（晴朗）。'
      }
    ]
  };

  /**
   * ============================================================================
   * 自然科動態多切角生題模板（涵蓋理化精準數值計算＋生物／地科觀念變形）
   * ============================================================================
   */
  const SCIENCE_DYNAMIC_TEMPLATES = {
    '密度與水溶液濃度': [
      {
        templateId: 'dsc_den_calc_c', tier: 'C', angle: 'forward',
        gen() {
          const d = F.pick([2, 2.5, 4, 5, 8]);
          const v = F.randInt(4, 15) * 2;
          const m = d * v;
          return {
            type: 'fill',
            question: `已知某金屬塊的質量為 $${m}$ 公克、體積為 $${v}\\text{ cm}^3$，則此金屬塊的密度為多少 $\\text{g/cm}^3$？（只需填數字）`,
            answer: String(d), acceptedAnswers: [String(d)],
            explanation: `由密度公式 $D = \\frac{M}{V} = \\frac{${m}}{${v}} = ${d}\\text{ g/cm}^3$。`
          };
        }
      },
      {
        templateId: 'dsc_conc_pct_b', tier: 'B', angle: 'forward',
        gen() {
          const solute = F.pick([15, 20, 25, 30, 40]);
          const water = solute * F.pick([3, 4]);
          const total = solute + water;
          const pct = (solute / total) * 100;
          return {
            type: 'fill',
            question: `將 $${solute}$ 公克食鹽完全溶解於 $${water}$ 公克純水中，所得食鹽水的**重量百分濃度**為百分之多少？（只需填數字）`,
            answer: String(pct), acceptedAnswers: [String(pct), `${pct}%`],
            explanation: `重量百分濃度 $= \\frac{\\text{溶質}}{\\text{溶質}+\\text{溶劑}} \\times 100\\% = \\frac{${solute}}{${total}} \\times 100\\% = ${pct}\\%$。`
          };
        }
      },
      {
        templateId: 'dsc_dilute_a', tier: 'A', angle: 'reverse',
        gen() {
          const origM = F.pick([100, 150, 200]);
          const c1 = F.pick([20, 30]);
          const c2 = c1 / 2;
          const addW = origM; // 濃度減半 => 總重加倍 => 加水量 = origM
          return {
            type: 'fill',
            question: `現有 $${origM}$ 公克、重量百分濃度為 $${c1}\\%$ 的糖水，若想加水稀釋成濃度 $${c2}\\%$ 的糖水，需要再加入多少公克純水？`,
            answer: String(addW), acceptedAnswers: [String(addW)],
            explanation: `稀釋前後溶質質量不變：$${origM} \\times ${c1}\\% = (${origM} + x) \\times ${c2}\\% \\Rightarrow x = ${addW}$ 公克。`
          };
        }
      },
      {
        templateId: 'dsc_grad_cyl_s', tier: 'S', angle: 'context',
        gen() {
          // 排水法＋量筒總重：量筒重 m0，倒入體積 v 液體後總重 mTotal，求液體密度
          const m0 = F.randInt(40, 65);
          const d = F.pick([0.8, 1.2, 1.5, 2]);
          const v = F.pick([20, 25, 40, 50]);
          const totalM = m0 + d * v;
          return {
            type: 'fill',
            question: `一個空量筒質量為 $${m0}$ 公克，倒入 $${v}\\text{ mL}$ 某未知液體後，測得量筒與液體總質量為 $${totalM}$ 公克，則此液體的密度為多少 $\\text{g/cm}^3$？（只需填數字）`,
            answer: String(d), acceptedAnswers: [String(d)],
            explanation: `液體質量 $= ${totalM} - ${m0} = ${d * v}$ 公克，密度 $= \\frac{${d * v}}{${v}} = ${d}\\text{ g/cm}^3$。`
          };
        }
      }
    ],

    '波動聲音與光學透鏡': [
      {
        templateId: 'dsc_wave_v_c', tier: 'C', angle: 'forward',
        gen() {
          const f = F.randInt(4, 15);
          const lam = F.randInt(2, 12);
          return {
            type: 'fill',
            question: `某週期波的頻率為 $${f}\\text{ Hz}$、波長為 $${lam}$ 公分，則此波的波速為每秒多少公分？（只需填數字）`,
            answer: String(f * lam), acceptedAnswers: [String(f * lam)],
            explanation: `波速 $v = f \\times \\lambda = ${f} \\times ${lam} = ${f * lam}\\text{ cm/s}$。`
          };
        }
      },
      {
        templateId: 'dsc_echo_b', tier: 'B', angle: 'context',
        gen() {
          const v = 340;
          const t = F.pick([2, 3, 4, 5]);
          const dist = (v * t) / 2;
          return {
            type: 'fill',
            question: `當時空氣中聲速為 $340\\text{ m/s}$，小明對著山壁大喊一聲，經過 $${t}$ 秒後聽到回聲，請問小明距離山壁多少公尺？`,
            answer: String(dist), acceptedAnswers: [String(dist)],
            explanation: `聲音往返共走 $2d = v \\times t$，故距離 $d = \\frac{340 \\times ${t}}{2} = ${dist}$ 公尺。`
          };
        }
      },
      {
        templateId: 'dsc_sound_temp_a', tier: 'A', angle: 'forward',
        gen() {
          const temp = F.pick([15, 20, 25, 30]);
          const v = 331 + 0.6 * temp;
          return {
            type: 'fill',
            question: `利用空氣中聲速近似公式 $v = 331 + 0.6T$，計算氣溫 $${temp}^\\circ\\text{C}$ 時空氣中的聲速為多少 $\\text{m/s}$？（只需填數字）`,
            answer: String(v), acceptedAnswers: [String(v)],
            explanation: `$v = 331 + 0.6 \\times ${temp} = ${v}\\text{ m/s}$。`
          };
        }
      },
      {
        templateId: 'dsc_mirror_ang_s', tier: 'S', angle: 'reverse',
        gen() {
          // 入射光與「鏡面」夾角 aDeg，求入射角與反射角之和 (= 2*(90 - aDeg))
          const surfDeg = F.randInt(20, 55);
          const incDeg = 90 - surfDeg;
          const total = 2 * incDeg;
          return {
            type: 'fill',
            question: `一束光線射向平面鏡，已知入射光線與「**平面鏡鏡面**」的夾角為 $${surfDeg}^\\circ$，則入射光線與反射光線之間的夾角為多少度？（只需填數字）`,
            answer: String(total), acceptedAnswers: [String(total), `${total}°`],
            explanation: `入射角為入射線與「法線」的夾角 $= 90^\\circ - ${surfDeg}^\\circ = ${incDeg}^\\circ$，反射角亦為 $${incDeg}^\\circ$，故兩線夾角為 $${total}^\\circ$。`
          };
        }
      }
    ],

    '熱量比熱與原子結構': [
      {
        templateId: 'dsc_heat_c', tier: 'C', angle: 'forward',
        gen() {
          const m = F.pick([100, 200, 250, 500]);
          const dt = F.randInt(10, 40);
          const h = m * dt;
          return {
            type: 'fill',
            question: `將 $${m}$ 公克的純水（比熱 $1\\text{ cal/g}\\cdot^\\circ\\text{C}$）溫度升高 $${dt}^\\circ\\text{C}$，共需要吸收多少卡的熱量？`,
            answer: String(h), acceptedAnswers: [String(h)],
            explanation: `$H = m \\cdot s \\cdot \\Delta T = ${m} \\times 1 \\times ${dt} = ${h}$ 卡。`
          };
        }
      },
      {
        templateId: 'dsc_eq_temp_a', tier: 'A', angle: 'context',
        gen() {
          // 熱平衡：m1 克 T1 熱水 + m2 克 T2 冷水混合，求末溫
          const m1 = F.pick([100, 200]);
          const m2 = m1 * F.pick([1, 2, 3]);
          const tCold = 20;
          const tFinal = tCold + F.randInt(10, 25);
          // m1*(tHot - tFinal) = m2*(tFinal - tCold) => tHot = tFinal + (m2/m1)*(tFinal - tCold)
          const tHot = tFinal + (m2 / m1) * (tFinal - tCold);
          if (tHot > 95) {
            return {
              type: 'fill',
              question: `將 $100$ 公克、$80^\\circ\\text{C}$ 的熱水與 $300$ 公克、$20^\\circ\\text{C}$ 的冷水混合（假設無熱量散失），達熱平衡後的末溫為多少 $^\\circ\\text{C}$？（只需填數字）`,
              answer: '35', acceptedAnswers: ['35'],
              explanation: `$100(80 - T) = 300(T - 20) \\Rightarrow 80 - T = 3T - 60 \\Rightarrow T = 35^\\circ\\text{C}$。`
            };
          }
          return {
            type: 'fill',
            question: `將 $${m1}$ 公克、$${tHot}^\\circ\\text{C}$ 的熱水與 $${m2}$ 公克、$${tCold}^\\circ\\text{C}$ 的冷水混合（無熱量散失），達熱平衡後的末溫為多少 $^\\circ\\text{C}$？（只需填數字）`,
            answer: String(tFinal), acceptedAnswers: [String(tFinal)],
            explanation: `放熱等於吸熱：$${m1}(${tHot} - T) = ${m2}(T - ${tCold})$，解得 $T = ${tFinal}^\\circ\\text{C}$。`
          };
        }
      },
      {
        templateId: 'dsc_atom_ion_b', tier: 'B', angle: 'forward',
        gen() {
          const atoms = [
            { sym: '^{23}_{11}\\text{Na}', p: 11, n: 12, e: 11 },
            { sym: '^{16}_{8}\\text{O}', p: 8, n: 8, e: 8 },
            { sym: '^{27}_{13}\\text{Al}', p: 13, n: 14, e: 13 },
            { sym: '^{35}_{17}\\text{Cl}', p: 17, n: 18, e: 17 },
            { sym: '^{40}_{20}\\text{Ca}', p: 20, n: 20, e: 20 }
          ];
          const a = F.pick(atoms);
          return {
            type: 'fill',
            question: `已知某電中性原子的表示法為 $${a.sym}$，則此原子核內的**中子數**為多少個？`,
            answer: String(a.n), acceptedAnswers: [String(a.n)],
            explanation: `中子數 $=$ 質量數（左上）$-$ 質子數（左下）$= ${a.p + a.n} - ${a.p} = ${a.n}$ 個。`
          };
        }
      },
      {
        templateId: 'dsc_spec_heat_s', tier: 'S', angle: 'reverse',
        gen() {
          const m = F.pick([50, 100, 200]);
          const s = F.pick([0.1, 0.2, 0.5]);
          const dt = F.pick([20, 30, 40]);
          const h = Math.round(m * s * dt);
          return {
            type: 'fill',
            question: `以穩定熱源加熱 $${m}$ 公克的某金屬塊，吸收 $${h}$ 卡熱量後溫度上升 $${dt}^\\circ\\text{C}$（無熱量散失），則此金屬的**比熱**為多少 $\\text{cal/g}\\cdot^\\circ\\text{C}$？（請以小數或最簡分數作答）`,
            answer: String(s), acceptedAnswers: [String(s)],
            explanation: `由 $H = m \\cdot s \\cdot \\Delta T$ 得 $s = \\frac{${h}}{${m} \\times ${dt}} = ${s}$。`
          };
        }
      }
    ],

    '化學計量與氧化還原': [
      {
        templateId: 'dsc_mol_c', tier: 'C', angle: 'forward',
        gen() {
          const items = [
            { name: '水（$\\text{H}_2\\text{O}$，分子量 $18$）', mw: 18 },
            { name: '二氧化碳（$\\text{CO}_2$，分子量 $44$）', mw: 44 },
            { name: '碳酸鈣（$\\text{CaCO}_3$，分子量 $100$）', mw: 100 },
            { name: '氫氧化鈉（$\\text{NaOH}$，分子量 $40$）', mw: 40 }
          ];
          const item = F.pick(items);
          const mol = F.pick([0.5, 2, 3, 4]);
          const mass = item.mw * mol;
          return {
            type: 'fill',
            question: `已知${item.name}的質量為 $${mass}$ 公克，請問共有多少**莫耳**？`,
            answer: String(mol), acceptedAnswers: [String(mol)],
            explanation: `莫耳數 $= \\frac{\\text{質量}}{\\text{分子量}} = \\frac{${mass}}{${item.mw}} = ${mol}$ 莫耳。`
          };
        }
      },
      {
        templateId: 'dsc_mass_cons_b', tier: 'B', angle: 'forward',
        gen() {
          const a = F.randInt(12, 30);
          const b = F.randInt(15, 35);
          const c = F.randInt(10, a + b - 8);
          const d = a + b - c;
          return {
            type: 'fill',
            question: `密閉容器內，物質甲 $${a}$ 公克與物質乙 $${b}$ 公克完全反應，生成物質丙 $${c}$ 公克與物質丁，則生成物質丁的質量為多少公克？`,
            answer: String(d), acceptedAnswers: [String(d)],
            explanation: `依質量守恆定律：反應前總質量 $=$ 反應後總質量，$${a} + ${b} = ${c} + x \\Rightarrow x = ${d}$ 公克。`
          };
        }
      },
      {
        templateId: 'dsc_stoich_s', tier: 'S', angle: 'context',
        gen() {
          // 2H2 + O2 -> 2H2O：給定 H2 與 O2 莫耳數，求生成 H2O 莫耳數（限量試劑！）
          const o2 = F.randInt(2, 6);
          const h2 = 2 * o2 + F.randInt(1, 4); // O2 為限量試劑 => 生成 2*o2 莫耳水
          const waterMol = 2 * o2;
          return {
            type: 'fill',
            question: `依化學反應式 $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$，若將 $${h2}$ 莫耳氫氣與 $${o2}$ 莫耳氧氣混合點燃完全反應，最多可生成多少莫耳水（$\\text{H}_2\\text{O}$）？`,
            answer: String(waterMol), acceptedAnswers: [String(waterMol)],
            explanation: `係數比 $\\text{H}_2 : \\text{O}_2 : \\text{H}_2\\text{O} = 2 : 1 : 2$。$${o2}$ 莫耳 $\\text{O}_2$ 僅需 $${2 * o2}$ 莫耳 $\\text{H}_2$（$\\text{H}_2$ 過量），故以限量試劑 $\\text{O}_2$ 計算，生成 $${waterMol}$ 莫耳水。`
          };
        }
      }
    ],

    '酸鹼電解質與反應速率': [
      {
        templateId: 'dsc_ph_b', tier: 'B', angle: 'concept',
        gen() {
          const pH = F.pick([2, 3, 4, 9, 10, 11]);
          const nature = pH < 7 ? '酸性' : '鹼性';
          const litmus = pH < 7 ? '藍色石蕊試紙變紅色' : '紅色石蕊試紙變藍色';
          return {
            type: 'choice',
            question: `室溫下測得某水溶液的 $\\text{pH} = ${pH}$，關於此溶液的敘述何者**正確**？`,
            options: [
              `呈${nature}，可使${litmus}`,
              `呈${pH < 7 ? '鹼性' : '酸性'}，且 $[\\text{H}^+] = [\\text{OH}^-]$`,
              '呈中性，完全不含氫離子與氫氧根離子',
              '一定屬於非電解質水溶液，無法導電'
            ],
            answer: `呈${nature}，可使${litmus}`,
            explanation: `室溫下 $\\text{pH} < 7$ 為酸性（藍石蕊變紅），$\\text{pH} > 7$ 為鹼性（紅石蕊變藍）。`
          };
        }
      },
      {
        templateId: 'dsc_molar_a', tier: 'A', angle: 'forward',
        gen() {
          const M = F.pick([0.5, 1, 2, 3]);
          const volL = F.pick([0.5, 2, 4]);
          const mol = M * volL;
          return {
            type: 'fill',
            question: `取體積莫耳濃度為 $${M}\\text{ M}$ 的氫氧化鈉（$\\text{NaOH}$）水溶液 $${volL}$ 公升，其中含有溶質 $\\text{NaOH}$ 多少莫耳？`,
            answer: String(mol), acceptedAnswers: [String(mol)],
            explanation: `莫耳數 $n = M \\times V(\\text{公升}) = ${M} \\times ${volL} = ${mol}$ 莫耳。`
          };
        }
      },
      {
        templateId: 'dsc_rate_a', tier: 'A', angle: 'concept',
        gen() {
          const items = [
            { q: '將大理石塊磨成大理石粉末再加入稀鹽酸中，反應速率明顯加快，主要影響因素為何？', ans: '增大反應物接觸表面積', bad: ['提高反應物濃度', '改變溫度', '加入催化劑'], exp: '磨成粉末可大幅增加固體與酸液的接觸表面積，碰撞頻率上升。' },
            { q: '雙氧水（$\\text{H}_2\\text{O}_2$）加入二氧化錳（$\\text{MnO}_2$）後迅速冒出氧氣泡，其中二氧化錳扮演的角色為何？', ans: '催化劑（加速反應但自身質量與性質不變）', bad: ['主要反應物，會完全耗盡', '提高溶液溫度的熱源', '中和酸性的鹼性試劑'], exp: '$\\text{MnO}_2$ 為催化劑，可降低反應門檻加速分解但不消耗。' }
          ];
          const c = F.pick(items);
          return { type: 'choice', question: c.q, options: [c.ans, ...c.bad], answer: c.ans, explanation: c.exp };
        }
      }
    ],

    '有機物與力學壓力浮力': [
      {
        templateId: 'dsc_hooke_c', tier: 'C', angle: 'forward',
        gen() {
          const orig = F.randInt(10, 18);
          const per10g = F.pick([2, 3, 4]);
          const w = F.randInt(2, 5) * 10;
          const totalLen = orig + (w / 10) * per10g;
          return {
            type: 'fill',
            question: `一條原長 $${orig}$ 公分的彈簧（在彈性限度內），每懸掛 $10\\text{ gw}$ 砝碼會伸長 $${per10g}$ 公分。若懸掛 $${w}\\text{ gw}$ 的重物，此時彈簧**總長度**為多少公分？`,
            answer: String(totalLen), acceptedAnswers: [String(totalLen)],
            explanation: `伸長量 $= \\frac{${w}}{10} \\times ${per10g} = ${(w / 10) * per10g}$ 公分，總長 $= ${orig} + ${(w / 10) * per10g} = ${totalLen}$ 公分。`
          };
        }
      },
      {
        templateId: 'dsc_buoy_b', tier: 'B', angle: 'forward',
        gen() {
          const wAir = F.randInt(80, 160);
          const buoy = F.randInt(20, 50);
          const wWater = wAir - buoy;
          return {
            type: 'fill',
            question: `一金屬塊在空氣中秤重為 $${wAir}\\text{ gw}$，完全沒入水中後彈簧秤讀數降為 $${wWater}\\text{ gw}$，則此金屬塊在水中所受的**浮力**為多少 $\\text{gw}$？（只需填數字）`,
            answer: String(buoy), acceptedAnswers: [String(buoy)],
            explanation: `浮力 $=$ 空氣中重量 $-$ 液體中視重 $= ${wAir} - ${wWater} = ${buoy}\\text{ gw}$。`
          };
        }
      },
      {
        templateId: 'dsc_buoy_float_a', tier: 'A', angle: 'concept',
        gen() {
          const mass = F.randInt(40, 120);
          return {
            type: 'fill',
            question: `一個質量為 $${mass}$ 公克的實心木塊（密度 $0.6\\text{ g/cm}^3$）靜靜浮在純水面上，請問木塊所受到的**浮力**為多少 $\\text{gw}$？（只需填數字）`,
            answer: String(mass), acceptedAnswers: [String(mass)],
            explanation: `浮體達靜力平衡時，所受浮力恰好等於物體自身重量 $= ${mass}\\text{ gw}$。`
          };
        }
      },
      {
        templateId: 'dsc_pascal_s', tier: 'S', angle: 'context',
        gen() {
          const a1 = F.pick([5, 10, 20]);
          const mult = F.pick([5, 10, 20]);
          const a2 = a1 * mult;
          const f1 = F.randInt(4, 15);
          const f2 = f1 * mult;
          return {
            type: 'fill',
            question: `油壓千斤頂的小活塞截面積為 $${a1}\\text{ cm}^2$、大活塞截面積為 $${a2}\\text{ cm}^2$。若在小活塞上向下施力 $${f1}\\text{ kgw}$，則大活塞最高可頂起多少 $\\text{kgw}$ 的重物？（只需填數字）`,
            answer: String(f2), acceptedAnswers: [String(f2)],
            explanation: `依帕斯卡原理 $\\frac{F_1}{A_1} = \\frac{F_2}{A_2} \\Rightarrow F_2 = ${f1} \\times \\frac{${a2}}{${a1}} = ${f2}\\text{ kgw}$。`
          };
        }
      }
    ],

    '直線運動與牛頓定律': [
      {
        templateId: 'dsc_fma_c', tier: 'C', angle: 'forward',
        gen() {
          const m = F.randInt(2, 12);
          const a = F.randInt(2, 8);
          return {
            type: 'fill',
            question: `光滑水平面上有一質量 $${m}$ 公斤的靜止物體，受水平定力作用後產生 $${a}\\text{ m/s}^2$ 的加速度，則此水平定力大小為多少牛頓？`,
            answer: String(m * a), acceptedAnswers: [String(m * a)],
            explanation: `由牛頓第二運動定律 $F = ma = ${m} \\times ${a} = ${m * a}$ 牛頓。`
          };
        }
      },
      {
        templateId: 'dsc_vt_dist_b', tier: 'B', angle: 'forward',
        gen() {
          const v0 = F.pick([0, 4, 6, 10]);
          const a = F.randInt(2, 5);
          const t = F.pick([4, 6, 8]);
          const vt = v0 + a * t;
          const dist = ((v0 + vt) * t) / 2;
          return {
            type: 'fill',
            question: `一汽車以初速 $${v0}\\text{ m/s}$ 沿直線作等加速度運動，加速度為 $${a}\\text{ m/s}^2$，請問經過 $${t}$ 秒後共行駛了多少公尺？`,
            answer: String(dist), acceptedAnswers: [String(dist)],
            explanation: `末速 $v = ${v0} + ${a}(${t}) = ${vt}\\text{ m/s}$，位移（$v\\text{-}t$ 圖面積）$= \\frac{(${v0}+${vt})\\times ${t}}{2} = ${dist}$ 公尺。`
          };
        }
      },
      {
        templateId: 'dsc_net_f_a', tier: 'A', angle: 'context',
        gen() {
          const m = F.randInt(3, 8);
          const a = F.randInt(2, 5);
          const fric = F.randInt(4, 12);
          const pull = m * a + fric;
          return {
            type: 'fill',
            question: `質量 $${m}$ 公斤的木箱置於粗糙水平地面上，動摩擦力固定為 $${fric}$ 牛頓。若以水平拉力 $${pull}$ 牛頓拉動木箱，則木箱獲得的加速度為多少 $\\text{m/s}^2$？（只需填數字）`,
            answer: String(a), acceptedAnswers: [String(a)],
            explanation: `合力 $F_{\\text{合}} = ${pull} - ${fric} = ${m * a}$ 牛頓，由 $F_{\\text{合}} = ma$ 得 $a = \\frac{${m * a}}{${m}} = ${a}\\text{ m/s}^2$。`
          };
        }
      },
      {
        templateId: 'dsc_freefall_s', tier: 'S', angle: 'context',
        gen() {
          const t = F.pick([2, 3, 4, 5]);
          const h = 5 * t * t; // g = 10 m/s^2 => h = 1/2 * 10 * t^2
          return {
            type: 'fill',
            question: `不計空氣阻力（重力加速度 $g = 10\\text{ m/s}^2$），將一石塊自高樓樓頂自由落下，恰好經過 $${t}$ 秒後著地，則此高樓高度為多少公尺？`,
            answer: String(h), acceptedAnswers: [String(h)],
            explanation: `自由落體位移 $h = \\frac{1}{2}gt^2 = \\frac{1}{2}(10)(${t}^2) = ${h}$ 公尺。`
          };
        }
      }
    ],

    '功與能及簡單機械': [
      {
        templateId: 'dsc_work_c', tier: 'C', angle: 'forward',
        gen() {
          const f = F.randInt(5, 20);
          const s = F.randInt(3, 12);
          return {
            type: 'fill',
            question: `以 $${f}$ 牛頓的水平力推動推車沿施力方向前進 $${s}$ 公尺，則此推力對推車共作了多少焦耳的功？`,
            answer: String(f * s), acceptedAnswers: [String(f * s)],
            explanation: `功 $W = F \\times S = ${f} \\times ${s} = ${f * s}$ 焦耳。`
          };
        }
      },
      {
        templateId: 'dsc_ke_b', tier: 'B', angle: 'forward',
        gen() {
          const m = F.randInt(2, 10);
          const v = F.pick([4, 6, 8, 10]);
          const ke = (m * v * v) / 2;
          return {
            type: 'fill',
            question: `一質量為 $${m}$ 公斤的物體以 $${v}\\text{ m/s}$ 的速率移動，則此物體所具有的**動能**為多少焦耳？`,
            answer: String(ke), acceptedAnswers: [String(ke)],
            explanation: `動能 $E_k = \\frac{1}{2}mv^2 = \\frac{1}{2}(${m})(${v}^2) = ${ke}$ 焦耳。`
          };
        }
      },
      {
        templateId: 'dsc_lever_a', tier: 'A', angle: 'context',
        gen() {
          const d1 = F.randInt(2, 5);
          const mult = F.randInt(2, 4);
          const d2 = d1 * mult;
          const f2 = F.randInt(5, 14);
          const w1 = f2 * mult;
          return {
            type: 'fill',
            question: `一根不計重量的水平槓桿，支點左側 $${d1}$ 公分處懸掛一個重 $${w1}\\text{ gw}$ 的物體；若在支點右側 $${d2}$ 公分處向下施力使槓桿達水平靜止平衡，至少需施力多少 $\\text{gw}$？（只需填數字）`,
            answer: String(f2), acceptedAnswers: [String(f2)],
            explanation: `順時針力矩等於逆時針力矩：$${w1} \\times ${d1} = F \\times ${d2} \\Rightarrow F = ${f2}\\text{ gw}$。`
          };
        }
      },
      {
        templateId: 'dsc_energy_cons_s', tier: 'S', angle: 'context',
        gen() {
          // 力學能守恆：光滑斜面高 h 滑下，著地速率 v = sqrt(2gh) (g=10)
          const presets = [
            { h: 5, v: 10 },
            { h: 20, v: 20 },
            { h: 45, v: 30 },
            { h: 1.8, v: 6 },
            { h: 3.2, v: 8 }
          ];
          const p = F.pick(presets);
          return {
            type: 'fill',
            question: `一光滑無摩擦軌道高 $${p.h}$ 公尺（$g = 10\\text{ m/s}^2$），將一小滑車自頂端由靜止釋放滑至底部，依力學能守恆計算滑車到達底部時的速率為多少 $\\text{m/s}$？（只需填數字）`,
            answer: String(p.v), acceptedAnswers: [String(p.v)],
            explanation: `重力位能全數轉為動能：$mgh = \\frac{1}{2}mv^2 \\Rightarrow v = \\sqrt{2 \\times 10 \\times ${p.h}} = ${p.v}\\text{ m/s}$。`
          };
        }
      }
    ],

    '靜電電路與歐姆定律': [
      {
        templateId: 'dsc_ohm_c', tier: 'C', angle: 'forward',
        gen() {
          const i = F.randInt(2, 6);
          const r = F.randInt(3, 12);
          return {
            type: 'fill',
            question: `一個電阻為 $${r}$ 歐姆的電器，接通電源後流經的電流為 $${i}$ 安培，則此電器兩端的電壓為多少伏特？`,
            answer: String(i * r), acceptedAnswers: [String(i * r)],
            explanation: `由歐姆定律 $V = I \\times R = ${i} \\times ${r} = ${i * r}$ 伏特。`
          };
        }
      },
      {
        templateId: 'dsc_para_r_a', tier: 'A', angle: 'forward',
        gen() {
          const presets = [
            { r1: 6, r2: 3, req: 2 },
            { r1: 12, r2: 4, req: 3 },
            { r1: 12, r2: 6, req: 4 },
            { r1: 15, r2: 10, req: 6 },
            { r1: 20, r2: 5, req: 4 }
          ];
          const p = F.pick(presets);
          return {
            type: 'fill',
            question: `將一個 $${p.r1}$ 歐姆與一個 $${p.r2}$ 歐姆的電阻器**並聯**，則此並聯電路的總等效電阻為多少歐姆？`,
            answer: String(p.req), acceptedAnswers: [String(p.req)],
            explanation: `並聯電阻公式 $\\frac{1}{R} = \\frac{1}{${p.r1}} + \\frac{1}{${p.r2}} \\Rightarrow R = \\frac{${p.r1} \\times ${p.r2}}{${p.r1} + ${p.r2}} = ${p.req}$ 歐姆。`
          };
        }
      },
      {
        templateId: 'dsc_series_div_s', tier: 'S', angle: 'context',
        gen() {
          const r1 = F.pick([2, 3, 4, 5]);
          const r2 = F.pick([4, 6, 8, 10]);
          const i = F.randInt(2, 5);
          const vTotal = i * (r1 + r2);
          const v1 = i * r1;
          return {
            type: 'fill',
            question: `將電阻 $R_1 = ${r1}\\,\\Omega$ 與 $R_2 = ${r2}\\,\\Omega$ **串聯**後接於 $${vTotal}$ 伏特電池兩端，則並聯在 $R_1$ 兩端的伏特計讀數為多少伏特？`,
            answer: String(v1), acceptedAnswers: [String(v1)],
            explanation: `串聯總電阻 $= ${r1 + r2}\\,\\Omega$，電流 $I = \\frac{${vTotal}}{${r1 + r2}} = ${i}\\text{ A}$，故 $R_1$ 兩端電壓 $V_1 = I R_1 = ${i} \\times ${r1} = ${v1}$ 伏特。`
          };
        }
      }
    ],

    '電功率與電池電解': [
      {
        templateId: 'dsc_power_kwh_b', tier: 'B', angle: 'context',
        gen() {
          const watt = F.pick([500, 1000, 1500, 2000]);
          const hrs = F.randInt(2, 6);
          const kwh = (watt / 1000) * hrs;
          return {
            type: 'fill',
            question: `一台消耗功率為 $${watt}$ 瓦特的電暖器連續使用 $${hrs}$ 小時，請問共消耗了多少「**度**」電（$1$ 度 $= 1$ 千瓦・小時）？`,
            answer: String(kwh), acceptedAnswers: [String(kwh)],
            explanation: `$${watt}\\text{ W} = ${watt / 1000}\\text{ kW}$，耗電度數 $= ${watt / 1000} \\times ${hrs} = ${kwh}$ 度。`
          };
        }
      },
      {
        templateId: 'dsc_series_v_s', tier: 'S', angle: 'context',
        gen() {
          const r1 = F.pick([2, 3, 4]);
          const r2 = F.pick([4, 6, 8]);
          const i = F.randInt(2, 4);
          const vTotal = i * (r1 + r2);
          const p1 = i * i * r1;
          return {
            type: 'fill',
            question: `將電阻 $R_1 = ${r1}\\,\\Omega$ 與 $R_2 = ${r2}\\,\\Omega$ **串聯**後接於 $${vTotal}$ 伏特電源上，則電阻 $R_1$ 所消耗的**電功率**為多少瓦特？`,
            answer: String(p1), acceptedAnswers: [String(p1)],
            explanation: `串聯總電阻 $= ${r1 + r2}\\,\\Omega$，電流 $I = \\frac{${vTotal}}{${r1 + r2}} = ${i}\\text{ A}$，故 $R_1$ 功率 $P_1 = I^2 R_1 = ${i}^2 \\times ${r1} = ${p1}$ 瓦特。`
          };
        }
      },
      {
        templateId: 'dsc_elec_water_a', tier: 'A', angle: 'forward',
        gen() {
          const o2Vol = F.randInt(5, 18);
          const h2Vol = o2Vol * 2;
          return {
            type: 'fill',
            question: `進行電解水實驗（加入少量氫氧化鈉助導電），一段時間後在**正極**收集到 $${o2Vol}\\text{ mL}$ 氣體，請問同一時間在**負極**應可收集到多少 $\\text{mL}$ 的氫氣？（只需填數字）`,
            answer: String(h2Vol), acceptedAnswers: [String(h2Vol)],
            explanation: `電解水正極產生氧氣、負極產生氫氣，體積比 $\\text{H}_2 : \\text{O}_2 = 2 : 1$，故負極得 $${h2Vol}\\text{ mL}$ 氫氣。`
          };
        }
      }
    ],

    '電流磁效應與電磁感應': [
      {
        templateId: 'dsc_em_rule_b', tier: 'B', angle: 'concept',
        gen() {
          const items = [
            { q: '一條南北方向水平放置的長直導線，若導線內有「**由南向北**」的電流通過，則放在導線「**正下方**」的磁針 N 極會偏向哪一個方向？', ans: '西方', bad: ['東方', '南方', '完全不偏轉'], exp: '依安培右手定則，大拇指指向北（電流方向），四指在導線下方指向「西方」，故 N 極偏西。' },
            { q: '一條南北方向水平放置的長直導線，若導線內有「**由北向南**」的電流通過，則放在導線「**正上方**」的磁針 N 極會偏向哪一個方向？', ans: '西方', bad: ['東方', '北方', '完全不偏轉'], exp: '依安培右手定則，大拇指指向南，四指在導線上方指向「西方」，故 N 極偏西。' },
            { q: '關於「發電機」與「馬達（電動機）」的能量轉換原理，下列配對何者**正確**？', ans: '發電機是力學能轉電能（電磁感應）；馬達是電能轉力學能（載流導線受磁力）', bad: ['兩者皆是利用電磁感應將電能轉為力學能', '發電機是電能轉力學能；馬達是力學能轉電能', '兩者都不需要磁鐵即可運作'], exp: '發電機依賴法拉第電磁感應生電；馬達通電在磁場中受力轉動。' },
            { q: '將一根條形磁鐵的 N 極快速「插入」螺線管線圈內部時，檢流計指針會偏轉；若磁鐵停在線圈內部保持**靜止不動**，則檢流計指針會如何？', ans: '回到零刻度不偏轉（必須有磁場變化才能產生感應電流）', bad: ['持續維持最大偏轉角度', '立刻反向狂轉', '螺線管瞬間失去電阻'], exp: '法拉第電磁感應需要線圈內的「磁力線數目發生變化」，靜止時無磁通變化故感應電流為零。' }
          ];
          const item = F.pick(items);
          return { type: 'choice', question: item.q, options: [item.ans, ...item.bad], answer: item.ans, explanation: item.exp };
        }
      }
    ],

    // 補齊生物與地科的多樣化動態考點，確保所有年級私中卷皆穩出 30 題不重複
    '細胞與顯微鏡實驗': [
      {
        templateId: 'dsc_mag_b', tier: 'B', angle: 'forward',
        gen() {
          const eye = F.pick([10, 15]);
          const obj = F.pick([4, 10, 40, 60]);
          return {
            type: 'fill',
            question: `使用複式顯微鏡觀察標本時，若選用 $${eye}\\times$ 目鏡與 $${obj}\\times$ 物鏡，則總放大倍率為多少倍？（只需填數字）`,
            answer: String(eye * obj), acceptedAnswers: [String(eye * obj)],
            explanation: `總放大倍率 $=$ 目鏡倍率 $\\times$ 物鏡倍率 $= ${eye} \\times ${obj} = ${eye * obj}$ 倍。`
          };
        }
      },
      {
        templateId: 'dsc_organelle_a', tier: 'A', angle: 'concept',
        gen() {
          const items = [
            { name: '粒線體', fn: '進行呼吸作用，產生細胞所需能量（細胞發電廠）' },
            { name: '葉綠體', fn: '植物進行光合作用製造養分的場所' },
            { name: '細胞核', fn: '含有遺傳物質 DNA，控制細胞生理活動的生命中樞' },
            { name: '細胞膜', fn: '控制物質進出細胞的門戶' },
            { name: '液胞', fn: '儲存水分、養分與廢物，植物細胞的此構造通常較大' }
          ];
          const target = F.pick(items);
          const others = items.filter(i => i.name !== target.name).sort(() => Math.random() - 0.5).slice(0, 3);
          return {
            type: 'choice',
            question: `細胞內的「**${target.name}**」主要負責哪一項生理功能？`,
            options: [target.fn, ...others.map(o => o.fn)],
            answer: target.fn,
            explanation: `${target.name}的功能為：${target.fn}。`
          };
        }
      },
      {
        templateId: 'dsc_micro_count_s', tier: 'S', angle: 'forward',
        gen() {
          const presets = [
            { m1: 100, m2: 400, n1: 16, n2: 4 },
            { m1: 100, m2: 400, n1: 20, n2: 5 },
            { m1: 100, m2: 400, n1: 24, n2: 6 },
            { m1: 100, m2: 200, n1: 18, n2: 9 },
            { m1: 50, m2: 200, n1: 12, n2: 3 },
            { m1: 100, m2: 500, n1: 25, n2: 5 }
          ];
          const p = F.pick(presets);
          return {
            type: 'fill',
            question: `使用複式顯微鏡觀察洋蔥表皮細胞，在總放大倍率 $${p.m1}$ 倍時，視野直徑一直線上共可排滿並觀察到 $${p.n1}$ 個細胞；若改換為總放大倍率 $${p.m2}$ 倍觀察（未移動玻片），則同一條直徑線上最多可見幾個完整細胞？（只需填數字）`,
            answer: String(p.n2), acceptedAnswers: [String(p.n2)],
            explanation: `倍率由 $${p.m1}$ 倍增為 $${p.m2}$ 倍（放大 $${p.m2 / p.m1}$ 倍），視野直徑縮小為原本的 $\\frac{1}{${p.m2 / p.m1}}$，故一直線上可見細胞數 $= ${p.n1} \\div ${p.m2 / p.m1} = ${p.n2}$ 個。`
          };
        }
      },
      {
        templateId: 'dsc_osmosis_s', tier: 'S', angle: 'context',
        gen() {
          const cases = [
            { cell: '人類紅血球', sol: '蒸餾水（純水）', res: '水分大量滲透進入細胞，因無細胞壁保護最終膨脹破裂', bad: ['水分大量流出導致萎縮皺縮', '因有細胞壁保護只膨脹絕不破裂', '內外濃度相等毫無變化'], exp: '紅血球置於低張溶液（純水）會吸水膨脹破裂；植物細胞則因有細胞壁僅膨脹不會破裂。' },
            { cell: '人類紅血球', sol: '濃食鹽水（高張溶液）', res: '細胞內水分滲透流出，導致細胞脫水萎縮皺縮', bad: ['水分不斷湧入使細胞破裂', '細胞分裂成兩個正常紅血球', '食鹽分子主動將細胞撐破'], exp: '外界滲透壓高於細胞內時，水分由高水勢（細胞內）向低水勢（濃鹽水）滲出致萎縮。' },
            { cell: '植物保衛細胞', sol: '水分充足進入膨脹時', res: '細胞吸水膨脹彎曲，使兩細胞間的「氣孔張開」利於氣體交換與蒸散', bad: ['細胞膨脹壓緊使氣孔完全閉合', '細胞因吸水過多立即破裂死亡', '葉綠體全數移出細胞外'], exp: '保衛細胞內壁較厚、外壁較薄，吸水膨脹時向外彎曲使氣孔打開；缺水萎縮時則關閉以防過度散失水分。' },
            { cell: '複式顯微鏡視野中', sol: '觀察到草履蟲正往「右上方」游出視野外', res: '應將載玻片往「右上方」移動，才能將草履蟲移回視野中央', bad: ['應往左下方移動載玻片', '應往左上方移動載玻片', '直接將反光鏡轉向左下方'], exp: '複式顯微鏡成「上下顛倒、左右相反」實像，物體偏哪個方向，玻片就往同方向移（偏右上就移右上）。' }
          ];
          const c = F.pick(cases);
          return {
            type: 'choice',
            question: `【顯微鏡與滲透壓軸實驗】在「${c.cell}」處於「${c.sol}」的實驗條件下，下列觀察結果或操作推論何者**完全正確**？`,
            options: [c.res, ...c.bad],
            answer: c.res,
            explanation: c.exp
          };
        }
      }
    ],
    '酵素與光合作用': [
      {
        templateId: 'dsc_test_reag_b', tier: 'B', angle: 'concept',
        gen() {
          const cases = [
            { reagent: '碘液', target: '澱粉', color: '藍黑色', orig: '黃褐色' },
            { reagent: '本氏液（隔水加熱）', target: '葡萄糖等還原糖', color: '綠、黃、橙或磚紅色', orig: '淡藍色' },
            { reagent: '澄清石灰水', target: '二氧化碳', color: '白色混濁', orig: '無色澄清' },
            { reagent: '氯化亞鈷試紙', target: '水分', color: '粉紅色', orig: '藍色' }
          ];
          const c = F.pick(cases);
          const others = cases.filter(x => x.target !== c.target).map(x => x.target);
          return {
            type: 'choice',
            question: `生物實驗中，利用「**${c.reagent}**」由${c.orig}變為${c.color}的現象，主要用來檢驗下列哪一種物質？`,
            options: [c.target, ...others],
            answer: c.target,
            explanation: `${c.reagent}專用於檢測「${c.target}」，反應呈${c.color}。`
          };
        }
      },
      {
        templateId: 'dsc_plant_trans_a', tier: 'A', angle: 'concept',
        gen() {
          const items = [
            { q: '木本植物莖的維管束中，負責「由下往上運輸水分與礦物質」且位於內側的構造為何？', ans: '木質部', bad: ['韌皮部', '形成層', '表皮層'], exp: '木質部在內側單向運輸水分；韌皮部在外側雙向運輸養分。' },
            { q: '植物體內水分能夠由根部一路上升至數十公尺高的樹冠，最主要的動力來源為何？', ans: '葉片氣孔的蒸散作用拉力', bad: ['根部主動幫浦推力', '韌皮部養分向下的重力', '地心引力'], exp: '水分由葉片氣孔蒸散產生向上的蒸散拉力，是植物輸水的主要動力。' }
          ];
          const item = F.pick(items);
          return { type: 'choice', question: item.q, options: [item.ans, ...item.bad], answer: item.ans, explanation: item.exp };
        }
      },
      {
        templateId: 'dsc_enzyme_exp_s', tier: 'S', angle: 'context',
        gen() {
          const cases = [
            { cond: '將唾液先煮沸至 $100^\\circ\\text{C}$ 再冷卻回 $37^\\circ\\text{C}$，隨後加入澱粉液中', res: '澱粉無法被分解，滴入碘液呈藍黑色、加本氏液隔水加熱仍維持淡藍色', bad: ['冷卻回 $37^\\circ\\text{C}$ 後酵素完全恢復活性分解澱粉', '本氏液會立刻變成磚紅色', '碘液會維持黃褐色代表澱粉消失'], exp: '酵素主成分為蛋白質，高溫煮沸會使其結構永久破壞變性失活，即使降溫也無法恢復！' },
            { cond: '將唾液置於 $0^\\circ\\text{C}$ 冰水中冷藏，再回溫至 $37^\\circ\\text{C}$ 加入澱粉液中', res: '回溫後酵素恢復催化活性將澱粉分解為麥芽糖，本氏液隔水加熱變色', bad: ['低溫會永久破壞蛋白質結構使其永遠失活', '澱粉直接變為脂肪', '本氏液完全不會變色'], exp: '低溫僅「暫時降低」酵素活性，並未破壞蛋白質立體結構，回溫至最適溫度即可恢復。' },
            { cond: '將胃蛋白酶（最適 $\\text{pH} \\approx 2$）放入模擬小腸液的弱鹼性環境（$\\text{pH} \\approx 8$）中', res: '因酸鹼度遠離最適範圍，胃蛋白酶活性大幅下降甚至喪失分解蛋白質能力', bad: ['胃蛋白酶轉而改去分解澱粉與纖維素', '反應速率會比在胃中快十倍', '小腸液會自動轉為強酸'], exp: '每種酵素皆有專一性與特定最適酸鹼值（胃蛋白酶適強酸、唾液適中性、小腸酵素適弱鹼）。' },
            { cond: '光合作用實驗將葉片先以「鋁箔紙部分遮光」後照光，再經酒精隔水加熱脫色並滴碘液', res: '未遮光處呈藍黑色（有製造澱粉），遮光處維持黃褐色（無法行光合作用）', bad: ['遮光處呈藍黑色、未遮光處呈黃褐色', '直接將酒精放在酒精燈火焰上乾燒最安全', '滴本氏液可取代碘液直接測澱粉'], exp: '酒精脫色（溶解葉綠素）必採「隔水加熱」以防起火，照光處方能產生澱粉使碘液變藍黑。' }
          ];
          const c = F.pick(cases);
          return {
            type: 'choice',
            question: `【酵素與光合作用壓軸實驗】在「${c.cond}」的實驗處理後，下列結果推論何者**完全正確**？`,
            options: [c.res, ...c.bad],
            answer: c.res,
            explanation: c.exp
          };
        }
      }
    ],
    '消化與循環運輸系統': [
      {
        templateId: 'dsc_blood_cell_b', tier: 'B', angle: 'concept',
        gen() {
          const cells = [
            { c: '紅血球', desc: '呈雙凹圓盤狀、成熟無細胞核，含血紅素負責攜帶氧氣' },
            { c: '白血球', desc: '體積最大且具細胞核，可變形穿出微血管吞噬病原體' },
            { c: '血小板', desc: '體積最小無細胞核，受傷時協助血液凝固止血' },
            { c: '血漿', desc: '血液中的液體部分，主要為水，負責運送養分、二氧化碳與廢物' }
          ];
          const t = F.pick(cells);
          const others = cells.filter(x => x.c !== t.c).map(x => x.c);
          return {
            type: 'choice',
            question: `人體血液組成中，「${t.desc}」指的是哪一個構造或成分？`,
            options: [t.c, ...others],
            answer: t.c,
            explanation: `${t.c}：${t.desc}。`
          };
        }
      },
      {
        templateId: 'dsc_circ_dig_s', tier: 'S', angle: 'context',
        gen() {
          const cases = [
            { q: '比較人體心臟與大血管內血液的「氧氣濃度」高低，下列哪一條血管內流動的是**含氧量最高**的充氧血？', ans: '肺靜脈（剛於肺泡微血管完成氣體交換，將充氧血送回左心房）', bad: ['肺動脈（由右心室送往肺部之缺氧血）', '上、下大靜脈（回收全身組織之缺氧血）', '右心室（尚未進入肺部交換氣體）'], exp: '口訣：出心為動脈、回心為靜脈；肺循環剛好相反，肺動脈缺氧、肺靜脈充氧！' },
            { q: '人體吃下含有澱粉、蛋白質與脂質的餐點後，關於消化道各部位的分解順序，下列何者**正確**？', ans: '口腔先分解部分澱粉、胃開始分解蛋白質、小腸有膽汁與胰腸液可徹底分解三類養分並由絨毛吸收', bad: ['胃液可完全分解脂質與澱粉', '大腸具有大量絨毛是吸收葡萄糖的主要場所', '食道分泌強酸酵素分解蛋白質'], exp: '小腸具皺襞與絨毛，是人體消化與吸收養分最主要的場所。' },
            { q: '將多年生木本植物的樹皮進行「環狀剝皮」（剝除韌皮部），一段時間後觀察到的現象為何？', ans: '剝皮處上方因養分堆積膨大，根部最後因得不到葉片輸送的養分而死亡導致整株枯死', bad: ['剝皮處立刻無法輸送水分使葉片當日枯萎', '木質部會改為向下輸送葡萄糖', '剝皮處下方會異常膨大長出果實'], exp: '樹皮內側含韌皮部負責輸送養分，環狀剝皮阻斷養分向下送至根部。' }
          ];
          const c = F.pick(cases);
          return { type: 'choice', question: `【消化循環壓軸推論】${c.q}`, options: [c.ans, ...c.bad], answer: c.ans, explanation: c.exp };
        }
      }
    ],
    '神經內分泌與恆定性': [
      {
        templateId: 'dsc_hormone_a', tier: 'A', angle: 'concept',
        gen() {
          const items = [
            { h: '胰島素', fn: '飯後分泌以促使細胞吸收利用葡萄糖，降低血糖濃度' },
            { h: '升糖素', fn: '飢餓時促進肝糖分解成葡萄糖，提高血糖濃度' },
            { h: '腎上腺素', fn: '緊急緊張時使心跳加快、血壓上升、血糖升高以應付危機' },
            { h: '甲狀腺素', fn: '促進細胞代謝作用，過多時會造成體重減輕、心悸亢奮' },
            { h: '生長激素', fn: '由腦垂腺分泌，調控骨骼與個體生長發育' }
          ];
          const target = F.pick(items);
          const others = items.filter(i => i.h !== target.h).sort(() => Math.random() - 0.5).slice(0, 3);
          return {
            type: 'choice',
            question: `人體內分泌系統中，「**${target.h}**」的主要調節功能為何？`,
            options: [target.fn, ...others.map(o => o.fn)],
            answer: target.fn,
            explanation: `${target.h}的功能：${target.fn}。`
          };
        }
      },
      {
        templateId: 'dsc_circ_homeo_s', tier: 'S', angle: 'context',
        gen() {
          const cases = [
            { q: '比較人體肝門靜脈、腎動脈與腎靜脈內「尿素濃度」的高低，哪一條血管內的**尿素濃度最低**？', ans: '腎靜脈（血液剛流經腎臟將尿素過濾形成尿液排出後離開）', bad: ['腎動脈（尚未經腎臟過濾）', '肝靜脈（肝臟剛把有毒氨轉化為尿素進入血液）', '主動脈'], exp: '肝臟製造尿素，腎臟過濾排除尿素，故離開腎臟的「腎靜脈」尿素最少！' },
            { q: '飯後剛吃飽 30 分鐘血糖上升，與激烈跑步又沒吃早餐導致血糖偏低時，人體分別主要仰賴哪兩種激素維持血糖恆定？', ans: '飯後分泌「胰島素」促葡萄糖轉存肝糖；飢餓運動時分泌「升糖素與腎上腺素」促肝糖分解為葡萄糖', bad: ['飯後分泌升糖素；飢餓時分泌胰島素', '兩者皆只由甲狀腺素單獨控制', '血糖高低完全不由任何內分泌腺調節'], exp: '胰島素降血糖、升糖素與腎上腺素升血糖，構成精密拮抗回饋恆定機制。' },
            { q: '手指不小心碰到滾燙熱水壺立刻「縮手」，接著大腦才感覺到「好燙好痛」。關於此「縮手反射」神經傳導路徑，下列敘述何者**正確**？', ans: '受器 → 感覺神經元 → 脊髓（反射中樞）→ 運動神經元 → 手臂動器（不經大腦即先縮手保護）', bad: ['受器 → 運動神經元 → 大腦 → 感覺神經元 → 動器', '必須先由大腦感覺疼痛再下令縮手', '由腦幹單獨控制手臂縮回'], exp: '頸部以下反射中樞為「脊髓」，反射速度快且早於大腦產生痛覺，達即時保護效果。' },
            { q: '當人體處於炎熱夏日進行劇烈運動時，體溫調節中樞會啟動哪一組散熱生理反應以維持體溫恆定？', ans: '皮膚微血管擴張血流量增加、汗腺分泌大量汗液蒸發帶走熱量、食慾減退', bad: ['皮膚微血管收縮、肌肉顫抖產熱', '汗腺停止分泌並加速合成脂肪', '由小腦直接命令體溫上升至 42 度'], exp: '散熱機制包含微血管擴張與流汗蒸發；禦寒機制則為血管收縮、減少流汗與顫抖產熱。' }
          ];
          const c = F.pick(cases);
          return {
            type: 'choice',
            question: `【神經內分泌與恆定壓軸推論】${c.q}`,
            options: [c.ans, ...c.bad],
            answer: c.ans,
            explanation: c.exp
          };
        }
      }
    ],
    '生殖與孟德爾遺傳': [
      {
        templateId: 'dsc_mendel_prob_a', tier: 'A', angle: 'forward',
        gen() {
          const cases = [
            { p1: 'Aa', p2: 'Aa', ask: '顯性性狀', ans: '3/4', exp: '棋盤格為 $AA, Aa, Aa, aa$，顯性（$AA, Aa$）佔 $\\frac{3}{4}$。' },
            { p1: 'Aa', p2: 'Aa', ask: '隱性性狀（$aa$）', ans: '1/4', exp: '棋盤格為 $AA, Aa, Aa, aa$，隱性 $aa$ 佔 $\\frac{1}{4}$。' },
            { p1: 'Aa', p2: 'aa', ask: '隱性性狀（$aa$）', ans: '1/2', exp: '棋盤格為 $Aa, Aa, aa, aa$，隱性佔 $\\frac{1}{2}$。' },
            { p1: 'AA', p2: 'aa', ask: '顯性性狀', ans: '1', exp: '子代基因型全為 $Aa$，皆表現顯性（機率 $1$）。' }
          ];
          const c = F.pick(cases);
          return {
            type: 'fill',
            question: `碗豆高莖（$A$）對矮莖（$a$）為顯性。若將基因型為 $${c.p1}$ 與 $${c.p2}$ 的兩親代雜交，子代表現出「${c.ask}」的機率為何？（請以最簡分數或整數表示）`,
            answer: c.ans, acceptedAnswers: [c.ans],
            explanation: c.exp
          };
        }
      },
      {
        templateId: 'dsc_blood_abo_a', tier: 'A', angle: 'forward',
        gen() {
          const cases = [
            { p1: 'A 型（$I^A i$）', p2: 'B 型（$I^B i$）', ask: 'O 型（$ii$）', ans: '1/4', exp: '棋盤格為 $I^A I^B, I^A i, I^B i, ii$，四種血型各占 $\\frac{1}{4}$。' },
            { p1: 'A 型（$I^A i$）', p2: 'B 型（$I^B i$）', ask: 'AB 型（$I^A I^B$）', ans: '1/4', exp: '棋盤格為 $I^A I^B, I^A i, I^B i, ii$，AB 型占 $\\frac{1}{4}$。' },
            { p1: 'AB 型（$I^A I^B$）', p2: 'O 型（$ii$）', ask: 'A 型（$I^A i$）', ans: '1/2', exp: '子代只可能出現 $I^A i$（A 型）與 $I^B i$（B 型）各占 $\\frac{1}{2}$，絕不會出現 O 型或 AB 型。' },
            { p1: 'A 型（$I^A i$）', p2: 'O 型（$ii$）', ask: 'O 型（$ii$）', ans: '1/2', exp: '子代為 $I^A i$ 與 $ii$ 各半，生出 O 型機率為 $\\frac{1}{2}$。' }
          ];
          const c = F.pick(cases);
          return {
            type: 'fill',
            question: `人類 ABO 血型遺傳中，若父親血型為 ${c.p1}、母親血型為 ${c.p2}，則這對夫妻生下「${c.ask}」孩子的機率為何？（請以最簡分數表示）`,
            answer: c.ans, acceptedAnswers: [c.ans],
            explanation: c.exp
          };
        }
      },
      {
        templateId: 'dsc_repro_b', tier: 'B', angle: 'concept',
        gen() {
          const items = [
            { q: '落地生根的葉緣長出新植株、馬鈴薯以塊莖繁殖，皆屬於哪一種生殖方式？', ans: '無性生殖（營養器官繁殖），子代基因與親代完全相同', bad: ['有性生殖，能產生豐富遺傳變異', '出芽生殖，須經減數分裂', '體外受精，需要水分協助'], exp: '營養器官繁殖屬於無性生殖，僅行細胞分裂，子代保留親代優良性狀。' },
            { q: '人類的性別由性染色體決定，若一對夫妻已連生兩名女兒，請問第三胎生下兒子的機率為何？', ans: '$\\frac{1}{2}$', bad: ['$\\frac{1}{8}$', '$\\frac{3}{4}$', '$\\frac{1}{4}$'], exp: '每一胎受精皆為獨立事件，父親精子含 X 或 Y 染色體各半，故每胎生男生女機率恆為 $\\frac{1}{2}$。' },
            { q: '開花植物完成受精作用後，花朵中的「子房」與「胚珠」分別會發育成哪一個構造？', ans: '子房發育成果實；胚珠發育成種子', bad: ['子房發育成種子；胚珠發育成果實', '花瓣發育成果實；花萼發育成種子', '雄蕊發育成果實；花柱發育成種子'], exp: '受精後子房膨大成果實、胚珠發育成種子、受精卵發育成胚。' },
            { q: '酵母菌與水螅在環境適宜時常在母體旁長出芽體脫落成新個體，此種無性生殖稱為？', ans: '出芽生殖', bad: ['斷裂生殖', '孢子繁殖', '分裂生殖'], exp: '酵母菌與水螅為典型的「出芽生殖」；渦蟲為斷裂生殖；草履蟲為分裂生殖。' }
          ];
          const item = F.pick(items);
          return { type: 'choice', question: item.q, options: [item.ans, ...item.bad], answer: item.ans, explanation: item.exp };
        }
      },
      {
        templateId: 'dsc_mendel_rev_s', tier: 'S', angle: 'reverse',
        gen() {
          const cases = [
            { ratio: '高莖與矮莖的個體數比例接近 $3 : 1$', ans: '$Aa \\times Aa$', bad: ['$AA \\times Aa$', '$Aa \\times aa$', '$AA \\times aa$'], exp: '只有兩個異型合子 $Aa \\times Aa$ 雜交，子代表現型比例才會接近 $3 : 1$。' },
            { ratio: '高莖與矮莖的個體數比例接近 $1 : 1$', ans: '$Aa \\times aa$', bad: ['$Aa \\times Aa$', '$AA \\times aa$', '$AA \\times Aa$'], exp: '測交 $Aa \\times aa$ 產生 $Aa$ 與 $aa$ 各半，表現型比例為 $1 : 1$。' },
            { ratio: '子代全數表現高莖，但其中一半帶有隱性基因 $a$', ans: '$AA \\times Aa$', bad: ['$AA \\times AA$', '$Aa \\times Aa$', '$Aa \\times aa$'], exp: '$AA \\times Aa$ 產生 $AA$ 與 $Aa$ 各半，表現型皆高莖且一半為異型合子。' }
          ];
          const c = F.pick(cases);
          return {
            type: 'choice',
            question: `已知豌豆高莖（$A$）對矮莖（$a$）為顯性。某次雜交實驗所得大量子代中，${c.ratio}，則親代的基因型組合最可能為何？`,
            options: [c.ans, ...c.bad],
            answer: c.ans,
            explanation: c.exp
          };
        }
      }
    ],
    '演化分類與生物多樣性': [
      {
        templateId: 'dsc_kingdom_b', tier: 'B', angle: 'concept',
        gen() {
          const items = [
            { k: '原核生物界', ex: '藍綠菌、大腸桿菌（無核膜，不具真正細胞核）' },
            { k: '真菌界', ex: '酵母菌、香菇、青黴菌（具細胞壁但無葉綠體，行分解吸收營養）' },
            { k: '植物界', ex: '蘚苔、蕨類、裸子與被子植物（多細胞具細胞壁與葉綠體）' },
            { k: '原生生物界', ex: '變形蟲、草履蟲、昆布（真核生物，構造較簡單）' }
          ];
          const t = F.pick(items);
          const others = items.filter(x => x.k !== t.k).map(x => x.k);
          return {
            type: 'choice',
            question: `生物五界分類中，「${t.ex}」屬於哪一個界？`,
            options: [t.k, ...others],
            answer: t.k,
            explanation: `依細胞構造與營養方式分類，歸屬於「${t.k}」。`
          };
        }
      },
      {
        templateId: 'dsc_plant_div_a', tier: 'A', angle: 'concept',
        gen() {
          const items = [
            { g: '蘚苔植物', f: '無維管束、植株矮小、以孢子繁殖（如地錢、土馬騌）' },
            { g: '蕨類植物', f: '具維管束但不產生種子，葉背常見孢子囊堆（如山蘇、腎蕨）' },
            { g: '裸子植物', f: '具維管束與毬果種子，但種子裸露無果實包覆（如松、柏、蘇鐵）' },
            { g: '被子植物', f: '會開花結果，種子包覆於果實內（單子葉與雙子葉植物）' }
          ];
          const t = F.pick(items);
          const others = items.filter(x => x.g !== t.g).map(x => x.g);
          return {
            type: 'choice',
            question: `植物界分類中，具備「${t.f}」特徵的是哪一類植物？`,
            options: [t.g, ...others],
            answer: t.g,
            explanation: `${t.g}特徵：${t.f}。`
          };
        }
      },
      {
        templateId: 'dsc_animal_class_s', tier: 'S', angle: 'concept',
        gen() {
          const items = [
            { g: '兩生類', f: '幼體用鰓呼吸、成體用肺與濕潤皮膚呼吸、體外受精（如青蛙、山椒魚）' },
            { g: '爬蟲類', f: '體表具鱗片或骨板防止水分散失、行體內受精產羊膜卵（如蜥蜴、綠蠵龜）' },
            { g: '哺乳類', f: '內溫動物、體表具毛髮、胎生哺乳（如蝙蝠、海豚、臺灣黑熊）' },
            { g: '節肢動物門', f: '動物界種類最多，具外骨骼與分節附肢，生長時需蛻皮（如蝴蝶、螃蟹、蜘蛛）' },
            { g: '軟體動物門', f: '身體柔軟不分節、多數具外套膜與碳酸鈣外殼（如文蛤、蝸牛、章魚）' }
          ];
          const t = F.pick(items);
          const others = items.filter(x => x.g !== t.g).sort(() => Math.random() - 0.5).slice(0, 3).map(x => x.g);
          return {
            type: 'choice',
            question: `動物分類特徵中，「${t.f}」最符合哪一類動物？`,
            options: [t.g, ...others],
            answer: t.g,
            explanation: `${t.g}代表特徵：${t.f}。`
          };
        }
      }
    ],
    '生態系與物質循環': [
      {
        templateId: 'dsc_symbiosis_b', tier: 'B', angle: 'concept',
        gen() {
          const items = [
            { rel: '互利共生', ex: '豆科植物與根瘤菌、海葵與小丑魚（雙方皆獲益）' },
            { rel: '寄生', ex: '菟絲子纏繞宿主植物、蛔蟲生存在人體腸道（一方獲益、一方受害）' },
            { rel: '片利共生', ex: '印魚吸附在鯊魚身上搭便車撿食殘渣（一方獲益、另一方無明顯利害）' },
            { rel: '競爭', ex: '同一片草原上的獅子與鬣狗爭奪相同獵物（雙方皆受不利影響）' }
          ];
          const t = F.pick(items);
          const others = items.filter(x => x.rel !== t.rel).map(x => x.rel);
          return {
            type: 'choice',
            question: `生態學中，生物之間的交互關係「${t.ex}」屬於下列哪一種關係？`,
            options: [t.rel, ...others],
            answer: t.rel,
            explanation: `此關係屬於「${t.rel}」。`
          };
        }
      },
      {
        templateId: 'dsc_energy_calc_a', tier: 'A', angle: 'forward',
        gen() {
          const prod = F.pick([1000, 2000, 5000, 10000]);
          const sec = prod / 100;
          return {
            type: 'fill',
            question: `依生態系十分之一定律，若食物鏈「牧草 → 兔子 → 狐狸」中牧草固定了 $${prod}$ 大卡的能量，則大約有多少大卡的能量能傳遞給**次級消費者（狐狸）**？`,
            answer: String(sec), acceptedAnswers: [String(sec)],
            explanation: `經過兩次能量傳遞：$${prod} \\times 10\\% \\times 10\\% = ${sec}$ 大卡。`
          };
        }
      },
      {
        templateId: 'dsc_capture_recap_s', tier: 'S', angle: 'context',
        gen() {
          // 捉放法估計族群數量：N = (M * C) / R
          const presets = [
            { M: 40, C: 50, R: 10, N: 200 },
            { M: 60, C: 40, R: 12, N: 200 },
            { M: 50, C: 60, R: 15, N: 200 },
            { M: 30, C: 80, R: 8, N: 300 },
            { M: 45, C: 60, R: 9, N: 300 },
            { M: 80, C: 50, R: 10, N: 400 }
          ];
          const p = F.pick(presets);
          return {
            type: 'fill',
            question: `生態學家採用「捉放法」估算池塘中吳郭魚數量：首次捕獲 $${p.M}$ 尾作標記後放回，數日後再次捕獲 $${p.C}$ 尾，發現其中有 $${p.R}$ 尾帶有標記。試推估池塘中吳郭魚總數約為多少尾？`,
            answer: String(p.N), acceptedAnswers: [String(p.N)],
            explanation: `依捉放法比例公式 $\\frac{${p.M}}{N} = \\frac{${p.R}}{${p.C}} \\Rightarrow N = \\frac{${p.M} \\times ${p.C}}{${p.R}} = ${p.N}$ 尾。`
          };
        }
      }
    ],
    '地質板塊與天文現象': [
      {
        templateId: 'dsc_rock_b', tier: 'B', angle: 'concept',
        gen() {
          const items = [
            { r: '火成岩', ex: '花岡岩、玄武岩、安山岩（由岩漿冷卻凝固形成）' },
            { r: '沉積岩', ex: '砂岩、頁岩、石灰岩、礫岩（常含有化石與層理）' },
            { r: '變質岩', ex: '大理岩、板岩、片麻岩（受高溫高壓變質重結晶）' }
          ];
          const t = F.pick(items);
          return {
            type: 'choice',
            question: `地質岩石分類中，「${t.ex}」屬於三大岩類中的哪一類？`,
            options: [t.r, ...['火成岩', '沉積岩', '變質岩', '隕石岩'].filter(x => x !== t.r)],
            answer: t.r,
            explanation: `${t.r}代表：${t.ex}。`
          };
        }
      },
      {
        templateId: 'dsc_season_a', tier: 'A', angle: 'concept',
        gen() {
          const items = [
            { q: '北半球「夏至」（約 6 月 21 日）當天，太陽直射哪一條緯線，且臺灣的晝夜長短如何？', ans: '直射北回歸線（$23.5^\\circ\\text{N}$），臺灣晝最長、夜最短', bad: ['直射赤道，晝夜等長', '直射南回歸線，臺灣夜最長', '直射北極圈，臺灣出現永晝'], exp: '夏至太陽直射北回歸線，北半球白晝達一年中最長。' },
            { q: '一個月之中，地球上出現「大潮」（滿潮最高、乾潮最低、潮差最大）時，通常對應哪兩個農曆日期？', ans: '農曆初一（朔）與農曆十五（望）前後', bad: ['農曆初七（上弦）與廿二（下弦）', '只有農曆初一會出現大潮', '與月球位置無關，完全由氣溫決定'], exp: '朔望時日、地、月三者近乎連成一直線，太陽與月球引潮力疊加形成大潮。' },
            { q: '關於「地震規模（芮氏規模）」與「地震震度」的差異，下列敘述何者**正確**？', ans: '同一次地震的規模只有一個固定數值，但各地測得的震度會隨距離與地質而不同', bad: ['離震央越遠，地震規模的數值越小', '震度代表地震釋放的總能量大小', '規模數值一律以整數階級表示（如 4 級、5 強）'], exp: '規模表示震源釋放的總能量（全臺單一數值）；震度表示各地地表搖晃程度。' },
            { q: '在未倒轉的水平沉積岩層中，若有一條火成岩脈由下往上貫穿甲、乙、丙三層沉積岩，依截切定律可知何者形成年代**最晚**？', ans: '火成岩脈', bad: ['最底層的甲岩層', '中間層的乙岩層', '無法由地層關係判斷'], exp: '被截切者較老、截切他人者較年輕，故貫穿三層沉積岩的火成岩脈形成最晚。' }
          ];
          const item = F.pick(items);
          return { type: 'choice', question: item.q, options: [item.ans, ...item.bad], answer: item.ans, explanation: item.exp };
        }
      },
      {
        templateId: 'dsc_tide_delay_s', tier: 'S', angle: 'forward',
        gen() {
          const days = F.pick([2, 3, 4]);
          const delayMin = days * 50;
          const hrs = Math.floor(delayMin / 60);
          const mins = delayMin % 60;
          return {
            type: 'fill',
            question: `已知海岸地區每天的滿潮時間平均會比前一天延遲約 $50$ 分鐘。請問經過 $${days}$ 天後，同一次滿潮時間總計約延遲了多少**分鐘**？（只需填數字）`,
            answer: String(delayMin), acceptedAnswers: [String(delayMin)],
            explanation: `因月球公轉影響，每日滿潮延遲約 $50$ 分鐘，經 $${days}$ 天共延遲 $50 \\times ${days} = ${delayMin}$ 分鐘（約 $${hrs}$ 小時 $${mins}$ 分）。`
          };
        }
      },
      {
        templateId: 'dsc_quake_energy_s', tier: 'S', angle: 'forward',
        gen() {
          const presets = [
            { m1: 5, m2: 7, ans: '1000', exp: '芮氏規模每差 $1$ 級能量約差 $32$ 倍，差 $2$ 級相差約 $32 \\times 32 \\approx 1000$ 倍。' },
            { m1: 4, m2: 6, ans: '1000', exp: '規模差 $2$ 級，釋放總能量約相差 $32^2 \\approx 1000$ 倍。' },
            { m1: 5, m2: 6, ans: '32', exp: '規模差 $1$ 級，釋放總能量約相差 $32$ 倍。' },
            { m1: 6, m2: 7, ans: '32', exp: '規模差 $1$ 級，釋放總能量約相差 $32$ 倍。' }
          ];
          const p = F.pick(presets);
          return {
            type: 'fill',
            question: `已知地震芮氏規模每相差 $1$ 級，震源所釋放的總能量約相差 $32$ 倍（相差 $2$ 級約為 $1000$ 倍）。請問一次規模 $${p.m2}.0$ 地震所釋放的能量，大約是規模 $${p.m1}.0$ 地震的多少倍？（只需填約略整數，如 32 或 1000）`,
            answer: p.ans, acceptedAnswers: [p.ans, p.ans === '1000' ? '1024' : '32'],
            explanation: p.exp
          };
        }
      },
      {
        templateId: 'dsc_mag_star_s', tier: 'S', angle: 'forward',
        gen() {
          const presets = [
            { s1: 1, s2: 6, ans: '100', exp: '星等數字越小越亮，每差 $5$ 等亮度差 $100$ 倍。' },
            { s1: 2, s2: 7, ans: '100', exp: '星等差 $5$ 等，亮度相差 $100$ 倍。' },
            { s1: 1, s2: 3, ans: '6.25', exp: '星等每差 $1$ 等亮度約差 $2.5$ 倍，差 $2$ 等約差 $2.5^2 = 6.25$ 倍。' },
            { s1: 0, s2: 5, ans: '100', exp: '星等差 $5$ 等，亮度相差 $100$ 倍。' }
          ];
          const p = F.pick(presets);
          return {
            type: 'fill',
            question: `天文觀測中，視星等數字越小代表越亮，每相差 $1$ 星等亮度約差 $2.5$ 倍（相差 $5$ 星等恰好差 $100$ 倍）。請問一顆 $${p.s1}$ 等星的亮度，大約是一顆 $${p.s2}$ 等星的多少倍？（只需填數字）`,
            answer: p.ans, acceptedAnswers: [p.ans],
            explanation: p.exp
          };
        }
      }
    ],
    '大氣天氣與全球變遷': [
      {
        templateId: 'dsc_front_b', tier: 'B', angle: 'concept',
        gen() {
          const items = [
            { q: '臺灣每年五、六月常見連續多日陰雨綿綿的「梅雨季」，主要是由哪一種鋒面長期滯留所造成？', ans: '滯留鋒（冷暖氣團勢力相當）', bad: ['冷鋒快速通過', '暖鋒北移', '乾燥大陸高氣壓籠罩'], exp: '春夏交替時北方冷氣團與南方暖氣團勢力相當，形成滯留鋒帶來連綿梅雨。' },
            { q: '關於大氣分層中「對流層」與「平流層」的比較，下列敘述何者**正確**？', ans: '對流層高度越高溫度越低，幾乎所有天氣現象皆在此發生；平流層富含臭氧層', bad: ['平流層水氣最多，經常下大雨與打雷', '對流層高度越高溫度越高', '臭氧層主要分布於外氣層'], exp: '對流層集中水氣且對流旺盛；平流層氣流平穩適合客機巡航，其臭氧層可吸收紫外線。' },
            { q: '颱風中心登陸臺灣陸地後，強度通常會迅速減弱，最主要的原因為何？', ans: '失去溫暖海面水氣能量補充，加上中央山脈地形阻擋與地表摩擦消耗能量', bad: ['陸地上氣溫比海面更低導致結冰', '地球自轉方向突然改變', '陸地重力較大將風速吸走'], exp: '颱風能量來自溫暖洋面水氣凝結釋放潛熱，登陸後斷絕水氣來源並受地形破壞而減弱。' }
          ];
          const item = F.pick(items);
          return { type: 'choice', question: item.q, options: [item.ans, ...item.bad], answer: item.ans, explanation: item.exp };
        }
      },
      {
        templateId: 'dsc_lapse_rate_a', tier: 'A', angle: 'forward',
        gen() {
          const km = F.pick([2, 4]);
          const groundT = F.randInt(24, 34);
          const topT = groundT - km * 6.5;
          return {
            type: 'fill',
            question: `已知對流層中高度每上升 $1$ 公里，氣溫約下降 $6.5^\\circ\\text{C}$。若海平面地面氣溫為 $${groundT}^\\circ\\text{C}$，則海拔 $${km}$ 公里高山上的氣溫約為多少 $^\\circ\\text{C}$？（只需填數字）`,
            answer: String(topT), acceptedAnswers: [String(topT)],
            explanation: `$${groundT} - (${km} \\times 6.5) = ${topT}^\\circ\\text{C}$。`
          };
        }
      },
      {
        templateId: 'dsc_weather_adv_s', tier: 'S', angle: 'concept',
        gen() {
          const items = [
            { q: '當颱風外圍潮濕氣流翻越中央山脈後，在背風側的臺東地區常出現高溫乾燥的「焚風」，其主要成因為何？', ans: '氣流在迎風面已凝結降雨釋放潛熱，越過山頂於背風面下沉受壓縮而劇烈增溫變乾', bad: ['背風面海拔較高導致太陽輻射特別強烈', '氣流在背風面吸收大量太平洋水氣而變熱', '火山地熱直接加熱當地空氣'], exp: '濕空氣爬升冷卻降雨後變為乾空氣，在背風側下沉時每降 1 公里增溫約 $10^\\circ\\text{C}$，形成乾熱焚風。' },
            { q: '關於海邊「海風」與「陸風」的吹拂時間與成因，下列敘述何者**正確**？', ans: '白天陸地升溫快、氣壓較低，空氣由海面吹向陸地形成「海風」', bad: ['白天海水比熱小升溫快，形成「陸風」', '夜晚陸地散熱慢、氣壓低，吹「海風」', '海陸風與海水和陸地的比熱差異完全無關'], exp: '陸地比熱小，白天吸熱升溫快形成熱低壓，風由高壓海面吹向陸地（海風）；夜晚相反吹陸風。' },
            { q: '下列哪一種氣體是造成「全球暖化溫室效應」最主要的人為排放氣體？', ans: '二氧化碳（$\\text{CO}_2$）', bad: ['氮氣（$\\text{N}_2$）', '氧氣（$\\text{O}_2$）', '氬氣（$\\text{Ar}$）'], exp: '燃燒化石燃料大量排放二氧化碳（$\\text{CO}_2$）與甲烷，吸收地表長波紅外線加劇溫室效應。' }
          ];
          const item = F.pick(items);
          return { type: 'choice', question: item.q, options: [item.ans, ...item.bad], answer: item.ans, explanation: item.exp };
        }
      },
      {
        templateId: 'dsc_rh_calc_s', tier: 'S', angle: 'forward',
        gen() {
          const presets = [
            { sat: 20, actual: 15, rh: 75 },
            { sat: 20, actual: 12, rh: 60 },
            { sat: 25, actual: 20, rh: 80 },
            { sat: 25, actual: 15, rh: 60 },
            { sat: 40, actual: 30, rh: 75 },
            { sat: 50, actual: 45, rh: 90 }
          ];
          const p = F.pick(presets);
          return {
            type: 'fill',
            question: `某日氣溫下，每立方公尺空氣的飽和水氣量為 $${p.sat}$ 公克；實測當時每立方公尺空氣中實際含有水氣 $${p.actual}$ 公克。請問當時的**相對濕度**為多少百分比（%）？（只需填數字，例如 75）`,
            answer: String(p.rh), acceptedAnswers: [String(p.rh), `${p.rh}%`],
            explanation: `相對濕度 $= \\frac{\\text{實際水氣量}}{\\text{飽和水氣量}} \\times 100\\% = \\frac{${p.actual}}{${p.sat}} \\times 100\\% = ${p.rh}\\%$。`
          };
        }
      }
    ]
  };

  // ==========================================================================
  // 全 20 個獨立段考考點深度題庫補厚（確保單段考 30 題＋私中 15/50/35 100% 達標）
  // ==========================================================================
  const SCIENCE_CONCEPT_FACTS = {
    '細胞與顯微鏡實驗': [
      { k: '解剖顯微鏡成像特性', ok: '呈正立立體像，左右不相反，適合觀察昆蟲或花蕊等立體不透明標本', bad: '呈上下顛倒左右相反的平面像，只能觀察超薄透光切片' },
      { k: '細胞組成層次比較', ok: '植物缺少「系統」層次（細胞→組織→器官→個體），動物則有器官系統層次', bad: '植物與動物皆具備完全相同的五大組成層次含消化系統' },
      { k: '擴散與滲透作用', ok: '水分子通過細胞膜由高濃度往低濃度移動稱滲透，不需消耗能量', bad: '大分子澱粉與蛋白質可直接自由擴散穿越細胞膜' },
      { k: '動植物細胞構造差異', ok: '植物細胞具纖維素細胞壁與大型液胞，綠色部位具葉綠體；動物細胞無細胞壁', bad: '所有植物細胞（包含根部表皮細胞）皆具有葉綠體' },
      { k: '科學方法實驗對照組', ok: '實驗組與對照組之間每次只能改變一個「操作變因」，其餘控制變因皆須一致', bad: '為了節省時間，每次實驗可同時改變溫度、酸鹼度與濃度三個變因' }
    ],
    '酵素與光合作用': [
      { k: '氣孔開合與保衛細胞', ok: '保衛細胞含葉綠體，白天吸水膨脹彎曲使氣孔張開，利於吸收二氧化碳與蒸散', bad: '表皮細胞含大量葉綠體負責控制氣孔開合' },
      { k: '光合作用產物去向', ok: '光合作用先合成葡萄糖，暫存於葉片常轉為澱粉，運輸至他處則經韌皮部送往根莖果實', bad: '葉片製造的澱粉直接由木質部向下運送至根部儲存' },
      { k: '酵素專一性實例', ok: '唾液澱粉酶只分解澱粉成麥芽糖，無法分解蛋白質或纖維素', bad: '只要提高溫度至 90 度，唾液澱粉酶就能兼任分解脂質與蛋白質' },
      { k: '養分能量與檢驗', ok: '醣類、蛋白質、脂質皆可提供熱量；水、礦物質與維生素不產生熱量但維持生理恆定', bad: '維生素 C 與礦物質鈣每公克可提供 9 大卡最高熱量' },
      { k: '年輪形成機制', ok: '溫帶木本植物春夏形成層分裂出細胞大、色淺的早材，秋冬形成細胞小、色深的晚材', bad: '熱帶終年氣候一致的樹幹最容易出現清晰分明的年輪' }
    ],
    '消化與循環運輸系統': [
      { k: '小腸絨毛吸收路徑', ok: '葡萄糖與胺基酸由小腸絨毛微血管吸收，脂肪酸與甘油主要進入乳糜管（淋巴系統）', bad: '大腸絨毛負責吸收人體九成以上的葡萄糖與蛋白質' },
      { k: '心臟四腔室與瓣膜', ok: '左心室壁最厚將充氧血壓入主動脈送往全身；心房心室間與動脈基部有瓣膜防逆流', bad: '右心室連接主動脈，將充氧血輸送至全身組織細胞' },
      { k: '開放式與閉鎖式循環', ok: '人類與蚯蚓屬閉鎖式循環（血液始終在血管內）；昆蟲與蝗蟲屬開放式循環', bad: '人體微血管壁厚具彈性，管腔最大且血流速度最快' },
      { k: '淋巴系統與免疫防禦', ok: '組織液滲入淋巴管成淋巴，經淋巴結內白血球過濾病原體後匯回靜脈；專一性免疫具記憶性', bad: '接種疫苗屬於被動注入抗生素，完全不會誘發人體產生記憶細胞' },
      { k: '冠狀動脈與脈搏量測', ok: '供應心臟本身養分氧氣的是冠狀動脈；量測脈搏係感受動脈管壁隨心室搏動的週期擴張', bad: '醫師把脈通常是按壓手腕靜脈來測量微血管的流速' }
    ],
    '神經內分泌與恆定性': [
      { k: '大腦小腦腦幹分工', ok: '大腦主意識思考感覺、小腦協調肌肉平衡、腦幹控制呼吸心跳吞嚥等生命中樞與眨眼反射', bad: '腦幹負責數學邏輯運算，小腦控制心跳與呼吸節律' },
      { k: '神經系統與內分泌比較', ok: '神經傳導快、作用時間短、範圍局部；內分泌由血液運送、作用較慢、範圍廣且持久', bad: '內分泌腺具有專屬導管直接將激素注入消化道中作用' },
      { k: '人體呼吸運動機制', ok: '吸氣時肋骨上舉、橫膈下降使胸腔體積變大、肺內氣壓低於外界大氣壓而氣體流入', bad: '肺臟本身充滿肌肉可主動收縮膨脹把空氣吸進來' },
      { k: '含氮廢物毒性與排泄', ok: '氨毒性最高、尿素次之、尿酸毒性最低；人體肝臟將氨轉為尿素，再由腎臟過濾成尿液排出', bad: '腎臟負責將蛋白質代謝產生的氨直接合成為尿素' },
      { k: '植物向性與膨壓運動', ok: '莖向光性與根向地性屬生長素分布不均之向性（慢且不可逆）；含羞草閉合與捕蠅草屬膨壓改變（快且可逆）', bad: '含羞草受觸碰瞬間葉片下垂是因為生長素在一秒內大量分解' },
      { k: '體溫調節與內外溫動物', ok: '鳥類與哺乳類為內溫動物藉代謝與散熱維持體溫恆定；魚類兩生爬蟲為外溫動物體溫隨環境波動', bad: '青蛙與蛇屬於內溫動物，冬天靠大量流汗調節體溫' }
    ],
    '生殖與孟德爾遺傳': [
      { k: '細胞分裂與減數分裂差異', ok: '細胞分裂染色體複製1次分裂1次得2個相同體細胞；減數分裂複製1次分裂2次得4個染色體減半配子', bad: '減數分裂過程中染色體會複製兩次再分裂兩次，使配子染色體數加倍' },
      { k: '有性生殖與無性生殖優缺', ok: '有性生殖經配子結合產生遺傳變異利於適應環境劇變；無性生殖繁殖快且保留親代優良性狀', bad: '無性生殖產生的子代遺傳變異最豐富，最能抵抗全新傳染病' },
      { k: '人類性染色體與紅綠色盲', ok: '人類體細胞具 22 對體染色體＋1 對性染色體（XX女、XY男）；性染色體異常或基因突變皆可能致遺傳疾病', bad: '人類精子必含 46 條染色體，且卵子決定胎兒性別為男或女' },
      { k: '胎生卵生與羊膜卵', ok: '哺乳類胎生藉胎盤臍帶由母體供應養分；爬蟲與鳥類體內受精產羊膜卵保護胚胎適應陸地乾燥環境', bad: '卵生動物的胚胎發育過程中完全仰賴母體胎盤輸送養分' },
      { k: '基因DNA與染色體層級', ok: '細胞核內染色體由 DNA 與蛋白質纏繞而成，DNA 上控制特定性狀的片段稱為基因', bad: '一條染色體上只含有一小段基因，且不存在於細胞核中' }
    ],
    '演化分類與生物多樣性': [
      { k: '化石與地層年代推論', ok: '未倒轉沉積岩愈深層化石愈古老構造通常愈簡單；三葉蟲屬古生代、恐龍屬中生代、哺乳類繁盛於新生代', bad: '火成岩與變質岩內最容易保存完整清晰的生物遺跡化石' },
      { k: '病毒的生物定位', ok: '病毒僅由蛋白質外殼與遺傳物質構成、無細胞構造，須寄生於活細胞內才能繁殖，不歸入五界', bad: '病毒具有完整細胞核與葉綠體，歸類於原核生物界' },
      { k: '界門綱目科屬種階層', ok: '分類階層由大到小為界門綱目科屬種；同屬生物必同科同目，分類階層越接近親緣關係越近', bad: '同目不同科的兩種生物，其親緣關係必比同屬不同種更親近' },
      { k: '脊椎動物五大類比較', ok: '魚類鰓呼吸、兩生類幼鰓成肺皮膚、爬蟲鱗片羊膜卵、鳥類羽毛恆溫中空骨、哺乳類胎生哺乳恆溫', bad: '鯨魚與海豚生活在海洋中，用鰓呼吸屬於魚類；蝙蝠會飛屬於鳥類' },
      { k: '生物多樣性三層次', ok: '涵蓋遺傳多樣性（同種基因差異）、物種多樣性（物種豐富度）與生態系多樣性（棲地類型多元）', bad: '引入大量繁殖力強的外來入侵種能永久提升臺灣本土物種多樣性' }
    ],
    '生態系與物質循環': [
      { k: '族群與群集定義', ok: '同一時間同一空間內「同種」生物的集合稱族群；多種不同族群共同生活交互作用稱群集', bad: '一座池塘裡所有的魚類（包含吳郭魚、鯉魚與大肚魚）合稱為單一族群' },
      { k: '食物網與生態平衡', ok: '食物網愈複雜，當單一物種數量波動時其他物種可替代捕食，生態系愈穩定不易崩潰', bad: '生產者在生態系中只扮演分解腐敗遺體的角色' },
      { k: '碳循環與氮循環角色', ok: '光合作用固定大氣二氧化碳、呼吸與燃燒釋回；固氮細菌將氮氣轉為植物可吸收之含氮鹽類', bad: '綠色植物可直接透過葉片氣孔大量吸收空氣中的氮氣作為蛋白質原料' },
      { k: '水生與陸域生態系特徵', ok: '河口紅樹林具豐富有機碎屑與耐鹽胎生苗；大洋區透光層以浮游藻類為主要生產者', bad: '深海無光區因陽光充足，大型水生植物光合作用最旺盛' },
      { k: '生物防治與棲地保育', ok: '拉姆薩公約保護重要濕地；劃設國家公園與生態廊道可減緩棲地破碎化，減少外來種危害', bad: '為保護農作物，大量噴灑不易分解的化學農藥對最高階消費者最無影響' }
    ],
    '密度與水溶液濃度': [
      { k: '天平測量與估計值規範', ok: '測量值必須包含一組準確值加上「一位估計值」；等臂天平在月球表面因兩盤受重力同比例縮小仍可準確測質量', bad: '彈簧秤與等臂天平在月球上測出的讀數都會完全等於地球上的數值' },
      { k: '混合物分離四大方法', ok: '過濾法利用顆粒大小分離泥沙與食鹽水；結晶蒸發法利用沸點差異；色層分析法利用對濾紙附著力與溶解度差異', bad: '將食鹽與細沙混合後，直接用濾紙乾篩即可得到純淨食鹽結晶' },
      { k: '溶解度與飽和溶液特性', ok: '定溫下飽和溶液已達最大溶解限度，再加溶質沉澱且濃度不變；氣體對水的溶解度隨溫度升高而下降、壓力增大而上升', bad: '汽水打開瓶蓋後壓力降低且溫度升高，二氧化碳溶解度會大幅上升' },
      { k: '物理變化與化學變化區辨', ok: '三態變化、溶解、磁化未產生新物質屬物理變化；燃燒、生鏽、光合作用與食物腐敗產生新物質屬化學變化', bad: '乾冰昇華成二氧化碳氣體與水蒸氣凝結成露珠皆屬於化學變化' },
      { k: '空氣組成與氣體特性', ok: '乾燥空氣約含氮氣 78%、氧氣 21%、氬氣約 0.9%；氦氣密度小且具鈍性安全，常取代易燃氫氣填充氣球', bad: '空氣中含量最多的氣體是氧氣，其次是二氧化碳' }
    ],
    '波動聲音與光學透鏡': [
      { k: '橫波縱波與波速影響因素', ok: '波速僅由「介質種類與狀態（如溫度）」決定，與頻率或振幅無關；聲波在固體傳遞最快、真空無法傳聲', bad: '用力大聲喊叫提高振幅與頻率時，聲波在同溫空氣中的傳播速率會加倍' },
      { k: '響度音調音色三要素', ok: '響度（分貝）由振幅決定、音調（高低）由頻率決定、音色由波形決定（不同樂器吹同音高仍可分辨）', bad: '拉緊吉他弦線使振動頻率提高，主要會讓聲音的響度變大而音調不變' },
      { k: '凸透鏡成像物距規律', ok: '物距 $p > 2F$ 呈倒立縮小實像（相機）、$p = 2F$ 倒立等大實像、$F < p < 2F$ 倒立放大實像、$p < F$ 正立放大虛像（放大鏡）', bad: '凹透鏡可將平行光會聚於焦點，並能在紙屏上形成倒立放大實像' },
      { k: '近視遠視矯正原理', ok: '近視眼因水晶體過厚或眼球過長致成像於視網膜前，須配戴「凹透鏡」發散光線；遠視與老花須配戴「凸透鏡」', bad: '近視眼成像落於視網膜後方，必須配戴凸透鏡進行矯正' },
      { k: '光的折射與色光三原色', ok: '光由光速快介質（空氣）斜射入光速慢介質（水或玻璃）會偏向法線；色光三原色為紅、綠、藍（RGB），等量混合成白光', bad: '光線垂直射入水面（入射角 0 度）時，折射角會大幅偏折至 45 度' }
    ],
    '熱量比熱與原子結構': [
      { k: '熱傳播三種方式', ok: '傳導主發生於固體、對流發生於流體（熱升冷降）、輻射不須介質可在真空中傳播（黑色粗糙面吸放輻射最強）', bad: '保溫瓶抽真空夾層主要是為了阻止熱輻射，銀色內壁用來阻止熱對流' },
      { k: '三態變化與潛熱現象', ok: '純物質熔化或沸騰吸熱過程中，吸收的熱量用於克服分子間作用力，因此溫度維持定值不上升', bad: '一鍋正在劇烈沸騰的純水持續開大火加熱，水溫會一路飆升至 150 度' },
      { k: '道耳頓至拉塞福原子模型', ok: '原子核帶正電集中幾乎全部質量（質子＋中子），核外帶負電電子繞行；中性原子質子數＝電子數，質量數＝質子＋中子', bad: '質子與電子質量幾乎相等，且中子帶負電位於原子核外層' },
      { k: '週期表同族元素規律', ok: '週期表縱行稱「族」化學性質相似（如鹼金屬與水劇烈反應呈鹼性、惰性氣體極安定）；橫列稱「週期」', bad: '同一橫列（同週期）的所有元素皆具有完全相同的化學性質' },
      { k: '金屬與非金屬通性例外', ok: '常溫唯一液態金屬為汞（Hg）、唯一液態非金屬為溴（Br）；石墨為非金屬但具優良導電性', bad: '所有非金屬在常溫下皆為氣體，且絕不可能導電' }
    ],
    '化學計量與氧化還原': [
      { k: '質量守恆定律密閉驗證', ok: '任何化學反應前後原子種類與數目不變故總質量守恆；大理石加稀鹽酸在開放燒杯因 $\\text{CO}_2$ 逸散使秤重減輕但仍守恆', bad: '鋼絲絨燃燒後質量變重，證明氧化反應不遵守質量守恆定律' },
      { k: '亞佛加厥數與莫耳概念', ok: '$1$ 莫耳任何物質皆含 $6 \\times 10^{23}$ 個粒子，其克數等於原子量或分子量（如 $18\\text{ g}$ 水含 $1$ 莫耳 $\\text{H}_2\\text{O}$ 分子與 $3$ 莫耳原子）', bad: '1 莫耳氧氣與 1 莫耳氫氣的質量完全相等' },
      { k: '金屬氧化物酸鹼與活性', ok: '金屬氧化物溶於水多呈鹼性（如 $\\text{MgO}, \\text{Na}_2\\text{O}$），非金屬氧化物溶於水多呈酸性（如 $\\text{CO}_2, \\text{SO}_2$）；活性大金屬可置換活性小金屬氧化物之氧', bad: '二氧化碳溶於水呈強鹼性，氧化鎂溶於水呈強酸性' },
      { k: '高爐煉鐵與抗氧化劑', ok: '高爐煉鐵以焦炭（或 $\\text{CO}$）作還原劑將氧化鐵還原為生鐵，灰石除雜質形成熔渣；維生素 C 與胡蘿蔔素常用作食品抗氧化劑（本身易被氧化）', bad: '食品包裝內抗氧化劑因極不易被氧化，所以能阻止食品變質' },
      { k: '鋁與鐵鏽蝕差異', ok: '鋁活性大於鐵，但鋁表面氧化生成的氧化鋁薄膜緻密堅固可防內部繼續生鏽；鐵鏽疏鬆多孔易持續鏽蝕至穿透', bad: '鐵比鋁更容易生鏽是因為鐵對氧的化學活性遠大於鋁' }
    ],
    '酸鹼電解質與反應速率': [
      { k: '電解質解離與電中性', ok: '電解質溶於水會解離出正負離子導電，溶液中正離子總電量必等於負離子總電量（維持電中性）；蔗糖與酒精溶於水不解離屬非電解質', bad: '氯化鈣水溶液導電時，溶液中鈣離子與氯離子的「個數」必定完全相等' },
      { k: '常見酸鹼鹽生活應用', ok: '濃硫酸具強脫水性使蔗糖碳化（稀釋必將濃硫酸沿玻棒緩慢倒入水中）；碳酸氫鈉（小蘇打）受熱分解產 $\\text{CO}_2$ 用於烘焙與滅火器', bad: '稀釋濃硫酸時應將大量冷水直接快速倒入濃硫酸瓶中降溫' },
      { k: '酸鹼中和反應本質', ok: '酸鹼中和反應淨離子式為 $\\text{H}^+ + \\text{OH}^- \\to \\text{H}_2\\text{O}$，屬於**放熱反應**，達當量點時氫離子莫耳數等於氫氧根離子莫耳數', bad: '酸鹼中和屬於劇烈吸熱反應，滴定終點水溫會明顯結冰下降' },
      { k: '影響反應速率五大變因', ok: '本性、升高溫度、提高濃度、磨成粉增加接觸表面積、加入催化劑（降低活化能且自身反應前後質量不變）皆可加速反應', bad: '加入催化劑不僅能加快反應速率，還能大幅增加最終產物的總生成量' },
      { k: '可逆反應與動態化學平衡', ok: '達平衡時正反應速率等於逆反應速率（非反應停止），各物質濃度維持定值；鉻酸鉀（黃）加酸變二鉻酸鉀（橘紅），加鹼變回黃色', bad: '化學反應達到平衡時，正逆反應皆已完全停止且反應物與產物濃度必定相等' }
    ],
    '有機物與力學壓力浮力': [
      { k: '有機物乾餾與烴醇酸脂', ok: '含碳化合物除 $\\text{CO}, \\text{CO}_2$、碳酸鹽、氰化物外屬有機物；竹筷隔絕空氣乾餾得可燃氣體、醋酸焦油與木炭；酯化為酸＋醇（濃硫酸催化）得酯＋水', bad: '竹筷乾餾實驗必須通入大量純氧讓竹筷充分燃燒成灰燼' },
      { k: '肥皂皂化與聚合物分類', ok: '油脂＋氫氧化鈉共熱皂化得肥皂＋甘油，加飽和食鹽水「鹽析」分離；鏈狀熱塑性聚合物（PE、PET、保麗龍）可回收重塑，網狀熱固性（尿素樹脂、輪胎）不可熔化重塑', bad: '肥皂分子親水端抓住油汙、親油端溶於水，故無法用鹽析分離' },
      { k: '摩擦力與靜力平衡', ok: '靜摩擦力等於外施水平推力直至最大靜摩擦力（與接觸面性質及正向力成正比，與接觸面積無關）；動摩擦力通常略小於最大靜摩擦', bad: '將磚塊改以較大面積平放於同桌面，最大靜摩擦力會立刻倍增' },
      { k: '液體壓力與大氣壓力', ok: '靜止液體壓力 $P = h \\times D$ 只與垂直深度及液體密度有關，與容器形狀無關；托里切利測得 $1\\text{ atm} = 76\\text{ cmHg} \\approx 1033.6\\text{ gw/cm}^2$', bad: '將托里切利水銀柱玻璃管略微傾斜時，管內水銀柱的垂直高度會隨之大幅變長' },
      { k: '阿基米德浮力浮沉判斷', ok: '浮體所受浮力等於物重（$B = W$）；沉體所受浮力等於排開液重（$B = V_{\\text{物}} \\times D_{\\text{液}}$）；冰塊浮於純水融化後液面高度不變', bad: '一艘貨輪從淡水河駛入密度較大的海水時，船身所受總浮力會大幅增加' }
    ],
    '直線運動與牛頓定律': [
      { k: '路徑長位移與速率速度', ok: '位移具方向性為起點到終點直線向量，路徑長為實際軌跡總長；直線折返運動中平均速率必大於平均速度量值', bad: '繞操場標準跑道跑完一整圈回到起點時，平均速度與平均速率完全相等' },
      { k: 'v-t 圖斜率與面積意義', ok: '$v-t$ 圖斜率代表加速度、圖線與時間軸所圍面積代表位移（時間軸上方正位移、下方負位移）；等加速度自由落體 $v-t$ 圖為過原點斜直線', bad: '$x-t$ 圖中水平直線代表物體正在進行等速度運動' },
      { k: '牛頓第一與第二定律', ok: '不受外力或合力為零時靜者恆靜、動者等速度直線運動（慣性與質量成正比）；合力 $F = ma$，加速度方向恆與合力方向一致', bad: '行駛中的公車緊急煞車時乘客往前傾，是因為有一股向前的未知外力推乘客' },
      { k: '牛頓第三定律作用反作用', ok: '作用力與反作用力大小相等、方向相反、同時產生消失，且作用於「兩個不同物體」上，故絕不可互相抵銷', bad: '書本靜置桌面時，地球吸引書本的重力與桌面撐住書本的正向力互為作用力與反作用力' },
      { k: '圓周運動向心力與萬有引力', ok: '等速率圓周運動速度方向時刻改變屬變加速度運動，向心力恆指向圓心；萬有引力與兩質量乘積成正比、與距離平方成反比', bad: '月球繞地球作近似圓周運動時速度不變，故不需任何外力提供向心力' }
    ],
    '功與能及簡單機械': [
      { k: '作功為零的三種情境', ok: '施力為零、位移為零、或施力方向與位移方向「互相垂直」（如提書包水平等速行走、向心力對圓周運動）時，該力作功皆為零', bad: '手提 5 公斤公事包水平等速走 10 公尺，手對公事包作功 50 焦耳' },
      { k: '功與功率及力學能守恆', ok: '功率 $P = W/t$（瓦特＝焦耳／秒）；僅受重力或彈力且無摩擦阻力時，動能＋位能總和守恆（單擺最低點動能最大、最高點位能最大）', bad: '使用省力機械如長斜面推物體至同高度，可以同時省力又省功' },
      { k: '力矩平衡與三類槓桿', ok: '轉動平衡條件為順時針總力矩等於逆時針總力矩（$\\tau = F \\times d_\\perp$）；施力臂大於抗力臂省力費時（開瓶器），反之費力省時（筷子、掃把）', bad: '使用麵包夾與筷子屬於省力槓桿，施力臂遠大於抗力臂' },
      { k: '定滑輪動滑輪與斜面輪軸', ok: '定滑輪不省力但改變施力方向；單一理想動滑輪省一半力但施力拉動距離加倍；輪軸施力於大輪省力、施力於小軸省時', bad: '理想斜面傾角越陡峭越省力，拉動距離也越長' }
    ],
    '靜電電路與歐姆定律': [
      { k: '摩擦起電感應與接觸起電', ok: '摩擦起電為「電子轉移」（失電子帶正電、得電子帶負電）；靜電感應（經接地）使導體帶「異性電」，接觸起電使導體帶「同性電」', bad: '絲絹摩擦玻璃棒時，玻璃棒因獲得絲絹轉移過來的質子而帶正電' },
      { k: '庫侖靜電力與電量計算', ok: '靜電力與兩電量乘積成正比、與距離平方成反比；電流 $I = Q/t$（1 安培＝每秒通過 1 庫侖電量，約 $6.25 \\times 10^{18}$ 個電子）', bad: '金屬導線內電流方向與自由電子實際流動方向完全相同' },
      { k: '安培計與伏特計接法', ok: '安培計電阻極小須與待測元件「串聯」（切勿直接並聯電池兩極以免短路燒毀）；伏特計電阻極大須與待測元件「並聯」', bad: '安培計應並聯於電阻兩端，伏特計應串聯於主電路中' },
      { k: '串並聯電路與歐姆定律', ok: '串聯各處電流相等、總電壓為各分壓之和、總電阻變大；並聯各支路電壓相等、總電流為各支路之和、總電阻比任一單電阻更小', bad: '將兩個相同電阻並聯後，總等效電阻會變為原本單一電阻的兩倍' },
      { k: '電阻大小影響因素', ok: '同溫同材質均勻金屬導線，電阻與長度成正比、與截面積成反比（越長越細電阻越大）；符合歐姆定律之導體其 $V-I$ 圖為過原點斜直線', bad: '將同一段銅線拉長變細後，其電阻值會明顯縮小' }
    ],
    '電功率與電池電解': [
      { k: '電功率串並聯亮度比較', ok: '串聯電路電流相同用 $P = I^2 R$（電阻大者較亮）；並聯電路電壓相同用 $P = V^2 / R$（電阻小者較亮）；家用電器採並聯接法彼此獨立', bad: '將兩顆不同電阻的燈泡串聯通電時，電阻較小的一顆消耗功率必定較大' },
      { k: '家庭用電安全與保險絲', ok: '無熔絲開關與保險絲皆須「串聯」於總電路火線中防過載短路；電線並聯過多高功率電器會使總電流暴增發熱起火', bad: '保險絲應選用高熔點低電阻材料並「並聯」在插座上才安全' },
      { k: '鋅銅電池離子流向與鹽橋', ok: '鋅極（負極）氧化放電子溶解減重，電子經外導線流向銅極（正極），溶液中 $\\text{Cu}^{2+}$ 得電子析出銅增重；鹽橋陽離子游向正極、陰離子游向負極', bad: '鋅銅電池放電時，鹽橋內的正離子游向負極鋅杯、電子經鹽橋直接流回銅片' },
      { k: '鉛蓄電池充放電與碳鋅電池', ok: '鉛蓄電池充電時須採「正接正、負接負」的直流電源使兩極 $\\text{PbSO}_4$ 還原回 $\\text{Pb}$ 與 $\\text{PbO}_2$；市售鹼性與碳鋅電池屬一次電池不可充電', bad: '為鉛蓄電池充電時，必須將外接電源正極接鉛蓄電池負極以逆轉電流' },
      { k: '電解硫酸銅溶液兩極變化', ok: '以碳棒電解硫酸銅溶液：負極析出紅棕色銅、正極產生氧氣且溶液藍色漸淡呈酸性；若改以銅棒作兩極則正極銅溶解、負極析出銅且溶液濃度顏色不變', bad: '以兩支銅棒進行硫酸銅電鍍時，水溶液的藍色會迅速褪為完全無色' }
    ],
    '電流磁效應與電磁感應': [
      { k: '磁力線與地磁偏角觀念', ok: '磁鐵外部磁力線由 N 極指向 S 極、內部由 S 指向 N 形成封閉曲線永不相交；地球地理北極附近其實是「地磁 S 極」，故指南針 N 極指北', bad: '磁力線起於 N 極終止於 S 極呈開放線段，且地理北極即為地磁 N 極' },
      { k: '螺線管電磁鐵磁極與強弱', ok: '依安培右手定則四指順電流方向握住線圈，大拇指指向線圈 N 極；增加電流、增加單位長度線圈匝數、插入軟鐵棒皆可大幅增強電磁鐵磁力', bad: '在螺線管內插入銅棒或鋁棒比插入軟鐵棒更能產生超強磁場' },
      { k: '右手開掌定則與直流馬達', ok: '大拇指指電流、四指指磁場、掌心向外推即導線受磁力方向；直流馬達藉「半圓形集電環（換向器）」每轉半圈改變線圈電流方向維持單向連續旋轉', bad: '若電流方向與外加磁場方向互相平行時，載流導線所受的磁力將達到最大值' },
      { k: '法拉第電磁感應與冷次定律', ok: '線圈內磁場發生變化始產生感應電流（磁鐵抽插越快、磁性越強、匝數越多則感應電流越大）；冷次定律強調感應磁場恆「反抗」原磁場變化', bad: '將超強釹鐵硼磁鐵靜止不動地擺在螺線管正中央，可無限產生穩定交流電' },
      { k: '變壓器與高壓輸電原理', ok: '變壓器僅適用於「交流電」，利用電磁感應升壓降壓；遠距離輸電採「高電壓、低電流」以大幅降低輸電線熱耗損（$P_{\\text{損}} = I^2 R$）', bad: '發電廠遠距輸電刻意採用低電壓超高電流，可完全避免電線發熱損耗' }
    ],
    '地質板塊與天文現象': [
      { k: '流水侵蝕搬運堆積與海岸', ok: '河道上游下切形成 V 型峽谷與礫石、下游堆積形成沖積平原；水庫興建截留泥沙易導致下游海岸沙灘侵蝕後退', bad: '在河川上游大量興建攔砂壩與水庫，會使出海口沙灘面積逐年大幅擴張' },
      { k: '板塊三類邊界與地質災害', ok: '張裂邊界（中洋脊、東非裂谷）湧出玄武岩質岩漿與淺源地震；聚合邊界（海溝、島弧、臺灣）多褶皺逆斷層與淺中深源地震；錯動邊界（聖安德魯斯斷層）無火山多淺源地震', bad: '中洋脊張裂性板塊邊界屬於岩石圈隱沒消滅處，常形成世界最深海溝' },
      { k: '相對地質年代與古生代化石', ok: '沉積岩未倒轉則下老上新、被斷層或岩脈截切者較老；標準化石須具「生存年代短、地理分布廣、數量多」特性（如三葉蟲、菊石）', bad: '恐龍化石與現代人類化石大量共存於古生代同一沉積岩層中' },
      { k: '太陽系類地與類木行星', ok: '內側類地行星（水金地火）體積小、密度大、岩石組成；外側類木行星（木土天海）體積大、密度小、氣體冰質組成且具行星環與眾多衛星', bad: '木星與土星距離太陽最近，主要由高密度岩石金屬構成' },
      { k: '晝夜四季成因與太陽軌跡', ok: '地球自轉軸傾斜 $23.5^\\circ$ 繞日公轉造就四季與晝夜長短變化（非日地距離遠近）；臺灣夏至太陽東偏北升西偏北落、冬至東偏南升西偏南落', bad: '北半球夏天較炎熱的主要原因是夏季地球公轉到離太陽最近的位置' },
      { k: '月相週期與潮汐成因', ok: '月相盈虧週期（朔望月）約 29.5 天；潮汐主要受月球萬有引力造成，滿潮與下次滿潮間隔約 12 小時 25 分，每日延後約 50 分鐘', bad: '農曆初七上弦月時地球在月球與太陽正中央，會出現全年最大潮差' }
    ],
    '大氣天氣與全球變遷': [
      { k: '水氣凝結成雲與露點', ok: '空氣塊受熱或遇山被迫上升時因外界氣壓降低而膨脹冷卻，降至露點溫度達飽和即凝結成雲致雨；相對濕度 100% 時不一定立刻下大雨', bad: '高壓中心空氣由高空下沉壓縮降溫，最容易凝結形成厚重積雨雲' },
      { k: '冷鋒暖鋒滯留鋒天氣特徵', ok: '冷鋒過境前暖晴、過境時陣雨雷雨氣溫驟降轉北風；滯留鋒（梅雨）冷暖氣團勢均力敵易帶來連日豪雨；臺灣冬季盛行東北季風迎風面基隆宜蘭多雨', bad: '冷鋒通過臺灣後氣溫會迅速飆升並轉吹潮濕西南風' },
      { k: '臺灣氣象災害與防範', ok: '颱風為熱帶洋面形成之強烈低氣壓（北半球逆時針旋轉），登陸受地形破壞減弱但易於迎風面降致災豪雨、背風面引發乾熱焚風', bad: '颱風眼內風速最強、氣壓最高且降雨量居全颱風之冠' },
      { k: '聖嬰現象與海洋洋流', ok: '正常年赤道東風將暖水推向西太平洋使東南亞多雨、秘魯冷水上湧漁場豐盛；聖嬰年東風減弱，中東太平洋異常增溫使秘魯暴雨漁獲銳減、印尼澳洲乾旱', bad: '聖嬰現象發生時赤道東風異常增強，導致秘魯外海湧升流暴增與海溫驟降' },
      { k: '全球暖化溫室氣體與淨零', ok: '溫室效應本維持地球適宜均溫，但人類大量燃燒化石燃料致 $\\text{CO}_2$ 與甲烷暴增引發極端氣候、冰川融化與海平面上升；須推動再生能源與碳中和減緩', bad: '溫室氣體會直接破壞臭氧層，且完全消除地球所有溫室效應會讓氣候更溫暖宜居' }
    ]
  };

  Object.entries(SCIENCE_CONCEPT_FACTS).forEach(([concept, facts]) => {
    if (!SCIENCE_STATIC_BY_CONCEPT[concept]) SCIENCE_STATIC_BY_CONCEPT[concept] = [];
    if (!SCIENCE_DYNAMIC_TEMPLATES[concept]) SCIENCE_DYNAMIC_TEMPLATES[concept] = [];

    // 注入高品質靜態辨析題（B / A）
    facts.forEach((f, idx) => {
      const otherBads = facts.filter((_, i) => i !== idx).map(x => x.bad);
      const pickedBads = [f.bad, ...otherBads.slice(0, 2)];
      while (pickedBads.length < 3) pickedBads.push(`關於「${f.k}」完全與實驗觀測結果相反之錯誤推論`);
      SCIENCE_STATIC_BY_CONCEPT[concept].push({
        tier: idx % 2 === 0 ? 'A' : 'B',
        angle: 'concept',
        type: 'choice',
        question: `關於國中自然「**${f.k}**」的核心觀念，下列敘述何者**完全正確**？`,
        options: [f.ok, ...pickedBads],
        answer: f.ok,
        explanation: `【${f.k}】正解：${f.ok}。`
      });
    });

    // 動態壓軸模板 1：單一概念深度除錯（A 級）
    SCIENCE_DYNAMIC_TEMPLATES[concept].push({
      templateId: `dsc_dbg_a_${concept.slice(0, 4)}`,
      tier: 'A',
      angle: 'reverse',
      gen() {
        const idx = Math.floor(Math.random() * facts.length);
        const target = facts[idx];
        const oks = facts.filter((_, i) => i !== idx).sort(() => Math.random() - 0.5).slice(0, 3).map(x => x.ok);
        return {
          type: 'choice',
          question: `【自然觀念除錯】針對「${concept}」單元重點（重點檢核：**${target.k}**），下列四項敘述中哪一項是**錯誤**的？`,
          options: [target.bad, ...oks],
          answer: target.bad,
          explanation: `錯誤敘述為「${target.bad}」。正確觀念應為：${target.ok}。`
        };
      }
    });

    // 動態壓軸模板 2：雙概念同步整合判讀（S 級壓軸挑戰，確保私中 15/50/35 題池充沛！）
    SCIENCE_DYNAMIC_TEMPLATES[concept].push({
      templateId: `dsc_dual_s_${concept.slice(0, 4)}`,
      tier: 'S',
      angle: 'concept',
      gen() {
        const shuffled = facts.slice().sort(() => Math.random() - 0.5);
        const f1 = shuffled[0];
        const f2 = shuffled[1];
        const mode = Math.floor(Math.random() * 4);
        const s1 = (mode === 0 || mode === 1) ? f1.ok : f1.bad;
        const s2 = (mode === 0 || mode === 2) ? f2.ok : f2.bad;
        const ansMap = [
          '甲、乙兩項敘述皆正確',
          '僅甲敘述正確，乙敘述錯誤',
          '僅乙敘述正確，甲敘述錯誤',
          '甲、乙兩項敘述皆錯誤'
        ];
        return {
          type: 'choice',
          question: `【私中壓軸雙重判讀】針對「${f1.k}」與「${f2.k}」兩組科學敘述，請判斷下列甲、乙說法的正誤：\n甲：${s1}\n乙：${s2}`,
          options: ansMap.slice(),
          answer: ansMap[mode],
          explanation: `甲考點（${f1.k}）正解：${f1.ok}；乙考點（${f2.k}）正解：${f2.ok}。故選「${ansMap[mode]}」。`
        };
      }
    });

    // 動態壓軸模板 3：三選一高階情境推理（S 級）
    SCIENCE_DYNAMIC_TEMPLATES[concept].push({
      templateId: `dsc_adv_s_${concept.slice(0, 4)}`,
      tier: 'S',
      angle: 'context',
      gen() {
        const shuffled = facts.slice().sort(() => Math.random() - 0.5);
        const target = shuffled[0];
        const wrong1 = shuffled[1];
        const wrong2 = shuffled[2];
        const wrong3 = shuffled[3] || shuffled[1];
        return {
          type: 'choice',
          question: `【私中實驗探究壓軸】在「${concept}」評量中，老師要求同學從「${target.k}、${wrong1.k}、${wrong2.k}」等核心概念找出**唯一符合科學原理**的結論，應選下列何者？`,
          options: [target.ok, wrong1.bad, wrong2.bad, wrong3.bad !== wrong1.bad && wrong3.bad !== wrong2.bad ? wrong3.bad : `「${target.k}」在國中實驗條件下完全無法以科學規律解釋`],
          answer: target.ok,
          explanation: `唯一正確為【${target.k}】：${target.ok}。其餘選項皆違背科學原理。`
        };
      }
    });
  });

  // 為全六冊註冊自然科靜態與動態題庫
  ['七上', '七下', '八上', '八下', '九上', '九下'].forEach(semester => {
    const concepts = NS.getSemesterAllConcepts(semester, 'science');
    const staticList = [];
    const dynMap = {};

    concepts.forEach(c => {
      (SCIENCE_STATIC_BY_CONCEPT[c] || []).forEach((item, idx) => {
        staticList.push({
          id: `SSC-${semester}-${c.slice(0, 2)}-${idx}`,
          templateId: `ssc_${c}_${idx}`,
          subject: 'science',
          semester,
          conceptTag: c,
          ...item
        });
      });
      dynMap[c] = SCIENCE_DYNAMIC_TEMPLATES[c] || [];
    });

    NS.registerQuestionBank('science', semester, staticList, dynMap);
  });
})(window);
