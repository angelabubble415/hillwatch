// 从公开数据集刷新第 119 届国会现任议员名单。
// 数据源：unitedstates/congress-legislators（公共领域）
const fs = require('fs')
const path = require('path')
const URL = 'https://raw.githubusercontent.com/unitedstates/congress-legislators/gh-pages/legislators-current.json'
const STATES = {
  AL:'阿拉巴马',AK:'阿拉斯加',AZ:'亚利桑那',AR:'阿肯色',CA:'加利福尼亚',CO:'科罗拉多',
  CT:'康涅狄格',DE:'特拉华',FL:'佛罗里达',GA:'佐治亚',HI:'夏威夷',ID:'爱达荷',
  IL:'伊利诺伊',IN:'印第安纳',IA:'艾奥瓦',KS:'堪萨斯',KY:'肯塔基',LA:'路易斯安那',
  ME:'缅因',MD:'马里兰',MA:'马萨诸塞',MI:'密歇根',MN:'明尼苏达',MS:'密西西比',
  MO:'密苏里',MT:'蒙大拿',NE:'内布拉斯加',NV:'内华达',NH:'新罕布什尔',NJ:'新泽西',
  NM:'新墨西哥',NY:'纽约',NC:'北卡罗来纳',ND:'北达科他',OH:'俄亥俄',OK:'俄克拉何马',
  OR:'俄勒冈',PA:'宾夕法尼亚',RI:'罗得岛',SC:'南卡罗来纳',SD:'南达科他',TN:'田纳西',
  TX:'得克萨斯',UT:'犹他',VT:'佛蒙特',VA:'弗吉尼亚',WA:'华盛顿州',WV:'西弗吉尼亚',
  WI:'威斯康星',WY:'怀俄明',DC:'哥伦比亚特区',AS:'美属萨摩亚',GU:'关岛',MP:'北马里亚纳',
  PR:'波多黎各',VI:'美属维尔京群岛'
}

async function updateRoster() {
  const today = new Date().toISOString().slice(0, 10)
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 12000)
  try {
    const res = await fetch(URL, {
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; HillWatch/3.0)' }
    })
    if (!res.ok) throw new Error('HTTP ' + res.status)
    const data = await res.json()
    const out = []
    for (const p of data) {
      const t = p.terms[p.terms.length - 1]
      if (!t || (t.end || '9999') < today) continue
      const nm = p.name
      const first = nm.nickname || nm.first
      const last = nm.last
      const party = { Republican: 'R', Democrat: 'D', Independent: 'I' }[t.party] || 'I'
      let leader = ''
      if (p.leadership_roles) {
        const cur = p.leadership_roles.filter(x => (x.end || '9999') >= today)
        if (cur.length) leader = cur[cur.length - 1].title
      }
      out.push({
        id: p.id.bioguide,
        en: first + ' ' + last,
        full: nm.official_full || (first + ' ' + last),
        last, first,
        chamber: t.type === 'sen' ? 'senate' : 'house',
        party, state: t.state,
        stateZh: STATES[t.state] || t.state,
        district: t.type === 'house' ? t.district : null,
        since: p.terms[0].start,
        birth: (p.bio && p.bio.birthday || '').slice(0, 4),
        leader,
        wiki: p.id.wikipedia || ''
      })
    }
    out.sort((a, b) => a.last.localeCompare(b.last))
    const sen = out.filter(x => x.chamber === 'senate')
    const rep = out.filter(x => x.chamber === 'house')
    if (sen.length < 90 || rep.length < 400) throw new Error('数据数量异常，保留上一版')
    const js = arr => arr.map(x => JSON.stringify(x)).join(',\n')
    const body = '// 该文件由 scripts/fetch-members.js 从公开数据集生成\n'
      + '// 数据核对：' + today + '（第119届国会现任议员）\n'
      + 'module.exports = {\nSENATORS:[\n' + js(sen) + '\n],\nREPRESENTATIVES:[\n' + js(rep) + '\n]\n};\n'
    fs.writeFileSync(path.resolve(__dirname, '../hillwatch/data/members.js'), body)
    console.log('[roster] 更新成功：参议员', sen.length, '众议员', rep.length, '日期', today)
    return today
  } catch (e) {
    console.warn('[roster] 更新失败，保留上一版：', e.name === 'AbortError' ? '超时' : e.message.slice(0, 100))
    return null
  } finally {
    clearTimeout(timer)
  }
}

module.exports = updateRoster
if (require.main === module) {
  updateRoster().then(date => { if (!date) process.exitCode = 1 })
}
