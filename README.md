# Hill Watch · 美国政坛人物索引（微信小程序 + 采集服务）

一个关于美国国内政治的人物索引小程序原型：白宫班子 → 参议院 → 众议院 → 州长 / 最高法院 / 情报系统，附带 News Bulletin 要闻流、人物详情页与每日简报。

## 交付内容

| 路径 | 说明 |
| --- | --- |
| `hillwatch/` | 微信小程序完整源码（可直接导入「微信开发者工具」预览） |
| `preview/index.html` | 单文件交互原型（浏览器直接打开即可点击体验，无需微信环境） |
| `server/` | Node 采集与分发服务：RSS 聚合 → 人物实体匹配 → 小程序 API |
| `deploy/` | 境外服务器一键部署包（服务 + 云开发推送 + Docker/脚本） |
| `小程序落地手册.md` | 20-30 人内部小程序的完整落地步骤（主体/云开发/服务器/体验版） |
| `deploy/` | **一键部署包**：一体化服务（网站+照片+抓取+重建+推送）、Dockerfile、setup.sh、部署文档。详见 `deploy/README.md` |
| `scripts/fetch-members.js` | 议员名册再生成脚本（国会议员公开数据集） |
| `scripts/download-photos.js` | 议员官方标准照批量下载（GitHub 镜像 of congress-images） |
| `scripts/process-photos.js` | 照片压缩与入库（220px JPEG） |
| `scripts/gen-avatars.py` | 无照片人物的首字母头像生成（按党派/板块配色） |

## 关于「自动更新」的重要说明

当前分享链接是**静态快照**（数据截止 2026-11-30），因为运行它的沙箱会休眠、且境内节点抓不到 BBC/CNN 等境外 RSS，所以不会自动更新。要实现每天自动抓取，必须把 `deploy/` 部署到**境外服务器**（详见 `deploy/README.md`：Docker 一条命令或 `bash deploy/setup.sh`）。部署后服务每 15 分钟抓 18 个 RSS 源、自动把最新新闻写进页面、每日 08:00 生成日报并可通过 Server酱推送到微信。已在本地验证完整链路（抓到 124 条新闻、7 天日报、页面自动重建成功）。

## 数据规模（人物名册核对至 2026-11-19，新闻快照更新至 2026-11-30）

- **人物 636 位**：白宫 29（含 15 个内阁部门）· 参议员 98 现任 + 6 位 2026 当选 · 众议员 439（含 6 名无投票权代表）· 州长 / 最高法院 / 执法情报 / 政党 23
- **深度档案**：约 50 位核心人物（籍贯、教育、履历、对华态度、争议言论），其余人物自动生成基础档案
- **快讯 21 条**（人工整理的真实报道，标注来源与日期），接入 server 后改为自动抓取

## 人物照片

- 541 位议员：官方标准照（225×275 规格压缩到 220px，来源 `unitedstates/congress-images` 的 GitHub 镜像），存于 `preview/img/{bioguide}.jpg`
- 白宫 / 军方 / 智库 / 州长等：官网照片源受限，自动生成按党派配色（红/蓝/灰/橄榄绿/铜棕）的首字母头像
- 下载失败或缺图的议员同样回退到首字母头像；页面加载失败时自动兜底，不留空位
- 部署 server 后 `app.use('/img', ...)` 会托管全部头像；小程序在 `utils/data.js` 的 `PHOTO_BASE` 填入服务端域名即可远程加载议员照片

## 功能对照需求

1. **模块**：要闻（News Bulletin，可按白宫/国会/选举/涉华/经济筛选）· 白宫班子 · 参议院（标注州）· 众议院（标注州与选区）· 其他（州长/最高法院/情报/政党）
2. **检索**：搜索栏支持英文姓名、中文名、州、选区；输入关键词后跨板块全库搜索；右侧 A–Z 字母索引可快速跳转；参众两院可按州下拉筛选
3. **详情页**：小传（籍贯/代表州、履历、教育、对华态度、争议言论）+ 言论 tab + 「最新动态」tab（按人物实体匹配的报道，可刷新）
4. **每日推送**：日报页按人物分组，含「明日关注」；上线后每天 08:00 由服务端生成并通过订阅消息推送
5. **信源**：路透 / AP / BBC / CNN / ABC / FOX / Politico / The Hill / Bloomberg / 新华社（左右对照，标注倾向标签）

## 小程序运行

```
微信开发者工具 → 导入项目 → 选择 hillwatch/ 目录（appid 用测试号即可）
```

上线前需在 mp.weixin.qq.com 配置 request 合法域名为你的服务端域名（HTTPS），并将 `app.refreshNews()` 改为 `wx.request` 调用 server 的 `/api/news` 等接口。

## 服务端运行

```
cd server && npm install && npm start   # 默认 :3001
# 接口：
#   /api/news?cat=china&limit=30
#   /api/person/:id        （人物 + 相关新闻）
#   /api/people?group=senate&q=rubio
#   /api/digest?date=2026-11-19
#   /api/refresh           （手动触发抓取，另每 15 分钟自动轮询）
```

## 更新议员名册

```
node scripts/fetch-members.js   # 从 congress-legislators 数据集重建 data/members.js
```

## 注意事项

- 「对华态度」栏目为公开投票/提案/发言的事实归纳，页面已附免责声明；引述言论均标注日期与出处。
- 议员基础数据来自公共领域数据集 unitedstates/congress-legislators；总统系统检索时可能因报道使用昵称而漏检，可在 `server/matcher.js` 的别名表中补充。
- Bloomberg/Reuters 已基本停止公开 RSS，生产环境建议接入 NewsAPI、GDELT 或付费授权接口。
