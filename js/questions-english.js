/**
 * ============================================================================
 * 國中七～九年級「英文科」全六冊 100% 挑戰級題庫與 20% 短文閱讀問答引擎
 * ============================================================================
 * 全系列規格：
 * 1. 全題庫 100% 壓軸挑戰級（tier: 'S'），對標頂尖私中段考與會考 5A++ 滿分難度。
 * 2. 內建 12 篇高素養英文短文閱讀問答題組（每篇 3 題深度推論／細節陷阱／詞義推測問答），
 *    每張試卷固定配額 20% 短文閱讀問答題（30 題卷固定 6 題＝2 篇；會考 43 題卷固定 9 題＝3 篇）。
 * 3. 涵蓋高階文意字彙與易混淆字辨析、高難度不規則動詞三態陷阱、私中必考複合文法、
 *    高階介系詞／動片語與文法除錯改寫。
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

  const ENGLISH_CURRICULUM = {
    '七上': make3Ver(
      ['Unit 1～2：高階字彙、Be動詞／所有格／主詞一致陷阱與短文閱讀問答', 'Lesson 1～2：進階單字、所有格代名詞與短文閱讀問答'],
      ['文意字彙與單字拼寫', '基礎時態與句型文法', '英文閱讀與對話理解'],
      ['Unit 3～4：祈使句附加問句、現在進行式與時間方位介系詞辨析', 'Lesson 3～4：祈使句、現在進行式、介系詞片語與短文閱讀問答'],
      ['基礎時態與句型文法', '介系詞與片語搭配', '英文閱讀與對話理解'],
      ['Unit 5～6：There be 就近原則、可數不可數量詞陷阱與短文閱讀問答', 'Lesson 5～6：There be 複合句型、數量詞與短文閱讀問答'],
      ['文意字彙與單字拼寫', '介系詞與片語搭配', '英文閱讀與對話理解']
    ),
    '七下': make3Ver(
      ['Unit 1～2：現在簡單式、三單一致陷阱、頻率副詞與短文閱讀問答', 'Lesson 1～2：現在簡單式、助動詞陷阱、頻率副詞與短文閱讀問答'],
      ['文意字彙與單字拼寫', '基礎時態與句型文法', '英文閱讀與對話理解'],
      ['Unit 3～4：How much/many、量詞辨析、情態助動詞與短文閱讀問答', 'Lesson 3～4：可數不可數進階量詞、介系詞搭配與短文閱讀問答'],
      ['介系詞與片語搭配', '基礎時態與句型文法', '英文閱讀與對話理解'],
      ['Unit 5～6：過去簡單式、不規則動詞三態陷阱與短文閱讀問答', 'Lesson 5～6：過去簡單式、易錯不規則動詞與短文閱讀問答'],
      ['文意字彙與單字拼寫', '進階文法與動詞變化', '英文閱讀與對話理解']
    ),
    '八上': make3Ver(
      ['Unit 1～2：過去進行式、when/while 時態對比、不規則動詞與短文閱讀問答', 'Lesson 1～2：過去進行式、動名詞／不定詞與短文閱讀問答'],
      ['文意字彙與單字拼寫', '進階文法與動詞變化', '英文閱讀與對話理解'],
      ['Unit 3～4：不定詞 (to V) 與動名詞 (V-ing) 語意差異、花費四動詞辨析', 'Lesson 3～4：不定詞動名詞、spend/cost/take/pay 與短文閱讀問答'],
      ['進階文法與動詞變化', '介系詞與片語搭配', '英文閱讀與對話理解'],
      ['Unit 5～6：未來式時態陷阱、交通介系詞片語與短文閱讀問答', 'Lesson 5～6：未來式條件句、交通片語與短文閱讀問答'],
      ['文意字彙與單字拼寫', '進階文法與動詞變化', '英文閱讀與對話理解']
    ),
    '八下': make3Ver(
      ['Unit 1～2：形容詞比較級／最高級修飾、連綴動詞與短文閱讀問答', 'Lesson 1～2：比較級進階句型、連綴動詞與短文閱讀問答'],
      ['文意字彙與單字拼寫', '進階文法與動詞變化', '英文閱讀與對話理解'],
      ['Unit 3～4：情態副詞辨誤、感官與使役動詞（主動／被動補語）挑戰', 'Lesson 3～4：副詞比較級、使役感官動詞壓軸與短文閱讀問答'],
      ['進階文法與動詞變化', '子句語態與私中必考文法', '英文閱讀與對話理解'],
      ['Unit 5～6：從屬連接詞 (although/unless/if) 與數量代名詞一致', 'Lesson 5～6：條件讓步子句、複合代名詞與短文閱讀問答'],
      ['子句語態與私中必考文法', '文意字彙與單字拼寫', '英文閱讀與對話理解']
    ),
    '九上': make3Ver(
      ['Unit 1～2：現在完成式 (since/for/been/gone) 與情緒分詞形容詞', 'Lesson 1～2：現在完成式延續動詞陷阱、分詞形容詞與短文閱讀問答'],
      ['子句語態與私中必考文法', '文意字彙與單字拼寫', '英文閱讀與對話理解'],
      ['Unit 3～4：被動語態（含雙受詞／感官使役被動）與附加問句否定陷阱', 'Lesson 3～4：進階被動語態、否定副詞附加問句與短文閱讀問答'],
      ['子句語態與私中必考文法', '介系詞與片語搭配', '英文閱讀與對話理解'],
      ['Unit 5～6：名詞子句、間接問句語序陷阱與關係代名詞壓軸', 'Lesson 5～6：間接問句 (whether/wh-) 與關係子句挑戰'],
      ['子句語態與私中必考文法', '進階文法與動詞變化', '英文閱讀與對話理解']
    ),
    '九下': make3Ver(
      ['Unit 1～2：非限定關係子句、倒裝附和句 (so/neither) 與過去完成式', 'Lesson 1～2：進階關代、對等連接詞主詞一致與短文閱讀問答'],
      ['子句語態與私中必考文法', '文意字彙與單字拼寫', '英文閱讀與對話理解'],
      ['Unit 3～4：會考 5A++ 核心文法總複習、文法除錯與長篇閱讀問答', 'Lesson 3～4：高階語法辨誤、高頻片語與素養閱讀問答'],
      ['子句語態與私中必考文法', '介系詞與片語搭配', '英文閱讀與對話理解'],
      ['九下會考 5A++ 全挑戰綜合：高階字彙、文法陷阱與 20% 短文閱讀問答', '九下會考全真挑戰：字彙、句型辨誤與深度閱讀問答'],
      ['文意字彙與單字拼寫', '子句語態與私中必考文法', '英文閱讀與對話理解']
    )
  };

  NS.registerSubjectCurriculum('english', ENGLISH_CURRICULUM);

  /**
   * ============================================================================
   * 1. 高階文意字彙與易混淆字庫（36 題全數 S 級挑戰）
   * ============================================================================
   */
  const VOCAB_ITEMS = [
    { tier: 'S', word: 'convenient', hint: 'c________t（方便的）', sent: 'Although the new subway line is extremely ________ for commuters, ticket prices have risen slightly.', wrong: ['conventional', 'confident', 'controversial'], note: 'convenient（方便的）主詞不可為人，常與 conventional（傳統的）混淆。' },
    { tier: 'S', word: 'disappointed', hint: 'd__________d（失望的）', sent: 'Despite months of rigorous training, the athletes felt deeply ________ when the final match was canceled.', wrong: ['disappointing', 'disappeared', 'distinguished'], note: '修飾「人感到失望」須用過去分詞 disappointed；修飾事物才用 disappointing。' },
    { tier: 'S', word: 'environment', hint: 'e_________t（環境）', sent: 'Reducing single-use plastics is one of the most practical steps we can take to protect the marine ________.', wrong: ['equipment', 'entertainment', 'experiment'], note: 'environment（環境）常與 equipment（設備）、experiment（實驗）並列考辨識。' },
    { tier: 'S', word: 'communicate', hint: 'c_________e（溝通）', sent: 'Even without sharing a native language, travelers can still ________ effectively through gestures and expressions.', wrong: ['concentrate', 'compensate', 'complicate'], note: 'communicate（溝通）常與 concentrate（專注）、complicate（使複雜）混淆。' },
    { tier: 'S', word: 'responsible', hint: 'r_________e（負責任的）', sent: 'Scientists warned that human industrial activity is largely ________ for the rapid melting of Arctic ice.', wrong: ['reasonable', 'respectable', 'remarkable'], note: 'be responsible for（對……負責／是……的成因）為私中與會考壓軸片語。' },
    { tier: 'S', word: 'encourage', hint: 'e_______e（鼓勵）', sent: 'Innovative teachers always ________ students to question assumptions rather than memorize facts blindly.', wrong: ['encounter', 'enlarge', 'endanger'], note: 'encourage sb. to V（鼓勵某人做某事），注意與 encounter（遭遇）區辨。' },
    { tier: 'S', word: 'appreciate', hint: 'a________e（感激；欣賞）', sent: 'We truly ________ your willingness to volunteer on such short notice during the typhoon relief effort.', wrong: ['approach', 'approve', 'appoint'], note: 'appreciate 後接名詞或 V-ing（不可直接接人作受詞），意為「感激、欣賞」。' },
    { tier: 'S', word: 'atmosphere', hint: 'a________e（大氣層；氣氛）', sent: 'The dim lighting and soft jazz music created a relaxing ________ where guests could talk comfortably.', wrong: ['attitude', 'audience', 'authority'], note: 'atmosphere 除指地球「大氣層」，在閱讀與字彙題常考「環境氣氛」。' },
    { tier: 'S', word: 'consequence', hint: 'c_________e（後果；結果）', sent: 'Ignoring warning signs of fatigue during long-distance driving can lead to a tragic ________.', wrong: ['confidence', 'convenience', 'conference'], note: 'consequence 指「（尤指負面的）後果」，常考 lead to / face the consequences。' },
    { tier: 'S', word: 'concentrate', hint: 'c_________e（專心；集中）', sent: 'With constant phone notifications popping up, many teenagers find it hard to ________ on a single chapter.', wrong: ['congratulate', 'contribute', 'construct'], note: 'concentrate on + N/V-ing 意為「專注於……」。' },
    { tier: 'S', word: 'embarrassed', hint: 'e_________d（尷尬的）', sent: 'Jason turned bright red and felt terribly ________ after accidentally calling his English teacher "Mom."', wrong: ['embarrassing', 'encouraged', 'exhausted'], note: '人感到尷尬用 embarrassed；事物令人尷尬用 embarrassing。' },
    { tier: 'S', word: 'independent', hint: 'i_________t（獨立的）', sent: 'Studying abroad for a year taught Emily to become more ________ and handle unexpected problems calmly.', wrong: ['incredible', 'industrial', 'intelligent'], note: 'independent（獨立的）常配介系詞 of（be independent of 不依賴……）。' },
    { tier: 'S', word: 'opportunity', hint: 'o_________y（機會）', sent: 'The international science fair offers junior high students a rare ________ to present their research overseas.', wrong: ['operation', 'opinion', 'opposition'], note: 'opportunity（機會）常搭配 take / seize / miss an opportunity。' },
    { tier: 'S', word: 'persuade', hint: 'p______e（說服）', sent: 'It took Dr. Lin nearly an hour to ________ the stubborn patient to follow the new diet plan.', wrong: ['perform', 'permit', 'pretend'], note: 'persuade sb. to V 意為「說服某人去做某事」。' },
    { tier: 'S', word: 'recommend', hint: 'r_______d（推薦；建議）', sent: 'The librarian strongly ________s reading at least two biographies before writing the history report.', wrong: ['recognize', 'recover', 'remind'], note: 'recommend + V-ing（不可接 sb. to V 而是 recommend that sb. (should) V）。' },
    { tier: 'S', word: 'significant', hint: 's_________t（重大的；顯著的）', sent: 'Replacing diesel buses with electric ones has made a ________ reduction in urban air pollution.', wrong: ['sensitive', 'similar', 'sufficient'], note: 'significant（顯著重大的）為高頻閱讀與字彙壓軸詞。' },
    { tier: 'S', word: 'temporary', hint: 't_______y（暫時的）', sent: 'The bridge closure is only ________; engineers expect traffic to return to normal within two weeks.', wrong: ['terrible', 'traditional', 'thorough'], note: 'temporary（暫時的）反義詞為 permanent（永久的）。' },
    { tier: 'S', word: 'efficient', hint: 'e_______t（有效率的）', sent: 'Using a well-structured study schedule is far more ________ than staying up all night cramming.', wrong: ['effective', 'elegant', 'enormous'], note: 'efficient 強調「省時省力高效率」；注意與 effective（有效果的）語境區辨。' },
    { tier: 'S', word: 'hesitate', hint: 'h______e（猶豫）', sent: 'If you have any questions about the lab safety rules, please do not ________ to ask the instructor.', wrong: ['handle', 'harvest', 'highlight'], note: 'hesitate to V（猶豫做某事），常用否定句 Don\'t hesitate to ask。' },
    { tier: 'S', word: 'influence', hint: 'i_______e（影響）', sent: 'Short-form videos on social media have a powerful ________ on how teenagers form opinions about news.', wrong: ['increase', 'instance', 'insurance'], note: 'have an influence on...（對……有影響），可作動詞或名詞。' },
    { tier: 'S', word: 'maintain', hint: 'm______n（維持；保養）', sent: 'Regular exercise and balanced nutrition are essential to ________ both physical stamina and mental clarity.', wrong: ['measure', 'mention', 'manage'], note: 'maintain（維持、保養），常考 maintain balance / health / a relationship。' },
    { tier: 'S', word: 'predict', hint: 'p_____t（預測）', sent: 'Even with advanced satellites, meteorologists still struggle to ________ the exact path of every typhoon.', wrong: ['prevent', 'protect', 'provide'], note: 'predict（預測）與 prevent（阻止）、protect（保護）為私中必考形似字組。' },
    { tier: 'S', word: 'recognize', hint: 'r_______e（認出；認可）', sent: 'Because Alex had grown so tall over the summer, his cousin barely ________d him at the airport.', wrong: ['realize', 'remind', 'require'], note: 'recognize（認出、承認）與 realize（領悟、實現）常並列測驗語境辨析。' },
    { tier: 'S', word: 'survive', hint: 's_____e（存活；倖存）', sent: 'Desert plants have evolved thick waxy skin and deep roots in order to ________ extreme heat and drought.', wrong: ['supply', 'support', 'suspect'], note: 'survive 可直接作及物動詞（survive a disaster / extreme heat），不加介系詞。' },
    { tier: 'S', word: 'available', hint: 'a_______e（可取得的；有空的）', sent: 'All seats for the charity concert were sold out in minutes, leaving no tickets ________ at the door.', wrong: ['acceptable', 'affordable', 'admirable'], note: 'available（可用的、有空的），常置於名詞後作後位修飾（no tickets available）。' },
    { tier: 'S', word: 'contribute', hint: 'c________e（貢獻；促成）', sent: 'Lack of sleep and excessive screen time both ________ to poor concentration in morning classes.', wrong: ['combine', 'compete', 'confirm'], note: 'contribute to + N/V-ing 意為「促成、導致、貢獻於……」，to 為介系詞！' },
    { tier: 'S', word: 'essential', hint: 'e_______l（必要的；不可或缺的）', sent: 'Clean drinking water is ________ for every living organism on Earth to function properly.', wrong: ['energetic', 'enormous', 'especial'], note: 'be essential for / to... 意為「對……不可或缺」。' },
    { tier: 'S', word: 'flexible', hint: 'f______e（有彈性的）', sent: 'To adapt to sudden weather changes during the mountain hike, our group kept the itinerary ________.', wrong: ['familiar', 'faithful', 'fragile'], note: 'flexible（有彈性的、靈活的）反義詞為 rigid（僵化的）。' },
    { tier: 'S', word: 'gradually', hint: 'g_______y（逐漸地）', sent: 'As the sun rose above the misty valley, the dense fog ________ faded away to reveal the river.', wrong: ['generously', 'genuinely', 'gratefully'], note: 'gradually（逐漸地）用來描述緩慢連續的變化過程。' },
    { tier: 'S', word: 'necessary', hint: 'n_______y（必要的）', sent: 'Before conducting the chemical experiment, it is ________ to verify that every safety goggle fits tightly.', wrong: ['nervous', 'neutral', 'negative'], note: 'It is necessary (for sb.) to V 為高頻虛主詞句型。' },
    { tier: 'S', word: 'experience', hint: 'e________e（經驗；經歷）', sent: 'Volunteering at the wildlife rescue center turned out to be a life-changing ________ for the entire class.', wrong: ['existence', 'excellence', 'expense'], note: 'experience 指「一次經歷」為可數名詞，指「工作經驗」為不可數名詞。' },
    { tier: 'S', word: 'determined', hint: 'd________d（下定決心的）', sent: 'Even after failing twice, Sophia remained ________ to master the violin concerto before the audition.', wrong: ['delivered', 'depressed', 'demanded'], note: 'be determined to V 意為「下定決心要做某事」。' }
  ];

  /**
   * ============================================================================
   * 2. 高難度不規則動詞三態陷阱庫（20 組私中必錯三態）
   * ============================================================================
   */
  const IRREGULAR_VERBS = [
    { base: 'lie', past: 'lay', pp: 'lain', meaning: '躺、位於（不及物）' },
    { base: 'lay', past: 'laid', pp: 'laid', meaning: '放置、產卵（及物）' },
    { base: 'rise', past: 'rose', pp: 'risen', meaning: '上升、升起（不及物）' },
    { base: 'choose', past: 'chose', pp: 'chosen', meaning: '選擇' },
    { base: 'forbid', past: 'forbade', pp: 'forbidden', meaning: '禁止' },
    { base: 'hide', past: 'hid', pp: 'hidden', meaning: '躲藏、隱藏' },
    { base: 'shake', past: 'shook', pp: 'shaken', meaning: '搖動、震動' },
    { base: 'strike', past: 'struck', pp: 'struck', meaning: '打擊、襲擊' },
    { base: 'tear', past: 'tore', pp: 'torn', meaning: '撕破、扯裂' },
    { base: 'wear', past: 'wore', pp: 'worn', meaning: '穿著、磨損' },
    { base: 'freeze', past: 'froze', pp: 'frozen', meaning: '結冰、冷凍' },
    { base: 'overcome', past: 'overcame', pp: 'overcome', meaning: '克服、戰勝' },
    { base: 'withdraw', past: 'withdrew', pp: 'withdrawn', meaning: '撤回、提領' },
    { base: 'steal', past: 'stole', pp: 'stolen', meaning: '偷竊' },
    { base: 'swear', past: 'swore', pp: 'sworn', meaning: '發誓' },
    { base: 'sink', past: 'sank', pp: 'sunk', meaning: '下沉' },
    { base: 'shrink', past: 'shrank', pp: 'shrunk', meaning: '縮水、收縮' },
    { base: 'arise', past: 'arose', pp: 'arisen', meaning: '產生、出現' },
    { base: 'forgive', past: 'forgave', pp: 'forgiven', meaning: '原諒' },
    { base: 'bite', past: 'bit', pp: 'bitten', meaning: '咬' }
  ];

  /**
   * ============================================================================
   * 3. 魔王級文法陷阱題庫（全數 S 級挑戰）
   * ============================================================================
   */
  const GRAMMAR_BASIC_ITEMS = [
    { tier: 'S', q: 'The number of students who cycle to school ________ increased sharply since the bike lane opened, while a number of teachers still ________ to drive.', ans: 'has; prefer', opts: ['has; prefer', 'have; prefers', 'has; prefers', 'have; prefer'], exp: 'The number of + 複數名詞表「……的數目」配單數動詞 has；a number of + 複數名詞表「許多」配複數動詞 prefer。' },
    { tier: 'S', q: 'Neither of the proposed schedules ________ practical because both conflict with the mid-term exams.', ans: 'is', opts: ['is', 'are', 'were', 'have been'], exp: 'Neither of + 複數名詞在正式文法測驗中視為單數主詞，須搭配單數動詞 is。' },
    { tier: 'S', q: 'There ________ a pair of leather gloves and several notebooks lying on the lab bench just now.', ans: 'was', opts: ['was', 'were', 'has', 'had'], exp: 'There be 句型採「就近原則」，緊接其後為單數 a pair of leather gloves，且時間為 just now（過去式），故選 was。' },
    { tier: 'S', q: 'We have ________ time left before the boarding gate closes, so we had better hurry instead of browsing the duty-free shops.', ans: 'little', opts: ['little', 'a little', 'few', 'a few'], exp: 'time 為不可數名詞（排除 few/a few），語意強調「幾乎沒有時間了（否定含義）」須選 little（a little 表尚有一些）。' },
    { tier: 'S', q: 'One of the most talented violinists in our district ________ chosen to perform at the National Concert Hall every year.', ans: 'is', opts: ['is', 'are', 'were', 'have'], exp: 'One of + 最高級 + 複數名詞的主詞核心為單數 One，且有 every year 表習慣，故用單數被動 is。' },
    { tier: 'S', q: 'Don\'t forget ________ off the gas valve before leaving for the weekend, or it could cause a serious accident.', ans: 'to turn', opts: ['to turn', 'turning', 'turned', 'turn'], exp: 'forget to V 表「忘記要去做某事（尚未做）」；forget V-ing 表「忘記曾經做過某事」。' },
    { tier: 'S', q: 'After hiking uphill for three hours, the tired climbers stopped ________ a brief rest under the cedar trees.', ans: 'to take', opts: ['to take', 'taking', 'took', 'take'], exp: 'stop to V 表「停下原本動作去做另一件事（停下來休息）」；stop V-ing 表「停止正在做的事」。' },
    { tier: 'S', q: 'Seldom ________ late for her morning rehearsal, even when heavy rain delays the city buses.', ans: 'is Chloe', opts: ['is Chloe', 'Chloe is', 'does Chloe', 'Chloe does'], exp: '否定副詞 Seldom 置於句首須「部分倒裝」，原句 Chloe is seldom late 倒裝為 Seldom is Chloe late。' },
    { tier: 'S', q: 'Everyone in the two rival classes ________ eagerly waiting for the final results of the debate tournament.', ans: 'is', opts: ['is', 'are', 'were', 'be'], exp: '不定代名詞 Everyone 恆作單數主詞，不因後面介系詞片語 in the two rival classes 複數而改變，故用 is。' },
    { tier: 'S', q: 'Let\'s review the experiment notes one more time before the quiz, ________?', ans: 'shall we', opts: ['shall we', 'will you', 'do we', 'aren\'t we'], exp: 'Let\'s...（包含聽話者）的祈使句附加問句固定用 shall we；Let us...（請求允許）才用 will you。' },
    { tier: 'S', q: 'Not only the coach but also the players ________ surprised by how quickly the rookie adapted to the new defense.', ans: 'were', opts: ['were', 'was', 'is', 'has been'], exp: 'Not only A but also B 當主詞時採「就近原則」，靠近動詞的 the players 為複數，故選 were。' },
    { tier: 'S', q: 'Ten kilometers ________ a long distance for beginners to run without proper warm-up exercises.', ans: 'is', opts: ['is', 'are', 'were', 'have been'], exp: '表示時間、距離、金錢、重量的複數名詞視為「單一整體概念」，搭配單數動詞 is。' },
    { tier: 'S', q: 'Could you lend me ________ paper? I ran out of sheets while printing my science essay.', ans: 'some', opts: ['some', 'many', 'a few', 'several'], exp: '在表示禮貌請求並期待對方答應的疑問句中，修飾不可數名詞 paper 應使用 some（而非 any 或可數限定詞）。' },
    { tier: 'S', q: 'My twin brother and I share the same bedroom, ________ neither of us likes keeping the desk messy.', ans: 'and', opts: ['and', 'but', 'or', 'so'], exp: '前後語意順承且由 neither 承接否定事實，語意邏輯連貫最恰當為 and（若用 but 則語氣轉折不合）。' }
  ];

  const GRAMMAR_MID_ITEMS = [
    { tier: 'S', q: 'My grandfather used to ________ three cups of strong coffee daily, but now he is used to ________ herbal tea instead.', ans: 'drink; drinking', opts: ['drink; drinking', 'drinking; drink', 'drink; drink', 'drinking; drinking'], exp: 'used to + 原形 V（過去習慣）；be used to + V-ing（現在習慣於……），to 為介系詞。' },
    { tier: 'S', q: 'Because his bicycle chain broke on the way, Daniel had it ________ at a neighborhood repair shop.', ans: 'fixed', opts: ['fixed', 'fix', 'to fix', 'fixing'], exp: '使役動詞 have + 受詞（事物 it）+ 過去分詞 p.p.（表被修理），故選 fixed。' },
    { tier: 'S', q: 'While walking past the auditorium, we heard a group of choir students ________ a classical folk song.', ans: 'singing', opts: ['singing', 'to sing', 'sang', 'sung'], exp: '感官動詞 hear + 受詞 + V-ing / 原形 V（表主動進行），絕不可接 to V；學生是主動唱歌故非 sung。' },
    { tier: 'S', q: 'The more carefully you analyze the experiment data, ________ mistakes you will make in your conclusion.', ans: 'the fewer', opts: ['the fewer', 'the less', 'fewer', 'the fewest'], exp: '「愈……就愈……」句型為 The + 比較級..., the + 比較級...；mistakes 為可數複數名詞，故須用 the fewer。' },
    { tier: 'S', q: 'Unless the city ________ stricter flood controls soon, low-lying districts will face severe damage next typhoon season.', ans: 'adopts', opts: ['adopts', 'will adopt', 'adopted', 'has adopted'], exp: 'Unless (= if... not) 引導的條件副詞子句中，須以「現在簡單式」代替未來式，故用三單 adopts。' },
    { tier: 'S', q: 'The newly renovated library looks ________ than before, and the study rooms are ________ quieter.', ans: 'much brighter; far', opts: ['much brighter; far', 'more brighter; very', 'brightly; much', 'very brighter; more'], exp: '連綴動詞 look 後接形容詞比較級 brighter；修飾比較級須用 much / far / even / a lot，絕不可用 very 或重複 more。' },
    { tier: 'S', q: 'It ________ the engineering team almost eighteen months ________ the underwater tunnel safely.', ans: 'took; to complete', opts: ['took; to complete', 'spent; completing', 'cost; to complete', 'paid; completing'], exp: '虛主詞 It + take + 人 + 時間 + to V 表示「做某事花費某人多少時間」。' },
    { tier: 'S', q: 'Although the hikers had prepared thoroughly, they could ________ see the trail ahead once the thick fog rolled in.', ans: 'hardly', opts: ['hardly', 'hard', 'nearly', 'mostly'], exp: 'hardly 意為「幾乎不」（否定副詞）；hard 作副詞意為「努力地／猛烈地」，與句意不符。' },
    { tier: 'S', q: 'The principal spoke ________ of the volunteers who spent their entire winter break tutoring rural children.', ans: 'highly', opts: ['highly', 'high', 'height', 'higher'], exp: 'speak highly of sb. 為高階固定搭配，意為「高度讚揚某人」（high 指空間高度，highly 指抽象程度）。' },
    { tier: 'S', q: 'The box of antique porcelain plates was ________ fragile for the delivery worker ________ carry alone.', ans: 'too; to', opts: ['too; to', 'so; that', 'such; that', 'enough; to'], exp: 'too + adj. + (for sb.) + to V 表示「太……以致於無法……」。' },
    { tier: 'S', q: 'I don\'t think the homemade mango ice cream tastes ________; in fact, it tastes ________ than the famous shop\'s.', ans: 'bad; better', opts: ['bad; better', 'badly; better', 'bad; well', 'badly; more good'], exp: '連綴動詞 taste 後接形容詞 bad（非副詞 badly），good 的比較級為不規則變化 better。' },
    { tier: 'S', q: 'Not wanting to wake his baby sister, Leo avoided ________ any noise while tiptoeing down the stairs.', ans: 'making', opts: ['making', 'to make', 'make', 'made'], exp: '動詞 avoid / enjoy / mind / practice / finish / keep 後必須接動名詞 V-ing 作受詞。' },
    { tier: 'S', q: 'Kevin spent nearly half of his monthly allowance ________ reference books for the upcoming science competition.', ans: 'on', opts: ['on', 'in', 'for', 'to'], exp: '人 + spend + 金錢/時間 + on + 名詞（或 (in) + V-ing），後方為名詞片語 reference books 故用 on。' },
    { tier: 'S', q: 'Even though ________ raining cats and dogs outside, the outdoor night market stayed surprisingly crowded.', ans: 'it was', opts: ['it was', 'was it', 'there was', 'it had'], exp: 'Even though 引導讓步副詞子句，描述天氣須用虛主詞 it + be + V-ing，絕不可用 there was raining。' }
  ];

  const GRAMMAR_ADV_ITEMS = [
    { tier: 'S', q: 'Could you please explain ________ when the power suddenly went out during the physics presentation?', ans: 'what caused the projector to shut down', opts: ['what caused the projector to shut down', 'what did cause the projector shut down', 'why did the projector shut down', 'that what caused the projector to shut down'], exp: '間接問句須維持直述語序，且疑問詞 what 本身兼作子句主詞時，直接接過去式動詞 caused 即可。' },
    { tier: 'S', q: 'Mr. Chen ________ in Tokyo for five years before he moved back to Tainan, and he ________ to Kyoto twice since then.', ans: 'lived; has been', opts: ['lived; has been', 'has lived; has gone', 'lived; has gone', 'had been living; went'], exp: '前句為已結束的過去經歷用過去式 lived；後句表「去過（已回）」搭配 since then 用 has been to（has gone to 表人還在當地未回）。' },
    { tier: 'S', q: 'The mysterious stranger was seen ________ the back gate of the museum shortly before the painting vanished.', ans: 'to enter', opts: ['to enter', 'enter', 'entered', 'enters'], exp: '感官動詞（see/hear/watch）與使役動詞（make）改為「被動語態」時，後方原本省略的 to 必須還原：be seen to V！私中超經典必考！' },
    { tier: 'S', q: 'This documentary is the most thought-provoking film ________ has ever been screened at our school festival.', ans: 'that', opts: ['that', 'which', 'what', 'who'], exp: '先行詞 film 前有最高級 the most thought-provoking 修飾，關係代名詞必須選用 that。' },
    { tier: 'S', q: 'Dr. Wu rarely discusses his personal achievements during interviews, ________?', ans: 'does he', opts: ['does he', 'doesn\'t he', 'is he', 'didn\'t he'], exp: 'rarely（極少）具否定含義，附加問句須「前否後肯」，原句為現在簡單式三單一般動詞，故用 does he。' },
    { tier: 'S', q: 'Nobody knows for certain ________ the ancient temple will be reopened to tourists next spring or not.', ans: 'whether', opts: ['whether', 'if', 'that', 'which'], exp: '名詞子句表「是否」且與 or not 搭配時，正式語法與私中考試必選 whether。' },
    { tier: 'S', q: 'By the time the firefighters arrived at the warehouse, the fierce flames ________ already ________ the roof.', ans: 'had; destroyed', opts: ['had; destroyed', 'have; destroyed', 'were; destroying', 'did; destroy'], exp: 'By the time + 過去式子句，表示在過去某時間點「之前」已經完成的動作，主句須用過去完成式 had + p.p.。' },
    { tier: 'S', q: 'Taiwan\'s east coast, ________ is famous for its dramatic cliffs and turquoise ocean, attracts millions of visitors annually.', ans: 'which', opts: ['which', 'that', 'where', 'what'], exp: '逗號後的「非限定關係子句（補充說明）」絕不可使用 that，先行詞為地物且缺主詞故須選 which。' },
    { tier: 'S', q: '________ surprised every judge at the robotics contest was that the winning machine was built by seventh graders.', ans: 'What', opts: ['What', 'That', 'Which', 'Who'], exp: 'What = the thing that，在名詞子句中同時充當先行詞與主詞，意為「讓評審驚訝的事」。' },
    { tier: 'S', q: 'Neither the manager nor the engineers ________ able to identify the software bug before the deadline, and ________.', ans: 'were; neither was I', opts: ['were; neither was I', 'was; neither was I', 'were; so was I', 'was; neither did I'], exp: 'Neither A nor B 依就近原則隨 engineers 用複數 were；否定附和句承接 be 動詞須用 neither was I。' },
    { tier: 'S', q: 'The historic train station ________ into a community art museum last year and ________ by thousands of visitors since.', ans: 'was turned; has been visited', opts: ['was turned; has been visited', 'turned; has visited', 'was turning; was visited', 'has been turned; visited'], exp: '前句有 last year（過去被動 was turned）；後句有 since（現在完成被動 has been visited）。' },
    { tier: 'S', q: 'The scientist ________ research on biodegradable plastic won the global award will give a lecture here Friday.', ans: 'whose', opts: ['whose', 'who', 'which', 'whom'], exp: '關係代名詞後方緊接名詞 research，表「這位科學家的研究」，須選所有格關係代名詞 whose。' },
    { tier: 'S', q: 'My parents will not allow me to join the overnight camping trip ________ I finish all my review assignments first.', ans: 'unless', opts: ['unless', 'until if', 'as long as', 'although'], exp: 'unless 意為「除非……否則不……」，符合「除非先完成複習作業，否則父母不允許參加」的邏輯。' },
    { tier: 'S', q: 'The novel ________ by a local historian two decades ago has finally been adapted into a popular TV series.', ans: 'written', opts: ['written', 'writing', 'was written', 'which writing'], exp: '此處為關係子句省略（which was written → written），主詞 The novel 與 write 為被動關係，主句已有動詞 has been adapted，故選過去分詞 written。' }
  ];

  /**
   * ============================================================================
   * 4. 高階介系詞與動詞片語辨析庫（20 題全數 S 級挑戰）
   * ============================================================================
   */
  const PREP_ITEMS = [
    { tier: 'S', q: 'Fine cheese is made ________ fresh milk, whereas this handcrafted bench is made ________ recycled cedar wood.', ans: 'from; of', opts: ['from; of', 'of; from', 'from; from', 'of; by'], exp: 'be made from 用於看不出原材料的化學／質變製程（牛奶製起司）；be made of 用於仍看得出原材料的物理製造（木材製長椅）。' },
    { tier: 'S', q: 'All the graduating students are looking forward ________ the farewell concert that they have rehearsed for months.', ans: 'to attending', opts: ['to attending', 'to attend', 'for attending', 'attending'], exp: 'look forward to 中的 to 是介系詞，後方須接名詞或動名詞 V-ing（to attending）。' },
    { tier: 'S', q: 'The sudden landslide prevented the rescue vehicles ________ reaching the mountain village before sunset.', ans: 'from', opts: ['from', 'of', 'with', 'against'], exp: 'prevent / stop / keep + sb./sth. + from + V-ing 意為「阻止……做某事」。' },
    { tier: 'S', q: 'Due to a severe shortage of microchips, the tech company had to put ________ launching its new tablet until autumn.', ans: 'off', opts: ['off', 'out', 'up', 'away'], exp: 'put off（延期）後接 V-ing；put out 撲滅；put up 舉起／搭建；put away 收好。' },
    { tier: 'S', q: 'I can no longer put ________ his constant excuses for turning in group projects past the deadline.', ans: 'up with', opts: ['up with', 'off with', 'out of', 'down to'], exp: 'put up with（忍受、容忍）為私中必考三字高階動詞片語。' },
    { tier: 'S', q: 'Chiayi is famous ________ its savory turkey rice, while Mr. Lee is famous ________ an expert in traditional pottery.', ans: 'for; as', opts: ['for; as', 'as; for', 'to; as', 'with; for'], exp: 'be famous for（以某特色／特產聞名）；be famous as（以某身分／頭銜聞名）。' },
    { tier: 'S', q: 'While organizing her grandmother\'s attic, Claire unexpectedly came ________ a handwritten diary from 1955.', ans: 'across', opts: ['across', 'up with', 'out of', 'down with'], exp: 'come across 意為「偶然發現／偶遇」；come up with 想出；come down with 染上疾病。' },
    { tier: 'S', q: 'After brainstorming for three hours, the robotics club finally came ________ a clever solution to reduce battery weight.', ans: 'up with', opts: ['up with', 'across', 'out with', 'over to'], exp: 'come up with 意為「想出（主意、點子、解決方案）」。' },
    { tier: 'S', q: 'Instead ________ complaining about the rainy weather, why don\'t we take advantage ________ the quiet afternoon to visit the museum?', ans: 'of; of', opts: ['of; of', 'to; on', 'of; in', 'for; of'], exp: 'instead of + V-ing（代替／而不是……）；take advantage of（善加利用……）。' },
    { tier: 'S', q: 'The complex puzzle looked impossible at first, yet it turned ________ to be much simpler once we spotted the pattern.', ans: 'out', opts: ['out', 'down', 'over', 'into'], exp: 'turn out to be... 意為「結果竟然是……、最終證明是……」。' },
    { tier: 'S', q: 'Marcus politely turned ________ the job offer overseas because he wanted to stay close to his aging parents.', ans: 'down', opts: ['down', 'off', 'out', 'away'], exp: 'turn down 意為「婉拒、拒絕（提議／邀請）」，亦可指把音量調小。' },
    { tier: 'S', q: 'The committee consists ________ five science teachers and three student representatives from different grades.', ans: 'of', opts: ['of', 'in', 'with', 'from'], exp: 'consist of 意為「由……組成」（主動語態，不可寫成 is consisted of！）。' },
    { tier: 'S', q: 'Young drivers should be fully aware ________ the dangers of glancing at text messages even for two seconds.', ans: 'of', opts: ['of', 'to', 'with', 'for'], exp: 'be aware of... 意為「意識到、察覺到……」。' },
    { tier: 'S', q: 'Whether the outdoor astronomy camp will proceed smoothly depends entirely ________ the cloud cover tonight.', ans: 'on', opts: ['on', 'in', 'to', 'at'], exp: 'depend on 意為「取決於、仰賴」。' },
    { tier: 'S', q: 'We ran ________ of clean drinking water halfway up the ridge, so we had to refill our bottles at the mountain hut.', ans: 'out', opts: ['out', 'off', 'over', 'into'], exp: 'run out of + N 意為「用完、耗盡某物」。' },
    { tier: 'S', q: 'The historic lighthouse on the cliff belongs ________ the Maritime Bureau and is open only on weekends.', ans: 'to', opts: ['to', 'for', 'of', 'with'], exp: 'belong to（屬於）無被動語態且無進行式。' },
    { tier: 'S', q: 'Although Sophia felt nervous before the speech, she was totally capable ________ delivering it without notes.', ans: 'of', opts: ['of', 'to', 'for', 'in'], exp: 'be capable of + V-ing 意為「有能力做某事」（對比 be able to + 原形 V）。' },
    { tier: 'S', q: 'The award ceremony will take place ________ the morning of June 15 in the newly built main hall.', ans: 'on', opts: ['on', 'in', 'at', 'during'], exp: '特定日期的早中晚（the morning of June 15）一律使用介系詞 on。' },
    { tier: 'S', q: 'To everyone\'s surprise, the quiet transfer student gets along remarkably well ________ both teachers and classmates.', ans: 'with', opts: ['with', 'to', 'at', 'for'], exp: 'get along (well) with sb. 意為「與某人相處融洽」。' },
    { tier: 'S', q: 'Renewable energy sources now account ________ more than a quarter of the island\'s total electricity supply.', ans: 'for', opts: ['for', 'to', 'of', 'with'], exp: 'account for 意為「佔（比例）；解釋說明（原因）」，為高階閱讀超高頻片語。' }
  ];

  /**
   * ============================================================================
   * 5. 12 篇高素養英文短文閱讀問答題組（每篇 3 題問答＝36 題，全數 S 級挑戰）
   *    每張試卷固定配額 20% 短文閱讀問答（30題卷=6題/2篇；會考43題卷=9題/3篇）
   * ============================================================================
   */
  const ENGLISH_READING_GROUPS = [
    {
      groupId: 'EN-GRP-01',
      semesters: ['七上', '七下', '八上'],
      passageTitle: '【短文閱讀問答】The Hidden Green Shift at Taiwan\'s Night Markets',
      passage: 'Taiwan\'s night markets are famous worldwide for sizzling snacks, bright lanterns, and affordable prices. For decades, however, their convenience came with a heavy environmental cost: millions of single-use plastic bags, foam bowls, and bamboo skewers were thrown away every single night. Recently, several pilot night markets in Taipei and Taichung have launched a "reusable tableware" program. Visitors pay a small refundable deposit to borrow sanitized stainless-steel bowls and chopsticks, and return them at collection kiosks when finished. Although some stall owners initially worried that washing dishes would slow down service, the program actually reduced garbage collection fees by nearly forty percent and attracted younger customers who care deeply about sustainability.',
      questions: [
        {
          id: 'EN-GRP-01-Q1', tier: 'S', angle: 'context', groupOrder: 1,
          question: 'According to the passage, why were some night market stall owners hesitant about the reusable tableware program at first?',
          options: [
            'They feared that handling and washing reusable dishes might slow down their service.',
            'They believed stainless-steel bowls would ruin the taste of traditional snacks.',
            'They thought younger customers preferred using foam bowls over metal ones.',
            'They were forced to pay higher garbage collection fees to join the program.'
          ],
          answer: 'They feared that handling and washing reusable dishes might slow down their service.',
          explanation: '文中明確指出 "Although some stall owners initially worried that washing dishes would slow down service..."。'
        },
        {
          id: 'EN-GRP-01-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: 'What unexpected benefit did the pilot night markets experience after adopting the reusable tableware system?',
          options: [
            'Garbage collection costs dropped by almost 40% and eco-conscious young visitors were drawn in.',
            'Food prices doubled because customers refused to return the borrowed chopsticks.',
            'Single-use plastic bags became completely free for all tourists.',
            'Every night market in Taiwan closed down its food stalls for one month.'
          ],
          answer: 'Garbage collection costs dropped by almost 40% and eco-conscious young visitors were drawn in.',
          explanation: '末句說明該計畫使垃圾清運費大減近四成，並吸引重視永續的年輕族群。'
        },
        {
          id: 'EN-GRP-01-Q3', tier: 'S', angle: 'reverse', groupOrder: 3,
          question: 'In the passage, what does the word "refundable" in "a small refundable deposit" most likely mean?',
          options: [
            'Able to be paid back to the customer once the borrowed items are returned',
            'Required to be paid every hour while eating at the market',
            'Donated permanently to foreign charities without any return',
            'Hidden from customers until they leave the city'
          ],
          answer: 'Able to be paid back to the customer once the borrowed items are returned',
          explanation: '由前後文 "borrow ... and return them at collection kiosks" 可推斷 refundable deposit 意為「可退還的押金」。'
        }
      ]
    },
    {
      groupId: 'EN-GRP-02',
      semesters: ['七上', '七下', '八上'],
      passageTitle: '【短文閱讀問答】Why Honeybees Dance to Share Directions',
      passage: 'When a honeybee discovers a rich patch of blooming flowers far from its hive, it does not keep the secret to itself. Instead, it flies straight home and performs a remarkable "waggle dance" on the vertical honeycomb in complete darkness. Biologists spent decades decoding this tiny movement and found that it functions like a living GPS map. The angle of the bee\'s dance relative to straight up tells other bees the exact direction of the flowers compared to the position of the sun. Meanwhile, the length of the waggle run indicates how far away the food source lies—roughly one second of waggling equals about one kilometer. By combining direction, distance, and even floral scents carried on its body, a single scout bee can guide hundreds of hive mates to the exact same meadow within minutes.',
      questions: [
        {
          id: 'EN-GRP-02-Q1', tier: 'S', angle: 'context', groupOrder: 1,
          question: 'How does a scout honeybee communicate the distance to a newly discovered flower patch?',
          options: [
            'By varying the duration of its waggle run during the dance',
            'By flying in front of every hive mate all the way back to the meadow',
            'By singing louder when the flowers are closer to the hive',
            'By drawing visible lines on the outside wall of the hive in sunlight'
          ],
          answer: 'By varying the duration of its waggle run during the dance',
          explanation: '文中說明 "the length of the waggle run indicates how far away the food source lies—roughly one second ... equals about one kilometer"。'
        },
        {
          id: 'EN-GRP-02-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: 'What does the author compare the honeybee\'s waggle dance to, and why is this comparison appropriate?',
          options: [
            'A living GPS map, because it conveys both precise direction and distance to a target location.',
            'A modern music concert, because bees dance solely to entertain their queen.',
            'A weather forecast, because it warns bees whenever a storm is approaching.',
            'A sports race, because only the fastest bee is allowed to collect nectar.'
          ],
          answer: 'A living GPS map, because it conveys both precise direction and distance to a target location.',
          explanation: '第三句比喻為 "a living GPS map"，因為舞步角度傳達方向、擺動時間傳達距離。'
        },
        {
          id: 'EN-GRP-02-Q3', tier: 'S', angle: 'reverse', groupOrder: 3,
          question: 'Which of the following statements is NOT supported by the passage?',
          options: [
            'Honeybees can only perform the waggle dance outdoors under bright sunlight.',
            'Scout bees also carry scents from the flowers on their bodies to help guide others.',
            'A waggle run lasting about two seconds would likely indicate flowers roughly two kilometers away.',
            'The direction of the dance is measured relative to the sun\'s position.'
          ],
          answer: 'Honeybees can only perform the waggle dance outdoors under bright sunlight.',
          explanation: '文章第二句明寫蜜蜂是在蜂巢內「完全黑暗的垂直蜂脾上（in complete darkness）」跳搖擺舞，故此選項與原文矛盾。'
        }
      ]
    },
    {
      groupId: 'EN-GRP-03',
      semesters: ['七上', '七下', '八上'],
      passageTitle: '【短文閱讀問答】A Community Library That Lends Drills Instead of Novels',
      passage: 'Think about the last time your family needed an electric drill to hang a single bookshelf or a sewing machine to repair a torn curtain. Studies estimate that the average household power drill is used for fewer than fifteen minutes during its entire lifetime before gathering dust in a closet. To tackle this waste, "Libraries of Things" have popped up in cities from Berlin to Taipei. Using an ordinary library card, residents can borrow camping tents, pressure washers, baking pans, and even musical instruments for a week at almost no cost. Supporters point out that sharing rarely used tools not only saves families money and storage space in cramped apartments, but also shrinks the carbon footprint created by manufacturing millions of duplicate machines.',
      questions: [
        {
          id: 'EN-GRP-03-Q1', tier: 'S', angle: 'context', groupOrder: 1,
          question: 'Why does the author mention that an average power drill is used for fewer than fifteen minutes in its lifetime?',
          options: [
            'To illustrate how wasteful it is for every household to buy tools they rarely use',
            'To warn readers that modern electric drills break down after fifteen minutes',
            'To prove that most people prefer building bookshelves by hand without tools',
            'To argue that hardware stores should double the warranty on power tools'
          ],
          answer: 'To illustrate how wasteful it is for every household to buy tools they rarely use',
          explanation: '作者舉電鑽一生平均使用不到 15 分鐘的數據，旨在突顯家家戶戶重複購買低頻工具造成的資源浪費。'
        },
        {
          id: 'EN-GRP-03-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: 'According to the passage, which of the following is NOT listed as an advantage of a "Library of Things"?',
          options: [
            'Helping borrowers earn a high monthly salary from tool factories',
            'Saving households money on expensive items used only occasionally',
            'Freeing up storage space inside small city apartments',
            'Reducing carbon emissions caused by producing excessive duplicate products'
          ],
          answer: 'Helping borrowers earn a high monthly salary from tool factories',
          explanation: '末句列出省錢、省居家空間與降低製造碳足跡三項優點，未提及讓借用者賺取工廠薪水。'
        },
        {
          id: 'EN-GRP-03-Q3', tier: 'S', angle: 'reverse', groupOrder: 3,
          question: 'What can be inferred about the people who would benefit most from a "Library of Things"?',
          options: [
            'City residents living in small apartments who occasionally need specialized gear',
            'Professional construction workers who use heavy drills eight hours every single day',
            'Collectors who want to permanently own antique musical instruments',
            'People who dislike sharing items with neighbors under any circumstances'
          ],
          answer: 'City residents living in small apartments who occasionally need specialized gear',
          explanation: '文章強調 cramped apartments（狹小公寓）與 rarely used tools（偶爾使用的工具），推論都會小宅居民最受惠。'
        }
      ]
    },
    {
      groupId: 'EN-GRP-04',
      semesters: ['七下', '八上', '八下'],
      passageTitle: '【短文閱讀問答】The Science Behind Deep Sleep and Teen Memory',
      passage: 'Many ambitious junior high students treat sleep as an obstacle to high test scores, regularly drinking iced tea at midnight to memorize vocabulary lists. Neuroscientists, however, warn that pulling all-nighters actually backfires. During the day, new facts are stored temporarily in a brain region called the hippocampus, much like files sitting on a crowded desk. Only when we enter deep, uninterrupted sleep does the brain replay those neural patterns and transfer them into long-term memory. In one controlled experiment, students who slept eight hours after learning complex math formulas recalled nearly thirty percent more material the next morning than peers who stayed awake reviewing the same notes for two extra hours.',
      questions: [
        {
          id: 'EN-GRP-04-Q1', tier: 'S', angle: 'context', groupOrder: 1,
          question: 'What does the author mean by saying that pulling all-nighters "actually backfires"?',
          options: [
            'Instead of improving test performance, staying up all night harms memory consolidation.',
            'Drinking iced tea at midnight causes students to fall asleep immediately.',
            'Studying late makes the hippocampus grow twice as fast as usual.',
            'Teachers automatically deduct thirty percent from students who look tired.'
          ],
          answer: 'Instead of improving test performance, staying up all night harms memory consolidation.',
          explanation: 'backfire 意為「適得其反」，後文解釋缺覺會阻礙大腦將短期記憶轉存長期記憶。'
        },
        {
          id: 'EN-GRP-04-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: 'In the passage, why is the hippocampus compared to "a crowded desk"?',
          options: [
            'Because it holds newly learned information only temporarily until sleep organizes and files it away.',
            'Because students always leave too many vocabulary books on their study desks.',
            'Because it permanently locks away memories the instant we hear a formula.',
            'Because it stops working completely whenever students drink water.'
          ],
          answer: 'Because it holds newly learned information only temporarily until sleep organizes and files it away.',
          explanation: '海馬迴在白天只是暫存區，如同堆滿文件的書桌，必須靠深層睡眠整理歸檔至長期記憶。'
        },
        {
          id: 'EN-GRP-04-Q3', tier: 'S', angle: 'reverse', groupOrder: 3,
          question: 'What conclusion can best be drawn from the controlled experiment mentioned at the end of the passage?',
          options: [
            'Adequate sleep can be more effective for retention than extra late-night cramming.',
            'Students should stop studying math formulas altogether and sleep twelve hours a day.',
            'Reviewing notes for two extra hours guarantees a thirty percent higher score.',
            'Deep sleep only helps students remember vocabulary, not mathematics.'
          ],
          answer: 'Adequate sleep can be more effective for retention than extra late-night cramming.',
          explanation: '睡滿 8 小時的組別比多熬夜讀 2 小時的組別多記住近三成公式，證明睡眠對記憶保留比熬夜硬背更有效。'
        }
      ]
    },
    {
      groupId: 'EN-GRP-05',
      semesters: ['八上', '八下', '九上'],
      passageTitle: '【短文閱讀問答】Turning Concrete Rooftops into Urban Cooling Farms',
      passage: 'On a scorching August afternoon, dark concrete rooftops in densely packed Asian cities can reach temperatures above 60 degrees Celsius, trapping heat long after sunset—a phenomenon known as the urban heat island effect. To fight rising energy bills and summer heatwaves, city planners and schools are converting bare rooftops into productive green farms. Soil beds and leafy plants absorb solar radiation and release moisture through transpiration, keeping roof surfaces up to 20 degrees cooler than bare concrete. As a result, classrooms directly beneath green roofs require significantly less air conditioning. Furthermore, rainwater soaked up by the soil delays sudden runoff during torrential downpours, easing the burden on aging city drainage pipes.',
      questions: [
        {
          id: 'EN-GRP-05-Q1', tier: 'S', angle: 'context', groupOrder: 1,
          question: 'How do rooftop farms directly help lower electricity usage inside the building below?',
          options: [
            'Plants and soil keep the roof much cooler, reducing the heat entering top-floor rooms and cutting air-conditioning demand.',
            'Rooftop vegetables generate electrical current whenever rain falls on them.',
            'Dark concrete blocks sunlight more effectively when covered with plastic sheets.',
            'Students are no longer allowed to stay in top-floor classrooms during August.'
          ],
          answer: 'Plants and soil keep the roof much cooler, reducing the heat entering top-floor rooms and cutting air-conditioning demand.',
          explanation: '土壤與植物吸收太陽輻射並透過蒸散作用降溫達 20 度，顯著減少下方教室冷氣耗電。'
        },
        {
          id: 'EN-GRP-05-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: 'Aside from cooling buildings, what other urban problem do rooftop gardens help relieve?',
          options: [
            'Overloaded city drainage systems during heavy rainstorms',
            'Severe traffic jams on underground subway lines',
            'Noise pollution caused by late-night airplanes',
            'Shortages of concrete needed to construct skyscrapers'
          ],
          answer: 'Overloaded city drainage systems during heavy rainstorms',
          explanation: '末句明確提及 "rainwater soaked up by the soil delays sudden runoff ... easing the burden on aging city drainage pipes"。'
        },
        {
          id: 'EN-GRP-05-Q3', tier: 'S', angle: 'reverse', groupOrder: 3,
          question: 'Which phrase in the passage best describes what "torrential downpours" refers to?',
          options: [
            'Extremely heavy and sudden rainfall that can overwhelm drains',
            'Gentle spring mist that barely wets the soil',
            'Long months of severe summer drought',
            'Cold mountain winds blowing from the north'
          ],
          answer: 'Extremely heavy and sudden rainfall that can overwhelm drains',
          explanation: '從上下文 "delays sudden runoff ... easing the burden on aging city drainage pipes" 可精準推測為「傾盆大雨」。'
        }
      ]
    },
    {
      groupId: 'EN-GRP-06',
      semesters: ['八上', '八下', '九上'],
      passageTitle: '【短文閱讀問答】Why Handwritten Notes Still Beat Laptops in Class',
      passage: 'Walk into almost any university lecture hall today and you will hear the rapid tapping of laptop keyboards. Typing is undeniably faster than writing by hand, allowing students to record nearly every word a professor says. Surprisingly, however, a famous series of psychology studies revealed that laptop note-takers often performed worse on conceptual test questions than students who wrote with pen and paper. Why does slower handwriting produce deeper understanding? Because people cannot write fast enough to copy a lecture word for word, hand-writers are forced to listen actively, filter out minor details, and rephrase core ideas in their own words. That extra mental effort builds stronger connections in the brain, whereas mindless verbatim typing leaves little lasting impression.',
      questions: [
        {
          id: 'EN-GRP-06-Q1', tier: 'S', angle: 'context', groupOrder: 1,
          question: 'According to the psychology studies, why did students taking handwritten notes outperform laptop users on conceptual questions?',
          options: [
            'Writing more slowly forced them to process, summarize, and rephrase ideas rather than copying blindly.',
            'Laptop users were banned from reviewing their digital files before the exam.',
            'Pen and paper allowed students to record far more words per minute than typing.',
            'Professors graded handwritten exam papers more generously than typed ones.'
          ],
          answer: 'Writing more slowly forced them to process, summarize, and rephrase ideas rather than copying blindly.',
          explanation: '手寫速度較慢反而迫使大腦主動篩選重點並以自己的話重組，加深理解連結。'
        },
        {
          id: 'EN-GRP-06-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: 'What does the word "verbatim" in "mindless verbatim typing" most likely mean?',
          options: [
            'Word for word, without changing or summarizing the speaker\'s exact words',
            'Creative and filled with colorful hand-drawn diagrams',
            'Extremely slow and full of spelling mistakes',
            'Completely silent so other classmates cannot hear it'
          ],
          answer: 'Word for word, without changing or summarizing the speaker\'s exact words',
          explanation: '呼應前文 "copy a lecture word for word"，verbatim 即「逐字照抄的」。'
        },
        {
          id: 'EN-GRP-06-Q3', tier: 'S', angle: 'reverse', groupOrder: 3,
          question: 'What advice would the author of this passage most likely give to a student who must use a laptop for class notes?',
          options: [
            'Avoid typing every word mechanically; pause to summarize key concepts in your own words.',
            'Learn to type twice as fast so you never miss a single syllable from the teacher.',
            'Stop listening to the lecture and only read textbooks after class.',
            'Record audio files instead of taking any kind of notes at all.'
          ],
          answer: 'Avoid typing every word mechanically; pause to summarize key concepts in your own words.',
          explanation: '作者指出的核心問題是「無腦逐字照抄（mindless verbatim typing）」，因此即使使用電腦也應以自我消化摘要為主。'
        }
      ]
    },
    {
      groupId: 'EN-GRP-07',
      semesters: ['八下', '九上', '九下'],
      passageTitle: '【短文閱讀問答】The Invisible Cost Behind a Five-Dollar T-Shirt',
      passage: 'A crisp cotton T-shirt hanging on a discount rack for the price of a bubble tea feels like an irresistible bargain. Yet environmental economists argue that "fast fashion" carries a steep hidden price tag rarely printed on the label. Producing a single conventional cotton shirt requires roughly 2,700 liters of fresh water—enough drinking water for one person for two and a half years. Even more troubling, synthetic fabrics such as polyester shed tiny plastic microfibers every time they are washed, eventually entering rivers and oceans. Because trend cycles now change every few weeks, millions of tons of barely worn garments end up in landfills each year. In response, a growing movement of young consumers is embracing clothing swaps, secondhand boutiques, and durable garments built to last for years rather than a single season.',
      questions: [
        {
          id: 'EN-GRP-07-Q1', tier: 'S', angle: 'context', groupOrder: 1,
          question: 'What is the main purpose of this passage?',
          options: [
            'To expose the hidden environmental impact of cheap fast fashion and highlight more sustainable habits',
            'To teach readers how to find five-dollar T-shirts at local night markets',
            'To encourage factories to replace cotton entirely with synthetic polyester',
            'To complain that bubble tea has become more expensive than clothing'
          ],
          answer: 'To expose the hidden environmental impact of cheap fast fashion and highlight more sustainable habits',
          explanation: '全文揭露廉價快時尚背後龐大的水足跡、微塑膠汙染與浪費，並介紹換衣、二手店等永續替代方案。'
        },
        {
          id: 'EN-GRP-07-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: 'Why are synthetic fabrics like polyester mentioned as an environmental concern in the passage?',
          options: [
            'They release microscopic plastic fibers into waterways during laundry cycles.',
            'They require 2,700 liters of drinking water to grow on farms.',
            'They dissolve immediately after being worn once in the rain.',
            'They are too expensive for young consumers to afford.'
          ],
          answer: 'They release microscopic plastic fibers into waterways during laundry cycles.',
          explanation: '文中明言聚酯纖維每次洗滌都會釋放塑膠微纖維並流入河川海洋（2,700 公升水是指棉花 T 恤，切勿張冠李戴！）。'
        },
        {
          id: 'EN-GRP-07-Q3', tier: 'S', angle: 'reverse', groupOrder: 3,
          question: 'Which consumer action best aligns with the solution described at the end of the passage?',
          options: [
            'Buying fewer, higher-quality jackets and trading outgrown clothes with friends',
            'Purchasing ten trendy shirts every month and throwing away last season\'s wardrobe',
            'Washing polyester sweaters twice a day to keep them looking brand new',
            'Refusing to shop at secondhand stores because the items are not trending'
          ],
          answer: 'Buying fewer, higher-quality jackets and trading outgrown clothes with friends',
          explanation: '末句提到 clothing swaps（換衣）、secondhand boutiques（二手店）與 durable garments（耐穿衣物）。'
        }
      ]
    },
    {
      groupId: 'EN-GRP-08',
      semesters: ['八下', '九上', '九下'],
      passageTitle: '【短文閱讀問答】In an Age of AI Translation, Why Still Learn Foreign Languages?',
      passage: 'With pocket-sized AI earbuds now capable of translating spoken sentences in real time, some skeptics claim that spending years mastering a foreign language has become obsolete. Linguists and cognitive scientists strongly disagree. First, language is far more than a dictionary of interchangeable words; humor, politeness, and subtle irony rely heavily on cultural context that machines still misread with embarrassing results. Second, learning a second language reshapes the human brain, strengthening executive control, empathy, and problem-solving skills across other subjects. Finally, speaking even a few heartfelt sentences in someone\'s mother tongue builds immediate human trust that no glowing screen held between two strangers can ever replicate.',
      questions: [
        {
          id: 'EN-GRP-08-Q1', tier: 'S', angle: 'context', groupOrder: 1,
          question: 'What does the word "obsolete" in the first sentence most likely mean?',
          options: [
            'Outdated and no longer necessary because of newer technology',
            'Extremely enjoyable and easy for young children to finish',
            'Legally required in every international airport',
            'More valuable than any digital invention'
          ],
          answer: 'Outdated and no longer necessary because of newer technology',
          explanation: '由懷疑論者認為即時 AI 翻譯耳機讓花多年學外語變得「過時無用（obsolete）」可推知詞義。'
        },
        {
          id: 'EN-GRP-08-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: 'Which of the following is NOT one of the three reasons scientists give for continuing to learn foreign languages?',
          options: [
            'Human learners can translate technical legal documents faster than any computer.',
            'Cultural nuances such as humor and irony are still frequently misunderstood by AI.',
            'Learning another language enhances brain skills like empathy and problem-solving.',
            'Speaking directly in someone\'s native tongue fosters genuine personal trust.'
          ],
          answer: 'Human learners can translate technical legal documents faster than any computer.',
          explanation: '全文提出三點理由：文化語境（幽默/反諷）、大腦認知益處、以及人際信任，並未主張人類翻譯法律文件比電腦更快。'
        },
        {
          id: 'EN-GRP-08-Q3', tier: 'S', angle: 'reverse', groupOrder: 3,
          question: 'What is the author\'s overall attitude toward real-time AI translation tools?',
          options: [
            'They are impressive tools, yet they cannot replace the deeper cognitive and social value of language learning.',
            'They are completely useless and should be banned from schools worldwide.',
            'They have already proven that foreign language classes are a total waste of time.',
            'They understand cultural irony far better than native speakers do.'
          ],
          answer: 'They are impressive tools, yet they cannot replace the deeper cognitive and social value of language learning.',
          explanation: '作者承認 AI 翻譯耳機的即時能力，但透過三個面向論證其無法取代人類學習外語的文化、認知與情感價值。'
        }
      ]
    },
    {
      groupId: 'EN-GRP-09',
      semesters: ['九上', '九下'],
      passageTitle: '【短文閱讀問答】Microplastics: From Deep Ocean Trenches to Mountain Peaks',
      passage: 'Scientists once assumed that plastic pollution was confined mainly to busy coastlines and crowded river deltas. That comforting assumption collapsed when researchers discovered microscopic plastic fragments both at the bottom of the Mariana Trench—nearly eleven kilometers beneath the sea—and in fresh snow collected near the summit of Mount Everest. How did synthetic fibers reach places untouched by factories or highways? Atmospheric studies show that lightweight microplastics are lifted into the sky by wind and sea spray, traveling thousands of kilometers on high-altitude air currents before falling back to Earth in rain and snow. Because these particles absorb toxic chemicals and are easily mistaken for plankton by marine life, tackling microplastics requires redesigning everyday packaging and filtering laundry wastewater at the source.',
      questions: [
        {
          id: 'EN-GRP-09-Q1', tier: 'S', angle: 'context', groupOrder: 1,
          question: 'Why did the discovery of plastic fragments on Mount Everest and in the Mariana Trench shock scientists?',
          options: [
            'It disproved the earlier belief that plastic pollution stayed mainly near populated coasts and rivers.',
            'It proved that mountaineers were dumping heavy ocean ships on top of mountains.',
            'It showed that microplastics only form at temperatures below freezing.',
            'It revealed that plankton can naturally manufacture synthetic fibers.'
          ],
          answer: 'It disproved the earlier belief that plastic pollution stayed mainly near populated coasts and rivers.',
          explanation: '前兩句指出科學家原以為塑膠汙染僅限海岸河口，但在馬里亞納海溝與聖母峰新雪發現微塑膠徹底推翻了此假設。'
        },
        {
          id: 'EN-GRP-09-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: 'According to the passage, how do microplastics travel to remote high-altitude mountains?',
          options: [
            'They are carried thousands of kilometers by wind and upper-air currents and fall with rain or snow.',
            'They swim upstream inside migrating salmon until reaching snow peaks.',
            'They are released exclusively from volcanic eruptions underground.',
            'They are intentionally sprayed by weather airplanes to melt glaciers.'
          ],
          answer: 'They are carried thousands of kilometers by wind and upper-air currents and fall with rain or snow.',
          explanation: '文中說明風與海沫將輕質微塑膠帶入高空氣流，跨數千公里後隨雨雪沉降。'
        },
        {
          id: 'EN-GRP-09-Q3', tier: 'S', angle: 'reverse', groupOrder: 3,
          question: 'Why are microplastics particularly dangerous once they enter the marine food web?',
          options: [
            'They soak up harmful chemicals and marine creatures mistake them for tiny food organisms like plankton.',
            'They instantly freeze ocean currents and stop tides from moving.',
            'They sink so fast that fish can never come into contact with them.',
            'They evaporate into oxygen gas within twenty-four hours.'
          ],
          answer: 'They soak up harmful chemicals and marine creatures mistake them for tiny food organisms like plankton.',
          explanation: '末句明確提及微塑膠會吸附有毒物質且易被海洋生物誤認為浮游生物吃下肚。'
        }
      ]
    },
    {
      groupId: 'EN-GRP-10',
      semesters: ['九上', '九下'],
      passageTitle: '【短文閱讀問答】The Rise of "15-Minute Cities" Around the World',
      passage: 'For most of the twentieth century, modern cities were designed primarily around private automobiles, separating quiet residential suburbs from distant shopping malls and office towers. As a consequence, commuters often lost two hours a day sitting in exhaust-filled traffic jams. Urban planner Carlos Moreno popularized a refreshing alternative called the "15-minute city." Under this model, neighborhoods are reorganized so that residents can reach groceries, schools, clinics, parks, and workplaces within a fifteen-minute walk or bicycle ride from home. Cities like Paris have already transformed former riverside highways into shaded pedestrian promenades and added hundreds of kilometers of protected bike lanes. While critics note that converting sprawling car-centered suburbs takes decades of investment, supporters celebrate cleaner air, livelier local shops, and stronger neighborhood ties.',
      questions: [
        {
          id: 'EN-GRP-10-Q1', tier: 'S', angle: 'context', groupOrder: 1,
          question: 'What is the core principle behind the "15-minute city" concept?',
          options: [
            'Designing neighborhoods so daily essentials and services are accessible within a 15-minute walk or bike ride',
            'Limiting every car trip inside a city to a strict fifteen-minute speed limit',
            'Moving all schools and hospitals into a single giant tower at the city center',
            'Requiring every citizen to work only fifteen minutes per day'
          ],
          answer: 'Designing neighborhoods so daily essentials and services are accessible within a 15-minute walk or bike ride',
          explanation: '文中說明 15 分鐘城市核心在於讓居民步行或騎腳踏車 15 分鐘內即可滿足採買、就學、醫療、公園與工作需求。'
        },
        {
          id: 'EN-GRP-10-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: 'According to the passage, what challenge do critics point out regarding the 15-minute city model?',
          options: [
            'Redesigning wide, car-dependent suburbs demands decades of time and substantial funding.',
            'Local shops lose all their customers when pedestrian walkways are built.',
            'Paris failed to build any bike lanes after closing its riverside highways.',
            'Walking fifteen minutes a day is harmful to residents\' physical health.'
          ],
          answer: 'Redesigning wide, car-dependent suburbs demands decades of time and substantial funding.',
          explanation: '末句提及反對／評論者指出改造汽車導向的廣大郊區需要數十年的投資與時間。'
        },
        {
          id: 'EN-GRP-10-Q3', tier: 'S', angle: 'reverse', groupOrder: 3,
          question: 'What caused the long daily traffic jams mentioned at the beginning of the passage?',
          options: [
            'Twentieth-century urban planning that separated housing zones far from offices and stores',
            'The sudden disappearance of all public parks and clinics in Paris',
            'Too many bicycles occupying riverside highways during rush hour',
            'A shortage of private cars in suburban neighborhoods'
          ],
          answer: 'Twentieth-century urban planning that separated housing zones far from offices and stores',
          explanation: '開頭兩句點出二十世紀以私家車為中心、將住宅區與商辦遠距隔離的規劃，直接導致漫長通勤塞車。'
        }
      ]
    },
    {
      groupId: 'EN-GRP-11',
      semesters: ['七上', '七下', '八上', '八下', '九上', '九下'],
      passageTitle: '【短文閱讀問答】How Background Music Tricks Your Brain While Studying',
      passage: 'Many students insist they study better with headphones on, claiming that their favorite pop playlist blocks out distracting household noise. Cognitive researchers who tested this habit discovered a fascinating twist: it is not music itself that hurts reading comprehension, but lyrics. When you read an English article or memorize history dates while listening to songs with vocals, the language center of your brain tries to process both the textbook and the singer\'s words simultaneously. Because human working memory has a strict capacity limit, this silent tug-of-war slows reading speed and lowers accuracy. Instrumental tracks—such as calm piano pieces or steady rainfall sounds—do not compete with verbal processing and can genuinely boost mood during repetitive practice, though total silence still produces the highest scores on demanding reading exams.',
      questions: [
        {
          id: 'EN-GRP-11-Q1', tier: 'S', angle: 'context', groupOrder: 1,
          question: 'Why do pop songs with vocals interfere with reading comprehension according to cognitive researchers?',
          options: [
            'The brain\'s language center is forced to compete between the song\'s lyrics and the written text.',
            'Headphones physically damage students\' eyesight when worn indoors.',
            'Pop melodies are always played too quietly to block household noise.',
            'Instrumental piano music makes students forget history dates faster than lyrics do.'
          ],
          answer: 'The brain\'s language center is forced to compete between the song\'s lyrics and the written text.',
          explanation: '文中指出大腦語言中樞同時處理課文與歌詞會引發工作記憶搶奪（silent tug-of-war），降低閱讀速度與正確率。'
        },
        {
          id: 'EN-GRP-11-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: 'Based on the passage, under which condition do students generally achieve the best results on difficult reading tests?',
          options: [
            'In a completely quiet environment without any background audio',
            'While singing along loudly to energetic pop music',
            'While listening to unfamiliar foreign-language radio talk shows',
            'Only when practicing math instead of reading articles'
          ],
          answer: 'In a completely quiet environment without any background audio',
          explanation: '末句明確指出 "though total silence still produces the highest scores on demanding reading exams"。'
        },
        {
          id: 'EN-GRP-11-Q3', tier: 'S', angle: 'reverse', groupOrder: 3,
          question: 'When might calm instrumental music be genuinely helpful for a student according to the passage?',
          options: [
            'When lifting one\'s mood during routine, repetitive study tasks',
            'When taking a high-stakes reading comprehension final exam',
            'When trying to memorize lyrics for a vocal concert',
            'When replacing sleep the night before a difficult quiz'
          ],
          answer: 'When lifting one\'s mood during routine, repetitive study tasks',
          explanation: '文中說明純器樂不干擾語言處理，在重複性練習時（during repetitive practice）能有效提振情緒。'
        }
      ]
    },
    {
      groupId: 'EN-GRP-12',
      semesters: ['七上', '七下', '八上', '八下', '九上', '九下'],
      passageTitle: '【短文閱讀問答】The Psychology of the "IKEA Effect"',
      passage: 'Have you ever noticed that a slightly crooked bookshelf you assembled yourself somehow feels more precious than a flawless cabinet bought ready-made? Behavioral economists call this quirky bias the "IKEA effect"—people place disproportionately high value on objects they partially created with their own hands. In a famous experiment, volunteers folded simple origami paper cranes and were later asked how much they would pay to keep their creations. The builders were willing to pay nearly five times as much as outside observers offered for the exact same cranes, even rating their amateur work close to expert-made origami! However, researchers uncovered one crucial limit: the effect vanishes completely if a project is so frustrating that builders fail to finish it. The lesson for classrooms is clear—meaningful hands-on effort builds pride and ownership, provided the challenge remains achievable.',
      questions: [
        {
          id: 'EN-GRP-12-Q1', tier: 'S', angle: 'context', groupOrder: 1,
          question: 'What is the "IKEA effect" as defined in the passage?',
          options: [
            'The tendency to value things much more highly when we have put our own effort into making or assembling them',
            'The habit of buying ready-made furniture only because it looks completely flawless',
            'The frustration people feel whenever they shop in crowded department stores',
            'The skill of folding expert-level origami paper cranes in under five minutes'
          ],
          answer: 'The tendency to value things much more highly when we have put our own effort into making or assembling them',
          explanation: '第二句定義 IKEA effect 為人們對親手參與製作的物品賦予遠高於客觀價值的心理偏誤。'
        },
        {
          id: 'EN-GRP-12-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: 'Under what condition does the IKEA effect completely disappear according to researchers?',
          options: [
            'When the task is so difficult or frustrating that the person cannot finish building it',
            'When outside observers praise the amateur origami too loudly',
            'When the finished bookshelf turns out slightly crooked',
            'When students work on hands-on projects inside a school classroom'
          ],
          answer: 'When the task is so difficult or frustrating that the person cannot finish building it',
          explanation: '倒數第二句指出 "the effect vanishes completely if a project is so frustrating that builders fail to finish it"。'
        },
        {
          id: 'EN-GRP-12-Q3', tier: 'S', angle: 'reverse', groupOrder: 3,
          question: 'What practical lesson does the author draw from the origami experiment for school learning?',
          options: [
            'Designing achievable hands-on tasks helps students take greater pride and ownership in their learning.',
            'Teachers should grade amateur projects five times higher than expert work.',
            'Schools should replace all textbooks with furniture-building classes.',
            'Students should avoid any assignment that requires personal effort.'
          ],
          answer: 'Designing achievable hands-on tasks helps students take greater pride and ownership in their learning.',
          explanation: '末句總結對教室的啟示：只要挑戰在可達成範圍內，有意義的動手投入能建立學習自豪感與主人翁意識。'
        }
      ]
    }
  ];

  /**
   * ============================================================================
   * 6. 100% 挑戰級動態生題引擎（全部 tier: 'S'）
   * ============================================================================
   */
  function buildEnglishDynamicTemplates() {
    return {
      '文意字彙與單字拼寫': [
        {
          templateId: 'den_vocab_choice_s', tier: 'S', angle: 'context',
          gen() {
            const item = F.pick(VOCAB_ITEMS);
            return {
              type: 'choice',
              question: `【高階文意字彙】Choose the best word to complete the sentence:\n${item.sent}`,
              options: [item.word, ...item.wrong],
              answer: item.word,
              explanation: `正解為 **${item.word}**。${item.note}`
            };
          }
        },
        {
          templateId: 'den_vocab_fill_s', tier: 'S', angle: 'reverse',
          gen() {
            const item = F.pick(VOCAB_ITEMS);
            return {
              type: 'fill',
              question: `【文意字彙挑戰拼寫】請依高階語境與字首尾提示拼出完整單字（注意大小寫不拘，拼字須完全正確）：\n${item.sent}\n提示：${item.hint}`,
              answer: item.word,
              acceptedAnswers: [item.word],
              explanation: `正解為 **${item.word}**。${item.note}`
            };
          }
        },
        {
          templateId: 'den_irreg_past_s', tier: 'S', angle: 'forward',
          gen() {
            const v = F.pick(IRREGULAR_VERBS);
            return {
              type: 'fill',
              question: `【高難度不規則動詞過去式】請依語境填入括號內動詞的正確**過去式（Past Tense）**：\nLast winter, a fierce storm unexpectedly ________ (${v.base}／${v.meaning}) across the coastal town.`,
              answer: v.past,
              acceptedAnswers: [v.past],
              explanation: `${v.base}（${v.meaning}）的三態為 **${v.base} - ${v.past} - ${v.pp}**。`
            };
          }
        },
        {
          templateId: 'den_irreg_pp_s', tier: 'S', angle: 'forward',
          gen() {
            const v = F.pick(IRREGULAR_VERBS);
            return {
              type: 'fill',
              question: `【高難度不規則動詞過去分詞】請寫出動詞 **${v.base}**（${v.meaning}）用於完成式與被動語態的**過去分詞（P.P.）**：`,
              answer: v.pp,
              acceptedAnswers: [v.pp],
              explanation: `${v.base} 的三態為 **${v.base} - ${v.past} - ${v.pp}**。`
            };
          }
        }
      ],

      '基礎時態與句型文法': [
        {
          templateId: 'den_gbas_pick_s', tier: 'S', angle: 'concept',
          gen() {
            const item = F.pick(GRAMMAR_BASIC_ITEMS);
            return { type: 'choice', question: `【私中文法挑戰】${item.q}`, options: item.opts, answer: item.ans, explanation: item.exp };
          }
        },
        {
          templateId: 'den_gbas_err_s', tier: 'S', angle: 'reverse',
          gen() {
            const items = [
              {
                q: 'Which of the following sentences is **grammatically CORRECT**?',
                ans: 'The number of participants in the marathon has exceeded three thousand.',
                opts: [
                  'The number of participants in the marathon has exceeded three thousand.',
                  'The number of participants in the marathon have exceeded three thousand.',
                  'A number of participants in the marathon has arrived early.',
                  'Neither of the two runners are ready for the starting gun.'
                ],
                exp: 'The number of + 複數名詞表「總數」配單數動詞 has；A number of（許多）配複數動詞；Neither of 配單數動詞。'
              },
              {
                q: 'Which sentence uses **quantifiers (數量詞)** correctly?',
                ans: 'Because there is very little ink left in the printer, we cannot print the report.',
                opts: [
                  'Because there is very little ink left in the printer, we cannot print the report.',
                  'Because there are very few ink left in the printer, we cannot print the report.',
                  'How many luggage are you planning to check in at the counter?',
                  'There are a large amount of tourists visiting the museum today.'
                ],
                exp: 'ink 與 luggage 為不可數名詞，須用 little / How much；tourists 為可數複數須用 a large number of。'
              },
              {
                q: 'Choose the sentence with the **correct verb form** after "stop / remember / forget":',
                ans: 'I clearly remember locking the front door before we left for the airport.',
                opts: [
                  'I clearly remember locking the front door before we left for the airport.',
                  'I clearly remember to lock the front door yesterday morning.',
                  'The doctor advised him to stop to smoke immediately for his health.',
                  'Don\'t forget submitting your science project before Friday noon.'
                ],
                exp: 'remember V-ing 表「記得曾做過」；戒菸（停止正在做的事）須用 stop smoking；提醒別忘要做某事須用 forget to submit。'
              },
              {
                q: 'Which sentence correctly applies **subject-verb agreement (主詞動詞一致)**?',
                ans: 'Not only the students but also the homeroom teacher was moved by the documentary.',
                opts: [
                  'Not only the students but also the homeroom teacher was moved by the documentary.',
                  'Not only the teacher but also the students was moved by the documentary.',
                  'Five hundred dollars are too expensive for a single pair of sneakers.',
                  'Everyone in the three junior high schools are invited to the concert.'
                ],
                exp: 'Not only A but also B 採就近原則隨 the homeroom teacher 用 was；金額與 Everyone 皆視為單數。'
              }
            ];
            const it = F.pick(items);
            return { type: 'choice', question: `【文法除錯壓軸】${it.q}`, options: it.opts, answer: it.ans, explanation: it.exp };
          }
        }
      ],

      '進階文法與動詞變化': [
        {
          templateId: 'den_gmid_pick_s', tier: 'S', angle: 'concept',
          gen() {
            const item = F.pick(GRAMMAR_MID_ITEMS);
            return { type: 'choice', question: `【進階文法挑戰】${item.q}`, options: item.opts, answer: item.ans, explanation: item.exp };
          }
        },
        {
          templateId: 'den_irreg_sent_s', tier: 'S', angle: 'context',
          gen() {
            const v = F.pick(IRREGULAR_VERBS);
            return {
              type: 'fill',
              question: `【時態語態挑戰填空】請填入括號內不規則動詞之正確**過去分詞（P.P.）**完成被動／完成句：\nBefore the investigation ended, crucial evidence had already been ________ (${v.base}／${v.meaning}).`,
              answer: v.pp,
              acceptedAnswers: [v.pp],
              explanation: `過去完成被動 had been + p.p.，${v.base} 的過去分詞為 **${v.pp}**（三態：${v.base} - ${v.past} - ${v.pp}）。`
            };
          }
        }
      ],

      '子句語態與私中必考文法': [
        {
          templateId: 'den_gadv_pick_s', tier: 'S', angle: 'concept',
          gen() {
            const item = F.pick(GRAMMAR_ADV_ITEMS);
            return { type: 'choice', question: `【私中壓軸子句語態】${item.q}`, options: item.opts, answer: item.ans, explanation: item.exp };
          }
        },
        {
          templateId: 'den_pp_sent_s', tier: 'S', angle: 'context',
          gen() {
            const v = F.pick(IRREGULAR_VERBS);
            return {
              type: 'fill',
              question: `【完成式挑戰填空】請填入現在完成式所需的**過去分詞（P.P.）**：\nNever before has our school team ________ (${v.base}／${v.meaning}) such an intense challenge.`,
              answer: v.pp,
              acceptedAnswers: [v.pp],
              explanation: `否定副詞 Never 置句首倒裝（has + S + p.p.），${v.base} 的過去分詞為 **${v.pp}**。`
            };
          }
        }
      ],

      '介系詞與片語搭配': [
        {
          templateId: 'den_prep_pick_s', tier: 'S', angle: 'concept',
          gen() {
            const item = F.pick(PREP_ITEMS);
            return { type: 'choice', question: `【高階片語介系詞】${item.q}`, options: item.opts, answer: item.ans, explanation: item.exp };
          }
        }
      ],

      '英文閱讀與對話理解': [
        {
          templateId: 'den_dialog_adv_s', tier: 'S', angle: 'context',
          gen() {
            const items = [
              {
                q: 'A: Would you mind if I opened the balcony door for some fresh air?\nB: ________. Actually, I was just about to ask the same thing.',
                ans: 'Not in the least—go right ahead',
                opts: ['Not in the least—go right ahead', 'Yes, please open it right away', 'I\'m afraid I couldn\'t care more', 'You had better mind your own business'],
                exp: 'Would you mind...? 表「介意嗎？」，同意對方須用否定形式「一點也不介意（Not at all / Not in the least）」。'
              },
              {
                q: 'A: I\'ve been staring at this geometry proof for forty minutes and still can\'t crack it.\nB: ________. Let\'s take a five-minute walk and look at it with fresh eyes.',
                ans: 'Don\'t beat yourself up over it',
                opts: ['Don\'t beat yourself up over it', 'Serves you right for trying', 'You\'re pulling my leg', 'Better late than never'],
                exp: 'Don\'t beat yourself up over it 意為「別為了這件事過度自責」，最符合鼓勵並建議暫歇的語境。'
              },
              {
                q: 'A: Did you hear that our robotics team made it to the national finals despite starting from scratch?\nB: ________! All those late evenings in the lab finally paid off.',
                ans: 'That\'s phenomenal—you guys earned it',
                opts: ['That\'s phenomenal—you guys earned it', 'That\'s the last straw', 'I wouldn\'t count on it', 'No wonder it fell through'],
                exp: 'phenomenal（太驚人了）搭配 paid off（努力得到回報），符合恭喜晉級全國決賽的語氣。'
              },
              {
                q: 'A: Look at the radar map—a sudden thunderstorm is heading straight toward the hiking trail.\nB: In that case, we\'d better postpone the trip ________.',
                ans: 'to be on the safe side',
                opts: ['to be on the safe side', 'out of the blue', 'once in a blue moon', 'on second thought never mind'],
                exp: 'to be on the safe side 意為「為了安全起見／保險起見」。'
              },
              {
                q: 'A: Do you think we can finish editing the entire documentary before tomorrow\'s deadline?\nB: ________, provided everyone submits their voice recordings by eight tonight.',
                ans: 'It\'s tight, but we can pull it off',
                opts: ['It\'s tight, but we can pull it off', 'It\'s completely out of the question', 'I couldn\'t disagree more', 'We\'ve already missed the boat'],
                exp: 'pull it off 意為「成功辦到某件困難的事」，呼應後句條件子句 provided...（只要……）。'
              },
              {
                q: 'A: How did your violin audition go this morning?\nB: Honestly, ________! My bow slipped once, yet the judges still praised my expression.',
                ans: 'it turned out far better than I had expected',
                opts: ['it turned out far better than I had expected', 'it was a complete disaster from start to finish', 'I didn\'t bother showing up at all', 'it\'s none of your concern'],
                exp: '後句轉折 yet the judges still praised my expression，表示結果比預期好得多。'
              }
            ];
            const d = F.pick(items);
            return { type: 'choice', question: `【高階情境對話推論】${d.q}`, options: d.opts, answer: d.ans, explanation: d.exp };
          }
        },
        {
          templateId: 'den_rewrite_s', tier: 'S', angle: 'reverse',
          gen() {
            const items = [
              {
                q: 'Which sentence has the **exact same meaning** as "The science essay was too technical for seventh graders to follow."?',
                ans: 'The science essay was so technical that seventh graders could not follow it.',
                opts: [
                  'The science essay was so technical that seventh graders could not follow it.',
                  'The science essay was technical enough for seventh graders to follow easily.',
                  'Seventh graders were so technical that they followed the essay without trouble.',
                  'The science essay was such technical that seventh graders could not follow it.'
                ],
                exp: 'too + adj. + (for sb.) + to V 等價於 so + adj. + that + sb. + could not + V（注意 such 後須接名詞片語）。'
              },
              {
                q: 'Which of the following sentences is **grammatically CORRECT**?',
                ans: 'Although the typhoon weakened overnight, coastal schools remained closed.',
                opts: [
                  'Although the typhoon weakened overnight, coastal schools remained closed.',
                  'Although the typhoon weakened overnight, but coastal schools remained closed.',
                  'Because the typhoon weakened overnight, so coastal schools reopened.',
                  'Despite the typhoon weakened overnight, coastal schools remained closed.'
                ],
                exp: 'Although 不配 but；Because 不配 so；Despite 是介系詞後接名詞片語不可直接接完整子句。'
              },
              {
                q: 'Which sentence is **grammatically CORRECT** for an indirect question?',
                ans: 'Could you let me know whether the observatory stays open on rainy nights?',
                opts: [
                  'Could you let me know whether the observatory stays open on rainy nights?',
                  'Could you let me know whether does the observatory stay open on rainy nights?',
                  'Do you happen to know where is the nearest bicycle rental station?',
                  'Please tell me why did the experiment produce a different color.'
                ],
                exp: '名詞子句作間接問句須改回「連接詞／疑問詞 + 主詞 + 動詞」直述句語序，不可倒裝。'
              },
              {
                q: 'Choose the sentence that uses **passive voice with perception/causative verbs** correctly:',
                ans: 'The suspect was overheard arguing loudly near the warehouse gate.',
                opts: [
                  'The suspect was overheard arguing loudly near the warehouse gate.',
                  'The workers were made work overtime without extra pay.',
                  'The glass vase was broke while being moved to the new shelf.',
                  'An interesting lecture was happened in the auditorium yesterday.'
                ],
                exp: '感官動詞被動可接 V-ing 或 to V；make 被動必還原 to（were made to work）；break 過去分詞為 broken；happen 為不及物動詞絕無被動。'
              },
              {
                q: 'Choose the sentence that correctly uses **relative pronouns (關係代名詞)** :',
                ans: 'Mount Jade, which rises 3,952 meters above sea level, is the highest peak in Taiwan.',
                opts: [
                  'Mount Jade, which rises 3,952 meters above sea level, is the highest peak in Taiwan.',
                  'Mount Jade, that rises 3,952 meters above sea level, is the highest peak in Taiwan.',
                  'This is the exact museum which we visited it last autumn.',
                  'The engineer whom designed the solar bridge won a national medal.'
                ],
                exp: '非限定關代（逗號後）不可用 that；關代子句不可重複受詞 it；主格關代須用 who 而非受格 whom。'
              },
              {
                q: 'Which sentence correctly expresses "這份專案花了我整個週末才完成"?',
                ans: 'It took me the entire weekend to complete this project.',
                opts: [
                  'It took me the entire weekend to complete this project.',
                  'I took the entire weekend completing this project.',
                  'This project spent me the entire weekend to complete.',
                  'I cost the entire weekend on completing this project.'
                ],
                exp: '虛主詞 It takes 人 + 時間 + to V；人作主詞用 spend + 時間 + V-ing；物花錢才用 cost。'
              }
            ];
            const it = F.pick(items);
            return { type: 'choice', question: `【私中句型辨誤與等價轉換】${it.q}`, options: it.opts, answer: it.ans, explanation: it.exp };
          }
        }
      ]
    };
  }

  const dynTemplates = buildEnglishDynamicTemplates();

  ['七上', '七下', '八上', '八下', '九上', '九下'].forEach(semester => {
    const staticList = [];

    // 1. 註冊該年級專屬 100% 挑戰級短文閱讀問答題組（每篇 3 題，標記 isReadingQA: true）
    ENGLISH_READING_GROUPS.filter(g => g.semesters.includes(semester)).forEach(g => {
      g.questions.forEach(q => {
        staticList.push({
          id: `${q.id}-${semester}`,
          templateId: q.id,
          subject: 'english',
          semester,
          conceptTag: '英文閱讀與對話理解',
          tier: 'S',
          angle: q.angle,
          type: 'choice',
          isReadingQA: true,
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

    // 2. 註冊全數 S 級挑戰文法與介系詞題
    [...GRAMMAR_BASIC_ITEMS, ...GRAMMAR_MID_ITEMS, ...GRAMMAR_ADV_ITEMS].forEach((item, idx) => {
      const tag = idx < GRAMMAR_BASIC_ITEMS.length
        ? '基礎時態與句型文法'
        : idx < GRAMMAR_BASIC_ITEMS.length + GRAMMAR_MID_ITEMS.length
          ? '進階文法與動詞變化'
          : '子句語態與私中必考文法';
      staticList.push({
        id: `SEN-GR-${semester}-${idx}`,
        templateId: `sen_gr_${idx}`,
        subject: 'english',
        semester,
        conceptTag: tag,
        tier: 'S',
        angle: 'concept',
        type: 'choice',
        question: item.q,
        options: item.opts,
        answer: item.ans,
        explanation: item.exp
      });
    });

    PREP_ITEMS.forEach((item, idx) => {
      staticList.push({
        id: `SEN-PR-${semester}-${idx}`,
        templateId: `sen_pr_${idx}`,
        subject: 'english',
        semester,
        conceptTag: '介系詞與片語搭配',
        tier: 'S',
        angle: 'forward',
        type: 'choice',
        question: item.q,
        options: item.opts,
        answer: item.ans,
        explanation: item.exp
      });
    });

    NS.registerQuestionBank('english', semester, staticList, dynTemplates);
  });
})(window);
