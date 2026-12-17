// Hill Watch 人物编制（400 人以内）
// 原则：军情/军工 > 国会/白宫 > 州级人物/智库。
// 国会议员无法在 400 人内全部收录，因此保留全部参议员，
// 众议院保留领导层、重要委员会主席/排名成员、关键选区与高曝光人物。

const MAX_PEOPLE = 400

const HOUSE_PRIORITY = [
  'Speaker', 'Majority Leader', 'Minority Leader', 'Majority Whip', 'Minority Whip',
  'Intelligence', 'Armed Services', 'Foreign Affairs', 'Appropriations', 'Judiciary',
  'Homeland Security', 'Ways and Means', 'Energy and Commerce', 'Financial Services',
  'Oversight', 'Agriculture', 'Natural Resources', 'Transportation', 'Veterans'
]

const EXTRA_OFFICE_IDS = [
  // 白宫 / 内阁 / 情报 / 执法 / 军事：全部保留，不受 400 人压缩影响
  'trump', 'vance', 'miller', 'rubio', 'bessent', 'hegseth', 'blanche',
  'zacharia', 'cheung', 'hassett', 'burgum', 'rollins', 'lutnick', 'sonderling',
  'kennedy', 'turner', 'duffy', 'wright', 'mcmahon', 'collins', 'mullin',
  'zeldin', 'vought', 'clayton', 'ratcliffe', 'greer', 'loeffler', 'patel',
  'waltz', 'roberts', 'thomas', 'alito', 'sotomayor', 'kagan', 'gorsuch',
  'kavanaugh', 'barrett', 'jackson', 'martin',
  // 军方高层
  'caine', 'mahoney', 'paparo', 'cooper', 'grynkewich', 'guillot', 'brunson',
  'george', 'allvin', 'smith', 'caudle',
  // 新增情报与军工关键人物
  'michael-ellis', 'joshua-rudd', 'tim-kosiba', 'aaron-lukas',
  'james-taiclet', 'christopher-calio', 'kathy-warden', 'kelly-ortberg',
  'phebe-novakovic', 'christopher-kubasik', 'palmer-luckey', 'alex-karp'
]

const EXTRA_STATE_IDS = [
  'newsom', 'shapiro', 'whitmer', 'pritzker', 'beshear', 'moore', 'hochul',
  'desantis', 'hinojosa', 'bottoms', 'donalds'
]

function scorePerson(p) {
  if (EXTRA_OFFICE_IDS.includes(p.id)) return 10000
  if (p.group === 'senate') return 9000 + (p.hot || 0) * 100
  if (p.group === 'house') {
    const text = [p.leader, p.role, p.roleEn, p.searchKey].join(' ')
    const important = HOUSE_PRIORITY.some(k => text.toLowerCase().includes(k.toLowerCase()))
    return (important ? 7000 : 1000) + (p.hot || 0) * 100
  }
  if (p.group === 'whitehouse') return 9500 + (p.hot || 0) * 100
  if (p.group === 'military') return 9800 + (p.hot || 0) * 100
  if (p.group === 'intelligence') return 9900 + (p.hot || 0) * 100
  if (p.group === 'defense') return 9850 + (p.hot || 0) * 100
  if (EXTRA_STATE_IDS.includes(p.id)) return 3000 + (p.hot || 0) * 100
  if (p.group === 'thinktank') return 1000 + (p.hot || 0) * 100
  return (p.hot || 0) * 10
}

function selectPeople(all) {
  const sorted = all.slice().sort((a, b) => scorePerson(b) - scorePerson(a))
  const selected = sorted.slice(0, MAX_PEOPLE)
  // 保证核心名单不因个别新字段缺失被挤出
  const ids = new Set(selected.map(p => p.id))
  EXTRA_OFFICE_IDS.forEach(id => {
    const p = all.find(x => x.id === id)
    if (p && !ids.has(id) && selected.length < MAX_PEOPLE) { selected.push(p); ids.add(id) }
  })
  return selected
}

module.exports = { MAX_PEOPLE, selectPeople, scorePerson }
