// 美国政坛人物主数据（人工整理 + 公开资料）
// 说明：本文件为「白宫 / 内阁 / 其他」板块的丰富档案；参议员与众议员基础名册见 members.js
// 数据核对时间：2026-11-19

const WH = [
  {
    id: 'trump', en: 'Donald J. Trump', zh: '唐纳德·特朗普',
    role: '美国总统', roleEn: 'President of the United States',
    group: 'whitehouse', tier: 'core', party: 'R', state: 'FL', stateZh: '佛罗里达州',
    since: '2025-01-20', birth: '1946', hot: 5,
    tags: ['总统', '共和党', 'MAGA'],
    sum: '第45任、第47任美国总统。2024年赢回白宫后推行关税、移民驱逐与联邦机构改革；2026年中期选举共和党失去两院，进入「跛脚」阶段。',
    prof: {
      origin: '纽约市皇后区出生，家族为房地产商；现居佛罗里达州海湖庄园。',
      edu: ['福特汉姆大学（转学）', '宾夕法尼亚大学沃顿商学院 经济学学士（1968）'],
      career: [
        ['1971', '接手家族房地产公司，更名特朗普集团，业务扩展至酒店、赌场、高尔夫'],
        ['2004–2015', '主持真人秀《学徒》，成为全美知名电视人物'],
        ['2017–2021', '第45任总统；2019、2021年两度遭众议院弹劾，均获参议院宣告无罪'],
        ['2024-11', '击败民主党候选人，赢得第二个非连续任期'],
        ['2025-01', '就职第47任总统，设立「政府效率部」，大规模加征关税、推进驱逐行动'],
        ['2026-11', '中期选举共和党失去参众两院；11月18–19日赴深圳出席APEC并举行中俄美三方会晤']
      ],
      china: { level: '交易型强硬', text: '以关税为主要杠杆的对华政策：2025年起对华加征高额关税并多次延长/调整休战安排，强调「对等」与制造业回流；在台湾、科技出口管制上保持高压，同时保留元首外交渠道，2026年11月赴深圳出席APEC。' },
      quotes: [
        { date: '2026-11', text: '「他们（民主党）得回去管这个国家。」', note: '在佛罗里达就内阁成员遭弹劾威胁答记者问' },
        { date: '2026-11', text: '承认伊朗战争与油价是共和党中期选举失利的部分原因，但表示「不后悔」发动军事行动。', note: '接受《华尔街日报》《福克斯》采访' }
      ]
    }
  },
  {
    id: 'vance', en: 'JD Vance', zh: 'JD·万斯',
    role: '美国副总统', roleEn: 'Vice President of the United States',
    group: 'whitehouse', tier: 'core', party: 'R', state: 'OH', stateZh: '俄亥俄州',
    since: '2025-01-20', birth: '1984', hot: 5,
    tags: ['副总统', '2028热门'],
    sum: '《乡下人的悲歌》作者，2022年当选俄亥俄州联邦参议员，2025年出任副总统。中期选举后公开将共和党失利归因于伊朗战争，被视为2028年共和党总统提名头号热门。',
    prof: {
      origin: '俄亥俄州米德尔敦（Middletown）成长，父母离异、由外祖父母抚养。',
      edu: ['俄亥俄州立大学 政治学与哲学学士（2009）', '耶鲁法学院 法学博士（2013）'],
      career: [
        ['2003–2007', '美国海军陆战队服役，赴伊拉克担任战地记者/公共事务'],
        ['2016', '出版回忆录《乡下人的悲歌》，成为解释「铁锈带」政治的畅销书'],
        ['2023–2025', '俄亥俄州联邦参议员'],
        ['2025-01', '就任副总统，兼任参议院议长'],
        ['2026-11', '公开表示伊朗战争是共和党中期选举惨败的原因，与白宫立场出现温差']
      ],
      china: { level: '经济民族主义强硬', text: '将中国视为美国制造业与就业的主要竞争者，支持高关税与供应链回流；在科技与投资领域主张更严格限制，但措辞侧重「美国工人」而非意识形态对抗。' },
      quotes: [
        { date: '2026-11', text: '「如果你想说这场战争值得，值得为此丢掉参议院六年，那你就这么说吧……但所有人都知道我们为什么输了。」', note: '中期选举后于社交媒体发文' }
      ]
    }
  },
  {
    id: 'miller', en: 'Stephen Miller', zh: '斯蒂芬·米勒',
    role: '白宫办公厅主任', roleEn: 'White House Chief of Staff',
    group: 'whitehouse', tier: 'core', party: 'R', state: 'CA', stateZh: '加利福尼亚州',
    since: '2026-11-09', birth: '1985', hot: 5,
    tags: ['办公厅主任', '移民政策'],
    sum: '特朗普移民与强硬政策的主要设计者。2026年11月9日接替苏茜·怀尔斯出任白宫办公厅主任，是中期选举惨败后白宫首次重大人事调整。',
    prof: {
      origin: '加州圣莫尼卡出生，犹太裔家庭。',
      edu: ['杜克大学 政治学学士（2007）'],
      career: [
        ['2017–2021', '特朗普第一任期高级顾问，主导旅行禁令与移民政策'],
        ['2025–2026', '白宫负责政策的副办公厅主任，实际主导驱逐行动与联邦机构精简'],
        ['2026-11-09', '接任白宫办公厅主任']
      ],
      china: { level: '对华强硬（聚焦安全与移民）', text: '主要关注对华技术竞争与「中国渗透」议题，支持限制中国公民签证与学术交流，主张供应链「去风险」；在贸易谈判中非主导人物。' },
      quotes: [
        { date: '2025', text: '多次将大规模驱逐行动称为「恢复法治的首要任务」。', note: '政策表态' }
      ]
    }
  },
  {
    id: 'rubio', en: 'Marco Rubio', zh: '马尔科·鲁比奥',
    role: '国务卿 兼 总统国家安全事务助理', roleEn: 'Secretary of State & National Security Advisor',
    group: 'whitehouse', tier: 'cabinet', party: 'R', state: 'FL', stateZh: '佛罗里达州',
    since: '2025-01-21', birth: '1971', hot: 5,
    tags: ['国务卿', '国安顾问', '2028热门'],
    sum: '首位同时担任国务卿与国安顾问的官员（基辛格之后）。前佛罗里达州联邦参议员，长期对华鹰派。2026年11月陪同特朗普出席深圳APEC。',
    prof: {
      origin: '佛罗里达州迈阿密，古巴裔移民家庭。',
      edu: ['佛罗里达大学 政治学学士（1993）', '迈阿密大学 法学博士（1996）'],
      career: [
        ['2000–2008', '佛罗里达州众议员，2006–2008年任州众议院议长'],
        ['2011–2025', '佛罗里达州联邦参议员，任参议院情报委员会副主席、外交关系委员会成员'],
        ['2016', '参加共和党总统初选'],
        ['2025-01', '就任国务卿；5月起代理总统国家安全事务助理'],
        ['2026-09', '正式兼任国家安全事务助理'],
        ['2026-11', '赴深圳出席APEC，称中期选举不影响外交工作']
      ],
      china: { level: '鹰派', text: '美国政坛最系统的对华批评者之一：主张在科技、军事、意识形态全面竞争，推动《维吾尔人权政策法》等法案；2020年及2025年两度被中方列入制裁名单。任国务卿后仍强调「去风险」与盟友协同，同时主导对华关税谈判的外交配套。' },
      quotes: [
        { date: '2020', text: '「中国共产党是我们这一代人面对的最大的地缘政治威胁。」', note: '参议院演讲，多次重申' },
        { date: '2026-11', text: '「我们会继续做我们的工作，国会做他们的……这就是我们的制度。」', note: '中期选举后答记者问' }
      ]
    }
  },
  {
    id: 'bessent', en: 'Scott Bessent', zh: '斯科特·贝森特',
    role: '财政部长', roleEn: 'Secretary of the Treasury',
    group: 'whitehouse', tier: 'cabinet', party: 'R', state: 'SC', stateZh: '南卡罗来纳州',
    since: '2025-01-28', birth: '1962', hot: 4,
    tags: ['财政', '关税谈判'],
    sum: '对冲基金投资人出身，特朗普关税与减税议程的核心执行者，主导与主要贸易伙伴的谈判，是市场最关注的阁员之一。',
    prof: {
      origin: '南卡罗来纳州康韦，成长于南卡小镇。',
      edu: ['耶鲁大学 政治学学士（1984）'],
      career: [
        ['1991–2015', '索罗斯基金管理公司合伙人，1992年参与做空英镑'],
        ['2015–2024', '创立 Key Square 资本'],
        ['2025-01', '就任财政部长，兼任消费者金融保护局代理局长等职'],
        ['2025–2026', '主导「对等关税」谈判与减税法案的财政测算']
      ],
      china: { level: '务实强硬（经贸主导）', text: '将关税视为谈判工具而非目的，主张以「分阶段、可核查」的协议换取采购与市场准入；同时推动对华投资审查与美元体系安全，反对全面脱钩。' },
      quotes: [
        { date: '2025', text: '称关税是「重塑全球贸易规则的工具」，强调最终目标是制造业回流与财政收入。', note: '国会听证与媒体采访' }
      ]
    }
  },
  {
    id: 'hegseth', en: 'Pete Hegseth', zh: '皮特·赫格塞思',
    role: '国防部长', roleEn: 'Secretary of Defense',
    group: 'whitehouse', tier: 'cabinet', party: 'R', state: 'MN', stateZh: '明尼苏达州',
    since: '2025-01-25', birth: '1980', hot: 5,
    tags: ['国防', '弹劾风波'],
    sum: '前福克斯新闻主持人、陆军国民警卫队退役少校。2026年因伊朗战争与也门、加勒比海军事行动面临8项弹劾条款，11月10日众议院程序性表决将其搁置。',
    prof: {
      origin: '明尼苏达州明尼阿波利斯，成长于新泽西州。',
      edu: ['普林斯顿大学 政治学学士（2003）', '哈佛大学肯尼迪学院 公共政策硕士（2013）'],
      career: [
        ['2003–2014', '陆军国民警卫队军官，赴伊拉克、阿富汗服役'],
        ['2014–2024', '福克斯新闻撰稿人、节目主持人'],
        ['2025-01', '以副总统打破平局的一票获参议院确认，出任国防部长'],
        ['2025', '「信号门」群聊泄密事件中受批评'],
        ['2026-11-10', '众议院以211:204将弹劾条款转交司法委员会，实际搁置']
      ],
      china: { level: '军事鹰派', text: '将中国称为「步调威胁（pacing threat）」，主张把军力重心转向印太、加速造船与导弹产能、要求盟友提高军费；在台湾问题上支持强化「不对称防卫」与军售交付。' },
      quotes: [
        { date: '2026-11', text: '称针对他的弹劾是「闹剧」与「政治表演」，将指控斥为「诽谤」，并表示会「继续作战」。', note: '五角大楼记者会及社交媒体视频' }
      ]
    }
  },
  {
    id: 'blanche', en: 'Todd Blanche', zh: '托德·布兰奇',
    role: '司法部长', roleEn: 'Attorney General',
    group: 'whitehouse', tier: 'cabinet', party: 'R', state: 'NY', stateZh: '纽约州',
    since: '2026-01', birth: '1974', hot: 4,
    tags: ['司法部', '前辩护律师'],
    sum: '特朗普私人辩护律师出身，曾任司法部副部长，2026年接替帕姆·邦迪出任司法部长，主导司法部对「政治化执法」争议的应对。',
    prof: {
      origin: '纽约州皇后区成长。',
      edu: ['美国大学 学士', '布鲁克林法学院 法学博士'],
      career: [
        ['2000s–2024', '纽约南区联邦检察官办公室检察官，后转私人执业'],
        ['2024', '担任特朗普「封口费」案首席辩护律师'],
        ['2025', '出任司法部副部长'],
        ['2026-01', '接任司法部长']
      ],
      china: { level: '关注有限', text: '主要精力在国内执法与移民案件；在对华议题上支持扩大经济间谍与出口管制刑事执法，配合财政部开展跨境调查。' },
      quotes: [
        { date: '2026', text: '强调司法部将「依法而非依政治」办案，同时推进对地方「庇护城市」的联邦诉讼。', note: '就职后表态' }
      ]
    }
  },
  {
    id: 'zacharia', en: 'Katie Zacharia', zh: '凯蒂·扎卡里亚',
    role: '白宫新闻秘书', roleEn: 'White House Press Secretary',
    group: 'whitehouse', tier: 'core', party: 'R', state: '—', stateZh: '—',
    since: '2026-10', birth: '1987', hot: 4,
    tags: ['新闻秘书', '发言人'],
    sum: '第37任白宫新闻秘书，2026年10月接替离职的卡罗琳·莱维特。保守派评论员出身，曾任国土安全部发言人，是白宫对外发声的第一窗口。',
    prof: {
      origin: '美国中西部成长，具体出生地未公开。',
      edu: ['大学本科（传播/政治方向）'],
      career: [
        ['2017–2021', '国土安全部公共事务官员、发言人'],
        ['2021–2026', '保守派媒体评论员，福克斯新闻、《大全新闻》常驻嘉宾'],
        ['2026', '特朗普媒体科技集团「真实社交」高级传播顾问'],
        ['2026-10', '出任白宫新闻秘书']
      ],
      china: { level: '跟随白宫口径', text: '作为发言人基本复述总统与国务卿立场，涉华表态集中于关税、芬太尼与「中国产能过剩」议题。' },
      quotes: [
        { date: '2026-10', text: '「我很荣幸为特朗普总统和美国人民工作……我们会保留并扩大「新媒体席位」。」', note: '首场简报会' }
      ]
    }
  },
  {
    id: 'cheung', en: 'Steven Cheung', zh: '张振熙',
    role: '白宫通讯联络主任', roleEn: 'White House Communications Director',
    group: 'whitehouse', tier: 'core', party: 'R', state: 'CA', stateZh: '加利福尼亚州',
    since: '2025-01', birth: '1982', hot: 3,
    tags: ['通讯', '华裔'],
    sum: '华裔共和党传播操盘手，特朗普2024年竞选团队通讯主任，以强硬、反击式媒体策略著称。',
    prof: {
      origin: '加州萨克拉门托，华裔家庭。',
      edu: ['加州州立大学萨克拉门托分校 计算机科学学士'],
      career: [
        ['2008–2016', '多家共和党竞选团队与国会办公室新闻助理'],
        ['2016–2020', '特朗普白宫战略传播助理'],
        ['2020–2024', '特朗普竞选团队通讯主任'],
        ['2025-01', '出任白宫通讯联络主任']
      ],
      china: { level: '对华强硬', text: '在对华议题上为白宫关税与科技限制政策辩护，强调「美国优先」叙事。' },
      quotes: [{ date: '2026', text: '惯以「假新闻」框架反击主流媒体提问。', note: '简报会风格' }]
    }
  },
  {
    id: 'hassett', en: 'Kevin Hassett', zh: '凯文·哈塞特',
    role: '国家经济委员会主任', roleEn: 'Director, National Economic Council',
    group: 'whitehouse', tier: 'core', party: 'R', state: 'MA', stateZh: '马萨诸塞州',
    since: '2025-01', birth: '1962', hot: 3,
    tags: ['经济', '关税'],
    sum: '经济学家，曾任特朗普第一任期经济顾问委员会主席，是白宫减税与关税政策的主要辩护者。',
    prof: {
      origin: '马萨诸塞州格林菲尔德。',
      edu: ['斯沃斯莫尔学院 学士', '宾夕法尼亚大学 经济学博士'],
      career: [
        ['1990s', '美联储理事会经济学家、哥伦比亚大学商学院教授'],
        ['2017–2019', '白宫经济顾问委员会主席'],
        ['2020–2024', '美国企业研究所研究员'],
        ['2025-01', '出任国家经济委员会主任']
      ],
      china: { level: '经贸强硬', text: '支持对华加征关税与产业补贴，认为中国「产能过剩」冲击美国制造业，同时强调谈判可带来采购承诺。' },
      quotes: [{ date: '2026', text: '多次表示关税「没有引发通胀」，将物价压力归因于能源与战争。', note: '电视采访' }]
    }
  },
  {
    id: 'wiles', en: 'Susie Wiles', zh: '苏茜·怀尔斯',
    role: '前白宫办公厅主任（现转任特朗普政治团队）', roleEn: 'Former White House Chief of Staff',
    group: 'whitehouse', tier: 'former', party: 'R', state: 'FL', stateZh: '佛罗里达州',
    since: '2025-01-20', birth: '1957', hot: 3,
    tags: ['前办公厅主任'],
    sum: '特朗普第二任期首任办公厅主任，被称为「冰女士」，2026年11月7日离任，转任特朗普政治运作团队负责人。',
    prof: {
      origin: '新泽西州，长期在佛罗里达州从事政治咨询。',
      edu: ['马里兰大学 学士'],
      career: [
        ['1980s', '里根白宫日程安排办公室'],
        ['2016–2024', '特朗普佛州竞选操盘手，2024年竞选联合主席'],
        ['2025-01', '出任白宫办公厅主任（史上首位女性）'],
        ['2026-11', '中期选举后离任，转任政治团队']
      ],
      china: { level: '不公开表态', text: '作为幕僚长极少公开谈外交，主要职责为统筹总统议程与人事。' },
      quotes: [{ date: '2026-11', text: '「今天是我作为白宫办公厅主任的最后一天……我的承诺不会改变。」', note: '离任声明' }]
    }
  },
  {
    id: 'leavitt', en: 'Karoline Leavitt', zh: '卡罗琳·莱维特',
    role: '前白宫新闻秘书', roleEn: 'Former White House Press Secretary',
    group: 'whitehouse', tier: 'former', party: 'R', state: 'NH', stateZh: '新罕布什尔州',
    since: '2025-01', birth: '1997', hot: 3,
    tags: ['前新闻秘书'],
    sum: '史上最年轻的白宫新闻秘书（28岁上任），2026年8月离职。以高频简报与「新媒体席位」制度闻名。',
    prof: {
      origin: '新罕布什尔州，意大利裔家庭。',
      edu: ['圣安塞姆学院 传播学学士（2019）'],
      career: [
        ['2019–2021', '白宫新闻办公室助理新闻秘书'],
        ['2022', '竞选新罕布什尔州联邦众议员（落败）'],
        ['2024', '特朗普竞选团队全国新闻秘书'],
        ['2025-01', '出任白宫新闻秘书'],
        ['2026-08', '离职']
      ],
      china: { level: '跟随白宫口径', text: '涉华表态集中于芬太尼、关税与「中国威胁」叙事。' },
      quotes: [{ date: '2026-11', text: '称特朗普选择斯蒂芬·米勒任办公厅主任是「完美的选择」。', note: '社交媒体' }]
    }
  }
];

