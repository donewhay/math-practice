/**
 * ============================================================================
 * 國中「國文科」進階命題加強模組（七～九年級全六冊適用）
 * ============================================================================
 * 參照台灣會考與升學私中四大核心命題切角原創編製：
 *   1. 文言推敲與字義網絡（一字多義比對、虛詞邏輯、省略主語與指代還原）
 *   2. 《世說新語》精選原典閱讀題組（方正／雅量／言語／德行／任誕）
 *   3. 議題式閱讀與非連續性文本（規則表格、SVG 統計圖表、甲乙雙觀點對讀）
 *   4. 國學常識系統化與形近字大進擊（四部史書、先秦諸子、小說書法、時辰節慶、形近字組）
 */
(function (global) {
  'use strict';

  const NS = (global.MathPractice = global.MathPractice || {});
  const F = NS.MathFmt;

  /**
   * ============================================================================
   * 1. 《文言文推與敲》＆《圖示字義》：一字多義、虛詞功能、省略主語推敲
   * ============================================================================
   */
  const POLYSEMY_ITEMS = [
    {
      tier: 'A', char: '謝',
      q: '下列各句中「謝」字的意義，何組前後**完全相同**？',
      ans: '「謝」罪請罰 ／ 長跪而「謝」之曰',
      bad: [
        '花開花「謝」 ／ 閉門「謝」客',
        '多「謝」指教 ／ 敬「謝」不敏',
        '新陳代「謝」 ／ 鞠躬致「謝」'
      ],
      exp: '「謝罪」與「長跪而謝之」的「謝」皆指**道歉、認錯**。其餘：凋謝／拒絕；感謝／推辭；交替／感謝。'
    },
    {
      tier: 'A', char: '絕',
      q: '下列各句中的「絕」字，哪一個解釋為「**極、非常**」（副詞）？',
      ans: '率妻子邑人來此「絕」境（比對：奇山異水，天下獨「絕」→ 佛印「絕」類彌勒）',
      _cleanQ: true,
      qClean: '下列各句中的「絕」字，哪一個解釋為「**極、非常**」（程度副詞）？',
      ansClean: '佛印「絕」類彌勒（《核舟記》）',
      badClean: [
        '率妻子邑人來此「絕」境（《桃花源記》）',
        '空谷傳響，哀轉久「絕」（《水經注》）',
        '韋編三「絕」（《史記》）'
      ],
      exp: '「絕類彌勒」指極像彌勒佛（「絕」＝極、非常）；「絕境」為與世隔絕之地；「久絕」為消失斷絕；「韋編三絕」為斷裂。'
    },
    {
      tier: 'S', char: '適',
      q: '下列各句中「適」字的字義，哪一個解釋為「**剛好、恰好**」？',
      ans: '「適」逢其會',
      bad: [
        '無所「適」從',
        '削足「適」履',
        '女大當「適」'
      ],
      exp: '「適逢其會」的「適」為「剛好、恰好」；「無所適從」為前往／依循；「削足適履」為適合、配合；「女大當適」為女子出嫁。'
    },
    {
      tier: 'A', char: '素',
      q: '文言文中「素」字有多種引申義：如「可以調『素』琴」（《陋室銘》）與「吳廣『素』愛人」（《史記》），兩處「素」字的意思分別為何？',
      ans: '未加裝飾的、樸素的；向來、平素',
      bad: [
        '白色的絲織品；素食的',
        '向來、平素；白色的',
        '樸素的；本質要素'
      ],
      exp: '「素琴」指不加華麗裝飾的古琴；「素愛人」指平素、向來愛護部屬。'
    },
    {
      tier: 'S', char: '間',
      q: '比較「遂與外人『間』隔」（《桃花源記》）與「肉食者謀之，又何『間』焉」（《左傳》），兩句「間」字的讀音與意義分別為何？',
      ans: '皆讀 ㄐㄧㄢˋ；前者為「隔開」，後者為「參與、介入」',
      bad: [
        '皆讀 ㄐㄧㄢ；前者為「中間」，後者為「空間」',
        '前者讀 ㄐㄧㄢˋ（隔開）；後者讀 ㄐㄧㄢ（閒暇）',
        '皆讀 ㄐㄧㄢˋ；兩者皆解釋為「秘密、暗中」'
      ],
      exp: '「間隔」的「間」讀 ㄐㄧㄢˋ（隔絕）；「又何間焉」的「間」亦讀 ㄐㄧㄢˋ，指「參與、插手其間」。'
    },
    {
      tier: 'A', char: '期',
      q: '下列文句中「期」字的解釋，何者意為「**約定**」？',
      ans: '陳太丘與友「期」行，期日中',
      bad: [
        '不「期」而遇',
        '「期」年之後，雖欲言，無可進者',
        '眾望所「期」'
      ],
      exp: '「期行」指約定同行；「不期而遇」的「期」為預料；「期年」讀 ㄐㄧ ㄋㄧㄢˊ，指滿一年；「眾望所期」為期待。'
    }
  ].map(item => item._cleanQ ? { tier: item.tier, char: item.char, q: item.qClean, ans: item.ansClean, bad: item.badClean, exp: item.exp } : item);

  const FUNCTION_WORD_ITEMS = [
    {
      tier: 'A',
      q: '文言虛詞「而」字可表順接、轉折或修飾。下列哪一句中的「而」字表示**「轉折」（卻、但是）**？',
      ans: '出淤泥「而」不染（《愛蓮說》）',
      bad: [
        '學「而」時習之（《論語》）',
        '康肅笑「而」遣之（《賣油翁》）',
        '擇其善者「而」從之（《論語》）'
      ],
      exp: '「出淤泥而不染」前後語意對比轉折（卻不沾染汙穢）；「學而時習」與「擇其善者而從」為順接；「笑而遣之」表動作狀態修飾。'
    },
    {
      tier: 'S',
      q: '比較文言虛詞「以」字的用法，下列哪一句的「以」解釋為**「因為」**？',
      ans: '不「以」物喜，不「以」己悲（《岳陽樓記》）',
      bad: [
        '徐噴「以」煙（《兒時記趣》）',
        '「以」叢草為林（《兒時記趣》）',
        '醒能述「以」文者（《醉翁亭記》）'
      ],
      exp: '「不以物喜，不以己悲」意為不「因為」外物好壞與個人得失而喜悲；其餘「徐噴以煙」「述以文」為「用、拿」，「以……為……」為「把……當作……」。'
    },
    {
      tier: 'A',
      q: '文言虛詞「於」字用法多元，下列哪一句中的「於」字表示**「比較（比……更……）」**？',
      ans: '苛政猛「於」虎（《禮記》）',
      bad: [
        '舜發「於」畎畝之中（《孟子》）',
        '得之「於」人者太多（《謝天》引）',
        '己所不欲，勿施「於」人（《論語》）'
      ],
      exp: '「苛政猛於虎」意為嚴酷的政令**比**老虎更凶猛；「發於」「得之於」為「從、在」；「施於人」為「給、對」。'
    },
    {
      tier: 'S',
      q: '《推與敲》省略主語訓練：讀〈桃花源記〉「見漁人，乃大驚，問所從來。具答之。便要還家，設酒殺雞作食。」請問「**具答之**」與「**便要還家**」兩句省略的主詞分別是誰？',
      ans: '「具答之」主詞為漁人；「便要還家」主詞為桃花源中人',
      bad: [
        '兩句主詞皆為漁人',
        '兩句主詞皆為桃花源中人',
        '「具答之」主詞為太守；「便要還家」主詞為漁人'
      ],
      exp: '依前後對話邏輯：村人「問所從來」→（漁人）「具答之」→（村人）「便要（漁人）還家」，主詞交替轉換正是文言文閱讀推敲關鍵。'
    },
    {
      tier: 'S',
      q: '《推與敲》指代詞還原：「陳康肅公善射……嘗射於家圃，有賣油翁釋擔而立，睨『之』，久而不去。見『其』發矢十中八九，但微頷之。」兩處引號中的「之」與「其」皆指稱何人？',
      ans: '皆指稱陳康肅公（陳堯咨）',
      bad: [
        '皆指稱賣油翁',
        '前者指賣油翁，後者指陳康肅公',
        '前者指箭靶，後者指賣油翁'
      ],
      exp: '賣油翁放下擔子斜眼看「陳康肅公射箭」（之），看見「陳康肅公」（其）射箭十中八九，僅微微點頭。'
    },
    {
      tier: 'A',
      q: '文言虛詞「乃」字在「問今是何世，『乃』不知有漢」（《桃花源記》）句中，最恰當的語氣與解釋為何？',
      ans: '竟然、居然（表出乎意料的驚訝語氣）',
      bad: [
        '於是、就（表順接時間）',
        '你的（代詞）',
        '就是、原來是（表判斷）'
      ],
      exp: '桃花源人與外界隔絕太久，「竟然」連漢朝都不知道，「乃」在此表驚訝轉折。'
    }
  ];

  /**
   * ============================================================================
   * 2. 《世說新語》精選原典閱讀題組（5 則名篇 × 每則 2～3 題）
   * ============================================================================
   */
  const SHISHUO_GROUPS = [
    {
      groupId: 'CH-SS-01',
      semesters: ['七上', '七下', '八上'],
      passageTitle: '《世說新語・方正》〈陳太丘與友期行〉',
      passage: '陳太丘與友期行，期日中。過中不至，太丘舍去，去後乃至。元方時年七歲，門外戲。客問元方：「尊君在不？」答曰：「待君久不至，已去。」友人便怒曰：「非人哉！與人期行，相委而去。」元方曰：「君與家君期日中。日中不至，則是無信；對子罵父，則是無禮。」友人慚，下車引之。元方入門不顧。',
      questions: [
        {
          id: 'CH-SS-01-Q1', tier: 'B', angle: 'context', groupOrder: 1,
          question: '元方指出父親友人犯了「無信」與「無禮」兩項過錯，分別對應友人的哪兩種行為？',
          options: [
            '約定正午卻遲到未至（無信）；當著兒子面前辱罵其父（無禮）',
            '未先寫信通知改期（無信）；沒有送見面禮給元方（無禮）',
            '不等友人就先行離去（無信）；進門卻不回頭打招呼（無禮）',
            '忘記帶禮物赴約（無信）；下車強行拉扯元方衣袖（無禮）'
          ],
          answer: '約定正午卻遲到未至（無信）；當著兒子面前辱罵其父（無禮）',
          explanation: '「日中不至，則是無信；對子罵父，則是無禮」，條理分明、直指核心。'
        },
        {
          id: 'CH-SS-01-Q2', tier: 'A', angle: 'concept', groupOrder: 2,
          question: '文中「與人期行，相**委**而去」與「元方入門不**顧**」中的「委」與「顧」，解釋正確者為何？',
          options: ['捨棄、丟下；回頭看', '委託；照顧', '委屈；顧慮', '推託；拜訪'],
          answer: '捨棄、丟下；回頭看',
          explanation: '「相委而去」指丟下我獨自離開；「不顧」指頭也不回地走進家門，顯見七歲元方方正有骨氣。'
        },
        {
          id: 'CH-SS-01-Q3', tier: 'S', angle: 'concept', groupOrder: 3,
          question: '文中對話出現「尊君」與「家君」兩個稱謂，下列關於兩人謙敬稱謂的判讀何者**正確**？',
          options: [
            '「尊君」是友人對元方父親的敬稱；「家君」是元方對自己父親的謙稱',
            '「尊君」是元方自稱父親；「家君」是友人稱呼自己的父親',
            '兩者皆是對對方父親的尊稱',
            '「家君」是指家中的長兄，非指父親'
          ],
          answer: '「尊君」是友人對元方父親的敬稱；「家君」是元方對自己父親的謙稱',
          explanation: '客問「尊君在不（在不在）」用敬稱；元方答「君與家君期日中」對自家父親用謙稱「家君」。'
        }
      ]
    },
    {
      groupId: 'CH-SS-02',
      semesters: ['七上', '七下', '八上'],
      passageTitle: '《世說新語・雅量》〈王戎不取道旁李〉',
      passage: '王戎七歲，嘗與諸小兒遊。看道邊李樹多子折枝，諸兒競走取之，唯戎不動。人問之，答曰：「樹在道邊而多子，此必苦李。」取之，信然。',
      questions: [
        {
          id: 'CH-SS-02-Q1', tier: 'B', angle: 'context', groupOrder: 1,
          question: '王戎年僅七歲便斷言道旁結實纍纍的李樹「此必苦李」，這主要是運用了哪一種推理方式？',
          options: [
            '反面推論：若李子甜美，長在路旁早就被路人摘光，不可能還多到壓彎樹枝',
            '親口品嘗：他之前曾偷偷摘過一顆發現味道苦澀',
            '迷信傳說：路旁生長的果樹依習俗一律不可採摘',
            '觀察葉色：他由葉片枯黃判斷果實尚未成熟'
          ],
          answer: '反面推論：若李子甜美，長在路旁早就被路人摘光，不可能還多到壓彎樹枝',
          explanation: '王戎從「位於路旁」與「果實滿枝」兩個矛盾線索逆向推斷，展現敏銳觀察力與邏輯思辨。'
        },
        {
          id: 'CH-SS-02-Q2', tier: 'A', angle: 'concept', groupOrder: 2,
          question: '文末「取之，**信然**」的「信然」與前句「諸兒競**走**取之」的「走」，解釋皆正確者為何？',
          options: ['果然如此；奔跑', '寫信告知；慢走', '誠實可靠；離開', '相信自然；爬上'],
          answer: '果然如此；奔跑',
          explanation: '「信」＝的確、確實，「信然」即果然如此；「走」為古今異義，意為「奔跑」。'
        }
      ]
    },
    {
      groupId: 'CH-SS-03',
      semesters: ['七下', '八上', '八下', '九上'],
      passageTitle: '《世說新語・言語》〈小時了了，大未必佳〉',
      passage: '孔文舉（孔融）年十歲，隨父到洛。時李元禮有盛名，為司隸校尉。詣門者，皆俊才清稱及中表親戚乃通。文舉至門，謂吏曰：「我是李府君親。」既通，前坐。元禮問曰：「君與僕有何親？」對曰：「昔先君仲尼與君先人伯陽有師資之尊，是僕與君奕世為通好也。」元禮及賓客莫不奇之。太中大夫陳韙後至，人以其語語之，韙曰：「小時了了，大未必佳。」文舉曰：「想君小時，必當了了。」韙大踧踖。',
      questions: [
        {
          id: 'CH-SS-03-Q1', tier: 'A', angle: 'context', groupOrder: 1,
          question: '陳韙出言酸諷「小時了了，大未必佳」，孔融妙答「想君小時，必當了了」，使陳韙「大踧踖（極度窘迫不安）」。孔融這句話的**言外之意**為何？',
          options: [
            '順著對方的邏輯反諷：既然您長大後表現平庸，可見您小時候一定非常聰明',
            '真誠稱讚陳韙從小到大一直都是傑出的天才',
            '自謙自己小時候不夠聰明，希望向陳韙拜師',
            '指出陳韙記錯了孔子的師承典故'
          ],
          answer: '順著對方的邏輯反諷：既然您長大後表現平庸，可見您小時候一定非常聰明',
          explanation: '以子之矛攻子之盾：利用對方「小時聰明→長大未必佳」的前提，反推對方如今「不佳」故小時「必當了了」，機智反將一軍。'
        },
        {
          id: 'CH-SS-03-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: '文中「人以其語**語**之」的兩個「語」字，讀音與詞性分別為何？',
          options: [
            '前者讀 ㄩˇ（名詞，話語）；後者讀 ㄩˋ（動詞，告訴）',
            '兩者皆讀 ㄩˇ，皆作名詞「話語」',
            '前者讀 ㄩˋ（動詞，談論）；後者讀 ㄩˇ（名詞，語言）',
            '兩者皆讀 ㄩˋ，皆作動詞「告訴」'
          ],
          answer: '前者讀 ㄩˇ（名詞，話語）；後者讀 ㄩˋ（動詞，告訴）',
          explanation: '「以其語（ㄩˇ，他的話）語（ㄩˋ，告訴）之（陳韙）」，為文言文同字異音轉品高頻考點。'
        }
      ]
    },
    {
      groupId: 'CH-SS-04',
      semesters: ['八上', '八下', '九上', '九下'],
      passageTitle: '《世說新語・德行》〈管寧割席〉',
      passage: '管寧、華歆共園中鋤菜，見地有片金，管揮鋤與瓦石不異，華捉而擲去之。又嘗同席讀書，有乘軒冕過門者，寧讀如故，歆廢書出看。寧割席分坐，曰：「子非吾友也。」',
      questions: [
        {
          id: 'CH-SS-04-Q1', tier: 'A', angle: 'context', groupOrder: 1,
          question: '文中寫華歆看見金片時「捉而擲去之」（撿起來再丟掉），並未真的占為己有，為何管寧後來仍決意「割席分坐」？',
          options: [
            '華歆撿起又丟掉已顯露對財物的動心，後又輟學追看權貴車馬，兩人志趣與修養截然不同',
            '華歆隨手亂丟金片造成菜園環境髒亂',
            '管寧認為華歆沒有把金片平分給自己',
            '兩人因為讀書座位太過擁擠而發生爭執'
          ],
          answer: '華歆撿起又丟掉已顯露對財物的動心，後又輟學追看權貴車馬，兩人志趣與修養截然不同',
          explanation: '「與瓦石不異」是全然不動心；「捉而擲去」與「廢書出看」顯出華歆內心仍羨慕富貴權勢，道不同不相為謀。'
        },
        {
          id: 'CH-SS-04-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: '文中「有乘**軒冕**過門者」的「軒冕」運用了借代修辭，在古文中用來借代何種身分或事物？',
          options: ['顯貴的官位、達官貴人', '販售書籍的商販', '務農耕作的百姓', '隱居山林的高士'],
          answer: '顯貴的官位、達官貴人',
          explanation: '「軒」為古代大夫以上乘坐的車子，「冕」為禮冠，合稱「軒冕」借代高官顯貴。'
        }
      ]
    },
    {
      groupId: 'CH-SS-05',
      semesters: ['八下', '九上', '九下'],
      passageTitle: '《世說新語・任誕》〈王子猷雪夜訪戴〉',
      passage: '王子猷居山陰，夜大雪，眠覺，開室，命酌酒。四望皎然，因起仿徨，詠左思〈招隱詩〉。忽憶戴安道，時戴在剡，即便夜乘小船就之。經宿方至，造門不前而返。人問其故，王曰：「吾本乘興而行，興盡而返，何必見戴？」',
      questions: [
        {
          id: 'CH-SS-05-Q1', tier: 'A', angle: 'context', groupOrder: 1,
          question: '王子猷乘小船花了一整夜抵達好友戴安道家門口，卻「造門不前而返」，這展現了魏晉名士哪一種人生態度？',
          options: [
            '重過程之興致與隨性灑脫，不拘泥於世俗形式與結果',
            '性格孤僻反覆，與戴安道其實早已絕交',
            '因為天亮太冷害怕進門打擾對方休息',
            '忘記攜帶見面禮而臨時折返'
          ],
          answer: '重過程之興致與隨性灑脫，不拘泥於世俗形式與結果',
          explanation: '「乘興而行，興盡而返」是魏晉任誕名士率真自然、重視當下心境體驗的經典寫照。'
        },
        {
          id: 'CH-SS-05-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: '文末「何必見戴？」的修辭與語氣判讀，下列何者**正確**？',
          options: [
            '屬於設問中的「激問」（反詰語氣），意謂「何必一定要見到戴安道呢？（不必見）」',
            '屬於「懸問」，王子猷自己也不確定該不該進去見面',
            '屬於「祈使語氣」，要求僕人下次一定要安排見面',
            '屬於「提問」，後文隨即給出見面的理由'
          ],
          answer: '屬於設問中的「激問」（反詰語氣），意謂「何必一定要見到戴安道呢？（不必見）」',
          explanation: '問而不答且答案在問題反面（不必非見不可），屬於激問與反詰語氣。'
        }
      ]
    }
  ];

  /**
   * ============================================================================
   * 3. 《康軒素養王》＆《閱讀素養 1+2》：非連續性文本（表格／SVG圖表）＆雙文本議題對讀
   * ============================================================================
   */
  const LITERACY_GROUPS = [
    {
      groupId: 'CH-LIT-01',
      semesters: ['七上', '七下', '八上', '八下', '九上', '九下'],
      passageTitle: '非連續性文本素養題組〈高鐵早鳥優惠與退票須知表〉',
      passage: '請閱讀下方「臺灣高鐵早鳥票購票與退票規範摘要表」，回答下列問題：',
      passageVisual: `<table class="w-full text-xs border-collapse border border-slate-300 bg-white">
        <thead>
          <tr class="bg-indigo-50 text-slate-800">
            <th class="border border-slate-300 px-2.5 py-1.5 text-left">項目</th>
            <th class="border border-slate-300 px-2.5 py-1.5 text-left">適用條件與規則</th>
            <th class="border border-slate-300 px-2.5 py-1.5 text-left">備註／例外限制</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="border border-slate-300 px-2.5 py-1.5 font-semibold">早鳥折扣</td>
            <td class="border border-slate-300 px-2.5 py-1.5">最晚於發車前 5 日（含）訂購，依限量席次享 65 折、8 折或 9 折。</td>
            <td class="border border-slate-300 px-2.5 py-1.5">須「記名購票」，乘車時應攜帶身分證明文件備查。</td>
          </tr>
          <tr class="bg-slate-50/70">
            <td class="border border-slate-300 px-2.5 py-1.5 font-semibold">變更車次</td>
            <td class="border border-slate-300 px-2.5 py-1.5">發車前 30 分鐘前可辦理變更，首次免手續費。</td>
            <td class="border border-slate-300 px-2.5 py-1.5">若於發車前 4 日內才變更車次，**不再享有原早鳥折扣**，須補原價差額。</td>
          </tr>
          <tr>
            <td class="border border-slate-300 px-2.5 py-1.5 font-semibold">辦理退票</td>
            <td class="border border-slate-300 px-2.5 py-1.5">發車前 30 分鐘前辦理退票，每張酌收手續費 20 元。</td>
            <td class="border border-slate-300 px-2.5 py-1.5">逾發車前 30 分鐘未退票者，該車票視同作廢不得退費。</td>
          </tr>
        </tbody>
      </table>`,
      questions: [
        {
          id: 'CH-LIT-01-Q1', tier: 'B', angle: 'context', groupOrder: 1,
          question: '小華在 10 月 1 日買到一張 10 月 20 日發車的 65 折早鳥票（原價 1,000 元）。若他在 **10 月 18 日**臨時想改搭隔天車次，依表規定會發生什麼情形？',
          options: [
            '雖免收變更手續費，但因在發車前 4 日內變更，須補齊 350 元原價差額',
            '可直接免費換票且繼續保留 65 折早鳥優惠',
            '因為超過 5 日限制，完全無法辦理變更也無法退票',
            '只需付 20 元手續費即可保留 65 折優惠'
          ],
          answer: '雖免收變更手續費，但因在發車前 4 日內變更，須補齊 350 元原價差額',
          explanation: '10/18 距離 10/20 發車僅剩 2 日（屬發車前 4 日內），依備註「不再享有原早鳥折扣，須補原價差額（1000 - 650 = 350 元）」。'
        },
        {
          id: 'CH-LIT-01-Q2', tier: 'A', angle: 'concept', groupOrder: 2,
          question: '依據表格資訊，下列哪一位旅客的認知或做法**符合規定**？',
          options: [
            '阿明買了記名早鳥票，搭車當天隨身攜帶健保卡或身分證備查',
            '小美在列車發車前 15 分鐘決定不搭了，趕到櫃檯花 20 元成功退票',
            '爸爸買了早鳥票但臨時有事，直接把車票轉送給鄰居阿姨使用',
            '只要在發車前 5 日內訂票，保證每一班車都能買到 65 折早鳥票'
          ],
          answer: '阿明買了記名早鳥票，搭車當天隨身攜帶健保卡或身分證備查',
          explanation: '早鳥票須記名且乘車備查證件；發車前 15 分鐘已逾 30 分鐘退票期限；記名票不可轉讓；早鳥為「限量席次」非保證 65 折。'
        }
      ]
    },
    {
      groupId: 'CH-LIT-02',
      semesters: ['七上', '七下', '八上', '八下', '九上', '九下'],
      passageTitle: '非連續性圖表素養題組〈某國中「校園減塑循環杯」推行前後調查〉',
      passage: '為減少校內一次性手搖飲料杯垃圾，育英中學自本學期起於福利社推動「免費借用循環杯（集滿 5 次折抵 10 元）」方案。下圖為學生會針對全校 400 位學生進行的「未借用循環杯主要原因」複選統計（單位：人數）：',
      passageVisual: `<svg viewBox="0 0 360 135" class="w-full max-w-md h-auto border border-slate-200 rounded-xl bg-white p-1">
        <text x="12" y="18" font-size="11" font-weight="bold" fill="#0f172a">學生未借用循環杯主要原因（人數）</text>
        <text x="12" y="42" font-size="10" fill="#334155">擔心清洗衛生問題</text>
        <rect x="120" y="31" width="180" height="14" rx="3" fill="#4f46e5"/>
        <text x="306" y="42" font-size="10" font-weight="bold" fill="#4f46e5">180人</text>

        <text x="12" y="67" font-size="10" fill="#334155">歸還地點太遠不便</text>
        <rect x="120" y="56" width="145" height="14" rx="3" fill="#0ea5e9"/>
        <text x="271" y="67" font-size="10" font-weight="bold" fill="#0284c7">145人</text>

        <text x="12" y="92" font-size="10" fill="#334155">不知道有折抵優惠</text>
        <rect x="120" y="81" width="90" height="14" rx="3" fill="#10b981"/>
        <text x="216" y="92" font-size="10" font-weight="bold" fill="#059669">90人</text>

        <text x="12" y="117" font-size="10" fill="#334155">已自備環保水壺</text>
        <rect x="120" y="106" width="65" height="14" rx="3" fill="#94a3b8"/>
        <text x="191" y="117" font-size="10" font-weight="bold" fill="#64748b">65人</text>
      </svg>`,
      questions: [
        {
          id: 'CH-LIT-02-Q1', tier: 'B', angle: 'context', groupOrder: 1,
          question: '依據調查圖表數據，學生會若想在短期內最有效提升循環杯借用率，**最優先**應該採取哪兩項改善措施？',
          options: [
            '公開高溫消毒檢驗流程以消除衛生疑慮，並在各棟教學大樓增設歸還箱',
            '強制沒收學生自備的環保水壺，改為全面使用循環杯',
            '取消集點折抵 10 元的優惠活動以節省經費',
            '將循環杯改為收費租借，提高購買門檻'
          ],
          answer: '公開高溫消毒檢驗流程以消除衛生疑慮，並在各棟教學大樓增設歸還箱',
          explanation: '前兩大阻力分別為「擔心清洗衛生（180人）」與「歸還地點太遠（145人）」，對症下藥最有效。'
        },
        {
          id: 'CH-LIT-02-Q2', tier: 'A', angle: 'concept', groupOrder: 2,
          question: '觀察四項原因的人數加總為 $180 + 145 + 90 + 65 = 480$ 人，為何超過全校受訪總人數 $400$ 人？',
          options: [
            '因為本問卷採「複選」方式，部分學生同時勾選了兩項以上的原因',
            '因為統計圖表計算錯誤，多算了 80 位校外人士',
            '因為每位學生都借用了超過一個循環杯',
            '因為已自備環保水壺的 65 人被重複計算了兩次'
          ],
          answer: '因為本問卷採「複選」方式，部分學生同時勾選了兩項以上的原因',
          explanation: '題幹明確標註為「複選統計」，複選題各選項人次加總大於受訪人數屬正常統計現象。'
        }
      ]
    },
    {
      groupId: 'CH-LIT-03',
      semesters: ['八上', '八下', '九上', '九下'],
      passageTitle: '議題式雙文本對讀〈中學生使用 AI 工具學習的兩面觀點〉',
      passage: '【甲文】\nAI 學習助教能針對學生不懂的數學步驟或英文文法提供即時一對一拆解，就像隨時在身旁的家教，能大幅縮小城鄉資源落差，讓害羞發問的學生也能安心反覆提問。重點不在禁止科技，而在教導學生如何精準提問。\n\n【乙文】\n若學生一遇到難題就直接把題目丟給 AI 產出完整解答與作文，大腦便跳過了最寶貴的「卡關與掙扎」階段。研究顯示，缺乏獨立思考與試錯過程所獲得的答案，往往過目即忘，長期下來反而削弱組織表達與解決未知問題的能力。',
      questions: [
        {
          id: 'CH-LIT-03-Q1', tier: 'A', angle: 'context', groupOrder: 1,
          question: '綜合比較甲、乙兩文的論點，下列敘述何者**最準確**？',
          options: [
            '甲文肯定 AI 作為即時提問與縮短落差的輔助價值；乙文警示過度依賴 AI 代勞會弱化獨立思考',
            '甲文主張全面以 AI 取代學校教師；乙文主張完全禁止校園使用任何電腦',
            '甲、乙兩文皆認為使用 AI 必然會導致學生成績退步',
            '乙文認為學生絕對不應該在學習過程中遇到卡關與掙扎'
          ],
          answer: '甲文肯定 AI 作為即時提問與縮短落差的輔助價值；乙文警示過度依賴 AI 代勞會弱化獨立思考',
          explanation: '甲文強調善用 AI 輔助提問、縮短城鄉落差；乙文提醒若跳過獨立思考直接抄解答，將削弱核心能力。'
        },
        {
          id: 'CH-LIT-03-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: '若想同時兼顧甲文的優點並避免乙文擔憂的弊端，下列哪一位學生的做法**最理想**？',
          options: [
            '先自己動筆演算並寫出思考瓶頸，再請 AI 給提示而非直接給答案，最後自己重寫訂正',
            '寫作文前直接請 AI 生成範文，一字不漏抄寫交給老師',
            '為了訓練獨立思考，遇到不會的題目永遠不查資料也不問任何人',
            '只在段考前一天才把整本講義拍照叫 AI 整理重點背誦'
          ],
          answer: '先自己動筆演算並寫出思考瓶頸，再請 AI 給提示而非直接給答案，最後自己重寫訂正',
          explanation: '保留「先獨立思考試錯（回應乙文）」，再利用 AI「精準提問獲取拆解引導（回應甲文）」，為最健康的自主學習閉環。'
        }
      ]
    }
  ];

  /**
   * ============================================================================
   * 4. 《會考制霸國中國文國學常識》＆《語文練習大進擊》形近字組
   * ============================================================================
   */
  const GUOXUE_MASTERY_ITEMS = [
    {
      tier: 'A',
      q: '關於中國古代重要史書的體例與作者配對，下列何者**完全正確**？',
      ans: '《史記》：司馬遷／紀傳體通史之祖',
      bad: [
        '《漢書》：班固／編年體通史',
        '《資治通鑑》：司馬光／紀傳體斷代史',
        '《左傳》：左丘明／紀傳體正史'
      ],
      exp: '《史記》為紀傳體通史；《漢書》為紀傳體斷代史之祖；《資治通鑑》為編年體通史；《左傳》為編年體史書。'
    },
    {
      tier: 'A',
      q: '先秦諸子百家中，主張「**兼愛、非攻、節用、尚賢**」，重視實踐與科學工藝的是哪一家學派？',
      ans: '墨家（墨子）',
      bad: ['道家（老莊）', '法家（韓非子）', '儒家（孔孟）'],
      exp: '墨家主張無差別的「兼愛」與反對侵略戰爭的「非攻」，反對厚葬久喪，提倡節儉實踐。'
    },
    {
      tier: 'S',
      q: '先秦諸子中，主張「**無為而治、順應自然、齊物逍遙**」，反對過多人為禮法束縛的是哪一家？',
      ans: '道家（老子、莊子）',
      bad: ['法家（韓非子）', '儒家（荀子）', '墨家（墨子）'],
      exp: '老莊道家推崇自然無為、清靜寡欲，視人為禮教制度為自然天性的束縛。'
    },
    {
      tier: 'A',
      q: '關於中國古典小說的流變與代表作配對，下列何者**錯誤**？',
      ans: '《聊齋誌異》：清代白話長篇諷刺章回小說',
      bad: [
        '《儒林外史》：清代吳敬梓所作，以白話諷刺科舉制度與讀書人醜態',
        '《三國演義》：元末明初羅貫中所作，為著名的歷史演義章回小說',
        '《世說新語》：南朝宋劉義慶召集門客編撰，屬文言筆記志人小說'
      ],
      exp: '蒲松齡《聊齋誌異》屬於清代「**文言短篇志怪小說**」，並非白話長篇章回小說。'
    },
    {
      tier: 'S',
      q: '關於漢字書法字體的演變順序與特徵，下列敘述何者**正確**？',
      ans: '演變脈絡為甲骨文 → 金文 → 小篆 → 隸書 → 楷書；「蠶頭燕尾、波磔分明」是隸書特色',
      bad: [
        '小篆出現於漢朝，字體方正平直、筆畫橫平豎直',
        '草書比楷書更早成為官方公文標準字體，工整易讀',
        '金文刻於龜甲獸骨上，是商朝占卜紀錄文字'
      ],
      exp: '甲骨文刻於龜甲獸骨；金文鑄於青銅器；秦統一文字為小篆（圓轉勻稱）；漢代流行隸書（蠶頭燕尾），奠定今文字基礎。'
    },
    {
      tier: 'A',
      q: '古代以十二地支計時（每時辰為現代 2 小時）。成語「半夜三更」與小說常見「午時三刻」大約分別對應現代哪一個時段？',
      ans: '半夜三更為子時（23:00～01:00）；午時為 11:00～13:00',
      bad: [
        '三更為亥時（21:00～23:00）；午時為 13:00～15:00',
        '三更為丑時（01:00～03:00）；午時為 09:00～11:00',
        '三更為戌時（19:00～21:00）；午時為 12:00～14:00'
      ],
      exp: '子時 23～01（三更）、丑 01～03（四更）、寅 03～05（五更）；午時為正午 11～13 點。'
    },
    {
      tier: 'B',
      q: '下列傳統節日與習俗詩句的配對，何者**完全正確**？',
      ans: '重陽節：遙知兄弟登高處，遍插茱萸少一人',
      bad: [
        '端午節：火樹銀花合，星橋鐵鎖開（賞花燈）',
        '中秋節：清明時節雨紛紛，路上行人欲斷魂',
        '元宵節：爆竹聲中一歲除，春風送暖入屠蘇'
      ],
      exp: '登高插茱萸為農曆九月初九重陽節；火樹銀花為元宵節；爆竹屠蘇為春節（元旦）。'
    },
    {
      tier: 'S',
      q: '「唐宋古文八大家」中，屬於唐代的是哪兩位文學家？',
      ans: '韓愈、柳宗元',
      bad: ['歐陽脩、蘇軾', '李白、杜甫', '王安石、曾鞏'],
      exp: '唐宋八大家為唐代「韓愈、柳宗元」＋宋代「歐陽脩、蘇洵、蘇軾、蘇轍、曾鞏、王安石」。'
    },
    {
      tier: 'A',
      q: '傳統「四書」是儒家最重要的經典合稱，包含下列哪四部著作？',
      ans: '《大學》、《中庸》、《論語》、《孟子》',
      bad: [
        '《詩經》、《尚書》、《禮記》、《易經》',
        '《論語》、《孟子》、《老子》、《莊子》',
        '《史記》、《漢書》、《後漢書》、《三國志》'
      ],
      exp: '南宋朱熹將《禮記》中的〈大學〉、〈中庸〉抽出，與《論語》、《孟子》合編為《四書章句集注》。'
    }
  ];

  // 《語文練習大進擊》形近字同音／異音四組比對庫
  const HOMOPHONE_COMPARE_SETS = [
    {
      tier: 'A',
      mode: 'same',
      q: '《形近字辨音大進擊》下列各組引號內的字，哪一組讀音**完全相同**？',
      ans: '「崛」起 ／ 挖「掘」 ／ 「倔」強',
      bad: [
        '「緋」聞 ／ 「誹」謗 ／ 「徘」徊',
        '「熾」熱 ／ 旗「幟」 ／ 編「織」',
        '「瞻」仰 ／ 「贍」養 ／ 「澹」泊'
      ],
      exp: '「崛、掘、倔」皆讀 **ㄐㄩㄝˊ**。其餘：ㄈㄟ／ㄈㄟˇ／ㄆㄞˊ；ㄔˋ／ㄓˋ／ㄓ；ㄓㄢ／ㄕㄢˋ／ㄉㄢˋ。'
    },
    {
      tier: 'S',
      mode: 'same',
      q: '《形近字辨音大進擊》下列各組引號內的字，哪一組讀音**完全相同**？',
      ans: '「裨」益 ／ 「庇」護 ／ 剛「愎」自用',
      bad: [
        '未雨綢「繆」 ／ 荒「謬」 ／ 殺「戮」',
        '「拮」据 ／ 「詰」問 ／ 狡「黠」',
        '「瀕」臨 ／ 「頻」繁 ／ 效「顰」'
      ],
      exp: '「裨、庇、愎」皆讀 **ㄅㄧˋ**。其餘：ㄇㄡˊ／ㄇㄧㄡˋ／ㄌㄨˋ；ㄐㄧㄝˊ／ㄐㄧㄝˊ／ㄒㄧㄚˊ；ㄅㄧㄣ／ㄆㄧㄣˊ／ㄆㄧㄣˊ。'
    },
    {
      tier: 'A',
      mode: 'diff',
      q: '《一字多音大進擊》下列各組「　」中的同一個字，哪一組前後讀音**完全不同**？',
      ans: '「稱」職 ／ 「稱」讚',
      bad: [
        '「勉」強 ／ 「勉」勵',
        '「省」悟 ／ 反「省」',
        '「供」應 ／ 提「供」'
      ],
      exp: '「稱職」的「稱」讀 ㄔㄣˋ（相合），「稱讚」的「稱」讀 ㄔㄥ；其餘各組皆為同音（ㄇㄧㄢˇ、ㄒㄧㄥˇ、ㄍㄨㄥ）。'
    },
    {
      tier: 'S',
      mode: 'diff',
      q: '《一字多音大進擊》下列各組「　」中的同一個字，哪一組前後讀音**完全不同**？',
      ans: '「模」樣 ／ 「模」範',
      bad: [
        '「載」重 ／ 滿「載」而歸',
        '「折」磨 ／ 百「折」不撓',
        '「累」積 ／ 日積月「累」'
      ],
      exp: '「模樣」的「模」讀 ㄇㄨˊ，「模範」讀 ㄇㄛˊ；其餘皆同音（ㄗㄞˋ、ㄓㄜˊ、ㄌㄟˇ）。'
    }
  ];

  // 構建附加動態模板
  const PLUS_DYNAMIC = {
    '文言文基礎與虛實詞': [
      {
        templateId: 'dch_plus_polysemy_a', tier: 'A', angle: 'concept',
        gen() {
          const item = F.pick(POLYSEMY_ITEMS);
          return { type: 'choice', question: item.q, options: [item.ans, ...item.bad], answer: item.ans, explanation: item.exp };
        }
      },
      {
        templateId: 'dch_plus_funcword_s', tier: 'S', angle: 'concept',
        gen() {
          const item = F.pick(FUNCTION_WORD_ITEMS);
          return { type: 'choice', question: item.q, options: [item.ans, ...item.bad], answer: item.ans, explanation: item.exp };
        }
      }
    ],
    '語文常識與書信題辭': [
      {
        templateId: 'dch_plus_guoxue_a', tier: 'A', angle: 'concept',
        gen() {
          const item = F.pick(GUOXUE_MASTERY_ITEMS);
          return { type: 'choice', question: item.q, options: [item.ans, ...item.bad], answer: item.ans, explanation: item.exp };
        }
      }
    ],
    '形音義與字詞辨識': [
      {
        templateId: 'dch_plus_homophone_s', tier: 'S', angle: 'concept',
        gen() {
          const item = F.pick(HOMOPHONE_COMPARE_SETS);
          return { type: 'choice', question: item.q, options: [item.ans, ...item.bad], answer: item.ans, explanation: item.exp };
        }
      },
      {
        templateId: 'dch_plus_typo_a', tier: 'A', angle: 'concept',
        gen() {
          const pairs = [
            { ok: '按部就班', bad: '按步就班', note: '「部」指門類次序，不可誤作「步」' },
            { ok: '再接再厲', bad: '再接再勵', note: '「厲」原指磨刀石，引申奮勉，不可作「勵」' },
            { ok: '美輪美奐', bad: '美侖美奐', note: '「輪」指高大、「奐」指眾多華麗，形容建築宏偉' },
            { ok: '迫不及待', bad: '迫不急待', note: '「及」指來得及，急切到來不及等待' },
            { ok: '名副其實', bad: '名符其實', note: '「副」指相稱符合，不可作「符」' },
            { ok: '一籌莫展', bad: '一愁莫展', note: '「籌」指計策辦法，一點計策也施展不開' },
            { ok: '川流不息', bad: '穿流不息', note: '「川」指河流，如河水般連綿不斷' },
            { ok: '無微不至', bad: '無微不致', note: '「至」指到達，細微處無不照顧周到' }
          ];
          const picked = [...pairs].sort(() => Math.random() - 0.5).slice(0, 4);
          const askCorrect = F.randInt(0, 1) === 0;
          if (askCorrect) {
            const target = picked[0];
            return {
              type: 'choice',
              question: `《形近別字辨析》下列四個成語中，何者用字**完全正確**（無錯別字）？`,
              options: [target.ok, picked[1].bad, picked[2].bad, picked[3].bad],
              answer: target.ok,
              explanation: `正確為「${target.ok}」（${target.note}）；其餘正確寫法應為「${picked[1].ok}」、「${picked[2].ok}」、「${picked[3].ok}」。`
            };
          }
          const target = picked[0];
          return {
            type: 'choice',
            question: `《形近別字除錯》在「${target.bad.slice(0, 2)}…」等四個常用成語中，何者含有**錯別字**？`,
            options: [target.bad, picked[1].ok, picked[2].ok, picked[3].ok],
            answer: target.bad,
            explanation: `「${target.bad}」應改為「${target.ok}」（${target.note}）。`
          };
        }
      }
    ]
  };

  // 將所有進階靜態題、世說新語原典題組與非連續性素養題組併入國文全六冊題庫
  ['七上', '七下', '八上', '八下', '九上', '九下'].forEach(semester => {
    const staticList = [];

    // 1. 世說新語精選原典閱讀題組（按學期適齡配置）
    SHISHUO_GROUPS.filter(g => g.semesters.includes(semester)).forEach(g => {
      g.questions.forEach(q => {
        staticList.push({
          id: `${q.id}-${semester}`,
          templateId: q.id,
          subject: 'chinese',
          semester,
          conceptTag: '文言文基礎與虛實詞',
          tier: q.tier,
          angle: q.angle,
          type: 'choice',
          groupId: `${g.groupId}-${semester}`,
          groupOrder: q.groupOrder,
          passageTitle: g.passageTitle,
          passage: g.passage,
          question: q.question,
          options: q.options,
          answer: q.answer,
          explanation: q.explanation
        });
      });
    });

    // 2. 非連續性文本與雙文本議題素養題組
    LITERACY_GROUPS.filter(g => g.semesters.includes(semester)).forEach(g => {
      g.questions.forEach(q => {
        staticList.push({
          id: `${q.id}-${semester}`,
          templateId: q.id,
          subject: 'chinese',
          semester,
          conceptTag: '閱讀題組與文意推論',
          tier: q.tier,
          angle: q.angle,
          type: 'choice',
          groupId: `${g.groupId}-${semester}`,
          groupOrder: q.groupOrder,
          passageTitle: g.passageTitle,
          passage: g.passage,
          passageVisual: g.passageVisual || null,
          question: q.question,
          options: q.options,
          answer: q.answer,
          explanation: q.explanation
        });
      });
    });

    // 3. 推與敲一字多義＆虛詞＆國學制霸＆形近字靜態題
    POLYSEMY_ITEMS.forEach((item, idx) => {
      staticList.push({
        id: `SCHP-PL-${semester}-${idx}`,
        templateId: `schp_pl_${idx}`,
        subject: 'chinese',
        semester,
        conceptTag: '文言文基礎與虛實詞',
        tier: item.tier,
        angle: 'concept',
        type: 'choice',
        question: item.q,
        options: [item.ans, ...item.bad],
        answer: item.ans,
        explanation: item.exp
      });
    });

    FUNCTION_WORD_ITEMS.forEach((item, idx) => {
      staticList.push({
        id: `SCHP-FW-${semester}-${idx}`,
        templateId: `schp_fw_${idx}`,
        subject: 'chinese',
        semester,
        conceptTag: '文言文基礎與虛實詞',
        tier: item.tier,
        angle: 'concept',
        type: 'choice',
        question: item.q,
        options: [item.ans, ...item.bad],
        answer: item.ans,
        explanation: item.exp
      });
    });

    GUOXUE_MASTERY_ITEMS.forEach((item, idx) => {
      staticList.push({
        id: `SCHP-GX-${semester}-${idx}`,
        templateId: `schp_gx_${idx}`,
        subject: 'chinese',
        semester,
        conceptTag: '語文常識與書信題辭',
        tier: item.tier,
        angle: 'concept',
        type: 'choice',
        question: item.q,
        options: [item.ans, ...item.bad],
        answer: item.ans,
        explanation: item.exp
      });
    });

    HOMOPHONE_COMPARE_SETS.forEach((item, idx) => {
      staticList.push({
        id: `SCHP-HM-${semester}-${idx}`,
        templateId: `schp_hm_${idx}`,
        subject: 'chinese',
        semester,
        conceptTag: '形音義與字詞辨識',
        tier: item.tier,
        angle: 'concept',
        type: 'choice',
        question: item.q,
        options: [item.ans, ...item.bad],
        answer: item.ans,
        explanation: item.exp
      });
    });

    NS.registerQuestionBank('chinese', semester, staticList, PLUS_DYNAMIC);
  });
})(window);
