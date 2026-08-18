/* ============================================================
   中英双语文案
   ============================================================ */
var TEXT = {

/* ═══════════════════ 中文 ═══════════════════ */
zh: {

  ui: {
    brand: "命理 · Fate Reading",
    heroEyebrow: "八字命理 · The Four Pillars of Destiny",
    heroTitle: "知命而行",
    heroSub: "以出生年月日时排定四柱，观五行流转，明进退得失。",
    formTitle: "输入出生信息",
    fYear: "年", fMonth: "月", fDay: "日", fHour: "时辰", fMinute: "分钟",
    formNote: "按北京时间（UTC+8）排盘；23:00 后按次日计。",
    submit: "排 盘",
    errDate: "请输入有效的日期。",
    chartTitle: "命盘",
    lockedTitle: "解锁完整解读",
    lockedDesc: "性格 · 事业 · 感情 · 财运 · 幸运指南 · 今日与本周运势",
    priceNote: "US $1.00 · 一次解锁，永久查看",
    unlockedNote: "已解锁 ✓",
    paypalMissing: "在线支付功能正在开通中，请稍后再来。",
    sPersonality: "性 格",
    sCareer: "事 业",
    sLove: "感 情",
    sWealth: "财 运",
    sLucky: "幸运指南",
    sDaily: "今日运势",
    sWeekly: "本周运势",
    disclaimer: "以上内容基于传统命理学说整理，仅供参考与娱乐，请理性看待。",
    footerSub: "排盘说明：节气交节时刻前后数分钟内出生者，月柱判定可能有出入。",
    pillarNames: ["年柱", "月柱", "日柱", "时柱"],
    pillarKey: { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" },
    zodiac: "生肖",
    dayMaster: "日主",
    dayMasterOf: "，五行属",
    nayin: "纳音",
    elemStrength: "五行分布",
    elemWood: "木", elemFire: "火", elemEarth: "土", elemMetal: "金", elemWater: "水",
    luckyMark: "吉",
    strengthStrong: "偏旺", strengthWeak: "偏弱", strengthEven: "中和",
    unknownHour: "时辰不详（按子时计）",
    hourOptions: [
      "子时 23:00–00:59", "丑时 01:00–02:59", "寅时 03:00–04:59",
      "卯时 05:00–06:59", "辰时 07:00–08:59", "巳时 09:00–10:59",
      "午时 11:00–12:59", "未时 13:00–14:59", "申时 15:00–16:59",
      "酉时 17:00–18:59", "戌时 19:00–20:59", "亥时 21:00–22:59"
    ],
    cangLabel: "藏",
    luckyColors: "幸运颜色",
    luckyNumbers: "幸运数字",
    luckyDirections: "幸运方位",
    luckyIndustries: "适合领域",
    luckyElementTitle: "你的喜用五行",
    luckyElementOf: "命局五行以缺者为主，你的喜用五行是：",
    dailyGood: "宜", dailyBad: "忌",
    chartOf: "的命盘"
  },

  dm: {
    jia: {
      name: "甲木",
      personality: "甲木为参天大树，生性正直挺拔，有担当、讲原则，遇事不轻易低头。外表沉稳，内心却有凌云之志，认定的事会一步一个脚印做到底。",
      career: "事业上适合做长期耕耘的领域——教育、文化、管理、公共事业皆可成就。起步或慢，但根基扎实，厚积薄发。忌与人争一时短长，宜以格局取胜。",
      wealth: "财运随根基而来，不喜投机取巧。正财稳健，偏财需以长线眼光经营，不动产与长期投资比短线进出更适合你。",
      love: "感情中重承诺、不善甜言蜜语，行动多于言语。伴侣若懂你的付出，则家宅安宁；你亦需学会把压力说出来，勿独自硬扛。"
    },
    yi: {
      name: "乙木",
      personality: "乙木如藤萝花草，柔韧而灵活，适应力极强。心思细腻，善解人意，能在复杂环境中周旋自如，以柔克刚是你与生俱来的本事。",
      career: "适合需要协调、美感与创意的行业——设计、艺术、公关、教育、传媒皆能游刃有余。你善于借助平台与他人之力成长，宜与人合作，不宜单打独斗。",
      wealth: "财路多而散，常有小财入账，贵在聚沙成塔。与人合伙、做中间角色、经营人脉，都比硬拼资历更来财。",
      love: "感情细腻敏感，易为细节所动，也易为小事所伤。你需要的是一位懂你情绪的伴侣；学会直接表达需求，关系会更顺畅。"
    },
    bing: {
      name: "丙火",
      personality: "丙火为太阳，热情明朗，坦荡大方，走到哪里都自带光热。你乐于分享、极富感染力，天生适合站在人前，但有时也因过于直接而灼伤身边人。",
      career: "适合舞台型、外向型事业——演讲、品牌、市场、传媒、演艺、互联网皆可大放异彩。你的事业心强，越被看见越有力量，宜趁势而上，忌久居人下压抑天性。",
      wealth: "财运大开大合，来财快、花销也快。你天生有赚钱的魄力，但需配一位细心的管账人；风光时多留余粮，方是长久之计。",
      love: "感情炽热真诚，爱就全力投入，但需防三分钟热度与脾气误伤。找到能与你比肩同行、又包容你锋芒的人，最为圆满。"
    },
    ding: {
      name: "丁火",
      personality: "丁火如灯烛之光，温和内敛，却能在暗处照亮人心。你细腻敏锐，洞察力强，做事专注而有分寸，看似低调，实则是身边人最信赖的依靠。",
      career: "适合精细、专注、有深度的领域——研究、写作、医养、手工艺、技术皆宜。你不必与人争锋芒，把一件事做到极致，自有人识得你的价值。",
      wealth: "财运细水长流，宜积少成多。偏财方面常有意外小惊喜，但不宜大额投机。稳健理财、长期持有，与你的性子最合。",
      love: "感情内敛而深情，不轻易表露，一旦认定便是细水长流的守护。你需要的伴侣，是能看穿你沉默、珍惜你温柔的人。"
    },
    wu: {
      name: "戊土",
      personality: "戊土如高山厚土，稳重可靠，宽厚包容，是朋友眼中\"靠得住\"的存在。你重信守诺，言出必行，认准方向便如山岳不移，只是有时稍显固执。",
      career: "适合需要信任与积累的事业——金融、地产、工程、管理、公职皆宜。你是团队里的定海神针，升迁或许不快，但每一步都扎实；中年之后地位渐固。",
      wealth: "财运以稳为主，不动产、储蓄、长期资产与你气场相合。投机之道于你多劳少得，不如把时间交给复利。",
      love: "感情踏实专一，不擅浪漫却极其可靠。你习惯用\"照顾\"代替\"表白\"，记得偶尔说出口——对方需要听见。"
    },
    ji: {
      name: "己土",
      personality: "己土如田园沃土，温和滋养，最懂成全他人。你包容务实，善于经营细节与人情，是优秀的培育者与协调者，但有时过于迁就而委屈自己。",
      career: "适合服务、培育与资源整合型工作——教育、医养、餐饮、供应链、客户服务皆宜。你擅长把琐碎的事做漂亮，团队因你而运转顺畅。",
      wealth: "财运来自积累与口碑，人脉即财脉。你的钱常常是\"细账\"算出来的，记账、规划、按部就班，最是聚财。",
      love: "感情中是付出型人格，习惯照顾对方，也需要被看见和回馈。选择懂得感恩的伴侣，你会过得舒展很多。"
    },
    geng: {
      name: "庚金",
      personality: "庚金如刀剑钢铁，果决刚毅，重义气、讲效率，行事雷厉风行。你不喜拖泥带水，敢于直面冲突，是天然的开拓者，但锋芒过露时易招是非。",
      career: "适合攻坚型、竞争型事业——法律、军警、机械、金融、创业皆可成器。你天生是\"破局\"的人，环境越有挑战，你越能脱颖而出。",
      wealth: "财运与魄力成正比，敢拼就有收获，但切忌孤注一掷。你的钱适合\"快攻快守\"，赚到之后及时落袋，置换成稳当资产。",
      love: "感情直接坦率，爱憎分明，认定便全力守护。你需要的伴侣要么比你强，要么足够包容你的锐气；柔能克刚，温柔恰是你的良配。"
    },
    xin: {
      name: "辛金",
      personality: "辛金如珠宝美玉，精致讲究，审美敏锐，自尊心强。你外柔内刚，对自己和身边事物都有高标准，宁缺毋滥是刻在骨子里的信条。",
      career: "适合精致、专业、高附加值的领域——珠宝、设计、医美、法律、咨询、精品行业皆宜。你靠\"专业度\"立足，口碑与格调是你最值钱的资产。",
      wealth: "财运讲究一个\"贵\"字，不在于量而在于质。你适合走高端路线、做精品生意，宁做小而美，不做大而糙。投资亦然：重质不重量。",
      love: "感情宁缺毋滥，眼光颇高，一旦动心便极认真。你需要的是与你品味相投、懂你骄傲的人；放下一点完美主义，幸福会更快到来。"
    },
    ren: {
      name: "壬水",
      personality: "壬水如江河奔流，聪明大气，思维开阔，志向远大。你天生不安于一隅，喜欢变化与远行，朋友遍天下，但心也易如流水难安定。",
      career: "适合流动、跨界、大格局的领域——贸易、物流、传媒、互联网、航海旅行皆宜。你越走动越有机遇，困守一地的日子会消耗你的灵气。",
      wealth: "财运如潮水有涨有落，大开大合。你的钱来自\"流动\"——信息差、跨地域、跨行业的连接都是财路。留三分底仓，潮退时便不慌。",
      love: "感情浪漫多情，对精神共鸣的需求远胜物质。你怕被束缚，却又渴望懂你的人；给对方确定的承诺，是你一生的功课。"
    },
    gui: {
      name: "癸水",
      personality: "癸水如雨露甘霖，聪慧细腻，直觉敏锐，润物无声。你观察入微，情感丰富，善于以柔取胜，是人群中最安静却最有分量的人。",
      career: "适合走心、走脑的领域——心理、教育、研究、艺术、医养皆宜。你不适合喧嚣，安安静静深耕一处，反而成大器。",
      wealth: "财运如露水，看似微小却能渗透万物。你适合细水长流的积累与\"知识变现\"——凭专业与洞察赚钱，最是稳当。",
      love: "感情深藏于心，含蓄而绵长，爱上一个人便甘愿默默付出。你需要的伴侣，是能读懂你细腻心思、护你周全的人。"
    }
  },

  balance: {
    woodStrong: "命局木气旺盛，主仁善固执，有时过于理想化。行事宜多一点变通，身体上注意肝胆与筋络。",
    woodWeak: "命局木气不足，仁善之心有余而决断稍欠。多与自然亲近、坚持运动，有助于提振精神。",
    fireStrong: "火气旺盛，热情有余、耐性稍欠，性子偏急。宜培养静功，遇事先缓三分，注意心与眼。",
    fireWeak: "火气偏弱，活力与自信需后天点燃。多晒太阳、常处明亮温暖之所，于你大有裨益。",
    earthStrong: "土气厚重，稳重有余、变通不足，思虑偏多。宜多走动、多尝试新事物，注意脾胃。",
    earthWeak: "土气偏弱，根基感稍欠，易为琐事分心。规律作息、饮食有节，是补土之上策。",
    metalStrong: "金气刚强，果决有余、温和稍欠，易给人距离感。多表达感受、亲近山水，可养圆融之气。",
    metalWeak: "金气偏弱，决断力与原则性需有意培养。遇事立个小规矩、及时做决定，渐成习惯。",
    waterStrong: "水气灵动，聪明有余、定力稍欠，思虑如潮。宜以计划约束自己，注意肾与耳。",
    waterWeak: "水气偏弱，智慧需借静生。多读书、早睡养神，常临水而居或听水声，皆可补益。"
  },

  lucky: {
    wood: {
      colors: "绿、青、翠色",
      numbers: "3、8",
      directions: "东方",
      industries: "教育、文化、出版、医疗健康、园林花木、服饰",
      advice: "多植绿植，家中与办公处常置木制品；晨起朝东散步，皆有助气运。"
    },
    fire: {
      colors: "红、紫、橙",
      numbers: "2、7",
      directions: "南方",
      industries: "传媒、能源、餐饮、美业、互联网、演艺",
      advice: "常处明亮之处，佩戴暖色饰品；重要事宜宜安排在上午进行。"
    },
    earth: {
      colors: "黄、棕、米色",
      numbers: "5、10",
      directions: "本地及中部、西南、东北",
      industries: "地产、建筑、农业、仓储、陶瓷",
      advice: "起居有常、饮食有节；多亲近土地与山野，脚步稳则运自稳。"
    },
    metal: {
      colors: "白、金、银",
      numbers: "4、9",
      directions: "西方",
      industries: "金融、法律、机械、珠宝、医疗器具",
      advice: "佩戴金属饰品，居所常通风；多与行事果断之人同行。"
    },
    water: {
      colors: "黑、蓝、灰",
      numbers: "1、6",
      directions: "北方",
      industries: "物流、贸易、旅游、水产、咨询",
      advice: "常饮温水，多临水而行；出行与计划宜保持灵活，顺势而为。"
    }
  },

  daily: {
    tones: [
      "今日干支与你命局相合相生，诸事顺遂。宜把握机会、主动出击，所谋之事易得贵人相助。",
      "今日气场平和，按部就班即可有小成。与人合作，较独力行事更易成事。",
      "今日运势平平，宜守不宜攻。重要决定不妨缓一缓，先处理手头积压的小事。",
      "今日气场略有冲克，宜低调行事、谨言慎行。投资签约之事，多留一个心眼。",
      "今日与命局相冲，诸事宜缓。少做重大决定，避免口舌之争，静守为上。"
    ],
    relations: {
      "0": "今日与你比劫相遇，适合结伴同行、借助朋友之力，但聚会花销需有所节制。",
      "1": "今日食伤生发，表达欲与创意上佳，适合写作、提案与展示自我。",
      "2": "今日财星照临，或有进账与机会上门，宜务实把握，忌贪多求快。",
      "3": "今日官杀临身，压力与责任略重，注意与上级长辈的沟通方式。",
      "4": "今日印星生扶，宜学习进修、向内沉淀，读书静思最是有益。"
    },
    clash: "今日与你的命局地支相冲，出行注意安全，重要约定尽量改期。",
    harmony: "今日与你的命局地支相合，人际和顺，适合促成合作、修复关系。"
  },

  weekly: {
    good: "本周整体气场与命局相合，诸事渐入佳境。宜把拖了很久的事提上日程，本周适合推进计划、争取机会。",
    even: "本周运势平稳，有起有伏但无大碍。宜稳扎稳打，把精力放在既定的计划上，勿轻易改动方向。",
    caution: "本周气场与命局略有冲克，宜以守为主。多休息、少决策，避免与人争执；周末运势回稳，可小聚散心。"
  }
},

/* ═══════════════════ English ═══════════════════ */
en: {

  ui: {
    brand: "命理 · Fate Reading",
    heroEyebrow: "八字命理 · The Four Pillars of Destiny",
    heroTitle: "Know the Way, Walk the Way",
    heroSub: "Your birth date and hour set the Four Pillars. Read the flow of the Five Elements, and know when to advance and when to hold.",
    formTitle: "Enter Your Birth Details",
    fYear: "Year", fMonth: "Month", fDay: "Day", fHour: "Hour", fMinute: "Minute",
    formNote: "Chart is cast in Beijing time (UTC+8). Hours after 23:00 count as the next day.",
    submit: "Cast My Chart",
    errDate: "Please enter a valid date.",
    chartTitle: "Your Chart",
    lockedTitle: "Unlock the Full Reading",
    lockedDesc: "Personality · Career · Love · Wealth · Lucky Guide · Today & This Week",
    priceNote: "US $1.00 · One-time unlock, yours forever",
    unlockedNote: "Unlocked ✓",
    paypalMissing: "Online payment is being set up. Please check back soon.",
    sPersonality: "Personality",
    sCareer: "Career",
    sLove: "Love",
    sWealth: "Wealth",
    sLucky: "Lucky Guide",
    sDaily: "Today's Fortune",
    sWeekly: "This Week",
    disclaimer: "This reading is based on traditional Chinese metaphysics and is for entertainment and reflection only.",
    footerSub: "Note: for births within minutes of a solar-term boundary, the month pillar may vary slightly.",
    pillarNames: ["Year Pillar", "Month Pillar", "Day Pillar", "Hour Pillar"],
    pillarKey: { year: "Year Pillar", month: "Month Pillar", day: "Day Pillar", hour: "Hour Pillar" },
    zodiac: "Zodiac",
    dayMaster: "Day Master",
    dayMasterOf: ", of the ",
    nayin: "Nayin",
    elemStrength: "Five Elements",
    elemWood: "Wood", elemFire: "Fire", elemEarth: "Earth", elemMetal: "Metal", elemWater: "Water",
    luckyMark: "Lucky",
    strengthStrong: "strong", strengthWeak: "weak", strengthEven: "balanced",
    unknownHour: "Hour unknown (counted as Zi hour)",
    hourOptions: [
      "Zi hour · 23:00–00:59", "Chou hour · 01:00–02:59", "Yin hour · 03:00–04:59",
      "Mao hour · 05:00–06:59", "Chen hour · 07:00–08:59", "Si hour · 09:00–10:59",
      "Wu hour · 11:00–12:59", "Wei hour · 13:00–14:59", "Shen hour · 15:00–16:59",
      "You hour · 17:00–18:59", "Xu hour · 19:00–20:59", "Hai hour · 21:00–22:59"
    ],
    cangLabel: "Hidden",
    luckyColors: "Lucky Colors",
    luckyNumbers: "Lucky Numbers",
    luckyDirections: "Lucky Directions",
    luckyIndustries: "Favorable Fields",
    luckyElementTitle: "Your Favorable Element",
    luckyElementOf: "Your chart favors the element that is least present — for you, that is:",
    dailyGood: "Favorable", dailyBad: "Caution",
    chartOf: "'s Chart"
  },

  dm: {
    jia: {
      name: "Yang Wood",
      personality: "Yang Wood is the great tree: upright, principled, and quietly ambitious. You do not bend easily, and once you commit to a path, you walk it to the end, one steady step at a time.",
      career: "You are built for long-game fields — education, culture, management, public service. Your start may be slow, but your foundation is deep; the rewards tend to compound later in life. Do not measure yourself against others' pace.",
      wealth: "Your wealth grows with your roots. Steady income suits you far better than speculation; property and long-term holdings match your temperament, while short-term plays rarely reward you.",
      love: "In love you are loyal to a fault, showing care through actions rather than words. With a partner who sees what you quietly give, home becomes your stronghold. Learn to voice your burdens instead of carrying them alone."
    },
    yi: {
      name: "Yin Wood",
      personality: "Yin Wood is the flowering vine: flexible, graceful, and remarkably adaptable. You read people and situations with ease, and you win through softness rather than force.",
      career: "You shine in work that calls for coordination, beauty, and ideas — design, art, public relations, education, media. You grow best alongside good partners and platforms; collaboration beats going it alone.",
      wealth: "Your income arrives in many small streams; the art is gathering them into a river. Partnerships, referrals, and your network bring you more than seniority ever will.",
      love: "You feel things deeply, touched by small gestures and wounded by small slights. What you need most is a partner who understands your emotional weather. Say what you need plainly — it smooths everything."
    },
    bing: {
      name: "Yang Fire",
      personality: "Yang Fire is the sun: warm, candid, and generous, carrying light wherever you go. You are a natural presence in any room — though your directness can occasionally scorch those nearest you.",
      career: "You are made for the stage — public speaking, branding, media, entertainment, tech. The more you are seen, the stronger you become. Rise while the light is on you; hiding your nature costs you dearly.",
      wealth: "Money comes to you fast and leaves fast. You have real earning nerve; what you need is a careful keeper of the books. When times are bright, put grain aside.",
      love: "You love with your whole self, bright and full-hearted — but guard against fading flames and a hot temper. Your best match walks beside you as an equal and can smile at your fire."
    },
    ding: {
      name: "Yin Fire",
      personality: "Yin Fire is the candle: gentle and reserved, yet steady enough to light a dark room. You notice what others miss, work with quiet focus, and are — more often than you know — the person everyone leans on.",
      career: "You thrive in depth over breadth: research, writing, healing, craftsmanship, technology. You need not compete for the spotlight; do one thing exquisitely, and your worth will find you.",
      wealth: "Your wealth flows like a quiet stream — small, constant, and compounding. Avoid large gambles; patient investing and long holding suit your nature best.",
      love: "You love quietly and deeply, slow to declare but unshakable once committed. What you need is someone who can read your silences and treasure your gentleness."
    },
    wu: {
      name: "Yang Earth",
      personality: "Yang Earth is the mountain: steady, dependable, and broad-shouldered. People trust you instinctively — you keep your word and hold your course like the hills. Stubbornness is your shadow side.",
      career: "You belong where trust is the currency: finance, real estate, engineering, management, public service. You are the anchor of any team; promotion may come slowly, but every step is solid ground.",
      wealth: "Your wealth is built on stability — property, savings, long-term assets. Speculation gives you little for much effort; let compound interest do the walking.",
      love: "You love with constancy rather than romance, and your reliability is your tenderness. You show care by providing — remember, sometimes the other person just needs to hear it."
    },
    ji: {
      name: "Yin Earth",
      personality: "Yin Earth is the garden soil: nurturing, practical, quietly making everything around you grow. You handle details and relationships with uncommon grace — though you bend too far for others at your own expense.",
      career: "You excel in service, cultivation, and coordination — education, healthcare, hospitality, supply chains, client care. You make the unglamorous beautiful, and teams run because of you.",
      wealth: "Your wealth is built from reputation and small sums well managed. Budget, plan, and stay consistent; your money grows the way your garden does — season by season.",
      love: "You are a giver in love, tending your partner with devotion — and you deserve to be seen and reciprocated. Choose someone who notices; you will breathe easier for it."
    },
    geng: {
      name: "Yang Metal",
      personality: "Yang Metal is the blade: decisive, bold, and efficient, with a strong code of honor. You cut through what others circle around — a natural pioneer, though an unsheathed edge can draw trouble.",
      career: "You are built for hard, competitive fields — law, security, engineering, finance, entrepreneurship. You are the one who breaks deadlocks; the harder the ground, the sharper you become.",
      wealth: "Your wealth scales with your courage — but never bet it all on one throw. Strike fast, bank fast: convert wins into stable assets while the iron is hot.",
      love: "You love plainly and fiercely, protecting what is yours without hesitation. Your best partner either outmatches you or is soft enough to sheath your edge — gentleness is your true complement."
    },
    xin: {
      name: "Yin Metal",
      personality: "Yin Metal is the jewel: refined, exacting, and quietly proud. You hold yourself and your surroundings to a high standard — better nothing than second-best is written into your bones.",
      career: "You belong in refined, high-value work — jewelry, design, aesthetics, law, consulting, luxury. Your reputation and taste are your most valuable assets; let quality be your signature.",
      wealth: "For you, wealth is about quality, not volume. Aim high-end and small-scale — the boutique over the warehouse. The same rule applies to your investments.",
      love: "In love you would rather wait than settle; your standards are high, and your devotion is real once given. Find someone who shares your taste and honors your pride — and soften the perfectionism a little."
    },
    ren: {
      name: "Yang Water",
      personality: "Yang Water is the river: intelligent, expansive, and always moving toward something larger. You were never made to stay in one place — friends everywhere, and a heart that, like water, is hard to hold still.",
      career: "You thrive in movement and scale: trade, logistics, media, tech, travel. Opportunity finds you when you move; staying boxed in drains your spirit.",
      wealth: "Your money comes in tides. It flows from connections — information gaps, new places, new fields. Keep a fixed reserve below deck, and no low tide can frighten you.",
      love: "You are romantic and many-hearted, needing a meeting of minds far more than material comfort. You fear being tied down, yet long to be understood — learning to offer certainty is your life's lesson."
    },
    gui: {
      name: "Yin Water",
      personality: "Yin Water is the rain: perceptive, intuitive, and quietly penetrating. You observe everything, feel deeply, and prevail through gentleness — often the quietest person in the room, and the most substantial.",
      career: "You flourish in thoughtful fields — psychology, education, research, art, healing. Loud places waste your gift; settle into one deep quiet groove and let it make you masterful.",
      wealth: "Your wealth is like dew — subtle, but it reaches everything it touches. Slow accumulation and monetizing your insight and expertise suit you best.",
      love: "You love from the depths, unspoken but enduring, giving quietly to the one you choose. What you need is a partner who can read your subtle signals and shelter your tenderness."
    }
  },

  balance: {
    woodStrong: "Wood is abundant in your chart: kind and principled, sometimes too idealistic. Practice flexibility in daily decisions; mind your liver and your nerves.",
    woodWeak: "Wood is scarce in your chart: the kindness is there, the decisiveness sometimes is not. Time in nature and regular exercise will steady your spirit.",
    fireStrong: "Fire runs hot in your chart: warmth and drive in excess of patience. Cultivate calm practices, pause before you act, and mind your heart and eyes.",
    fireWeak: "Fire is faint in your chart: your vitality and confidence need kindling. Sunlight and bright, warm spaces will do you measurable good.",
    earthStrong: "Earth is heavy in your chart: steady to a fault, with a mind that tends to overthink. Travel, novelty, and movement are your medicine; mind your digestion.",
    earthWeak: "Earth is thin in your chart: the sense of grounding runs shallow, and small things distract you. Regular sleep and regular meals are the best earth-tonics there are.",
    metalStrong: "Metal is strong in your chart: decisive, sometimes distant. Say your feelings out loud and walk in green places; both will round your edges.",
    metalWeak: "Metal is weak in your chart: firmness and principle need conscious practice. Small rules and prompt decisions, repeated, become character.",
    waterStrong: "Water is powerful in your chart: brilliant and restless, with thoughts like tides. Bind yourself with a written plan; mind your kidneys and your ears.",
    waterWeak: "Water is low in your chart: wisdom grows best in stillness. Read, sleep early, live near water or its sound — all of it replenishes you."
  },

  lucky: {
    wood: {
      colors: "green, teal, emerald",
      numbers: "3 and 8",
      directions: "East",
      industries: "education, culture, publishing, healthcare, horticulture, fashion",
      advice: "Keep living plants around you and wood furnishings near; an eastward morning walk is a small ritual with real returns."
    },
    fire: {
      colors: "red, purple, orange",
      numbers: "2 and 7",
      directions: "South",
      industries: "media, energy, food & dining, beauty, internet, performance",
      advice: "Stay in bright places and wear warm accents; schedule important matters in the morning hours."
    },
    earth: {
      colors: "yellow, brown, beige",
      numbers: "5 and 10",
      directions: "your local region, center, southwest, northeast",
      industries: "real estate, construction, agriculture, warehousing, ceramics",
      advice: "Keep steady hours and steady meals; time spent on soil and hillsides steadies your whole year."
    },
    metal: {
      colors: "white, gold, silver",
      numbers: "4 and 9",
      directions: "West",
      industries: "finance, law, machinery, jewelry, medical devices",
      advice: "Wear metal accessories and keep your rooms aired; walk alongside decisive people and their speed will become yours."
    },
    water: {
      colors: "black, blue, gray",
      numbers: "1 and 6",
      directions: "North",
      industries: "logistics, trade, travel, aquatic goods, consulting",
      advice: "Drink warm water often and take the long way past water when you can; keep plans flexible and follow the current."
    }
  },

  daily: {
    tones: [
      "Today's stems and branches harmonize with your chart — the current is with you. Seize openings and act; help appears where you least expect it.",
      "Today's energy is calm and workable. Steady effort brings small wins; cooperation beats going alone.",
      "A flat day — better for keeping than for chasing. Postpone big decisions and clear the small backlog instead.",
      "The day's energy rubs against your chart. Keep a low profile, choose words carefully, and read contracts twice.",
      "Today clashes with your chart; better to wait than to push. Avoid major decisions and quarrels — stillness is your advantage."
    ],
    relations: {
      "0": "Today meets your Companion star: good for teamwork and leaning on friends — just keep an eye on shared expenses.",
      "1": "Today's Output star favors expression: write, pitch, present. Your ideas carry unusual weight.",
      "2": "Today's Wealth star is near: opportunities and income may knock. Take them practically; greed turns luck away.",
      "3": "Today's Officer star brings pressure and duty. Mind how you speak to those above you, and carry responsibilities with grace.",
      "4": "Today's Resource star nourishes you: study, rest, and inward work. Reading and reflection pay the best dividends."
    },
    clash: "Today's branch clashes with your chart. Travel carefully and postpone important appointments where you can.",
    harmony: "Today's branch combines with your chart. Relations run smooth — a good day to close deals and mend fences."
  },

  weekly: {
    good: "This week's energy aligns with your chart; things fall into place. Pull your postponed plans forward — the week rewards action and bold proposals.",
    even: "A steady week with small ups and downs. Stay on your established course; this is not the week for changing direction.",
    caution: "The week's energy lightly clashes with your chart; defense beats offense. Rest more, decide less, avoid arguments — the weekend eases, and a small gathering will do you good."
  }
}
};
