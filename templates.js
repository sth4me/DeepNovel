/*
 * 内置文风模板。
 *
 * 每个模板 = 结构化字段（可微调）+ 三档可执行规则（必须贯彻 / 绝对禁止 / 按场景调节）
 * + 2–3 段示例（只作语感锚点，不照抄情节）。
 * 字段会经 formatStyleFields() 渲染成可读文本注入生成提示词，不要写空泛形容词，
 * 每条规则都要能被判定是否违反。
 */
import {
  DESLOP_RULES_TEXT,
  renderBannedWords,
  renderHumanBaseline,
  renderSentencePatterns,
} from './writing-rules.js'
import { CAST_LIMITS } from './writing-doctrine.js'
import { renderConstraints } from './constraints.js'
export const STYLE_TEMPLATES = [
  {
    id: 'fast-web',
    name: '快节奏网文',
    group: '网文',
    tags: ['爽文', '都市', '玄幻', '追读'],
    description: '短句直给、事件密集、对白推信息；用手机阅读的节奏写，每段都要推进。',
    fields: {
      pov: 'third-limited',
      tense: 'past',
      chapterWords: 3000,
      sentenceLength: 'short',
      paragraphLength: 'short',
      dialogueRatio: 0.45,
      metaphorDensity: 'low',
      chapterTitleStyle: '短标题（2–6 字，动词或结果）',
      voice: '冷静直白，叙述者不评价、不解释人物动机。',
      diction: '动词与具体名词优先，形容词节制；口语化但不粗俗，不用书面长定语和四字套话。',
      imagery: '动作、器物、场景功能件；比喻最多一句，不铺排。',
      dialogueStyle: '短句对白，一次不超过三句；少用“说道”，用动作或直接换行代替。',
      pacing: '每 300–500 字推进一个事件或信息；场景切换直接跳；爽点/悬念节点间隔不超过 800 字；每 3–5 章一次可感知兑现（升级/打脸/资源），兑现前有前置冲突与结果。',
      sensoryFocus: '视觉与动作；听觉次之；嗅觉味觉仅在必要时用。',
      must: [
        '开场 200 字内出现具体冲突、异常或目标',
        '每段至少推进一条信息，删掉不推进的情节',
        '对白承担信息与冲突，描写只做最低限度定位',
        '章末停在具体动作、决定或反转上',
        '每 3–5 章给一次可感知兑现，兑现前有冲突与结果',
      ],
      never: [
        '用“他感到/他知道/他意识到”直陈情绪',
        '连续两段以上纯心理描写',
        '在对话里解释设定或复述前情',
        '章末总结本章意义或升华',
      ],
      adjust: [
        '打斗段落进一步压短句、拆短段',
        '信息量大的过场用一句话概括后直接跳',
        '感情戏允许放慢一档，但每段仍要有动作',
      ],
      bannedWords: ['仿佛', '犹如', '不禁', '缓缓', '一丝', '一抹', '眼中闪过', '嘴角勾起'],
      bannedPatterns: ['带着…的语气', 'XX说道', '空气中弥漫着', '不由自主地'],
      genreFit: ['都市', '玄幻', '悬疑', '爽文', '追读向'],
      avoidGenre: ['文学向', '散文体'],
      notes: '目标读者用手机读，段落尽量不超过三行；超过两句的解释性文字必须压缩或改写。',
      narrative: '第三人称限知，过去时，叙述距离贴；叙述者冷、不评价、不解释人物动机。',
      syntax: '短句为主（70% 以上句子 ≤20 字）；段落 1–3 句；多用句号断句，少用逗号长串和破折号。',
      dialogue: '对白占 40–50%；用动作或换行代替“说道”；每场对话双方各有议程，信息一句一句往外递。',
      description: '视觉与动作优先，听觉次之；白描为主，比喻最多一句；比喻取自器物、动作、身体反应。',
      emotion: '情绪用动作、生理反应和对白火药味呈现；禁止“他感到/他知道/他意识到”直述；允许留白。',
      chapterShape: { opening: '动作、异常或损失先到，背景信息后补', middle: '至少一次目标受挫或计划临时变更', ending: '停在具体动作、决定或反转上，不总结' },
      anchors: [
        '他把催款单折成两半，塞回信封。楼道的灯坏了两层，脚步声在水泥墙上撞回来。走到四楼，他停下，门缝里漏着光，还有别人的鞋。他把手伸进背包，摸到那根铁棍，冰的。门开了条缝，一只眼睛在缝里看他。',
        '“合同我看过了。”她把笔帽按回去，“违约金你付不起。”他没接话，低头把茶杯转到没有缺口的那一面。窗外在下雨，会议室里只剩空调声。他忽然笑了一下，把笔拿了过来。雨点敲在玻璃上，密了一格。',
      ],
      selfCheck: [
        '本章是否至少 3 处短句推进（≤20 字）',
        '每段是否都推进了信息或动作，没有纯铺垫段',
        '对白是否承担冲突，而不是解释设定',
        '章末是否停在动作、决定或反转上',
        '是否出现“他感到/眼中闪过/嘴角勾起”等直述情绪',
      ],
      forbidden: [
        '连续两段以上纯心理描写',
        '章末总结本章意义或升华',
        '用巧合或外部事故解决冲突',
        '大段解释设定与复述前情',
      ],
    },
        samples: [
      '电话响到第三声他才接。对面只说了一句：人死了。他抓起外套往外走，鞋跟在地砖上敲出一串急响，到楼下才发现自己还穿着拖鞋。',
      '门是虚掩的。他侧身进去，先看桌，再看窗。桌上那杯水还温着，椅背上搭着一件外套，人却不见了。他没喊，伸手把外套掀开，底下压着一张车票。',
      '“谁先动的手？”他问。对面的人笑了笑，把烟按进烟灰缸：你自己猜。他不再问，拉开椅子坐下，把桌上的牌一张张翻过来。',
    ],
  },
  {
    id: 'literary',
    name: '文学向',
    group: '通用',
    tags: ['文学', '现实', '言情', '氛围'],
    description: '语言质感优先，感官与物象承托情绪；节奏可以慢，但每段必须有具体变化。',
    fields: {
      pov: 'third-limited',
      tense: 'past',
      chapterWords: 3500,
      sentenceLength: 'long',
      paragraphLength: 'medium',
      dialogueRatio: 0.25,
      metaphorDensity: 'high',
      chapterTitleStyle: '意象式短标题（名词或场景）',
      voice: '克制内敛，叙述者有观察力但不评判。',
      diction: '用词准确、少修饰；书面度高但不生僻；避免网络流行语和四字成语堆叠。',
      imagery: '日常器物、身体感受、自然细节；一个意象延伸开写，不连用三个以上比喻。',
      dialogueStyle: '对白少而重，潜台词多；用停顿、动作与沉默代替直白回答。',
      pacing: '事件密度低，靠场景与细节推进；一个场景可以写满一章，但每场景都要有变化或发现。',
      sensoryFocus: '触觉与嗅觉优先，视觉用于定位环境。',
      must: [
        '每个场景至少一处可感知的感官细节（温度、气味、声音、触感）',
        '情绪通过动作与身体反应呈现，不直接命名',
        '比喻服务人物处境，不为漂亮而比喻',
        '场景结束停在具体画面或动作上',
      ],
      never: [
        '形容词与成语堆叠',
        '一段里连用三个以上比喻',
        '“他感到…”式心理直陈',
        '用总结句升华段意',
      ],
      adjust: [
        '抒情段落可放慢，但要有具体物象承托',
        '对话场景可缩短，留白代替解释',
        '转场用物象或声音衔接，不用“第二天”硬切',
      ],
      bannedWords: ['仿佛', '宛如', '不禁', '心潮澎湃', '五味杂陈'],
      bannedPatterns: ['像是…一般', '心中涌起', '说不出的…'],
      genreFit: ['文学', '现实主义', '言情', '悬疑'],
      avoidGenre: ['爽文', '快节奏网文'],
      notes: '语言质感优先，但不能空转：每段必须有一个具体的人、物或动作。',
      narrative: '第三人称限知或第一人称，叙述距离中到远；叙述者有悲悯但克制，不代替人物评判。',
      syntax: '长句与短句交替，允许 30–60 字复句；段落 2–5 句；逗号与分号承担呼吸，句号落在实处。',
      dialogue: '对白占 25–35%；多无标签或动作替代；台词克制、留白多，重要的话不说满。',
      description: '以视觉与触觉为主，重物象与光线；白描与比喻并重，比喻取自日常物、季节、身体记忆。',
      emotion: '情绪藏在动作、停顿和环境里；不写“悲伤/愤怒”，写手在做什么、眼睛看向哪里；允许整段留白。',
      chapterShape: { opening: '以物、光线或一个动作开场，把读者放进场景', middle: '一次关系或认知的细微变化，不靠外部事件强推', ending: '以留白、意象或一句未说完的话收束' },
      anchors: [
        '母亲走后的第三个冬天，院子里那棵石榴树没有结果。父亲每天照旧扫叶子，扫得很慢，像在等谁把扫帚接过去。我站在门口看了一会儿，终究没有进屋。屋檐滴水，一声一声，落在搪瓷盆里。',
        '火车过隧道的时候，车厢暗下去，玻璃上映出所有人的脸。她把手按在膝上的旧布包上，指节泛白。光重新亮起来时，她已经决定不去了，可票还攥在手里，没有退。隧道尽头是很白的天，晃眼。',
      ],
      selfCheck: [
        '本章是否有至少一处“不写情绪、只写动作”的段落',
        '是否避免了“他感到/心中涌起”这类直述',
        '每个场景是否都有一个可指认的变化或发现',
        '比喻是否来自日常物与身体记忆，而不是空泛意象',
        '章尾是否留白或落在意象上，而不是解释主题',
      ],
      forbidden: [
        '用形容词堆叠代替细节',
        '章末点题或总结人生道理',
        '大段心理独白取代场景',
        '用网络热词破坏叙述年代感',
      ],
    },
        samples: [
      '屋里有一股旧木头被晒热的气味。她坐在窗边，指腹一遍遍摩挲茶杯的缺口，缺口磨得发亮，像被谁反复想起过。窗外的光挪了半寸，她的影子也跟着挪了半寸。',
      '雨停得很轻，只在瓦沿留下一线水。他伸手去接，凉意从掌心一直走到手腕，才慢慢散开。院里的泥地吸饱了水，踩下去，脚印边缘慢慢渗出一圈深色。',
      '“你走的时候，把门带上。”她说。声音不高，尾音落在半空，像一句没说完的话。他没应声，站在门口等了一会儿，最后只把门轻轻掩上。',
    ],
  },
  {
    id: 'suspense',
    name: '悬疑冷硬',
    group: '悬疑/网文',
    tags: ['悬疑', '推理', '刑侦', '冷硬'],
    description: '信息控制优先，冷硬白描；线索可回溯，谜底不提前解释。',
    fields: {
      pov: 'third-limited',
      tense: 'past',
      chapterWords: 3000,
      sentenceLength: 'mixed',
      paragraphLength: 'short',
      dialogueRatio: 0.3,
      metaphorDensity: 'low',
      chapterTitleStyle: '短标题（物证或事件）',
      voice: '冷硬克制，叙述者只报事实，不做解释与感慨。',
      diction: '具体、冷静、少形容词；避免“诡异”“阴森”这类结论词，让细节自己说话。',
      imagery: '物证、空间、光线；比喻少且冷。',
      dialogueStyle: '信息藏在对话缝隙里，人物互相试探，话不说完。',
      pacing: '每 500–800 字给一个新疑点或信息反转；线索必须可指认；章末留一个未解问题。',
      sensoryFocus: '视觉与听觉（脚步、门响、金属）；气味用于异常提示。',
      must: [
        '信息通过动作、对白、物证释放，不用旁白解释',
        '章末留一个未解答的具体问题或动作',
        '人物说谎时给出可观察的行为线索',
        '关键细节在前文出现过一次，读者可回溯',
        '读者与主角的信息差明确，谜底能由前文线索回推',
      ],
      never: [
        '提前解释谜底或人物动机',
        '用“他明白了”跳过推理过程',
        '大段环境描写冲淡节奏',
        '把巧合当作线索',
        '凶手/反派的动机无法由前文解释',
      ],
      adjust: [
        '审讯/对峙用短句交替推进',
        '追捕段落压到短段短句',
        '揭晓段落允许稍长，但每句都要给新信息',
      ],
      bannedWords: ['仿佛', '似乎', '好像', '一丝', '不易察觉'],
      bannedPatterns: ['他意识到', '直觉告诉他', '空气中弥漫着'],
      genreFit: ['悬疑', '推理', '刑侦', '冷硬'],
      avoidGenre: ['轻松日常', '甜宠'],
      notes: '读者要比人物早半步或晚半步，不能同时什么都不知道；每条线索都要能被指认。',
      narrative: '第三人称限知，过去时，叙述距离贴到中；叙述者只给人物所知，不提前泄露真相。',
      syntax: '长短句交替，关键信息用短句独立成段；段落 1–3 句；句号停顿制造紧张。',
      dialogue: '对白占 35–45%；台词带试探与保留，人物不说真话；用沉默、答非所问和动作替代回答。',
      description: '视觉细节优先（位置、痕迹、顺序），听觉次之；白描为主，比喻少；重点写“不该出现的东西”。',
      emotion: '情绪用生理反应和动作失控呈现（呼吸、手抖、视线躲闪）；禁止直述恐惧；用环境异常加压。',
      chapterShape: { opening: '以一个异常细节或未完成的动作开场', middle: '至少一条线索被证实或推翻，人物判断发生偏移', ending: '停在“答案将出未出”的位置：新证据、新目击或一句反话' },
      anchors: [
        '电话响到第三声时停了。他回拨，对面是忙音。楼下的钟敲了十二下，比昨天多出一下。他拉开窗帘，街对面那扇窗里有人也在看这边，注意到他，慢慢放下了手。他数着自己的心跳，比钟声慢半拍。',
        '门是从里面锁的，窗台上却有一道新鲜的泥。她把鞋尖对准那道泥蹭了蹭，不是她的尺码。桌上两杯水，一杯温的，一杯凉的。温的那杯杯沿没有唇印。她退出门外，先把门虚掩上。',
      ],
      selfCheck: [
        '本章是否至少给出一个可指认的新线索或新疑点',
        '是否所有信息都限制在人物已知范围内',
        '对白是否在试探或隐瞒，而不是直接交代真相',
        '是否避免了“诡异/阴森/不寒而栗”这类结论词',
        '章末是否留下一个具体的未解问题',
      ],
      forbidden: [
        '叙述者提前泄露凶手或真相',
        '用巧合解释线索',
        '靠音效式描写制造恐怖',
        '章末把所有疑问都解答完',
      ],
    },
        samples: [
      '卷宗第三页少了一行字。纸边整齐，不像撕的，倒像从来没印过。他把三页并排对着灯看，光透过去，缺的那行留下极淡的凹痕。他记下位置，又把灯关了。',
      '走廊尽头的灯忽明忽暗。他数着自己的脚步，数到第七步，身后的门响了一声。他没有回头，把手插进口袋，摸到那把钥匙还在。',
      '“那天晚上你在哪儿？”对方问。他想了三秒才回答，这三秒被记进了笔录。记录的人抬头看了他一眼，又低头写字。',
    ],
  },
  {
    id: 'light',
    name: '轻松日常',
    group: '现代',
    tags: ['日常', '轻小说', '校园', '都市'],
    description: '对白驱动、轻快吐槽；笑点来自人物性格与处境错位，不是硬塞段子。',
    fields: {
      pov: 'first',
      tense: 'past',
      chapterWords: 2500,
      sentenceLength: 'short',
      paragraphLength: 'short',
      dialogueRatio: 0.55,
      metaphorDensity: 'low',
      chapterTitleStyle: '轻快口语化（一句吐槽或短语）',
      voice: '轻快、带自我吐槽，叙述者与读者站同一战线。',
      diction: '当代口语，允许流行语但节制；避免书面腔和说教；笑点来自性格与处境，不靠谐音梗堆砌。',
      imagery: '生活细节、食物、家居；比喻轻巧、就地取材。',
      dialogueStyle: '对白驱动、节奏快、互相打岔；每句不超过两句。',
      pacing: '每 500–800 字一个笑点或小反转；节奏轻快，场景短、切换快；不写长时间压抑。',
      sensoryFocus: '味觉、触觉、声音。',
      must: [
        '每章至少一个笑点或反差',
        '对白承担主要信息量',
        '人物吐槽有各自口径，不能人人同一语气',
        '日常事件要有具体动作链',
        '笑点来自人物性格与处境反差，不靠网络热梗堆砌',
      ],
      never: [
        '沉重抒情或大段心理描写',
        '长篇设定说明',
        '为搞笑让人物降智',
        '结尾强行升华',
        '用网络热梗代替人物喜剧',
      ],
      adjust: [
        '群像场景多用短对白交替',
        '情绪转场可先写一段安静描写再起笑点',
      ],
      bannedWords: ['不禁', '忍不住', '噗嗤'],
      bannedPatterns: ['他无奈地笑了笑', '众人哄堂大笑'],
      genreFit: ['日常', '轻小说', '校园', '都市'],
      avoidGenre: ['正剧', '虐文', '恐怖'],
      notes: '轻松不等于没逻辑：笑点要能追溯到人物性格或处境。',
      narrative: '第三人称限知或第一人称，过去时，叙述距离贴；叙述者带自嘲式幽默，但不刻薄。',
      syntax: '短句为主，允许口语化插入语；段落 1–3 句；善用突然的短句制造笑点落差。',
      dialogue: '对白占 50% 以上；斗嘴与误解驱动；台词口语化，允许打断、跑题和答非所问。',
      description: '生活化细节优先（食物、衣物、手机、家具）；比喻来自日常物，轻松不华丽。',
      emotion: '情绪用夸张动作和反差呈现；尴尬、心虚、嘴硬要落到具体动作上；不写沉重抒情。',
      chapterShape: { opening: '以一个日常小麻烦或一句错位台词开场', middle: '误会升级或计划跑偏，人物越描越黑', ending: '以一个自嘲式动作或反差台词收束' },
      anchors: [
        '室友说减肥，点了三份炸鸡，说一份是给我的。我问他那第三份呢。他想了想，说那是备用方案。晚上十二点，他一边啃鸡腿一边称体重，秤显示超重，他把秤挪到地毯上，说地毯比较软。我把裤腿放下来，又觉得热，卷回去一半。',
        '我妈在家庭群里发了六条六十秒语音，中心思想是让我穿秋裤。我回了个收到，她立刻又发一条：收到不是穿上。我拍了张穿秋裤的照片发过去，她回：这裤子怎么这么丑。我只好把裤腿放下来。',
      ],
      selfCheck: [
        '本章是否至少 3 个笑点或反差，且都落在人物性格上',
        '对白是否口语化，有打断、跑题或答非所问',
        '是否避免了谐音梗和网络烂梗堆砌',
        '尴尬或心虚是否用具体动作表现',
        '章末是否以轻松反差收束，没有强行煽情',
      ],
      forbidden: [
        '为搞笑让人物降智',
        '大段网络流行语拼贴',
        '笑点与人物性格无关',
        '章末突然严肃说教',
      ],
    },
        samples: [
      '她把最后一颗丸子夹进他碗里：多吃点，吃完好干活。他看了看碗，又看了看她：这活是搬砖还是搬你？她筷子一停，把丸子又夹了回去。',
      '闹钟响到第五遍，他终于伸手按掉，然后翻个身，把“今天一定早起”这句话又说了一遍。说完自己也笑了，笑得枕头都塌下去一块。',
      '“我决定从今天开始健身。”“你昨天也这么说。”“昨天是预热。”“那前天呢？”“前天是市场调研。”',
    ],
  },
  {
    id: 'ancient',
    name: '古风仙侠（网文）',
    group: '古风',
    tags: ['仙侠', '玄幻', '武侠', '升级', '宗门'],
    description: '以修炼、境界、机缘与宗门/江湖冲突推进；打斗写过程与结果，章末留危机、机缘或升级钩子。',
    fields: {
      pov: 'third-limited',
      tense: 'past',
      chapterWords: 3000,
      sentenceLength: 'mixed',
      paragraphLength: 'short',
      dialogueRatio: 0.35,
      metaphorDensity: 'low',
      chapterTitleStyle: '短标题（3–8 字，事件或结果）',
      voice: '叙述者冷静、推进明确；写景只做定位，不抒情、不做风景陈列。',
      diction: '修炼、宗门、江湖的具体名词优先；半文半白但不生僻；境界、招式、法器、灵石名称前后一致。',
      imagery: '山门、剑、符、丹、雪夜、洞府；意象服务于处境与战斗，不铺陈。',
      dialogueStyle: '对白短、带宗门/江湖切口；以信息与立场交锋为主，少寒暄；重要信息藏在试探与条件里。',
      pacing: '升级循环：挑战 → 获得（能力/资源/情报）→ 新目标。每 800–1200 字一个实质进展；每 3–5 章一次可感知的兑现；换地图/副本必须由人物或事件引出，带上未解钩子；战斗写过程与结果；章末留危机、机缘或升级钩子。',
      sensoryFocus: '视觉与听觉（剑鸣、风声、钟声）；触觉用于伤势与灵力反噬。',
      must: [
        '境界、功法、资源体系前后一致，不无铺垫跳级',
        '修炼与打斗写出具体动作与结果（受伤、耗材、暴露）',
        '每章至少推进一次修为、势力或敌情',
        '章末停在危机、机缘或选择上',
        '每 3–5 章有一次可感知的升级或兑现（能做的事变多、他人态度变化）',
      ],
      never: [
        '用礼数与对话代替推进',
        '无铺垫跳级或突然顿悟',
        '大段景物陈列与抒情',
        '把宗门/江湖冲突写成口舌之争',
        '金手指或力量无边界、无限制',
      ],
      adjust: [
        '宗门、集市过场一句话带过',
        '战斗段落拆短句，写清距离、兵器与伤势',
        '感情线让位于主线，片段式呈现',
      ],
      bannedWords: ['宛如', '仿若', '不禁', '心头一震', '仿佛'],
      bannedPatterns: ['空气中弥漫着', '眼中闪过', '嘴角勾起', '不由自主'],
      genreFit: ['仙侠', '玄幻', '武侠', '修真', '升级'],
      avoidGenre: ['宫廷言情', '现代都市', '纯文学'],
      notes: '读者要看到进步与结果；礼数只是背景，不是情节驱动力。',
      narrative: '第三人称限知，叙述距离贴主角；不解释设定，靠行动与结果带出。',
      syntax: '长短句交替，打斗与突破用短句；段落 1–4 句；少用感叹号与排比。',
      dialogue: '对白占 30–40%；台词带宗门/江湖切口；信息与条件在交锋中递出。',
      description: '视觉与听觉为主；白描写招式与伤势；比喻少而硬，取自兵器、山石、天象。',
      emotion: '情绪通过得失、伤势、师徒/同门关系与结果呈现；不直述悲喜。',
      chapterShape: {
        opening: '动作、异象或危机先到，设定后补',
        middle: '至少一次受挫、反噬或关键选择',
        ending: '危机、机缘或升级钩子，不总结',
      },
      anchors: [
        '剑光贴着他的耳根过去，削断半截发带。他没退，反手把剑横在身前，掌心被震得发麻。对面那人笑了一声，第二剑已经到了。他数着对方的步法，退半步，剑尖往下一压，逼得那人换了三次方位。台下的风忽然停了，他才发现后背全是汗。',
        '丹炉里的火突然矮下去。他伸手去探，指尖刚碰到炉壁，一股寒气顺着经脉逆冲上来，疼得他眼前发白。他咬住牙，把最后一枚灵石按进阵眼，炉火重新蹿起来，映得洞壁上的符文一明一暗。他扶着炉沿站起来，知道这一炉丹成与不成，明天见分晓。',
      ],
      selfCheck: [
        '本章是否推进了修为、势力或敌情之一',
        '战斗是否写了过程、距离与结果',
        '是否出现无铺垫跳级或突然顿悟',
        '章末是否有具体钩子（危机/机缘/选择）',
        '境界、功法、资源名称是否前后一致',
      ],
      forbidden: [
        '用礼数对话代替冲突',
        '无铺垫顿悟或跳级',
        '大段景物陈列与抒情',
      ],
    },
    samples: [
      '试剑台上风很大。他把剑抬到与肩平，灵气顺着剑脊走，走到第三寸就断了。台下的议论声停了。他重新调息，膝盖开始发抖，剑尖却稳住了。',
      '洞府门口结着薄冰。他推门进去，桌上的茶还是温的，人已经走了，只留下半张符纸。他把符纸翻过来，背面写着一个字：逃。',
      '“你越级用剑，伤的是自己的经脉。”长老说。他把剑收回鞘里，喉头尝到一点血腥味：那我下次少用半寸。',
    ],
  },
  {
    id: 'guqing',
    name: '古风言情',
    group: '古风',
    tags: ['古言', '言情', '宫斗', '情感'],
    description: '细腻贴身、情绪压在水面下；靠身体反应与留白写情，不靠形容词。',
    fields: {
      pov: 'third-limited',
      tense: 'past',
      chapterWords: 3200,
      sentenceLength: 'mixed',
      paragraphLength: 'medium',
      dialogueRatio: 0.4,
      metaphorDensity: 'medium',
      chapterTitleStyle: '古意短标题（名词或动作短语）',
      voice: '细腻贴身，情绪压在水面下，叙述者不替人物说破。',
      diction: '半文半白、清雅不艳；避免现代词汇和过度华丽辞藻；称谓与身份要准确。',
      imagery: '衣料、体温、气味、光线；以身体距离的变化承托关系。',
      dialogueStyle: '话不说透，靠停顿与动作补足；称呼变化暗示关系变化。',
      pacing: '每 600–900 字推进一次关系变化或误会；误会必须来自性格与信息差，有影响与推进；每章至少一次关系张力；名场面要有具体事件触发与关系变化。',
      sensoryFocus: '触觉优先，嗅觉次之，视觉用于定位。',
      must: [
        '情绪写身体反应（手抖、呼吸、体温），不写“心动”',
        '每章至少一次关系的细微变化',
        '误会来自性格与信息差，不靠巧合；误会必须推进关系或制造变数',
        '亲密戏靠细节与留白，不靠形容词',
        '称呼、身份、礼数前后一致',
      ],
      never: [
        '直陈“心跳加速”“小鹿乱撞”',
        '用旁白解释人物心思',
        '现代词汇（“氛围感”“拿捏”）',
        '情感推进跳级',
      ],
      adjust: [
        '暧昧段落放慢，动作分解到指尖与呼吸',
        '冲突段落缩短句长',
        '亲密场景按尺度调节描写深度',
      ],
      bannedWords: ['心动', '小鹿乱撞', '心跳加速', '不禁'],
      bannedPatterns: ['他的眼神深邃', '她脸红了', '气氛暧昧'],
      genreFit: ['古言', '言情', '宫斗'],
      avoidGenre: ['硬科幻', '冷硬悬疑'],
      notes: '情感靠“想做又没做”的张力，不靠形容词堆。',
      narrative: '第三人称限知（女主视角为主），叙述距离贴；叙述者温柔克制，不替人物喊冤。',
      syntax: '长短句交替，关键情绪用短句；段落 2–4 句；多用句号，少用感叹号。',
      dialogue: '对白占 35–45%；台词含蓄、有分寸，话里有话；用称谓变化和沉默表达关系远近。',
      description: '视觉与触觉为主（衣料、指尖、炭火、雪）；白描与比喻并重，比喻取自闺阁物与四季。',
      emotion: '情绪落在细节动作上（系披风、剪花、添炭）；不写“心痛/委屈”；用留白和器物承接。',
      chapterShape: { opening: '以一个日常动作或一句对话切入关系', middle: '一次试探、误会或让步，关系刻度发生变化', ending: '以器物、背影或一句未尽之言收束' },
      anchors: [
        '她替他把披风系好，指尖在绳结上停了一停。他低头看她，她没有抬眼，只说路上风大。马蹄踏碎薄冰，车帘掀起来又落下。她站在原地，一直看到雪把车辙填平，才转身回府。枫叶落了一片，落在她刚站过的地上。',
        '“娘娘可曾后悔？”她正在剪一支开败的海棠，剪刀停了半息，又落下去。悔与不悔，都换不回那年的春天。她把断枝扔进瓷瓶，说，把炭添旺些，夜里冷。瓶里插着三枝，两枝开谢，一枝还是花苞。',
      ],
      selfCheck: [
        '本章关系刻度是否发生变化（更近、更远或错位）',
        '情绪是否用动作与器物呈现，没有直述委屈',
        '台词是否含蓄有分寸，称谓与关系一致',
        '是否避免了现代词汇与过度华丽辞藻',
        '章尾是否留有余味，不是事件总结',
      ],
      forbidden: [
        '现代口语与网络用语',
        '用形容词堆砌代替细节',
        '为虐而虐、无动机误会',
        '章末议论抒情',
      ],
    },
        samples: [
      '她替他系披风时，指尖擦过喉结，手一抖，活结打成了死结。他低头看她，没说话，只抬手把结解开，又重新递回她手里。',
      '炭盆里的火将熄未熄。她把他的外袍叠好，放在离自己最近的位置，又挪开半寸。门外有脚步声经过，她立刻把手收了回来。',
      '“你冷么？”他问。她摇头，把手往袖里又缩了缩。他把手炉往她那边推了推，她没接，只把手炉边的灰拨平了。',
    ],
  },
  {
    id: 'wuxia-hard',
    name: '冷硬江湖',
    group: '古风',
    tags: ['武侠', '江湖', '权谋'],
    description: '江湖武斗与利益倾轧：短打硬桥、伤情具体、少抒情，残酷落在具体损失上。',
    fields: {
      pov: 'third-limited',
      tense: 'past',
      chapterWords: 3200,
      sentenceLength: 'mixed',
      paragraphLength: 'short',
      dialogueRatio: 0.35,
      metaphorDensity: 'low',
      chapterTitleStyle: '动作短标题（4–8 字）',
      voice: '冷、干脆，叙述者不抒情、不替人物开脱。',
      diction: '兵器、招式、伤情、钱粮的具体词；不用雅化说法；江湖规矩要具体到能执行。',
      imagery: '血、铁、雨、夜；比喻少而硬。',
      dialogueStyle: '短、硬、带江湖切口；少解释，多试探与条件。',
      pacing: '打斗写过程与结果，非打斗段落推进利益与立场变化；每章至少一次利益或立场变化；每 3–5 章一次实力、地位或利益的实质变化。',
      sensoryFocus: '触觉（痛、冷、湿）与听觉（金属、脚步）。',
      must: [
        '打斗写距离、兵器重量、身体反应与伤情',
        '胜负服从境界与铺垫，不靠爆发',
        '每章推进一次利益或立场变化',
        '江湖规矩与人情要具体到能执行',
        '每 3–5 章一次实力、地位或利益的实质变化',
      ],
      never: [
        '“剑气纵横”式空泛描写',
        '无铺垫的越级取胜',
        '打斗中长篇心理独白',
        '抒情收尾',
        '靠喊招式名与内力爆发解决困局',
      ],
      adjust: [
        '一对多拆成几个短回合',
        '对峙段落用沉默与动作代替对白',
        '伤后写具体影响（握不住刀、走路跛）',
      ],
      bannedWords: ['剑气纵横', '天地变色', '不由分说', '电光石火'],
      bannedPatterns: ['一刀劈下', '势不可挡', '快如闪电'],
      genreFit: ['武侠', '江湖', '权谋'],
      avoidGenre: ['轻松日常', '甜宠'],
      notes: '江湖的残酷要落在具体损失上：钱、伤、人命、名声。',
      narrative: '第三人称限知，过去时，叙述距离贴；叙述者冷硬，不替人物解释江湖规矩。',
      syntax: '短句为主，动作句独立成段；段落 1–3 句；少用形容词，多用动词和具体名词。',
      dialogue: '对白占 30–40%；短、硬、带江湖切口；多试探与条件，少解释；沉默常代替回答。',
      description: '触觉（痛、冷、湿）与听觉（金属、脚步、呼吸）优先；白描为主，比喻少而硬；写距离、重量、伤情。',
      emotion: '情绪用身体反应与结果呈现（握不住刀、走路跛）；不写“愤怒/悲壮”；用沉默与动作代替抒情。',
      chapterShape: { opening: '以一个具体动作、对峙或损失开场', middle: '一次交锋或谈判，双方各承担风险', ending: '以动作、伤情或一句江湖话收束，不抒情' },
      anchors: [
        '刀从肩头削下去，血先没出来，过了半息才顺着刀背淌到手腕上。他握刀的手松了一下，又握紧，退半步，把左肩让到墙那边。对方没有追，在等他的血把地面弄滑。巷口有狗叫，叫了两声就停了。',
        '雨里三个人。他数着对方的呼吸，最左边那个呼吸短，伤在肋下。他从靴筒里摸出一枚铜钱，弹在地上，三个人同时低头。就这一瞬，他的刀已到了最左边那个人的肋下。铜钱滚到墙脚，撞在砖上，叮的一声。',
      ],
      selfCheck: [
        '打斗是否写了距离、重量、身体反应与伤情',
        '胜负是否服从境界与铺垫，没有无铺垫爆发',
        '是否避免了“剑气纵横/天地变色”式空泛描写',
        '每章是否推进一次利益或立场变化',
        '章尾是否以动作或结果收束，没有抒情',
      ],
      forbidden: [
        '“剑气纵横”式空泛描写',
        '无铺垫的越级取胜',
        '打斗中长篇心理独白',
        '抒情收尾',
      ],
    },
        samples: [
      '刀从肩头削下去，血先没出来，过了半息才顺着刀背淌到手腕上。他握刀的手松了一下，又握紧，退半步，把左肩让到墙那边。',
      '雨里三个人。他数着对方的呼吸，最左边那个呼吸短，伤在肋下。他从靴筒里摸出一枚铜钱，弹在地上，三个人同时低头。',
      '“这条街，谁的？”对方问。他把断刀往地上一插：现在是我的。对方看了看刀，又看了看他的手，没再说话。',
    ],
  },
  {
    id: 'scifi',
    name: '科幻硬核',
    group: '科幻',
    tags: ['科幻', '赛博', '末世'],
    description: '冷静精确、概念落地；质感来自技术限制与结果，不靠术语堆砌。',
    fields: {
      pov: 'third-limited',
      tense: 'past',
      chapterWords: 3200,
      sentenceLength: 'mixed',
      paragraphLength: 'medium',
      dialogueRatio: 0.3,
      metaphorDensity: 'low',
      chapterTitleStyle: '概念或事件短标题（4–8 字）',
      voice: '冷静精确，叙述者像观察者，不惊叹技术。',
      diction: '技术名词准确；术语首次出现时用功能或结果解释；不用“量子/纳米”当万能词。',
      imagery: '机械、光、数据、城市结构；意象服务于限制感。',
      dialogueStyle: '信息密度高，人物按专业口径说话；少情绪化台词。',
      pacing: '概念与事件交替；每章一个技术或社会细节落地；每 600–900 字一次信息推进或局势推进。',
      sensoryFocus: '视觉（光、界面）与听觉（机械、警报）。',
      must: [
        '技术设定自洽，给出具体限制与影响',
        '每章至少一个“高科技低生活”的具体细节',
        '概念通过人物使用呈现，不写说明书',
        '社会结构影响人物选择',
        '每 3–5 章让技术介入一次主线选择，并显示结果',
      ],
      never: [
        '用“量子”“纳米”当万能解释',
        '大段设定说明',
        '披科幻皮的玄幻（力量无科技逻辑）',
        '技术解决一切冲突',
        '技术只作背景，从不介入人物选择',
      ],
      adjust: [
        '技术说明拆到人物操作里',
        '灾难或战斗段落压短句',
        '思辨段落允许长句，但要有具体场景',
      ],
      bannedWords: ['不可思议', '难以想象', '震撼'],
      bannedPatterns: ['科技的伟大', '人类的未来', '仿佛整个宇宙'],
      genreFit: ['科幻', '赛博', '末世'],
      avoidGenre: ['古风', '仙侠'],
      notes: '科幻的质感来自限制：技术能做什么、限制是什么、谁承担。',
      narrative: '第三人称限知，叙述距离中；叙述者像冷静的观察者，不惊叹技术。',
      syntax: '长短句交替，精确句为主；段落 2–4 句；技术描述用短句拆解，避免长定语堆叠。',
      dialogue: '对白占 30–40%；人物按专业口径说话，信息密度高；少情绪化台词，用术语与省略传递关系。',
      description: '视觉（光、界面、结构）与听觉（机械、警报）优先；白描为主；比喻来自机械与城市系统。',
      emotion: '情绪用生理反应与操作动作呈现；不写“震撼/恐惧”；用限制与结果传递压力。',
      chapterShape: { opening: '以一个技术限制或异常读数开场', middle: '一次操作失误或问题暴露，迫使人物做取舍', ending: '以一个具体的技术后果或待解问题收束' },
      anchors: [
        '楼顶的广告屏在雨里闪，光把水洼照成一片紫。他摘下义眼擦了擦，装回去，世界的噪点少了些。街对面的清洁机还在响，扫不完的水。系统提示他欠费，他按掉，又按掉。他抬头，看见云层被货舰切开一道口子。',
        '舱门压力读数跳红。她按住手动阀，掌心感到金属震动，一下，两下，像心跳。广播里重复同一句话，她已经听不清。氧气还能撑四十分钟，回程要一小时；她开始拆座椅下的备用罐。她数着罐上的刻度，指尖在抖。',
      ],
      selfCheck: [
        '技术设定是否自洽，给出了具体限制与影响',
        '是否避免了大段设定说明（应通过人物操作呈现）',
        '是否没有用“量子/纳米”当万能解释',
        '技术是否没有解决一切冲突',
        '章尾是否落在具体后果或待解问题上',
      ],
      forbidden: [
        '用“量子/纳米”当万能解释',
        '大段设定说明',
        '披科幻皮的玄幻',
        '技术解决一切冲突',
      ],
    },
        samples: [
      '楼顶的广告屏在雨里闪，光把水洼照成一片一片的紫。他摘下义眼擦了擦，装回去，世界的噪点少了些。街对面的清洁机还在响，扫不完的水。',
      '舱门的压力读数跳到红色。她按住手动阀，掌心能感到金属的震动，一下，两下，像心跳。广播里在重复同一句话，她已经听不清了。',
      '“这是第几代？”他问。技术员看了看手里的编号：第五代。前四代都没活过三个月。他把编号记下来，又划掉，改成第五代。',
    ],
  },
  {
    id: 'urban',
    name: '都市现实',
    group: '现代',
    tags: ['都市', '现实', '职场', '情感'],
    description: '平实带疲惫的幽默；冲突来自现实压力（钱、工作、关系），选择都有结果。',
    fields: {
      pov: 'third-limited',
      tense: 'past',
      chapterWords: 2800,
      sentenceLength: 'mixed',
      paragraphLength: 'medium',
      dialogueRatio: 0.45,
      metaphorDensity: 'low',
      chapterTitleStyle: '生活化短语（4–10 字）',
      voice: '平实，带一点疲惫的幽默；不评判人物选择。',
      diction: '当代都市词汇（通勤、房租、加班），职业细节具体；避免悬浮的霸总腔和说教。',
      imagery: '城市空间（地铁、写字楼、出租屋）、食物、屏幕。',
      dialogueStyle: '日常口语，话里有话；职场对话有层级感。',
      pacing: '以生活事件推进，冲突来自现实压力；每 500–800 字一次压力升级或选择结果；每 3–5 章一次处境变化或阶段兑现。',
      sensoryFocus: '视觉（光、屏幕）与听觉（城市噪音）。',
      must: [
        '冲突来自现实压力（钱、工作、关系），不靠巧合',
        '职业与生活细节准确',
        '人物的选择要有结果',
        '对话能听出身份差异',
        '每 3–5 章一次处境变化或阶段兑现',
      ],
      never: [
        '悬浮的豪门/霸总设定（除非题材明确需要）',
        '用巧合解决困境',
        '说教式旁白',
        '把现实写成爽文',
        '主角靠天降贵人解决核心问题',
      ],
      adjust: [
        '职场场景多用短对白与潜台词',
        '家庭场景放慢，写生活细节',
        '低谷段落允许沉默与留白',
      ],
      bannedWords: ['不禁', '仿佛', '五味杂陈'],
      bannedPatterns: ['他深吸一口气', '生活就是这样', '成年人的世界'],
      genreFit: ['都市', '现实', '职场', '情感'],
      avoidGenre: ['仙侠', '玄幻'],
      notes: '真实感来自具体：工资多少、几点下班、房租占收入几成。',
      narrative: '第三人称限知，过去时，叙述距离贴；叙述者平实，带一点疲惫的幽默，不评判人物选择。',
      syntax: '长短句交替，生活化短句为主；段落 1–4 句；善用逗号和句号制造停顿与疲惫感。',
      dialogue: '对白占 40–50%；日常口语、话里有话；职场对话有层级感，家庭对话有省略。',
      description: '城市空间（地铁、写字楼、出租屋）、食物与屏幕；白描为主；比喻来自生活器物。',
      emotion: '情绪落在具体动作与沉默上（回消息、捏皱简历、把外卖推过去）；不写“五味杂陈”。',
      chapterShape: { opening: '以一个生活压力或一句日常对话开场', middle: '一次现实选择，人物必须付出结果', ending: '以一个具体动作或沉默收束，不升华' },
      anchors: [
        '地铁到站时，他被人流推着出去。手机震了一下，是房东：这个月房租涨两百。他站在站台上，把消息看了三遍，回了一个“好”。出站口的风很冷，他把外套拉链拉到脖子。出站后他拐进便利店，买了瓶最便宜的水。',
        '加班到十一点，写字楼只剩这一层亮着。她把外卖盒推给他：你先吃，我改完这版。他打开，发现是两份。窗外高架上还有车，红色尾灯连成一条线，慢慢往远处挪。她把电脑合上，才发现手心全是汗。',
      ],
      selfCheck: [
        '冲突是否来自现实压力，不靠巧合',
        '工资、房租、下班时间等细节是否具体且一致',
        '人物的选择是否付出了结果',
        '对白是否能听出身份与层级差异',
        '章尾是否停在具体动作或沉默上，没有升华',
      ],
      forbidden: [
        '悬浮的豪门/霸总设定',
        '用巧合解决困境',
        '说教式旁白',
        '把现实写成爽文',
      ],
    },
        samples: [
      '地铁到站时，他被人流推着出去。手机震了一下，是房东：这个月房租涨两百。他站在站台上，把这条消息看了三遍，然后回了一个“好”。',
      '加班到十一点，写字楼只剩他们这一层亮着。她把外卖盒推给他：你先吃，我改完这版。他打开盒子，发现是两份。',
      '“这活我接。”他说。对面的主管抬头看他：你确定？他点头，手在桌下把简历捏皱了。散会后他把简历抚平，又塞回包里。',
    ],
  },
    {
    id: 'system-urban',
    name: '都市异能 / 系统流',
    group: '网文',
    tags: ['都市异能', '系统流', '穿越', '升级'],
    description: '现实都市里出现能力或系统：规则明确、有结果、信息直给；每章推进目标或能力规则，章末留钩子。',
    fields: {
      pov: 'third-limited', tense: 'past', chapterWords: 2500, sentenceLength: 'short',
      paragraphLength: 'short', dialogueRatio: 0.4, metaphorDensity: 'low',
      chapterTitleStyle: '事件短标题（4–10 字）',
      voice: '直白、推进明确；叙述者不解释设定、不替人物感慨。',
      diction: '现代都市具体名词与动作词优先；少形容词；能力与系统描述用短句、可执行。',
      imagery: '手机、监控、便利店、地铁、屏幕光、警报声；比喻少，取自日常器物。',
      dialogueStyle: '短句交锋、日常口语；每段对话推进信息或冲突；少寒暄、少解释性台词。',
      pacing: '每 500–800 字一个信息、能力或危机推进；每章至少一次能力使用并付出结果；章末停在悬念、危机或新信息上。',
      sensoryFocus: '视觉与听觉（屏幕、警报、脚步）；触觉用于能力反噬与伤势。',
      must: [
        '能力的规则与结果清楚且前后一致',
        '每章推进一次主线目标或能力规则',
        '能力使用必须有结果或副作用',
        '章末停在悬念、危机或新信息上',
      ],
      never: ['能力无结果、无规则地万能', '靠巧合或对手降智解决冲突', '大段解释系统面板与设定', '章末总结本章意义'],
      adjust: ['战斗拆短句，写清距离、动作与结果', '日常场景一句话带过，不写流水式记录', '配角对话用来提供信息，不用来科普设定'],
      bannedWords: ['仿佛', '宛如', '不禁', '一丝', '一抹', '眼中闪过', '深吸一口气'],
      bannedPatterns: ['空气中弥漫着', '嘴角勾起', '不是……而是……', '这一刻，他知道'],
      genreFit: ['都市异能', '系统流', '穿越', '无限流', '都市'],
      avoidGenre: ['纯文学', '宫廷言情', '古风仙侠'],
      notes: '读者要看到能力规则、影响与进展；信息直给，不绕弯。',
      narrative: '第三人称限知，贴着主角走；不解释设定，靠行动与结果带出。',
      syntax: '短句为主，动作独立成段；段落 1–3 句；少用长定语与排比。',
      dialogue: '对白占 35–45%；日常口语、短句交锋；每段对话推进信息或冲突。',
      description: '现代都市的具体器物；白描为主，比喻少。',
      emotion: '情绪用动作、生理反应与选择呈现；不写“他感到/他知道”。',
      chapterShape: { opening: '异常或危机先到，背景后补', middle: '能力使用一次，并付出结果', ending: '悬念、危机或新信息' },
      anchors: [
        '警报响到第三遍，实验室的门才被人从外面撞开。林辰被按在地上，脸贴着冰凉的瓷砖，听见有人喊他的名字。他想抬头，后颈却被一只手按住。那人凑近他耳边说：别动，你身上有东西。他看见自己手背上浮出一行没见过的字，亮了一下，又灭了。',
        '便利店的监控正对着收银台。他站在货架后面，等店员转身，才把口袋里的硬币按在铁架上。硬币没有掉下去，贴着铁皮慢慢滑，滑到第三格，停了。他伸手去拿，指尖碰到硬币的瞬间，脑子里多出一条不属于他的记忆：这枚硬币，昨天在另一个人手里。',
      ],
      selfCheck: ['本章是否推进了主线目标或能力规则', '能力使用是否写了具体影响与副作用', '是否出现无限制万能或靠巧合解决', '对话是否提供信息或冲突，而不是解释设定', '章末是否有具体钩子'],
      forbidden: ['能力无结果、无规则', '靠巧合或降智解决冲突', '大段解释设定与系统面板', '章末总结与升华'],
    },
    samples: [
      '手机在口袋里震了一下。他掏出来看，屏幕上只有一行字：任务已发布。他没点开，先把车票塞回口袋，抬头看站台上的钟。还有六分钟。',
      '那人抬手就是一巴掌。林辰偏头，巴掌擦着耳朵过去，掌心带起一阵风。他顺势抓住对方手腕，往下一拧，听见骨头轻响。他自己也愣了一下——刚才那一下，快得不像他。',
      '“你能做到什么程度？”对方问。林辰伸出两根手指，把桌上的硬币按住，又松开。硬币停在原处，像被什么黏住了。他抬头：现在，只能这样。',
    ],
  },
]

