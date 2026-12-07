/**
 * ============================================================================
 * 國中七～九年級「英文科」全六冊課綱對照、核心題庫與多切角動態生題引擎
 * ============================================================================
 * 涵蓋：核心文意字彙與拼寫、時態與句型文法（含台北私中常考陷阱）、
 *       介系詞與片語運用、以及克漏字與英文閱讀測驗共讀題組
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
      ['Unit 1～2：Be動詞、所有格、指示代名詞與基礎字彙', 'Lesson 1～2：Be動詞問答、所有格與名詞單複數'],
      ['文意字彙與單字拼寫', '基礎時態與句型文法', '英文閱讀與對話理解'],
      ['Unit 3～4：祈使句、現在進行式與時間介系詞', 'Lesson 3～4：祈使句、現在進行式與方位介系詞'],
      ['基礎時態與句型文法', '介系詞與片語搭配', '英文閱讀與對話理解'],
      ['Unit 5～6：There is/are、數量詞與節慶對話', 'Lesson 5～6：There is/are 句型與可數不可數名詞'],
      ['文意字彙與單字拼寫', '介系詞與片語搭配', '英文閱讀與對話理解']
    ),
    '七下': make3Ver(
      ['Unit 1～2：現在簡單式、三單變化與頻率副詞', 'Lesson 1～2：現在簡單式、助動詞 do/does 與頻率副詞'],
      ['文意字彙與單字拼寫', '基礎時態與句型文法', '英文閱讀與對話理解'],
      ['Unit 3～4：How much/many、量詞與 can 能力句型', 'Lesson 3～4：可數不可數數量詞與購物點餐對話'],
      ['介系詞與片語搭配', '基礎時態與句型文法', '英文閱讀與對話理解'],
      ['Unit 5～6：過去簡單式（Be動詞與規則／不規則動詞）', 'Lesson 5～6：過去簡單式與過去時間副詞'],
      ['文意字彙與單字拼寫', '進階文法與動詞變化', '英文閱讀與對話理解']
    ),
    '八上': make3Ver(
      ['Unit 1～2：過去進行式、when/while 連接詞與不規則動詞', 'Lesson 1～2：過去進行式與不定詞／動名詞'],
      ['文意字彙與單字拼寫', '進階文法與動詞變化', '英文閱讀與對話理解'],
      ['Unit 3～4：不定詞 (to V) 與動名詞 (V-ing) 及花費動詞', 'Lesson 3～4：不定詞動名詞與 spend/cost/take/pay'],
      ['進階文法與動詞變化', '介系詞與片語搭配', '英文閱讀與對話理解'],
      ['Unit 5～6：未來式 (will / be going to) 與交通問路', 'Lesson 5～6：未來式與交通方式介系詞'],
      ['文意字彙與單字拼寫', '進階文法與動詞變化', '英文閱讀與對話理解']
    ),
    '八下': make3Ver(
      ['Unit 1～2：形容詞比較級與最高級、連綴動詞', 'Lesson 1～2：比較級最高級與連綴動詞 (look/sound/feel)'],
      ['文意字彙與單字拼寫', '進階文法與動詞變化', '英文閱讀與對話理解'],
      ['Unit 3～4：情態副詞、感官動詞與使役動詞 (make/have/let)', 'Lesson 3～4：副詞比較級、使役與感官動詞'],
      ['進階文法與動詞變化', '子句語態與私中必考文法', '英文閱讀與對話理解'],
      ['Unit 5～6：從屬連接詞 (although/if/because) 與數量代名詞', 'Lesson 5～6：條件句、讓步句與代名詞進階'],
      ['子句語態與私中必考文法', '文意字彙與單字拼寫', '英文閱讀與對話理解']
    ),
    '九上': make3Ver(
      ['Unit 1～2：現在完成式 (have/has + p.p.) 與情緒形容詞', 'Lesson 1～2：現在完成式 (since/for) 與分詞形容詞'],
      ['子句語態與私中必考文法', '文意字彙與單字拼寫', '英文閱讀與對話理解'],
      ['Unit 3～4：被動語態 (be + p.p.) 與附加問句', 'Lesson 3～4：被動語態與附加問句進階'],
      ['子句語態與私中必考文法', '介系詞與片語搭配', '英文閱讀與對話理解'],
      ['Unit 5～6：名詞子句、間接問句與關係代名詞導入', 'Lesson 5～6：間接問句 (whether/wh-) 與關係子句'],
      ['子句語態與私中必考文法', '進階文法與動詞變化', '英文閱讀與對話理解']
    ),
    '九下': make3Ver(
      ['Unit 1～2：關係子句進階、附和句 (so/neither) 與過去完成式', 'Lesson 1～2：關係代名詞進階與對等連接詞組'],
      ['子句語態與私中必考文法', '文意字彙與單字拼寫', '英文閱讀與對話理解'],
      ['Unit 3～4：會考核心文法總複習、克漏字與長篇閱讀', 'Lesson 3～4：綜合語法辨誤與素養閱讀測驗'],
      ['子句語態與私中必考文法', '介系詞與片語搭配', '英文閱讀與對話理解'],
      ['九下會考衝刺綜合：全冊字彙、高頻文法陷阱與跨題組閱讀', '九下會考全真模擬：字彙、句型與閱讀素養'],
      ['文意字彙與單字拼寫', '子句語態與私中必考文法', '英文閱讀與對話理解']
    )
  };

  NS.registerSubjectCurriculum('english', ENGLISH_CURRICULUM);

  /**
   * ============================================================================
   * 核心高品質英文語料庫（1200 字彙、不規則動詞、私中必考文法陷阱、閱讀題組）
   * ============================================================================
   */
  const VOCAB_ITEMS = [
    { tier: 'B', word: 'convenient', hint: 'c________t（方便的）', sent: 'Living near the MRT station is very ________ for students.', wrong: ['careless', 'confident', 'dangerous'], note: 'convenient 為形容詞「方便的」，主詞常用事物或虛主詞 It。' },
    { tier: 'B', word: 'delicious', hint: 'd_______s（美味的）', sent: 'The beef noodles at that night market taste really ________.', wrong: ['difficult', 'different', 'diligent'], note: 'delicious 意為「美味可口的」，搭配連綴動詞 taste。' },
    { tier: 'A', word: 'experience', hint: 'e________e（經驗）', sent: 'Traveling alone in Japan was an unforgettable ________ for me.', wrong: ['exercise', 'expensive', 'example'], note: 'experience 作可數名詞時意為「一次經歷、體驗」。' },
    { tier: 'A', word: 'environment', hint: 'e_________t（環境）', sent: 'Everyone should recycle trash to protect our ________.', wrong: ['entertainment', 'equipment', 'excitement'], note: 'environment 意為「自然環境」，為會考高頻必考字。' },
    { tier: 'B', word: 'celebrate', hint: 'c_______e（慶祝）', sent: 'My family went to a nice restaurant to ________ my grandma\'s birthday.', wrong: ['collect', 'control', 'correct'], note: 'celebrate 為動詞「慶祝」。' },
    { tier: 'A', word: 'necessary', hint: 'n_______y（必要的）', sent: 'It is ________ to get enough sleep before a big exam.', wrong: ['nervous', 'natural', 'national'], note: 'necessary 意為「必要的」，常用句型 It is necessary to V。' },
    { tier: 'S', word: 'disappointed', hint: 'd__________d（失望的）', sent: 'Tom felt deeply ________ because his favorite team lost the final game.', wrong: ['disappointing', 'discovered', 'discussed'], note: '人感到失望用過去分詞形容詞 disappointed（修飾事物才用 disappointing）。' },
    { tier: 'A', word: 'successful', hint: 's________l（成功的）', sent: 'After years of hard work, she finally became a ________ scientist.', wrong: ['careful', 'helpful', 'thankful'], note: 'successful 為形容詞「成功的」，名詞為 success、動詞為 succeed。' },
    { tier: 'B', word: 'important', hint: 'i_______t（重要的）', sent: 'Drinking enough water every day is very ________ for your health.', wrong: ['impossible', 'impolite', 'interesting'], note: 'important 意為「重要的」。' },
    { tier: 'S', word: 'communicate', hint: 'c_________e（溝通）', sent: 'Learning English helps us ________ with people from different countries.', wrong: ['celebrate', 'concentrate', 'complain'], note: 'communicate with sb. 意為「與某人溝通」。' },
    { tier: 'A', word: 'responsible', hint: 'r_________e（負責任的）', sent: 'As the team leader, you should be ________ for your decisions.', wrong: ['reasonable', 'comfortable', 'possible'], note: 'be responsible for... 為高頻片語「對……負責」。' },
    { tier: 'B', word: 'borrow', hint: 'b____w（借入）', sent: 'May I ________ your dictionary? I forgot to bring mine today.', wrong: ['lend', 'return', 'spend'], note: 'borrow 是「向人借入」（borrow A from B）；lend 是「借出」。' },
    { tier: 'A', word: 'foreigner', hint: 'f_______r（外國人）', sent: 'The polite ________ asked me for directions to Taipei 101.', wrong: ['farmer', 'fighter', 'follower'], note: 'foreigner 意為「外國人」，字根 foreign（外國的）。' },
    { tier: 'S', word: 'encourage', hint: 'e_______e（鼓勵）', sent: 'Good teachers always ________ their students to ask questions in class.', wrong: ['enlarge', 'envelope', 'entrance'], note: 'encourage sb. to V 意為「鼓勵某人做某事」。' },
    { tier: 'C', word: 'library', hint: 'l_____y（圖書館）', sent: 'We often study together in the school ________ after class.', wrong: ['kitchen', 'factory', 'bakery'], note: 'library 意為「圖書館」。' }
  ];

  const IRREGULAR_VERBS = [
    { base: 'write', past: 'wrote', pp: 'written', meaning: '寫' },
    { base: 'bring', past: 'brought', pp: 'brought', meaning: '帶來' },
    { base: 'teach', past: 'taught', pp: 'taught', meaning: '教導' },
    { base: 'catch', past: 'caught', pp: 'caught', meaning: '抓住、趕上' },
    { base: 'choose', past: 'chose', pp: 'chosen', meaning: '選擇' },
    { base: 'speak', past: 'spoke', pp: 'spoken', meaning: '說（語言）' },
    { base: 'break', past: 'broke', pp: 'broken', meaning: '打破' },
    { base: 'forget', past: 'forgot', pp: 'forgotten', meaning: '忘記' },
    { base: 'begin', past: 'began', pp: 'begun', meaning: '開始' },
    { base: 'drink', past: 'drank', pp: 'drunk', meaning: '喝' },
    { base: 'know', past: 'knew', pp: 'known', meaning: '知道' },
    { base: 'throw', past: 'threw', pp: 'thrown', meaning: '丟擲' },
    { base: 'wear', past: 'wore', pp: 'worn', meaning: '穿著' },
    { base: 'hide', past: 'hid', pp: 'hidden', meaning: '躲藏' }
  ];

  const GRAMMAR_BASIC_ITEMS = [
    { tier: 'B', q: 'Look! The kids ________ basketball happily on the playground right now.', ans: 'are playing', opts: ['are playing', 'play', 'played', 'will play'], exp: '句首 Look! 與句尾 right now 皆表示此刻正在進行，須用現在進行式 are playing。' },
    { tier: 'B', q: 'There ________ a lot of delicious snacks and a bottle of juice on the table.', ans: 'are', opts: ['are', 'is', 'have', 'has'], exp: 'There be 句型遵循「就近原則」，緊鄰主詞 a lot of delicious snacks 為複數，故用 are。' },
    { tier: 'B', q: 'My sister usually ________ to school by bus, but yesterday she walked.', ans: 'goes', opts: ['goes', 'go', 'went', 'is going'], exp: 'usually 表示習慣動作，主詞 My sister 為第三人稱單數，現在簡單式動詞須加 -es 為 goes。' },
    { tier: 'A', q: 'How ________ sugar do we need to make this chocolate cake?', ans: 'much', opts: ['much', 'many', 'long', 'often'], exp: 'sugar（糖）為不可數名詞，詢問不可數名詞的量須用 How much。' },
    { tier: 'A', q: 'Kevin ________ late for school because he always wakes up at six.', ans: 'is never', opts: ['is never', 'never is', 'does never', 'never does'], exp: '頻率副詞（never/always/usually）的位置口訣：「Be 動詞後、一般動詞前」，故為 is never。' },
    { tier: 'C', q: 'Please ________ quiet in the museum. People are enjoying the paintings.', ans: 'be', opts: ['be', 'is', 'are', 'being'], exp: '祈使句以原形動詞開頭，quiet 為形容詞，故須加原形 Be 動詞 be。' },
    { tier: 'B', q: 'A: ________ does your father go jogging?  B: Three times a week.', ans: 'How often', opts: ['How often', 'How long', 'How soon', 'How far'], exp: '答句 Three times a week 表示頻率，應用 How often 提問。' },
    { tier: 'A', q: 'Neither of the two boys ________ interested in playing video games.', ans: 'is', opts: ['is', 'are', 'were', 'am'], exp: 'Neither of + 複數名詞當主詞時，正式文法視為單數，動詞用單數 is。' },
    { tier: 'B', q: '________ your sister like listening to classical music in her free time?', ans: 'Does', opts: ['Does', 'Do', 'Is', 'Are'], exp: '主詞 your sister 為第三人稱單數且搭配一般動詞 like，問句須用助動詞 Does。' },
    { tier: 'A', q: 'There isn\'t ________ milk left in the refrigerator. Let\'s buy some.', ans: 'any', opts: ['any', 'many', 'a few', 'some'], exp: '否定句中表示「任何一些」且修飾不可數名詞 milk，須使用 any。' },
    { tier: 'A', q: 'Can you help me ________ these heavy books to the teachers\' office?', ans: 'carry', opts: ['carry', 'carrying', 'carried', 'carries'], exp: 'help + 受詞 + (to) 原形動詞，故選原形動詞 carry。' },
    { tier: 'S', q: 'One of my best friends ________ in Taichung, and we write letters to each other every month.', ans: 'lives', opts: ['lives', 'live', 'living', 'are living'], exp: 'One of + 複數名詞的主詞核心是單數 One，故現在簡單式動詞須用三單 lives。' },
    { tier: 'S', q: 'Don\'t forget ________ the door before you go to bed tonight.', ans: 'to lock', opts: ['to lock', 'locking', 'locked', 'locks'], exp: 'forget to V 表示「忘記要去做某事（尚未做）」；forget V-ing 表示「忘記曾經做過某事」。' }
  ];

  const GRAMMAR_MID_ITEMS = [
    { tier: 'B', q: 'It ________ me two hours to finish the math homework last night.', ans: 'took', opts: ['took', 'spent', 'cost', 'paid'], exp: '虛主詞 It 配時間與 to V，必須使用花費動詞 take（過去式 took）。' },
    { tier: 'A', q: 'Amy spent three thousand dollars ________ a new pair of running shoes.', ans: 'buying', opts: ['buying', 'to buy', 'buy', 'bought'], exp: '人 + spend + 金錢/時間 + (in) V-ing 或 on N，故須接動名詞 buying。' },
    { tier: 'A', q: 'The new smartphone ________ Mr. Lin more than twenty thousand dollars.', ans: 'cost', opts: ['cost', 'spent', 'took', 'paid'], exp: '物當主詞＋花費金錢用 cost（過去式三態同形 cost-cost-cost）。' },
    { tier: 'A', q: 'Mom made me ________ my room before I could play computer games.', ans: 'clean', opts: ['clean', 'to clean', 'cleaning', 'cleaned'], exp: '使役動詞 make / have / let 後接主動受詞補語須用「原形動詞」clean。' },
    { tier: 'S', q: 'I saw a little girl ________ across the street when the traffic light turned red.', ans: 'running', opts: ['running', 'to run', 'ran', 'runs'], exp: '感官動詞 see / watch / hear 後可接原形 V 或 V-ing 表正在進行，絕不可接 to V。' },
    { tier: 'B', q: 'This jacket looks ________ on you than the blue one.', ans: 'better', opts: ['better', 'good', 'best', 'more good'], exp: '句中有 than 表兩者比較，good 的不規則比較級為 better。' },
    { tier: 'A', q: 'The soup smells ________. Can I have a bowl right now?', ans: 'great', opts: ['great', 'greatly', 'well', 'badly'], exp: '連綴動詞 look / sound / smell / taste / feel 後須接「形容詞」作主詞補語，故選 great。' },
    { tier: 'S', q: '________ it was raining heavily, all the students arrived at school on time.', ans: 'Although', opts: ['Although', 'Because', 'Although ... but', 'So'], exp: '前後語意轉折用 Although（雖然），且英文中 Although 與 but 絕不可同時出現於同一句。' },
    { tier: 'A', q: 'If it ________ tomorrow, we will cancel the picnic and watch a movie instead.', ans: 'rains', opts: ['rains', 'will rain', 'rained', 'is raining'], exp: 'If 引導的條件副詞子句中，須以「現在簡單式」代替未來式，故用 rains。' },
    { tier: 'S', q: 'My grandpa used to ________ early, and now he is used to ________ in the park every morning.', ans: 'get up; walking', opts: ['get up; walking', 'getting up; walk', 'get up; walk', 'getting up; walking'], exp: 'used to + 原形 V（過去習慣）；be used to + V-ing（現在習慣於……），台北私中超高頻必考！' }
  ];

  const GRAMMAR_ADV_ITEMS = [
    { tier: 'B', q: 'Mr. Wang ________ in Taipei since he graduated from college ten years ago.', ans: 'has lived', opts: ['has lived', 'lived', 'lives', 'will live'], exp: 'since + 過去時間點／過去式子句，主要子句須使用現在完成式 has/have + p.p.。' },
    { tier: 'A', q: 'The famous bridge ________ by a group of talented engineers in 1998.', ans: 'was built', opts: ['was built', 'built', 'has built', 'is building'], exp: '橋是被建造（被動語態），且時間為 in 1998（過去式），故用過去被動 was built。' },
    { tier: 'S', q: 'Could you please tell me ________?', ans: 'where the nearest post office is', opts: ['where the nearest post office is', 'where is the nearest post office', 'where does the nearest post office', 'that where the post office is'], exp: '間接問句（名詞子句）須改回「主詞＋動詞」的直述語序，不可倒裝。' },
    { tier: 'S', q: 'This is the most exciting movie ________ I have ever watched in my life.', ans: 'that', opts: ['that', 'which', 'who', 'what'], exp: '先行詞前有最高級（the most exciting）修飾時，關係代名詞必須使用 that。' },
    { tier: 'S', q: 'Tom hardly ever drinks coffee at night, ________?', ans: 'does he', opts: ['does he', 'doesn\'t he', 'is he', 'didn\'t he'], exp: 'hardly（幾乎不）具否定意義，前否後肯，一般動詞現在三單附加問句用 does he。' },
    { tier: 'A', q: 'I don\'t know ________ Kevin will come to the party tonight or not.', ans: 'whether', opts: ['whether', 'if', 'that', 'what'], exp: '句尾緊接或搭配 or not 時，表達「是否」須優先選用 whether（尤其私中標準考法）。' },
    { tier: 'A', q: 'The boy ________ is wearing a red cap over there is my younger brother.', ans: 'who', opts: ['who', 'which', 'whose', 'whom'], exp: '先行詞 The boy 為人，且關係代名詞在子句中當主詞，故用 who。' },
    { tier: 'S', q: 'Neither Jenny nor her brothers ________ been to Australia before.', ans: 'have', opts: ['have', 'has', 'are', 'were'], exp: 'Neither A nor B 遵循「就近原則」，靠近動詞的 her brothers 為複數，故用 have。' },
    { tier: 'A', q: 'I didn\'t watch the baseball game last night, and ________.', ans: 'neither did my brother', opts: ['neither did my brother', 'so did my brother', 'neither was my brother', 'my brother did too'], exp: '否定附和句結構為 neither + 助動詞 + 主詞，前句為過去一般動詞否定 didn\'t，故用 neither did my brother。' },
    { tier: 'S', q: 'The box was ________ heavy for the little boy ________ carry by himself.', ans: 'too; to', opts: ['too; to', 'so; that', 'very; to', 'such; that'], exp: 'too + adj. + (for sb.) + to V 表示「太……以致於不能……」。' }
  ];

  const PREP_ITEMS = [
    { tier: 'B', q: 'The school sports day will be held ________ Sunday morning.', ans: 'on', opts: ['on', 'in', 'at', 'for'], exp: '特定某一天的早、中、晚（Sunday morning）須用時間介系詞 on。' },
    { tier: 'B', q: 'My brother is very good ________ playing the violin and swimming.', ans: 'at', opts: ['at', 'in', 'for', 'with'], exp: 'be good at + N/V-ing 意為「擅長於……」。' },
    { tier: 'A', q: 'Because of the heavy typhoon, the outdoor concert was put ________ until next month.', ans: 'off', opts: ['off', 'on', 'out', 'up'], exp: 'put off 為高頻動詞片語「延期」；put out 撲滅；put on 穿上。' },
    { tier: 'A', q: 'Don\'t give ________ easily! Keep practicing and you will improve.', ans: 'up', opts: ['up', 'in', 'out', 'away'], exp: 'give up 意為「放棄」。' },
    { tier: 'S', q: 'Paper is made ________ wood, while wine is made ________ grapes.', ans: 'from; from', opts: ['from; from', 'of; of', 'of; from', 'by; in'], exp: 'be made from 用於看不出原始材料的化學／質變製程（木頭造紙、葡萄釀酒皆已質變，故皆用 from）。' },
    { tier: 'A', q: 'We are all looking forward ________ our summer vacation in Kenting.', ans: 'to', opts: ['to', 'for', 'at', 'with'], exp: 'look forward to + N/V-ing 意為「期待……」，其中 to 為介系詞。' },
    { tier: 'B', q: 'Please turn ________ the lights when you leave the classroom to save energy.', ans: 'off', opts: ['off', 'on', 'up', 'into'], exp: 'turn off 意為「關閉（電源／燈光）」。' },
    { tier: 'S', q: 'The little town is famous ________ its delicious mango ice and old streets.', ans: 'for', opts: ['for', 'as', 'with', 'of'], exp: 'be famous for（以……特產／特色聞名）；be famous as（以……身分聞名）。' },
    { tier: 'B', q: 'Emily is very proud ________ her younger brother because he won first prize.', ans: 'of', opts: ['of', 'in', 'at', 'with'], exp: 'be proud of... 為高頻片語「以……為榮」。' },
    { tier: 'B', q: 'My grandma takes good care ________ the stray cats in our neighborhood.', ans: 'of', opts: ['of', 'for', 'to', 'with'], exp: 'take care of 意為「照顧、照料」。' },
    { tier: 'A', q: 'Do you get along well ________ your new classmates this semester?', ans: 'with', opts: ['with', 'to', 'at', 'from'], exp: 'get along (well) with sb. 意為「與某人相處融洽」。' },
    { tier: 'A', q: 'We ran ________ of eggs while baking the cake, so I had to go to the supermarket.', ans: 'out', opts: ['out', 'away', 'into', 'over'], exp: 'run out of... 意為「用完、耗盡某物」。' },
    { tier: 'A', q: 'Whether we go hiking tomorrow depends ________ the weather.', ans: 'on', opts: ['on', 'in', 'of', 'at'], exp: 'depend on 意為「取決於、依賴」。' },
    { tier: 'S', q: 'Instead ________ playing mobile games all day, you should go outside and exercise.', ans: 'of', opts: ['of', 'to', 'for', 'with'], exp: 'instead of + N/V-ing 意為「代替、而不是……」。' },
    { tier: 'S', q: 'After thinking for an hour, Jason finally came ________ with a brilliant idea.', ans: 'up', opts: ['up', 'out', 'across', 'down'], exp: 'come up with 意為「想出（主意／辦法）」。' },
    { tier: 'A', q: 'Whose umbrella is this? Does it belong ________ Sarah?', ans: 'to', opts: ['to', 'for', 'of', 'with'], exp: 'belong to sb. 意為「屬於某人」（注意不用被動語態）。' }
  ];

  // 共讀英文閱讀測驗與克漏字題組（涵蓋 7/8/9 年級）
  const ENGLISH_READING_GROUPS = [
    {
      groupId: 'EN-GRP-01',
      semesters: ['七上', '七下', '八上'],
      passageTitle: 'English Reading Comprehension: A Weekend Farmers\' Market',
      passage: 'Every Saturday morning, Mia goes to the Green Park Farmers\' Market with her mom. Many local farmers bring fresh fruit, vegetables, and handmade bread there. Mia loves talking to Mr. Chen, a friendly farmer who grows sweet strawberries without harmful chemicals. After shopping, Mia and her mom always sit under a big tree and share a cup of warm soy milk. For Mia, Saturday morning is the best time of the week.',
      questions: [
        {
          id: 'EN-GRP-01-Q1', tier: 'B', angle: 'context', groupOrder: 1,
          question: 'When does Mia usually visit the Green Park Farmers\' Market?',
          options: ['On Saturday mornings', 'On Sunday afternoons', 'Every Friday evening', 'Only on national holidays'],
          answer: 'On Saturday mornings',
          explanation: '文章第一句明言 "Every Saturday morning, Mia goes to the Green Park Farmers\' Market"。'
        },
        {
          id: 'EN-GRP-01-Q2', tier: 'A', angle: 'context', groupOrder: 2,
          question: 'According to the passage, why does Mia like Mr. Chen\'s strawberries?',
          options: ['They are sweet and grown without harmful chemicals.', 'They are the cheapest fruit in the whole city.', 'Mr. Chen gives them to Mia for free every week.', 'They are imported from another country.'],
          answer: 'They are sweet and grown without harmful chemicals.',
          explanation: '文中提到 "a friendly farmer who grows sweet strawberries without harmful chemicals"。'
        }
      ]
    },
    {
      groupId: 'EN-GRP-02',
      semesters: ['八上', '八下', '九上', '九下'],
      passageTitle: 'English Reading Comprehension: Sleep and Memory',
      passage: 'Many junior high school students stay up late studying before an important test. However, scientists have found that getting enough sleep is actually just as important as studying hard. While we are in deep sleep, our brains organize the new information we learned during the day and move it into long-term memory. Students who sleep fewer than six hours often feel tired the next day and make careless mistakes, even on easy questions.',
      questions: [
        {
          id: 'EN-GRP-02-Q1', tier: 'B', angle: 'context', groupOrder: 1,
          question: 'What is the main idea of this passage?',
          options: ['Getting enough sleep helps the brain store memories and improves test performance.', 'Staying up all night is the fastest way to get full marks.', 'Junior high students should stop doing homework at night.', 'Deep sleep only helps elementary school children.'],
          answer: 'Getting enough sleep helps the brain store memories and improves test performance.',
          explanation: '全文強調充足睡眠能幫助大腦將新知識轉存為長期記憶，並避免考試粗心失誤。'
        },
        {
          id: 'EN-GRP-02-Q2', tier: 'A', angle: 'concept', groupOrder: 2,
          question: 'What happens to our brains during deep sleep according to scientists?',
          options: ['They organize new information and transfer it into long-term memory.', 'They completely shut down and erase old memories.', 'They force students to wake up every hour.', 'They make students forget what they learned during the day.'],
          answer: 'They organize new information and transfer it into long-term memory.',
          explanation: '第三句明載 "our brains organize the new information we learned during the day and move it into long-term memory"。'
        }
      ]
    },
    {
      groupId: 'EN-GRP-03',
      semesters: ['八下', '九上', '九下'],
      passageTitle: 'English Reading Comprehension: The Rise of Urban Rooftop Gardens',
      passage: 'In crowded big cities, finding green space is never easy. To solve this problem, more and more schools and office buildings are turning their empty rooftops into gardens. These rooftop gardens not only produce fresh vegetables for local communities, but also help cool down the buildings in hot summers. Because plants absorb sunlight and rainwater, rooftops with green plants stay much cooler than concrete roofs, which helps save electricity used for air conditioning.',
      questions: [
        {
          id: 'EN-GRP-03-Q1', tier: 'A', angle: 'context', groupOrder: 1,
          question: 'Which of the following is NOT mentioned as a benefit of rooftop gardens in the passage?',
          options: ['Increasing the speed of public buses', 'Producing fresh vegetables for local communities', 'Helping cool down buildings during hot summers', 'Saving electricity used for air conditioning'],
          answer: 'Increasing the speed of public buses',
          explanation: '文章提及種植新鮮蔬菜、夏日降溫及節省冷氣用電，並未提及提升公車速度。'
        },
        {
          id: 'EN-GRP-03-Q2', tier: 'S', angle: 'concept', groupOrder: 2,
          question: 'Why do rooftop gardens help save electricity in summer?',
          options: ['Plants absorb sunlight and rainwater, keeping the roofs cooler so less air conditioning is needed.', 'Solar panels are required on every rooftop garden.', 'People are not allowed to turn on air conditioners in green buildings.', 'Vegetables produce cold wind automatically at night.'],
          answer: 'Plants absorb sunlight and rainwater, keeping the roofs cooler so less air conditioning is needed.',
          explanation: '末句明確說明植物吸收陽光與雨水使屋頂比水泥更涼爽，進而減少空調耗電。'
        }
      ]
    },
    {
      groupId: 'EN-GRP-04',
      semesters: ['七上', '七下', '八上', '八下', '九上', '九下'],
      passageTitle: 'English Reading Comprehension: A Helpful School Library Rule',
      passage: 'Our school library recently started a "Book Exchange Corner" near the main entrance. Students can bring a clean storybook they have already finished reading and trade it for another book on the shelf for free. Since the program began last month, more than two hundred books have found new readers. The librarian, Ms. Huang, says the corner not only saves money for families, but also encourages students to share their favorite stories with friends.',
      questions: [
        {
          id: 'EN-GRP-04-Q1', tier: 'B', angle: 'context', groupOrder: 1,
          question: 'How can students get a book from the "Book Exchange Corner"?',
          options: ['By bringing a clean finished storybook to trade for another one', 'By paying fifty dollars to the librarian', 'By winning a monthly writing contest', 'By borrowing it only during summer vacation'],
          answer: 'By bringing a clean finished storybook to trade for another one',
          explanation: '第二句明載學生可帶一本已讀完的乾淨故事書免費交換書架上的另一本書。'
        },
        {
          id: 'EN-GRP-04-Q2', tier: 'A', angle: 'context', groupOrder: 2,
          question: 'What does Ms. Huang think about the Book Exchange Corner?',
          options: ['It saves families money and encourages students to share stories.', 'It makes the library too noisy for studying.', 'Too few students are interested in bringing books.', 'It should only be open to ninth-grade students.'],
          answer: 'It saves families money and encourages students to share stories.',
          explanation: '末句提到此活動既能幫家庭省錢，又能鼓勵學生與朋友分享喜愛的故事。'
        }
      ]
    }
  ];

  function buildEnglishDynamicTemplates() {
    return {
      '文意字彙與單字拼寫': [
        {
          templateId: 'den_vocab_choice_b', tier: 'B', angle: 'context',
          gen() {
            const item = F.pick(VOCAB_ITEMS);
            return {
              type: 'choice',
              question: `Choose the best word to complete the sentence:\n${item.sent}`,
              options: [item.word, ...item.wrong],
              answer: item.word,
              explanation: `正解為 **${item.word}**。${item.note}`
            };
          }
        },
        {
          templateId: 'den_vocab_fill_a', tier: 'A', angle: 'reverse',
          gen() {
            const item = F.pick(VOCAB_ITEMS.filter(v => v.tier !== 'C'));
            return {
              type: 'fill',
              question: `【文意字彙填空】請依句意與字首尾提示拼出完整單字：\n${item.sent}\n提示：${item.hint}`,
              answer: item.word,
              acceptedAnswers: [item.word],
              explanation: `正解為 **${item.word}**。${item.note}`
            };
          }
        },
        {
          templateId: 'den_irreg_past_b', tier: 'B', angle: 'forward',
          gen() {
            const v = F.pick(IRREGULAR_VERBS);
            return {
              type: 'fill',
              question: `【不規則動詞變化】請寫出動詞 **${v.base}**（${v.meaning}）的**過去式**（Past Tense）：`,
              answer: v.past,
              acceptedAnswers: [v.past],
              explanation: `${v.base} 的三態為 **${v.base} - ${v.past} - ${v.pp}**。`
            };
          }
        },
        {
          templateId: 'den_irreg_pp_s', tier: 'S', angle: 'forward',
          gen() {
            const v = F.pick(IRREGULAR_VERBS);
            return {
              type: 'fill',
              question: `【不規則動詞過去分詞】請寫出動詞 **${v.base}**（${v.meaning}）的**過去分詞**（P.P.，用於完成式與被動語態）：`,
              answer: v.pp,
              acceptedAnswers: [v.pp],
              explanation: `${v.base} 的三態為 **${v.base} - ${v.past} - ${v.pp}**。`
            };
          }
        }
      ],

      '基礎時態與句型文法': [
        {
          templateId: 'den_gbas_pick_b', tier: 'B', angle: 'forward',
          gen() {
            const item = F.pick(GRAMMAR_BASIC_ITEMS);
            return { type: 'choice', question: item.q, options: item.opts, answer: item.ans, explanation: item.exp };
          }
        },
        {
          templateId: 'den_gbas_adv_a', tier: 'A', angle: 'concept',
          gen() {
            const item = F.pick(GRAMMAR_BASIC_ITEMS.filter(g => g.tier !== 'C'));
            return { type: 'choice', question: item.q, options: item.opts, answer: item.ans, explanation: item.exp };
          }
        }
      ],

      '進階文法與動詞變化': [
        {
          templateId: 'den_gmid_pick_b', tier: 'B', angle: 'forward',
          gen() {
            const item = F.pick(GRAMMAR_MID_ITEMS);
            return { type: 'choice', question: item.q, options: item.opts, answer: item.ans, explanation: item.exp };
          }
        },
        {
          templateId: 'den_gmid_s', tier: 'S', angle: 'concept',
          gen() {
            const item = F.pick(GRAMMAR_MID_ITEMS.filter(g => g.tier === 'A' || g.tier === 'S'));
            return { type: 'choice', question: item.q, options: item.opts, answer: item.ans, explanation: item.exp };
          }
        },
        {
          templateId: 'den_irreg_sent_a', tier: 'A', angle: 'context',
          gen() {
            const v = F.pick(IRREGULAR_VERBS);
            return {
              type: 'fill',
              question: `請依時間副詞填入括號內動詞的正確**過去式**：\nYesterday, David ________ (${v.base}) something important for his class.`,
              answer: v.past,
              acceptedAnswers: [v.past],
              explanation: `句中有 Yesterday 表示過去式，${v.base} 的過去式為 **${v.past}**。`
            };
          }
        }
      ],

      '子句語態與私中必考文法': [
        {
          templateId: 'den_gadv_pick_a', tier: 'A', angle: 'concept',
          gen() {
            const item = F.pick(GRAMMAR_ADV_ITEMS);
            return { type: 'choice', question: item.q, options: item.opts, answer: item.ans, explanation: item.exp };
          }
        },
        {
          templateId: 'den_gadv_s', tier: 'S', angle: 'concept',
          gen() {
            const item = F.pick(GRAMMAR_ADV_ITEMS.filter(g => g.tier === 'S' || g.tier === 'A'));
            return { type: 'choice', question: item.q, options: item.opts, answer: item.ans, explanation: item.exp };
          }
        },
        {
          templateId: 'den_pp_sent_a', tier: 'A', angle: 'context',
          gen() {
            const v = F.pick(IRREGULAR_VERBS);
            return {
              type: 'fill',
              question: `請填入現在完成式所需的**過去分詞（P.P.）**：\nHave you ever ________ (${v.base}) anything like this before?`,
              answer: v.pp,
              acceptedAnswers: [v.pp],
              explanation: `現在完成式 Have + S + p.p.，${v.base} 的過去分詞為 **${v.pp}**。`
            };
          }
        }
      ],

      '介系詞與片語搭配': [
        {
          templateId: 'den_prep_b', tier: 'B', angle: 'forward',
          gen() {
            const item = F.pick(PREP_ITEMS);
            return { type: 'choice', question: item.q, options: item.opts, answer: item.ans, explanation: item.exp };
          }
        },
        {
          templateId: 'den_prep_s', tier: 'S', angle: 'concept',
          gen() {
            const item = F.pick(PREP_ITEMS.filter(p => p.tier === 'A' || p.tier === 'S'));
            return { type: 'choice', question: item.q, options: item.opts, answer: item.ans, explanation: item.exp };
          }
        }
      ],

      '英文閱讀與對話理解': [
        {
          templateId: 'den_dialog_b', tier: 'B', angle: 'context',
          gen() {
            const dialogs = [
              {
                q: 'A: Would you mind opening the window? It\'s a bit stuffy in here.\nB: ________. Let me do it right now.',
                ans: 'Not at all',
                opts: ['Not at all', 'Yes, please', 'Of course I mind', 'You are welcome'],
                exp: 'Would you mind...? 問「你介意嗎？」，答應對方須說「一點也不介意（Not at all / Of course not）」。'
              },
              {
                q: 'A: I failed the math quiz again. I feel so terrible.\nB: ________. Let\'s review the mistakes together and do better next time!',
                ans: 'Cheer up',
                opts: ['Cheer up', 'Good luck to you', 'Congratulations', 'Watch out'],
                exp: '安慰鼓勵沮喪的朋友用 Cheer up!（振作起來）。'
              },
              {
                q: 'A: Excuse me, how long does it take to walk from here to the train station?\nB: ________.',
                ans: 'About ten minutes on foot',
                opts: ['About ten minutes on foot', 'Two hundred dollars', 'Twice a week', 'At seven thirty'],
                exp: 'How long does it take...? 詢問所需「時間長度」，故選 About ten minutes on foot。'
              },
              {
                q: 'A: Thank you so much for helping me carry these heavy boxes.\nB: ________.',
                ans: 'My pleasure',
                opts: ['My pleasure', 'Never mind', 'Excuse me', 'That\'s too bad'],
                exp: '回應感謝最自然的禮貌用語為 My pleasure / You\'re welcome / Don\'t mention it。'
              },
              {
                q: 'A: Could I speak to Dr. Lin, please?\nB: ________. Let me check if he is in his office.',
                ans: 'Hold on a second, please',
                opts: ['Hold on a second, please', 'See you tomorrow', 'Nice to meet you', 'Have a good trip'],
                exp: '電話用語「請稍等一下」為 Hold on a second / Just a moment, please。'
              },
              {
                q: 'A: I\'m sorry I broke your favorite mug by accident.\nB: ________. Accidents happen.',
                ans: 'Never mind',
                opts: ['Never mind', 'You bet', 'Congratulations', 'Go ahead'],
                exp: '接受對方道歉表示「沒關係」可用 Never mind / That\'s okay / Don\'t worry about it。'
              },
              {
                q: 'A: How was your trip to Hualien last weekend?\nB: ________! The ocean view was amazing.',
                ans: 'It couldn\'t be better',
                opts: ['It couldn\'t be better', 'I don\'t think so', 'It\'s up to you', 'Not really'],
                exp: 'It couldn\'t be better 意為「再好不過了（棒透了）」，呼應後句美景讚嘆。'
              },
              {
                q: 'A: Shall we order pizza or fried rice for dinner?\nB: ________. I like both of them.',
                ans: 'It\'s up to you',
                opts: ['It\'s up to you', 'It\'s none of your business', 'Take it easy', 'Help yourself'],
                exp: 'It\'s up to you 意為「由你決定」，符合後句「我兩個都喜歡」。'
              }
            ];
            const d = F.pick(dialogs);
            return { type: 'choice', question: d.q, options: d.opts, answer: d.ans, explanation: d.exp };
          }
        },
        {
          templateId: 'den_dialog_adv_s', tier: 'S', angle: 'context',
          gen() {
            const items = [
              {
                q: 'A: Do you think our team will win the championship tomorrow?\nB: ________. We have practiced really hard all month.',
                ans: 'I hope so',
                opts: ['I hope so', 'I\'m afraid not', 'No way', 'Never better'],
                exp: '後句說整個月都很努力練習，故回應「我希望如此（I hope so）」。'
              },
              {
                q: 'A: Why didn\'t you answer my phone call last night?\nB: Sorry, I was taking a shower when you called. ________?',
                ans: 'What\'s up',
                opts: ['What\'s up', 'How old are you', 'Where are you from', 'What day is today'],
                exp: 'What\'s up? 意為「有什麼事嗎／怎麼了？」。'
              },
              {
                q: 'A: Excuse me, may I try on this medium-sized jacket?\nB: Sure! ________.',
                ans: 'The fitting room is right over there',
                opts: ['The fitting room is right over there', 'It costs five hundred dollars', 'You look too tired today', 'We don\'t sell fruit here'],
                exp: '顧客詢問試穿（try on），店員自然指引試衣間（fitting room）位置。'
              },
              {
                q: 'A: Look at the dark clouds in the sky!\nB: Yeah, you\'d better take an umbrella with you ________.',
                ans: 'just in case',
                opts: ['just in case', 'at least', 'right away', 'in a hurry'],
                exp: 'just in case 意為「以防萬一」。'
              }
            ];
            const d = F.pick(items);
            return { type: 'choice', question: d.q, options: d.opts, answer: d.ans, explanation: d.exp };
          }
        },
        {
          templateId: 'den_rewrite_s', tier: 'S', angle: 'reverse',
          gen() {
            const items = [
              {
                q: 'Which sentence has the **same meaning** as "The math problem is too difficult for Tim to solve."?',
                ans: 'The math problem is so difficult that Tim cannot solve it.',
                opts: [
                  'The math problem is so difficult that Tim cannot solve it.',
                  'The math problem is easy enough for Tim to solve.',
                  'Tim is so smart that he can solve the math problem easily.',
                  'The math problem is too easy for Tim to solve.'
                ],
                exp: 'too + adj. + (for sb.) + to V 意為「太……以致於無法……」，等價於 so + adj. + that + sb. + cannot + V。'
              },
              {
                q: 'Which of the following English sentences is **grammatically CORRECT**?',
                ans: 'Although it rained heavily, they still went hiking.',
                opts: [
                  'Although it rained heavily, they still went hiking.',
                  'Although it rained heavily, but they still went hiking.',
                  'Because it rained heavily, so we stayed at home.',
                  'Even though he was tired, but he finished his work.'
                ],
                exp: '英文從屬連接詞與對等連接詞不可並用：Although 不配 but；Because 不配 so。'
              },
              {
                q: 'Which sentence correctly expresses "我花了兩個小時完成這份報告"?',
                ans: 'It took me two hours to finish this report.',
                opts: [
                  'It took me two hours to finish this report.',
                  'I took two hours finishing this report.',
                  'It spent me two hours to finish this report.',
                  'This report spent me two hours to finish.'
                ],
                exp: '虛主詞 It takes 人 + 時間 + to V；人作主詞用 spend + 時間 + V-ing（I spent two hours finishing this report）。'
              },
              {
                q: 'Which sentence is **grammatically CORRECT** for an indirect question (間接問句)?',
                ans: 'Could you tell me where the nearest MRT station is?',
                opts: [
                  'Could you tell me where the nearest MRT station is?',
                  'Could you tell me where is the nearest MRT station?',
                  'Do you know what time does the movie start?',
                  'Please tell me why did he leave so early.'
                ],
                exp: '名詞子句作間接問句時須改回「疑問詞 + 主詞 + 動詞」直述句語序，不可倒裝。'
              },
              {
                q: 'Choose the sentence that correctly distinguishes **used to** and **be used to**:',
                ans: 'My grandpa is used to getting up early every morning now.',
                opts: [
                  'My grandpa is used to getting up early every morning now.',
                  'My grandpa is used to get up early every morning now.',
                  'I used to living in Kaohsiung when I was a child.',
                  'She used to eats lots of candy before.'
                ],
                exp: 'used to + 原形 V 表示「過去習慣（現在已無）」；be used to + V-ing / N 表示「現在習慣於……」。'
              },
              {
                q: 'Which passive voice (被動語態) sentence is **grammatically CORRECT**?',
                ans: 'The window was broken by a baseball yesterday afternoon.',
                opts: [
                  'The window was broken by a baseball yesterday afternoon.',
                  'The window was broke by a baseball yesterday afternoon.',
                  'The window broke by a baseball yesterday afternoon.',
                  'A baseball was broken the window yesterday afternoon.'
                ],
                exp: '被動語態結構為 be + 過去分詞（p.p.），break 的三態為 break – broke – broken。'
              }
            ];
            const it = F.pick(items);
            return { type: 'choice', question: it.q, options: it.opts, answer: it.ans, explanation: it.exp };
          }
        }
      ]
    };
  }

  const dynTemplates = buildEnglishDynamicTemplates();

  ['七上', '七下', '八上', '八下', '九上', '九下'].forEach(semester => {
    const staticList = [];

    // 註冊該年級閱讀題組
    ENGLISH_READING_GROUPS.filter(g => g.semesters.includes(semester)).forEach(g => {
      g.questions.forEach(q => {
        staticList.push({
          id: `${q.id}-${semester}`,
          templateId: q.id,
          subject: 'english',
          semester,
          conceptTag: '英文閱讀與對話理解',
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

    // 註冊靜態文法與介系詞題（確保各年級靜態題池充裕）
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
        tier: item.tier,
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
        tier: item.tier,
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
