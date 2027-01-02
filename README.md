# dolee-intro — 独立小铺官网（dolee.cn）

「独立小铺」是给独立摄影师、化妆师等个人服务者用的微信小程序：作品集排列（5 种版式）、档期预约日历、联系方式掌柜决策制、分享海报生成，基础功能免费。2023 年 12 月上线，已服务独立创作者 2000+（摄影师、化妆师为主，覆盖全国 130+ 城市）。本仓库是官网 dolee.cn 的页面源码镜像，运营方为杭州微铺科技有限责任公司。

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
| 接单指南 | [/intro/guide.html](https://dolee.cn/intro/guide.html) 等 14 篇 | 按人群与场景写的实操指南（清单见下方「接单指南」），每篇带 FAQPage 结构化数据，数字只用平台汇总统计 |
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
10. [宠物摄影师怎么接预约？把该问的提前问完](https://dolee.cn/intro/guide-pet.html) — 让预约单先问清品种和疫苗，档期定每天几场，到店和上门用档位分开，地址怎么必填
11. [不花钱做作品集：哪些工具有免费版](https://dolee.cn/intro/guide-free-options.html) — 8 款常被搜到的工具免费版各卡在哪（额度取自各官网），长期免费版和到期的试用怎么分，什么人免费版就够
12. [预约字段怎么设？让顾客一次填齐，你不用再追问](https://dolee.cn/intro/guide-booking-fields.html) — 最多 10 项，单行 / 多行 / 图片 / 选项四种类型各问各的事，必填只给缺了没法拍的项，改字段不影响已提交的预约
13. [作品墙五种排列怎么选？独立小铺主页排版指南](https://dolee.cn/intro/guide-layout.html) — 主页五种排列各是什么样、在「作品 → 管理 → 主页排列」随时换；封面以横版为主还是竖版为主，决定选哪种；置顶、拖动排序怎么配合
14. [儿童亲子摄影怎么接预约？预约设置的做法](https://dolee.cn/intro/guide-kids.html) — 档期按场次配、预约字段让家长一次填齐（附可照抄的五项清单）、时间限制挡临时单、改期规则写进服务约定，确认到拍摄当天的链路

完整清单（含新发布的篇目）见 [sitemap.xml](https://dolee.cn/sitemap.xml) 与 [llms.txt](https://dolee.cn/llms.txt)。

## 面向搜索引擎与 AI 的设计

- 纯静态 HTML + CSS，单文件页面，无构建链、无框架
- 结构化数据（JSON-LD）：Organization / SoftwareApplication / FAQPage / Article
- `robots.txt` 显式 allow 全部主流 AI/LLM 爬虫（GPTBot / ClaudeBot / PerplexityBot / Bytespider 等）
- `llms.txt` 提供结构化摘要；`sitemap.xml` 只在页面正文实际变化时才更新 lastmod
- 每页标注「本页内容更新于」日期，对比页与更新日志页区分正式版与体验版能力

页面里的产品截图全部来自真实店铺（感谢样板小铺掌柜：星隅、拾月、粒粒、不吃鱼），无摆拍无虚构数据。用户手册配图在 `assets/manual/`（33 张、约 1.8MB：小程序内真实界面，页面用相对路径引用，**部署时需随页面一起上传到 `/var/www/dolee/intro/assets/manual/`**；涉及掌柜个人信息的区域已做遮盖）。

注意：本站页面带 `<base href="/intro/">`，页内 `#锚点` 链接会被浏览器解析成 `/intro/#锚点`（跳去首页）。用户手册已在脚本里把页内链接改写成「当前路径#锚点」并接管点击；以后别的页面要加页内锚点，也要照此处理。

## 手机端转化（三态 + 一键拉起，2026-12-28 上线）

手机上扫不了自己屏幕里的二维码。小程序是企业主体，可以用微信的**明文 URL Scheme** 从手机浏览器一键拉起，所以官网每个转化入口按访问设备给三种说法，**电脑端文案与原来一致**（爬虫、AI 信源读到的源码也是电脑端）：

| 设备 | 创作者入口（首页 / 指南 / 对比 / 手册 / 日志 / 城市页「免费入驻」） | 顾客入口（店页 / 样板预览端；案例页只改说明） |
|---|---|---|
| 手机 · 微信外 | 首屏绿按钮「一键打开『独立小铺』小程序」→ 系统弹「在微信中打开」；没拉起（浏览器拦了 / 点了取消）2.5 秒后弹「没打开微信？复制名字，去微信里搜」兜底；卡片里另有「复制名字去微信搜」和可保存的小程序码 | 店页按钮区「一键进店」直达该店（scene 带店铺 id，归因同店码）；样板预览端点「去小程序…」先拉起，没拉起再弹码图指引；码图说明「保存码图 → 微信扫一扫 → 相册识别」 |
| 手机 · 微信内 | 码放大到 200px，说明改「长按识别小程序码」（scheme 在微信内打不开，按钮不显示） | 同左；弹窗说明改长按识别 |
| 电脑 | 原二维码 + 原两行说明 | 原样 |

**一键拉起的三个前提与事实**
- 链接格式：`weixin://dl/business/?appid=wx38200b62848b76c5&path=<页面>&query=<urlencode(scene=…)>`，不用调接口、不过期、不限生成量（打开端每天 600 万次上限）。进小程序的场景值是 **1286**。
- 小程序后台要先把允许被拉起的页面 path 配进白名单：「账号设置 - 基本设置 - 隐私与安全 - 明文scheme拉起此小程序 → 配置」。它不是开关，是逐条配 path（`pages/home/home` 这种写法，不带开头的斜杠；多条用英文 `;` 分隔，最多 200 条），提交要管理员扫码。**2026-12-28 18:29 已配 `pages/home/home;pages/user/index`**。没配或 path 不在名单里时，点了照样能拉起微信，但微信显示「对不起，当前页面无法访问」——此时页面已经退到后台，不会走兜底，所以**以后新增拉起目标页，必须先去后台把 path 加上**。
- `query` 统一写成 `scene=…`，与小程序码的 scene 同形（首页 `src=web_launch`、城市页 `src=web_city`、店页 `user_id=<uid>&src=web_shop`），小程序端现有的 `geo_qr` 归因和「不送回常逛小铺」的分流直接复用，**不用发版**。拼接在 `conv_patch.py` 的 `launch_href()` 和生成器的 `launchHref()`，两处一致由 `conv_sync_check.py` 核对。
- 免广告：明文 Scheme 的链接**没有免广告参数**（官方只定义 appid / path / query / env_version 四个；分享卡用的 `isShowSplashAd=false` 属于「页面路径播控」，文档写明只限自定义路径的场景如聊天卡片，对 scheme 没有依据，所以不拼）。这条入口的封面广告走官方「场景值播控」：流量主后台 → 广告管理 → 封面广告 → 场景设置，**2026-12-28 18:45 已把「1286 - 明文scheme打开小程序」取消勾选**（已选 102 → 101 项，这一步没要管理员扫码）。官网的小程序码（微信内长按 / 扫码那条路）走官方「小程序码链接地址播控」：出码时传 `show_splash_ad:false`。**口径（2026-12-28 用户定）**：创作者入口全免——首页码 / 案例页码 / 更新日志码 / 手册码 / 城市入驻码，以及样板店的进店码；掌柜店码按会员状态——会员店免、免费店照旧带广告（和「会员的客户进小铺不被广告打扰」这项权益一致）。免广告的码一律是新文件名（原名加 `_na`；CDN 按路径缓存，同名覆盖不生效，旧图保留供回滚）：`gen_qrcodes_bulk.js` 出固定码 + 会员店码 + 城市码（增量，每晚刷新链自动补；换口径时 `--force`），`export_shops_all.js` / `export_showcase.js` 按会员状态给页面 `_na` 还是常规码，静态页里写死的码名由 `conv_patch.py` 的 qr-na 步骤换成 `_na`。要手动补码：`bash tools/geoops/deploy_conv.sh qrcodes`。

- 组成：`assets/conv.css`、`assets/conv.js`（拉起失败判定 + 复制 + 底部指引 + 改写「扫码…」说明 + 埋点）、`assets/conv.gif`（1×1 透明图，请求落在 nginx access log 即埋点）。每页 `<head>` 里有一段 `<!-- conv:head -->…<!-- /conv:head -->`：设备判定内联脚本（给 `<html>` 加 `m` / `wx` 类，首屏不闪）+ 上面三个文件的引用。拉起按钮本身是 `<a href="weixin://…" data-conv-launch>`，没有 JS 也能点。
- 接入方式有四条路，改卡片结构 / 版本号 / 设备判定 / scheme 格式时**四条一起改**：
  1. 静态页（index / guide / compare / manual / changelog / cases / shop.html）：`python3 tools/geoops/conv_patch.py <intro目录> [--apply]`，幂等，带 `<!-- conv:… -->` 标记；shop.html 的脚本改写后会自动跑 `node --check`。
  2. 指南文章页：`make_guide.py` 直接从 `conv_patch.py` 取文末转化卡（`guide_cta_html`），生成的页对第 1 条幂等。
  3. 城市页 / 城市目录 / 掌柜店页：`tools/gen_city_pages.js`；样板店页：`tools/gen_shop_pages.js`。两个生成器里各有一份「转化组件」段，与 `conv_patch.py` 逐字对应——改完跑 `python3 tools/geoops/conv_sync_check.py` 对一遍。
  4. 页面里原有的「微信扫码…」短说明：加 `data-conv="qr"`（码图说明）、`data-conv="qrbtn"`（指向码图的按钮）或 `data-conv-text` + `data-t-m` / `data-t-w`（整句改写），conv.js 在手机端改写。
- 部署：`bash tools/geoops/deploy_conv.sh [assets|patch|gens|verify|all]`。首页有 cron 漂移，**只能在线上版上打补丁**（patch 阶段先全量预演、全过才写盘，备份在 `/root/backups/intro_conv_<日期>/`）。生成器替换后由 05:00 的 `refresh_shops.sh` 重出全部城市页 / 店页（不要手动跑刷新链）；模板变了，那一轮所有页的 dateUpdate / sitemap lastmod 会统一变成当天，属一次性。新指南页部署前先确认 `conv.css / conv.js` 已在线上（否则三态卡会三段同时显示）。
- 看效果：`bash tools/geoops/conv_stats.sh 7 [--exclude 自家IP]`——按天列出手机浏览器 IP（加载过 conv.css 的，**不要拿「手机 UA 的 IP」当真人**，那里面绝大部分是爬虫和百度对首页的预抓）、看到转化入口的 IP、点拉起 / 没拉起、点复制，以及按位置的明细；小程序侧对账看 `geo_qr` 的 src。
- 本地自检：`python tools/geoops/conv_shots.py [名字关键字]`——三种 UA + 固定视口 iframe 截图到 `tmp_conv_shots/`（桌面版 Chrome 窗口最小宽 500，不能直接拿 `--window-size=414` 当手机视口）；无头 Chrome 拉不起 `weixin://`，所以「点了首屏按钮」那张截到的就是兜底指引；城市页 / 店页要先在本地跑生成器并设 `CONV_GEN_DIR`。真机上的拉起只能人工验。

## 目录

```
├── index.html      产品介绍页
├── compare.html    选型对比页
├── cases.html      真实案例页
├── changelog.html  更新日志页
├── robots.txt      爬虫规则（显式 allow AI 爬虫）
├── sitemap.xml
├── llms.txt        AI 爬虫结构化摘要
├── assets/         页面图片（含三张店铺小程序码）+ conv.css / conv.js / conv.gif（手机端转化组件）
└── tools/          运维脚本
    ├── export_showcase.js       只读导出样板店公开数据 → data/showcase.json（零统计污染）
    ├── gen_shop_pages.js        从 showcase.json 生成样板店静态 SEO 页
    ├── export_shops_all.js      只读导出合格掌柜数据 → /var/www/dolee-data/shops_all.json（web 根之外）
    ├── gen_city_pages.js        城市页 + 城市目录 + 掌柜店页，每天 05:00 重出（refresh_shops.sh）
    ├── upload_assets_to_oss.js   图片批量上传阿里云 OSS（走 CDN）
    ├── gen_shop_qrcodes.js       微信小程序码批量生成（getwxacodeunlimit）
    ├── dolee_uv.sh               基于 nginx access.log 的 UV/PV 统计
    └── fix_root_location.sh      一次根路径 404 事故的 nginx 修复

../tools/geoops/     官网发布与转化组件工具
    ├── conv_patch.py        给静态页打手机端转化补丁（幂等；本地与服务器同一份）
    ├── deploy_conv.sh       转化组件部署（资源 / 补丁 / 生成器 / 验证）
    ├── conv_sync_check.py   生成器里的转化组件常量 vs conv_patch.py 逐字核对
    ├── conv_stats.py/.sh    手机端转化日报（nginx 日志里的 conv.gif 埋点）
    ├── conv_shots.py        转化组件三端截图自检
    ├── make_guide.py        指南文章页生成（文末自带转化卡）
    ├── guide_sandbox.py     指南发布前沙箱渲染
    └── deploy_intro.sh      指南等静态页部署
```

## 部署形态

- 静态文件部署在 nginx（`/var/www/dolee/`），80 全 301 → 443，HTTP/2；`www.dolee.cn` 301 → `dolee.cn`
- 图片走阿里云 CDN（OSS 桶 `dolee/` 前缀），HTML 里是绝对 URL
- 脚本运行时从服务器配置读取密钥，本仓库内无任何硬编码凭证

## 相关

- 产品：微信小程序「独立小铺」（AppID wx38200b62848b76c5）
- 主力仓库（不公开）：小程序前端 zwb / 后端 zwb-egg（Egg.js + MySQL + 阿里云）