const CABINET = [
  { id: 'burgum', en: 'Doug Burgum', zh: '道格·伯古姆', role: '内政部长', roleEn: 'Secretary of the Interior', party: 'R', state: 'ND', stateZh: '北达科他州', since: '2025-02', birth: '1956', hot: 2, tags: ['内政', '能源'], sum: '前北达科他州州长，软件企业家出身，主管联邦土地与能源开发审批。' },
  { id: 'rollins', en: 'Brooke Rollins', zh: '布鲁克·罗林斯', role: '农业部长', roleEn: 'Secretary of Agriculture', party: 'R', state: 'TX', stateZh: '得克萨斯州', since: '2025-02', birth: '1972', hot: 2, tags: ['农业'], sum: '前国内政策委员会主任、America First Policy Institute 创办人，主管农业补贴与关税补偿。' },
  { id: 'lutnick', en: 'Howard Lutnick', zh: '霍华德·卢特尼克', role: '商务部长', roleEn: 'Secretary of Commerce', party: 'R', state: 'NY', stateZh: '纽约州', since: '2025-02', birth: '1961', hot: 4, tags: ['商务', '出口管制'], sum: 'Cantor Fitzgerald 前 CEO，主管出口管制与关税执行，是对华科技限制的关键人物。' },
  { id: 'sonderling', en: 'Keith Sonderling', zh: '基思·桑德林', role: '劳工部长（代理）', roleEn: 'Acting Secretary of Labor', party: 'R', state: 'FL', stateZh: '佛罗里达州', since: '2026', birth: '1979', hot: 1, tags: ['劳工'], sum: '2026年接替离任的查韦斯-德雷默，此前任劳工部副部长。' },
  { id: 'kennedy', en: 'Robert F. Kennedy Jr.', zh: '小罗伯特·肯尼迪', role: '卫生与公众服务部长', roleEn: 'Secretary of Health and Human Services', party: 'R', state: 'NY', stateZh: '纽约州', since: '2025-02', birth: '1954', hot: 4, tags: ['卫生', 'MAHA'], sum: '肯尼迪家族成员，疫苗质疑者，主导「让美国再次健康」议程与食品添加剂、药品定价改革。' },
  { id: 'turner', en: 'Scott Turner', zh: '斯科特·特纳', role: '住房与城市发展部长', roleEn: 'Secretary of Housing and Urban Development', party: 'R', state: 'TX', stateZh: '得克萨斯州', since: '2025-02', birth: '1972', hot: 1, tags: ['住房'], sum: '前 NFL 球员、得州州议员，主管住房补贴与城市政策。' },
  { id: 'duffy', en: 'Sean Duffy', zh: '肖恩·达菲', role: '交通部长', roleEn: 'Secretary of Transportation', party: 'R', state: 'WI', stateZh: '威斯康星州', since: '2025-01', birth: '1971', hot: 2, tags: ['交通'], sum: '前威斯康星州联邦众议员、真人秀明星，主管航空安全与基础设施。' },
  { id: 'wright', en: 'Chris Wright', zh: '克里斯·赖特', role: '能源部长', roleEn: 'Secretary of Energy', party: 'R', state: 'CO', stateZh: '科罗拉多州', since: '2025-02', birth: '1965', hot: 2, tags: ['能源'], sum: '油气压裂企业 Liberty Energy 创办人，主张「能源主导」，推动核电与化石能源扩张。' },
  { id: 'mcmahon', en: 'Linda McMahon', zh: '琳达·麦克马洪', role: '教育部长', roleEn: 'Secretary of Education', party: 'R', state: 'CT', stateZh: '康涅狄格州', since: '2025-03', birth: '1948', hot: 3, tags: ['教育'], sum: '世界摔角娱乐（WWE）前 CEO、小企业管理局前局长，主导教育部权力下放与学贷改革。' },
  { id: 'collins', en: 'Doug Collins', zh: '道格·柯林斯', role: '退伍军人事务部长', roleEn: 'Secretary of Veterans Affairs', party: 'R', state: 'GA', stateZh: '佐治亚州', since: '2025-02', birth: '1966', hot: 1, tags: ['退伍军人'], sum: '前佐治亚州联邦众议员、空军预备役上校。' },
  { id: 'mullin', en: 'Markwayne Mullin', zh: '马克韦恩·马林', role: '国土安全部长', roleEn: 'Secretary of Homeland Security', party: 'R', state: 'OK', stateZh: '俄克拉何马州', since: '2026-03', birth: '1977', hot: 3, tags: ['国土安全', '移民'], sum: '前俄克拉何马州联邦参议员，2026年3月接替克里斯蒂·诺姆，主管移民执法与边境事务。' },
  { id: 'zeldin', en: 'Lee Zeldin', zh: '李·泽尔丁', role: '环境保护署署长', roleEn: 'Administrator, EPA', party: 'R', state: 'NY', stateZh: '纽约州', since: '2025-01', birth: '1980', hot: 2, tags: ['环保'], sum: '前纽约州联邦众议员，推动放松环保监管与「能源主导」议程。' },
  { id: 'vought', en: 'Russell Vought', zh: '拉塞尔·沃特', role: '管理和预算办公室主任', roleEn: 'Director, Office of Management and Budget', party: 'R', state: 'VA', stateZh: '弗吉尼亚州', since: '2025-02', birth: '1976', hot: 3, tags: ['预算', '机构改革'], sum: 'Project 2025 主要作者之一，主导联邦预算削减与机构重组。' },
  { id: 'clayton', en: 'Jay Clayton', zh: '杰伊·克莱顿', role: '国家情报总监', roleEn: 'Director of National Intelligence', party: 'R', state: 'PA', stateZh: '宾夕法尼亚州', since: '2026', birth: '1966', hot: 2, tags: ['情报'], sum: '前 SEC 主席、纽约南区联邦检察官，2026年接替图尔西·加巴德出任国家情报总监。' },
  { id: 'ratcliffe', en: 'John Ratcliffe', zh: '约翰·拉特克利夫', role: '中央情报局局长', roleEn: 'Director of the CIA', party: 'R', state: 'TX', stateZh: '得克萨斯州', since: '2025-01', birth: '1965', hot: 3, tags: ['情报'], sum: '前国家情报总监、得州联邦众议员，情报系统「对华优先」路线的推动者。' },
  { id: 'greer', en: 'Jamieson Greer', zh: '贾米森·格里尔', role: '美国贸易代表', roleEn: 'U.S. Trade Representative', party: 'R', state: '—', stateZh: '—', since: '2025-02', birth: '1980', hot: 4, tags: ['贸易', '关税'], sum: '贸易律师出身，莱特希泽门生，对华关税与 WTO 诉讼的具体操盘人。' },
  { id: 'loeffler', en: 'Kelly Loeffler', zh: '凯利·莱夫勒', role: '小企业管理局局长', roleEn: 'Administrator, SBA', party: 'R', state: 'GA', stateZh: '佐治亚州', since: '2025-02', birth: '1970', hot: 1, tags: ['小企业'], sum: '前佐治亚州联邦参议员、Bakkt 前 CEO。' }
];

