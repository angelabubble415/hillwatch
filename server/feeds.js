// 信息源配置
// 说明：
// 1) 优先使用官方 RSS；没有官方 RSS 的媒体，用其站点 feed 或第三方镜像。
// 2) Reuters / Bloomberg 已基本停止公开 RSS，实际部署时建议接入 NewsAPI、GDELT 或付费授权接口。
// 3) 国内服务器访问境外站点可能不稳定，建议部署在境外节点，或使用合规的新闻数据服务商。

module.exports = [
  // ---- 国际通讯社 / 公共广播 ----
  { id: 'bbc-us', name: 'BBC News', lang: 'en', weight: 10,
    url: 'https://feeds.bbci.co.uk/news/world/us_and_canada/rss.xml', lean: 'center' },
  { id: 'bbc-politics', name: 'BBC Politics', lang: 'en', weight: 9,
    url: 'https://feeds.bbci.co.uk/news/politics/rss.xml', lean: 'center' },
  { id: 'npr', name: 'NPR Politics', lang: 'en', weight: 9,
    url: 'https://feeds.npr.org/1014/rss.xml', lean: 'center-left' },
  { id: 'guardian-us', name: 'The Guardian US', lang: 'en', weight: 7,
    url: 'https://www.theguardian.com/us-news/rss', lean: 'center-left' },

  // ---- 美国主流 ----
  { id: 'cnn', name: 'CNN Politics', lang: 'en', weight: 9,
    url: 'https://rss.cnn.com/rss/cnn_allpolitics.rss', lean: 'center-left' },
  { id: 'abc', name: 'ABC News', lang: 'en', weight: 8,
    url: 'https://abcnews.go.com/abcnews/politics', lean: 'center' },
  { id: 'fox', name: 'FOX News Politics', lang: 'en', weight: 8,
    url: 'https://moxie.foxnews.com/google-publisher/politics.xml', lean: 'right' },
  { id: 'politico', name: 'Politico', lang: 'en', weight: 9,
    url: 'https://rss.politico.com/politics-news.xml', lean: 'center' },
  { id: 'thehill', name: 'The Hill', lang: 'en', weight: 8,
    url: 'https://thehill.com/news/feed/', lean: 'center' },
  { id: 'axios', name: 'Axios', lang: 'en', weight: 7,
    url: 'https://api.axios.com/feed/', lean: 'center' },

  // ---- 财经 / 政策 ----
  { id: 'bloomberg-politics', name: 'Bloomberg Politics', lang: 'en', weight: 9,
    url: 'https://feeds.bloomberg.com/politics/news.rss', lean: 'center' },

  // ---- 官方发布 / 国会记录（补充主流媒体之外的人物动态）----
  { id: 'whitehouse', name: 'The White House', lang: 'en', weight: 10, type: 'official',
    url: 'https://www.whitehouse.gov/news/feed/', lean: 'administration' },
  { id: 'whitehouse-briefings', name: 'White House Briefings', lang: 'en', weight: 9, type: 'official',
    url: 'https://www.whitehouse.gov/briefings-statements/feed/', lean: 'administration' },
  { id: 'dod-releases', name: 'U.S. Department of Defense', lang: 'en', weight: 10, type: 'official',
    url: 'https://www.defense.gov/DesktopModules/ArticleCS/RSS.ashx?ContentType=9&Site=945&max=20', lean: 'official' },
  { id: 'congress-record', name: 'Congressional Record', lang: 'en', weight: 8, type: 'official',
    url: 'https://www.govinfo.gov/rss/crec.xml', lean: 'official' },
  { id: 'fbi-releases', name: 'FBI Press Releases', lang: 'en', weight: 8, type: 'official',
    url: 'https://www.fbi.gov/feeds/national-press-releases', lean: 'official' },

  // ---- 防务 / 军事专业媒体 ----
  { id: 'defensenews', name: 'Defense News', lang: 'en', weight: 8,
    url: 'https://www.defensenews.com/arc/outboundfeeds/rss/', lean: 'center' },
  { id: 'defenseone', name: 'Defense One', lang: 'en', weight: 7,
    url: 'https://www.defenseone.com/rss/all/', lean: 'center' },
  { id: 'militarytimes', name: 'Military Times', lang: 'en', weight: 6,
    url: 'https://www.militarytimes.com/arc/outboundfeeds/rss/', lean: 'center' },
  { id: 'lawfare', name: 'Lawfare', lang: 'en', weight: 7,
    url: 'https://www.lawfaremedia.org/rss.xml', lean: 'center' },

  // ---- 中方视角 ----
  { id: 'xinhua-world', name: '新华社 · 国际', lang: 'zh', weight: 6,
    url: 'https://www.xinhuanet.com/world/news_world.xml', lean: 'china' },
  { id: 'chinanews-world', name: '中国新闻网 · 国际', lang: 'zh', weight: 5,
    url: 'https://www.chinanews.com.cn/rss/world.xml', lean: 'china' },

  // ---- 智库（观点与分析）----
  // 部署时需逐个验证 RSS 地址（智库改版较频繁），失效时可改抓其「分析/评论」栏目页
  { id: 'brookings', name: 'Brookings 布鲁金斯学会', lang: 'en', weight: 8, type: 'thinktank',
    url: 'https://www.brookings.edu/feed/', lean: 'center-left' },
  { id: 'csis', name: 'CSIS 战略与国际研究中心', lang: 'en', weight: 9, type: 'thinktank',
    url: 'https://www.csis.org/analysis/feed', lean: 'center' },
  { id: 'carnegie', name: 'Carnegie 卡内基国际和平基金会', lang: 'en', weight: 8, type: 'thinktank',
    url: 'https://carnegieendowment.org/rss/solr/', lean: 'center' },
  { id: 'aei', name: 'AEI 美国企业研究所', lang: 'en', weight: 7, type: 'thinktank',
    url: 'https://www.aei.org/feed/', lean: 'right' },
  { id: 'heritage', name: 'Heritage 传统基金会', lang: 'en', weight: 7, type: 'thinktank',
    url: 'https://www.heritage.org/rss/news', lean: 'right' },
  { id: 'rand', name: 'RAND 兰德公司', lang: 'en', weight: 8, type: 'thinktank',
    url: 'https://www.rand.org/blog/feeds/rand-blog.rss', lean: 'center' },
  { id: 'cnas', name: 'CNAS 新美国安全中心', lang: 'en', weight: 7, type: 'thinktank',
    url: 'https://cnas.org/rss', lean: 'center' },
  { id: 'foreignaffairs', name: 'Foreign Affairs 外交事务', lang: 'en', weight: 9, type: 'thinktank',
    url: 'https://www.foreignaffairs.com/rss.xml', lean: 'center' }
]
