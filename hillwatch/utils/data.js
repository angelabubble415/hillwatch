const { SENATORS, REPRESENTATIVES } = require('../data/members')
const { WHITE_HOUSE, CABINET, OTHER } = require('../data/officials')
const { MILITARY } = require('../data/military')
const { THINKTANK } = require('../data/thinktank')
const { PROFILES, ELECTED } = require('../data/profiles')
const { PRIORITY_EXTRA } = require('../data/priority-extra')
const { selectPeople } = require('../data/people-scope')
const fs = require('fs')
const path = require('path')

// 新闻与日报支持运行时替换（云开发 / 自建 API 拉取后注入）；默认用内置快照兜底
let NEWS = require('../data/news').NEWS
let DIGESTS = require('../data/digest').DIGESTS

const PARTY_NAME = { R: '共和党', D: '民主党', I: '独立', '—': '无党派' }

// 议员照片的远端基址：部署 server 并通过审核后填入 https 域名（如 'https://api.xxx.com/'）
const PHOTO_BASE = ''

// 英文职务 -> 中文
function zhTitle(t) {
  if (!t) return ''
  const map = [
    ['Speaker of the House', '众议院议长'],
    ['House Majority Leader', '众议院多数党领袖'],
    ['House Minority Leader', '众议院少数党领袖'],
    ['House Majority Whip', '众议院多数党党鞭'],
    ['House Minority Whip', '众议院少数党党鞭'],
    ['Senate Majority Leader', '参议院多数党领袖'],
    ['Senate Minority Leader', '参议院少数党领袖'],
    ['Senate Majority Whip', '参议院多数党党鞭'],
    ['Senate Minority Whip', '参议院少数党党鞭'],
    ['President Pro Tempore', '参议院临时议长'],
    ['Republican Conference Chair', '共和党会议主席'],
    ['Democratic Conference Chair', '民主党会议主席'],
    ['Democratic Caucus Chair', '民主党党团会议主席'],
    ['Republican Conference Vice Chair', '共和党会议副主席']
  ]
  for (const [k, v] of map) {
    if (t.indexOf(k) > -1) return v
  }
  return t
}

function lastName(p) {
  let n = (p.en || '').replace(/\s+(Jr\.|Sr\.|II|III|IV)$/i, '')
  const arr = n.split(' ')
  return arr[arr.length - 1]
}

