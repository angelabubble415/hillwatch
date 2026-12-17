// ============================================================
// Hill Watch 自动更新脚本（供 GitHub Actions 定时调用）
// 并发抓取境外 RSS，每个源最多等待 8 秒，超时自动跳过。
// 抓取完成后重建 preview/index.html，由工作流发布到 GitHub Pages。
// ============================================================
const fs = require('fs')
const path = require('path')
const Parser = require('rss-parser')
const ROOT = path.resolve(__dirname, '..')
const FEEDS = require(path.join(ROOT, 'server/feeds'))
const PREVIEW = path.join(ROOT, 'preview')
let match, classify, tone, PEOPLE
let rosterDate = '2026-11-19'
const parser = new Parser({ timeout: 8000 })
const TRANSLATION_CACHE = path.join(PREVIEW, 'last-update.json')
let translationCacheState = {}
const SOURCE_ZH = {
  'BBC News': 'BBC 新闻', 'BBC Politics': 'BBC 政治', 'NPR Politics': 'NPR 政治',
  'The Guardian US': '卫报美国', 'CNN Politics': 'CNN 政治', 'ABC News': 'ABC 新闻',
  'FOX News Politics': '福克斯新闻政治', 'Politico': 'Politico 政治', 'The Hill': '国会山报',
  'Axios': 'Axios 新闻', 'Bloomberg Politics': '彭博政治', '新华社 · 国际': '新华社国际',
  '中国新闻网 · 国际': '中新网国际', 'Brookings 布鲁金斯学会': '布鲁金斯学会',
  'CSIS 战略与国际研究中心': 'CSIS 战略与国际研究中心',
  'Carnegie 卡内基国际和平基金会': '卡内基国际和平基金会', 'AEI 美国企业研究所': '美国企业研究所',
  'Heritage 传统基金会': '传统基金会', 'RAND 兰德公司': '兰德公司',
  'CNAS 新美国安全中心': '新美国安全中心', 'Foreign Affairs': '《外交事务》'
}

function loadTranslationCache() {
  try {
    const saved = JSON.parse(fs.readFileSync(TRANSLATION_CACHE, 'utf8'))
    return saved.translationCache || {}
  } catch (_) { return {} }
}
function hasChinese(s) { return /[\u4e00-\u9fa5]/.test(s || '') }
async function requestTranslation(text) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 10000)
  try {
    const params = new URLSearchParams({ client: 'gtx', sl: 'auto', tl: 'zh-CN', dt: 't', q: text })
    const res = await fetch('https://translate.googleapis.com/translate_a/single?' + params.toString(), {
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; HillWatch/3.0)' }
    })
    if (!res.ok) throw new Error('HTTP ' + res.status)
    const data = await res.json()
    const translated = (data[0] || []).map(x => x[0] || '').join('')
    if (!translated) throw new Error('空翻译结果')
    return translated
  } finally {
    clearTimeout(timer)
  }
}
async function translateChunk(chunk, cache) {
  const marker = '\n[[HWITEM]]\n'
  const pending = []
  chunk.forEach(n => {
    const original = n.title + marker + n.summary
    const key = hash(original)
    if (cache[key]) {
      const parts = cache[key].split(marker)
      n.title = parts[0] || n.title
      n.summary = parts[1] || n.summary
    } else {
      pending.push({ n, original, key })
    }
  })
  if (!pending.length) return
  try {
    const translated = await requestTranslation(pending.map(x => x.n.title + '\n' + x.n.summary).join(marker))
    const parts = translated.split(marker)
    if (parts.length !== pending.length) throw new Error('翻译分段数量不匹配')
    pending.forEach((x, i) => {
      const value = parts[i].trim()
      if (!hasChinese(value)) return
      const seg = value.split('\n')
      x.n.title = seg.shift().trim()
      x.n.summary = seg.join(' ').trim() || x.n.title
      cache[x.key] = value
    })
  } catch (e) {
    console.warn('[translate skip]', pending.length + ' 条', e.name === 'AbortError' ? '翻译超时' : e.message.slice(0, 80))
  }
}
async function translateItems(items) {
  const cache = loadTranslationCache()
  const english = items.filter(n => !hasChinese(n.title) || !hasChinese(n.summary))
  const chunks = []
  for (let i = 0; i < english.length; i += 4) chunks.push(english.slice(i, i + 4))
  let cursor = 0
  async function worker() {
    while (cursor < chunks.length) {
      const chunk = chunks[cursor++]
      await translateChunk(chunk, cache)
    }
  }
  await Promise.all(Array.from({ length: Math.min(4, chunks.length) }, worker))
  // 只保留标题已中文化的报道；翻译失败的英文报道暂不展示。
  const result = items.filter(n => hasChinese(n.title))
  result.forEach(n => {
    n.titleZh = n.title
    n.summaryZh = n.summary
    n.translated = true
  })
  const keys = Object.keys(cache)
  if (keys.length > 4000) {
    const trimmed = {}
    keys.slice(-4000).forEach(k => { trimmed[k] = cache[k] })
    translationCacheState = trimmed
  } else {
    translationCacheState = cache
  }
  console.log('[translate]', result.length + '/' + items.length + ' 条中文报道，缓存 ' + Object.keys(cache).length + ' 条')
  return result
}

