/**
 * ============================================================================
 * 國中七～九年級「國文科」全六冊課綱對照、核心題庫與多切角動態生題引擎
 * ============================================================================
 * 涵蓋：字音字形、成語典故與誤用辨析、修辭與文法、語文與文化常識、
 *       文言文虛實詞與名篇賞析、以及文言／白話共讀閱讀題組（groupId + passage）
 */
(function (global) {
  'use strict';

  const NS = (global.MathPractice = global.MathPractice || {});
  const F = NS.MathFmt;

  function makeVersionScopes(exam1Units, exam1Concepts, exam2Units, exam2Concepts, exam3Units, exam3Concepts) {
    return {
      '康軒': {
        '第一次段考': { units: exam1Units[0], concepts: exam1Concepts },
        '第二次段考': { units: exam2Units[0], concepts: exam2Concepts },
        '第三次段考': { units: exam3Units[0], concepts: exam3Concepts }
      },
      '南一': {
        '第一次段考': { units: exam1Units[1] || exam1Units[0], concepts: exam1Concepts },
        '第二次段考': { units: exam2Units[1] || exam2Units[0], concepts: exam2Concepts },
        '第三次段考': { units: exam3Units[1] || exam3Units[0], concepts: exam3Concepts }
      },
      '翰林': {
        '第一次段考': { units: exam1Units[2] || exam1Units[0], concepts: exam1Concepts },
        '第二次段考': { units: exam2Units[2] || exam2Units[0], concepts: exam2Concepts },
        '第三次段考': { units: exam3Units[2] || exam3Units[0], concepts: exam3Concepts }
      }
    };
  }

  /**
   * 國文科七～九年級 108 課綱三版本對照
   */
  const CHINESE_CURRICULUM = {
    '七上': makeVersionScopes(
      ['第1～3課（夏夜、雅量、絕句選）、語文常識：工具書與標點', '第1～3課（夏夜、背影前導、近體詩選）、語文常識：字詞形音義', '第1～3課（夏夜、論語選、絕句選）、語文常識：修辭基礎'],
      ['形音義與字詞辨識', '修辭與句型文法', '古典詩詞與文意理解'],
      ['第4～6課（論語選、紙船印象、兒時記趣）、成語典故', '第4～6課（兒時記趣、論語選、記敘文選讀）、成語辨識', '第4～6課（紙船印象、兒時記趣、白話記敘選）、成語運用'],
      ['成語典故與語境運用', '文言文基礎與虛實詞', '閱讀題組與文意推論'],
      ['第7～10課（賣油翁、音樂家與職籃巨星、應用文基礎）', '第7～10課（賣油翁、抒情散文選、語文常識書信）', '第7～10課（寓言選、散文選讀、書信與便條常識）'],
      ['語文常識與書信題辭', '文言文基礎與虛實詞', '成語典故與語境運用']
    ),
    '七下': makeVersionScopes(
      ['第1～3課（背影、謝天、五柳先生傳）、語文常識：詞性與結構', '第1～3課（背影、五柳先生傳、散文選）、語文常識：詞類辨析', '第1～3課（謝天、五柳先生傳、絕句律詩）、對聯與節慶'],
      ['形音義與字詞辨識', '修辭與句型文法', '文言文基礎與虛實詞'],
      ['第4～6課（木蘭詩、律詩選、生命中的大石頭）、古典意象', '第4～6課（木蘭詩、古典詩詞選、白話記敘）、成語辨誤', '第4～6課（律詩選、木蘭詩、散文閱讀）、語病修訂'],
      ['古典詩詞與文意理解', '成語典故與語境運用', '閱讀題組與文意推論'],
      ['第7～10課（世說新語選、張釋之執法、對聯與題辭）', '第7～10課（世說新語、史傳文言選、應用文題辭）', '第7～10課（張釋之執法、世說新語、語文綜合常識）'],
      ['文言文基礎與虛實詞', '語文常識與書信題辭', '修辭與句型文法']
    ),
    '八上': makeVersionScopes(
      ['第1～3課（古詩選、田園之秋選、愛蓮說）、修辭深化', '第1～3課（古詩十九首選、愛蓮說、自然散文）、字形辨識', '第1～3課（愛蓮說、古詩樂府選、寫景散文）、修辭賞析'],
      ['形音義與字詞辨識', '古典詩詞與文意理解', '修辭與句型文法'],
      ['第4～6課（記承天夜遊、張釋之執法／史傳、成語語境）', '第4～6課（記承天夜遊、陋室銘、成語辨析與閱讀）', '第4～6課（陋室銘、記承天夜遊、說明文與科普閱讀）'],
      ['文言文基礎與虛實詞', '成語典故與語境運用', '閱讀題組與文意推論'],
      ['第7～10課（鳥、空城計、語文常識：書信柬帖與稱謂）', '第7～10課（空城計、古典小說選、應用文柬帖稱謂）', '第7～10課（三國演義選、散文名篇、書信題辭與謙敬詞）'],
      ['語文常識與書信題辭', '閱讀題組與文意推論', '形音義與字詞辨識']
    ),
    '八下': makeVersionScopes(
      ['第1～3課（元曲選、聲音鐘、桃花源記）、韻文比較', '第1～3課（桃花源記、元曲選、生活散文）、文言句式', '第1～3課（元曲選、桃花源記、寫人記事）、詞曲常識'],
      ['古典詩詞與文意理解', '文言文基礎與虛實詞', '形音義與字詞辨識'],
      ['第4～6課（生於憂患死於安樂、范進中舉／小說、成語辨誤）', '第4～6課（孟子選、儒林外史選、成語近義辨析）', '第4～6課（生於憂患、小說選讀、修辭與語氣判讀）'],
      ['成語典故與語境運用', '閱讀題組與文意推論', '修辭與句型文法'],
      ['第7～10課（史記選、與宋元思書、六書造字與語文常識）', '第7～10課（史記列傳選、駢散文言、六書與漢字演變）', '第7～10課（與宋元思書、史記選、漢字六書與應用文）'],
      ['文言文基礎與虛實詞', '語文常識與書信題辭', '成語典故與語境運用']
    ),
    '九上': makeVersionScopes(
      ['第1～3課（宋詞選、出師表、新詩賞析）、會考高頻字音字形', '第1～3課（出師表、宋詞名篇、現代詩文）、文言實虛詞', '第1～3課（宋詞選、出師表、散文意象）、形音義總檢'],
      ['形音義與字詞辨識', '古典詩詞與文意理解', '文言文基礎與虛實詞'],
      ['第4～6課（岳陽樓記、劉姥姥進大觀園、成語與文化常識）', '第4～6課（岳陽樓記、紅樓夢選、成語精準運用）', '第4～6課（古典章回小說、唐宋古文、成語與修辭綜合）'],
      ['成語典故與語境運用', '閱讀題組與文意推論', '修辭與句型文法'],
      ['第7～10課（醉翁亭記、湖心亭看雪、語病修訂與語文常識）', '第7～10課（醉翁亭記、明清小品文、文化禮俗常識）', '第7～10課（明清小品、唐宋散文、應用文與語法綜合）'],
      ['語文常識與書信題辭', '文言文基礎與虛實詞', '閱讀題組與文意推論']
    ),
    '九下': makeVersionScopes(
      ['九下單元一：會考高頻形音義、韻文格律與文學史脈絡', '九下單元一：字詞總複習、唐詩宋詞元曲流變與賞析', '九下單元一：形音義精選、古典韻文比較與閱讀素養'],
      ['形音義與字詞辨識', '古典詩詞與文意理解', '閱讀題組與文意推論'],
      ['九下單元二：成語俗諺、語法語病與邏輯推論', '九下單元二：成語辨誤、句型修辭與思辨閱讀', '九下單元二：語詞運用、修辭文法與跨文本分析'],
      ['成語典故與語境運用', '修辭與句型文法', '閱讀題組與文意推論'],
      ['九下單元三：國學常識與六書、會考文言文素養總演練', '九下單元三：漢字文化常識、先秦兩漢唐宋文言綜合', '九下單元三：應用文與國學總覽、文言白話跨文本閱讀'],
      ['語文常識與書信題辭', '文言文基礎與虛實詞', '閱讀題組與文意推論']
    )
  };

  NS.registerSubjectCurriculum('chinese', CHINESE_CURRICULUM);

  /**
   * ============================================================================
   * 核心高品質國文語料庫（涵蓋國中七～九年級與台北升學私中段考高頻考點）
   * ============================================================================
   */
  // 1. 形音義／字音字形精選題庫（含正解、常見誤讀／誤寫與解析）
  const CHAR_SOUND_ITEMS = [
    { tier: 'B', word: '「拮」据', correct: 'ㄐㄧㄝˊ', wrong: ['ㄐㄧˊ', 'ㄐㄧㄝˇ', 'ㄐㄩˊ'], note: '「拮据」讀作 ㄐㄧㄝˊ ㄐㄩ，形容經濟窘迫、手頭緊。' },
    { tier: 'B', word: '「裨」益', correct: 'ㄅㄧˋ', wrong: ['ㄅㄟ', 'ㄆㄧˊ', 'ㄅㄧˇ'], note: '「裨益」讀作 ㄅㄧˋ ㄧˋ，指益處、幫助；「稗官野史」的「稗」才讀 ㄅㄞˋ。' },
    { tier: 'A', word: '「舐」犢情深', correct: 'ㄕˋ', wrong: ['ㄊㄧㄢˇ', 'ㄉㄧˇ', 'ㄓˇ'], note: '「舐」讀作 ㄕˋ，指舔；比喻父母疼愛子女之深情。' },
    { tier: 'A', word: '剛「愎」自用', correct: 'ㄅㄧˋ', wrong: ['ㄈㄨˋ', 'ㄈㄨˇ', 'ㄅㄧˇ'], note: '「愎」讀作 ㄅㄧˋ，形容固執己見、不願聽從他人勸告。' },
    { tier: 'A', word: '大放「厥」詞', correct: 'ㄐㄩㄝˊ', wrong: ['ㄑㄩㄝˋ', 'ㄐㄩㄝˋ', 'ㄐㄩㄢˇ'], note: '「厥」讀作 ㄐㄩㄝˊ，指其、他的；大放厥詞現多貶指誇張胡說。' },
    { tier: 'B', word: '「膾」炙人口', correct: 'ㄎㄨㄞˋ', wrong: ['ㄏㄨㄟˋ', 'ㄍㄨㄟˋ', 'ㄎㄨㄟˋ'], note: '「膾」讀作 ㄎㄨㄞˋ，切細的肉；比喻詩文或事物廣受大眾讚賞傳誦。' },
    { tier: 'B', word: '未雨綢「繆」', correct: 'ㄇㄡˊ', wrong: ['ㄇㄧㄡˋ', 'ㄇㄧㄠˋ', 'ㄇㄨˋ'], note: '「綢繆」讀作 ㄔㄡˊ ㄇㄡˊ，事前修繕準備；「荒謬」的「謬」才讀 ㄇㄧㄡˋ。' },
    { tier: 'S', word: '相形見「絀」', correct: 'ㄔㄨˋ', wrong: ['ㄓㄨㄛˊ', 'ㄑㄩ', 'ㄓㄨㄛ'], note: '「絀」讀作 ㄔㄨˋ，不足；相較之下顯出欠缺不如之處。' },
    { tier: 'A', word: '「鍥」而不捨', correct: 'ㄑㄧㄝˋ', wrong: ['ㄑㄧˋ', 'ㄐㄧㄝˊ', 'ㄒㄧㄝˋ'], note: '「鍥」讀作 ㄑㄧㄝˋ，雕刻；比喻堅持不懈、有恆心。' },
    { tier: 'A', word: '趨之若「鶩」', correct: 'ㄨˋ', wrong: ['ㄇㄠˋ', 'ㄇㄨˋ', 'ㄨˇ'], note: '「鶩」讀作 ㄨˋ，野鴨；形容許多人爭先恐後地追逐某事物（多含貶義）。' },
    { tier: 'S', word: '「瞠」目結舌', correct: 'ㄔㄥ', wrong: ['ㄊㄤˊ', 'ㄊㄤˇ', 'ㄔㄥˊ'], note: '「瞠」讀作 ㄔㄥ，瞪大眼睛，形容驚訝得說不出話來。' },
    { tier: 'S', word: '「怙」惡不悛', correct: 'ㄏㄨˋ', wrong: ['ㄍㄨˇ', 'ㄍㄨ', 'ㄎㄨ'], note: '「怙惡不悛」讀作 ㄏㄨˋ ㄜˋ ㄅㄨˋ ㄑㄩㄢ，形容堅持作惡、不知悔改。' },
    { tier: 'S', word: '「胼」手胝足', correct: 'ㄆㄧㄢˊ', wrong: ['ㄅㄧㄥˋ', 'ㄆㄧㄥˊ', 'ㄅㄧㄢˋ'], note: '「胼手胝足」讀作 ㄆㄧㄢˊ ㄕㄡˇ ㄓ ㄗㄨˊ，形容辛勤勞動、手腳長滿厚繭。' },
    { tier: 'B', word: '垂「涎」三尺', correct: 'ㄒㄧㄢˊ', wrong: ['ㄧㄢˊ', 'ㄧㄢˋ', 'ㄉㄢˋ'], note: '「涎」讀作 ㄒㄧㄢˊ，口水；形容極度貪饞或羨慕。' },
    { tier: 'A', word: '既往不「咎」', correct: 'ㄐㄧㄡˋ', wrong: ['ㄐㄧㄡˇ', 'ㄐㄧㄡ', 'ㄍㄨㄟ'], note: '「咎」讀作 ㄐㄧㄡˋ，責怪、過失；指不再追究過去的錯誤。' },
    { tier: 'S', word: '不落「窠」臼', correct: 'ㄎㄜ', wrong: ['ㄔㄠˊ', 'ㄍㄨㄛˇ', 'ㄎㄨㄛˋ'], note: '「窠臼」讀作 ㄎㄜ ㄐㄧㄡˋ，指陳舊的格式或老套。' },
    { tier: 'B', word: '按「捺」不住', correct: 'ㄋㄚˋ', wrong: ['ㄋㄞˋ', 'ㄋㄚˇ', 'ㄋㄞˇ'], note: '「按捺」讀作 ㄢˋ ㄋㄚˋ，壓抑忍耐（注意勿寫成「按耐」）。' },
    { tier: 'A', word: '針「砭」時弊', correct: 'ㄅㄧㄢ', wrong: ['ㄅㄧㄢˇ', 'ㄈㄚˊ', 'ㄅㄧㄢˋ'], note: '「砭」讀作 ㄅㄧㄢ，古代治病的石針；比喻切中要害地指出錯誤並加以規勸。' },
    { tier: 'C', word: '「瞻」仰遺容', correct: 'ㄓㄢ', wrong: ['ㄕㄢˋ', 'ㄉㄢ', 'ㄓㄢˇ'], note: '「瞻」讀作 ㄓㄢ，恭敬地仰望；「贍養」的「贍」讀 ㄕㄢˋ。' },
    { tier: 'C', word: '「揠」苗助長', correct: 'ㄧㄚˋ', wrong: ['ㄧㄢˇ', 'ㄧㄢˋ', 'ㄨㄛˋ'], note: '「揠」讀作 ㄧㄚˋ，拔起；比喻違反規律急於求成，反而壞事。' }
  ];

  const CHAR_TYPO_ITEMS = [
    { tier: 'B', right: '再接再厲', wrong: '再接再勵', rightChar: '厲', wrongChar: '勵', note: '「厲」指磨礪、振作精神，不可寫成鼓勵的「勵」。' },
    { tier: 'B', right: '迫不及待', wrong: '迫不急待', rightChar: '及', wrongChar: '急', note: '「不及」指來不及等待，不可寫成「急」。' },
    { tier: 'A', right: '一籌莫展', wrong: '一愁莫展', rightChar: '籌', wrongChar: '愁', note: '「籌」指計策、辦法，一點計策也施展不出來，不可寫成「愁」。' },
    { tier: 'A', right: '墨守成規', wrong: '默守成規', rightChar: '墨', wrongChar: '默', note: '典出墨子善守城，故為「墨守」，不可寫成「默守」。' },
    { tier: 'B', right: '按部就班', wrong: '按步就班', rightChar: '部', wrongChar: '步', note: '「部」指門類、步驟次序，不可寫成「步」。' },
    { tier: 'A', right: '川流不息', wrong: '穿流不息', rightChar: '川', wrongChar: '穿', note: '像河川流水一樣連綿不絕，故作「川」流不息。' },
    { tier: 'S', right: '針砭時弊', wrong: '針貶時弊', rightChar: '砭', wrongChar: '貶', note: '「砭」為石針（石字旁），切勿誤寫成貝字旁的「貶」。' },
    { tier: 'A', right: '走投無路', wrong: '走頭無路', rightChar: '投', wrongChar: '頭', note: '「投」指投奔，無處可投奔，不可寫成「頭」。' },
    { tier: 'S', right: '磬竹難書', wrong: '罄竹難書', _swap: true, rightFixed: '罄竹難書', wrongFixed: '磬竹難書', rightChar: '罄', wrongChar: '磬', note: '「罄」（缶部）指用盡；「磬」（石部）是樂器，應為「罄竹難書」。' },
    { tier: 'B', right: '金榜題名', wrong: '金榜提命', rightChar: '題', wrongChar: '提', note: '在榜單上「題」寫姓名，不可寫成「提」。' },
    { tier: 'A', right: '破釜沉舟', wrong: '破斧沉舟', rightChar: '釜', wrongChar: '斧', note: '「釜」是古代鍋子，砸破飯鍋表示決心，不可寫成斧頭的「斧」。' },
    { tier: 'S', right: '出類拔萃', wrong: '出類拔粹', rightChar: '萃', wrongChar: '粹', note: '「萃」（艸部）指聚集、草叢中拔出，不可寫成米部的「粹」。' },
    { tier: 'B', right: '名副其實', wrong: '名符其實', rightChar: '副', wrongChar: '符', note: '「副」指相稱、相符，標準寫法為「名副其實」。' },
    { tier: 'A', right: '挺而走險', wrong: '鋌而走險', _swap: true, rightFixed: '鋌而走險', wrongFixed: '挺而走險', rightChar: '鋌', wrongChar: '挺', note: '「鋌」（金部）指疾走貌，比喻走投無路而冒險，應寫作「鋌而走險」。' },
    { tier: 'C', right: '興高采烈', wrong: '興高採烈', rightChar: '采', wrongChar: '採', note: '「采」指神采、精神，不可寫成提手旁的「採」。' }
  ].map(item => item._swap ? { tier: item.tier, right: item.rightFixed, wrong: item.wrongFixed, rightChar: item.rightChar, wrongChar: item.wrongChar, note: item.note } : item);

  // 2. 成語語境與誤用辨析庫（含私中超高頻陷阱成語）
  const IDIOM_ITEMS = [
    {
      tier: 'A', idiom: '美輪美奐',
      goodSent: '這座剛落成的市立圖書館建築宏偉、裝飾精緻，真是「美輪美奐」。',
      badSent: '她在演奏會上身穿一襲「美輪美奐」的禮服，令人驚豔。',
      reason: '「美輪美奐」專用來形容**建築物**高大華美，不可用來形容服飾或人。'
    },
    {
      tier: 'A', idiom: '炙手可熱',
      goodSent: '這位權臣當年手握重兵、氣焰囂張，可謂「炙手可熱」。',
      badSent: '這家新開幕的排隊蛋塔店最近非常「炙手可熱」，每天都大排長龍。',
      reason: '「炙手可熱」形容權勢極大、氣焰熾盛（含貶義），不可誤用來形容商品搶手熱門。'
    },
    {
      tier: 'S', idiom: '七月流火',
      goodSent: '立秋過後暑氣漸消、晚風微涼，正是詩經所云「七月流火」的時節。',
      badSent: '正午的柏油路滾燙如烤爐，真是「七月流火」，讓人汗流浹背。',
      reason: '「七月流火」指農曆七月大火星西移、**天氣轉涼**，並非形容夏天酷熱。'
    },
    {
      tier: 'S', idiom: '不刊之論',
      goodSent: '這篇論文見解精闢、論證嚴謹，堪稱歷久彌新的「不刊之論」。',
      badSent: '這則充滿錯誤數據的謠言簡直是「不刊之論」，報社決定拒絕刊登。',
      reason: '「刊」指削除修改，「不刊之論」指**不可磨滅、極為正確的言論**，並非不能刊登。'
    },
    {
      tier: 'A', idiom: '差強人意',
      goodSent: '雖然賽前主力受傷，但球隊最終仍奪下季軍，表現已算「差強人意」。',
      badSent: '這部電影劇情鬆散、特效粗糙，結果令人大失所望，實在「差強人意」。',
      reason: '「差強人意」指**大體上還能令人滿意**（略帶肯定），並非完全令人不滿意。'
    },
    {
      tier: 'B', idiom: '罄竹難書',
      goodSent: '這個詐騙集團長年坑殺無辜長者，惡行累累，真是「罄竹難書」。',
      badSent: '陳老師三十年來春風化雨、嘉惠無數學子，功績真是「罄竹難書」。',
      reason: '「罄竹難書」專用來形容**罪惡多到寫不完**（強烈貶義），不可用於歌頌功績。'
    },
    {
      tier: 'A', idiom: '首當其衝',
      goodSent: '颱風由東部登陸，花蓮與臺東沿海地區「首當其衝」，須嚴防強風豪雨。',
      badSent: '班際接力賽鳴槍後，擔任第一棒的他「首當其衝」衝出起跑線。',
      reason: '「首當其衝」指處於要衝而**最先承受災難或衝擊**，並非跑在最前面衝鋒。'
    },
    {
      tier: 'S', idiom: '目無全牛',
      goodSent: '老木匠雕刻技藝已達「目無全牛」之境，每一刀都精準俐落。',
      badSent: '他看事情只見樹不見林、缺乏整體觀，簡直「目無全牛」。',
      reason: '典出《莊子・庖丁解牛》，形容**技藝極其純熟、透徹了解結構**，非短視近利。'
    },
    {
      tier: 'B', idiom: '門可羅雀',
      goodSent: '這間餐廳自從爆出食安風波後生意一落千丈，如今「門可羅雀」。',
      badSent: '週年慶首日百貨公司湧入上萬名顧客，大廳擠得「門可羅雀」。',
      reason: '「門可羅雀」形容**冷清稀落、賓客稀少**，與人潮擁擠相反。'
    },
    {
      tier: 'B', idiom: '汗牛充棟',
      goodSent: '這座百年藏書樓典藏古籍「汗牛充棟」，令文史學者流連忘返。',
      badSent: '大賣場倉庫裡堆放的家電與日用品「汗牛充棟」，種類齊全。',
      reason: '「汗牛充棟」專用於形容**藏書極多**，不可泛指一般商品貨物。'
    },
    {
      tier: 'A', idiom: '明日黃花',
      goodSent: '這套過時的作業系統早已成為「明日黃花」，逐漸被市場淘汰。',
      badSent: '這位年輕選手潛力無窮，未來必定成為體壇耀眼的「明日黃花」。',
      reason: '「明日黃花」比喻**已過時、失去價值的事物**，並非指明日之星。'
    },
    {
      tier: 'B', idiom: '三人成虎',
      goodSent: '未經查證的網路謠言若一再被轉傳，往往會「三人成虎」，誤導大眾。',
      badSent: '他們三位隊友默契十足、團結合作，在球場上真是「三人成虎」。',
      reason: '「三人成虎」比喻**謠言說多了容易讓人信以為真**，並非指三人團結強大。'
    },
    {
      tier: 'C', idiom: '一暴十寒',
      goodSent: '學習語言貴在持之以恆，若總是「一暴十寒」，很難見到成效。',
      badSent: '山區早晚溫差極大，白天酷熱夜晚寒冷，真是「一暴十寒」。',
      reason: '「一暴十寒」比喻**做事沒有恆心、時勤時惰**，並非形容天氣變化。'
    },
    {
      tier: 'C', idiom: '洛陽紙貴',
      goodSent: '這本推理小說一出版便好評如潮、屢次再版，可謂「洛陽紙貴」。',
      badSent: '最近國際紙漿價格大漲，連影印紙都變貴了，真是「洛陽紙貴」。',
      reason: '典出左思《三都賦》，專用來形容**著作風行一時、廣受傳抄**，非指物價上漲。'
    }
  ];

  // 3. 修辭與文法辨識庫
  const RHETORIC_ITEMS = [
    { tier: 'B', typeName: '借代', quote: '何以解憂？唯有「杜康」。', explain: '以造酒始祖「杜康」代稱「酒」，屬於借代修辭。' },
    { tier: 'B', typeName: '借代', quote: '「黃髮垂髫」，並怡然自樂。', explain: '以「黃髮」代稱老人、「垂髫」代稱孩童，屬於借代修辭。' },
    { tier: 'A', typeName: '借代', quote: '「巾幗」不讓「鬚眉」。', explain: '以頭巾「巾幗」代稱女子、以鬍鬚「鬚眉」代稱男子，屬於借代修辭。' },
    { tier: 'B', typeName: '轉化（擬人）', quote: '山巒靜靜地睡了，田野靜靜地睡了，只有微風輕輕吹過。', explain: '將山巒、田野賦予「睡覺」的人類動作，屬於擬人轉化。' },
    { tier: 'A', typeName: '轉化（擬物）', quote: '把滿滿的思念折疊起來，小心翼翼地放進信封裡寄給你。', explain: '將抽象的「思念」轉化為可以「折疊、放進信封」的具體物體，屬於形象化轉化。' },
    { tier: 'B', typeName: '映襯', quote: '不在乎天長地久，只在乎曾經擁有。', explain: '將「天長地久」與「曾經擁有」對比映照，屬於映襯修辭。' },
    { tier: 'A', typeName: '映襯', quote: '創業的人都會自然而然地想到上天，而敗家的人卻無時不想到自己。', explain: '以「創業的人」與「敗家的人」形成鮮明對比，屬於映襯修辭。' },
    { tier: 'B', typeName: '誇飾', quote: '白髮三千丈，緣愁似個長。', explain: '將白髮誇張形容為三千丈，屬於誇飾修辭。' },
    { tier: 'A', typeName: '設問（激問）', quote: '兩兔傍地走，安能辨我是雄雌？', explain: '問而不答，答案就在問題反面（無法辨別雌雄），屬於激問。' },
    { tier: 'S', typeName: '頂真', quote: '歸來見天子，天子坐明堂。', explain: '前句結尾詞語「天子」作為後句開頭，首尾相接，屬於頂真修辭。' },
    { tier: 'S', typeName: '倒反', quote: '你真是太「聰明」了，竟然把這麼簡單的題目都算錯！', explain: '表面說聰明，實際在諷刺粗心糊塗，屬於倒反修辭。' },
    { tier: 'C', typeName: '譬喻', quote: '天上的星星像一顆顆閃亮的鑽石，點綴著漆黑的夜空。', explain: '以喻詞「像」將星星比喻為鑽石，屬於明喻（譬喻）。' }
  ];

  // 4. 古典詩詞季節、格律與名句賞析庫
  const POETRY_ITEMS = [
    { tier: 'B', season: '春季', quote: '沾衣欲濕杏花雨，吹面不寒楊柳風。', clue: '「杏花雨」、「楊柳風」為典型的春季景物。' },
    { tier: 'B', season: '夏季', quote: '接天蓮葉無窮碧，映日荷花別樣紅。', clue: '「蓮葉」、「荷花」盛開於炎熱的夏季。' },
    { tier: 'B', season: '秋季', quote: '月落烏啼霜滿天，江楓漁火對愁眠。', clue: '「霜」、「江楓」展現淒清的秋夜景色。' },
    { tier: 'B', season: '冬季', quote: '千山鳥飛絕，萬徑人蹤滅。孤舟簑笠翁，獨釣寒江雪。', clue: '「寒江雪」鮮明勾勒出寒冬飄雪景象。' },
    { tier: 'A', season: '秋季', quote: '待到重陽日，還來就菊花。', clue: '「重陽日」（農曆九月初九）與「菊花」皆指向秋季。' },
    { tier: 'A', season: '夏季', quote: '明月別枝驚鵲，清風半夜鳴蟬。稻花香裡說豐年，聽取蛙聲一片。', clue: '「鳴蟬」、「蛙聲」、「稻花」皆為夏夜農村景致。' },
    { tier: 'S', season: '春季', quote: '故人西辭黃鶴樓，煙花三月下揚州。', clue: '農曆「三月」為暮春時節，「煙花」形容繁花似錦如煙霧的春景。' },
    { tier: 'S', season: '冬季', quote: '遙知不是雪，為有暗香來。', clue: '描寫寒冬傲雪綻放的梅花，屬於冬季。' }
  ];

  // 5. 應用文（書信、題辭、謙敬詞、六書）常識庫
  const CULTURE_ITEMS = [
    { tier: 'B', q: '寫信給「父母或祖父母」時，信中正文開頭最適合使用的提稱語為何？', ans: '膝下', opts: ['膝下', '函丈', '惠鑒', '如晤'], exp: '「膝下」用於父母／祖父母；「函丈」用於師長；「惠鑒」用於平輩；「如晤」用於晚輩。' },
    { tier: 'B', q: '寫信給「國中班導師」表達感謝，最適合使用的提稱語為何？', ans: '函丈', opts: ['函丈', '膝下', '大鑒', '知悉'], exp: '「函丈」、「壇席」、「道鑒」皆用於師長；「膝下」用於父母；「知悉」用於晚輩。' },
    { tier: 'B', q: '醫院或診所開幕誌慶時，贈送下列哪一塊題辭匾額最為適切？', ans: '杏林春暖', opts: ['杏林春暖', '杏壇之光', '桃李滿門', '近悅遠來'], exp: '「杏林」指醫界，「杏林春暖」賀醫界；「杏壇」、「桃李滿門」賀教育界；「近悅遠來」賀商店餐飲。' },
    { tier: 'A', q: '朋友喜獲「千金」（生女兒）時，祝賀紅包上應題寫哪一個題辭？', ans: '弄瓦之喜', opts: ['弄瓦之喜', '弄璋之喜', '宜室宜家', '松柏長青'], exp: '生子賀「弄璋之喜」，生女賀「弄瓦之喜」；「宜室宜家」用於結婚；「松柏長青」用於賀壽。' },
    { tier: 'A', q: '與長輩交談時，向對方介紹自己的父親與兄長，下列謙稱用法何者**完全正確**？', ans: '家父、家兄', opts: ['家父、家兄', '令尊、令兄', '舍父、舍兄', '先父、賢兄'], exp: '對他人稱自家長輩用「家」（家父、家母、家兄），稱自家晚輩用「舍」（舍弟、舍妹）；「令」為尊稱他人親屬。' },
    { tier: 'S', q: '漢字造字「六書」中，下列哪一個字屬於「**會意**」字？', ans: '休', opts: ['休', '日', '本', '河'], exp: '「休」從人依木，會合兩字意義表休息，為會意字；「日」象形、「本」指事、「河」形聲。' },
    { tier: 'S', q: '漢字造字「六書」中，下列哪一個字屬於「**指事**」字？', ans: '刃', opts: ['刃', '明', '山', '江'], exp: '「刃」在象形字「刀」的鋒口加一點指示刀鋒所在，為指事字；「明」會意、「山」象形、「江」形聲。' },
    { tier: 'A', q: '下列對聯中，哪一副最適合張貼於「**書店**」門口？', ans: '藏古今學術，聚天地精華', opts: ['藏古今學術，聚天地精華', '但願世間人無病，何妨架上藥生塵', '六禮未成轉眼洞房花燭，五經不讀霎時金榜題名', '雖然毫末技藝，卻是頂上功夫'], exp: '「藏古今學術」切合書店；第二項為藥局、第三項為戲臺、第四項為理髮店。' },
    { tier: 'B', q: '古代年齡代稱中，「而立之年」與「不惑之年」分別指幾歲？', ans: '30 歲、40 歲', opts: ['30 歲、40 歲', '20 歲、30 歲', '40 歲、50 歲', '50 歲、60 歲'], exp: '《論語》：「三十而立，四十而不惑，五十而知天命，六十而耳順，七十而從心所欲。」' },
    { tier: 'S', q: '下列輓聯題辭中，哪一個適用於「**男性長輩**」喪禮？', ans: '音容宛在', opts: ['音容宛在', '彤管流芳', '懿範長存', '坤儀足式'], exp: '「彤管流芳」、「懿範長存」、「坤儀足式」皆專用於女性喪輓；「音容宛在」男女通用，故可用於男性長輩。' }
  ];

  // 6. 文言文虛實詞、古今異義與名句義理庫
  const CLASSICAL_ITEMS = [
    { tier: 'B', q: '「項為之強」（《兒時記趣》）句中的「強」字，其讀音與意義為何？', ans: 'ㄐㄧㄤˋ，僵硬', opts: ['ㄐㄧㄤˋ，僵硬', 'ㄑㄧㄤˊ，強壯', 'ㄑㄧㄤˇ，勉強', 'ㄐㄧㄤ，倔強'], exp: '抬頭看蚊子太久，脖子因此變得僵硬，故「強」通「僵」，讀 ㄐㄧㄤˋ。' },
    { tier: 'B', q: '「學而時習之，不亦說乎」（《論語》）句中的「說」字通假為何字？', ans: '悅（喜悅）', opts: ['悅（喜悅）', '稅（賦稅）', '脫（脫離）', '閱（閱讀）'], exp: '「說」通「悅」，讀 ㄩㄝˋ，喜悅之意。' },
    { tier: 'A', q: '「康肅笑而遣之」（《賣油翁》）與「送孟浩然之廣陵」兩句中的「之」字，詞性與意義分別為何？', ans: '前者為代詞（指賣油翁）；後者為動詞（往、到）', opts: ['前者為代詞（指賣油翁）；後者為動詞（往、到）', '兩者皆為結構助詞「的」', '前者為動詞（前往）；後者為代詞（指他）', '兩者皆為語氣助詞，無實義'], exp: '「遣之」的「之」代指賣油翁；「之廣陵」的「之」作動詞「前往」。' },
    { tier: 'A', q: '「予獨愛蓮之出淤泥而不染，濯清漣而不妖」（《愛蓮說》）以蓮花比喻哪一種人品？', ans: '潔身自愛、不隨波逐流的君子', opts: ['潔身自愛、不隨波逐流的君子', '看破紅塵、歸隱山林的隱士', '追逐名利、富貴顯赫的官僚', '能言善道、阿諛奉承的謀士'], exp: '周敦頤稱「菊，花之隱逸者也；牡丹，花之富貴者也；蓮，花之君子者也。」' },
    { tier: 'A', q: '「庭下如積水空明，水中藻荇交橫，蓋竹柏影也」（《記承天夜遊》）句中「藻荇交橫」實指何物？', ans: '月光照耀下的竹子與柏樹影子', opts: ['月光照耀下的竹子與柏樹影子', '池塘裡真實生長的水草', '院子裡積水倒映的白雲', '夜風吹落的枯葉與花瓣'], exp: '蘇軾以「積水空明」喻月光澄澈，以「藻荇交橫」喻竹柏搖曳的樹影。' },
    { tier: 'S', q: '「廷尉，天下之平也，一傾而天下用法皆為輕重」（《張釋之執法》）表現了張釋之何種精神？', ans: '堅持法律公平公正、不畏皇權威嚇', opts: ['堅持法律公平公正、不畏皇權威嚇', '主張嚴刑峻法、加重處罰犯人', '順從君王心意、以和為貴', '主張廢除刑法、改採道德感化'], exp: '張釋之直言廷尉是天下執法標準，若因皇帝喜怒而傾斜，天下將無所適從，彰顯法治精神。' },
    { tier: 'A', q: '「好讀書，不求甚解」（《五柳先生傳》）中「不求甚解」的原意為何？', ans: '讀書重在領會大意，不拘泥於字句穿鑿附會', opts: ['讀書重在領會大意，不拘泥於字句穿鑿附會', '讀書敷衍了事、完全不求理解', '只挑淺顯簡單的書來閱讀', '記憶力衰退、讀過就忘'], exp: '陶淵明自況讀書追求心領神會與樂趣，不鑽牛角尖；後世才引申出敷衍馬虎的貶義。' },
    { tier: 'S', q: '「問今是何世，乃不知有漢，無論魏、晉」（《桃花源記》）句中的「無論」古今異義，其古義為何？', ans: '更不必說', opts: ['更不必說', '不管、不論', '沒有議論', '無法推論'], exp: '「無論」在此為兩個詞「無（不）論（說）」，意為「更不用說魏朝和晉朝了」。' },
    { tier: 'S', q: '「生於憂患，死於安樂」（《孟子》）一文主要透過什麼論證手法來證明觀點？', ans: '列舉多位歷經磨難而成就大業的歷史人物為例證', opts: ['列舉多位歷經磨難而成就大業的歷史人物為例證', '透過虛構神話故事加以隱喻', '完全依靠排比反問而不舉實例', '純粹以自然界動植物生態進行類比'], exp: '開頭連舉舜、傅說、膠鬲、管夷吾、孫叔敖、百里奚六位賢人由困頓崛起的史實作為強力例證。' },
    { tier: 'S', q: '「先天下之憂而憂，後天下之樂而樂」（《岳陽樓記》）彰顯了范仲淹哪一種胸懷？', ans: '以天下蒼生為念、無私擔當的政治抱負', opts: ['以天下蒼生為念、無私擔當的政治抱負', '獨善其身、遠離仕途的出世思想', '因個人貶謫而悲憤難平的怨懟', '及時行樂、忘懷得失的道家態度'], exp: '范仲淹在被貶之際仍提出「不以物喜，不以己悲」，以天下為己任的儒家擔當。' },
    { tier: 'A', q: '古文中常見古今異義詞：「兩兔傍地**走**」（《木蘭詩》）與「**去**國懷鄉」（《岳陽樓記》）中的「走」與「去」，古義分別為何？', ans: '跑；離開', opts: ['跑；離開', '慢步；前往', '逃避；過去', '行走；回來'], exp: '古文中「走」意為「奔跑」（慢走叫「行」）；「去」意為「離開」（前往叫「之」或「適」）。' },
    { tier: 'C', q: '「溫故而知新，可以為師矣」（《論語》）強調哪一種學習態度？', ans: '複習舊知識並從中獲得新體悟', opts: ['複習舊知識並從中獲得新體悟', '只學新知識、不必回顧舊書', '只要背熟課本就能當老師', '學習應完全依賴老師講解'], exp: '溫習學過的知識，進而體會出新的見解與道理，便足以成為他人的老師。' }
  ];

  // 7. 精選共讀閱讀題組（文言短篇 + 白話散文，含 groupId / passage / groupOrder）
  const READING_GROUPS = [
    {
      groupId: 'CH-GRP-01',
      semesters: ['七上', '七下', '八上'],
      passageTitle: '文言閱讀題組《世說新語・詠雪》',
      passage: '謝太傅寒雪日內集，與兒女講論文義。俄而雪驟，公欣然曰：「白雪紛紛何所似？」兄子胡兒曰：「撒鹽空中差可擬。」兄女曰：「未若柳絮因風起。」公大笑樂。',
      questions: [
        {
          id: 'CH-GRP-01-Q1', tier: 'B', angle: 'context', groupOrder: 1,
          question: '文中謝道韞以「未若柳絮因風起」形容飛雪，相較於「撒鹽空中」，其高明之處在於何處？',
          options: ['兼顧了白雪輕盈飄舞的動態美感與神韻', '點出了雪花味道鹹澀的特性', '強調雪下得既沉重又迅速', '用字更為簡短且符合押韻規則'],
          answer: '兼顧了白雪輕盈飄舞的動態美感與神韻',
          explanation: '「撒鹽」只有色白與下墜形似，缺乏美感；「柳絮因風起」則生動寫出雪花隨風輕揚的姿態與意境。'
        },
        {
          id: 'CH-GRP-01-Q2', tier: 'A', angle: 'concept', groupOrder: 2,
          question: '文中「俄而雪驟」的「俄而」與「驟」字，解釋最恰當者為何？',
          options: ['不久；急、大', '突然；停歇', '許久；微弱', '竟然；融化'],
          answer: '不久；急、大',
          explanation: '「俄而」表示時間極短（不久、片刻）；「驟」形容雪下得又急又大。'
        }
      ]
    },
    {
      groupId: 'CH-GRP-02',
      semesters: ['七上', '七下', '八上', '八下'],
      passageTitle: '文言閱讀題組《韓非子・買櫝還珠》',
      passage: '楚人有賣其珠於鄭者，為木蘭之櫃，薰以桂椒，綴以珠玉，飾以玫瑰，輯以羽翠。鄭人買其櫝而還其珠。此可謂善賣櫝矣，未可謂善鬻珠也。',
      questions: [
        {
          id: 'CH-GRP-02-Q1', tier: 'B', angle: 'context', groupOrder: 1,
          question: '這則寓言「買櫝還珠」主要用來諷刺或告誡世人什麼現象？',
          options: ['捨本逐末、只重外表包裝而忽略真正價值', '商人做生意應該極盡奢華以吸引顧客', '貴重物品不應使用昂貴的木盒收藏', '買賣雙方交易前未簽訂契約容易產生糾紛'],
          answer: '捨本逐末、只重外表包裝而忽略真正價值',
          explanation: '鄭人只看重華麗的木盒（櫝）卻退還真正珍貴的寶珠，比喻沒有眼光、本末倒置。'
        },
        {
          id: 'CH-GRP-02-Q2', tier: 'A', angle: 'concept', groupOrder: 2,
          question: '文末「未可謂善**鬻**珠也」句中的「鬻」字，意義與下列何者相同？',
          options: ['賣', '買', '賞', '藏'],
          answer: '賣',
          explanation: '「鬻」（ㄩˋ）意為「賣」，對應前句「善賣櫝」，意指楚人擅長賣盒子卻不擅長賣珠子。'
        }
      ]
    },
    {
      groupId: 'CH-GRP-03',
      semesters: ['八上', '八下', '九上', '九下'],
      passageTitle: '文言閱讀題組《歐陽脩・畫荻教子》',
      passage: '歐陽公四歲而孤，家貧無資。太夫人以荻畫地，教以書字。多誦古人篇章。及其稍長，而家無書讀，就閭里士人家借而讀之，或因而抄錄。以至晝夜忘寢食，惟讀書是務。',
      questions: [
        {
          id: 'CH-GRP-03-Q1', tier: 'A', angle: 'context', groupOrder: 1,
          question: '根據本文，下列關於歐陽脩幼年求學經歷的敘述，何者**正確**？',
          options: ['幼年喪父家貧，母親以蘆葦桿在地上畫字教他識字', '家中藏書豐富，從小即延請名師入府授課', '因體弱多病，常常無法專心閱讀古人篇章', '長大後以賣抄錄的書籍為生來維持家計'],
          answer: '幼年喪父家貧，母親以蘆葦桿在地上畫字教他識字',
          explanation: '「四歲而孤」指四歲喪父；「以荻畫地」指母親用蘆葦稈在沙地上寫字教學。'
        },
        {
          id: 'CH-GRP-03-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: '文末「惟讀書是務」屬於文言常見的「賓語提前」倒裝句，還原成現代語序應如何理解？',
          options: ['只致力於讀書這件事', '只有讀書才是唯一的任務錯誤觀念', '因為讀書而耽誤了日常事務', '讀書必須由他人協助才能完成'],
          answer: '只致力於讀書這件事',
          explanation: '「惟……是……」為文言強調賓語的固定倒裝結構，「惟讀書是務」即「惟務讀書」，意為只專心致力於讀書。'
        }
      ]
    },
    {
      groupId: 'CH-GRP-04',
      semesters: ['七上', '七下', '八上', '八下', '九上', '九下'],
      passageTitle: '白話素養閱讀題組《資訊時代的慢讀》',
      passage: '在短影音與即時推播充斥的時代，人們習慣用三秒鐘滑過一則新聞，卻越來越難靜下心讀完一篇三千字的深度報導。演算法為了留住注意力，往往推送立場鮮明、情緒強烈的片段，讓我們誤以為「看得多」就等於「懂得多」。真正的閱讀如同細火慢燉，需要在停頓、提問與反覆推敲中，將零碎的資訊內化為獨立判斷的能力。',
      questions: [
        {
          id: 'CH-GRP-04-Q1', tier: 'B', angle: 'context', groupOrder: 1,
          question: '根據本文，作者認為「演算法推送」最容易造成讀者產生哪一種盲點？',
          options: ['誤將接收大量片段資訊當作真正理解事物', '導致紙本書籍印刷成本大幅上升', '讓人完全喪失使用搜尋引擎的能力', '使長篇深度報導的字數變得過於簡短'],
          answer: '誤將接收大量片段資訊當作真正理解事物',
          explanation: '文中明言演算法推送情緒片段，「讓我們誤以為『看得多』就等於『懂得多』」。'
        },
        {
          id: 'CH-GRP-04-Q2', tier: 'A', angle: 'concept', groupOrder: 2,
          question: '作者將「真正的閱讀」比喻為「細火慢燉」，最想強調閱讀應具備何種特質？',
          options: ['需要時間沉澱、提問並反覆思考內化', '必須在安靜的廚房或書房內進行', '閱讀速度越慢代表理解能力越差', '只有經典古籍才值得花時間細讀'],
          answer: '需要時間沉澱、提問並反覆思考內化',
          explanation: '文中緊接說明「需要在停頓、提問與反覆推敲中，將零碎的資訊內化為獨立判斷的能力」。'
        }
      ]
    },
    {
      groupId: 'CH-GRP-05',
      semesters: ['八下', '九上', '九下'],
      passageTitle: '文言閱讀題組《晏子使楚・橘化為枳》',
      passage: '王曰：「齊人固善盜乎？」晏子避席對曰：「嬰聞之，橘生淮南則為橘，生於淮北則為枳，葉徒相似，其實味不同。所以然者何？水土異也。今民生長於齊不盜，入楚則盜，得無楚之水土使民善盜耶？」',
      questions: [
        {
          id: 'CH-GRP-05-Q1', tier: 'A', angle: 'context', groupOrder: 1,
          question: '晏子以「橘生淮南則為橘，生於淮北則為枳」回應楚王，展現了何種外交應對技巧？',
          options: ['善用自然現象設喻，婉轉而有力地反擊對方羞辱', '直接怒斥楚王無禮並宣布兩國斷交', '承認齊國治安不佳，請求楚王寬容', '以贈送特產柑橘的方式化解緊張氣氛'],
          answer: '善用自然現象設喻，婉轉而有力地反擊對方羞辱',
          explanation: '晏子借水土改變果實風味之理，反諷是楚國社會風氣使齊民變壞，既保尊嚴又不失禮節。'
        },
        {
          id: 'CH-GRP-05-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: '文中「葉**徒**相似，其**實**味不同」的「徒」與「實」，解釋正確者為何？',
          options: ['只是；果實', '徒弟；實在', '白白地；其實', '步行；誠實'],
          answer: '只是；果實',
          explanation: '「徒」意為「僅、只是」；「實」指植物的「果實」（古今異義，非副詞「其實」）。'
        }
      ]
    }
  ];

  /**
   * 建構各考點的多切角動態生題模板（每考點皆具備 B / A / S 多模板，確保私中 30 題不重複）
   */
  function buildChineseDynamicTemplates() {
    return {
      '形音義與字詞辨識': [
        {
          templateId: 'dch_sound_pick_b',
          tier: 'B',
          angle: 'forward',
          gen() {
            const item = F.pick(CHAR_SOUND_ITEMS);
            return {
              type: 'choice',
              question: `下列選項中，詞語「${item.word}」引號內的字，正確讀音為何？`,
              options: [item.correct, ...item.wrong],
              answer: item.correct,
              explanation: item.note
            };
          }
        },
        {
          templateId: 'dch_typo_find_a',
          tier: 'A',
          angle: 'concept',
          gen() {
            const pool = CHAR_TYPO_ITEMS.slice().sort(() => Math.random() - 0.5);
            const target = pool[0];
            const goods = pool.slice(1, 4);
            return {
              type: 'choice',
              question: '下列各組詞語中，哪一個詞語含有**錯別字**？',
              options: [target.wrong, goods[0].right, goods[1].right, goods[2].right],
              answer: target.wrong,
              explanation: `「${target.wrong}」應改為「**${target.right}**」。${target.note}`
            };
          }
        },
        {
          templateId: 'dch_typo_all_right_a',
          tier: 'A',
          angle: 'concept',
          gen() {
            const pool = CHAR_TYPO_ITEMS.slice().sort(() => Math.random() - 0.5);
            const good = pool[0];
            const bads = pool.slice(1, 4);
            return {
              type: 'choice',
              question: '下列哪一個成語或詞語的**用字完全正確**，沒有錯別字？',
              options: [good.right, bads[0].wrong, bads[1].wrong, bads[2].wrong],
              answer: good.right,
              explanation: `僅「${good.right}」完全正確；其餘應分別改正為「${bads[0].right}」、「${bads[1].right}」、「${bads[2].right}」。`
            };
          }
        },
        {
          templateId: 'dch_typo_fill_s',
          tier: 'S',
          angle: 'reverse',
          gen() {
            const item = F.pick(CHAR_TYPO_ITEMS);
            return {
              type: 'fill',
              question: `請找出錯別字並寫出正確國字：「${item.wrong}」中的「${item.wrongChar}」應改為哪一個國字？（只需填單一國字）`,
              answer: item.rightChar,
              acceptedAnswers: [item.rightChar, item.right],
              explanation: `正確寫法為「**${item.right}**」。${item.note}`
            };
          }
        },
        {
          templateId: 'dch_sound_diff_s',
          tier: 'S',
          angle: 'concept',
          gen() {
            const highItems = CHAR_SOUND_ITEMS.filter(i => i.tier === 'A' || i.tier === 'S');
            const item = F.pick(highItems);
            return {
              type: 'choice',
              question: `關於詞語「${item.word}」引號內的字音，下列標注何者**正確**？`,
              options: [item.correct, ...item.wrong],
              answer: item.correct,
              explanation: item.note
            };
          }
        }
      ],

      '成語典故與語境運用': [
        {
          templateId: 'dch_idiom_good_b',
          tier: 'B',
          angle: 'context',
          gen() {
            const pool = IDIOM_ITEMS.slice().sort(() => Math.random() - 0.5);
            const good = pool[0];
            const bads = pool.slice(1, 4);
            return {
              type: 'choice',
              question: '下列各句中，引號內成語的運用何者**最為恰當**？',
              options: [good.goodSent, bads[0].badSent, bads[1].badSent, bads[2].badSent],
              answer: good.goodSent,
              explanation: `「${good.idiom}」使用正確。${good.reason}`
            };
          }
        },
        {
          templateId: 'dch_idiom_bad_a',
          tier: 'A',
          angle: 'concept',
          gen() {
            const pool = IDIOM_ITEMS.slice().sort(() => Math.random() - 0.5);
            const bad = pool[0];
            const goods = pool.slice(1, 4);
            return {
              type: 'choice',
              question: '下列各句引號中的成語，哪一個使用**不當（誤用）**？',
              options: [bad.badSent, goods[0].goodSent, goods[1].goodSent, goods[2].goodSent],
              answer: bad.badSent,
              explanation: `誤用者為「${bad.idiom}」：${bad.reason}`
            };
          }
        },
        {
          templateId: 'dch_idiom_cloze_a',
          tier: 'A',
          angle: 'context',
          gen() {
            const pool = IDIOM_ITEMS.slice().sort(() => Math.random() - 0.5);
            const target = pool[0];
            const blankSent = target.goodSent.replace(`「${target.idiom}」`, '「＿＿＿＿」');
            return {
              type: 'choice',
              question: `請依文意選出最適合填入畫線處的成語：${blankSent}`,
              options: [target.idiom, pool[1].idiom, pool[2].idiom, pool[3].idiom],
              answer: target.idiom,
              explanation: `應填入「${target.idiom}」。${target.reason}`
            };
          }
        },
        {
          templateId: 'dch_idiom_fill_s',
          tier: 'S',
          angle: 'reverse',
          gen() {
            const target = F.pick(IDIOM_ITEMS);
            const blankSent = target.goodSent.replace(`「${target.idiom}」`, '「＿＿＿＿」');
            return {
              type: 'fill',
              question: `請依語境填入最恰當的四字成語：${blankSent}`,
              answer: target.idiom,
              acceptedAnswers: [target.idiom],
              explanation: `正解為「**${target.idiom}**」。${target.reason}`
            };
          }
        }
      ],

      '修辭與句型文法': [
        {
          templateId: 'dch_rhet_id_b',
          tier: 'B',
          angle: 'forward',
          gen() {
            const item = F.pick(RHETORIC_ITEMS);
            const allTypes = ['借代', '轉化（擬人）', '轉化（擬物）', '映襯', '誇飾', '設問（激問）', '頂真', '倒反', '譬喻'];
            const distractors = allTypes.filter(t => t !== item.typeName).sort(() => Math.random() - 0.5).slice(0, 3);
            return {
              type: 'choice',
              question: `文句「${item.quote}」主要運用了哪一種修辭技巧？`,
              options: [item.typeName, ...distractors],
              answer: item.typeName,
              explanation: item.explain
            };
          }
        },
        {
          templateId: 'dch_rhet_match_a',
          tier: 'A',
          angle: 'concept',
          gen() {
            const item = F.pick(RHETORIC_ITEMS.filter(r => r.tier !== 'C'));
            const others = RHETORIC_ITEMS.filter(r => r.typeName !== item.typeName).sort(() => Math.random() - 0.5).slice(0, 3);
            return {
              type: 'choice',
              question: `下列哪一個文句最明顯運用了「**${item.typeName}**」修辭？`,
              options: [item.quote, others[0].quote, others[1].quote, others[2].quote],
              answer: item.quote,
              explanation: item.explain
            };
          }
        },
        {
          templateId: 'dch_gram_fix_s',
          tier: 'S',
          angle: 'concept',
          gen() {
            const cases = [
              {
                q: '下列哪一個句子**沒有語病**，語意通順簡潔？',
                ans: '透過這次實地踏查，同學們更深入了解家鄉的歷史文化。',
                bad: [
                  '由於這場突如其來的大雨，使我們原本計畫好的校外教學取消了。',
                  '他不僅會彈鋼琴，而且還非常熱愛閱讀各種歷史小說，十分多才多藝的樣子。',
                  '這本書的作者是一位享譽國際、深受海內外讀者們都一致喜愛的作家所寫的。'
                ],
                exp: '「由於……使……」缺主詞；「……作者是……所寫的」句式雜糅；僅首項通順簡潔。'
              },
              {
                q: '下列哪一句的「標點符號」使用**最為正確**？',
                ans: '書架上擺滿了《論語》、《史記》、《世說新語》等經典古籍。',
                bad: [
                  '請問你明天到底要不要一起去圖書館念書！',
                  '我最喜歡的水果有：蘋果、香蕉、芭樂、等。',
                  '老師叮嚀大家說：「明天段考請務必準時到校。」。'
                ],
                exp: '疑問句應用問號；「等」前不加頓號；引號內已有句號外面不再重複加句號。'
              },
              {
                q: '判斷四大基本句型：「臺灣是一個美麗的海島」屬於哪一種句型？',
                ans: '判斷句',
                bad: ['敘事句', '表態句', '有無句'],
                exp: '主語＋繫詞「是」＋斷語，用來解釋說明主語的性質或身分，屬於判斷句。'
              },
              {
                q: '判斷四大基本句型：「陽明山上的杜鵑花十分豔麗」屬於哪一種句型？',
                ans: '表態句',
                bad: ['判斷句', '敘事句', '有無句'],
                exp: '主語＋形容詞性表語「十分豔麗」，用來描寫事物狀態，屬於表態句。'
              }
            ];
            const c = F.pick(cases);
            return {
              type: 'choice',
              question: c.q,
              options: [c.ans, ...c.bad],
              answer: c.ans,
              explanation: c.exp
            };
          }
        }
      ],

      '古典詩詞與文意理解': [
        {
          templateId: 'dch_poem_season_b',
          tier: 'B',
          angle: 'forward',
          gen() {
            const item = F.pick(POETRY_ITEMS);
            const allS = ['春季', '夏季', '秋季', '冬季'];
            return {
              type: 'choice',
              question: `詩句「${item.quote}」所描寫的季節應為下列何者？`,
              options: [item.season, ...allS.filter(s => s !== item.season)],
              answer: item.season,
              explanation: item.clue
            };
          }
        },
        {
          templateId: 'dch_poem_form_a',
          tier: 'A',
          angle: 'concept',
          gen() {
            const items = [
              {
                q: '關於唐代近體詩「律詩」的格律要求，下列敘述何者**正確**？',
                ans: '全詩共八句，中間兩聯（頷聯、頸聯）必須對仗',
                bad: ['每句都可以自由換韻，不限一韻到底', '首聯與尾聯必須嚴格對仗，中間兩聯不必對仗', '全詩共四句，每句限五字或七字'],
                exp: '律詩共八句四聯，一韻到底，偶數句必押韻，且頷聯（第3、4句）與頸聯（第5、6句）必須對仗。'
              },
              {
                q: '關於「古體詩」與「近體詩」的比較，下列敘述何者**正確**？',
                ans: '古體詩句數與平仄不拘，且可以換韻；近體詩嚴格講究平仄與一韻到底',
                bad: ['古體詩一律要求頷聯、頸聯對仗', '樂府詩屬於近體詩的一種，不可配樂歌唱', '近體詩比古體詩更早出現在漢朝時期'],
                exp: '近體詩成熟於唐代，嚴守句數、字數、平仄、押韻與對仗；古體詩形式自由且可換韻。'
              },
              {
                q: '關於唐詩、宋詞、元曲的文學特色，下列配對何者**錯誤**？',
                ans: '宋詞句式整齊劃一，每句字數皆相同',
                bad: ['宋詞又稱「長短句」，須依詞牌填寫', '元曲分為散曲與雜劇，允許加入「襯字」', '近體詩分為絕句與律詩兩大類'],
                exp: '宋詞句式長短參差，故稱「長短句」，並非每句字數相同。'
              }
            ];
            const c = F.pick(items);
            return {
              type: 'choice',
              question: c.q,
              options: [c.ans, ...c.bad],
              answer: c.ans,
              explanation: c.exp
            };
          }
        },
        {
          templateId: 'dch_poem_match_s',
          tier: 'S',
          angle: 'reverse',
          gen() {
            const target = F.pick(POETRY_ITEMS);
            const others = POETRY_ITEMS.filter(p => p.season !== target.season).sort(() => Math.random() - 0.5).slice(0, 3);
            return {
              type: 'choice',
              question: `下列哪一組古典詩詞名句所描寫的季節是「**${target.season}**」？`,
              options: [target.quote, others[0].quote, others[1].quote, others[2].quote],
              answer: target.quote,
              explanation: target.clue
            };
          }
        }
      ],

      '文言文基礎與虛實詞': [
        {
          templateId: 'dch_class_pick_a',
          tier: 'A',
          angle: 'concept',
          gen() {
            const item = F.pick(CLASSICAL_ITEMS.filter(i => i.tier !== 'C'));
            return {
              type: 'choice',
              question: item.q,
              options: item.opts,
              answer: item.ans,
              explanation: item.exp
            };
          }
        },
        {
          templateId: 'dch_class_c',
          tier: 'C',
          angle: 'forward',
          gen() {
            const item = F.pick(CLASSICAL_ITEMS);
            return {
              type: 'choice',
              question: item.q,
              options: item.opts,
              answer: item.ans,
              explanation: item.exp
            };
          }
        },
        {
          templateId: 'dch_class_word_b',
          tier: 'B',
          angle: 'forward',
          gen() {
            const pairs = [
              { word: '顧', sent: '「顧」野有麥場（《狼》）', mean: '回頭看、環視', wrong: ['照顧', '拜訪', '但是'] },
              { word: '湯', sent: '赴「湯」蹈火', mean: '熱水', wrong: ['菜湯', '河流', '太陽'] },
              { word: '兵', sent: '棄甲曳「兵」而走', mean: '兵器、武器', wrong: ['士兵', '軍隊', '戰爭'] },
              { word: '走', sent: '諸兒競「走」取之（《世說新語》）', mean: '奔跑', wrong: ['慢行', '離開', '逃亡'] },
              { word: '去', sent: '相「去」復幾許', mean: '距離、離開', wrong: ['前往', '去掉', '過去'] },
              { word: '書', sent: '家「書」抵萬金', mean: '信件', wrong: ['書籍', '書法', '書桌'] },
              { word: '微', sent: '「微」斯人，吾誰與歸（《岳陽樓記》）', mean: '如果沒有', wrong: ['微小', '稍微', '隱密'] }
            ];
            const item = F.pick(pairs);
            return {
              type: 'choice',
              question: `文言詞句「${item.sent}」中，引號內的「${item.word}」字古義為何？`,
              options: [item.mean, ...item.wrong],
              answer: item.mean,
              explanation: `古文中「${item.word}」在句中解釋為「${item.mean}」。`
            };
          }
        }
      ],

      '語文常識與書信題辭': [
        {
          templateId: 'dch_cult_pick_b',
          tier: 'B',
          angle: 'concept',
          gen() {
            const item = F.pick(CULTURE_ITEMS);
            return {
              type: 'choice',
              question: item.q,
              options: item.opts,
              answer: item.ans,
              explanation: item.exp
            };
          }
        },
        {
          templateId: 'dch_cult_adv_s',
          tier: 'S',
          angle: 'concept',
          gen() {
            const adv = CULTURE_ITEMS.filter(i => i.tier === 'A' || i.tier === 'S');
            const item = F.pick(adv);
            return {
              type: 'choice',
              question: item.q,
              options: item.opts,
              answer: item.ans,
              explanation: item.exp
            };
          }
        }
      ],

      '閱讀題組與文意推論': [
        {
          templateId: 'dch_infer_b',
          tier: 'B',
          angle: 'context',
          gen() {
            const passages = [
              {
                q: '「一塊石頭若只放在路旁，不過是絆腳的障礙；若經過匠師雕琢，便能成為支撐橋梁的基石。」這段話最主要想傳達什麼道理？',
                ans: '歷經磨練與培養，平凡之材也能發揮重要價值',
                bad: ['建築橋梁應該挑選最昂貴的石材', '路旁的石頭必須立刻清除以免發生危險', '每個人天生的才能都早已固定無法改變'],
                exp: '作者透過石頭經雕琢成基石的比喻，強調後天歷練與自我提升的重要性。'
              },
              {
                q: '「真正自信的人，不必靠貶低別人來墊高自己；就像高大的樹，從不害怕身邊也長出另一棵樹。」這句話的主旨為何？',
                ans: '內心篤定的人能欣賞他人成就，不須透過打壓證明自己',
                bad: ['種樹時兩棵大樹不應種得太靠近', '與人競爭時應該盡力找出對方的弱點', '謙虛的人永遠不會承認自己的優點'],
                exp: '以大樹共榮類比真正自信者的寬容氣度。'
              },
              {
                q: '「急著趕路的人往往只盯著終點，卻錯過了沿途提醒他方向的里程碑。」這句話提醒我們做人處事應注意什麼？',
                ans: '追求目標時也應留意過程中的細節與回饋',
                bad: ['出門旅行前應該先背熟所有里程碑數字', '走路速度越慢就一定能越早到達終點', '設定人生目標會讓人感到焦慮，不如不設'],
                exp: '里程碑象徵過程中的檢核與指引，提醒勿因急功近利而忽略重要線索。'
              },
              {
                q: '「許多看似突然降臨的好運，其實都是過去無數次沒人看見的準備所累積的結果。」下列哪一則名言最能呼應這句話？',
                ans: '機會是留給準備好的人',
                bad: ['天有不測風雲，人有旦夕禍福', '江山易改，本性難移', '塞翁失馬，焉知非福'],
                exp: '強調平日默默累積實力才是抓住機會的關鍵。'
              }
            ];
            const item = F.pick(passages);
            return {
              type: 'choice',
              question: item.q,
              options: [item.ans, ...item.bad],
              answer: item.ans,
              explanation: item.exp
            };
          }
        },
        {
          templateId: 'dch_order_s',
          tier: 'S',
          angle: 'reverse',
          gen() {
            const orders = [
              {
                q: '將下列四個句子重組為語意最連貫的段落：\n(甲) 最後終於在拂曉時分，看見一輪紅日躍出雲海。\n(乙) 我們在伸手不見五指的凌晨踏上登山步道。\n(丙) 隨著海拔漸高，寒風刺骨，雙腿也越來越沉重。\n(丁) 但遠方天際透出的一絲微光，讓我們決定咬牙撐下去。',
                ans: '乙丙丁甲',
                bad: ['乙丁丙甲', '丙乙丁甲', '乙甲丙丁'],
                exp: '依時間與情感轉折順序：凌晨出發(乙)→爬坡疲憊(丙)→見微光鼓舞(丁)→拂曉見日出(甲)。'
              },
              {
                q: '將下列四個句子重組為最通順的段落：\n(甲) 因此，學習辨別資料來源的真偽變得至關重要。\n(乙) 網路搜尋引擎讓我們在幾秒內就能取得海量資訊。\n(丙) 然而，這些資訊往往良莠不齊，甚至夾雜蓄意捏造的假訊息。\n(丁) 唯有養成多方查證的習慣，我們才不會被片面之詞牽著鼻子走。',
                ans: '乙丙甲丁',
                bad: ['乙甲丙丁', '丙乙甲丁', '甲乙丙丁'],
                exp: '先敘便利現況(乙)→轉折點出問題(丙)→推導重要性(甲)→總結具體做法(丁)。'
              }
            ];
            const item = F.pick(orders);
            return {
              type: 'choice',
              question: item.q,
              options: [item.ans, ...item.bad],
              answer: item.ans,
              explanation: item.exp
            };
          }
        }
      ]
    };
  }

  // 為六個學期分別註冊國文靜態題（含該年級閱讀題組）與動態多切角模板
  const dynamicTemplates = buildChineseDynamicTemplates();
  const ALL_SEMESTERS = ['七上', '七下', '八上', '八下', '九上', '九下'];

  ALL_SEMESTERS.forEach(semester => {
    const staticList = [];

    // 1. 納入適合該年級的共讀閱讀題組
    READING_GROUPS.filter(g => g.semesters.includes(semester)).forEach(g => {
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
          question: q.question,
          options: q.options,
          answer: q.answer,
          explanation: q.explanation
        });
      });
    });

    // 2. 納入精選文言與文化常識靜態題
    CLASSICAL_ITEMS.forEach((item, idx) => {
      staticList.push({
        id: `SCH-CL-${semester}-${idx}`,
        templateId: `sch_cl_${idx}`,
        subject: 'chinese',
        semester,
        conceptTag: '文言文基礎與虛實詞',
        tier: item.tier,
        angle: 'concept',
        type: 'choice',
        question: item.q,
        options: item.opts,
        answer: item.ans,
        explanation: item.exp
      });
    });

    CULTURE_ITEMS.forEach((item, idx) => {
      staticList.push({
        id: `SCH-CU-${semester}-${idx}`,
        templateId: `sch_cu_${idx}`,
        subject: 'chinese',
        semester,
        conceptTag: '語文常識與書信題辭',
        tier: item.tier,
        angle: 'concept',
        type: 'choice',
        question: item.q,
        options: item.opts,
        answer: item.ans,
        explanation: item.exp
      });
    });

    NS.registerQuestionBank('chinese', semester, staticList, dynamicTemplates);
  });
})(window);
