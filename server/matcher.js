// 人物实体匹配：把一条新闻正文映射到 PEOPLE 里的 id
// 策略：
//   1) 中文名 / 英文全名 命中 → 高置信度
//   2) 姓氏单独命中 → 仅对 hot>=4 的高曝光人物生效，避免 "Scott" "Johnson" 之类误命中
//   3) 头衔 + 姓氏（Sen. Rubio / Rep. Massie）→ 中置信度

const data = require('../hillwatch/utils/data')

const PEOPLE = data.PEOPLE

// 常见姓氏（歧义大），单独出现不匹配
const AMBIGUOUS = new Set([
  'Scott', 'Johnson', 'Lee', 'Miller', 'Turner', 'Clark', 'Collins', 'Duffy', 'Wright',
  'Moore', 'Martin', 'Kennedy', 'Jackson', 'Thomas', 'Warren', 'Smith', 'Brown', 'Davis',
  'Wilson', 'Taylor', 'Harris', 'Walker', 'Young', 'King', 'Hill', 'Green', 'Adams',
  'Baker', 'Nelson', 'Carter', 'Mitchell', 'Roberts', 'Stewart', 'Morris', 'Cooper',
  'Hamilton', 'Andrews', 'Banks', 'Curtis', 'Fischer', 'Ernst', 'Hyde-Smith', 'Mullin',
  'Moody', 'Hagerty', 'Ricketts', 'Risch', 'Rounds', 'Sullivan', 'Tillis', 'Tuberville'
])

function cleanName(s) {
  return (s || '').replace(/\s*\(elect\)/i, '')
    .replace(/^(Gen\.|Adm\.|Lt\. Gen\.|Maj\. Gen\.|Brig\. Gen\.|Col\.|Capt\.|Dr\.|Hon\.)\s+/i, '')
    .replace(/\s+(Jr\.|Sr\.|II|III|IV)$/i, '').trim()
}
const INDEX = []
PEOPLE.forEach(p => {
  const aliases = []
  if (p.zh) aliases.push(p.zh)
  if (p.en) aliases.push(cleanName(p.en))
  if (p.full) aliases.push(cleanName(p.full))
  if (p.first && p.last) aliases.push(cleanName(p.first + ' ' + p.last))
  if (p.aliases) p.aliases.forEach(x => aliases.push(cleanName(x)))
  if (p.last) aliases.push(p.last)
  INDEX.push({ id: p.id, last: p.last, hot: p.hot || 0, aliases: Array.from(new Set(aliases.filter(Boolean))) })
})

function normalize(s) {
  return (s || '').replace(/\s+/g, ' ').trim()
}
function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') }
function containsName(text, name) {
  if (!name) return false
  if (/[\u4e00-\u9fa5]/.test(name)) return text.indexOf(name) > -1
  return new RegExp('(^|[^A-Za-z])' + escapeRe(name) + '([^A-Za-z]|$)', 'i').test(text)
}

function match(text) {
  const t = normalize(text)
  if (!t) return []
  const hits = {}

  INDEX.forEach(item => {
    let score = 0
    item.aliases.forEach(a => {
      if (!a || a.length < 3) return
      if (!containsName(t, a)) return
      // 全名/中文名高权重
      if (a.indexOf(' ') > -1 || /[\u4e00-\u9fa5]/.test(a)) score = Math.max(score, 3)
      else if (AMBIGUOUS.has(a)) score = Math.max(score, item.hot >= 4 ? 1 : 0)
      else score = Math.max(score, 2)
    })
    if (score > 0) hits[item.id] = score
  })

  // 头衔 + 姓氏 提升置信度
  Object.keys(hits).forEach(id => {
    const p = PEOPLE.filter(x => x.id === id)[0]
    if (!p) return
    const re = new RegExp('(Sen\\.|Senator|Rep\\.|Representative|Secretary|Gov\\.|Governor|Gen\\.|Adm\\.|General|Admiral|Director)\\s+' + escapeRe(p.last || ''), 'i')
    if (re.test(t)) hits[id] += 2
  })

  return Object.keys(hits)
    .filter(id => hits[id] >= 2)
    .sort((a, b) => hits[b] - hits[a])
    .slice(0, 8)
}

// 分类（用于首页 chips）
const CAT_RULES = [
  ['china', /china|chinese|beijing|taiwan|xi jinping|tariff|trade war|shenzhen|apec|中国|中方|北京|台湾|关税|深圳|习近平/i],
  ['election', /election|midterm|primary|poll|ballot|swing state|选举|中期选举|民调|初选|投票/i],
  ['judiciary', /supreme court|court|judge|indict|trial|lawsuit|司法|最高法院|法院|起诉/i],
  ['economy', /inflation|economy|economic|fed |federal reserve|jobs report|gdp|price|通胀|经济|美联储|物价/i],
  ['whitehouse', /white house|president trump|trump said|cabinet|oval office|白宫|特朗普|内阁/i],
  ['congress', /senate|house|congress|speaker|committee|参议院|众议院|国会|议长|委员会/i]
]

function classify(text) {
  for (const [cat, re] of CAT_RULES) {
    if (re.test(text || '')) return cat
  }
  return 'congress'
}

// 情感/立场标签（仅作排序参考，不做判断展示）
const TONE = [
  ['批评', /slam|blast|criticiz|condemn|attack|抨击|批评|指责/i],
  ['表态', /said|told|stated|announc|表示|称|宣布/i],
  ['行动', /sign|veto|vote|introduc|file|签署|否决|投票|提出/i]
]

function tone(text) {
  for (const [k, re] of TONE) if (re.test(text || '')) return k
  return '报道'
}

module.exports = { match, classify, tone, PEOPLE }
