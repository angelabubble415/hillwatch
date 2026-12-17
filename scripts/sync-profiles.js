// 每 3 天核对一次人物档案。
// 国会成员：Bioguide 公共镜像（保留官方来源链接与镜像更新时间）。
// 军政要员/军工负责人：机构官网简介。
// 只做抓取、翻译和来源登记，不使用模型自由生成事实。
const fs = require('fs')
const path = require('path')
const ROOT = path.resolve(__dirname, '..')
const OUT = path.join(ROOT, 'preview/profile-cache.json')
const MEMBER_MIRRORS = id => [
  'https://cdn.jsdelivr.net/gh/eheitfield/US_Congress_Biographies@master/json/' + id + '.json',
  'https://raw.githubusercontent.com/eheitfield/US_Congress_Biographies/master/json/' + id + '.json'
]
const { PROFILE_SOURCES } = require('../hillwatch/data/profile-sources')
const { PRIORITY_EXTRA } = require('../hillwatch/data/priority-extra')

function loadOld() {
  try { return JSON.parse(fs.readFileSync(OUT, 'utf8')) } catch (_) { return { updatedAt: '', translationCache: {}, people: {} } }
}
function hash(s) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0
  return 'p' + (h >>> 0).toString(36)
}
function hasChinese(s) { return /[\u4e00-\u9fa5]/.test(s || '') }
function strip(html) {
  return (html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ').replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/\s+/g, ' ').trim()
}
function extractMain(html) {
  const m = html.match(/<main[\s\S]*?<\/main>/i) || html.match(/<article[\s\S]*?<\/article>/i)
  return strip(m ? m[0] : html)
}
async function getText(url, asJson = false) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 12000)
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; HillWatchProfile/1.0)' }
    })
    if (!res.ok) throw new Error('HTTP ' + res.status)
    return asJson ? await res.json() : extractMain(await res.text())
  } finally { clearTimeout(timer) }
}
async function translate(text, cache) {
  if (!text || hasChinese(text)) return text || ''
  const key = hash(text)
  if (cache[key]) return cache[key]
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 12000)
  try {
    const params = new URLSearchParams({ client: 'gtx', sl: 'auto', tl: 'zh-CN', dt: 't', q: text })
    const res = await fetch('https://translate.googleapis.com/translate_a/single?' + params.toString(), {
      signal: controller.signal, headers: { 'User-Agent': 'Mozilla/5.0 (compatible; HillWatchProfile/1.0)' }
    })
    if (!res.ok) throw new Error('HTTP ' + res.status)
    const data = await res.json()
    const value = (data[0] || []).map(x => x[0] || '').join('').trim()
    if (!hasChinese(value)) throw new Error('翻译结果为空')
    cache[key] = value
    return value
  } finally { clearTimeout(timer) }
}
function educationFrom(text) {
  const sentences = (text || '').split(/;\s*|\.\s+/).filter(Boolean)
  const picked = sentences.filter(s => /(B\.A\.|B\.S\.|J\.D\.|Ph\.D\.|bachelor|master|law degree|graduated|degree from)/i.test(s)).slice(0, 5)
  return picked.map(s => s.trim().slice(0, 240))
}
function decodeXml(s) {
  return (s || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim()
}
// 公开发言/声明索引：只收录官方或可靠媒体标题与链接，不把标题冒充逐字引语。
async function statementIndex(p, cache) {
  const query = '"' + p.full + '" (remarks OR statement OR speech) (site:senate.gov OR site:congress.gov OR site:govinfo.gov OR site:reuters.com OR site:apnews.com)'
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 9000)
  try {
    const url = 'https://news.google.com/rss/search?' + new URLSearchParams({ q: query, hl: 'en-US', gl: 'US', ceid: 'US:en' })
    const res = await fetch(url, { signal: controller.signal, headers: { 'User-Agent': 'Mozilla/5.0' } })
    if (!res.ok) return []
    const xml = await res.text()
    const found = []
    const itemRe = /<item>([\s\S]*?)<\/item>/g
    let m
    while ((m = itemRe.exec(xml)) && found.length < 5) {
      const block = m[1]
      const get = tag => { const x = block.match(new RegExp('<' + tag + '[^>]*>([\\s\\S]*?)<\\/' + tag + '>')); return x ? decodeXml(x[1]) : '' }
      const title = get('title')
      const link = get('link')
      const date = get('pubDate')
      const publisher = get('source')
      if (!title || !link || !/remarks|statement|speech|speaks|says|warns|calls|urges/i.test(title)) continue
      found.push({ titleZh: await translate(title, cache), url: link, date, publisher: publisher || 'Google News 索引', type: 'statement-index' })
    }
    return found
  } catch (_) { return [] } finally { clearTimeout(timer) }
}
async function memberProfile(p, cache) {
  const officialUrl = 'https://bioguide.congress.gov/search/bio/' + p.id + '.json'
  try {
    let data = null
    let lastError = null
    for (const url of MEMBER_MIRRORS(p.id)) {
      try { data = await getText(url, true); break } catch (e) { lastError = e }
    }
    if (!data) throw lastError || new Error('传记镜像不可用')
    const raw = (data.biography_text || '').trim()
    if (!raw) throw new Error('官方传记镜像无正文')
    let bioZh = '', eduZh = [], translationError = ''
    try {
      bioZh = await translate(raw, cache)
      const eduRaw = educationFrom(raw)
      eduZh = eduRaw.length ? await Promise.all(eduRaw.map(x => translate(x, cache))) : []
    } catch (e) { translationError = e.name === 'AbortError' ? 'translation timeout' : e.message.slice(0, 80) }
    const statements = await statementIndex(p, cache)
    return {
      status: bioZh ? 'official-translated' : 'source-only',
      summaryZh: bioZh.slice(0, 360),
      officialBioZh: bioZh,
      educationZh: eduZh,
      statements,
      sources: [{
        title: 'Biographical Directory of the U.S. Congress', publisher: 'U.S. Congress',
        type: 'official', url: officialUrl, sourceUpdatedAt: data.update_date || '', checkedAt: new Date().toISOString()
      }],
      originalExcerpt: raw.slice(0, 800), translationError
    }
  } catch (e) {
    return { status: 'needs-review', error: e.name === 'AbortError' ? 'timeout' : e.message.slice(0, 80) }
  }
}
async function officialProfile(p, cache) {
  const source = p.sourceUrl ? { publisher: p.roleEn || 'Official website', type: 'official', url: p.sourceUrl } : PROFILE_SOURCES[p.id]
  if (!source || !source.url) return { status: 'needs-review', error: 'no official source' }
  try {
    const raw = await getText(source.url)
    if (!raw || raw.length < 80) throw new Error('页面正文过短')
    let bioZh = '', eduZh = [], translationError = ''
    try {
      bioZh = await translate(raw.slice(0, 5000), cache)
      const eduRaw = educationFrom(raw)
      eduZh = eduRaw.length ? await Promise.all(eduRaw.map(x => translate(x, cache))) : []
    } catch (e) { translationError = e.name === 'AbortError' ? 'translation timeout' : e.message.slice(0, 80) }
    return {
      status: bioZh ? 'official-translated' : 'source-only',
      summaryZh: bioZh.slice(0, 360), officialBioZh: bioZh, educationZh: eduZh,
      sources: [{ title: source.publisher + ' 官方简介', publisher: source.publisher, type: source.type, url: source.url, checkedAt: new Date().toISOString() }],
      originalExcerpt: raw.slice(0, 800), translationError
    }
  } catch (e) {
    return { status: 'needs-review', error: e.name === 'AbortError' ? 'timeout' : e.message.slice(0, 80) }
  }
}
async function main() {
  const old = loadOld()
  const cache = old.translationCache || {}
  const allPeople = require('../hillwatch/utils/data').PEOPLE
  const filtered = process.env.PROFILE_GROUP ? allPeople.filter(p => p.group === process.env.PROFILE_GROUP) : allPeople
  // 当选尚未就任者没有 Bioguide 记录，跳过；其余人物正常核对。
  const eligible = filtered.filter(p => !p.elect)
  const people = process.env.PROFILE_LIMIT ? eligible.slice(0, Number(process.env.PROFILE_LIMIT)) : eligible
  const out = Object.assign({}, old.people)
  let cursor = 0
  let done = 0
  async function worker() {
    while (cursor < people.length) {
      const p = people[cursor++]
      const prev = out[p.id]
      // 3 天全额核对；失败时保留上一版，不清空档案。
      if (prev && prev.sources && prev.sources.length && prev.status !== 'needs-review' && process.env.PROFILE_FORCE !== '1') {
        const age = Date.now() - new Date(prev.sources[0].checkedAt || 0).getTime()
        if (age < 3 * 86400000) continue
      }
      const value = (p.group === 'senate' || p.group === 'house')
        ? await memberProfile(p, cache)
        : await officialProfile(p, cache)
      if (prev && (!value.statements || !value.statements.length) && prev.statements) value.statements = prev.statements
      if (prev && !value.summaryZh && prev.summaryZh) {
        value.summaryZh = prev.summaryZh
        value.officialBioZh = prev.officialBioZh
        value.translationMethod = prev.translationMethod
        if (value.status === 'source-only') value.status = prev.status || 'source-only'
      }
      if (value.status !== 'needs-review' || !prev) out[p.id] = value
      done++
      if (done % 20 === 0) console.log('[profiles]', done + '/' + people.length)
    }
  }
  await Promise.all(Array.from({ length: Math.min(8, people.length) }, worker))
  const keys = Object.keys(cache)
  const trimmed = {}
  keys.slice(-6000).forEach(k => { trimmed[k] = cache[k] })
  fs.writeFileSync(OUT, JSON.stringify({ updatedAt: new Date().toISOString(), translationCache: trimmed, people: out }, null, 2))
  console.log('[profiles] saved', Object.keys(out).length, 'profiles; refreshed', done)
}
module.exports = main
if (require.main === module) {
  main().catch(e => { console.error('[profiles] error', e); process.exit(1) })
}