function hash(s) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0
  return 'n' + (h >>> 0).toString(36)
}
function strip(html) {
  return (html || '').replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/gi, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
}
function fmtDate(d) { return new Date(d).toISOString().slice(0, 10) }
function fmtTime(d) { return new Date(d).toISOString().slice(11, 16) }

async function pullFeed(f) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000)
  try {
    const res = await fetch(f.url, {
      signal: controller.signal,
      redirect: 'follow',
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; HillWatch/2.0)' }
    })
    if (!res.ok) throw new Error('HTTP ' + res.status)
    const xml = await res.text()
    const feed = await parser.parseString(xml)
    return (feed.items || []).slice(0, 25).map(it => {
      const title = strip(it.title)
      const summary = strip(it.contentSnippet || it.content || '').slice(0, 300)
      const text = title + ' ' + summary
      const dt = new Date(it.isoDate || it.pubDate || Date.now())
      return {
        id: hash(f.id + title), date: fmtDate(dt), time: fmtTime(dt),
        cat: classify(text, f.id), tone: tone(text), title: title,
        summary: summary || title, originalTitle: title, originalSummary: summary || title,
        source: f.name, url: it.link || '', lean: f.lean, sourceType: f.type || 'media',
        people: match(text), heat: Math.min(5, 1 + Math.round(f.weight / 3))
      }
    })
  } catch (e) {
    const reason = e.name === 'AbortError' ? '8秒超时，跳过' : e.message.slice(0, 80)
    console.warn('[feed skip]', f.name, reason)
    return []
  } finally {
    clearTimeout(timer)
  }
}

function buildDigests(items) {
  const byDate = {}
  items.forEach(n => { (byDate[n.date] = byDate[n.date] || []).push(n) })
  const names = { whitehouse: '白宫', congress: '国会', election: '选举', china: '涉华', economy: '经济', tech: '科技', military: '军事', judiciary: '司法' }
  return Object.keys(byDate).sort().reverse().slice(0, 7).map(d => {
    const list = byDate[d]
    const grouped = {}
    list.forEach(n => {
      const k = n.cat || 'other'
      ;(grouped[k] = grouped[k] || []).push(n.title + (n.people.length ? '（涉 ' + n.people.slice(0, 3).map(id => {
        const p = PEOPLE.find(x => x.id === id)
        return p ? (p.zh || p.en) : id
      }).join('、') + '）' : ''))
    })
    return {
      id: 'd' + d.replace(/-/g, ''), date: d,
      weekday: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][new Date(d + 'T12:00:00Z').getUTCDay()],
      title: 'Hill Watch 每日简报 · ' + d,
      lead: '今日收录 ' + list.length + ' 条报道，涉及 ' + new Set(list.flatMap(n => n.people)).size + ' 位在册人物。',
      sections: Object.keys(grouped).map(k => ({ who: names[k] || '综合', items: grouped[k].slice(0, 6) })),
      watch: list.slice(0, 4).map(n => n.title),
      sources: Array.from(new Set(list.map(n => SOURCE_ZH[n.source] || n.source)))
    }
  })
}