const OTHER = [
  { id: 'patel', en: 'Kash Patel', zh: '卡什·帕特尔', role: '联邦调查局局长', roleEn: 'Director of the FBI', party: 'R', state: 'NY', stateZh: '纽约州', since: '2025-02', birth: '1980', hot: 3, tags: ['执法', '情报'], sum: '前国防部幕僚长、众议院情报委员会助理，主导 FBI 改革与「深层政府」清查，争议不断。' },
  { id: 'waltz', en: 'Mike Waltz', zh: '迈克·沃尔茨', role: '常驻联合国代表', roleEn: 'U.S. Ambassador to the UN', party: 'R', state: 'FL', stateZh: '佛罗里达州', since: '2025', birth: '1974', hot: 2, tags: ['联合国', '前国安顾问'], sum: '前国安顾问，因「信号门」离任后转任驻联合国大使；绿色贝雷帽退役上校。' },
  { id: 'roberts', en: 'John G. Roberts Jr.', zh: '约翰·罗伯茨', role: '联邦最高法院首席大法官', roleEn: 'Chief Justice of the United States', party: '—', state: 'MD', stateZh: '马里兰州', since: '2005-09-29', birth: '1955', hot: 3, tags: ['最高法院'], sum: '2005年由小布什提名，近年多次在总统豁免权、行政权扩张案件中撰写多数意见，被视为法院「制度主义者」一翼。' },
  { id: 'thomas', en: 'Clarence Thomas', zh: '克拉伦斯·托马斯', role: '联邦最高法院大法官', roleEn: 'Associate Justice', party: '—', state: 'GA', stateZh: '佐治亚州', since: '1991-10-23', birth: '1948', hot: 3, tags: ['最高法院', '保守派'], sum: '任职时间最长的现任大法官，保守派法律运动的精神领袖，2023年起陷入礼品与利益冲突争议。' },
  { id: 'alito', en: 'Samuel Alito', zh: '塞缪尔·阿利托', role: '联邦最高法院大法官', roleEn: 'Associate Justice', party: '—', state: 'NJ', stateZh: '新泽西州', since: '2006-01-31', birth: '1950', hot: 2, tags: ['最高法院', '保守派'], sum: '2022年推翻 Roe v. Wade 意见书起草人。' },
  { id: 'sotomayor', en: 'Sonia Sotomayor', zh: '索尼娅·索托马约尔', role: '联邦最高法院大法官', roleEn: 'Associate Justice', party: '—', state: 'NY', stateZh: '纽约州', since: '2009-08-08', birth: '1954', hot: 3, tags: ['最高法院', '自由派'], sum: '首位拉美裔大法官，自由派阵营资深成员，近年健康问题引发关注。' },
  { id: 'kagan', en: 'Elena Kagan', zh: '埃琳娜·卡根', role: '联邦最高法院大法官', roleEn: 'Associate Justice', party: '—', state: 'NY', stateZh: '纽约州', since: '2010-08-07', birth: '1960', hot: 2, tags: ['最高法院', '自由派'], sum: '前联邦总检察长，自由派中最擅长跨意识形态结盟的一位。' },
  { id: 'gorsuch', en: 'Neil Gorsuch', zh: '尼尔·戈萨奇', role: '联邦最高法院大法官', roleEn: 'Associate Justice', party: '—', state: 'CO', stateZh: '科罗拉多州', since: '2017-04-10', birth: '1967', hot: 2, tags: ['最高法院', '保守派'], sum: '特朗普第一任期首位提名大法官，文本主义者，在印第安部落权利案中多次跨线。' },
  { id: 'kavanaugh', en: 'Brett Kavanaugh', zh: '布雷特·卡瓦诺', role: '联邦最高法院大法官', roleEn: 'Associate Justice', party: '—', state: 'MD', stateZh: '马里兰州', since: '2018-10-06', birth: '1965', hot: 2, tags: ['最高法院', '保守派'], sum: '2018年确认过程因性侵指控引发全国争议。' },
  { id: 'barrett', en: 'Amy Coney Barrett', zh: '艾米·科尼·巴雷特', role: '联邦最高法院大法官', roleEn: 'Associate Justice', party: '—', state: 'IN', stateZh: '印第安纳州', since: '2020-10-27', birth: '1972', hot: 3, tags: ['最高法院', '保守派'], sum: '2020年大选前火速确认，近年在堕胎、行政权案件中显露独立的司法风格。' },
  { id: 'jackson', en: 'Ketanji Brown Jackson', zh: '凯坦吉·布朗·杰克逊', role: '联邦最高法院大法官', roleEn: 'Associate Justice', party: '—', state: 'FL', stateZh: '佛罗里达州', since: '2022-06-30', birth: '1970', hot: 3, tags: ['最高法院', '自由派'], sum: '首位非裔女性大法官，前联邦公设辩护人。' },
  { id: 'newsom', en: 'Gavin Newsom', zh: '加文·纽森', role: '加利福尼亚州州长', roleEn: 'Governor of California', party: 'D', state: 'CA', stateZh: '加利福尼亚州', since: '2019-01-07', birth: '1967', hot: 5, tags: ['州长', '2028热门'], sum: '民主党全国知名度最高的州长之一，2025年起高调「对抗特朗普」，被视为2028年总统提名热门。' },
  { id: 'shapiro', en: 'Josh Shapiro', zh: '乔什·夏皮罗', role: '宾夕法尼亚州州长', roleEn: 'Governor of Pennsylvania', party: 'D', state: 'PA', stateZh: '宾夕法尼亚州', since: '2023-01-17', birth: '1973', hot: 4, tags: ['州长', '2028热门'], sum: '2026年轻松连任，中间路线代表，2028年大选关键摇摆州掌门人。' },
  { id: 'whitmer', en: 'Gretchen Whitmer', zh: '格蕾琴·惠特默', role: '密歇根州州长', roleEn: 'Governor of Michigan', party: 'D', state: 'MI', stateZh: '密歇根州', since: '2019-01-01', birth: '1971', hot: 4, tags: ['州长'], sum: '连任两届，聚焦制造业与堕胎权议题，2026年中期选举为民主党在密歇根助选。' },
  { id: 'pritzker', en: 'JB Pritzker', zh: 'JB·普利兹克', role: '伊利诺伊州州长', roleEn: 'Governor of Illinois', party: 'D', state: 'IL', stateZh: '伊利诺伊州', since: '2019-01-14', birth: '1965', hot: 3, tags: ['州长'], sum: '凯悦家族继承人，民主党大金主，2025年起在移民执法冲突中与联邦政府正面交锋。' },
  { id: 'beshear', en: 'Andy Beshear', zh: '安迪·贝希尔', role: '肯塔基州州长', roleEn: 'Governor of Kentucky', party: 'D', state: 'KY', stateZh: '肯塔基州', since: '2019-12-10', birth: '1977', hot: 3, tags: ['州长', '红州民主党'], sum: '在深红州两度当选的民主党人，被视为党内「可 electable」的中间派样板。' },
  { id: 'moore', en: 'Wes Moore', zh: '韦斯·摩尔', role: '马里兰州州长', roleEn: 'Governor of Maryland', party: 'D', state: 'MD', stateZh: '马里兰州', since: '2023-01-18', birth: '1978', hot: 3, tags: ['州长'], sum: '退伍军人、前非营利组织 CEO，民主党新生代代表人物。' },
  { id: 'hochul', en: 'Kathy Hochul', zh: '凯茜·霍楚尔', role: '纽约州州长', roleEn: 'Governor of New York', party: 'D', state: 'NY', stateZh: '纽约州', since: '2021-08-24', birth: '1958', hot: 3, tags: ['州长'], sum: '2026年竞选连任，面临党内进步派与共和党双向压力。' },
  { id: 'desantis', en: 'Ron DeSantis', zh: '罗恩·德桑蒂斯', role: '佛罗里达州州长（任期至2027年1月）', roleEn: 'Governor of Florida', party: 'R', state: 'FL', stateZh: '佛罗里达州', since: '2019-01-08', birth: '1978', hot: 3, tags: ['州长', '前总统参选人'], sum: '2024年共和党初选败于特朗普后回归佛州，任内推动强硬移民与文化议题立法。' },
  { id: 'hinojosa', en: 'Gina Hinojosa', zh: '吉娜·伊诺霍萨', role: '得克萨斯州州长（当选）', roleEn: 'Governor-elect of Texas', party: 'D', state: 'TX', stateZh: '得克萨斯州', since: '2027-01', birth: '1973', hot: 5, tags: ['州长', '2026翻蓝'], sum: '2026年11月击败共和党对手，成为得州数十年来首位民主党州长，被视为本轮「蓝潮」最大象征。' },
  { id: 'bottoms', en: 'Keisha Lance Bottoms', zh: '凯莎·兰斯·博特姆斯', role: '佐治亚州州长（当选）', roleEn: 'Governor-elect of Georgia', party: 'D', state: 'GA', stateZh: '佐治亚州', since: '2027-01', birth: '1970', hot: 4, tags: ['州长', '2026翻蓝'], sum: '前亚特兰大市长、拜登政府总统人事办公室主任，将成为美国首位民选非裔女性州长。' },
  { id: 'donalds', en: 'Byron Donalds', zh: '拜伦·唐纳兹', role: '佛罗里达州州长（当选）', roleEn: 'Governor-elect of Florida', party: 'R', state: 'FL', stateZh: '佛罗里达州', since: '2027-01', birth: '1978', hot: 4, tags: ['州长', 'MAGA'], sum: '前佛州联邦众议员、众议院自由核心小组成员，2026年险胜当选佛州州长，成为该州首位非裔州长。' },
  { id: 'martin', en: 'Ken Martin', zh: '肯·马丁', role: '民主党全国委员会主席', roleEn: 'Chair, Democratic National Committee', party: 'D', state: 'MN', stateZh: '明尼苏达州', since: '2025-02', birth: '1973', hot: 2, tags: ['政党机构'], sum: '明尼苏达州民主党-农民-劳工党长期主席，2025年当选 DNC 主席，主导2026年中期选举布局。' }
];

module.exports = { WHITE_HOUSE: WH, CABINET, OTHER };
