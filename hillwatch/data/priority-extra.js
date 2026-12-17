// 军情与军工重点补录人物。
// 只记录可由机构官网核对的基础身份；详细小传由 scripts/sync-profiles.js 更新。
const PRIORITY_EXTRA = [
  {
    id: 'michael-ellis', en: 'Michael Ellis', zh: '迈克尔·埃利斯',
    role: '中央情报局副局长', roleEn: 'Deputy Director of the CIA',
    group: 'intelligence', sub: '中央情报局', party: 'R', hot: 4,
    tags: ['CIA', '情报'], sourceUrl: 'https://www.cia.gov/about/director-of-cia'
  },
  {
    id: 'joshua-rudd', en: 'Gen. Joshua M. Rudd', zh: '约书亚·鲁德',
    role: '网络司令部司令 / 国家安全局局长', roleEn: 'Commander, U.S. Cyber Command; Director, NSA',
    group: 'intelligence', sub: '国家安全局', party: '—', hot: 4,
    tags: ['NSA', '网络司令部'], sourceUrl: 'https://www.nsa.gov/Press-Room/Digital-Media-Center/Biographies/Biography-View-Page/Article/4439868/general-joshua-m-rudd-usa/'
  },
  {
    id: 'tim-kosiba', en: 'Tim Kosiba', zh: '蒂姆·科西巴',
    role: '国家安全局副局长', roleEn: 'Deputy Director, NSA',
    group: 'intelligence', sub: '国家安全局', party: '—', hot: 3,
    tags: ['NSA'], sourceUrl: 'https://www.nsa.gov/Press-Room/Digital-Media-Center/Biographies/Biography-View-Page/Article/4374240/tim-kosiba/'
  },
  {
    id: 'aaron-lukas', en: 'Aaron Lukas', zh: '亚伦·卢卡斯',
    role: '国家情报总监首席副手', roleEn: 'Principal Deputy Director of National Intelligence',
    group: 'intelligence', sub: '国家情报总监办公室', party: '—', hot: 3,
    tags: ['ODNI', '情报'], sourceUrl: 'https://dni.gov/leadership'
  },
  {
    id: 'james-taiclet', en: 'James D. Taiclet', zh: '詹姆斯·泰克莱特',
    role: '洛克希德·马丁董事长、总裁兼 CEO', roleEn: 'Chairman, President and CEO, Lockheed Martin',
    group: 'defense', sub: '航空与导弹', party: '—', hot: 5,
    tags: ['军工', 'F-35', '导弹'], sourceUrl: 'https://www.lockheedmartin.com/en-us/who-we-are/leadership-governance/james-taiclet.html'
  },
  {
    id: 'christopher-calio', en: 'Christopher T. Calio', zh: '克里斯托弗·卡利奥',
    role: 'RTX 董事长兼 CEO', roleEn: 'Chairman and CEO, RTX',
    group: 'defense', sub: '航电与动力', party: '—', hot: 4,
    tags: ['军工', '雷神', '普惠'], sourceUrl: 'https://www.rtx.com/who-we-are/our-leadership/christopher-calio'
  },
  {
    id: 'kathy-warden', en: 'Kathy J. Warden', zh: '凯西·沃登',
    role: '诺斯罗普·格鲁曼董事长兼 CEO', roleEn: 'Chairman and CEO, Northrop Grumman',
    group: 'defense', sub: '航空与战略威慑', party: '—', hot: 5,
    tags: ['军工', 'B-21'], sourceUrl: 'https://www.northropgrumman.com/who-we-are/leadership/kathy-warden'
  },
  {
    id: 'kelly-ortberg', en: 'Kelly Ortberg', zh: '凯利·奥特伯格',
    role: '波音总裁兼 CEO', roleEn: 'President and CEO, Boeing',
    group: 'defense', sub: '航空与军用飞机', party: '—', hot: 4,
    tags: ['军工', '航空'], sourceUrl: 'https://www.boeing.com/company/executive-biographies'
  },
  {
    id: 'phebe-novakovic', en: 'Phebe N. Novakovic', zh: '菲比·诺瓦科维奇',
    role: '通用动力董事长兼 CEO', roleEn: 'Chairman and CEO, General Dynamics',
    group: 'defense', sub: '陆战与船舶系统', party: '—', hot: 4,
    tags: ['军工', '坦克', '潜艇'], sourceUrl: 'https://www.gd.com/about-gd/our-leadership'
  },
  {
    id: 'christopher-kubasik', en: 'Christopher E. Kubasik', zh: '克里斯托弗·库巴西克',
    role: 'L3Harris 董事长兼 CEO', roleEn: 'Chairman and CEO, L3Harris Technologies',
    group: 'defense', sub: '通信与电子战', party: '—', hot: 3,
    tags: ['军工', '电子战'], sourceUrl: 'https://www.l3harris.com/about/leadership'
  },
  {
    id: 'palmer-luckey', en: 'Palmer Luckey', zh: '帕尔默·拉基',
    role: 'Anduril 创始人兼 CEO', roleEn: 'Founder and CEO, Anduril Industries',
    group: 'defense', sub: '自主系统与人工智能', party: '—', hot: 4,
    tags: ['军工', '无人机', 'AI'], sourceUrl: 'https://www.anduril.com/about'
  },
  {
    id: 'alex-karp', en: 'Alex Karp', zh: '亚历克斯·卡普',
    role: 'Palantir 创始人兼 CEO', roleEn: 'Founder and CEO, Palantir Technologies',
    group: 'defense', sub: '数据与情报分析', party: '—', hot: 4,
    tags: ['军工', '数据', '情报'], sourceUrl: 'https://www.palantir.com/about/leadership/'
  }
]

module.exports = { PRIORITY_EXTRA }
