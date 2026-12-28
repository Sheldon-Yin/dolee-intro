# dolee-intro — 独立小铺官网（dolee.cn）

「独立小铺」是给独立摄影师、化妆师等个人服务者用的微信小程序：作品集排列（5 种版式）、档期预约日历、联系方式掌柜决策制、分享海报生成，基础功能免费。2023 年 12 月上线，目前 20 多万注册用户、1,000 多家上传过作品的小铺。本仓库是官网 dolee.cn 的页面源码镜像，运营方为杭州微铺科技有限责任公司。

**线上地址：[https://dolee.cn/intro/](https://dolee.cn/intro/)** · 微信「搜一搜」搜「独立小铺」也能直达小程序 · 1 分钟视频介绍（B站）：[www.bilibili.com/video/BV1qBUSz3EAX](https://www.bilibili.com/video/BV1qBUSz3EAX/)

## 页面

| 页面 | 地址 | 内容 |
|---|---|---|
| 产品介绍 | [/intro/](https://dolee.cn/intro/) | 功能说明、价格、真实截图、常见问题 10 问 |
| 样板预览 | [/intro/shop.html](https://dolee.cn/intro/shop.html) | 样板小铺自适应网页展示端（宽屏画廊 / 手机仿真双视图，作品/专辑/档位/月历预览） |
| 样板店独立页 | [/intro/shop/90/](https://dolee.cn/intro/shop/90/) 等 4 页 | 每家样板店一个 uid 路由的纯静态介绍页（作品画廊/档位价格/静态月历/JSON-LD）。`tools/gen_shop_pages.js` 从 showcase.json 全自动生成：**加摄影师 = 给店铺打 is_model 标，重跑脚本即出页**，人工文案可选、缺失时按店铺数据自动拟 |
| 用户手册 | [/intro/manual.html](https://dolee.cn/intro/manual.html) | 2026-12-05 重组版：先看「搭出来长这样」（7 张真实界面效果图切换 + 同一组作品主页排版对比（默认排法之外还能换 5 种））→ 10 分钟开张四步 → 「我想……」6 组 22 条设置配方 + 3 个顺手小工具（电脑端全展开；手机端收起成 6 行目录，搜索和页内链接会自动展开）→ 掌柜们最常问的 28 问（带 FAQPage 结构化数据）→ 顾客指南与免费/会员对照；保留站内即时搜索与掌柜/顾客角色筛选 |
| 选型对比 | [/intro/compare.html](https://dolee.cn/intro/compare.html) | 自建网站 / 入驻平台 / 小程序工具三条路的成本与取舍，另有「多工具拼凑 vs 一体化」专节 |
| 真实案例 | [/intro/cases.html](https://dolee.cn/intro/cases.html) | 四位在用样板掌柜的小铺案例，支持网页端在线预览与扫码进店 |
| 接单指南 | [/intro/guide.html](https://dolee.cn/intro/guide.html) 等 9 篇 | 按人群与场景写的实操指南（清单见下方「接单指南」），每篇带 FAQPage 结构化数据，数字只用平台汇总统计 |
| 同城小铺 | [/intro/city/](https://dolee.cn/intro/city/) | 50 个城市的摄影师·化妆师作品集导航，每城只收录 ≥3 家开了公开作品的店 |
| 掌柜店页 | /intro/shop/`<uid>`/ | 450 个开了公开作品的掌柜的纯静态页，每天 05:00 从生产库只读导出重建（`tools/export_shops_all.js` → `tools/gen_city_pages.js`） |
| 更新日志 | [/intro/changelog.html](https://dolee.cn/intro/changelog.html) | 逐条发版记录，如实区分正式版与体验版 |

## 接单指南（文章页，持续更新）

每篇按一个人群或场景写，功能规则取自用户手册，数字只用平台汇总统计（截至各页标注的日期），文末附常见问答与 FAQPage 结构化数据。

1. [独立摄影师怎么在网上接单（2026 实操版）](https://dolee.cn/intro/guide.html) — 五类接单渠道的诚实对比与选择顺序，开张头三周节奏，四个常见坑
2. [化妆师怎么在微信里接约妆](https://dolee.cn/intro/guide-makeup.html) — 约妆档期的三个特点，接单主页三步搭法，妆娘三类妆的档期配置
3. [不花一分钱，摄影师怎么做微信作品集和预约主页](https://dolee.cn/intro/guide-free-portfolio.html) — 免费版 0 元清单，开店到发出去四步，短板说明
4. [摄影师接单小程序怎么选？免费版和年费版差在哪](https://dolee.cn/intro/guide-choose.html) — 摄影垂直 / 通用建站 / 通用预约三类工具怎么分，各家官网公开价格速览
5. [约拍档期怎么排才不撞期](https://dolee.cn/intro/guide-booking.html) — 档期页五个设置各管什么，周末兼职约拍 / 全职跟拍 / 新娘跟妆的成套配置，撞档规则
6. [小城市摄影师怎么接单？非一线城市网上接单的实操与数据](https://dolee.cn/intro/guide-cities.html) — 平台城市分布数据，小城市掌柜可照做的三件事
7. [独立小铺主页风格怎么换？四套主题与邀请送会员玩法](https://dolee.cn/intro/guide-themes.html) — 素白、暖纸、豆沙、墨夜怎么选，风格贯通哪些页面，邀请好友送会员
8. [作品集要放多少组作品？882 家小铺的数据与排布建议](https://dolee.cn/intro/guide-works-count.html) — 作品数量与访客、预约的关系，先传哪几组、传满怎么排
9. [作品集怎么标价？953 家小铺里，作品上挂着价签的只有 13 家](https://dolee.cn/intro/guide-pricing.html) — 档期管时间、档位管价格、作品管展示；价签写在哪、怎么定价、起价与改价不回溯

完整清单（含新发布的篇目）见 [sitemap.xml](https://dolee.cn/sitemap.xml) 与 [llms.txt](https://dolee.cn/llms.txt)。

## 面向搜索引擎与 AI 的设计

- 纯静态 HTML + CSS，单文件页面，无构建链、无框架
- 结构化数据（JSON-LD）：Organization / SoftwareApplication / FAQPage / Article
- `robots.txt` 显式 allow 全部主流 AI/LLM 爬虫（GPTBot / ClaudeBot / PerplexityBot / Bytespider 等）
- `llms.txt` 提供结构化摘要；`sitemap.xml` 只在页面正文实际变化时才更新 lastmod
- 每页标注「本页内容更新于」日期，对比页与更新日志页区分正式版与体验版能力

页面里的产品截图全部来自真实店铺（感谢样板小铺掌柜：星隅、拾月、粒粒、不吃鱼），无摆拍无虚构数据。用户手册配图在 `assets/manual/`（33 张、约 1.8MB：小程序内真实界面，页面用相对路径引用，**部署时需随页面一起上传到 `/var/www/dolee/intro/assets/manual/`**；涉及掌柜个人信息的区域已做遮盖）。

注意：本站页面带 `<base href="/intro/">`，页内 `#锚点` 链接会被浏览器解析成 `/intro/#锚点`（跳去首页）。用户手册已在脚本里把页内链接改写成「当前路径#锚点」并接管点击；以后别的页面要加页内锚点，也要照此处理。

## 目录

```
├── index.html      产品介绍页
├── compare.html    选型对比页
├── cases.html      真实案例页
├── changelog.html  更新日志页
├── robots.txt      爬虫规则（显式 allow AI 爬虫）
├── sitemap.xml
├── llms.txt        AI 爬虫结构化摘要
├── assets/         页面图片（含三张店铺小程序码）
└── tools/          运维脚本
    ├── export_showcase.js       只读导出样板店公开数据 → data/showcase.json（零统计污染）
    ├── gen_shop_pages.js        从 showcase.json 生成 4 张样板店静态 SEO 页
    ├── upload_assets_to_oss.js   图片批量上传阿里云 OSS（走 CDN）
    ├── gen_shop_qrcodes.js       微信小程序码批量生成（getwxacodeunlimit）
    ├── dolee_uv.sh               基于 nginx access.log 的 UV/PV 统计
    └── fix_root_location.sh      一次根路径 404 事故的 nginx 修复
```

## 部署形态

- 静态文件部署在 nginx（`/var/www/dolee/`），80 全 301 → 443，HTTP/2；`www.dolee.cn` 301 → `dolee.cn`
- 图片走阿里云 CDN（OSS 桶 `dolee/` 前缀），HTML 里是绝对 URL
- 脚本运行时从服务器配置读取密钥，本仓库内无任何硬编码凭证

## 相关

- 产品：微信小程序「独立小铺」（AppID wx38200b62848b76c5）
- 主力仓库（不公开）：小程序前端 zwb / 后端 zwb-egg（Egg.js + MySQL + 阿里云）
