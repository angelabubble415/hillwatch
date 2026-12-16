// 美国及国际主要智库学者（数据核对：2026-11-19）
// 说明：智库观点不代表政府立场；此处仅归纳其公开研究与表态

const THINKTANK = [
  // ---------- 机构负责人 ----------
  {
    id: 'rouse', en: 'Cecilia Rouse', zh: '塞西莉亚·劳斯',
    role: '布鲁金斯学会会长', org: 'Brookings Institution', group: 'thinktank', sub: '机构负责人',
    party: 'D', state: 'NJ', stateZh: '新泽西州', since: '2023-09', birth: '1963', hot: 3,
    tags: ['自由主义', '经济学家'],
    sum: '劳工经济学家，曾任拜登政府经济顾问委员会主席（2021–2023）、普林斯顿公共与国际事务学院院长，2023 年起执掌布鲁金斯。',
    prof: {
      origin: '马里兰州出生，成长于新泽西州。',
      edu: ['哈佛大学 经济学学士（1984）', '哈佛大学 经济学博士（1992）'],
      career: [['1992–2021', '普林斯顿大学经济学教授，后任公共与国际事务学院院长'], ['2021–2023', '白宫经济顾问委员会主席'], ['2023-09', '出任布鲁金斯学会会长']],
      china: { level: '经济学视角的竞争者', text: '较少直接谈安全议题，关注教育、劳动力与科研投入对华竞争的意义；主张以国内投资而非关税作为主要竞争手段。' },
      quotes: [{ date: '2026-10', text: '「真正的可负担性危机来自供给端，而不是统计口径。」', note: '哈佛大学斯通讲座' }]
    }
  },
  {
    id: 'hamre', en: 'John Hamre', zh: '约翰·哈姆雷',
    role: '战略与国际研究中心（CSIS）会长', org: 'CSIS', group: 'thinktank', sub: '机构负责人',
    party: '—', state: 'MN', stateZh: '明尼苏达州', since: '2000-01', birth: '1950', hot: 3,
    tags: ['跨党派', '前国防部副部长'],
    sum: 'CSIS 掌门超过 25 年，前国防部副部长（1997–2000）。CSIS 是华盛顿对华政策辩论最集中的智库之一，经费大量来自军工与科技企业。',
    prof: {
      origin: '明尼苏达州。', edu: ['圣奥拉夫学院', '约翰霍普金斯大学 国际关系博士'],
      career: [['1978–1993', '参议院武装部队委员会助理'], ['1997–2000', '国防部副部长（主计长）'], ['2000–', 'CSIS 会长兼 CEO']],
      china: { level: '制度性竞争', text: '把中国定位为「长期战略竞争者」，主张强化同盟、出口管制与国防工业基础；同时支持保留军事对话渠道。' },
      quotes: [{ date: '2026', text: '称「美国最大的风险不是中国的强大，而是自己工业基础的萎缩」。', note: 'CSIS 年会' }]
    }
  },
  {
    id: 'froman', en: 'Michael Froman', zh: '迈克尔·弗罗曼',
    role: '外交关系委员会（CFR）会长', org: 'Council on Foreign Relations', group: 'thinktank', sub: '机构负责人',
    party: 'D', state: '—', stateZh: '—', since: '2023-07', birth: '1962', hot: 3,
    tags: ['建制派', '前贸易代表'],
    sum: '前美国贸易代表（2013–2017），TPP 谈判主谈人。执掌 CFR 后聚焦贸易碎片化、供应链与盟友协调。',
    prof: {
      origin: '加州旧金山，犹太裔家庭。', edu: ['普林斯顿大学 学士', '牛津大学 硕士', '哈佛法学院 法学博士'],
      career: [['2009–2013', '白宫国际经济学副助理'], ['2013–2017', '美国贸易代表'], ['2023-07', '出任 CFR 会长']],
      china: { level: '规则与盟友路径', text: '反对单边关税战，主张以「盟友+规则」方式约束中国产业政策，认为脱钩应「精准而非全面」。' },
      quotes: [{ date: '2026', text: '「关税能赢得新闻头条，但赢得竞争的是产能与盟友。」', note: 'CFR 活动' }]
    }
  },
  {
    id: 'haines', en: 'Avril Haines', zh: '艾薇儿·海恩斯',
    role: '卡内基国际和平基金会会长', org: 'Carnegie Endowment', group: 'thinktank', sub: '机构负责人',
    party: 'D', state: 'NY', stateZh: '纽约州', since: '2026-09-28', birth: '1969', hot: 4,
    tags: ['前国家情报总监', '2026新上任'],
    sum: '前国家情报总监（2021–2025），2026 年 9 月 28 日接替蒂诺·奎利亚尔出任卡内基第十一任会长。卡内基在华盛顿、北京、莫斯科等地设有中心。',
    prof: {
      origin: '纽约市，母亲是画家，父亲是生物化学家。', edu: ['芝加哥大学 物理学学士', '乔治城大学 法学博士'],
      career: [['2010–2013', '副国家安全顾问（国际事务）'], ['2013–2015', '中情局副局长'], ['2021–2025', '国家情报总监'], ['2026-09', '出任卡内基会长']],
      china: { level: '情报与科技竞争', text: '任内把中国列为情报界「首要战略挑战」，强调技术管制与人才保护；同时主张保持学术与二轨交流。' },
      quotes: [{ date: '2026-06', text: '「真正能推动行动的 ideas，往往来自政府之外。」', note: '就任声明' }]
    }
  },
  {
    id: 'doar', en: 'Robert Doar', zh: '罗伯特·多尔',
    role: '美国企业公共政策研究所（AEI）所长', org: 'AEI', group: 'thinktank', sub: '机构负责人',
    party: 'R', state: 'NY', stateZh: '纽约州', since: '2019-01', birth: '1963', hot: 3,
    tags: ['保守派', '社会福利'],
    sum: 'AEI 所长，保守派内政与福利改革专家。AEI 在对华经济与防务议题上与共和党主流高度重合，是「对华强硬」政策的重要思想供给方。',
    prof: {
      origin: '纽约市。', edu: ['普林斯顿大学 学士（1985）'],
      career: [['1990s–2000s', '纽约州与纽约市福利机构主管'], ['2007–2013', '纽约州临时救助与残障补助厅厅长'], ['2019-01', '出任 AEI 所长']],
      china: { level: '经济与安全双强硬', text: '支持对华关税与投资限制，认为自由贸易共识已终结，主张以产业政策重建美国制造业。' },
      quotes: [{ date: '2026', text: '「2026 年的选举说明，生活成本就是国家安全。」', note: 'AEI 年会' }]
    }
  },
  {
    id: 'roberts', en: 'Kevin Roberts', zh: '凯文·罗伯茨',
    role: '传统基金会会长', org: 'The Heritage Foundation', group: 'thinktank', sub: '机构负责人',
    party: 'R', state: 'LA', stateZh: '路易斯安那州', since: '2021-10', birth: '1972', hot: 4,
    tags: ['MAGA', 'Project 2025'],
    sum: '传统基金会会长，「2025 计划」（Project 2025）的主要推动者，与特朗普第二任期人事和政策高度绑定，被视为共和党右翼的思想中枢。',
    prof: {
      origin: '路易斯安那州拉法叶。', edu: ['路易斯安那大学拉法叶分校 学士', '普渡大学 历史学博士'],
      career: [['2000s', '怀俄明天主教学院院长'], ['2021-10', '出任传统基金会会长'], ['2023–2024', '主导 Project 2025 政策手册']],
      china: { level: '意识形态鹰派', text: '把中国视为「文明层面的对手」，主张全面经济脱钩、限制中国留学生、强化对台军售，反对任何形式的「气候合作换让步」。' },
      quotes: [{ date: '2024', text: '「第二场美国革命不需要流血——如果左派允许的话。」', note: '公开演讲，引发广泛争议' }]
    }
  },
  {
    id: 'matheny', en: 'Jason Matheny', zh: '杰森·马西尼',
    role: '兰德公司（RAND）总裁兼 CEO', org: 'RAND Corporation', group: 'thinktank', sub: '机构负责人',
    party: '—', state: '—', stateZh: '—', since: '2022-07', birth: '1976', hot: 3,
    tags: ['科技安全', '跨党派'],
    sum: 'RAND 总裁，人工智能与生物安全专家，曾任白宫科技政策办公室官员、IARPA 主任。RAND 的对华研究以军力评估与长期情景推演见长。',
    prof: {
      origin: '—', edu: ['马里兰大学', '约翰霍普金斯大学 公共卫生博士'],
      career: [['2010s', 'IARPA 主任'], ['2021–2022', '白宫科技政策办公室官员'], ['2022-07', '出任 RAND 总裁']],
      china: { level: '技术竞争', text: '关注 AI、量子与生物技术的军事化，主张以「技术护栏」降低误判风险，同时维持对华技术优势。' },
      quotes: [{ date: '2026', text: '「AI 竞赛最危险的不是落后，而是双方都误判对方的红线。」', note: 'RAND 安全会议' }]
    }
  },
  {
    id: 'fontaine', en: 'Richard Fontaine', zh: '理查德·方丹',
    role: '新美国安全中心（CNAS）CEO', org: 'CNAS', group: 'thinktank', sub: '机构负责人',
    party: '—', state: '—', stateZh: '—', since: '2019-01', birth: '1975', hot: 3,
    tags: ['鹰派', '前国安会'],
    sum: 'CNAS 首席执行官，前参议院外交委员会与国安会官员。CNAS 是民主党与共和党鹰派的交汇点，在印太战略上影响很大。',
    prof: {
      origin: '—', edu: ['杜克大学', '约翰霍普金斯大学 国际关系硕士'],
      career: [['2000s', '参议院外交委员会助理'], ['2009–2011', '国安会亚太事务主任'], ['2019-01', '出任 CNAS CEO']],
      china: { level: '印太鹰派', text: '主张以「一体化威慑」应对中国，强化第一岛链部署与盟友互操作，支持对台战略清晰。' },
      quotes: [{ date: '2026', text: '「威慑不是口号，是让对手每天都能算出自己会输。」', note: 'CNAS 论坛' }]
    }
  },
  {
    id: 'finlay', en: 'Brian Finlay', zh: '布莱恩·芬利',
    role: '史汀生中心总裁兼 CEO', org: 'Stimson Center', group: 'thinktank', sub: '机构负责人',
    party: '—', state: '—', stateZh: '—', since: '2021', birth: '1975', hot: 2,
    tags: ['务实派', '军控'],
    sum: '史汀生中心总裁，聚焦核军控、朝鲜半岛与南亚安全。史汀生的中国项目在华盛顿以「可对话的务实派」著称。',
    prof: {
      origin: '—', edu: ['伦敦政治经济学院 硕士'],
      career: [['2000s', '史汀生中心项目主任'], ['2010s', '布鲁金斯学会高级研究员'], ['2021–', '史汀生中心总裁']],
      china: { level: '接触与管控', text: '主张在核军控、朝鲜与气候议题上与中国保持技术性对话，认为「竞争需要护栏」。' },
      quotes: [{ date: '2026', text: '「没有对话的竞争，最终由误判来定价。」', note: '史汀生活动' }]
    }
  },
  {
    id: 'leonard', en: 'Mark Leonard', zh: '马克·伦纳德',
    role: '欧洲对外关系委员会（ECFR）主任', org: 'ECFR', group: 'thinktank', sub: '国际智库',
    party: '—', state: '—', stateZh: '—', since: '2007', birth: '1974', hot: 3,
    tags: ['欧洲', '国际智库'],
    sum: 'ECFR 创始人之一兼主任，欧洲最有影响力的外交政策评论者之一，长期研究欧洲如何在中美之间定位。',
    prof: {
      origin: '英国伦敦。', edu: ['剑桥大学', '牛津大学'],
      career: [['2005–2007', '外交政策中心主任'], ['2007–', 'ECFR 联合创始人兼主任']],
      china: { level: '欧洲视角的「去风险」', text: '主张欧洲在经贸上「去风险」但在气候与全球治理上与中国合作，反对简单站队，认为欧洲需要「战略自主」。' },
      quotes: [{ date: '2026', text: '「欧洲的危险不是被中美撕开，而是自己不知道该站在哪里。」', note: 'ECFR 年度报告' }]
    }
  },
  {
    id: 'giegerich', en: 'Bastian Giegerich', zh: '巴斯蒂安·吉格里希',
    role: '国际战略研究所（IISS）总干事', org: 'IISS', group: 'thinktank', sub: '国际智库',
    party: '—', state: '—', stateZh: '—', since: '2024-10', birth: '1978', hot: 2,
    tags: ['军事平衡', '国际智库'],
    sum: 'IISS 总干事，德国籍防务经济学家，《军事平衡》年报的掌门人。IISS 的数据是全球军力对比最常被引用的基准。',
    prof: {
      origin: '德国。', edu: ['伦敦政治经济学院 博士'],
      career: [['2000s', 'IISS 防务经济研究员'], ['2015–2024', 'IISS 防务与军事分析主任'], ['2024-10', '出任总干事']],
      china: { level: '数据派', text: '以军费、造舰吨位与导弹库存的量化对比评估中国军力，强调「能力而非意图」是判断基础。' },
      quotes: [{ date: '2026', text: '「亚洲的海军扩张速度，是冷战后从未出现过的。」', note: '《军事平衡》发布会' }]
    }
  },
  {
    id: 'maddox', en: 'Bronwen Maddox', zh: '布朗温·马多克斯',
    role: '英国皇家国际事务研究所（Chatham House）所长', org: 'Chatham House', group: 'thinktank', sub: '国际智库',
    party: '—', state: '—', stateZh: '—', since: '2023', birth: '1963', hot: 2,
    tags: ['英国', '国际智库'],
    sum: 'Chatham House 所长，前《泰晤士报》总编辑。该所是历史最悠久的国际事务智库之一，「查塔姆宫规则」即源于此。',
    prof: {
      origin: '英国。', edu: ['牛津大学', '伦敦大学学院'],
      career: [['2002–2009', '《泰晤士报》总编辑'], ['2016–2023', 'Prospect 杂志总编辑'], ['2023–', 'Chatham House 所长']],
      china: { level: '多边主义', text: '关注中国对国际秩序的影响，主张英国在美中之间保持「有原则的务实」，重视气候与全球治理合作。' },
      quotes: [{ date: '2026', text: '「中小国家最怕的不是选边，而是被当成棋盘。」', note: 'Chatham House 演讲' }]
    }
  },

  // ---------- 中国研究 ----------
  {
    id: 'hass', en: 'Ryan Hass', zh: '何瑞恩',
    role: '布鲁金斯学会中国与台湾研究讲座教授', org: 'Brookings Institution', group: 'thinktank', sub: '中国研究',
    party: '—', state: '—', stateZh: '—', since: '2017', birth: '1979', hot: 4,
    tags: ['中国研究', '竞争管理'],
    sum: '布鲁金斯学会首位「辜振甫与辜严倬云」台湾研究讲座教授，前国安会中国、台湾与蒙古事务主任（2013–2017）。主张美国应先「把自己的事做好」。',
    prof: {
      origin: '—', edu: ['耶鲁大学 学士', '斯坦福大学 硕士'],
      career: [['2013–2017', '国安会中国、台湾与蒙古事务主任'], ['2017–', '布鲁金斯学会研究员、讲座教授']],
      china: { level: '竞争管理派', text: '认为中国是长期竞争者但非生存威胁，反对「政权更迭」式思维；主张以国内实力、盟友体系与技术优势竞争，同时在气候、禁毒等议题合作。' },
      quotes: [{ date: '2026-11', text: '在 APEC 前瞻分析中称，元首会晤的价值在于「给竞争装上护栏，而不是解决分歧」。', note: '布鲁金斯评论' }]
    }
  },
  {
    id: 'blanchette', en: 'Jude Blanchette', zh: '裘德·布兰切特',
    role: 'CSIS 弗里曼中国研究讲座', org: 'CSIS', group: 'thinktank', sub: '中国研究',
    party: '—', state: '—', stateZh: '—', since: '2018', birth: '1980', hot: 4,
    tags: ['中国研究', '精英政治'],
    sum: 'CSIS 中国研究负责人，专注中共精英政治、产业政策与体制运作，是美国政策圈解读北京人事与决策的重要声音。',
    prof: {
      origin: '—', edu: ['乔治·华盛顿大学 硕士'],
      career: [['2010s', '美国国防部中国事务顾问'], ['2018–', 'CSIS 弗里曼中国研究讲座']],
      china: { level: '结构性竞争', text: '认为中美矛盾源于体制差异而非误解，主张以「能力建设+盟友协同」长期竞争，同时反对把竞争简化为关税。' },
      quotes: [{ date: '2026', text: '「分析中国，最重要的是读文件、看人事，而不是听口号。」', note: 'CSIS 播客' }]
    }
  },
  {
    id: 'kennedy_cs', en: 'Scott Kennedy', zh: '甘思德',
    role: 'CSIS 中国商业与经济研究讲座', org: 'CSIS', group: 'thinktank', sub: '中国研究',
    party: '—', state: '—', stateZh: '—', since: '2014', birth: '1969', hot: 4,
    tags: ['中国研究', '产业政策'],
    sum: 'CSIS 中国商业与经济研究负责人，长期跟踪中国产业补贴、产能过剩与外资环境，是「精准脱钩」概念的主要提出者之一。',
    prof: {
      origin: '—', edu: ['斯坦福大学 学士', '乔治华盛顿大学 博士'],
      career: [['2000s', '印第安纳大学副教授'], ['2014–', 'CSIS 中国商业与经济研究讲座']],
      china: { level: '精准脱钩', text: '主张在半导体、AI 等关键领域「小院高墙」，而在消费品与人文交流上保持开放；批评全面关税伤及美国自身。' },
      quotes: [{ date: '2026', text: '「脱钩要像做手术，不是用推土机。」', note: 'CSIS 报告发布会' }]
    }
  },
  {
    id: 'bonnylin', en: 'Bonny Lin', zh: '',
    role: 'CSIS 中国力量项目主任', org: 'CSIS', group: 'thinktank', sub: '中国研究',
    party: '—', state: '—', stateZh: '—', since: '2019', birth: '1982', hot: 4,
    tags: ['中国研究', '台海军事'],
    sum: 'CSIS 中国力量项目（China Power Project）主任，专注解放军现代化、台海与南海军事动态，其数据库被广泛引用。',
    prof: {
      origin: '—', edu: ['哈佛大学 博士'],
      career: [['2010s', '兰德公司研究员、国防部中国事务官员'], ['2019–', 'CSIS 中国力量项目主任']],
      china: { level: '军事威慑', text: '以解放军能力与演习数据评估台海风险，主张强化威慑可信度与盟友联合作战规划。' },
      quotes: [{ date: '2026', text: '「判断台海风险，要看后勤与动员，而不是看言辞。」', note: 'CSIS 简报' }]
    }
  },
  {
    id: 'economy', en: 'Elizabeth Economy', zh: '易明',
    role: '胡佛研究所高级研究员', org: 'Hoover Institution', group: 'thinktank', sub: '中国研究',
    party: '—', state: 'CA', stateZh: '加利福尼亚州', since: '2021', birth: '1962', hot: 3,
    tags: ['中国研究', '环境与治理'],
    sum: '中国环境与治理专家，前 CFR 中国研究主任、商务部高级顾问，著有多部关于中国政治经济的著作。',
    prof: {
      origin: '—', edu: ['斯沃斯莫尔学院', '密歇根大学 博士'],
      career: [['2000s–2020', 'CFR 中国研究主任'], ['2021–', '胡佛研究所高级研究员'], ['2021–2023', '商务部中国问题高级顾问']],
      china: { level: '治理视角强硬', text: '关注中国的环境、科技治理与全球影响力扩张，主张美国以价值观与盟友网络应对，同时保持学术交流。' },
      quotes: [{ date: '2026', text: '「理解中国，需要同时看它的能力、意图和内部的裂缝。」', note: '新书访谈' }]
    }
  },
  {
    id: 'medeiros', en: 'Evan Medeiros', zh: '麦艾文',
    role: '乔治城大学美中全球议题对话项目主任', org: 'Georgetown University', group: 'thinktank', sub: '中国研究',
    party: '—', state: 'DC', stateZh: '华盛顿特区', since: '2017', birth: '1974', hot: 3,
    tags: ['中国研究', '前国安会'],
    sum: '前国安会亚洲事务高级主任（2013–2015），奥巴马政府对华政策的核心设计者之一，主张「竞争但可管理」。',
    prof: {
      origin: '—', edu: ['哈佛大学 博士'],
      career: [['2009–2013', '国安会中国事务主任'], ['2013–2015', '国安会亚洲事务高级主任'], ['2017–', '乔治城大学教授']],
      china: { level: '管理型竞争', text: '认为中美进入长期竞争，但危机管控与军事对话不可放弃；批评「政权更迭」论调缺乏可行性。' },
      quotes: [{ date: '2026', text: '「竞争越激烈，越需要一条能在半夜打通的热线。」', note: '乔治城研讨' }]
    }
  },
  {
    id: 'glaser', en: 'Bonnie Glaser', zh: '葛来仪',
    role: '德国马歇尔基金会印太项目主任', org: 'GMF', group: 'thinktank', sub: '中国研究',
    party: '—', state: '—', stateZh: '—', since: '2018', birth: '1955', hot: 3,
    tags: ['中国研究', '台海'],
    sum: '华盛顿最资深的台海与中美安全议题分析者之一，德国马歇尔基金会印太项目主任，长期跟踪两岸与美台互动。',
    prof: {
      origin: '—', edu: ['弗吉尼亚大学 硕士'],
      career: [['1990s–2017', 'CSIS 高级研究员'], ['2018–', 'GMF 印太项目主任']],
      china: { level: '威慑与稳定并重', text: '支持强化对台防卫与美台协调，同时警告「象征性挑衅」可能加速危机，主张恢复两军对话。' },
      quotes: [{ date: '2026', text: '「台海稳定的关键，是让北京相信动武的代价高于收益。」', note: '研讨会发言' }]
    }
  },
  {
    id: 'shirk', en: 'Susan Shirk', zh: '谢淑丽',
    role: '加州大学圣地亚哥分校 21 世纪中国研究中心名誉主任', org: 'UC San Diego', group: 'thinktank', sub: '中国研究',
    party: 'D', state: 'CA', stateZh: '加利福尼亚州', since: '1998', birth: '1945', hot: 2,
    tags: ['中国研究', '接触派'],
    sum: '克林顿政府东亚事务副助理国务卿（1997–2000），「接触派」代表人物，长期主张与中国保持学术与二轨交流。',
    prof: {
      origin: '—', edu: ['斯坦福大学', '麻省理工学院 政治学博士'],
      career: [['1997–2000', '国务院东亚与太平洋事务副助理国务卿'], ['1998–', 'UCSD 21 世纪中国研究中心创始主任']],
      china: { level: '接触派', text: '认为美国对华政策过度军事化，主张恢复学术交流与地方合作，同时承认竞争加剧的现实。' },
      quotes: [{ date: '2026', text: '「把中国研究砍掉，只会让美国在决策时更瞎。」', note: '学术交流倡议' }]
    }
  },
  {
    id: 'yunsun', en: 'Yun Sun', zh: '孙云',
    role: '史汀生中心中国项目主任', org: 'Stimson Center', group: 'thinktank', sub: '中国研究',
    party: '—', state: '—', stateZh: '—', since: '2014', birth: '1979', hot: 3,
    tags: ['中国研究', '朝鲜半岛'],
    sum: '史汀生中心中国项目主任，专注中国外交、朝鲜半岛与非洲，是华盛顿少见的兼具中文与田野经验的分析者。',
    prof: {
      origin: '中国出生，后赴美求学。', edu: ['北京大学 学士', '乔治华盛顿大学 硕士'],
      career: [['2000s', '布鲁金斯学会研究员'], ['2014–', '史汀生中心中国项目主任']],
      china: { level: '务实分析', text: '强调理解中方决策逻辑，反对以单一威胁框架解释中国行为，在朝鲜与东北亚议题上主张三方对话。' },
      quotes: [{ date: '2026', text: '「把对方想得越简单，政策就越容易失败。」', note: '史汀生播客' }]
    }
  },

  // ---------- 军事与安全 ----------
  {
    id: 'ohanlon', en: 'Michael O’Hanlon', zh: '迈克尔·奥汉隆',
    role: '布鲁金斯学会防务研究高级研究员', org: 'Brookings Institution', group: 'thinktank', sub: '军事与安全',
    party: '—', state: '—', stateZh: '—', since: '1994', birth: '1961', hot: 3,
    tags: ['防务预算', '军事平衡'],
    sum: '布鲁金斯防务专家，长期做中美军力平衡与国防预算测算，是国会听证会的常客，立场介于鹰派与克制派之间。',
    prof: {
      origin: '—', edu: ['普林斯顿大学 学士', '哥伦比亚大学 博士'],
      career: [['1989–1994', '国会预算办公室防务分析师'], ['1994–', '布鲁金斯学会高级研究员']],
      china: { level: '军事平衡派', text: '认为美军在西太仍具优势但差距缩小，主张增加弹药与造船投入，反对把台海冲突视为「必然」。' },
      quotes: [{ date: '2026', text: '「真正的威慑，是让对方算完账之后不想打，而不是让自己听起来很凶。」', note: '布鲁金斯评论' }]
    }
  },
  {
    id: 'schake', en: 'Kori Schake', zh: '科里·沙克',
    role: 'AEI 外交与国防政策研究主任', org: 'AEI', group: 'thinktank', sub: '军事与安全',
    party: 'R', state: '—', stateZh: '—', since: '2019', birth: '1968', hot: 3,
    tags: ['同盟派', '保守派'],
    sum: 'AEI 外交与国防政策主任，前西点军校、国防部与国安会官员。共和党内「同盟派」代表，批评孤立主义。',
    prof: {
      origin: '—', edu: ['斯坦福大学', '哈佛大学 博士'],
      career: [['2000s', '国防部与国安会官员'], ['2010s', '西点军校教授'], ['2019–', 'AEI 外交与国防政策主任']],
      china: { level: '同盟优先', text: '主张通过强化同盟与民主国家网络对华竞争，反对单边关税与从欧洲、亚洲撤军。' },
      quotes: [{ date: '2026', text: '「孤立主义不会让美国再次伟大，只会让它再次孤单。」', note: 'AEI 论坛' }]
    }
  },
  {
    id: 'eaglen', en: 'Mackenzie Eaglen', zh: '麦肯齐·伊格伦',
    role: 'AEI 国防预算与工业基础研究员', org: 'AEI', group: 'thinktank', sub: '军事与安全',
    party: '—', state: '—', stateZh: '—', since: '2013', birth: '1982', hot: 3,
    tags: ['国防工业', '造船'],
    sum: '美国国防预算与国防工业基础领域最常被引用的分析者之一，关注造船、弹药产能与供应链瓶颈。',
    prof: {
      origin: '—', edu: ['乔治华盛顿大学 硕士'],
      career: [['2000s', '传统基金会研究员'], ['2013–', 'AEI 国防预算研究员']],
      china: { level: '工业基础竞争', text: '认为美中军事竞争的本质是工业产能竞争，主张扩大造船与导弹生产线、简化采购流程。' },
      quotes: [{ date: '2026', text: '「预算不是问题，产能才是问题。」', note: '国会听证' }]
    }
  },
  {
    id: 'mastro', en: 'Oriana Skylar Mastro', zh: '奥丽安娜·马斯特罗',
    role: 'AEI 非常驻高级研究员、斯坦福大学研究员', org: 'AEI / Stanford', group: 'thinktank', sub: '军事与安全',
    party: '—', state: '—', stateZh: '—', since: '2016', birth: '1985', hot: 3,
    tags: ['中国军力', '空军预备役'],
    sum: '中国军事战略专家，同时是美国空军预备役军官，研究中方「不战而胜」战略与台海军事平衡。',
    prof: {
      origin: '—', edu: ['斯坦福大学 博士'],
      career: [['2010s', '乔治城大学、普林斯顿大学任教'], ['2016–', 'AEI 非常驻高级研究员、斯坦福 CISAC 研究员']],
      china: { level: '军事竞争强硬', text: '认为中国正以军事手段渐进改变现状，主张美国强化区域威慑、提高国防预算并明确协防承诺。' },
      quotes: [{ date: '2026', text: '「北京更擅长用时间而不是用战争达成目标，所以威慑必须按年计算。」', note: '智库座谈' }]
    }
  },
  {
    id: 'blumenthal', en: 'Dan Blumenthal', zh: '丹·布卢门撒尔',
    role: 'AEI 中国研究高级研究员', org: 'AEI', group: 'thinktank', sub: '军事与安全',
    party: 'R', state: '—', stateZh: '—', since: '2005', birth: '1970', hot: 3,
    tags: ['对华鹰派', '国防'],
    sum: 'AEI 中国研究负责人之一，前美中经济与安全评估委员会（USCC）成员，长期主张对华技术脱钩与强化对台军售。',
    prof: {
      origin: '—', edu: ['哈佛大学', '波士顿学院'],
      career: [['2000s', 'USCC 成员、国防部顾问'], ['2005–', 'AEI 中国研究高级研究员']],
      china: { level: '鹰派', text: '把中国视为美国「最长期的战略对手」，主张全面限制技术出口、切断军民融合链条、强化第一岛链军事部署。' },
      quotes: [{ date: '2026', text: '「与中国的技术合作，等于给对手递工具。」', note: '国会作证' }]
    }
  },
  {
    id: 'pillsbury', en: 'Michael Pillsbury', zh: '白邦瑞',
    role: '传统基金会中国战略高级研究员', org: 'Heritage Foundation', group: 'thinktank', sub: '军事与安全',
    party: 'R', state: '—', stateZh: '—', since: '2018', birth: '1945', hot: 3,
    tags: ['对华鹰派', '《百年马拉松》'],
    sum: '《百年马拉松》作者，特朗普第一任期国防部顾问，是华盛顿「中国长期谋取全球主导」叙事的代表人物。',
    prof: {
      origin: '—', edu: ['斯坦福大学', '哈佛大学 博士'],
      career: [['1980s', '兰德公司、国务院官员'], ['2017–2018', '国防部中国事务顾问'], ['2018–', '传统基金会高级研究员']],
      china: { level: '鹰派（文明竞争）', text: '认为中国有百年计划取代美国成为全球霸主，主张全面对抗、限制接触，反对任何「G2 共治」设想。' },
      quotes: [{ date: '2015', text: '「中国正在跑一场百年马拉松，而美国还在短跑。」', note: '《百年马拉松》核心论点' }]
    }
  },
  {
    id: 'heath', en: 'Timothy Heath', zh: '蒂莫西·希思',
    role: '兰德公司高级防务研究员', org: 'RAND', group: 'thinktank', sub: '军事与安全',
    party: '—', state: '—', stateZh: '—', since: '2010', birth: '1975', hot: 2,
    tags: ['解放军研究', '军事评估'],
    sum: '兰德公司研究解放军作战概念与后勤的资深研究员，常以解放军官方文本与演习为分析依据。',
    prof: {
      origin: '—', edu: ['加州大学 博士'],
      career: [['2010–', 'RAND 高级防务研究员'], ['多次', '美国空军、海军委托的解放军研究项目负责人']],
      china: { level: '能力评估派', text: '认为解放军在联合作战与后勤上进步显著但仍有短板，反对低估对手，也反对夸大「即刻威胁」。' },
      quotes: [{ date: '2026', text: '「评估解放军，最好读它自己的条令，而不是读它的宣传。」', note: 'RAND 报告' }]
    }
  }
]

module.exports = { THINKTANK }