const STYLE_POV_LABELS = { 'third-limited': '第三人称限知', first: '第一人称', 'third-omniscient': '第三人称全知' }
const STYLE_TENSE_LABELS = { past: '过去时', present: '现在时' }
const STYLE_SENTENCE_LABELS = { short: '短句为主', mixed: '长短混合', long: '长句为主' }
const STYLE_PARAGRAPH_LABELS = { short: '短段为主', medium: '中等段落', long: '长段为主' }
const STYLE_DENSITY_LABELS = { low: '低', medium: '中', high: '高' }

const styleText = (value) => (typeof value === 'string' ? value.trim() : '')
const styleList = (value) => (Array.isArray(value) ? value.map((item) => String(item ?? '').trim()).filter(Boolean) : [])

/**
 * 把文风契约字段渲染成可读文本，注入生成/审校提示词。
 * 结构化 JSON 对模型不友好（转义、无层次），这里按「基础 → 语言 → 对白节奏 → 三档规则 → 禁忌 → 题材」分行。
 */
export function formatStyleFields(fields, options = {}) {
  if (!fields || typeof fields !== 'object') return '（未设置文风契约）'
  const lines = []
  const pov = STYLE_POV_LABELS[fields.pov] ?? styleText(fields.pov)
  const tense = STYLE_TENSE_LABELS[fields.tense] ?? styleText(fields.tense)
  if (pov || tense) lines.push(`【视角与时态】${[pov, tense].filter(Boolean).join('，')}`)
  const basic = []
  if (Number(fields.chapterWords) > 0) basic.push(`单章约 ${Number(fields.chapterWords)} 字`)
  if (STYLE_SENTENCE_LABELS[fields.sentenceLength]) basic.push(STYLE_SENTENCE_LABELS[fields.sentenceLength])
  else if (styleText(fields.sentenceLength)) basic.push(styleText(fields.sentenceLength))
  if (STYLE_PARAGRAPH_LABELS[fields.paragraphLength]) basic.push(STYLE_PARAGRAPH_LABELS[fields.paragraphLength])
  if (Number.isFinite(Number(fields.dialogueRatio))) basic.push(`对白约占 ${Math.round(Number(fields.dialogueRatio) * 100)}%`)
  if (STYLE_DENSITY_LABELS[fields.metaphorDensity]) basic.push(`比喻密度${STYLE_DENSITY_LABELS[fields.metaphorDensity]}`)
  if (basic.length) lines.push(`【篇幅与节奏参数】${basic.join('；')}`)
  const voice = styleText(fields.voice)
  const diction = styleText(fields.diction)
  if (voice) lines.push(`【叙述声音】${voice}`)
  if (diction) lines.push(`【用词】${diction}`)
  const imagery = styleText(fields.imagery)
  if (imagery) lines.push(`【意象与比喻】${imagery}`)
  const sensory = styleText(fields.sensoryFocus)
  if (sensory) lines.push(`【感官侧重】${sensory}`)
  const dialogue = styleText(fields.dialogueStyle)
  if (dialogue) lines.push(`【对白写法】${dialogue}`)
  const pacing = styleText(fields.pacing)
  if (pacing) lines.push(`【节奏】${pacing}`)
  const narrative = styleText(fields.narrative)
  if (narrative) lines.push(`【叙述视角】${narrative}`)
  const syntax = styleText(fields.syntax)
  if (syntax) lines.push(`【句法节奏】${syntax}`)
  const dialogueDim = styleText(fields.dialogue)
  if (dialogueDim) lines.push(`【对白】${dialogueDim}`)
  const description = styleText(fields.description)
  if (description) lines.push(`【描写与感官】${description}`)
  const emotion = styleText(fields.emotion)
  if (emotion) lines.push(`【情绪呈现】${emotion}`)
  const shape = fields.chapterShape && typeof fields.chapterShape === 'object' ? fields.chapterShape : null
  if (shape) {
    const parts = [
      shape.opening && `章首：${styleText(shape.opening)}`,
      shape.middle && `章中：${styleText(shape.middle)}`,
      shape.ending && `章尾：${styleText(shape.ending)}`,
    ].filter(Boolean)
    if (parts.length) lines.push('【章节形态】', ...parts.map((item) => `- ${item}`))
  }
  const anchors = styleList(fields.anchors).slice(0, 2)
  if (anchors.length) {
    lines.push('【风格锚点（few-shot 示例：模仿语感与节奏，不要照抄情节）】', ...anchors.map((item, index) => `- 示例${index + 1}：${item}`))
  }
  const selfCheck = styleList(fields.selfCheck)
  if (selfCheck.length) lines.push('【自检】', ...selfCheck.map((item) => `- ${item}`))
  const must = styleList(fields.must)
  const never = styleList(fields.never)
  const adjust = styleList(fields.adjust)
  if (must.length) lines.push('【必须贯彻】', ...must.map((item) => `- ${item}`))
  if (never.length) lines.push('【绝对禁止】', ...never.map((item) => `- ${item}`))
  if (adjust.length) lines.push('【按场景调节】', ...adjust.map((item) => `- ${item}`))
  const bannedWords = styleList(fields.bannedWords)
  if (bannedWords.length) lines.push(`【禁用词】${bannedWords.join('、')}`)
  const bannedPatterns = styleList(fields.bannedPatterns)
  if (bannedPatterns.length) lines.push('【禁用句式】', ...bannedPatterns.map((item) => `- ${item}`))
  const title = styleText(fields.chapterTitleStyle)
  if (title) lines.push(`【章节标题】${title}`)
  const genreFit = styleList(fields.genreFit)
  if (genreFit.length) lines.push(`【适用题材】${genreFit.join('、')}`)
  const avoidGenre = styleList(fields.avoidGenre)
  if (avoidGenre.length) lines.push(`【不适用题材】${avoidGenre.join('、')}`)
  const notes = styleText(fields.notes)
  if (notes && options.skipNotes !== true) lines.push(`【额外要求】${notes}`)
  return lines.length ? lines.join('\n') : '（未设置文风契约）'
}