function build() {
  const list = []

  WHITE_HOUSE.concat(CABINET).forEach(p => {
    list.push(Object.assign({}, p, { group: 'whitehouse', last: lastName(p) }))
  })

  OTHER.forEach(p => {
    let sub = '州长'
    if (/最高法院|大法官/.test(p.role)) sub = '最高法院'
    else if (/FBI|情报|联合国/.test(p.role)) sub = '执法与情报'
    else if (/全国委员会/.test(p.role)) sub = '政党机构'
    list.push(Object.assign({}, p, { group: 'other', sub: sub, last: lastName(p) }))
  })

  MILITARY.forEach(p => {
    list.push(Object.assign({}, p, { group: 'military', last: lastName(p) }))
  })

  THINKTANK.forEach(p => {
    list.push(Object.assign({}, p, { group: 'thinktank', last: lastName(p) }))
  })

  PRIORITY_EXTRA.forEach(p => {
    list.push(Object.assign({}, p, { last: lastName(p), partyName: PARTY_NAME[p.party] || '无党派' }))
  })

  ELECTED.forEach(p => {
    const key = p.key
    list.push(Object.assign({}, p, {
      id: 'elect-' + key.replace('|', '-'),
      en: key.split('|')[0] + ' (elect)',
      last: key.split('|')[0],
      group: 'senate',
      elect: true
    }))
  })

  SENATORS.forEach(m => {
    list.push(Object.assign({}, m, {
      group: 'senate',
      role: zhTitle(m.leader) || '联邦参议员',
      roleEn: 'U.S. Senator',
      tags: m.leader ? ['领导层'] : [],
      sum: ''
    }))
  })

  REPRESENTATIVES.forEach(m => {
    const d = m.district
    list.push(Object.assign({}, m, {
      group: 'house',
      role: d ? m.stateZh + '第' + d + '选区' : '联邦众议员（无投票权代表）',
      roleEn: 'U.S. Representative',
      tags: m.leader ? ['领导层'] : [],
      sum: ''
    }))
  })

  // 合并旧版人工档案；旧版资料在未重新核验前明确标记为待复核。
  list.forEach(p => {
    if (p.elect) {
      const prof = PROFILES[p.id.replace('elect-', '').replace('-', '|')] || null
      if (prof) applyProf(p, prof)
    } else {
      const key = p.last + '|' + (p.state || '')
      const prof = PROFILES[key]
      if (prof) applyProf(p, prof)
    }
    p.profileStatus = p.prof ? 'legacy-unverified' : 'missing'
  })

  // 合并带来源的自动核对档案。自动档案优先于旧版未核验内容。
  let profileCache = { people: {}, updatedAt: '' }
  try {
    profileCache = JSON.parse(fs.readFileSync(path.join(__dirname, '../../preview/profile-cache.json'), 'utf8'))
  } catch (_) {}
  list.forEach(p => {
    const live = profileCache.people && profileCache.people[p.id]
    if (!live || live.status === 'needs-review') return
    p.prof = Object.assign({}, p.prof || {}, {
      summaryZh: live.summaryZh || (p.prof && p.prof.summaryZh) || '',
      officialBioZh: (live.officialBioZh || (p.prof && p.prof.officialBioZh) || '').slice(0, 1800),
      educationZh: live.educationZh && live.educationZh.length ? live.educationZh : ((p.prof && p.prof.educationZh) || []),
      statements: live.statements && live.statements.length ? live.statements : ((p.prof && p.prof.statements) || []),
      sources: live.sources && live.sources.length ? live.sources : ((p.prof && p.prof.sources) || []),
      sourceStatus: live.status,
      translationMethod: live.translationMethod || (p.prof && p.prof.translationMethod) || 'machine'
    })
    p.profileStatus = live.status === 'source-only' && p.prof.officialBioZh ? 'official-translated' : live.status
    p.profileUpdatedAt = live.sources && live.sources[0] ? live.sources[0].checkedAt : profileCache.updatedAt
  })

  // 搜索字段 & 首字母
  list.forEach(p => {
    p.initial = (p.last || '?').charAt(0).toUpperCase()
    if (!/^[A-Z]$/.test(p.initial)) p.initial = '#'
    p.display = p.zh || p.en
    p.partyName = PARTY_NAME[p.party] || '—'
    p.pc = p.party === 'R' ? 'bgR' : (p.party === 'D' ? 'bgD' : (p.party === '—' ? 'bgN' : 'bgI'))
    // 头像：非议员人物用打包的本地头像；议员照片走远端（部署 server 后配置 PHOTO_BASE），未配置则回退首字母
    const LOCAL_GROUPS = ['whitehouse', 'military', 'thinktank', 'other']
    p.avatarUrl = LOCAL_GROUPS.indexOf(p.group) > -1
      ? '/img/' + p.id + '.jpg'
      : (PHOTO_BASE ? PHOTO_BASE + 'img/' + p.id + '.jpg' : '')
    p.pshort = p.party === 'R' ? 'R' : (p.party === 'D' ? 'D' : (p.party === 'I' ? 'I' : '无'))
    p.ptag = p.party === 'R' ? 'tag-R' : (p.party === 'D' ? 'tag-D' : 'tag-soft')
    p.initial = p.initial || (p.last || '?').charAt(0).toUpperCase()
    p.hot = p.hot || (p.tags && p.tags.indexOf('领导层') > -1 ? 3 : 0)
    p.searchKey = [
      p.en, p.zh, p.full, p.role, p.roleEn, p.state, p.stateZh,
      p.district ? '第' + p.district + '选区' : '', p.partyName
    ].filter(Boolean).join(' ').toLowerCase()
  })

  return selectPeople(list)
}

