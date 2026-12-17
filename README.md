# Hill Watch · 美国政坛人物索引（网页版）

Hill Watch 是一个可添加到手机主屏幕的网页应用，重点覆盖白宫、美国国会、国防部、军方、CIA / FBI / NSA 等情报执法机构，以及主要军工企业负责人。

## 当前形态

- **网页**：`preview/index.html`，单文件发布到 GitHub Pages。
- **人物编制**：400 人以内。全部参议员；众议院领导层、重要委员会与关键人物；核心军政首脑；主要军工负责人；最高法院、重点州长与智库。
- **新闻更新**：每天北京时间 08:00、13:00、18:00 自动更新。
- **档案核对**：约每 3 天核对一次官方简介，保留来源链接、核对时间与机器翻译标记。
- **手机使用**：iPhone 用 Safari「添加到主屏幕」；安卓用 Chrome「添加到主屏幕」。

## 自动更新流程

1. `scripts/fetch-members.js` 核对国会议员名册。
2. `server/feeds.js` 采集官方发布、国会记录、主流媒体与防务专业媒体。
3. `scripts/gdelt-news.js` 通过 GDELT 扩大可靠媒体检索范围，只保留白名单域名；限流时自动跳过。
4. `scripts/auto-update.js` 翻译英文标题与摘要、匹配人物、生成日报并重建网页。
5. `.github/workflows/auto-update.yml` 发布到 GitHub Pages。
6. `.github/workflows/profile-update.yml` 每 3 天运行 `scripts/sync-profiles.js`，核对人物档案并通知网页重建。

## 档案可靠性规则

- 国会成员优先使用美国国会 Bioguide 传记资料。
- 白宫、国防部、CIA、FBI、NSA 等使用机构官网简介。
- 官方资料不足时，允许路透、AP、BBC、NPR、Politico、Defense News 等可靠媒体补充。
- 所有自动档案显示来源类型、来源链接和核对时间。
- 旧版人工整理在重新核验前标记为「待复核」。
- 没有可核实资料时明确显示「暂无可核实资料」，不使用八卦、匿名传闻或模型臆测补全。
- 机器翻译只用于中文展示，事实以原文为准。

## 主要文件

| 路径 | 说明 |
| --- | --- |
| `preview/index.html` | 发布用网页 |
| `preview/_template.html` | 网页模板 |
| `preview/photos.json` | 内嵌人物照片 |
| `preview/profile-cache.json` | 带来源的人物档案缓存 |
| `hillwatch/data/people-scope.js` | 400 人编制与优先级 |
| `hillwatch/data/priority-extra.js` | 军情与军工重点补录人物 |
| `hillwatch/data/profile-sources.js` | 官方档案来源登记 |
| `scripts/sync-profiles.js` | 人物档案核对与翻译 |
| `scripts/gdelt-news.js` | 广泛新闻检索与来源过滤 |
| `scripts/auto-update.js` | 新闻更新与网页重建 |

## 本地预览

直接打开 `preview/index.html`，或运行：

```bash
node scripts/auto-update.js
node scripts/sync-profiles.js
```

## 数据来源

议员基础数据来自 `unitedstates/congress-legislators`；传记来自美国国会 Bioguide 与机构官网；新闻来源包括白宫、国防部、国会记录、路透、AP、BBC、NPR、Politico、Defense News、Defense One 等。GDELT 仅作为链接发现工具，不代表其本身对事实的背书。