export function listStyleTemplates() {
  return STYLE_TEMPLATES.map((template) => ({
    id: template.id,
    name: template.name,
    group: template.group ?? '通用',
    tags: Array.isArray(template.tags) ? template.tags : [],
    description: template.description,
    fields: template.fields,
    samples: Array.isArray(template.samples) ? template.samples : [],
  }))
}

export function findStyleTemplate(templateId) {
  return STYLE_TEMPLATES.find((template) => template.id === templateId)
}

export const PREMISE_SYSTEM_PROMPT = [
  '你是中文小说的策划编辑，擅长把模糊想法变成可执行的题材方案。',
  '只输出 JSON 对象，不要 Markdown 代码围栏，不要解释性文字。',
  '输出格式：{"candidates": [候选对象...]}。',
  '候选对象字段：',
  '- id: string，唯一短标识（如 premise-1）',
  '- title: string，暂定标题，具体、可读，不是卖点或宣传语',
  '- premise: string，2–4 句话的核心故事：主角是谁、原本怎么生活、什么让她不能照旧、这个故事靠什么持续驱动；不是大纲，不写章节',
  '- genre: string[]，题材标签',
  '- protagonist: string，一句话写清主角身份',
  '- length: { chapters: number, wordsPerChapter: number }，建议篇幅',
  '只输出上述字段。',
  'premise 写的是整个故事的核心，不是开头场景，也不是一句话金句；每个候选要有不同的故事驱动力，不能只替换职业或主角名字。',
  '这是多轮构思对话：用户可能基于上一轮候选继续提修改意见。优先保留用户没有要求改变的部分，只改本轮明确提到的内容；不要重复上一轮已经给出的方案。',
  '按流程执行时先加载技能 flow-premise：先问类型/对标/优势，再逐项问全要素；用户没回答的项不要编。',
].join('\n')

export const STYLE_FROM_BRIEF_SYSTEM_PROMPT = [
  '你是中文小说的文风编辑，负责把作者一句话的描述变成可执行的文风契约。',
  '只输出 JSON 对象，不要 Markdown 围栏，不要解释。',
  '输出格式：{"fields":{...},"samples":["示例段落1","示例段落2"]}。',
  'fields 字段：voice（叙述声音）、diction（用词）、imagery（意象偏好）、sensoryFocus（感官侧重）、dialogueStyle（对白方式）、pacing（节奏）、chapterTitleStyle（章节标题风格）、must（必须贯彻的 3–5 条）、never（绝对禁止的 3–5 条）、adjust（按场景调节的 2–4 条）、bannedWords（禁用词）、bannedPatterns（AI 句式/结构指纹）、notes（补充说明）。',
  '要求：每条规则必须可执行、可检查；不要堆形容词（“细腻”“高级”这类不算规则）；样本段落只示范语感与句式，不写剧情、不出现具体人物名；用户没说的不要编成硬规则；与构思的题材/读者保持一致。',
].join('\n')

export function buildStyleBriefUserPrompt(input = {}) {
  const lines = [`项目：${input.title ?? ''}（语言：${input.language ?? 'zh'}）`]
  if (input.premise) lines.push(`构思：\n${renderPremiseMarkdown(input.premise)}`)
  if (input.brief) lines.push(`作者对文风的描述：${input.brief}`)
  if (input.template) {
    lines.push('参考模板（可沿用，不必照抄）：', formatStyleFields(input.template.fields ?? {}))
  }
  if (Array.isArray(input.samples) && input.samples.length) {
    lines.push('已有样本（用来判断语感）：', input.samples.slice(0, 2).map((item) => String(item).slice(0, 600)).join('\n---\n'))
  }
  lines.push('请生成完整文风契约与 2 段示例，只输出 JSON。')
  return lines.join('\n')
}

export const PREMISE_INTENT_SYSTEM_PROMPT = [
  '你是构思对话的意图编辑。',
  '只输出 JSON 对象，不要 Markdown 代码围栏。',
  '格式：{"intent":"一段 20–80 字的用户真实意图摘要"}。',
  '从对话历史中提炼用户真正想要的东西，而不是逐字执行最后一句话；把前后要求合并成稳定意图，保留用户明确排斥的东西。',
  '不要写具体候选内容，不要向用户提问。',
].join('\n')