function applyProf(p, prof) {
  p.zh = p.zh || prof.zh
  p.hot = prof.hot || p.hot
  p.sum = prof.sum || p.sum
  p.prof = {
    origin: prof.origin,
    edu: prof.edu,
    career: prof.career,
    china: prof.china,
    quotes: prof.quotes
  }
  if (prof.tags) p.tags = prof.tags
}

const PEOPLE = build()
const PERSON_MAP = {}
PEOPLE.forEach(p => { PERSON_MAP[p.id] = p })

// 新闻 -> 人物 反向索引（引用随 setLiveData 更新）
let NEWS_BY_PERSON = {}
function reindexNews() {
  const idx = {}
  NEWS.forEach(n => {
    (n.people || []).forEach(id => {
      if (!idx[id]) idx[id] = []
      idx[id].push(n)
    })
  })
  NEWS_BY_PERSON = idx
}
reindexNews()

// 由 app.js 拉取远端数据后注入；失败时保留内置快照
function setLiveData(payload) {
  if (!payload) return false
  let changed = false
  if (Array.isArray(payload.news) && payload.news.length) { NEWS = payload.news; changed = true }
  if (Array.isArray(payload.digests) && payload.digests.length) { DIGESTS = payload.digests; changed = true }
  if (changed) reindexNews()
  return changed
}

function getPerson(id) {
  if (PERSON_MAP[id]) return PERSON_MAP[id]
  // 兼容用 姓|州 访问
  const hit = PEOPLE.filter(p => (p.last + '|' + p.state) === id)[0]
  return hit || null
}

function newsOfPerson(id) {
  if (NEWS_BY_PERSON[id] && NEWS_BY_PERSON[id].length) return NEWS_BY_PERSON[id]
  // 兜底：同州同院的关键词匹配
  const p = PERSON_MAP[id]
  if (!p) return []
  return NEWS.filter(n => {
    const t = (n.title + n.summary).toLowerCase()
    return (p.last && t.indexOf(p.last.toLowerCase()) > -1)
  })
}

function search(keyword, group, sub, state) {
  const k = (keyword || '').trim().toLowerCase()
  return PEOPLE.filter(p => {
    // 有关键词时做全库搜索（跨板块），保证「直接搜到人」
    if (k) return p.searchKey.indexOf(k) > -1
    if (group && group !== 'all' && p.group !== group) return false
    if (sub && sub !== '全部' && p.sub !== sub) return false
    if (state && p.state !== state) return false
    return true
  })
}

function groupByInitial(arr) {
  const map = {}
  arr.forEach(p => {
    if (!map[p.initial]) map[p.initial] = []
    map[p.initial].push(p)
  })
  return Object.keys(map).sort().map(letter => ({
    letter: letter,
    people: map[letter].sort((a, b) => (a.last > b.last ? 1 : -1))
  }))
}

function stats() {
  return {
    whitehouse: PEOPLE.filter(p => p.group === 'whitehouse').length,
    senate: PEOPLE.filter(p => p.group === 'senate').length,
    house: PEOPLE.filter(p => p.group === 'house').length,
    military: PEOPLE.filter(p => p.group === 'military').length,
    intelligence: PEOPLE.filter(p => p.group === 'intelligence').length,
    defense: PEOPLE.filter(p => p.group === 'defense').length,
    thinktank: PEOPLE.filter(p => p.group === 'thinktank').length,
    other: PEOPLE.filter(p => p.group === 'other').length
  }
}

module.exports = {
  PEOPLE, PARTY_NAME,
  get NEWS() { return NEWS },
  get DIGESTS() { return DIGESTS },
  setLiveData,
  getPerson, newsOfPerson, search, groupByInitial, stats
}
