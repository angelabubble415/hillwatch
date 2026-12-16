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
const { match, classify, tone, PEOPLE } = require(path.join(ROOT, 'server/matcher'))
const PREVIEW = path.join(ROOT, 'preview')
const parser = new Parser({ timeout: 8000 })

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
        summary: summary || title, source: f.name, url: it.link || '', lean: f.lean,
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
      watch: list.slice(0, 4).map(n => n.title)
    }
  })
}

function rebuildSite(items, digests) {
  const tpl = fs.readFileSync(path.join(PREVIEW, '_template.html'), 'utf8')
  const icon = 'data:image/png;base64,' + fs.readFileSync(path.join(PREVIEW, 'icon-180.png')).toString('base64')
  const keep = ['id', 'en', 'zh', 'last', 'initial', 'group', 'sub', 'party', 'partyName',
    'state', 'stateZh', 'district', 'since', 'birth', 'hot', 'leader', 'elect',
    'tags', 'sum', 'prof', 'display', 'role']
  const people = PEOPLE.map(p => {
    const o = {}
    keep.forEach(k => { if (p[k] !== undefined && p[k] !== '' && p[k] !== null) o[k] = p[k] })
    return o
  })
  const photos = JSON.parse(fs.readFileSync(path.join(PREVIEW, 'photos.json'), 'utf8'))
  const news = items.slice(0, 120).map(n => ({
    id: n.id, date: n.date, time: n.time, cat: n.cat, title: n.title,
    summary: n.summary, source: n.source, people: n.people
  }))
  const seed = require(path.join(ROOT, 'hillwatch/data/news')).NEWS
  const seedDig = require(path.join(ROOT, 'hillwatch/data/digest')).DIGESTS
  const payload = {
    people,
    news: news.length ? news : seed,
    digests: digests.length ? digests : seedDig,
    photos
  }
  const today = fmtDate(Date.now())
  const html = tpl.replace('__DATA__', JSON.stringify(payload)).replace(/__ICON180__/g, icon)
    .replace(/数据核对：\d{4}-\d{2}-\d{2}/, '数据核对：' + today)
  fs.writeFileSync(path.join(PREVIEW, 'index.html'), html)
  fs.writeFileSync(path.join(PREVIEW, 'last-update.json'), JSON.stringify({
    updatedAt: new Date().toISOString(), newsCount: payload.news.length,
    digestCount: payload.digests.length, fetchedCount: news.length
  }, null, 2))
  console.log('[site] rebuilt', Math.round(html.length / 1024) + 'KB', news.length + ' news', payload.digests.length + ' digests')
}

async function main() {
  const started = Date.now()
  console.log('[auto-update] start', new Date().toISOString())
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
  console.log('[auto-update] fetched', items.length, 'items in', Math.round((Date.now() - started) / 1000) + 's')
  // 即使所有新闻源都失败，也发布已有快照，避免任务卡住或 Pages 404。
  rebuildSite(items, buildDigests(items))
  console.log('[auto-update] done')
}

main().catch(e => { console.error('[auto-update] error', e); process.exit(1) })