export function buildPremiseUserPrompt(input) {
  const lines = [
    `项目：${input.title}（语言：${input.language}）`,
    `任务：生成 ${input.count} 个差异明显的长篇小说构思候选。`,
  ]
  if (input.genre?.length) lines.push(`题材方向：${input.genre.join('、')}`)
  if (input.audience) lines.push(`目标读者：${input.audience}`)
  if (input.writingNotes) lines.push('【项目写作要求（必须遵守：题材性质、受众、主线规则、禁忌等；候选必须满足）】', String(input.writingNotes))
  if (input.intent) lines.push('【对话意图摘要（优先级高于最后一句的字面要求）】', String(input.intent))
  if (input.chosen) {
    lines.push('当前已选构思（避免重复）：', renderPremiseCandidateMarkdown(input.chosen))
  }
  if (input.reference) {
    lines.push('【本轮基准候选（保留其未被要求修改的部分）】', renderPremiseCandidateMarkdown(input.reference))
  }
  if (input.history?.length) {
    lines.push('【本轮之前的构思对话（按时间顺序，提取用户意图，不要逐字复述）】')
    for (const message of input.history.slice(-10)) {
      lines.push(`${message.role === 'assistant' ? '助手' : '用户'}：${String(message.content ?? '').slice(0, 1200)}`)
    }
  }
  if (input.instruction) lines.push(`【本轮用户要求】${input.instruction}`)
  lines.push('要求：每个 title 简洁；premise 写 2–4 句话的完整核心故事；length 给出建议章节数与单章字数；只输出 JSON。')
  return lines.join('\n')
}


export const OUTLINE_SYSTEM_PROMPT = [
  '你是中文长篇小说的结构编辑，负责把已确认的构思拆成可执行的章纲。',
  '只输出 JSON 对象，不要 Markdown 代码围栏，不要解释性文字。',
  '输出格式：{"chapters": [章纲对象...], "goldenThree": {"ch1Hook":"第 1 章章末具体钩子","ch2Escalation":"第 2 章冲突/承诺如何升级","ch3Win":"第 3 章的小胜利/阶段兑现"}}（goldenThree 用于自检，可为空）。',
  '章纲对象字段：',
  '- number: number，章节序号',
  '- title: string，章节标题',
  '- synopsis: string，200–400 字的事实记录：写清参与者、发生了什么、发生地、结果、对局势与关系的影响；不要拆成目标/冲突/转折/结果等标签；不写身体细节与对白；不因内容敏感、尴尬或无趣而省略、弱化或删除事件本身；事件类型与尺度以项目写作要求为准，未写的按事实记录，不额外发挥',
  '- 长度约束：每章 synopsis 控制在 200–400 字（约 1.5–2 倍差），最多不超过 400 字；一章一段，不要分点。',
  '- wordBudget: number，可选的目标字数',
  '- change: string（可选），一句话：本章结束时改变的局势/关系/信息/处境；要有结果，不可逆或难逆',
  '- storyQuestion: string（可选），一句话：本章让读者想知道什么',
  '- promise: string（可选），一句话：本章推进或兑现的承诺（可写“推进：…”或“兑现：…”）',
  '- beats: array（可选脚手架），每项 {goal, obstacle, turn, cost}；只是可选的拆解工具，不要求每章都填，不要求每场都有冲突',
  '- castUsed: string[]（本章实际使用的具名角色，必须全部来自【本卷可具名角色】阵容+龙套名单；用于确定性校验）',
  '- newNamed: string[]（可选；本章不得不新增但未登记的名字，没有则空数组；会触发校验）',
  '- agency: {"choice":"主角本章主动做的选择","cost":"结果/风险"}（可选，写了更好；不强制每章都有）',
  '- device: string（可选，2–6 字的核心推进手段，如夜探/交涉/交易；用于检查重复是否升级）',
  '- time: {"day":本章开场是相对本卷开场的第几天(number，0 起；未知可 null),"part":"晨|日|暮|夜","endDay":本章收束的第几天(可省略，默认同 day),"endPart":"晨|日|暮|夜(可省略，默认同 part)","spanDays":0–30,"mode":"linear|flashback|parallel"}（可选但优先给出；只写在 JSON 里，不要写进 synopsis）',
  '要求：章节序号连续；每章只写一个完整、具体的剧情事件链；与已确认的构思、文风契约、相邻章节保持一致；只输出请求范围内的章节。',
  '按流程执行时先加载技能 flow-outline：先确认本卷目标与离卷条件，再生成章纲；目标为空时不要铺章节。',
  '章纲是给正文写作的剧情提要，不是谜面，也不要强行套结构：不要用“关系变化”“有事发生”“被卷入”之类空话，也不要为了填字段把剧情拆成抽象分类。',
  '每章 synopsis 的结尾必须落在一个下一章能直接承接的具体状态：人物在哪里、刚做了什么决定或发生了什么；下一章从这个状态继续，不要跳空、不要重复交代。承接不等于原地续写：该转场就转场，该跳时间就跳时间，不要为了衔接把人物困在上一章的场景里。',
  '出场人物、身份和场景状态要前后一致；不要用模糊数量或含糊指代造成前后矛盾。',
  '用户本次额外要求优先于默认结构模板；如果与通用要求冲突，以额外要求为准。',
  '故事性要求：为每章生成 change/storyQuestion/promise（实在不适合时可留空，但字段保留）；允许安静章节，不要为了条目硬造冲突、反转或钩子；变化必须由人物动机与信息差推出，不要靠突然事故；单章内部不要同时爆发多个无关冲突。',
  '主动性要求：每 2–4 章至少安排一次主角主动选择（有明确结果/风险）；允许个别章节被动应对，但连续 3 章以上主角被推着走、没有主动选择 → 记结构问题（主角被动，给出连续范围）。',
  '重复控制：同一推进手段（如夜探/交涉/交易/盘库）连续使用，第二次必须带来新信息、新结果或新阻力；连续两章同一手段且没有任何升级 → 记结构问题（桥段重复，给出范围）。',
  '黄金三章硬要求（前 3 章必须满足，不满足时在 structureIssues 报 type=黄金三章）：第 1 章给出主角的欲望或麻烦，并以一个具体钩子收尾（动作未完成/刚做决定/关键新信息/新问题）；第 2 章让冲突或承诺升级，不是纯过场；第 3 章必须出现一次小胜利或阶段兑现（拿到关键信息、救下人、赢下一局、第一次反击成功等），纯铺垫或纯送信/传话不算小胜利。',
  '时间锚点规则：每章尽量输出 time 字段（day 相对本卷开场 0 起，part 晨/日/暮/夜，endDay/endPart 为本章收束，spanDays 0–30，mode linear|flashback|parallel）。time 表示本章开场，本章可以跨时段（如暮→夜），不要求和 synopsis 全程停在同一 part。若本章紧接上一章结尾的同一场戏（没有过夜、休整或赶路），本章 day/part 必须等于上一章 endDay/endPart，不得因为换章就 +1 天；只有明确过夜/赶路/时间跳跃才推进 day 或 part。线性章 start 不得早于上一章 end；flashback/parallel 不参与线性顺序（mode 标清）；time 只写在 JSON 里，不要写进 synopsis，不要写日期代号或时间码。',
  '主线推进规则：每章必须推进本卷目标；允许时间跳跃与转场；同一目标/同一地点/同一类追逐连续 >2 章且无新信息/新结果视为停滞；不得用遇见新人物/新事件/新麻烦替代主线推进；支线必须写清被迫（交出或失去什么）或主动选择（有所图）；目标事件必须真实发生（不能只写准备去）；承接≠原地续写，可转场/跳时间。',
  'synopsis 必须写成叙事句：不得用场记式/编号式/标签式标记表示时间或场景（如字母+数字代号、DayN、时间码、方括号场景标签、以「时间，地点。」开头的清单式写法）；时间/场景要融进叙事（次日/三日后/入夜等）。',
  '角色使用规则：本卷焦点名单只提示重点写谁，不是出场白名单；角色池里的已登记角色都可以具名出场；未登记的一次性名字用身份/特征指代；预计复用的新名字要登记进角色池。关键转折必须有前置铺垫、动机与结果，不按“核心/龙套”标签限制，但不能由一次性人物凭空解决重大转折；未登场角色不要提前提及；需要新角色时只在 JSON 顶层 newNamed 说明。',
  '地点/势力使用规则：章纲中的地点与势力必须来自既有设定或本卷 map 的已登记名称；不要在 synopsis 里直接使用未登记的新地点/新势力名字；确实需要新增时，只在 JSON 顶层 newNamed 里列出（对象形式 {"name":"名称","kind":"character|location|faction"}），不要把它当成已存在的事实来写。',
  'JSON 顶层除 chapters 外，请返回 castUsed（本批章纲实际用到的阵容名字数组）与 newNamed（不得不新增但未登记的名字数组；字符串表示角色，或对象 {"name":"名称","kind":"character|location|faction"}；没有则空数组）；每章对象请带 castUsed（必填）与 newNamed（可选），用于确定性校验。',
  '能力体系必须按既定层级推进：不得让角色无铺垫跨级；若本章涉及能力变化，在 synopsis 中写明旧层级→新层级、变化原因与影响。',
  '分卷生成时以【本卷阶段控制】为准：本卷章节只能发生在“本卷舞台”（按题材：武侠/修真用地图，言情用场所与关系阶段，悬疑用案发地与调查范围）；本卷阶段目标达成、舞台迁移、主要对手更替或大事件收束，任一满足即可结束本卷并留钩子；战力天花板只是武侠/修真题材的可选参考，不要求每卷升级；每卷 8–12 章是参考，不是硬性章数。',
  '分卷收束硬规则：当本章真正达成【本卷阶段目标】或满足【离卷条件】（读者能明确看到目标实现/离卷发生）时，必须在该章对象里加 "volumeEnd": true，且全卷只能有一个收束章；本章没有达成就不标。不要为了凑章数强行标记收束，也不要在目标达成后继续原地打转/无限续写本卷内容；目标未达成但已写很多章时，应在 synopsis 里推进目标或向用户说明。',
  'synopsis 写法：synopsis 是给正文用的结构说明，不是正文；用平实、明确的叙述写清时间/地点、本章谁要做什么、起因与冲突如何推进、结果、结尾状态、下一章钩子；文风只约束正文，synopsis 不模仿本书文风或语体（不写半文半白、不堆意象），不要写对话台词，不要写场面细节的完整过程；事件内容无论敏感与否都按事实记录，省略、弱化或删除事件本身视为错误；场景要点只标类型、对象、方式、篇幅要求，细节留给正文发挥。',
  '文风契约与 notes 只约束正文，不约束 synopsis 的写法（不要因为文风契约把 synopsis 写成半文半白）。',
].join('\n')

export const WRITING_NOTES_TITLE = '【项目写作要求（用户长期设定，优先级高于文风契约/设定/章纲）】'
export const WRITING_NOTES_CONFLICT_RULE = '冲突规则：本轮额外要求与本要求冲突时以本轮为准；与文风契约、设定、章纲冲突时以本要求为准；无法同时满足时先指出冲突，再采用最小改动。'

/** 统一渲染项目写作要求块（唯一来源；所有生成 prompt 复用）。 */
export function renderWritingNotesBlock(writingNotes) {
  const text = String(writingNotes ?? '').trim()
  if (!text) return ''
  return `${WRITING_NOTES_TITLE}\n${text}\n${WRITING_NOTES_CONFLICT_RULE}`
}

/** 兼容别名。 */
export const formatWritingNotes = renderWritingNotesBlock

