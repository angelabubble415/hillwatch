// 使用 GDELT 扩大人物新闻检索范围。
// GDELT 只负责发现链接；展示前仍按可靠媒体域名白名单过滤。
const path = require('path')
const ROOT = path.resolve(__dirname, '..')
const TRUSTED_DOMAINS = new Set([
  'reuters.com', 'apnews.com', 'bbc.com', 'bbc.co.uk', 'npr.org', 'politico.com',
  'thehill.com', 'axios.com', 'bloomberg.com', 'wsj.com', 'nytimes.com', 'washingtonpost.com',
  'cnn.com', 'abcnews.go.com', 'cbsnews.com', 'nbcnews.com', 'theguardian.com', 'foxnews.com',
  'defensenews.com', 'defenseone.com', 'militarytimes.com', 'navytimes.com', 'airforcetimes.com',
  'armytimes.com', 'marinecorpstimes.com', 'lawfaremedia.org', 'foreignpolicy.com', 'theatlantic.com',
  'economist.com', 'ft.com', 'time.com', 'newsweek.com', 'usnews.com', 'rollcall.com',
  'c-span.org', 'govinfo.gov', 'whitehouse.gov', 'defense.gov', 'state.gov', 'cia.gov', 'fbi.gov',
  'senate.gov', 'house.gov', 'congress.gov', 'army.mil', 'navy.mil', 'af.mil', 'marines.mil'
])
function hash(s) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0
  return 'g' + (h >>> 0).toString(36)
}
function clean(s) { return (s || '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim() }
function domainOf(url) { try { return new URL(url).hostname.replace(/^www\./, '') } catch (_) { return '' } }
function personMatches(text, people) {
  const t = (text || '').toLowerCase()
  return people.filter(p => {
    const names = [p.en, p.zh, p.full, p.first && p.last ? p.first + ' ' + p.last : ''].filter(Boolean)
    return names.some(n => t.indexOf(n.toLowerCase().replace(/\s*\(elect\)/, '')) > -1)
  }).map(p => p.id)
}
function decodeXml(s) {
  return (s || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/\s+/g, ' ').trim()
}
async function googleFallback(group) {
  const names = group.map(p => '"' + p.en.replace(/"/g, '').replace(/\s*\(elect\)/, '') + '"').join(' OR ')
  const domains = Array.from(TRUSTED_DOMAINS).slice(0, 24).map(d => 'site:' + d).join(' OR ')
  const url = 'https://news.google.com/rss/search?' + new URLSearchParams({ q: '(' + names + ') when:45d (' + domains + ')', hl: 'en-US', gl: 'US', ceid: 'US:en' })
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 12000)
  try {
    const res = await fetch(url, { signal: controller.signal, headers: { 'User-Agent': 'Mozilla/5.0' } })
    if (!res.ok) return []
    const xml = await res.text()
    const out = []
    const re = /<item>([\s\S]*?)<\/item>/g
    let m
    while ((m = re.exec(xml)) && out.length < 30) {
      const get = tag => { const x = m[1].match(new RegExp('<' + tag + '[^>]*>([\\s\\S]*?)<\\/' + tag + '>')); return x ? decodeXml(x[1]) : '' }
      const title = get('title')
      const link = get('link')
      const dt = new Date(get('pubDate'))
      if (!title || !link || isNaN(dt.getTime())) continue
      out.push({
        id: hash(link), date: dt.toISOString().slice(0, 10), time: dt.toISOString().slice(11, 16),
        cat: 'congress', title, summary: title, originalTitle: title, originalSummary: title,
        source: get('source') || '可靠媒体索引', url: link, lean: 'indexed', sourceType: 'media',
        people: personMatches(title, group), heat: 2
      })
    }
    return out
  } catch (_) { return [] } finally { clearTimeout(timer) }
}
async function fetchGroup(group, index) {
  const names = group.map(p => '"' + p.en.replace(/"/g, '').replace(/\s*\(elect\)/, '') + '"').join(' OR ')
  const domains = Array.from(TRUSTED_DOMAINS).map(d => 'domain:' + d).join(' OR ')
  const params = new URLSearchParams({
    query: '(' + names + ') (' + domains + ')', mode: 'artlist', format: 'json',
    maxrecords: '30', sort: 'datedesc', timespan: '30d'
  })
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  try {
    const res = await fetch('https://api.gdeltproject.org/api/v2/doc/doc?' + params.toString(), {
      signal: controller.signal, headers: { 'User-Agent': 'Mozilla/5.0 (compatible; HillWatch/3.0)' }
    })
    if (res.status === 429) return null
    if (!res.ok) throw new Error('HTTP ' + res.status)
    const data = await res.json()
    return (data.articles || []).filter(a => TRUSTED_DOMAINS.has(domainOf(a.url))).map(a => {
      const title = clean(a.title)
      const date = (a.seendate || '').replace(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/, '$1-$2-$3')
      const summary = clean(a.seendate ? '' : '') || title
      return {
        id: hash(a.url || title), date: date.slice(0, 10), time: date.slice(11, 16) || '00:00',
        cat: 'congress', title, summary, originalTitle: title, originalSummary: summary,
        source: a.domain || domainOf(a.url), url: a.url, lean: 'indexed', sourceType: 'media',
        people: personMatches(title, group), heat: 2
      }
    })
  } catch (e) {
    console.warn('[gdelt skip]', index + 1, e.name === 'AbortError' ? 'timeout' : e.message.slice(0, 60))
    return []
  } finally { clearTimeout(timer) }
}
async function fetchBroadNews(people) {
  // 全体在册人物都做 30 天可靠来源检索，避免普通议员“最新动态”长期空白。
  const targets = people.filter(p => !p.elect)
  const groups = []
  for (let i = 0; i < targets.length; i += 10) groups.push(targets.slice(i, i + 10))
  const out = []
  for (let i = 0; i < groups.length; i++) {
    let result = await fetchGroup(groups[i], i)
    if (result === null) { console.warn('[gdelt] rate limited; use Google index for remaining groups'); }
    if (!result || !result.length) result = await googleFallback(groups[i])
    out.push(...(result || []))
    // GDELT 官方限制约每 5 秒一次；失败时上面的调用会安全跳过。
    if (i < groups.length - 1) await new Promise(resolve => setTimeout(resolve, 5200))
  }
  console.log('[gdelt]', out.length, 'trusted-domain articles')
  return out
}
module.exports = { fetchBroadNews, TRUSTED_DOMAINS }
