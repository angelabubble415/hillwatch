// News Bulletin 数据
// 说明：demo 期使用人工整理的真实报道摘要；接入 server/ 后由 RSS 聚合服务自动写入同结构数据
// cat: whitehouse 白宫 | congress 国会 | election 选举 | china 涉华 | economy 经济 | judiciary 司法

const NEWS = [
  // ===== 2026-12-08 快照更新 =====
  {
    id: 'n20261208a', date: '2026-12-08', time: '09:20', cat: 'congress', heat: 5,
    title: '停摆大限逼近：12 月 11 日午夜资金耗尽，参众两院方案现分歧',
    summary: '联邦政府现有拨款将于 12 月 11 日午夜耗尽。众议院共和党准备精简版临时拨款法案（维持至 2027 年 3 月），参议院则寻求涵盖广泛议题的大型综合法案。预测平台 Kalshi 给出的停摆概率约 26%、Polymarket 约 23%。这将是特朗普第二任期第四次停摆。',
    source: '新华财经 / 中国金融信息网', url: 'https://www.cnfin.com/yw-lb/detail/20261208/4505955_1.html',
    people: ['thune', 'schumer', 'jeffries', 'johnson', 'cole']
  },
  {
    id: 'n20261207a', date: '2026-12-07', time: '16:00', cat: 'whitehouse', heat: 5,
    title: '特朗普施压国会：若停摆将从全球撤军并停止对乌援助',
    summary: '特朗普 12 月 7 日在社交媒体称，若民主党导致政府停摆，将把军队从亚洲、欧洲（含北约）、非洲撤回，并停止一切对外援助包括对乌克兰。据《华尔街日报》，国防部长赫格塞思已备好备忘录草案，拟暂停对乌全部支持并从欧洲撤出数千美军。',
    source: '新华社 / 环球网', url: 'https://world.huanqiu.com/article/4ULDF4fnguo',
    people: ['trump', 'hegseth', 'vance']
  },
  {
    id: 'n20261207b', date: '2026-12-07', time: '11:00', cat: 'congress', heat: 4,
    title: '参议院民主党坚持：短期拨款必须限制对伊朗战事资金',
    summary: '马里兰州参议员范霍伦等民主党人发表联合声明，反对任何不限制白宫对伊朗战争拨款的短期协议。共和党参议员柯顿称英伟达芯片丑闻只是中国走私的「冰山一角」。两党围绕国防资金与总统战争权力的博弈仍是达成协议的最大障碍。',
    source: '今日头条 / CBS', url: 'https://www.toutiao.com/article/7714875216391848499/',
    people: ['vanhollen', 'cotton', 'thune', 'schumer']
  },
  {
    id: 'n20261204a', date: '2026-12-04', time: '10:00', cat: 'tech', heat: 5,
    title: '黄仁勋出席参议院听证：芯片出口管制与对华政策成焦点',
    summary: '英伟达 CEO 黄仁勋 12 月 3 日出席参议院银行委员会公开听证，就 AI 芯片优势与出口管制接受质询。他警告对华脱钩等于让出占全球约五成的市场，称英伟达职责是「完全遵守」美国政策。此前 12 月 1 日他经历了近 12 小时的众议院闭门质询。',
    source: '中国日报 / 纽约时报', url: 'https://www.chinadaily.com.cn/a/202612/04/WS6b122006e4b03ebf851a046e.html',
    people: ['scott', 'warren', 'trump']
  },
  {
    id: 'n20261207c', date: '2026-12-07', time: '08:30', cat: 'tech', heat: 4,
    title: '国会酝酿三项对华芯片管制法案，副总统万斯表态支持',
    summary: '在英伟达芯片转运疑云推动下，国会议员本周研议三项法案：「芯片安全法案」（验证出口芯片位置）、「AI 监督法案」（强化国会监督）、「硬件技术多边协调管制法案 MATCH Act」（迫使盟国跟进）。副总统万斯 12 月 7 日表态支持更严格措施。',
    source: '中央社 / 法新社', url: 'https://tw.stock.yahoo.com/news/輝達醜聞延燒-美國會擬推3法案加嚴對中晶片管制-015440131.html',
    people: ['cotton', 'vance', 'scott']
  },
  {
    id: 'n20261206a', date: '2026-12-06', time: '09:00', cat: 'china', heat: 3,
    title: '中方回应芯片管制：限制只会加速关键技术自主',
    summary: '中国日报发表社评，称美国国会拟推动的多边技术管制法案是「麦卡锡式」做法，过度限制只会加速中国自主创新。荷兰首相批评 MATCH Act 破坏全球产业合作。中国电信已采用「国产芯片训练国产模型」路线，昇腾芯片训练性能达英伟达 H100 约 93%。',
    source: '中国日报', url: 'https://www.chinadaily.com.cn/a/202612/06/WS6b1559dbe4b03ebf851a0906.html',
    people: []
  },
  // ===== 2026-11-30 快照更新（最近十天）=====
  {
    id: 'n20261130a', date: '2026-11-30', time: '09:00', cat: 'congress', heat: 5,
    title: '国会复会直面 12 月 11 日拨款大限，停摆风险再起',
    summary: '国会 11 月 30 日复会，距现行临时拨款法案到期仅剩 12 天。2027 财年 12 项常规拨款法案众议院仅通过 3 项、参议院一项未过，两党均表态希望避免停摆，但国防与对伊朗战事拨款仍是核心卡点。众议院议长科尔称已准备好就全年法案展开谈判。',
    source: 'Congressional Research Service / QNC News', url: 'https://qncnews.com/2026/11/29/congress-returns-to-face-december-11-shutdown-deadline-in-final-weeks-of-republican-control',
    people: ['thune', 'schumer', 'jeffries', 'collins', 'murray']
  },
  {
    id: 'n20261129a', date: '2026-11-29', time: '14:30', cat: 'congress', heat: 4,
    title: '两党磋商：用「切断对伊战事专项资金」换取拨款协议',
    summary: '参议院拨款委员会主席柯林斯正研究条款文本，拟为五角大楼补充弹药库存的同时，禁止资金用于延续对伊朗冲突。民主党参议员凯恩已与同僚敲定提案，要求除非获得国会正式开战授权，否则不得用于进攻性行动。共和党领导层尚未接受该条件。',
    source: '环球市场播报', url: 'https://news.qq.com/rain/a/20261125A0G0N800',
    people: ['collins', 'kaine', 'murray', 'thune']
  },
  {
    id: 'n20261126a', date: '2026-11-26', time: '11:20', cat: 'tech', heat: 5,
    title: '英伟达据报暂停向东南亚四国发运搭载其芯片的服务器',
    summary: '据 11 月 26 日消息，英伟达已通知合作伙伴，暂停向马来西亚、新加坡、泰国和印度尼西亚发运搭载其芯片的服务器，恢复时间未定。此前 11 月 19 日美国商务部工业与安全局的新规将这四国（另含巴西）纳入先进芯片出口许可范围。英伟达 11 月 17 日已在董事会新设国家安全与出口管制监督委员会。',
    source: '综合报道（商务部 / 百度百科词条更新）', url: 'https://itpp.mofcom.gov.cn/article/dqhzz/mz/mg/202611/26284.html',
    people: ['lutnick', 'rubio']
  },
  {
    id: 'n20261125a', date: '2026-11-25', time: '10:15', cat: 'china', heat: 5,
    title: '返美一周，特朗普仍在反复「回味」深圳之行',
    summary: '特朗普 11 月 23 日接受美媒专访时再次盛赞深圳「非常干净」，并称中国之行「令人惊叹」；20 日白宫记者会上他详述深圳基建，21—22 日在社交平台连发 30 多张 APEC 照片。分析认为，在共和党中期选举失利、国会即将易主的背景下，深圳 APEC 成果是他维护总统权威的重要外交资本。',
    source: '中国新闻网', url: 'https://www.chinanews.com/gj/2026/11-25/10737589.shtml',
    people: ['trump', 'vance', 'rubio']
  },
  {
    id: 'n20261124a', date: '2026-11-24', time: '16:00', cat: 'military', heat: 4,
    title: '五角大楼与通用、福特洽谈大规模生产军用无人机',
    summary: '据《华尔街日报》援引知情人士报道，美国防部正与通用汽车、福特汽车等制造商洽谈，寻求利用汽车行业装配线提升无人机与关键弹药产能。赫格塞思已于秋季成立专门作战司令部统筹无人机制造。汽车企业高管对加入军工供应链的反应不一，政治风险是主要顾虑。',
    source: '新华社', url: 'https://news.qq.com/rain/a/20261124A0FBZ100',
    people: ['hegseth']
  },
  {
    id: 'n20261124b', date: '2026-11-24', time: '09:30', cat: 'election', heat: 4,
    title: '共和党中期挫败后内部裂痕浮现：万斯、贝森特、卢特尼克各有动作',
    summary: '报道梳理特朗普阵营在中期选举失利后的内部分歧：副总统万斯对败选原因的「定性」引发争议，财政部长贝森特与商务部长卢特尼克在黄仁勋问题上立场对立；资深共和党参议员兰德·保罗、穆尔科斯基与民主党联手限制总统对伊朗动武权限。马斯克亦公开后悔向共和党捐款。',
    source: '腾讯新闻·专栏', url: 'https://news.qq.com/rain/a/20261124A06DKL00',
    people: ['trump', 'vance', 'bessent', 'lutnick', 'paul', 'murkowski']
  },
  {
    id: 'n20261120a', date: '2026-11-20', time: '08:40', cat: 'tech', heat: 4,
    title: '特朗普称将禁止美企在海外新建 AI 数据中心，威胁「巨额税收」',
    summary: '11 月 20 日，特朗普表示将禁止美国公司在海外建设人工智能数据中心，并威胁对相关企业征收「巨额税收」。Meta、谷歌等已在东南亚布局数据中心。分析指出，这与 11 月 19 日生效的先进算力远程访问管制形成组合拳，东南亚 AI 资本流入可能放缓。',
    source: '中国日报', url: 'https://mobile.chinadaily.com.cn/html5/2026-11/26/content_012_6b073e07ed503f94b6829bac.htm',
    people: ['trump']
  },
  {
    id: 'n20261119b', date: '2026-11-19', time: '12:00', cat: 'tech', heat: 4,
    title: 'BIS 新规生效：先进芯片出口五国许可 + 海外算力远程访问管制',
    summary: '美国商务部工业与安全局 11 月 16 日发布临时最终规则，19 日刊登《联邦公报》即时生效：印尼、马来西亚、新加坡、泰国、巴西的先进芯片出口须申请许可；全球任何数据中心向中国（含澳门地区）等受限制国家终端用户提供大规模算力远程访问，须在 90 天内取得许可。拜登时期《AI 扩散规则》被正式撤销。',
    source: '商务部国别贸易投资环境信息网', url: 'https://itpp.mofcom.gov.cn/article/dqhzz/mz/mg/202611/26284.html',
    people: ['lutnick', 'rubio']
  },
  {
    id: 'n20261118a', date: '2026-11-18', time: '15:40', cat: 'military', heat: 4,
    title: '代理海军部长曹向参议院承认：对伊朗战争中使用了「过期」弹药',
    summary: '代理海军部长 Hung Cao 在 11 月 17 日参议院军事委员会提名听证会上称，海军在「史诗之怒」行动和对伊朗战争中重新编码并发射了部分此前被列为不适用的弹药。美军在行动初期已消耗至少 850 枚「战斧」导弹，国防部正推动多年期采购以补充库存。',
    source: 'Defense News', url: 'https://www.defensenews.com/newsletters/daily-news-roundup/2026/11/18/us-navy-used-expired-munitions-during-iran-war-cao-says/',
    people: ['hegseth']
  },
  {
    id: 'n20261115a', date: '2026-11-15', time: '13:10', cat: 'military', heat: 3,
    title: '五角大楼为美军长期驻扎波兰「开绿灯」，白宫 12 月定夺',
    summary: '赫格塞思 11 月 10 日在五角大楼与波兰国防部长会谈后，波兰方面称美方对设立永久基地释放了明确绿灯信号，最终决定将由白宫在 12 月初作出。美军计划增派约 5000 人，波兰已考察比得哥什、波兹南、什切青、弗罗茨瓦夫等选址。',
    source: 'Defense News / 参考消息', url: 'https://www.defensenews.com/?p=87858',
    people: ['hegseth', 'trump']
  },
  {
    id: 'n20261119c', date: '2026-11-19', time: '10:05', cat: 'tech', heat: 3,
    title: '深圳会晤将 AI 治理列入议程，算力管制仍是分歧点',
    summary: 'APEC 领导人会议把人工智能治理列为四大支柱之一，中方提出「开放、公平、非歧视」的合作环境。美方代表团关注的是算力出口管制与模型权重安全，双方在「治理框架」上表述接近、在「管制边界」上仍各说各话。',
    source: '新华社 / 综合报道', url: 'https://www.news.cn/world/20261119/8c7c4b3b857343b68ec69445a62c8d93/c.html',
    people: ['rubio', 'lutnick', 'greer', 'matheny']
  },
  {
    id: 'n20261119k', date: '2026-11-19', time: '07:30', cat: 'china', heat: 2,
    title: '智库速评：深圳会晤的三个观察点',
    summary: '布鲁金斯学会何瑞恩认为元首会晤的价值在于「给竞争装上护栏」；CSIS 甘思德关注是否重启经贸工作组；卡内基海恩斯则提示技术管制议题正在从商务部向国安会集中。三家机构的判断一致：成果将体现在机制而非声明。',
    source: 'Brookings / CSIS / Carnegie', url: '',
    people: ['hass', 'kennedy_cs', 'haines']
  },
  {
    id: 'n20261117t', date: '2026-11-17', time: '15:20', cat: 'tech', heat: 2,
    title: '中期选举改写数据中心政策：AI 用电与地方反对成新变量',
    summary: '布鲁金斯学会分析指出，2026 年中期选举后，多个州议会易手将改变数据中心选址、电价分摊与税收优惠的政策环境。AI 算力扩张带来的电力缺口，正从技术问题变成地方政治问题。',
    source: 'Brookings Institution', url: 'https://www.brookings.edu/',
    people: ['hassett', 'lutnick', 'rouse']
  },
  {
    id: 'n20261116m', date: '2026-11-16', time: '11:10', cat: 'military', heat: 3,
    title: '海军作战部长：造船产能是「最紧迫的短板」',
    summary: '考德尔在海军协会会议上再次警告，美国造船能力与中国存在数量级差距，主张借用盟友船厂、扩大无人舰艇建造，并要求国会通过多年期采购授权。AEI 的伊格伦随即撰文呼应，称「预算不是问题，产能才是问题」。',
    source: '海军协会 / AEI', url: '',
    people: ['caudle', 'eaglen', 'hegseth']
  },
  {
    id: 'n20261114t', date: '2026-11-14', time: '09:40', cat: 'tech', heat: 2,
    title: '白宫与硅谷就 AI 行政令适用范围磋商，开源模型成焦点',
    summary: '据多家美国媒体报道，白宫与主要 AI 企业就行政令的适用范围进行闭门磋商，争议集中在开源模型是否纳入安全评估、以及模型权重出口是否适用出口管制。国家经济委员会与商务部在尺度上存在分歧。',
    source: '综合报道', url: '',
    people: ['hassett', 'lutnick', 'matheny', 'cheung']
  },
  {
    id: 'n20261112m', date: '2026-11-12', time: '20:15', cat: 'military', heat: 3,
    title: '加勒比行动后美军调整兵力，北方司令部任务范围扩大',
    summary: '在委内瑞拉行动结束后，五角大楼调整加勒比海兵力部署，北方司令部承担的禁毒与海上拦截任务显著增加。中央司令部则因伊朗战事持续承压，两个战区的资源分配矛盾浮上台面。',
    source: '综合报道 / 国防部', url: '',
    people: ['guillot', 'cooper', 'hegseth', 'caine']
  },
  {
    id: 'n20261110m', date: '2026-11-10', time: '18:30', cat: 'military', heat: 2,
    title: '凯恩访问巴拿马运河，重申西半球军事存在',
    summary: '参联会主席凯恩 11 月 9 日访问巴拿马城，视察运河船闸并与运河管理局副局长会晤。此行被视为美方在运河通行费与「中国影响力」议题上的一次姿态展示。',
    source: '美国参谋长联席会议', url: 'https://www.jcs.mil/Media/News/News-Display/Article/4645637/readout-of-the-chairman-of-the-joint-chiefs-of-staff-gen-dan-caines-meeting-wit',
    people: ['caine', 'guillot']
  },
  {
    id: 'n20261108m', date: '2026-11-08', time: '14:00', cat: 'military', heat: 2,
    title: '五角大楼推进指挥体系重组，拟合并部分后勤司令部',
    summary: '据美方官员透露，五角大楼正推进自 2025 年底启动的指挥结构改革，考虑合并部分战区后勤与运输司令部，以腾出资源投向印太。国会两党均要求国防部先提交评估报告再动编制。',
    source: '综合报道', url: '',
    people: ['caine', 'hegseth', 'mahoney']
  },
  {
    id: 'n20261105t', date: '2026-11-05', time: '17:45', cat: 'tech', heat: 2,
    title: '参议院两党推动《芯片法案》二期补贴的附加条件审查',
    summary: '中期选举后，参议院两党议员提出对芯片补贴二期项目增加「就业与产能兑现」审查条款，要求受补贴企业在美产能达到承诺比例。半导体行业协会警告，附加条件可能拖慢亚利桑那与俄亥俄工厂进度。',
    source: 'The Hill / 综合报道', url: '',
    people: ['schumer', 'cotton', 'lutnick']
  },
  {
    id: 'n20261119a', date: '2026-11-19', time: '09:20', cat: 'china', heat: 3,
    title: '中俄美元首在深圳举行三方会晤，系首次三边同席',
    summary: '会晤安排在 APEC 领导人非正式会议期间，外界预期议题涉及俄乌局势、伊朗问题、核军控与人工智能治理。这是三国元首首次以三边形式同席，也是特朗普此次亚洲行的核心议程。',
    source: '新华社 / 综合报道', url: 'https://www.news.cn/world/20261119/8c7c4b3b857343b68ec69445a62c8d93/c.html',
    people: ['trump', 'rubio']
  },
  {
    id: 'n20261119b', date: '2026-11-19', time: '08:05', cat: 'china', heat: 2,
    title: 'APEC 深圳会议开幕，中方宣布设立「亚太共同体研究中心」',
    summary: '中方在领导人会议上提出强化经贸、联通、创新、发展「四梁八柱」，并宣布提供 2000 万美元资助 APEC 务实合作。美方代表团由特朗普率领，国务卿鲁比奥、财长贝森特、贸易代表格里尔随行。',
    source: '新华社', url: '',
    people: ['rubio', 'bessent', 'greer']
  },
  {
    id: 'n20261118a', date: '2026-11-18', time: '21:40', cat: 'china', heat: 3,
    title: '特朗普抵达深圳出席 APEC，随行名单含 15 名以上官员',
    summary: '白宫公布的随行名单包括国务卿鲁比奥、财长贝森特、商务部长卢特尼克、办公厅主任米勒、贸易代表格里尔、国家经济委员会主任哈塞特、通讯联络主任张振熙等。这是特朗普第二任期首次访华。',
    source: 'ABC / 国会山报 / 中新网', url: '',
    people: ['trump', 'rubio', 'bessent', 'lutnick', 'miller', 'greer', 'hassett', 'cheung']
  },
  {
    id: 'n20261117a', date: '2026-11-17', time: '19:10', cat: 'whitehouse', heat: 2,
    title: '特朗普称「可能会做几项人事调整」，白宫人事震荡未完',
    summary: '在接受《60分钟》采访时，特朗普表示「我爱我的内阁」，但不排除进一步调整。此前他已用斯蒂芬·米勒替换办公厅主任苏茜·怀尔斯，并称中期选举失利「与内阁无关」。',
    source: 'CBS / Newsweek', url: 'https://www.newsweek.com/susie-wiles-exit-chief-of-staff-pete-hegseth-12672553',
    people: ['trump', 'miller', 'wiles', 'lutnick', 'duffy', 'patel']
  },
  {
    id: 'n20261116a', date: '2026-11-16', time: '11:30', cat: 'whitehouse', heat: 2,
    title: '鲁比奥：中期选举失利不影响美国外交，将继续「做我们的工作」',
    summary: '启程赴巴黎出席 G7 外长会前，鲁比奥对记者表示权力分立「在美国并不罕见」，并重申对伊朗军事行动的支持，称「有时做正确的事并不受欢迎」。他拒绝评论战争是否为共和党败选原因。',
    source: 'CNN', url: 'https://cnn.it/3UlbXpp',
    people: ['rubio']
  },
  {
    id: 'n20261115a', date: '2026-11-15', time: '16:00', cat: 'congress', heat: 2,
    title: '民主党准备接管国会，杰弗里斯拟推「生活成本」百日议程',
    summary: '众议院民主党人开始与共和党交接委员会席位，计划在 2027 年 1 月复会后优先推动降低药品与住房成本、延长医保补贴，并启动对白宫的多项监督调查。杰弗里斯称弹劾「目前不是优先事项」。',
    source: 'Reuters / 综合报道', url: '',
    people: ['jeffries', 'clark', 'schumer', 'casar']
  },
  {
    id: 'n20261114a', date: '2026-11-14', time: '18:25', cat: 'congress', heat: 2,
    title: '众议院共和党领袖之争：斯卡利斯对决乔丹',
    summary: '议长约翰逊宣布不再担任下届少数党领袖后，多数党领袖斯卡利斯与司法委员会主席乔丹相继宣布参选。两人 2023 年都曾角逐议长未果，此番对决将决定共和党在少数地位下的路线。',
    source: 'Reuters', url: 'https://www.usnews.com/news/politics/articles/2026-11-04/factbox-how-democrats-victory-will-reshuffle-party-leadership-in-congress',
    people: ['scalise', 'jordan', 'johnson']
  },
  {
    id: 'n20261112a', date: '2026-11-12', time: '14:05', cat: 'congress', heat: 1,
    title: '图恩获共和党参议员一致支持，留任党团领袖',
    summary: '尽管失去参议院多数，共和党参议员仍以口头表决方式支持图恩继续担任领袖。图恩表示将与白宫合作「阻止民主党极端主义最糟糕的冲动」，但在关税与人事提名上将保留独立空间。',
    source: '综合报道', url: '',
    people: ['thune', 'scott', 'grassley']
  },
  {
    id: 'n20261110a', date: '2026-11-10', time: '22:50', cat: 'congress', heat: 3,
    title: '赫格塞思弹劾案遭程序性搁置：211 票对 204 票',
    summary: '众议院以 211:204 将马西提出的 8 项弹劾条款转交司法委员会，实际意味着本届国会任期内不再推进。8 项条款多涉及伊朗战争未经国会授权、违反《战争权力决议》，以及也门与加勒比海军事行动。11 名民主党议员缺席投票引发党内批评。',
    source: '华尔街日报 / 华盛顿邮报 / 百度百科', url: 'https://baike.baidu.com/item/11%C2%B79%E7%BE%8E%E5%9B%BD%E9%98%B2%E9%83%A8%E9%95%BF%E9%81%AD%E5%BC%B9%E5%8A%BE%E4%BA%8B%E4%BB%B6/69675886',
    people: ['hegseth', 'massie', 'johnson', 'clark', 'trump']
  },
  {
    id: 'n20261110b', date: '2026-11-10', time: '09:15', cat: 'whitehouse', heat: 2,
    title: '赫格塞思否认违法，称弹劾是「政治表演」',
    summary: '在五角大楼记者会上，赫格塞思称弹劾条款是「诽谤」，表示会「继续作战」。特朗普在投票前给他打出「A+++」评价，副总统万斯也公开力挺，但党内对伊朗战事的不满并未平息。',
    source: '五角大楼记者会 / 综合报道', url: '',
    people: ['hegseth', 'trump', 'vance']
  },
  {
    id: 'n20261109a', date: '2026-11-09', time: '07:50', cat: 'whitehouse', heat: 3,
    title: '斯蒂芬·米勒出任白宫办公厅主任，接替苏茜·怀尔斯',
    summary: '特朗普在「真实社交」宣布，副办公厅主任米勒自 11 月 9 日起接任办公厅主任，怀尔斯转任特朗普政治团队。这是中期选举惨败后白宫的首次重大人事调整，被视为强硬路线进一步主导。',
    source: 'Newsweek / Truth Social', url: 'https://www.newsweek.com/susie-wiles-exit-chief-of-staff-pete-hegseth-12672553',
    people: ['miller', 'trump', 'wiles', 'leavitt']
  },
  {
    id: 'n20261109b', date: '2026-11-09', time: '12:30', cat: 'congress', heat: 2,
    title: '马西提出 8 项弹劾条款，指控防长滥权',
    summary: '肯塔基州共和党众议员托马斯·马西独自提出针对赫格塞思的弹劾决议，指控其未经国会授权推动对伊朗军事行动、违反《战争权力决议》、报复民主党参议员等。他是唯一投票反对搁置动议的共和党人。',
    source: '综合报道', url: '',
    people: ['massie', 'hegseth']
  },
  {
    id: 'n20261107a', date: '2026-11-07', time: '17:45', cat: 'whitehouse', heat: 2,
    title: '怀尔斯离任：「今天是我作为办公厅主任的最后一天」',
    summary: '苏茜·怀尔斯在 X 上确认离任，称服务总统是「一生的荣誉」，将转任特朗普政治运作团队。特朗普称她「做得非常出色」，并解释换人是因为「有时候人生中你必须做出改变」。',
    source: 'X / Newsweek', url: 'https://www.newsweek.com/susie-wiles-exit-chief-of-staff-pete-hegseth-12672553',
    people: ['wiles', 'trump']
  },
  {
    id: 'n20261105a', date: '2026-11-05', time: '20:10', cat: 'whitehouse', heat: 3,
    title: '万斯公开与总统切割：伊朗战争是共和党惨败的原因',
    summary: '副总统万斯在社交媒体发文，称「任何关于我们何去何从的诚实讨论都必须从这里开始」，并讽刺「如果你想说这场战争值得为此丢掉参议院六年，那你就这么说吧」。他与特朗普在对伊政策上的温差公开化。',
    source: 'CNN', url: 'https://cnn.it/3UlbXpp',
    people: ['vance', 'trump', 'rubio']
  },
  {
    id: 'n20261104a', date: '2026-11-04', time: '06:30', cat: 'election', heat: 3,
    title: '民主党横扫两院：参议院至少 54 席，众议院 237 席',
    summary: '民主党在 11 月 3 日中期选举中夺回参众两院控制权，参议院翻转 7 个共和党席位（含堪萨斯、南卡罗来纳），众议院已过半数。舒默称「美国人民把红砖墙拆成了一堆砖」，杰弗里斯将成为首位非裔议长。',
    source: 'Reuters / CGTN / SBS', url: 'https://www.sbs.com.au/news/article/who-are-chuck-schumer-and-hakeem-jeffries-the-new-democrat-congress-leaders/no33o0df2',
    people: ['schumer', 'jeffries', 'thune', 'trump']
  },
  {
    id: 'n20261104b', date: '2026-11-04', time: '10:00', cat: 'congress', heat: 2,
    title: '卡萨尔：25 名新议员加入进步派党团，史上最大新人班',
    summary: '国会进步派党团主席格雷格·卡萨尔在国会山记者会宣布，至少 25 名新当选众议员将加入 CPC，「这是史上规模最大的进步派新人班」，其中多人翻盘红区。党内进步派与中间派的张力随之上升。',
    source: 'CNN', url: 'https://cnn.it/3UlbXpp',
    people: ['casar', 'ocasio-cortez', 'jeffries']
  },
  {
    id: 'n20261103a', date: '2026-11-03', time: '23:55', cat: 'election', heat: 3,
    title: '得州翻蓝：塔拉里科当选参议员，伊诺霍萨当选州长',
    summary: '民主党人詹姆斯·塔拉里科在得克萨斯州击败共和党对手当选联邦参议员，吉娜·伊诺霍萨同时赢下州长选举。得州自 1990 年代以来首次出现民主党州长，被视为本轮选举最具象征意义的结果。',
    source: 'CGTN / VCG', url: 'https://news.cgtn.com/news/2026-11-04/US-midterms-2026-Five-key-takeaways-as-Democrats-sweep-Congress-1RNuNTtD5G8/share_amp.html',
    people: ['talarico', 'hinojosa', 'cruz', 'graham']
  },
  {
    id: 'n20261103b', date: '2026-11-03', time: '23:30', cat: 'election', heat: 2,
    title: '博特姆斯当选佐治亚州长，将成为首位民选非裔女性州长',
    summary: '前亚特兰大市长、拜登政府总统人事办公室主任凯莎·兰斯·博特姆斯赢下佐治亚州长选举。同州民主党参议员奥索夫、沃诺克均成功连任。',
    source: 'CGTN', url: '',
    people: ['bottoms', 'ossoff', 'warnock']
  },
  {
    id: 'n20261103c', date: '2026-11-03', time: '23:10', cat: 'election', heat: 2,
    title: '唐纳兹险胜佛州州长选举，成为该州首位非裔州长',
    summary: '共和党众议员拜伦·唐纳兹以微弱优势击败民主党对手，接替任期届满的德桑蒂斯。这是共和党在本轮选举中少有的亮点。',
    source: 'CGTN', url: '',
    people: ['donalds', 'desantis']
  },
  {
    id: 'n20261102a', date: '2026-11-02', time: '08:20', cat: 'economy', heat: 2,
    title: '选前最后民调：生活成本与油价是选民首要关切',
    summary: '多家民调显示，燃油、食品价格上涨与伊朗战争是选民不满的主要来源。哈塞特在电视采访中坚持关税「没有引发通胀」，将物价压力归因于能源与地缘冲突，此番说法在选后遭到党内质疑。',
    source: 'CBS / 综合报道', url: '',
    people: ['hassett', 'bessent', 'trump']
  },
  {
    id: 'n20261010a', date: '2026-10-10', time: '09:00', cat: 'whitehouse', heat: 1,
    title: '扎卡里亚出任第 37 任白宫新闻秘书',
    summary: '特朗普任命保守派评论员、前国土安全部发言人凯蒂·扎卡里亚接替 8 月底离职的卡罗琳·莱维特。她在首场简报会上表示将保留并扩大「新媒体席位」。',
    source: '新华社 / 白宫', url: 'https://www.whitehouse.gov/releases/2026/10/katie-zacharia-delivers-powerful-inaugural-briefing-as-37th-white-house-press-secretary',
    people: ['zacharia', 'leavitt', 'trump']
  }
];

module.exports = { NEWS };