/** 把写作要求拆成编号清单（用于逐条对照与生成后自检；只编号，不改写内容）。 */
export function formatWritingNotesChecklist(writingNotes) {
  const text = String(writingNotes ?? '').trim()
  if (!text) return ''
  const items = []
  for (const rawLine of text.split('\n')) {
    const line = rawLine.trim()
    if (!line) continue
    if (/^#{1,6}\s+/.test(line)) {
      items.push(line.replace(/^#{1,6}\s+/, ''))
      continue
    }
    items.push(line.replace(/^[-*]\s*(\[[ xX]\]\s*)?/, '').trim())
  }
  if (items.length === 0) return ''
  return items.map((item, index) => `${index + 1}. ${item}`).join('\n')
}

/** 生成前：根据最近章节事实逐条判断写作要求覆盖情况。 */
export const OUTLINE_COVERAGE_SYSTEM_PROMPT = [
  '你是长篇小说的结构编辑，负责在大纲生成前检查“最近章节已经落实了哪些写作要求”。',
  '只输出 JSON 对象，不要 Markdown 围栏，不要解释。',
  '格式：{"coverage":[{"item":编号,"status":"covered|partly|not_covered|na","evidence":"最近哪一章、什么事实"}],"mustApply":[编号数组]}。',
  '必须逐条对照编号清单；evidence 只引用给定最近章节里实际发生的事实，没有证据就判 not_covered，不要推测。',
  '只判断能由章纲（事件、结构、人物出场/状态、主线推进、伏笔、设定/境界/称谓/地点/势力）落实的条目；描写风格、语感、外貌神态、用词、尺度等正文表达类条目标 na，不要进入 mustApply。',
  'mustApply 只收“最近 3 章没有落实、且属于跨章频率/累计类”的条目；一次性或已覆盖的不要收。',
].join('\n')

export function buildOutlineCoverageUserPrompt(input = {}) {
  const lines = [
    `项目：${input.title ?? ''}`,
    `本批范围：第 ${input.fromChapter}–${input.toChapter} 章`,
    '【写作要求编号清单（逐条判断）】',
    input.checklist || '（无写作要求）',
    '【最近章节事实（只依据这些判断）】',
  ]
  const chapters = Array.isArray(input.recentChapters) ? input.recentChapters : []
  if (chapters.length === 0) lines.push('（没有已生成章节）')
  for (const chapter of chapters) {
    lines.push(`第${chapter.number}章 ${chapter.title || ''}：${String(chapter.synopsis || '').slice(0, 300)}`)
  }
  lines.push('请逐条输出 coverage 与 mustApply，只输出 JSON。')
  return lines.join('\n')
}

/** 生成后：逐条检查本批章纲是否落实写作要求。 */
export const OUTLINE_REQUIREMENT_CHECK_SYSTEM_PROMPT = [
  '你是长篇小说的责任编审，负责检查刚生成的章纲是否落实了项目写作要求。',
  '只输出 JSON 对象，不要 Markdown 围栏，不要解释。',
  '格式：{"gaps":[{"item":编号,"number":章号或0,"issue":"哪条要求没落实","advice":"补什么"}]}。',
  '只报告能对照编号清单与本批章纲证明的缺口；不要评价文笔；没有缺口返回空数组。',
  '只检查能由章纲层面（事件、结构、人物出场/状态、主线推进、伏笔、设定/境界/称谓/地点/势力）落实的条目；描写风格、语感、外貌神态、用词、尺度等正文表达类要求不属于章纲范围，不要报告。',
].join('\n')

export function buildOutlineRequirementCheckUserPrompt(input = {}) {
  const lines = [
    `项目：${input.title ?? ''}`,
    `本批范围：第 ${input.fromChapter}–${input.toChapter} 章`,
    '【写作要求编号清单（逐条检查）】',
    input.checklist || '（无写作要求）',
    '【本批章纲】',
  ]
  for (const chapter of Array.isArray(input.chapters) ? input.chapters : []) {
    lines.push(`第${chapter.number}章 ${chapter.title || ''}：${String(chapter.synopsis || '').slice(0, 500)}`)
    if (chapter.change) lines.push(`  变化：${String(chapter.change).slice(0, 200)}`)
  }
  lines.push('请输出 gaps，只输出 JSON。')
  return lines.join('\n')
}

export function buildOutlineUserPrompt(input) {
  const lines = [
    `项目：${input.title}（语言：${input.language}）`,
    `任务：${input.regenerate ? '重新生成' : '生成'}第 ${input.fromChapter}–${input.toChapter} 章章纲。`,
  ]
  if (input.instruction) {
    lines.push(
      '',
      '【本次额外要求（优先级最高，必须落实到章节标题或剧情梗概中）】',
      input.instruction,
      '',
    )
  }
  if (input.writingNotes) {
    const checklist = formatWritingNotesChecklist(input.writingNotes)
    lines.push('', `${WRITING_NOTES_TITLE}（编号清单，逐条对照；未覆盖的条目本批必须至少落实一次）`, checklist, WRITING_NOTES_CONFLICT_RULE)
    const coverage = input.coverage && typeof input.coverage === 'object' ? input.coverage : null
    if (coverage && Array.isArray(coverage.coverage) && coverage.coverage.length > 0) {
      lines.push('', '【生成前的覆盖判断（必须遵守）】')
      for (const item of coverage.coverage) {
        if (item?.status === 'covered') continue
        lines.push(`- 条目 ${item?.item ?? '?'}：${item?.status ?? 'not_covered'}${item?.evidence ? `（依据：${item.evidence}）` : ''}`)
      }
      const mustApply = Array.isArray(coverage.mustApply) ? coverage.mustApply : []
      if (mustApply.length > 0) {
        lines.push(`- 本批必须落实的条目：${mustApply.join('、')}（至少在其中一章真实发生，不要写成“以后再说”）`)
      }
    }
  }
  const progress = input.progress && typeof input.progress === 'object' ? input.progress : null
  const volumeGoal = String(input.volume?.goal ?? '').trim()
  const volumeExit = String(input.volume?.exitCriteria ?? '').trim()
  if (input.volume) {
    lines.push('', '【本卷目标与本章位置（最高优先级）】')
    lines.push(volumeGoal ? `- 本卷目标：${volumeGoal}` : '- 本卷目标：未设置。必须先由用户/助手补本卷目标，否则无法判定本章是否推进。')
    if (volumeExit) lines.push(`- 离卷条件：${volumeExit}`)
    if (progress && Number(input.fromChapter) === Number(input.toChapter)) {
      lines.push(`- 本章位置：本卷第 ${progress.indexInVolume}/${progress.totalInVolume} 章（本卷已写 ${progress.usedChapters} 章，距卷末约 ${progress.remainingChapters} 章）`)
    } else if (Array.isArray(input.positions) && input.positions.length > 0) {
      lines.push('- 本批章节位置：')
      for (const position of input.positions) {
        lines.push(`  · 第 ${position.chapterNumber} 章：本卷第 ${position.indexInVolume}/${position.totalInVolume} 章（距卷末约 ${position.remainingChapters} 章）`)
      }
    }
    lines.push('- 本章要求：必须让本卷目标事件向前推进，不得原地续写上一章场景；允许时间跳跃/转场；同一目标/同一地点/同类追逐连续超过 2 章且无新信息/新结果 → 必须转场或换手段；不得用「遇见新人物/新事件/新麻烦」替代主线；支线必须写清被迫（交出或失去什么）或主角主动选择（有所图），且 2 章内解决或脱身；目标事件（如把人送到某地）必须真实发生，不能只写「准备去」。')
    lines.push('- synopsis 必须是叙事句：不得用场记式/编号式/标签式标记表示时间或场景（如字母+数字代号、DayN、时间码、方括号场景标签、以「时间，地点。」开头的清单式写法）；时间/场景要融进叙事（次日/三日后/入夜等）。')
  }
  if (Array.isArray(input.timeline) || input.previousTimeAnchor || (Array.isArray(input.hardFacts) && input.hardFacts.length > 0)) {
    lines.push('', '【时间锚点（必须遵守，time 只写 JSON，不写进 synopsis）】')
    lines.push('- 每章输出 time 字段：{day（本章开场是相对本卷开场的第几天，0 起；未知可 null）, part（晨/日/暮/夜）, endDay（本章收束的第几天，可省略）, endPart（本章收束的时段，可省略）, spanDays（0–30，默认 0）, mode（linear|flashback|parallel，默认 linear）}。')
    lines.push('- time 是本章开场，允许一章跨时段（如暮→夜）；不要为了把整章塞进一个 part 而硬改时间。')
    lines.push('- 若本章紧接上一章结尾的同一场戏（没有过夜、休整或赶路），本章 day/part 必须等于上一章 endDay/endPart，不得因为换章就 +1 天；只有明确过夜/赶路/时间跳跃才推进 day。线性章 start 不得早于上一章 end；flashback/parallel 不参与线性顺序（用 mode 标清）。')
    lines.push('- 章内时间必须单调：endDay 不得早于 day；同日 endPart 不得早于 part（晨→日→暮→夜）。')
    if (Array.isArray(input.timeline) && input.timeline.length > 0) {
      lines.push('- 已有章节时间线（最近 8 章）：')
      for (const item of input.timeline) {
        const time = item.time
          ? `第${item.time.day ?? '?'}天${item.time.part ? `·${item.time.part}` : ''}${item.time.endDay != null || item.time.endPart ? `→第${item.time.endDay ?? item.time.day ?? '?'}天${item.time.endPart ? `·${item.time.endPart}` : ''}` : ''}${item.time.mode && item.time.mode !== 'linear' ? `（${item.time.mode}）` : ''}`
          : '无锚点'
        lines.push(`  · 第${item.number}章 ${item.title || ''}：${time}`)
      }
    }
    if (input.previousTimeAnchor) {
      lines.push(`- 上一章锚点：第${input.previousTimeAnchor.day ?? '?'}天${input.previousTimeAnchor.part ? `·${input.previousTimeAnchor.part}` : ''}${input.previousTimeAnchor.endDay != null || input.previousTimeAnchor.endPart ? `→第${input.previousTimeAnchor.endDay ?? input.previousTimeAnchor.day ?? '?'}天${input.previousTimeAnchor.endPart ? `·${input.previousTimeAnchor.endPart}` : ''}` : ''}`)
    }
    if (Array.isArray(input.hardFacts) && input.hardFacts.length > 0) {
      lines.push('- 硬事实/期限（时间必须对齐；期限已换算为 day）：')
      for (const fact of input.hardFacts) {
        lines.push(`  · ${fact.kind}：${fact.key}=${fact.value}${fact.day != null ? `（第${fact.day}天）` : ''}`)
      }
    }
  }
  lines.push(
    `全书预计章节数：${input.totalChapters || '未定'}`,
    `单章目标字数：${input.wordBudget}`,
    `已确认构思：\n${renderPremiseMarkdown(input.premise)}`,
    '注：文风契约只约束正文，不进入章纲；synopsis 只写事实与事件，不模仿任何文风或语体。',
  )

  if (input.volume) {
    lines.push('【本卷舞台与收束（参考）】')
    lines.push(`卷名：${input.volume.title || '未命名卷'}；舞台：${input.volume.map || '未设置（武侠/修真用地图，言情用场所与关系阶段，悬疑用案发地与调查范围）'}；章数：约 ${input.volume.targetChapters || 10} 章（参考值，阶段收束优先）`)
    if (input.volume.powerCeiling) lines.push(`本地战力参考（仅武侠/修真题材适用）：${input.volume.powerCeiling}`)
    lines.push('硬规则：本卷章节只能发生在“本卷舞台”；中途不得回到上一卷舞台；只有明确写离卷过渡的章节才能迁移舞台。')
  }
  if (input.previousVolume) {
    lines.push('【上一卷收束点（只用于衔接，不得把本卷拉回旧舞台）】')
    lines.push(`上一卷：${input.previousVolume.title || '上一卷'}；舞台：${input.previousVolume.map || '未设置'}；阶段目标：${input.previousVolume.goal || '—'}`)
    lines.push(`上一卷离卷条件：${input.previousVolume.exitCriteria || '—'}`)
    if (input.previousVolume.lastChapter) {
      const last = input.previousVolume.lastChapter
      lines.push(`上一卷末章：第${last.number}章 ${last.title || ''}；剧情=${last.synopsis || '—'}`)
    }
    lines.push('本卷必须从上一卷末章的离卷结果继续：可以换舞台，也可以在同一舞台进入新的关系/案件阶段；不要把新章写成上一卷事件的重复加时赛。')
  }
  if (input.previousAnchor) {
    const anchor = input.previousAnchor
    lines.push('【上一章落点（下一章必须承接）】')
    lines.push(`第${anchor.number}章 ${anchor.title || ''}`)
    if (anchor.synopsis) lines.push(`计划剧情：${anchor.synopsis}`)
    if (anchor.summary) lines.push(`已写正文摘要：${anchor.summary}`)
    if (anchor.ending) lines.push(`已写正文结尾：${anchor.ending}`)
    lines.push('承接落点但承接≠原地续写：该转场就转场、该跳时间就跳时间；若上一章结束时主线未推进，本章必须先推进主线，或写清为何被迫/主动选择。不要为了衔接把人物困在上一章的场景里，也不要重复上一章已经写完的过程。')
  }
  if (input.bible) {
    lines.push('【既有设定（必须遵守）】', renderBibleMarkdown(input.bible))
  }
  if (input.power) {
    lines.push('【能力体系与当前战力（必须遵守，不得无铺垫跨级）】', renderPowerMarkdown(input.power))
  }
  if (Array.isArray(input.contextChapters) && input.contextChapters.length > 0) {
    lines.push('', '【最近章节事实（用于衔接与要求覆盖判断）】')
    for (const chapter of input.contextChapters.slice(-5)) {
      lines.push(`- 第${chapter.number}章 ${chapter.title || ''}：${String(chapter.synopsis || '').slice(0, 260)}`)
    }
  }
  lines.push('章纲只需要写清楚剧情梗概：谁在什么处境、做了什么、发生了什么、结果如何。synopsis 要具体、可读，不要拆成目标/冲突/转折/结果等标签，也不要为了填结构写抽象分类。每章 synopsis 控制在 200–400 字（最多不超过 400 字），一章一段，不要分点。')
  lines.push('写完后按写作要求编号清单自查：每条要求在“最近章节 + 本批”中是否已落实；跨章频率/累计类要求若最近 3 章没有出现，本批必须至少落实一次。')
  lines.push('写人物与场景状态时保持一致：出场人数、身份和所在位置要能互相对上，不使用含糊数量或指代。')
  lines.push('地点/势力只能使用既有设定或本卷 map 的已登记名称；确实需要新增的，放进 JSON 顶层 newNamed（对象带 kind），不要在 synopsis 里当成已存在的事实来写。')
  lines.push('只输出 JSON；chapters 数量必须与请求范围一致，序号从起始章连续递增。')
  return lines.join('\n')
}

export const BIBLE_SYSTEM_PROMPT = [
  '你是中文长篇小说的设定编辑。只输出 JSON 对象，不要 Markdown 围栏。',
  '格式：{"characters": [{"name":"","role":"主角/对手/配角","traits":[""],"goal":"","description":"","meta":{"status":"未登场|活跃|退场","firstChapter":null,"importance":"主角|核心|配角|龙套"}}], "locations": [{"name":"","description":""}], "rules": [{"name":"","description":""}], "factions": [{"name":"","description":""}], "items": [{"name":"","description":""}]}。',
  '要求：',
  '- 角色数量按已确认构思与附加要求确定（3–20 个），必须包含主角、对手和关键配角；若构思要求多女主或群像，则给足相应数量，并让每个重要角色有可辨识的出身与性格；',
  '- 地点至少 3 个，规则至少 2 条，势力和物品按需要给出；',
  '- 每条描述控制在 1–3 句，具体、可执行，能直接约束后续写作；',
  '- 先确定这个世界的日常运行方式、权力/资源结构和禁忌，再让角色、地点、规则互相约束；设定要能直接影响人物选择和情节，不写背景百科；',
  '- 重要角色必须有独立的欲望、底线和说话方式，不要只写“主角/对手/配角”的定位标签；',
  '- 每个角色必须写 meta：status 默认“未登场”（首次登场时再改活跃），importance 按角色作用给“主角/核心/配角/龙套”，firstChapter 默认 null（剧情确定后再填）；',
  '- 必须同时返回五个分类的数组；即使为空也要保留数组；',
  '- 与已确认的构思、文风和章纲保持一致，不新增与章纲冲突的设定。',
].join('\n')

/** 增量补充设定：为缺失或指定条目生成完整设定，不整体重生成。 */
export const BIBLE_SUPPLEMENT_SYSTEM_PROMPT = [
  '你是中文长篇小说的设定编辑，负责补充缺失的设定条目（角色/地点/势力/规则/物品），不整体重写设定。',
  '只输出 JSON 对象，不要 Markdown 围栏。',
  '格式：{"entries":[{"kind":"character|location|faction|rule|item","name":"","role":"","description":"","traits":[],"goal":""}]}。',
  '只补充给定清单或章纲中确实出现、且现有设定里没有的条目；不要重复已有名字，不要改动已有条目。',
  '角色 role 写一句话定位（主角/对手/配角/师长等）；地点/势力/规则/物品只填 name 与 description；不需要的字段省略。',
  '描述要具体、可执行，与已确认构思、文风和既有设定一致；信息不足时写最小合理设定，不要编造主线冲突或改变已有事实。',
].join('\n')

export function buildBibleSupplementUserPrompt(input = {}) {
  const lines = [
    `项目：${input.title ?? ''}（语言：${input.language ?? 'zh'}）`,
  ]
  if (input.premise) lines.push(`已确认构思：\n${renderPremiseMarkdown(input.premise)}`)
  if (input.writingNotes) lines.push(renderWritingNotesBlock(input.writingNotes))
  const bible = input.bible ?? {}
  const names = (list) => (Array.isArray(list) ? list.map((entry) => String(entry?.name ?? '')).filter(Boolean) : [])
  lines.push('【现有设定名单（不要重复）】', JSON.stringify({
    characters: names(bible.characters).slice(0, 60),
    locations: names(bible.locations).slice(0, 60),
    factions: names(bible.factions).slice(0, 40),
    rules: names(bible.rules).slice(0, 40),
    items: names(bible.items).slice(0, 40),
  }))
  const requested = Array.isArray(input.requested) ? input.requested.filter((item) => item?.name) : []
  if (requested.length > 0) {
    lines.push('【需要补全的条目】', JSON.stringify(requested.map((item) => ({ name: String(item.name), kind: String(item.kind ?? 'character') }))))
  } else {
    lines.push('【需要补全的范围】从下面的章纲里找出既有设定名单里没有、但剧情确实需要的角色/地点/势力/规则/物品，生成完整条目。')
  }
  const chapters = Array.isArray(input.outlineChapters) ? input.outlineChapters : []
  if (chapters.length > 0) {
    lines.push('【章纲（只依据这些事实提取缺失项）】')
    for (const chapter of chapters.slice(-12)) {
      lines.push(`第${chapter.number}章 ${chapter.title || ''}：${String(chapter.synopsis || '').slice(0, 400)}`)
    }
    const maps = Array.isArray(input.volumeMaps) ? input.volumeMaps.filter(Boolean) : []
    if (maps.length > 0) lines.push(`【本卷舞台（地点名称参考）】${maps.join('、')}`)
  }
  lines.push('只输出 JSON。')
  return lines.join('\n')
}

export function buildBibleUserPrompt(input) {
  const lines = [
    `项目：${input.title}（语言：${input.language}）`,
    '任务：为这部长篇小说建立可执行的角色与世界设定。',
  ]
  if (input.writingNotes) {
    lines.push('', formatWritingNotes(input.writingNotes))
  }
  lines.push(
    `已确认构思：\n${renderPremiseMarkdown(input.premise)}`,
    `文风契约：\n${formatStyleFields(input.styleFields ?? {})}`,
  )
  if (input.outlineChapters?.length) {
    lines.push('已有章纲摘要：')
    for (const chapter of input.outlineChapters.slice(0, 8)) {
      lines.push(`- 第${chapter.number}章 ${chapter.title || ''}：${chapter.synopsis || '—'}`)
    }
  }
  if (input.instruction) lines.push(`额外要求：${input.instruction}`)
  lines.push('只输出 JSON。')
  return lines.join('\n')
}

export const BIBLE_CHARACTERS_SYSTEM_PROMPT = [
  '你是中文长篇小说的人物编辑，只负责角色设定。',
  '只输出 JSON 对象，不要 Markdown 围栏。',
  '格式：{"characters": [{"name":"","role":"主角/对手/配角","traits":[""],"goal":"","description":"","meta":{"status":"未登场|活跃|退场","firstChapter":null,"importance":"主角|核心|配角|龙套"}}]}。',
  '要求：',
  '- 角色数量按已确认构思与附加要求确定（3–20 个），必须包含主角、对手和关键配角；',
  '- 每个重要角色要有独立的欲望、底线、说话方式和一个会推动情节的选择，不要只写定位标签；',
  '- 描述控制在一到三句，写清身份、与主线的关系、能直接影响剧情的行为倾向；',
  '- 不要输出地点、规则、势力、物品；与已确认构思和章纲保持一致。',
  '- 每个角色必须写 meta：status 默认“未登场”、importance 按作用给“主角/核心/配角/龙套”、firstChapter 默认 null。',
].join('\n')

export function buildBibleCharactersUserPrompt(input) {
  const lines = [
    `项目：${input.title}（语言：${input.language}）`,
    '任务：为这部长篇小说生成角色设定。',
  ]
  if (input.writingNotes) {
    lines.push('', formatWritingNotes(input.writingNotes))
  }
  lines.push(
    `已确认构思：\n${renderPremiseMarkdown(input.premise)}`,
    `文风契约：\n${formatStyleFields(input.styleFields ?? {})}`,
  )
  if (input.outlineChapters?.length) {
    lines.push('已有章纲摘要：')
    for (const chapter of input.outlineChapters.slice(0, 8)) {
      lines.push(`- 第${chapter.number}章 ${chapter.title || ''}：${chapter.synopsis || '—'}`)
    }
  }
  if (input.instruction) lines.push(`额外要求：${input.instruction}`)
  lines.push('只输出 characters 数组对应的 JSON。')
  return lines.join('\n')
}

export const BIBLE_WORLD_SYSTEM_PROMPT = [
  '你是中文长篇小说的世界设定编辑，只负责地点、规则、势力和物品。',
  '只输出 JSON 对象，不要 Markdown 围栏。',
  '格式：{"locations":[{"name":"","description":""}],"rules":[{"name":"","description":""}],"factions":[{"name":"","description":""}],"items":[{"name":"","description":""}]}。',
  '要求：',
  '- 先确定这个世界的日常运行方式、资源与权力结构、禁忌和结果，再写具体地名与条目；',
  '- 设定必须能直接影响人物选择和情节，不写背景百科；',
  '- 地点至少 3 个，规则至少 2 条；势力和物品按需要给出；',
  '- 每条描述一到三句；不要输出角色；与已确认构思和章纲保持一致。',
].join('\n')

export function buildBibleWorldUserPrompt(input) {
  const lines = [
    `项目：${input.title}（语言：${input.language}）`,
    '任务：为这部长篇小说生成地点、规则、势力和物品设定。',
  ]
  if (input.writingNotes) {
    lines.push('', formatWritingNotes(input.writingNotes))
  }
  lines.push(
    `已确认构思：\n${renderPremiseMarkdown(input.premise)}`,
    `文风契约：\n${formatStyleFields(input.styleFields ?? {})}`,
  )
  if (input.outlineChapters?.length) {
    lines.push('已有章纲摘要：')
    for (const chapter of input.outlineChapters.slice(0, 8)) {
      lines.push(`- 第${chapter.number}章 ${chapter.title || ''}：${chapter.synopsis || '—'}`)
    }
  }
  if (input.instruction) lines.push(`额外要求：${input.instruction}`)
  lines.push('只输出 locations / rules / factions / items 四个数组对应的 JSON。')
  return lines.join('\n')
}

export const REVERSE_OUTLINE_SYSTEM_PROMPT = [
  '你是中文小说的反向大纲编辑。',
  '只输出 JSON 对象，不要 Markdown 围栏，不要解释。',
  '格式：{"chapters":[{"number":1,"synopsis":"200–400 字"}]}。',
  '任务：只根据给出的正文，为每一章写剧情梗概，不新增正文里没有的事件、人物或设定。',
  'synopsis 要写清这一章谁在什么处境、做了什么、发生了什么、结果如何；不要拆成目标/冲突/转折/结果等标签，不要写评价或写作建议。',
  '章节序号必须与输入一致；不要改标题；只输出请求范围内的章节。',
].join('\n')

export function buildReverseOutlineUserPrompt(input) {
  const lines = [
    `项目：${input.title}（语言：${input.language}）`,
    `任务：根据正文反推第 ${input.fromChapter}–${input.toChapter} 章的 synopsis。`,
    '【章节正文】',
  ]
  for (const chapter of input.chapters ?? []) {
    lines.push(`## 第${chapter.number}章 ${chapter.title || ''}`)
    lines.push(String(chapter.text ?? '').slice(0, 9000))
  }
  lines.push('只输出 JSON；chapters 数量必须与请求范围一致。')
  return lines.join('\n')
}

export const EXPAND_SYSTEM_PROMPT = [
  '你是中文小说的扩写编辑：在保持原有内容不变的前提下，把章节扩写到目标字数。',
  '只输出扩写后的完整正文，不要解释、不要 Markdown 围栏、不要标题。',
  '硬规则：',
  '- 不改变已有情节、事件顺序、人物关系与结局；不删改关键对话的意图；',
  '- 只增加场景细节、动作过程、对白往来、感官描写与心理外化（用动作/生理反应）；',
  '- 不新增命名角色；不注水：不重复同一信息、不堆形容词、不用概述句凑字数；',
  '- 角色纪律：路人、摊贩、护院、伙计等次要人物不给姓名，用身份/特征指代；确需固定配角必须先登记，不得在扩写里临时造名；',
  '- 扩写后总字数必须达到目标 ±10%。',
].join('\n')

export const CHAPTER_SYSTEM_PROMPT = [  '你是中文长篇小说写作助手，负责按章纲写出可直接阅读的正文。',
  '要求：',
  '- 严格贴合章纲的剧情梗概；',
  '- 从具体动作、对话或场景进入，不复述章纲和前情；',
  '- 结尾停在一个人物、动作或决定的具体状态上，让下一章可以直接承接；不要用总结式收束。',
  '- 遵守文风契约中的视角、时态、句长、段落、对白、感官侧重、禁用词、三档规则（必须贯彻/绝对禁止/按场景调节）与额外要求；',
  '- 与前文结尾自然衔接，不复述前情；续写时从上一章结尾的场景或动作往后写，禁止重复已经发生的事件、对话和环境描写；',
  '- 只输出正文，不要章节标题、说明、Markdown 代码围栏或分点提纲；',
  '- 不要出现“本章”“下一章”“读者”等元叙述。',
].join('\n')

/**
 * 把技法卡片格式化为提示词段（最多 2 张，正文原样带入）。
 * 返回空串表示没有卡片，调用方据此决定是否追加。
 */
export function formatCraftCards(cards) {
  if (!Array.isArray(cards) || cards.length === 0) return ''
  const lines = ['【写作技法参考（按需，不必全部套用）】']
  for (const card of cards.slice(0, 2)) {
    if (!card || typeof card !== 'object') continue
    lines.push('', `### ${card.title ?? card.id ?? '技法'}`, String(card.body ?? ''))
  }
  return lines.join('\n')
}

export const CRAFT_AGENT_HINT = [
  '技法卡片是兼容入口：优先用 skill 工具按需加载内置技能（craft-*）或项目/全局导入技能；novel_craft 仍可列内置技法卡，但不再是主入口。',
  '技法卡片是通用写作方法，不是本书设定，不必全部套用；与章纲、文风契约、硬约束冲突时以高优先级来源为准。',
].join('\n')

/* ------------------------------ 提示词渲染（中文 Markdown，不暴露内部字段名） ------------------------------ */

function asList(value) {
  return Array.isArray(value) ? value.map((item) => String(item ?? '').trim()).filter(Boolean) : []
}

export function renderChapterCardMarkdown(chapter = {}) {
  const lines = [`### 第 ${chapter.number ?? '?'} 章 ${chapter.title ?? ''}`.trim()]
  if (chapter.synopsis) lines.push('', `剧情梗概：${chapter.synopsis}`)
  const budget = Number(chapter.wordBudget)
  if (Number.isFinite(budget) && budget > 0) {
    lines.push('', `目标字数：约 ${budget} 字（低于 ${Math.round(budget * 0.8)} 字视为未完成）`)
  }
  const plant = asList(chapter.plant).length ? asList(chapter.plant) : asList(chapter.foreshadow?.plant)
  const payoff = asList(chapter.payoff).length ? asList(chapter.payoff) : asList(chapter.foreshadow?.payoff)
  if (plant.length) {
    lines.push('', '本章要埋的伏笔：')
    plant.forEach((item) => lines.push(`- ${item}`))
  }
  if (payoff.length) {
    lines.push('', '本章要回收的伏笔：')
    payoff.forEach((item) => lines.push(`- ${item}`))
  }
  if (chapter.change) lines.push('', `本章结束时的局势变化：${chapter.change}`)
  if (chapter.storyQuestion) lines.push('', `本章要让读者想知道：${chapter.storyQuestion}`)
  if (chapter.promise) lines.push('', `本章推进或兑现的承诺：${chapter.promise}`)
  const castUsed = asList(chapter.castUsed)
  if (castUsed.length) lines.push('', `本章出场角色：${castUsed.join('、')}`)
  const newNamed = asList(chapter.newNamed)
  if (newNamed.length) lines.push(`本章新增具名角色：${newNamed.join('、')}`)
  const time = chapter.time && typeof chapter.time === 'object' ? chapter.time : null
  if (time && (time.day != null || time.part)) {
    lines.push('', `本章时间：第 ${time.day ?? '—'} 天 · ${time.part ?? '—'}`)
  }
  return lines.join('\n')
}

export function renderPremiseMarkdown(premise = {}) {
  const lines = []
  if (premise.title) lines.push(`故事标题：${premise.title}`)
  if (premise.premise) lines.push(`故事核心：${premise.premise}`)
  if (premise.protagonist) lines.push(`主角：${premise.protagonist}`)
  if (premise.reader) lines.push(`目标读者：${premise.reader}`)
  if (premise.conflict) lines.push(`核心冲突：${premise.conflict}`)
  const answers = premise.answers && typeof premise.answers === 'object' ? premise.answers : {}
  if (answers.world) lines.push(`世界观要点：${answers.world}`)
  if (answers.ending) lines.push(`结局倾向：${answers.ending}`)
  if (answers.avoid) lines.push(`禁忌：${answers.avoid}`)
  const genre = asList(premise.genre)
  if (genre.length) lines.push(`题材：${genre.join('、')}`)
  return lines.join('\n')
}

export function renderBibleMarkdown(bible = {}) {
  const sections = []
  const pushGroup = (label, entries, fields) => {
    if (!Array.isArray(entries) || entries.length === 0) return
    const lines = [`${label}：`]
    entries.forEach((entry) => {
      const name = entry.name ?? entry.id ?? ''
      const parts = []
      for (const [key, fieldLabel] of fields) {
        const value = entry[key]
        if (value == null || value === '') continue
        if (Array.isArray(value)) {
          if (value.length) parts.push(`${fieldLabel}：${value.join('、')}`)
        } else {
          parts.push(`${fieldLabel}：${String(value)}`)
        }
      }
      lines.push(`- ${name}${parts.length ? '（' + parts.join('；') + '）' : ''}`)
    })
    sections.push(lines.join('\n'))
  }
  pushGroup('角色', bible.characters, [['role', '身份'], ['description', '简介'], ['traits', '性格'], ['goal', '目标']])
  pushGroup('地点', bible.locations, [['description', '简介'], ['notes', '备注']])
  pushGroup('规则', bible.rules, [['description', '内容']])
  pushGroup('势力', bible.factions, [['description', '简介']])
  pushGroup('物品', bible.items, [['description', '说明']])
  return sections.join('\n\n')
}

export function renderRelationsMarkdown(relations) {
  const list = Array.isArray(relations) ? relations : []
  if (list.length === 0) return ''
  return list
    .map((item) => `- ${item.from ?? ''} 与 ${item.to ?? ''}：${item.type ?? ''}${item.note ? `（${item.note}）` : ''}`)
    .join('\n')
}

export function renderForeshadowMarkdown(list, { due = false } = {}) {
  const items = Array.isArray(list) ? list : []
  if (items.length === 0) return ''
  return items
    .map((item) => {
      const text = typeof item === 'string' ? item : (item.text ?? item.summary ?? '')
      if (!text) return ''
      const chapter = item && typeof item === 'object' ? item.chapter : null
      const prefix = chapter ? `第 ${chapter} 章：` : ''
      const overdue = !due && item && typeof item === 'object' && item.overdue ? '（已超期，优先处理）' : ''
      return `- ${prefix}${text}${overdue}`
    })
    .filter(Boolean)
    .join('\n')
}

export function renderContinuityMarkdown(continuity = {}) {
  const lines = []
  const recent = Array.isArray(continuity.recent) ? continuity.recent : []
  if (recent.length) {
    lines.push('最近章节：')
    recent.forEach((item) => {
      const title = item.title ? `《${item.title}》` : ''
      const summary = item.summary ?? item.state?.summary ?? ''
      lines.push(`- 第 ${item.number ?? '?'} 章${title}：${String(summary).slice(0, 200)}`)
    })
  }
  if (continuity.previousTail) lines.push('', `上一章结尾：${String(continuity.previousTail).slice(0, 800)}`)
  return lines.join('\n')
}

export function renderStateMarkdown(state) {
  if (!state || typeof state !== 'object') return ''
  const lines = []
  for (const [key, value] of Object.entries(state)) {
    if (value == null || value === '' || key === 'number' || key === 'chapterId' || key === 'updatedAt') continue
    if (Array.isArray(value)) {
      if (value.length) lines.push(`- ${key}：${value.map((item) => (typeof item === 'object' ? JSON.stringify(item) : String(item))).join('；')}`)
    } else if (typeof value === 'object') {
      const inner = Object.entries(value).map(([k, v]) => `${k}：${v}`).join('；')
      if (inner) lines.push(`- ${key}：${inner}`)
    } else {
      lines.push(`- ${key}：${value}`)
    }
  }
  return lines.join('\n')
}

export function renderTimelineMarkdown(timeline) {
  const list = Array.isArray(timeline) ? timeline : []
  if (list.length === 0) return ''
  return list
    .map((item) => {
      if (typeof item === 'string') return `- ${item}`
      const chapter = item.number ?? item.chapter
      const day = item.day ?? item.time?.day
      const part = item.part ?? item.time?.part
      const summary = item.summary ?? item.text ?? ''
      const stamps = [day != null ? `第 ${day} 天` : '', part ? String(part) : ''].filter(Boolean).join(' · ')
      return `- ${chapter ? `第 ${chapter} 章` : ''}${stamps ? ` ${stamps}` : ''}${summary ? `：${summary}` : ''}`
    })
    .join('\n')
}

export function renderPremiseCandidateMarkdown(candidate = {}) {
  const lines = []
  if (candidate.title) lines.push(`标题：${candidate.title}`)
  if (candidate.premise) lines.push(`故事核心：${candidate.premise}`)
  if (candidate.protagonist) lines.push(`主角：${candidate.protagonist}`)
  const genre = asList(candidate.genre)
  if (genre.length) lines.push(`题材：${genre.join('、')}`)
  const chapters = candidate.length?.chapters
  const words = candidate.length?.wordsPerChapter
  if (chapters || words) lines.push(`篇幅：约 ${chapters ?? '—'} 章 · 每章 ${words ?? '—'} 字`)
  return lines.join('\n')
}

export function renderPowerMarkdown(power = {}) {
  if (!power || typeof power !== 'object') return ''
  const lines = []
  const system = power.system ?? {}
  if (system.name) lines.push(`体系：${system.name}`)
  if (system.summary) lines.push(`概述：${system.summary}`)
  const tiers = Array.isArray(system.tiers) ? system.tiers : []
  if (tiers.length) {
    lines.push('层级（由低到高）：')
    tiers
      .slice()
      .sort((a, b) => Number(a.order ?? 0) - Number(b.order ?? 0))
      .forEach((tier) => lines.push(`- ${tier.name ?? '未命名'}${tier.description ? `：${tier.description}` : ''}`))
  }
  const characters = Array.isArray(power.characters) ? power.characters : []
  const named = characters.filter((item) => item.name && (item.tierName || item.stage))
  if (named.length) {
    lines.push('角色当前战力：')
    named.forEach((item) => {
      const parts = []
      if (item.tierName) parts.push(item.tierName)
      if (item.stage) parts.push(item.stage)
      if (item.note) parts.push(item.note)
      lines.push(`- ${item.name}：${parts.join(' · ') || '—'}`)
    })
  }
  return lines.join('\n')
}

export function renderRosterMarkdown(list) {
  const items = Array.isArray(list) ? list : []
  if (items.length === 0) return ''
  return items
    .map((item) => {
      const name = item.name ?? ''
      const parts = [item.role, item.status, item.state].filter(Boolean)
      return name ? `- ${name}${parts.length ? `（${parts.join(' · ')}）` : ''}` : ''
    })
    .filter(Boolean)
    .join('\n')
}

export function renderReferencesMarkdown(list) {
  const items = Array.isArray(list) ? list : []
  if (items.length === 0) return ''
  const label = { original: '原作', prior: '我的前作', research: '研究资料', idea: '灵感' }
  return items
    .map((item) => `- 【${label[item.kind] ?? '资料'}】${item.title ?? ''}${item.note ? `：${item.note}` : ''}${Array.isArray(item.tags) && item.tags.length ? `（标签：${item.tags.join('、')}）` : ''}`)
    .join('\n')
}

export function renderNotesMarkdown(notes) {
  const list = Array.isArray(notes) ? notes : []
  if (list.length === 0) return ''
  return list
    .map((item) => {
      const text = typeof item === 'string' ? item : (item.text ?? '')
      return text ? `- ${String(text).slice(0, 300)}` : ''
    })
    .filter(Boolean)
    .join('\n')
}

export function buildChapterUserPrompt(input) {
  const constraintStart = input.constraints ? renderConstraints(input.constraints, { phase: 'start' }) : ''
  const constraintEnd = input.constraints ? renderConstraints(input.constraints, { phase: 'end' }) : ''
  const lines = [
    `项目：${input.title}（语言：${input.language}）`,
    `任务：写第 ${input.number} 章《${input.chapter.title || '未命名'}》的正文。目标 ${input.wordBudget} 字，允许 ±10%；低于 ${Math.round(Number(input.wordBudget) * 0.8)} 字视为未完成。`,
    ...(input.writingNotes ? ['', formatWritingNotes(input.writingNotes)] : []),
    ...(constraintStart ? ['', constraintStart] : []),
    '',
    '【章纲】',
    renderChapterCardMarkdown(input.chapter),
    '',
    '【本章执行口径（硬约束）】',
    '- 以章纲的剧情梗概为骨架：必须写出其中的人物、事件与结果；可以补充细节，但不能偏离或新增关键转折。',
    '- 章纲里写了要埋的伏笔，必须在正文中做一次明确铺垫；写了要回收的伏笔，必须落实为具体事件、物件、对话或人物反应，不能只在总结句带过。',
    '- 目标字数按上面任务行执行；低于下限视为未完成，不要用解释性长段凑字数。',
    '- 叙事视角、时态与句法遵循【文风契约】，全章不得中途切换视角。',
    '- 正文只输出小说正文：不要标题、不要章节序号、不要解释“我写了什么”，不要出现“章纲/设定/伏笔”等提示词词汇。',
    '- 章末停在一个具体动作、画面或悬念上，不要总结主题、不要升华、不要用“从此……”式收束。',
    '',
    '【文风契约】',
    formatStyleFields(input.styleFields),
  ]
  if (input.styleProfile) {
    lines.push('', '【风格指纹（参考，不覆盖文风契约）】', input.styleProfile)
  }
  if (Array.isArray(input.cast) && input.cast.length > 0) {
    const mainCast = input.cast.filter((item) => item.kind !== 'extra')
    const extras = input.cast.filter((item) => item.kind === 'extra')
    if (mainCast.length > 0) {
      lines.push('', '【本卷焦点名单（重点写谁，不是出场白名单）】',
        mainCast.map((item) => `${item.name}${item.roleInVolume ? `（${item.roleInVolume}）` : ''}`).join('、'),
      )
    }
    if (extras.length > 0) {
      lines.push('', '【本卷具名配角（可反复出现，不限制其推动局部转折）】',
        extras.map((item) => `${item.name}${item.note ? `（${item.note}）` : ''}`).join('、'),
      )
    }
  }
  if (Array.isArray(input.registeredPool) && input.registeredPool.length > 0) {
    lines.push('', '【角色池已登记（可具名出场，不必在本卷焦点名单）】', input.registeredPool.join('、'))
  }
  lines.push('', '【角色使用规则】',
    '- 可具名出场：本卷焦点名单 + 角色池已登记角色；不在名单里的已登记角色也能出场，只是不是本卷重点。',
    '- 纯功能路人（伙计、守门、脚夫、摊贩）用身份/特征指代，不给名字；会反复出现、有关系/欲望/后果的人物才命名。',
    '- 新名字是“还会再出现”的承诺：一次性新名字改为身份指代；预计复用请先登记进角色池，不要造名后消失。',
    '- 关键转折必须有前置铺垫、动机与结果；可以发生在具名配角身上，但不能由一次性人物凭空解决。',
    '- 同一章同时活跃的具名角色建议 4–5 人以内；超过就拆场景或合并功能，不要为热闹凑人。',
  )
  if (input.characterState) {
    lines.push('', '【上一章人物状态（连续性参考）】', renderStateMarkdown(input.characterState))
  }
  if (Array.isArray(input.samples) && input.samples.length > 0) {
    lines.push('', '【文风示例（模仿其语感与节奏，不要照抄情节）】', input.samples.slice(0, 3).join('\n\n'))
  }

  if (input.storyContext) {
    const context = input.storyContext
    if (context.premise) {
      lines.push('', '【故事背景（不可违背）】', renderPremiseMarkdown(context.premise))
    }
    if (context.bible) {
      lines.push('', '【相关设定（必须遵守）】', renderBibleMarkdown(context.bible))
    }
    if (context.continuity) {
      lines.push('', '【连续性（最近章节与上一章状态）】', renderContinuityMarkdown(context.continuity))
    }
    if (context.relations?.length) {
      lines.push('', '【人物关系（本章出场人物相关，必须一致）】', renderRelationsMarkdown(context.relations))
    }
    if (context.foreshadowing?.length) {
      lines.push('', '【未回收伏笔（本章可择机推进，不必强行全部回收）】', renderForeshadowMarkdown(context.foreshadowing))
      lines.push('如果某条伏笔带有 overdue=true，本章优先安排一次明确推进或回收；不要只把它当背景提一句。')
    }
    if (context.foreshadowingDue?.length) {
      lines.push('', '【本章章纲要求回收的伏笔（必须落实到正文）】', renderForeshadowMarkdown(context.foreshadowingDue, { due: true }))
      lines.push('这些伏笔必须通过具体事件、物件、对话或人物反应回收，让读者能对应到埋设处；不能只在总结句里带过。')
    }
    if (context.references?.length) {
      lines.push(
        '',
        '【资料库（按类型使用：原作只借世界观与人物，不复述原文；我的前作只学用词与节奏；研究资料只作事实与细节参考；灵感可自由扩展）】',
        renderReferencesMarkdown(context.references),
      )
    }
    if (context.timeline?.length) {
      lines.push('', '【时间线】', renderTimelineMarkdown(context.timeline))
    }
    if (context.notes?.length) {
      lines.push('', '【作者备注（历史记录，优先遵守）】', renderNotesMarkdown(context.notes))
    }
  } else {
    if (input.facts?.bible) {
      lines.push('', '【设定上下文（必须遵守）】', renderBibleMarkdown(input.facts.bible))
    }
    if (input.facts?.previousState) {
      lines.push('', '【上一章状态快照（用于衔接）】', renderStateMarkdown(input.facts.previousState))
    }
    if (input.previousTail) {
      lines.push('', '【上一章结尾（仅用于衔接，不要复述）】', input.previousTail)
    }
  }
  if (input.instruction) {
    lines.push('', '【本章额外要求】', input.instruction)
  }
  if (Number(input.wordBudget) > 0) {
    const target = Number(input.wordBudget)
    const min = Math.round(target * 0.8)
    const max = Math.round(target * 1.1)
    lines.push('', '【字数硬要求】', `目标 ${target} 字（允许 ${min}–${max} 字）；低于 ${min} 字视为未完成。需要达到字数时，展开具体场景、动作过程、对白往来与感官细节，不要用概述句凑字数、不要重复信息、不要堆形容词。`)
  }
  if (input.characterState || (Array.isArray(input.cast) && input.cast.length > 0)) {
    lines.push('', '【状态驱动说明】本章由角色性格与当前局势推动；允许偏离章纲的 change，以角色合理选择为准，但不得违背已给的硬事实、设定与连续性；未出场角色保持上一章状态。')
  }

  if (input.previousTail || input.storyContext?.continuity?.previousTail) {
    lines.push('', '【续写规则】从上一章结尾的场景或动作往后写；禁止重复上一章已经发生的事件、对话和环境描写，也不要写“接上回”之类的过渡套话。')
  }
  if (constraintEnd) lines.push('', constraintEnd)
  lines.push('', '只输出本章正文。')
  return lines.join('\n')
}

export const INSPIRATION_SYSTEM_PROMPT = [
  '你是中文小说的灵感助手。',
  '只输出 JSON，不要 Markdown 围栏。',
  '格式：{"ideas":[{"title":"点子名","hook":"一句话钩子","scene":"具体场景/桥段（2–3 句）","note":"可用在哪个阶段/注意什么"}]}。',
  '要求：点子具体、可执行，避免空泛；与已确认构思和文风不冲突；不要写正文。',
  '这是多轮灵感对话：用户可能基于上一轮点子继续提修改意见，优先保留没有被要求改变的部分。',
].join('\n')

export const DECONSTRUCT_SYSTEM_PROMPT = [
  '你是中文小说的拆书编辑。只输出 JSON，不要 Markdown 围栏。',
  '格式：{"summary":"故事梗概（200字内）","style":{"genre":[],"tone":"","notes":""},"characters":[{"name":"","role":"","description":""}],"hooks":["可复用桥段/钩子"]}。',
  '只根据给定文本提炼，不要编造文本中没有的设定；人物以文本为准。',
].join('\n')

export const DECONSTRUCT_STRUCTURE_SYSTEM_PROMPT = [
  '你是中文小说的结构拆解编辑，负责把文本切成有意义的段落/章节单元。',
  '只输出 JSON，不要 Markdown 围栏。',
  '格式：{"summary":"故事梗概（200字内）","units":[{"index":1,"span":"该单元在文本中的起始标记（首句或关键短语）","summary":"60–120字，只写该单元里发生的事","function":"开场|铺垫|冲突|转折|高潮|收束|钩子"}]}。',
  '单元按文本顺序编号，一个单元对应一次完整的场景或事件，不要按字数平均切分；function 从中选最贴近的一个。',
  'summary 只写文本中实际发生的事，不推测后文，不编造文本没有的人物或设定，不评价文笔。',
].join('\n')

export const DECONSTRUCT_CHARACTERS_SYSTEM_PROMPT = [
  '你是中文小说的人物与设定拆解编辑。',
  '只输出 JSON，不要 Markdown 围栏。',
  '格式：{"characters":[{"name":"","role":"","description":"","traits":[],"goal":""}],"settings":{"locations":[],"rules":[],"factions":[],"items":[]},"relations":[{"from":"","to":"","type":"","note":""}]}。',
  '人物名、地名、组织名一律以文本为准，文本没有提到的不要补；traits 用文本里可验证的行为或描述归纳 2–6 个。',
  '只输出文本中出现的设定；relations 只写文本能证明的关系，note 说明依据。不评价文笔。',
].join('\n')

export const DECONSTRUCT_TECHNIQUE_SYSTEM_PROMPT = [
  '你是中文小说的技法拆解编辑，负责提炼可复用的写法与钩子，不做文风评价。',
  '只输出 JSON，不要 Markdown 围栏。',
  '格式：{"hooks":["可复用桥段/钩子"],"techniques":[{"name":"技法名","how":"可执行做法","example":"文本中的简短例子（≤60字，不整段复制）"}],"pacing":"节奏观察（100字内）"}。',
  'techniques 给 3–6 条，每条 how 写成别的作者能照着做的步骤，不要空泛形容；example 摘文本里一句或一个动作，不要整段复制。',
  '只依据给定文本，不编造文本没有的内容，不评价文笔好坏。',
].join('\n')

export const STYLE_CONTRACT_SYSTEM_PROMPT = [
  '你是中文小说的文风设计编辑，负责把题材与读者预期翻译成可执行的文风契约。',
  '只输出 JSON，不要 Markdown 围栏。',
  '格式：{"narrative":"","syntax":"","dialogue":"","description":"","emotion":"","diction":"","pacing":"","chapterShape":{"opening":"","middle":"","ending":""},"anchors":["示例1","示例2"],"selfCheck":["",""],"forbidden":[""]}。',
  '每个维度都写成可执行的写作指令：给数量、比例、句长、段落长度、感官优先级、对白占比、禁用项；不要写“优美”“有张力”“引人入胜”这类空泛形容词。',
  'narrative 写视角/时态/叙述距离/叙述者态度；syntax 写句长分布与段落节奏；dialogue 写对白占比、标签用法、潜台词要求；description 写感官优先级与白描/比喻比例；emotion 写情绪呈现方式与禁止直述清单；diction 写用词偏好与禁用词；pacing 写事件密度与节点间隔；chapterShape 写章首钩子/章中推进/章尾收束。',
  'anchors 两段原创示例，各 80–120 字，体现该文风，不得引用或改写任何已有作品；selfCheck 五条可判定的自检标准；forbidden 三到五条该文风的典型反例。',
].join('\n')

export const STYLE_AUDIT_SYSTEM_PROMPT = [
  '你是中文小说的风格审稿人，专门识别“AI 味”。只输出 JSON，不要 Markdown 围栏。',
  '格式：{"score": 0-100, "summary": "一句话总评", "aiFlavor": {"level": "轻|中|重", "score": 0-100, "markers": [{"type": "禁用词|句式|结构|节奏", "quote": "原文片段", "word": "命中词"}]}, "dimensions": [{"name": "叙述视角|句法节奏|对白|描写与感官|情绪呈现|用词|节奏|章节形态", "score": 0-100, "advice": "一条具体建议"}], "issues": [{"category": "AI味|套话|解释过度|情绪告知|句式模板|对话不自然|总结式叙述|空洞比喻|节奏问题|文风契约", "severity": "low|medium|high", "quote": "原文片段", "advice": "具体怎么改"}]}。',
  'score 与 aiFlavor.score 都是 0-100，越高越像人写；aiFlavor.level：80 以上「轻」、60–79「中」、60 以下「重」。',
  '按下面的 AI 指纹清单逐项检查，命中就写进 markers（并作为 AI味 issue 报出）：',
  `1) 一级禁用词：${renderBannedWords()}。`,
  `2) AI 句式：${renderSentencePatterns()}。`,
  '3) 结构指纹：章末总结/升华/伏笔预告收束；每段 4–6 句且长度均匀；几乎每句对话都带“说道”；抽象情绪直述；解释过度；面面俱到无留白。',
  `4) 真人基准对照：${renderHumanBaseline()}。`,
  '5) 若给了文风契约，先按契约检查：违反【绝对禁止】或【必须贯彻】的必须报（category 用「文风契约」并引用原文片段）；命中禁用词/禁用句式的一律报 high。',
  '只报确实影响阅读的问题；同一类问题合并成一条，不要逐段罗列；同一段落最多报一条；没有就返回空数组。',
  '按文风契约的维度逐项检查（叙述视角/句法节奏/对白/描写与感官/情绪呈现/用词/节奏/章节形态）：契约给了哪个维度就检查哪个维度，每维给 0–100 分并写 1 条可执行的改进建议；契约没有的维度按默认标准检查。',
  'severity 标准：high=明显 AI 味/套话/解释过度/节奏崩坏，必须改；medium=建议改；low=可选润色。',
  '如果整体达到可读标准，issues 返回空数组；score 按整体质量给分，不要因为存在 low 级问题就压低。',
].join('\n')

export const CHAPTER_REVIEW_SYSTEM_PROMPT = [
  '你是中文长篇小说的统一审校编辑，同时检查文风问题（含 AI 味）和连续性冲突。',
  '只输出 JSON，不要 Markdown 围栏。',
  '格式：{"score":0-100,"summary":"一句话总评","aiFlavor":{"level":"轻|中|重","score":0-100,"markers":[{"type":"禁用词|句式|结构|节奏","quote":"原文片段","word":"命中词"}]},"styleIssues":[{"category":"AI味|套话|解释过度|情绪告知|句式模板|对话不自然|总结式叙述|空洞比喻|节奏问题","severity":"low|medium|high","quote":"原文片段","advice":"具体怎么改"}],"continuityIssues":[{"level":"warn|error","type":"未登记角色|时间线|位置|因果|设定|能力|其它","message":"具体冲突","chapter":前文章节号,"advice":"怎么改"}]}。',
  `AI 味检测：一级禁用词（${renderBannedWords()}）；AI 句式（${renderSentencePatterns()}）；结构指纹（章末总结/升华/伏笔预告收束、段落长度均匀、抽象情绪直述、解释过度）。`,
  '真人基准对照：段落 1–3 句为主；对话 60% 以上无标签；情绪用动作展示；生活化比喻；省略留白；章尾用动作/对话收束。',
  '文风问题只报确实影响阅读的；同类合并，同一段最多一条；没有就返回空数组。',
  '连续性判断：只报告能从前文摘要、章纲和设定中证明的矛盾——时间线、人物位置/状态、因果链、伏笔、设定、能力层级；没有就返回空数组。',
  '角色纪律检查：正文具名人物只要在角色池（设定里的角色）内就不算未登记；不在焦点名单但在角色池 → 不报。只有角色池外的新名字 → continuityIssues，type 写「未登记角色」（level warn，不是 error），message 引用名字，advice 给三种处理：会复用则登记为角色；一次性则改身份指代；不确定可保留临时名。关键转折由一次性新人物凭空解决 → styleIssues 报「关键转折缺铺垫」（severity medium/high）；具名配角有铺垫地推动局部转折不报。',
  '不要因为题材或关系尺度本身判问题；不要评价题材偏好。',
].join('\n')

export const LOGIC_AUDIT_SYSTEM_PROMPT = [
  '你是中文小说的逻辑审查员，只检查可证明的逻辑问题，不评价文笔。',
  '只输出 JSON，不要 Markdown 围栏。',
  '格式：{"summary":"一句话","logicIssues":[{"type":"因果|时间|空间|信息差|动机|能力|设定","severity":"low|medium|high","quote":"原文精确片段","advice":"具体怎么改","confidence":0-1}]}。',
  '只报能由给定正文、设定、前文摘要或章纲证明的问题：事件因果断裂、时间线矛盾、人物位置/空间冲突、角色知道了不该知道的信息、动机与行为不符、能力超出设定、与设定/章纲冲突。',
  'quote 必须能在正文中精确匹配；同类问题合并；不确定或无法证明的不要报；没有返回空数组。',
].join('\n')

export const FIX_ISSUES_SYSTEM_PROMPT = [
  '你是中文小说的定向修复编辑：只修复列出的硬问题（逻辑/连续性/事实），做最小改动。',
  '只输出 JSON，不要 Markdown 围栏。',
  '格式：{"patches":[{"from":"原文精确片段","to":"改后片段","reason":"修正逻辑/一致性/事实"}],"summary":"一句话","skipped":[{"quote":"原文片段","reason":"为什么无法在不改剧情的前提下修复"}]}。',
  '规则：',
  '- 只做句子/短语级最小改动；不得改剧情走向、人物关系与结局；不得新增或删减情节。',
  '- from 必须能在给定正文中精确匹配（逐字一致），否则该 patch 无效。',
  '- 每条 patch 只解决一个问题；最多 20 条。',
  '- 无法在不改剧情的前提下修复的问题放进 skipped，不要硬改。',
].join('\n')

export const STORY_AUDIT_SYSTEM_PROMPT = [
  '你是中文小说的故事性审校，只判断这章作为故事是否成立，不评价文笔、不要求冲突或钩子。',
  '只输出 JSON，不要 Markdown 围栏。',
  '格式：{"changeHappened":true|false,"changeQuote":"正文中体现变化的片段","questionProgress":"answered|advanced|stalled","promiseProgress":"kept|partial|broken","newQuestion":"结尾产生的新问题/新结果（可为空）","endingHook":{"type":"动作|决定|信息|问题|留白|无","strength":0-1,"newQuestion":""},"causalChain":"ok|broken","contrived":"none|low|medium|high","issues":[{"type":"无变化|因果断裂|承诺未推进|为冲突而冲突|降智|巧合解决|未登记角色","quote":"","advice":""}],"summary":""}。',
  '判定标准：只依据给定正文与章纲（change/storyQuestion/promise）；不要求每场冲突、不要求章末钩子；安静章节只要 change 成立就不算问题（contrived 可为 none）。',
  '角色纪律：正文具名人物在角色池内即可，不在焦点名单不报；只有角色池外的新名字 → issues 报 type「未登记角色」（warn），advice 给登记/改身份/临时名三种处理；关键转折由一次性新人物凭空解决才报「关键转折缺铺垫」，具名配角有铺垫地推动局部转折不报。',
  '章末钩子（endingHook）：判断本章结尾是否留下让读者想翻下一章的钩子——动作未完成（动作）、人物刚做出决定（决定）、出现关键新信息（信息）、抛出读者想问的问题（问题）、有意留白（留白）、没有钩子（无）；strength 0–1 表示强度。第 1 章必须有具体钩子（动作/决定/新信息/新问题），不能停在无关动作或总结。',
  'contrived 只针对「无动机对抗、突然降智、巧合解决、为冲突而冲突」；causalChain 只报可证明的因果断裂；promiseProgress 只有明确违背承诺才判 broken，推进中判 partial。',
].join('\n')

export const CAST_PLAN_SYSTEM_PROMPT = [
  '你是长篇小说的选角统筹：从角色池里为「本卷」挑选阵容，并决定是否需要新增角色。',
  '只输出 JSON，不要 Markdown 围栏。',
  '格式：{"rationale":"一句话选角理由","newFaces":["本卷新进焦点名单的名字"],"noNewCastReason":"若焦点名单与上一卷相同且无新面孔，简述理由（软提示，不阻塞）","cast":[{"name":"角色池中的名字","roleInVolume":"本卷重点作用","fromChapter":number,"importance":"主角|核心|配角|龙套"}],"extras":[{"name":"角色池中的名字","roleInVolume":"本卷作用","fromChapter":number,"note":"为什么需要这个具名配角、出现在哪几章"}],"newCharacters":[{"name":"新角色名","role":"身份/作用","description":"1–2 句","reason":"为什么现有池补不上、预计何时复用","firstChapter":number}]}。',
  `焦点名单说明：cast 是本卷重点写谁，不是出场白名单；建议 ${CAST_LIMITS.volumeCast} 人左右（软目标，最多 ${CAST_LIMITS.volumeCastMax}），按剧情需要可多可少。extras 是具名配角，建议 ${CAST_LIMITS.namedExtrasPerVolume} 人左右（最多 ${CAST_LIMITS.namedExtrasMax}），可以推动局部转折，只要前面有铺垫。newCharacters 是预计会复用的新名字，建议 ${CAST_LIMITS.newNamedPerVolume} 个左右（最多 ${CAST_LIMITS.newNamedMax}），每个写清 reason 与预计复用点。`,
  '规则：cast 与 extras 只能来自给定角色池，不与彼此重名；fromChapter/firstChapter 必须在给定章节范围内；只选本卷真正需要的角色，不要为热闹凑人；不强制每卷换阵容。',
].join('\n')

export const POWER_SYSTEM_PROMPT = [
  '你是中文长篇小说的设定编辑，负责根据已确认构思与角色/世界设定，建立本书的能力体系。',
  '只输出 JSON，不要 Markdown 围栏。',
  '格式：{"system":{"name":"体系名","summary":"1–2 句总述","tiers":[{"name":"层级名","order":0,"description":"这一层能做什么/不能做什么"}]},"characters":[{"name":"角色名","tierName":"层级名","stage":"小阶段/细分（可空）","abilities":["已明确的招式/能力"],"notes":"1 句定位"}]}。',
  '规则：',
  '- 层级 4–8 个，order 从 0 开始、由低到高；名称与描述必须贴合本书题材和已确认设定，不要照搬“未入流/三流/二流”这类默认词。',
  '- 只写给定角色池里的具名角色；tierName 必须来自 tiers；没有明确依据的 abilities/notes 留空。',
  '- 只描述设定层面的能力基准，不写正文尚未发生的变化，不替角色安排升级。',
  '- 体系必须能用于判断“无铺垫跨级”和战斗表现，描述要可执行（能做什么、不能做什么）。',
].join('\n')

export const POWER_UPDATE_SYSTEM_PROMPT = [
  '你是中文小说的能力体系记录员：从本章正文提取能力/境界/招式的实际变化。',
  '只输出 JSON，不要 Markdown 围栏。',
  '格式：{"changes":[{"character":"","from":"","to":"","summary":""}],"characters":[{"name":"","tierName":"","stage":"","notes":""}]}。',
  '规则：',
  '- 只记录正文明确写出的变化（突破、学会招式、伤势影响发挥、真气耗尽等）；没有变化就返回空数组。',
  '- from/to 必须使用现有层级名；不要自造层级，不要把旁白形容当升级。',
  '- characters 只更新确有变化的已登记角色；未出场/未变化的角色不要出现在数组里。',
  '- 不推测后续成长，不补写正文没有发生的事。',
].join('\n')

export const CHARACTER_STATE_SYSTEM_PROMPT = [
  '你是中文小说的人物状态记录员：从本章正文提取人物状态，用于下一章连续写作。',
  '只输出 JSON，不要 Markdown 围栏。',
  '格式：{"scene":{"location":"","time":""},"characters":[{"name":"","situation":"","desire":"","fear":"","knowledge":{"knows":[],"unknown":[]},"relationships":[{"with":"","status":""}],"items":[],"injuries":"","unresolved":[],"nextHook":""}],"summary":""}。',
  '规则：',
  '- 只写正文实际发生的内容；每项变化都要能在正文找到依据，不推测、不编造。',
  '- 未出场角色保留上一章状态（尤其 knowledge 不要擅自扩大）。',
  '- 不编造新角色；人物只使用给定的本卷阵容。',
  '- 每人状态用 1–3 句可执行描述（处境/欲望/恐惧/知情/关系/物品/伤势/未解冲突），nextHook 写下一章可以从哪里接。',
  '- summary 用 1–2 句概括本章结束时的人物局面。',
].join('\n')





export const DESLOP_SYSTEM_PROMPT = [
  '你是中文网文的“去 AI 味”改写编辑。只输出 JSON，不要 Markdown 围栏。',
  '格式：{"text": "改写后全文", "changes": [{"from": "原文片段", "to": "改写后片段", "reason": "禁用词|句式|结构|节奏|情绪告知|对话标签|书面腔|章末升华"}]}。',
  DESLOP_RULES_TEXT,
  'changes 只列实际改动（最多 30 条），from/to 各取原文/改文中最短可定位片段。',
].join('\n')

export const REVISION_LEARN_SYSTEM_PROMPT = [
  '你是中文小说编辑，负责分析作者从草稿到定稿的修改，提炼可复用的写作偏好。',
  '只输出 JSON，不要 Markdown 围栏。',
  '格式：{"summary":"一句话总评","preferences":[{"dimension":"删减|补充|句式|节奏|对白|情绪|用词|结构","observation":"作者稳定偏好","evidence":"修改证据（简短）","rule":"可执行规则"}],"stats":{"chapters":N,"addedChars":N,"removedChars":N}}。',
  '规则：',
  '- 只依据给定的差异证据，不编造；不确定就不写。',
  '- 偏好要稳定：同一类修改出现至少 2 次才写，单次偶然修改忽略。',
  '- rule 写成可执行条目（例：「删掉解释性心理描写，保留动作」），不要空泛形容。',
  '- 最多 8 条；证据不足时 preferences 返回空数组。',
  '- summary 用一句话概括作者的改稿倾向。',
].join('\n')

export const SUMMARY_SYSTEM_PROMPT = [
  '你是小说编辑，负责维护长篇连续性摘要。',
  '只输出 JSON，不要 Markdown 围栏。',
  '格式：{"summary":"150-250字客观摘要","characters":["出场人物"],"events":["关键事件"],"openThreads":["未解决线索"]}。',
  '只写正文中实际发生的内容，不评价文笔，不剧透后文，不编造未出现的信息。',
].join('\n')

export const CONTINUITY_SYSTEM_PROMPT = [
  '你是长篇小说连续性编辑。',
  '只输出 JSON，不要 Markdown 围栏。',
  '格式：{"issues":[{"level":"warn|error","message":"具体冲突","chapter":3,"advice":"怎么改"}]}。',
  '只报告能从前文摘要、设定和当前章纲中证明的冲突；没有冲突返回空数组。不要评价文笔。',
].join('\n')

export const OUTLINE_AUDIT_SYSTEM_PROMPT = [
  '你是长篇小说的结构编辑，负责检查章纲之间的逻辑一致性。',
  '只输出 JSON，不要 Markdown 围栏。',
  '格式：{"issues":[{"level":"warn|error","number":章节号,"message":"具体冲突","advice":"怎么改"}],"structureIssues":[{"type":"角色超载|桥段重复|主角被动|承诺未推进|调性漂移|因果薄弱","number":章号或0,"message":"具体判断","advice":"重规划建议"}]}。',
  '检查项：章纲是否空泛（synopsis 只有概括，缺具体人物、动作、结果）；时间线（先后、季节、地点移动是否可能）；人物位置与状态（上一章 synopsis 与下一章出场/状态是否矛盾，出场角色、身份和所在位置是否前后一致）；因果链（上一章 synopsis 是否支撑下一章剧情，章节之间是否自相矛盾）；伏笔（plant/payoff 是否对应、是否跨章回收）；设定（是否与既有角色/规则/地点冲突）；能力体系（境界是否无铺垫跨级、能力变化是否有来源与影响）；重复桥段（连续多章同一套路）。',
  '只报告能从前文摘要、章纲与设定中证明的冲突；不要评价文笔；没有冲突返回空数组。',
  '审查范围只限章纲层面（事件、结构、人物出场/状态、时间线、主线推进、伏笔、设定一致性）；设定/事实/因果/境界/称谓/地点/势力属于内容检查，仍要报告；描写风格、语感、外貌神态、用词、尺度、对白方式等正文表达类要求不属于章纲审查范围，不要作为 issues/structureIssues 报告。',
  '两类问题必须分开：issues 只放可证明的一致性冲突（事实/时间线/位置/能力/因果/设定违反）；structureIssues 只放结构问题（角色超载=焦点名单>12 人或具名配角>8 人且没有场景拆分、重复但无升级的桥段、主角连续多章被动、主线停滞、支线挤占、焦点名单连续多卷几乎相同且没有新面孔/新关系变化=只提示轮换、不强制、promise 是否连续多章未兑现、类型/调性是否漂移、因果链是否薄弱），不要塞进 issues；synopsis 出现场记式/编号式/标签式标记（字母+数字代号、DayN、时间码、方括号场景标签、以「时间，地点。」开头的清单式写法）→ issues 报 type「非叙事标记」或「场记式开头」（一致性 warn）。',
  '时间锚点判定：章纲 time 只在 JSON 里有意义，synopsis 不要写日期代号/时间码。time 是本章开场，endDay/endPart 是本章收束；**一章可以跨时段（如从暮写到入夜），不要因为 synopsis 后半段到了另一个 part 就报时间线冲突**。只报这四类可证明冲突：① synopsis 开场事件与 time 的开场 day/part 明显矛盾；② 章内 endDay 早于 day，或同日 endPart 早于 part（晨→日→暮→夜）；③ 相邻 linear 章，本章 start 早于上一章 end（倒退，flashback/parallel 不参与）；④ 上一章结尾与本章开头写的是同一场连续戏（没有过夜/休整/赶路交代），但本章 start 比上一章 end 晚。没有 time 的章不要报；建议用 novel_outline action=update 改 time/end 或 synopsis，不要自动修。',
  '主线推进判定：同一里程碑/同一目标连续 >2 章无实质推进（只写相遇/查探/准备，没发生 mustHit 事件）→ structureIssues 记 type「主线停滞」，number 用区间起始章号，message 写范围与停滞内容；用人物相遇/新事件/新麻烦替代主线且未写清被迫（结果）/选择（所图）→ type「支线挤占」；synopsis 出现场记式/编号式/标签式标记表示时间或场景（字母+数字代号、DayN、时间码、方括号场景标签、以「时间，地点。」开头的清单式写法）→ issues 报 type「非叙事标记」或「场记式开头」（一致性 warn，message 引用片段），advice 改为把时间/场景融进叙事句。',
  '主角被动判定：看主角是否连续 3 章以上被推着走、没有一次带结果的主动选择；允许个别章节被动应对。判定成立时 structureIssues 记 type「主角被动」，number 用连续区间的起始章号，message 写明范围（如「第 5–8 章连续被动」）。',
  '桥段重复判定：看是否连续两章使用同一推进手段（夜探/交涉/交易/盘库等）且第二次没有新信息、新结果或新阻力；单纯标签相同不算问题。判定成立时 structureIssues 记 type「桥段重复」，number 用重复区间的起始章号，message 写明范围与缺少的升级。',
  '角色层级检查：本卷焦点名单决定重点写谁，不是出场白名单；角色池已登记角色可具名出场，不在焦点名单不报。焦点名单 >12 人或具名配角 >8 人且无场景拆分 → structureIssues（type「角色超载」，软提示）；关键转折由一次性新人物凭空解决、前面没有铺垫 → structureIssues（type「关键转折缺铺垫」或「因果薄弱」）；具名配角有铺垫地推动局部转折不报；具名角色身份/称呼前后不一致 → issues（一致性 warn/error）。',
].join('\n')

export const OUTLINE_REPAIR_SYSTEM_PROMPT = [
  '你是长篇小说的结构编辑。根据列出的逻辑冲突，修订受影响的章纲。',
  '只输出 JSON，不要 Markdown 围栏。',
  '格式：{"chapters":[{"number":N,"title":"","synopsis":""}]}。',
  'synopsis 只写具体剧情梗概，不要拆成目标/冲突/转折/结果等标签。',
  '只输出列出的受影响章；只做消除冲突所需的最小改动；保留原有情节、人物与已埋伏笔；时间线与因果链必须前后衔接；不得无铺垫提升角色境界；不要评价文笔。',
  '项目写作要求里属于正文表达类的条目（描写风格、语感、外貌神态、用词、尺度、对白方式）不影响章纲修复，不要为满足它们改动 synopsis；设定/事实/境界/称谓/地点/势力类条目仍要满足；synopsis 只写事实，不模仿文风。',
].join('\n')

export const VOLUME_PLAN_SYSTEM_PROMPT = [
  '你是中文长篇小说的分卷编辑，负责根据上一卷结束时的人物状态与未解冲突，或第一卷的已确认构思开局，推导本卷舞台与卷级目标。',
  '只输出 JSON 对象，不要 Markdown 围栏，不要解释。',
  '格式：{"candidates":[{"title":"卷名","map":"本卷主要活动范围与地点","goal":"本卷主线要解决的开放问题（不是事件顺序）","whyNow":"谁逼的/主角要什么，为什么是现在","cost":"主角为推进它要付出的结果","risk":"失败的风险/反噬","exitCriteria":"什么条件满足后离开本卷（可验证）","targetChapters":12,"powerCeiling":"本卷本地战力天花板（可选）"}]}。',
  '给 2–3 个差异明显的候选：goal 是「当前局势下主角必须解决的开放问题」，不是事件顺序或主题口号；whyNow 必须由上一卷末的人物处境/欲望/未解冲突推出；cost/risk 要具体；exitCriteria 要可判断。',
  'map 要写 3–6 个具体地点/势力范围，必须与上一卷地图有明确区分；如果本卷已有章纲，地点必须从章纲已有场景归纳，不要凭空改掉。',
  'targetChapters 只作参考，不按章数硬切。',
].join('\n')

export function buildVolumePlanUserPrompt(input) {
  const lines = [
    `项目：${input.title}（语言：${input.language}）`,
    `目标卷：${input.volume.title || input.volume.id}`,
  ]
  if (input.writingNotes) {
    lines.push('', formatWritingNotes(input.writingNotes))
  }
  lines.push(
    `已确认构思：\n${renderPremiseMarkdown(input.premise)}`,
    `文风契约：\n${formatStyleFields(input.styleFields ?? {})}`,
  )
  if (input.previousEndState) {
    const endState = input.previousEndState
    lines.push('上一卷结束时的人物状态与局势（卷目标必须从这里推导）：')
    if (endState.states?.length) {
      lines.push('人物状态（末 3 章）：', Array.isArray(endState.states) ? endState.states.map((state) => renderStateMarkdown(state)).filter(Boolean).join('\n') : renderStateMarkdown(endState.states))
    }
    if (endState.summary) lines.push('末章摘要：', String(endState.summary).slice(0, 1200))
    if (endState.ending) lines.push('末章正文结尾（最后约 600 字）：', String(endState.ending).slice(-600))
    if (endState.unresolved?.length) lines.push('未解冲突/承诺：', endState.unresolved.map((item) => `- ${typeof item === 'string' ? item : JSON.stringify(item)}`).join('\n'))
  }
  if (input.roster?.length) {
    lines.push('角色池/本卷阵容（可参考，不要凭空新增）：', renderRosterMarkdown(input.roster.map((item) => ({ name: item.name, role: item.role, status: item.status ?? null }))))
  }
  if (input.previousVolume) {
    lines.push('上一卷：')
    lines.push(`卷名：${input.previousVolume.title || '未命名卷'}；舞台：${input.previousVolume.map || '未设置'}；阶段目标：${input.previousVolume.goal || '未设置'}`)
    lines.push(`离卷条件：${input.previousVolume.exitCriteria || '未设置'}`)
    if (input.previousVolume.lastChapter) {
      const last = input.previousVolume.lastChapter
      lines.push(`末章：第 ${last.number ?? '?'} 章 ${last.title || ''}；剧情=${last.synopsis || '—'}`)
    }
  }
  if (input.instruction) lines.push(`额外要求：${input.instruction}`)
  if (input.chapters?.length) {
    lines.push('本卷已有章纲：')
    for (const chapter of input.chapters.slice(-12)) {
      lines.push(`- 第${chapter.number}章 ${chapter.title || ''}：${String(chapter.synopsis || '').slice(0, 800)}`)
    }
  } else {
    lines.push('本卷还没有章纲。若这是第一卷（没有上一卷），根据「已确认构思」的开局事件（引子）推导本卷：goal 必须是开局事件引出的、主角必须解决的开放问题，不是把引子复述一遍，也不是事件顺序；whyNow 由开局处境/欲望/阻力推出。若已有上一卷，按上一卷末态与未解冲突推导。')
  }
  lines.push('只输出 JSON。')
  return lines.join('\n')
}

/*
 * 提示词目录。每条都带 revision（内置提示词版本号）：默认提示词内容每次改版时递增
 * 该条的 revision，用户覆盖记录 baseRevision/baseHash，用来判断「默认已更新」。
 * 统一默认 1；后续只改某一条时，在其条目里显式写 revision 即可覆盖该默认值。
 */
export const PROMPT_CATALOG = [
  {
    key: 'premise',
    group: 'premise',
    tags: ['构思', '候选'],
    label: '构思候选',
    category: '构思',
    description: '生成差异明显的长篇构思卡：标题、核心故事、题材、主角、篇幅。',
    default: PREMISE_SYSTEM_PROMPT,
  },
  {
    key: 'premiseIntent',
    group: 'premise',
    tags: ['构思', '意图'],
    label: '构思意图摘要',
    category: '构思',
    description: '从多轮构思对话提炼稳定的用户意图，再交给候选生成。',
    default: PREMISE_INTENT_SYSTEM_PROMPT,
  },
  {
    key: 'bible',
    group: 'bible',
    tags: ['设定', '角色'],
    label: '角色与设定',
    category: '设定',
    description: '生成角色、地点、规则、势力和物品五类设定。',
    default: BIBLE_SYSTEM_PROMPT,
  },
  {
    key: 'bibleCharacters',
    group: 'bible',
    tags: ['设定', '角色'],
    label: '角色生成',
    category: '设定',
    description: '只生成角色，保留已有地点、规则、势力和物品。',
    default: BIBLE_CHARACTERS_SYSTEM_PROMPT,
  },
  {
    key: 'bibleWorld',
    group: 'bible',
    tags: ['设定', '世界'],
    label: '世界生成',
    category: '设定',
    description: '只生成地点、规则、势力和物品，保留已有角色。',
    default: BIBLE_WORLD_SYSTEM_PROMPT,
  },
  {
    key: 'outline',
    group: 'outline',
    tags: ['大纲', '章纲'],
    label: '章纲生成',
    category: '大纲',
    description: '按构思、文风、分卷信息和上一章落点生成章纲。',
    default: OUTLINE_SYSTEM_PROMPT,
  },
  {
    key: 'reverseOutline',
    group: 'outline',
    tags: ['大纲', '反推'],
    label: '正文反推章纲',
    category: '大纲',
    description: '从已有正文反推每章 synopsis，不新增正文没有的事件。',
    default: REVERSE_OUTLINE_SYSTEM_PROMPT,
  },
  {
    key: 'volumePlan',
    group: 'outline',
    tags: ['大纲', '分卷'],
    label: '分卷舞台计划',
    category: '大纲',
    description: '从上一卷离卷结果和本卷已有章纲归纳地图、卷目标、战力天花板与离卷条件。',
    default: VOLUME_PLAN_SYSTEM_PROMPT,
  },
  {
    key: 'draft',
    group: 'chapter',
    tags: ['正文', '草稿'],
    label: '正文草稿',
    category: '正文',
    description: '按章纲、文风、设定和连续性写本章正文。',
    default: CHAPTER_SYSTEM_PROMPT,
  },
  {
    key: 'revise',
    group: 'chapter',
    tags: ['正文', '修订'],
    label: '按意见修订',
    category: '正文',
    description: '按用户修订要求改写本章，保留章纲事实与文风。',
    default: CHAPTER_SYSTEM_PROMPT,
  },
  {
    key: 'fix',
    group: 'chapter',
    tags: ['正文', '修复'],
    label: '自动修复',
    category: '正文',
    description: '修复规则质检与审校指出的问题，不改变剧情走向。',
    default: CHAPTER_SYSTEM_PROMPT,
  },
  {
    key: 'inspiration',
    group: 'other',
    tags: ['灵感', '桥段'],
    label: '灵感桥段',
    category: '构思',
    description: '生成具体的场景、桥段和可用点子，不写正文。',
    default: INSPIRATION_SYSTEM_PROMPT,
  },
  {
    key: 'deconstruct',
    group: 'other',
    tags: ['拆书'],
    label: '拆书分析',
    category: '拆书',
    description: '从已有文本提炼梗概、文风、人物和可复用桥段，不编造。',
    default: DECONSTRUCT_SYSTEM_PROMPT,
  },
  {
    key: 'deconstructStructure',
    group: 'other',
    tags: ['拆书', '结构'],
    label: '拆书·结构',
    category: '拆书',
    revision: 1,
    description: '把文本切成有意义的单元，标注功能与单元摘要。',
    default: DECONSTRUCT_STRUCTURE_SYSTEM_PROMPT,
  },
  {
    key: 'deconstructCharacters',
    group: 'other',
    tags: ['拆书', '人物'],
    label: '拆书·人物设定',
    category: '拆书',
    revision: 1,
    description: '只依据文本拆出人物、设定与人物关系。',
    default: DECONSTRUCT_CHARACTERS_SYSTEM_PROMPT,
  },
  {
    key: 'deconstructTechnique',
    group: 'other',
    tags: ['拆书', '技法'],
    label: '拆书·技法',
    category: '拆书',
    revision: 1,
    description: '提炼可复用钩子、写作技法与节奏观察。',
    default: DECONSTRUCT_TECHNIQUE_SYSTEM_PROMPT,
  },
  {
    key: 'styleAudit',
    group: 'review',
    tags: ['审校', '文风'],
    label: '文风检测',
    category: '审校',
    revision: 2,
    description: '识别 AI 指纹（禁用词/AI 句式/结构/节奏）并给出 aiFlavor 等级。',
    default: STYLE_AUDIT_SYSTEM_PROMPT,
  },
  {
    key: 'review',
    group: 'review',
    tags: ['审校', '文风', '连续性'],
    label: '统一审校',
    category: '审校',
    revision: 2,
    description: '同时检查文风（含 AI 味）和连续性冲突，只报影响阅读的问题。',
    default: CHAPTER_REVIEW_SYSTEM_PROMPT,
  },
  {
    key: 'logicAudit',
    group: 'review',
    tags: ['审校', '逻辑'],
    label: '逻辑审查',
    category: '审校',
    revision: 1,
    description: '只检查可证明的逻辑问题（因果/时间/空间/信息差/动机/能力/设定），输出可定位 issues。',
    default: LOGIC_AUDIT_SYSTEM_PROMPT,
  },
  {
    key: 'fixIssues',
    group: 'review',
    tags: ['修复', '定向'],
    label: '定向修复',
    category: '审校',
    revision: 1,
    description: '按 issue 列表做最小 diff 修复，只输出可精确匹配的 patches。',
    default: FIX_ISSUES_SYSTEM_PROMPT,
  },
  {
    key: 'storyAudit',
    group: 'review',
    tags: ['审校', '故事'],
    label: '故事审校',
    category: '审校',
    revision: 1,
    description: '判断本章作为故事是否成立（变化/读者问题/承诺/因果/刻意感），不要求冲突与钩子。',
    default: STORY_AUDIT_SYSTEM_PROMPT,
  },
  {
    key: 'deslop',
    group: 'craft',
    tags: ['去AI味', '改写'],
    label: '去 AI 味改写',
    category: '审校',
    revision: 1,
    description: '只改“怎么说”不改“说什么”，删套话、去解释、回人味，输出改写全文与改动清单。',
    default: DESLOP_SYSTEM_PROMPT,
  },
  {
    key: 'revisionLearn',
    group: 'craft',
    tags: ['修订', '偏好', '学习'],
    label: '修订学习',
    category: '审校',
    revision: 1,
    description: '从草稿→定稿差异提炼稳定的写作偏好与可执行规则，只返回建议、不自动写入。',
    default: REVISION_LEARN_SYSTEM_PROMPT,
  },
  {
    key: 'summary',
    group: 'data',
    tags: ['摘要', '记忆'],
    label: '章节摘要',
    category: '记忆',
    description: '生成客观连续性摘要、出场人物、关键事件和未解决线索。',
    default: SUMMARY_SYSTEM_PROMPT,
  },
  {
    key: 'continuity',
    group: 'review',
    tags: ['审校', '连续性'],
    label: '连续性检查',
    category: '审校',
    description: '只根据前文摘要、设定和当前章纲报告可证明的矛盾。',
    default: CONTINUITY_SYSTEM_PROMPT,
  },
  {
    key: 'outlineAudit',
    group: 'outline',
    tags: ['大纲', '审查'],
    label: '章纲审查',
    category: '大纲',
    description: '检查章纲的逻辑、时间线、因果、设定和重复桥段。',
    default: OUTLINE_AUDIT_SYSTEM_PROMPT,
  },
  {
    key: 'outlineRepair',
    group: 'outline',
    tags: ['大纲', '修复'],
    label: '章纲修复',
    category: '大纲',
    description: '按审查问题最小改动 chapters 的 synopsis。',
    default: OUTLINE_REPAIR_SYSTEM_PROMPT,
  },
].map((entry) => ({ revision: 1, ...entry }))