function rebuildSite(items, digests) {
  const tpl = fs.readFileSync(path.join(PREVIEW, '_template.html'), 'utf8')
  const icon = 'data:image/png;base64,' + fs.readFileSync(path.join(PREVIEW, 'icon-180.png')).toString('base64')
  const keep = ['id', 'en', 'zh', 'last', 'initial', 'group', 'sub', 'party', 'partyName',
    'state', 'stateZh', 'district', 'since', 'birth', 'hot', 'leader', 'elect',
    'tags', 'sum', 'prof', 'display', 'role', 'profileStatus', 'profileUpdatedAt', 'sourceUrl']
  const people = PEOPLE.map(p => {
    const o = {}
    keep.forEach(k => { if (p[k] !== undefined && p[k] !== '' && p[k] !== null) o[k] = p[k] })
    return o
  })
  const photos = JSON.parse(fs.readFileSync(path.join(PREVIEW, 'photos.json'), 'utf8'))
  const news = items.slice(0, 120).map(n => ({
    id: n.id, date: n.date, time: n.time, cat: n.cat, title: n.title,
    summary: n.summary, source: SOURCE_ZH[n.source] || n.source,
    originalTitle: n.originalTitle || '', originalSummary: n.originalSummary || '', people: n.people,
    url: n.url || '', sourceType: n.sourceType || (n.lean === 'official' || n.lean === 'administration' ? 'official' : 'media')
  }))
  const seed = require(path.join(ROOT, 'hillwatch/data/news')).NEWS
  const seedDig = require(path.join(ROOT, 'hillwatch/data/digest')).DIGESTS
  let profileUpdatedAt = ''
  try { profileUpdatedAt = JSON.parse(fs.readFileSync(path.join(PREVIEW, 'profile-cache.json'), 'utf8')).updatedAt || '' } catch (_) {}
  const payload = {
    people,
    rosterDate,
    news: news.length ? news : seed,
    digests: digests.length ? digests : seedDig,
    photos,
    updatedAt: new Date().toISOString(),
    profileUpdatedAt
  }
  const today = fmtDate(Date.now())
  const html = tpl.replace('__DATA__', JSON.stringify(payload)).replace(/__ICON180__/g, icon)
    .replace(/数据核对：\d{4}-\d{2}-\d{2}/g, '数据核对：' + today)
  fs.writeFileSync(path.join(PREVIEW, 'index.html'), html)
  fs.writeFileSync(path.join(PREVIEW, 'last-update.json'), JSON.stringify({
    updatedAt: new Date().toISOString(), newsCount: payload.news.length,
    digestCount: payload.digests.length, fetchedCount: news.length,
    profileUpdatedAt, translationCache: translationCacheState
  }, null, 2))
  console.log('[site] rebuilt', Math.round(html.length / 1024) + 'KB', news.length + ' news', payload.digests.length + ' digests')
}

function loadRecentChineseNews() {
  try {
    const html = fs.readFileSync(path.join(PREVIEW, 'index.html'), 'utf8')
    const m = html.match(/window\.DATA = ([\s\S]*?);<\/script>/)
    if (!m) return []
    const old = JSON.parse(m[1])
    const cutoff = Date.now() - 45 * 86400000
    return (old.news || []).filter(n => new Date((n.date || '') + 'T12:00:00Z').getTime() >= cutoff)
  } catch (_) { return [] }
}

async function main() {
  const started = Date.now()
  console.log('[auto-update] start', new Date().toISOString())
  const freshRosterDate = await require('./fetch-members')()
  if (freshRosterDate) rosterDate = freshRosterDate
  const matcher = require(path.join(ROOT, 'server/matcher'))
  match = matcher.match
  classify = matcher.classify
  tone = matcher.tone
  PEOPLE = matcher.PEOPLE
  const batches = []
  // 每批 6 个源，单源 8 秒硬超时；三批最多约 24 秒。
  for (let i = 0; i < FEEDS.length; i += 6) {
    const results = await Promise.allSettled(FEEDS.slice(i, i + 6).map(pullFeed))
    results.forEach(r => { if (r.status === 'fulfilled') batches.push(...r.value) })
  }
  const seen = new Set()
  const items = batches.flat().filter(n => {
    if (seen.has(n.id)) return false
    seen.add(n.id)
    return true
  }).sort((a, b) => (b.date + b.time).localeCompare(a.date + b.time))
  console.log('[auto-update] fetched', items.length, 'RSS items in', Math.round((Date.now() - started) / 1000) + 's')
  // GDELT 扩大可靠媒体范围；接口限流或失败时自动跳过，不影响主更新。
  if (!process.env.SKIP_GDELT) {
    try {
      const broad = await require('./gdelt-news').fetchBroadNews(PEOPLE)
      items.push(...broad)
    } catch (e) { console.warn('[gdelt] skipped', e.message.slice(0, 80)) }
  }
  const unique = []
  const allSeen = new Set()
  items.forEach(n => { if (!allSeen.has(n.id)) { allSeen.add(n.id); unique.push(n) } })
  const chineseItems = process.env.SKIP_TRANSLATION ? [] : await translateItems(unique)
  // 合并过去 45 天的已翻译新闻，避免低曝光人物因当天没有报道而显示空白。
  const merged = []
  const mergedSeen = new Set()
  chineseItems.concat(loadRecentChineseNews()).forEach(n => {
    const key = n.url || n.id
    if (key && !mergedSeen.has(key)) { mergedSeen.add(key); merged.push(n) }
  })
  merged.sort((a, b) => ((b.date || '') + (b.time || '')).localeCompare((a.date || '') + (a.time || '')))
  // 即使所有新闻源或翻译服务都失败，也发布已有中文快照，避免中英文混排。
  rebuildSite(merged, buildDigests(chineseItems))
  console.log('[auto-update] done')
}

main().catch(e => { console.error('[auto-update] error', e); process.exit(1) })
