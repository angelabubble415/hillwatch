// 美国军方高层（数据核对：2026-11-19）
// 说明：美军无党派；此处保留 party:'—' 以便统一渲染
// 职务与任期以国防部、各军种官网公开信息为准

const MILITARY = [
  {
    id: 'caine', en: 'Gen. Dan Caine', zh: '丹·凯恩',
    role: '参谋长联席会议主席', roleEn: 'Chairman of the Joint Chiefs of Staff',
    group: 'military', sub: '参谋长联席会议', party: '—', state: 'NY', stateZh: '纽约州',
    since: '2025-04-11', birth: '1968', hot: 5,
    tags: ['最高军职', '空军上将'],
    sum: '第 22 任参联会主席，F-16 战斗机飞行员出身，曾任中情局军事事务副局长。特朗普打破惯例从退役将领中提拔，是伊朗、委内瑞拉军事行动的直接军事顾问。',
    prof: {
      origin: '纽约州埃尔迈拉（Elmira）出生。',
      edu: ['弗吉尼亚军事学院 经济学学士（1990）', '美国军事大学 空战研究硕士'],
      career: [
        ['1990', '通过 ROTC 入伍，F-16 飞行员、武器教官'],
        ['2018–2019', '打击 ISIS 联军副司令（伊拉克、叙利亚）'],
        ['2021–2024', '中央情报局军事事务副局长'],
        ['2024-12', '以空军上将身份退役，转入防务投资机构'],
        ['2025-04-11', '经参议院确认，出任参谋长联席会议主席']
      ],
      china: { level: '军事竞争主导', text: '公开承认美国造船业落后于中国，主张加速造舰、弹药产能与无人系统部署，把兵力重心转向印太；同时强调「综合威慑」，避免与中方直接冲突。2026 年多次表示应寻找从伊朗冲突中脱身的路径。' },
      quotes: [
        { date: '2025-06', text: '「美国的造船业落后于中国，俄罗斯太平洋舰队的现代化也构成威胁。」', note: '上任后首次公开表态' },
        { date: '2026-10', text: '「战争的形态正以史上最快的速度变化，我们必须把工业界和作战人员放进同一个房间。」', note: '空军预备役会议演讲' }
      ]
    }
  },
  {
    id: 'mahoney', en: 'Gen. Christopher J. Mahoney', zh: '克里斯托弗·马奥尼',
    role: '参谋长联席会议副主席', roleEn: 'Vice Chairman of the Joint Chiefs of Staff',
    group: 'military', sub: '参谋长联席会议', party: '—', state: '—', stateZh: '—',
    since: '2025', birth: '1964', hot: 3, tags: ['海军陆战队上将', '副职'],
    sum: '参联会副主席，海军陆战队上将，负责联合需求与战区协同，是五角大楼预算与作战需求之间的关键协调人。',
    prof: {
      origin: '—', edu: ['美国海军学院', '国防大学'],
      career: [['1980s–', '海军陆战队飞行员、F-35 项目与作战部门任职'], ['2025–', '出任参联会副主席']],
      china: { level: '印太优先', text: '支持把资源向印太倾斜，主张提高远程打击与后勤韧性。' },
      quotes: [{ date: '2026', text: '强调「联合部队必须为高强度冲突做准备，而不是为治安战优化」。', note: '国防部简报' }]
    }
  },
  {
    id: 'paparo', en: 'Adm. Samuel Paparo', zh: '塞缪尔·帕帕罗',
    role: '印太司令部司令', roleEn: 'Commander, U.S. Indo-Pacific Command',
    group: 'military', sub: '战区司令部', party: '—', state: 'PA', stateZh: '宾夕法尼亚州',
    since: '2024-05', birth: '1964', hot: 5, tags: ['印太', '海军上将'],
    sum: '美军印太战区最高指挥官，航母飞行员出身。任内推动「地狱景观」无人系统计划、关岛与菲律宾基地强化，是台海与南海议题上曝光度最高的美军将领。',
    prof: {
      origin: '宾夕法尼亚州莫顿（Morton）出生，意大利裔家庭。',
      edu: ['美国海军学院（1987）', '老道明大学 国际研究硕士', '海军研究生院'],
      career: [
        ['1987–', '海军飞行员，F-14/F/A-18 飞行员，累计飞行 6000 小时'],
        ['2017–2018', '第五航母打击群司令'],
        ['2021–2024', '太平洋舰队司令'],
        ['2024-05', '就任印太司令部司令']
      ],
      china: { level: '强硬威慑', text: '将中国称为「步步紧逼的威胁」，主张以无人系统、分散基地与盟友联演构建「地狱景观」式威慑；公开表示若台海开战美军将介入，同时强调威慑的目的在于避免战争。' },
      quotes: [
        { date: '2024', text: '「如果中国舰队进入台湾海峡，美军将把它变成一片无人地狱。」', note: '《华盛顿邮报》访谈，引发广泛报道' }
      ]
    }
  },
  {
    id: 'cooper', en: 'Adm. Brad Cooper', zh: '布拉德·库珀',
    role: '中央司令部司令', roleEn: 'Commander, U.S. Central Command',
    group: 'military', sub: '战区司令部', party: '—', state: '—', stateZh: '—',
    since: '2025-07', birth: '1967', hot: 4, tags: ['中东', '伊朗行动'],
    sum: '中央司令部司令，负责中东、中亚与波斯湾。2026 年对伊朗军事行动的战区执行者，同时主管对也门胡塞武装与加勒比海反毒行动的兵力协调。',
    prof: {
      origin: '—', edu: ['美国海军学院', '哈佛肯尼迪学院'],
      career: [['2010s', '第五舰队司令（驻巴林）'], ['2021–2025', '副中央司令部司令'], ['2025-07', '就任中央司令部司令']],
      china: { level: '关注有限', text: '战区重心在中东，涉华表态多与能源航道、伊朗与中国的军事技术合作有关。' },
      quotes: [{ date: '2026', text: '在国会闭门简报中承认伊朗战事「消耗了原本用于印太的弹药储备」。', note: '据议员转述' }]
    }
  },
  {
    id: 'grynkewich', en: 'Gen. Alexus Grynkewich', zh: '亚历克苏斯·格林凯维奇',
    role: '欧洲司令部司令', roleEn: 'Commander, U.S. European Command',
    group: 'military', sub: '战区司令部', party: '—', state: '—', stateZh: '—',
    since: '2024-07', birth: '1968', hot: 3, tags: ['欧洲', '北约'],
    sum: '欧洲司令部司令兼北约盟军最高司令，空军上将，负责俄乌战争背景下的东翼防御与对乌军援协调。',
    prof: {
      origin: '—', edu: ['美国空军学院', '空军指挥与参谋学院'],
      career: [['2010s', '中东与中央司令部空军作战主管'], ['2022–2024', '空军中央司令部司令'], ['2024-07', '就任欧洲司令部司令']],
      china: { level: '同盟视角', text: '主张北约在印太议题上与日本、韩国、澳大利亚对接，把中国视为「系统性挑战」但非欧洲战区首要任务。' },
      quotes: [{ date: '2026', text: '称「欧洲的安全与印太的安全已经无法分开讨论」。', note: '北约会议发言' }]
    }
  },
  {
    id: 'guillot', en: 'Gen. Gregory Guillot', zh: '格雷戈里·吉约',
    role: '北方司令部司令', roleEn: 'Commander, U.S. Northern Command',
    group: 'military', sub: '战区司令部', party: '—', state: '—', stateZh: '—',
    since: '2024-02', birth: '1966', hot: 3, tags: ['本土防御', '加勒比'],
    sum: '北方司令部司令兼北美防空司令部（NORAD）司令，负责本土防御、加勒比海行动与对委内瑞拉的军事部署。',
    prof: {
      origin: '—', edu: ['美国空军学院', '空军战争学院'],
      career: [['2010s', '印太与中东战斗机部队指挥'], ['2022–2024', '中央司令部空军司令'], ['2024-02', '就任北方司令部司令']],
      china: { level: '间接', text: '主要关注本土与西半球，涉华议题集中于中国在拉美的港口与通信基础设施投资。' },
      quotes: [{ date: '2026', text: '称美军在加勒比的行动「同时服务于反毒与大国竞争两块棋盘」。', note: '参议院听证' }]
    }
  },
  {
    id: 'brunson', en: 'Gen. Xavier Brunson', zh: '泽维尔·布伦森',
    role: '驻韩美军司令 / 联合国军司令部司令', roleEn: 'Commander, U.S. Forces Korea',
    group: 'military', sub: '战区司令部', party: '—', state: '—', stateZh: '—',
    since: '2024-12', birth: '1966', hot: 3, tags: ['朝鲜半岛', '陆军上将'],
    sum: '驻韩美军兼联合国军司令部司令，陆军上将，负责 2.85 万驻韩美军与朝核威慑，同时协调美日韩三边安全合作。',
    prof: {
      origin: '—', edu: ['汉普顿大学', '美国陆军战争学院'],
      career: [['2010s', '第1骑兵师、第1军指挥'], ['2022–2024', '第一军军长'], ['2024-12', '就任驻韩美军司令']],
      china: { level: '同盟协同', text: '推动美日韩三边联演机制化，关注朝俄军事合作与中国在半岛的影响力。' },
      quotes: [{ date: '2026-07', text: '在美日韩三边参谋长会议后称「三边合作是应对朝核与地区挑战的关键」。', note: '联合声明' }]
    }
  },
  {
    id: 'george', en: 'Gen. Randy George', zh: '兰迪·乔治',
    role: '陆军参谋长', roleEn: 'Chief of Staff of the Army',
    group: 'military', sub: '军种首长', party: '—', state: '—', stateZh: '—',
    since: '2023-09', birth: '1964', hot: 3, tags: ['陆军', '转型'],
    sum: '第 41 任陆军参谋长，推动陆军「接触中转型」，重点发展远程火力、无人机与分散式指挥。',
    prof: {
      origin: '—', edu: ['西点军校（1988）', '奥本大学 硕士'],
      career: [['2010s', '第4步兵师、驻欧陆军指挥'], ['2022–2023', '陆军副参谋长'], ['2023-09', '就任陆军参谋长']],
      china: { level: '陆军现代化对标', text: '以中国陆军远程火力与造船能力为参照，推动「多域特遣部队」部署到印太。' },
      quotes: [{ date: '2026', text: '称陆军必须「在接触中转型，而不是等战争开始再改」。', note: '协会年会演讲' }]
    }
  },
  {
    id: 'allvin', en: 'Gen. David Allvin', zh: '大卫·阿尔文',
    role: '空军参谋长', roleEn: 'Chief of Staff of the Air Force',
    group: 'military', sub: '军种首长', party: '—', state: '—', stateZh: '—',
    since: '2023-11', birth: '1965', hot: 3, tags: ['空军', '敏捷作战'],
    sum: '空军参谋长，C-17 运输机飞行员出身，主导「敏捷作战部署」（ACE）概念，应对西太平洋基地脆弱性。',
    prof: {
      origin: '—', edu: ['美国空军学院（1986）', '特洛伊大学 硕士'],
      career: [['2010s', '驻欧空军、太平洋空军作战主管'], ['2020–2023', '空军副参谋长'], ['2023-11', '就任空军参谋长']],
      china: { level: '基地韧性优先', text: '认为美军在西太的固定基地易受导弹打击，主张分散部署、快速修复跑道与无人协同。' },
      quotes: [{ date: '2026', text: '「我们不能假设战争第一天还有完好的大型基地。」', note: '空军协会会议' }]
    }
  },
  {
    id: 'smith', en: 'Gen. Eric Smith', zh: '埃里克·史密斯',
    role: '海军陆战队司令', roleEn: 'Commandant of the Marine Corps',
    group: 'military', sub: '军种首长', party: '—', state: '—', stateZh: '—',
    since: '2023-09', birth: '1965', hot: 3, tags: ['海军陆战队', 'Force Design'],
    sum: '海军陆战队司令，「部队设计 2030」改革的主导者，裁撤坦克、强化反舰导弹与小型分布式部队，明确以第一岛链作战为模板。',
    prof: {
      origin: '—', edu: ['杜兰大学', '美国军事大学'],
      career: [['2010s', '第1陆战师、陆战第1远征军指挥'], ['2021–2023', '陆战队副司令'], ['2023-09', '就任司令']],
      china: { level: '以中国为模板的转型', text: '公开表示陆战队改革「就是为西太平洋的对华冲突做准备」，主张在岛链内实施海上拒止。' },
      quotes: [{ date: '2026', text: '「部队设计不是为了反叛乱，是为了在一个具体战区打赢一场具体战争。」', note: '国会听证' }]
    }
  },
  {
    id: 'caudle', en: 'Adm. Daryl Caudle', zh: '达里尔·考德尔',
    role: '海军作战部长', roleEn: 'Chief of Naval Operations',
    group: 'military', sub: '军种首长', party: '—', state: '—', stateZh: '—',
    since: '2025', birth: '1965', hot: 4, tags: ['海军', '造船'],
    sum: '海军作战部长，潜艇军官出身，任内核心议题是舰队规模不足与造船产能瓶颈——这也是美军对华比较中最常被提及的短板。',
    prof: {
      origin: '—', edu: ['美国海军学院（1987）', '老道明大学 工程硕士'],
      career: [['2010s', '潜艇部队指挥、第七潜艇群司令'], ['2021–2025', '舰队司令部司令'], ['2025–', '就任海军作战部长']],
      china: { level: '造舰竞赛', text: '直言中国海军舰艇数量已超美国、造舰速度约为美方数倍，主张借助盟友船厂、扩大无人舰艇以弥补产能差距。' },
      quotes: [{ date: '2026', text: '「我们不是缺设计方案，是缺船厂和工人。」', note: '海军协会会议' }]
    }
  },
  {
    id: 'saltzman', en: 'Gen. Chance Saltzman', zh: '钱斯·萨尔兹曼',
    role: '太空军作战部长', roleEn: 'Chief of Space Operations',
    group: 'military', sub: '军种首长', party: '—', state: '—', stateZh: '—',
    since: '2022-11', birth: '1969', hot: 3, tags: ['太空', '太空军'],
    sum: '太空军第二任作战部长，推动「太空优势」学说与弹性星座架构，重点应对中俄的反卫星能力。',
    prof: {
      origin: '—', edu: ['美国空军学院（1991）', '奥本大学 硕士', '约翰霍普金斯大学 硕士'],
      career: [['2010s', '导弹预警与太空作战部门'], ['2020–2022', '太空作战副部长'], ['2022-11', '就任太空军作战部长']],
      china: { level: '太空竞争', text: '称中国与俄罗斯正在发展「猎杀卫星」能力，主张以扩散式小卫星星座提高 survivability，并建立太空作战规则。' },
      quotes: [{ date: '2026', text: '「太空不是 sanctuary（避难所），我们必须在第一天就能作战。」', note: '太空研讨会' }]
    }
  },
  {
    id: 'lunday', en: 'Adm. Kevin Lunday', zh: '凯文·伦迪',
    role: '海岸警卫队司令', roleEn: 'Commandant of the Coast Guard',
    group: 'military', sub: '军种首长', party: '—', state: '—', stateZh: '—',
    since: '2025-04', birth: '1966', hot: 2, tags: ['海岸警卫队', '北极'],
    sum: '海岸警卫队司令，负责海上执法、搜救与北极存在。近年任务重心向印太海上执法与「灰色地带」对抗倾斜。',
    prof: {
      origin: '—', edu: ['海岸警卫队学院'],
      career: [['2010s', '太平洋区域指挥官'], ['2022–2025', '海岸警卫队副司令'], ['2025-04', '就任司令']],
      china: { level: '海上执法对抗', text: '关注中国海警与渔船队在南海、东海的活动，支持美国海警在印太的「存在外交」。' },
      quotes: [{ date: '2026', text: '称海警是「大国竞争中最常被使用、却最少被讨论的工具」。', note: '智库对话' }]
    }
  }
]

module.exports = { MILITARY }
