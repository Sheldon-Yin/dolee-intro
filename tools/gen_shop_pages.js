#!/usr/bin/env node
/**
 * gen_shop_pages.js — 从 data/showcase.json 为每家样板店生成独立静态页
 * 输出: <out>/shop/<uid>/index.html（URL = /intro/shop/90/，目录式 uid 路由，纯静态零 JS）
 *        <out>/data/sitemap.xml 若指定 --sitemap 则只重写 <!-- SHOPS:AUTO --> 标记区间
 *
 * 用法:
 *   本地:  node tools/gen_shop_pages.js
 *   服务器: node /var/www/dolee/tools/gen_shop_pages.js \
 *             --data /var/www/dolee/intro/data/showcase.json \
 *             --out  /tmp/shop_stage --sitemap /var/www/dolee/sitemap.xml
 *
 * 加摄影师 = 给该店打 is_model 标（showcase 导出管线自动带上）→ 重跑本脚本即出新页，零代码。
 * SEO_COPY 为可选覆盖：uid 命中用人工文案，未命中按店铺数据自动拟标题/描述/关键词。
 * 红线: 只引用 showcase.json 已有公开字段（该管线已过滤 contact/wxid/openid，零统计污染）。
 */
const fs = require('fs');
const path = require('path');

/* ---------- CLI ---------- */
const argv = process.argv.slice(2);
function argOf(name, def) {
  const i = argv.indexOf(name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
}
const DATA = path.resolve(argOf('--data', path.join(__dirname, '..', 'data', 'showcase.json')));
const OUT = path.resolve(argOf('--out', path.join(__dirname, '..')));
const SITEMAP = argOf('--sitemap', null) ? path.resolve(argOf('--sitemap', '')) : null;

const SITE = 'https://dolee.cn/intro/';
const j = JSON.parse(fs.readFileSync(DATA, 'utf8'));

/* ---------- 每店 SEO 人工文案（可选覆盖，key=uid 字符串；没写的字段自动拟） ---------- */
const SEO_COPY = {
  90: { // 星隅
    cityShort: '南阳',
    knowsAbout: ['汉服写真', '国风写真', '婚纱照', '旅拍', '约拍'],
    title: '星隅 · 南阳摄影师汉服写真与约拍档期 | 独立小铺样板小铺',
    description: '南阳摄影师星隅的作品集与约拍档期：汉服国风写真、定制婚纱照、旅拍跟拍，15 组在架作品、4 张策展专辑、21 档服务价位，网页端直接浏览 3 个月档期月历，微信扫码即可进店预约拍摄。',
    keywords: '南阳摄影师,南阳约拍,南阳汉服写真,南阳婚纱照,摄影师作品集,约拍档期,独立小铺样板小铺',
    blurb: '星隅是一位常驻南阳的摄影师，主打汉服国风写真、定制婚纱照与旅拍跟拍。作品集按「花期、旅拍、节日、定制婚纱」四张专辑策展，档位覆盖情侣写真、求婚、领证跟拍、婚礼、孕妇照、满月百天周岁、亲子照等全场景，支持更换服装妆造与个性化定制。',
    ogImage: 'https://cdn.qiongren.online/dolee/intro/assets/xingyu_albums.jpg'
  },
  140: { // 拾月·摄影
    cityShort: '茂名',
    knowsAbout: ['生日跟拍', '日系写真', '人像摄影', '约拍'],
    title: '拾月·摄影 · 茂名摄影师作品集与约拍档期 | 独立小铺样板小铺',
    description: '茂名摄影师「拾月·摄影」的作品集在线预览：生日跟拍与日系纯欲写真 60 余组，作品页价签 399 起、明码标价，网页端直接浏览档期月历，微信扫码即可进店约拍。',
    keywords: '茂名摄影师,茂名约拍,茂名生日跟拍,日系写真,摄影师作品集,约拍档期,独立小铺样板小铺',
    blurb: '拾月·摄影是一位常驻茂名的人像摄影师，以生日跟拍与日系纯欲风格见长。作品按「纯欲」「生日」两张专辑策展，作品页直接挂价签、从 399 到 599 明码标价，看中风格即可挑档期下单。',
    ogImage: 'https://cdn.qiongren.online/dolee/intro/assets/avatar_shiyue.jpg'
  },
  214057: { // 粒粒
    cityShort: '临沂',
    knowsAbout: ['CCD 陪拍', '委托跟拍', '外景写真', '约拍'],
    title: '粒粒 · 临沂摄影师 CCD 陪拍与约拍作品集 | 独立小铺样板小铺',
    description: '临沂摄影师粒粒的作品集：CCD 相机陪拍、委托跟拍、外景创作，取景地含王羲之故居等临沂地标，网感强对比风格，另提供化妆条（妆造+拍摄一体），网页端浏览 3 个月档期月历，微信扫码进店约拍。',
    keywords: '临沂摄影师,临沂约拍,临沂陪拍,CCD约拍,临沂写真,摄影师作品集,约拍档期,独立小铺样板小铺',
    blurb: '粒粒是一位常驻临沂的年轻摄影师，主打 CCD 相机陪拍、委托跟拍与外景创作，取景地包括王羲之故居等临沂本地地标。风格偏网感、强对比与情绪张力，白棚棚拍与夜景都有成熟作品，另提供化妆条（妆造+拍摄一体）服务。',
    ogImage: 'https://cdn.qiongren.online/dolee/intro/assets/avatar_lili.jpg'
  },
  238292: { // 不吃鱼📷
    cityShort: '长沙',
    knowsAbout: ['独立摄影', '妆摄一体', '外景写真', '长沙约拍'],
    title: '不吃鱼 · 长沙摄影师作品集 | 妆摄一体外景内景全包 | 独立小铺样板小铺',
    description: '长沙摄影师「不吃鱼」作品集在线欣赏：独立摄影、妆摄一体（化妆+摄影一人包办），外景全包与内景全包一站式套餐，20 余组作品。纯展示小铺，微信扫码进店查看更多并联系掌柜。',
    keywords: '长沙摄影师,长沙约拍,妆摄一体,长沙写真,外景全包,摄影师作品集,独立小铺样板小铺',
    blurb: '不吃鱼是一位常驻长沙的独立摄影师，妆摄一体——化妆与摄影一人包办。套餐只有两种简单形态：外景全包、内景全包，一次沟通全部搞定。本小铺当前为纯展示模式：作品可在线欣赏，更多作品与约拍方式请扫码进微信小程序查看。',
    ogImage: '' // 该店无 assets 头像，回退数据头像
  }
};

/* ---------- 小工具 ---------- */
const esc = s => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const thumb300 = u => String(u || '').replace(/!thumb$/, '!t300');
const cityShort = s => String(s || '').replace(/^(.*?(省|自治区))/, '').replace(/市$/, '');
const nl2br = s => esc(s).replace(/\n/g, '<br>');
const TODAY = new Date().toISOString().slice(0, 10);

function fmtPrice(t) {
  if (!t || t.price == null) return '';
  const n = Number(t.price);
  const s = Number.isInteger(n) ? String(n) : n.toFixed(1).replace(/\.0$/, '');
  return '¥' + s + (t.price_from ? ' 起' : '');
}

/* 未命中人工文案时按店铺数据自动拟（加摄影师零配置出页的关键） */
function autoCopy(shop) {
  const city = cityShort(shop.city);
  const st = shop.stats || {};
  const parts = [];
  if (st.worksOpen != null) parts.push(`${st.worksOpen} 组在架作品`);
  if (st.albumsCount) parts.push(`${st.albumsCount} 张策展专辑`);
  if (st.tiersCount) parts.push(`${st.tiersCount} 档服务价位`);
  const act = shop.hide_calendar ? '查看更多并联系掌柜' : '挑选档期预约拍摄';
  const desc = `${city}${shop.career || '摄影师'}「${shop.name}」的小铺主页：${parts.join('、') || '真实作品集在线浏览'}，网页端直接浏览${shop.hide_calendar ? '全部作品' : '档期月历'}，微信扫码即可进店${act}。`;
  return {
    cityShort: city,
    knowsAbout: [shop.career || '摄影', `${city}约拍`],
    title: `${shop.name} · ${city}${shop.career || '摄影师'}${shop.hide_calendar ? '作品集在线欣赏' : '作品集与约拍档期'} | 独立小铺样板小铺`,
    description: desc,
    keywords: [`${city}摄影师`, `${city}约拍`, shop.career || '摄影师', '作品集', '独立小铺样板小铺'].join(','),
    blurb: `${shop.name}是一位常驻${city}的${shop.career || '摄影师'}${shop.tag ? `，小铺主打「${shop.tag}」` : ''}${parts.length ? `。目前在架 ${parts.join('、')}` : ''}，全部作品与档期信息可在微信小程序内查看。`,
    ogImage: ''
  };
}

/* ---------- 页头（与官网其余 6 页一致的验证 meta + 头条推送） ---------- */
const HEAD_COMMON = `
<meta name="baidu-site-verification" content="codeva-irflJlZeFr" />
<meta name="baidu-site-verification" content="codeva-SX8bYJkuwM" />
<meta name="msvalidate.01" content="E82DB29CC58197048041CEEF1268A600" />
<meta name="sogou_site_verification" content="YC4y5Bygz6" />
<meta name="bytedance-verification-code" content="j06SZm6KgNVeCYGxeBsI" />
<meta name="360-site-verification" content="43c44413a7cd7256dc01caee2d7abfdf" />
<meta name="shenma-site-verification" content="188399eaa774e3da961447bad6efda11_1795233997" />
<script>
(function(){
var el = document.createElement("script");
el.src = "https://lf1-cdn-tos.bytegoofy.com/goofy/ttzz/push.js?2401c34b88de4d38d136eea7a81daecaef91cdb255ad969a2ef5c715d5ed5baecaf7cd753709c168f20e6a2e9019123fd11e31a222d3a2fe01ad05c6b8f519b2";
el.id = "ttzz";
var s = document.getElementsByTagName("script")[0];
s.parentNode.insertBefore(el, s);
})(window)
</script>`;

const NAV = (active) => `
<header class="site">
  <div class="wrap">
    <a class="brand" href="./">独立小铺</a>
    <nav class="top">
      <a href="./">产品介绍</a>
      <a href="shop.html" class="${active === 'shop' ? 'active' : ''}">样板预览</a>
      <a href="manual.html">用户手册</a>
      <a href="compare.html">选型对比</a>
      <a href="cases.html">真实案例</a>
      <a href="changelog.html">更新日志</a>
    </nav>
  </div>
</header>`;

const FOOTER = (date) => `
<footer class="site">
  <div class="foot-rule"></div>
  <div class="snap">本页数据为 ${esc(date)} 快照，实时作品、档位与档期以微信小程序内为准。</div>
  <div class="links">
    <a href="https://beian.miit.gov.cn/" rel="nofollow" target="_blank" rel="noopener">浙ICP备2023041446号-3</a>
    <span class="sep">|</span>
    <a href="https://beian.mps.gov.cn/#/query/webSearch?code=33012702000538" rel="nofollow" target="_blank" rel="noopener">浙公网安备 33012702000538号</a>
  </div>
  <div class="cp">独立小铺 · 摄影师化妆师的作品集与档期预约微信小程序 · © 2026 杭州微铺科技</div>
</footer>`;

const CSS = `
:root{--ink:#1a1a1a;--sub:#888;--weak:#b5b5b5;--line:#efefef;--green:#07C160;--green-soft:rgba(7,193,96,.09);--orange:#ffa500;--bg-soft:#f7f8fa;--bg-page:#f5f6f8}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;color:var(--ink);background:var(--bg-page);font-size:15px;line-height:1.65;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
img{display:block;max-width:100%}
header.site{position:sticky;top:0;z-index:40;background:rgba(255,255,255,.94);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
header.site .wrap{max-width:1080px;margin:0 auto;padding:0 20px;display:flex;align-items:center;justify-content:space-between;height:54px;gap:16px}
.brand{font-size:17px;font-weight:700;letter-spacing:1px;white-space:nowrap}
nav.top{display:flex;gap:22px;overflow-x:auto;scrollbar-width:none}
nav.top::-webkit-scrollbar{display:none}
nav.top a{font-size:14px;color:#666;white-space:nowrap;padding:4px 0}
nav.top a:hover{color:var(--ink)}
nav.top a.active{color:var(--ink);font-weight:600;border-bottom:2px solid var(--ink)}
main{max-width:1080px;margin:0 auto;padding:0 20px 56px}
.crumbs{font-size:13px;color:var(--weak);padding:14px 0 0}
.crumbs a{color:var(--sub)}
.crumbs a:hover{color:var(--ink)}
.hero{display:flex;gap:32px;align-items:flex-start;background:#fff;border:1px solid var(--line);border-radius:16px;padding:28px;margin-top:14px}
.hero-main{flex:1;min-width:0}
.id-row{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.avatar{width:64px;height:64px;border-radius:50%;object-fit:cover;background:#eee}
h1{font-size:24px;font-weight:700;line-height:1.3}
.badge-featured{font-size:12px;color:var(--gold,#b8860b);background:rgba(184,134,11,.1);padding:2px 9px;border-radius:999px;font-weight:600}
.badge-vip{font-size:12px;color:#b8860b;border:1px solid rgba(184,134,11,.4);padding:1px 8px;border-radius:999px}
.meta{font-size:13px;color:var(--sub);margin-top:4px}
.sc-tag{display:inline-block;font-size:12px;color:var(--green);background:var(--green-soft);padding:2px 10px;border-radius:999px;margin-top:10px}
.blurb{margin-top:14px;color:#444}
.stats{display:flex;gap:26px;flex-wrap:wrap;margin-top:16px;padding-top:16px;border-top:1px dashed var(--line)}
.stat b{font-size:19px;font-weight:700}
.stat span{display:block;font-size:12px;color:var(--sub)}
.cta-row{display:flex;gap:12px;flex-wrap:wrap;margin-top:18px}
.btn{display:inline-block;font-size:14px;font-weight:600;padding:9px 20px;border-radius:999px;background:var(--ink);color:#fff;transition:.15s}
.btn:hover{opacity:.85}
.btn.ghost{background:var(--green);color:#fff}
.hero-qr{flex:none;text-align:center;background:var(--bg-soft);border:1px solid var(--line);border-radius:14px;padding:16px 18px}
.hero-qr img{width:148px;height:148px;border-radius:8px;background:#fff}
.hero-qr span{display:block;font-size:12px;color:var(--sub);margin-top:8px}
section.block{background:#fff;border:1px solid var(--line);border-radius:16px;padding:28px;margin-top:22px}
h2.sec{font-size:19px;font-weight:700}
.sec-sub{font-size:13px;color:var(--sub);margin-top:2px}
.album{margin-top:18px}
h3.album-name{font-size:15px;font-weight:600;margin-bottom:10px}
.wgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.wcard{background:var(--bg-soft);border-radius:10px;overflow:hidden;border:1px solid var(--line);transition:.15s}
.wcard:hover{border-color:#d8d8d8;box-shadow:0 3px 10px rgba(0,0,0,.06)}
.wcard .ph{aspect-ratio:3/4;background:#eee;position:relative}
.wcard img{width:100%;height:100%;object-fit:cover}
.wcard .ph .topflag{position:absolute;top:6px;left:6px;font-size:11px;background:rgba(0,0,0,.55);color:#fff;padding:1px 7px;border-radius:999px}
.wcard .info{padding:8px 10px 10px}
.wcard .t{font-size:13px;font-weight:600;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.wcard .tags{margin-top:5px;display:flex;gap:5px;flex-wrap:wrap}
.wcard .tags span{font-size:11px;color:var(--sub);background:#fff;border:1px solid var(--line);border-radius:999px;padding:0 7px}
.wcard .price{font-size:13px;color:#D10706;font-weight:700;margin-top:5px}
.more-note{font-size:13px;color:var(--sub);margin-top:14px}
.tier-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px;margin-top:18px}
.tier-card{border:1px solid var(--line);border-radius:10px;padding:12px 14px;background:var(--bg-soft)}
.tier-card .tn{font-size:14px;font-weight:600}
.tier-card .tp{font-size:15px;color:#D10706;font-weight:700;margin-top:2px}
.tier-card .tp.free{color:var(--green)}
.tier-card .ti{margin-top:6px;display:flex;gap:5px;flex-wrap:wrap}
.tier-card .ti span{font-size:11px;color:var(--sub);background:#fff;border:1px solid var(--line);border-radius:999px;padding:0 7px}
.tier-card .wt{font-size:12px;color:var(--sub);margin-top:6px}
.foot-note{font-size:12px;color:var(--weak);margin-top:14px}
.cal-row{display:flex;gap:18px;flex-wrap:wrap;margin-top:18px}
.cal-box{border:1px solid var(--line);border-radius:12px;padding:14px;background:var(--bg-soft);min-width:250px;flex:1}
.cal-title{font-size:14px;font-weight:700;text-align:center;margin-bottom:8px}
.cal-week,.cal-days{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;text-align:center}
.cal-week span{font-size:11px;color:var(--weak)}
.cal-cell{font-size:12px;padding:3px 0;border-radius:6px}
.cal-cell.st-available{background:var(--green-soft);color:#067a3e;font-weight:600}
.cal-cell.st-busy{background:rgba(255,165,0,.14);color:#a86a00}
.cal-cell.st-full{background:#f1f1f1;color:var(--weak)}
.cal-cell.st-rest{background:transparent;color:var(--weak)}
.cal-cell.past{opacity:.35}
.cal-legend{display:flex;gap:14px;flex-wrap:wrap;margin-top:12px;font-size:12px;color:var(--sub)}
.cal-legend i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px;vertical-align:-1px}
.count-line{font-size:13px;color:var(--sub);margin-top:14px}
.about-txt{margin-top:14px;color:#444;white-space:pre-line}
.other-shops{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;margin-top:16px}
.os-card{display:flex;align-items:center;gap:10px;border:1px solid var(--line);border-radius:12px;padding:12px;background:var(--bg-soft);transition:.15s}
.os-card:hover{border-color:#d8d8d8}
.os-card img{width:40px;height:40px;border-radius:50%;object-fit:cover}
.os-card .on{font-size:14px;font-weight:600}
.os-card .om{font-size:12px;color:var(--sub)}
footer.site{background:#fff;border-top:1px solid var(--line);margin-top:40px;text-align:center;padding:26px 20px 30px}
footer .snap{font-size:12px;color:var(--weak);margin-bottom:12px}
footer .links{font-size:12px;color:var(--sub)}
footer .links a:hover{color:var(--ink)}
footer .sep{margin:0 8px;color:var(--line)}
footer .cp{font-size:12px;color:var(--weak);margin-top:8px}
@media (max-width:760px){
  .hero{flex-direction:column}
  .hero-qr{align-self:center}
  h1{font-size:20px}
  .stats{gap:16px}
}
`;

/* ---------- 组件 ---------- */
function workCard(shop, w) {
  const price = fmtPrice(w.tier);
  const tags = (w.tags || []).slice(0, 3);
  return `<a class="wcard" href="shop.html?shop=${esc(shop.slug)}&work=${w.id}">
    <div class="ph"><img src="${esc(thumb300(w.cover))}" loading="lazy" alt="${esc(shop.name)}作品《${esc(w.title)}》">${w.is_top ? '<span class="topflag">置顶</span>' : ''}</div>
    <div class="info">
      <div class="t">${esc(w.title)}</div>
      ${tags.length ? `<div class="tags">${tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
      ${price ? `<div class="price">${esc(price)}</div>` : ''}
    </div>
  </a>`;
}

function worksSection(shop) {
  const works = shop.works || [];
  const byId = new Map(works.map(w => [w.id, w]));
  const albums = shop.albums || [];
  const inAlbum = new Set();
  let html = '';
  albums.forEach(a => {
    const items = (a.works || []).map(id => byId.get(id)).filter(Boolean);
    items.forEach(w => inAlbum.add(w.id));
    if (!items.length) return;
    html += `<div class="album"><h3 class="album-name">专辑 · ${esc(a.name)} <span style="color:var(--weak);font-weight:400">(${items.length} 组)</span></h3>
      <div class="wgrid">${items.map(w => workCard(shop, w)).join('')}</div></div>`;
  });
  const rest = works.filter(w => !inAlbum.has(w.id));
  const CAP = 30;
  const shown = rest.slice(0, CAP);
  if (shown.length) {
    html += `<div class="album"><h3 class="album-name">${albums.length ? '全部作品' : '作品集'} <span style="color:var(--weak);font-weight:400">(${rest.length} 组)</span></h3>
      <div class="wgrid">${shown.map(w => workCard(shop, w)).join('')}</div></div>`;
    if (rest.length > CAP) html += `<p class="more-note">还有 ${rest.length - CAP} 组作品未展示，可在 <a href="shop.html?shop=${esc(shop.slug)}" style="color:var(--green);font-weight:600">互动预览端</a> 或微信小程序内浏览全部。</p>`;
  }
  return html || '<p class="more-note">作品请进小程序查看。</p>';
}

function tiersSection(shop) {
  const tiers = (shop.all_tiers || []).filter(t => t && t.name);
  if (!tiers.length) return '';
  const cards = tiers.map(t => {
    const price = t.price != null ? fmtPrice(t) : null;
    const items = (t.items || []).slice(0, 4);
    return `<div class="tier-card">
      <div class="tn">${esc(t.name)}</div>
      ${price ? `<div class="tp">${esc(price)}</div>` : `<div class="tp free">详见小程序</div>`}
      ${items.length ? `<div class="ti">${items.map(i => `<span>${esc(i)}</span>`).join('')}</div>` : ''}
      ${t.valid_time_text ? `<div class="wt">可约时间：${esc(t.valid_time_text)}</div>` : ''}
    </div>`;
  }).join('');
  return `<section class="block" id="services">
    <h2 class="sec">服务档位与价格</h2>
    <p class="sec-sub">共 ${tiers.length} 个档位 · 档位内容、附加服务与约定以微信小程序内实时版为准</p>
    <div class="tier-grid">${cards}</div>
  </section>`;
}

const ST_NAME = { available: '可约', busy: '快满', full: '已满', rest: '休息' };
function calendarSection(shop) {
  const months = shop.calendar_months ? Object.values(shop.calendar_months) : [];
  if (!months.length) return '';
  const boxes = months.map(m => {
    const counts = { available: 0, busy: 0, full: 0, rest: 0 };
    (m.days || []).forEach(d => { if (counts[d.status] != null) counts[d.status]++; });
    const firstDow = new Date(m.year, m.month - 1, 1).getDay();
    let cells = '';
    for (let i = 0; i < firstDow; i++) cells += '<span class="cal-cell"></span>';
    (m.days || []).forEach(d => {
      const day = Number(d.date.slice(8, 10));
      cells += `<span class="cal-cell st-${esc(d.status)} ${d.date < TODAY ? 'past' : ''}" title="${d.date} ${ST_NAME[d.status] || ''}">${day}</span>`;
    });
    return `<div class="cal-box">
      <div class="cal-title">${m.year} 年 ${m.month} 月</div>
      <div class="cal-week"><span>日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span></div>
      <div class="cal-days">${cells}</div>
      <div class="count-line">可约 ${counts.available} 天 · 快满 ${counts.busy} 天 · 已满 ${counts.full} 天 · 休息 ${counts.rest} 天</div>
    </div>`;
  }).join('');
  return `<section class="block" id="calendar">
    <h2 class="sec">近 3 个月档期月历</h2>
    <p class="sec-sub">绿=可约 · 橙=快满 · 灰=已满 · 无底=休息，具体时段以小程序实时档期为准</p>
    <div class="cal-row">${boxes}</div>
    <div class="cal-legend">
      <span><i style="background:rgba(7,193,96,.35)"></i>可约</span>
      <span><i style="background:rgba(255,165,0,.3)"></i>快满</span>
      <span><i style="background:#e8e8e8"></i>已满</span>
      <span><i style="background:transparent;border:1px solid var(--line)"></i>休息</span>
      <a href="shop.html?shop=${esc(shop.slug)}&tab=calendar" style="color:var(--green);font-weight:600">进互动预览端选日期 →</a>
    </div>
  </section>`;
}

function otherShops(shop) {
  const others = j.shops.filter(s => s.id !== shop.id);
  if (!others.length) return '';
  return `<section class="block" id="others">
    <h2 class="sec">其他样板小铺</h2>
    <div class="other-shops">${others.map(s => `
      <a class="os-card" href="shop/${s.id}/">
        <img src="${esc(s.avatar)}" alt="${esc(s.name)}头像">
        <span><span class="on">${esc(s.name)}</span><br><span class="om">${esc(s.career)} · ${esc(cityShort(s.city))}</span></span>
      </a>`).join('')}
    </div>
  </section>`;
}

function jsonld(shop, seo, url) {
  const offers = (shop.all_tiers || []).filter(t => t.price != null).slice(0, 12).map(t => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: t.name },
    priceCurrency: 'CNY',
    price: String(Number(t.price))
  }));
  const graph = [{
    '@type': 'ProfessionalService',
    '@id': url + '#shop',
    name: shop.name,
    description: seo.description,
    image: shop.avatar,
    url,
    knowsAbout: seo.knowsAbout,
    areaServed: { '@type': 'City', name: seo.cityShort },
    address: { '@type': 'PostalAddress', addressLocality: seo.cityShort, addressCountry: 'CN' },
    ...(offers.length ? { makesOffer: offers } : {}),
    subjectOf: { '@type': 'WebPage', url, name: seo.title }
  }, {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '独立小铺官网', item: SITE },
      { '@type': 'ListItem', position: 2, name: '样板小铺', item: SITE + 'shop.html' },
      { '@type': 'ListItem', position: 3, name: shop.name, item: url }
    ]
  }];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 1);
}

/* ---------- 主渲染 ---------- */
function renderPage(shop, seo) {
  const url = `${SITE}shop/${shop.id}/`;
  const city = seo.cityShort;
  const now = j.generated_date || TODAY;
  const stats = shop.stats || {};
  const statItems = [];
  if (stats.worksOpen != null) statItems.push([stats.worksOpen, '在架作品（组）']);
  if (stats.albumsCount) statItems.push([stats.albumsCount, '策展专辑']);
  if (stats.tiersCount) statItems.push([stats.tiersCount, '服务档位']);
  if (stats.ordersTotal != null) statItems.push([stats.ordersTotal, '累计预约（单）']);
  if (stats.visitors != null) statItems.push([stats.visitors, '小铺访客']);

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<base href="/intro/">
<title>${esc(seo.title)}</title>
<meta name="description" content="${esc(seo.description)}">
<meta name="keywords" content="${esc(seo.keywords)}">
${HEAD_COMMON}
<meta property="og:title" content="${esc(shop.name)} · ${esc(city)}${esc(shop.career)}作品集与约拍 - 独立小铺样板小铺">
<meta property="og:description" content="${esc(seo.description)}">
<meta property="og:type" content="profile">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${esc(seo.ogImage || thumb300(shop.avatar))}">
<link rel="canonical" href="${url}">
<meta property="bytedance:published_time" content="2026-12-05T00:00:00+08:00" />
<meta property="bytedance:updated_time" content="${esc(now)}T00:00:00+08:00" />
<script type="application/ld+json">
${jsonld(shop, seo, url)}
</script>
<style>${CSS}</style>
</head>
<body>
${NAV('shop')}
<main>
  <nav class="crumbs"><a href="./">独立小铺官网</a> › <a href="shop.html">样板小铺</a> › ${esc(shop.name)}</nav>

  <section class="hero">
    <div class="hero-main">
      <div class="id-row">
        <img class="avatar" src="${esc(shop.avatar)}" alt="${esc(shop.name)}的店铺头像">
        <div>
          <h1>${esc(shop.name)} · ${esc(city)}${esc(shop.career)}</h1>
          <div class="meta">${esc(city)} · ${esc(shop.career)} · 独立小铺样板小铺 <span class="badge-featured">★ 平台精选</span>${shop.is_vip ? ' <span class="badge-vip">会员</span>' : ''}</div>
        </div>
      </div>
      ${shop.tag ? `<span class="sc-tag">${esc(shop.tag)}</span>` : ''}
      <p class="blurb">${esc(seo.blurb)}</p>
      <div class="stats">${statItems.map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join('')}</div>
      <div class="cta-row">
        <a class="btn ghost" href="shop.html?shop=${esc(shop.slug)}">进入互动预览端 →</a>
        ${shop.hide_calendar ? '' : `<a class="btn" href="shop.html?shop=${esc(shop.slug)}&tab=calendar">浏览档期月历</a>`}
      </div>
    </div>
    <div class="hero-qr">
      <img src="${esc(shop.qr_url)}" alt="${esc(shop.name)}微信小程序码">
      <span>微信扫码进「${esc(shop.name)}」小铺</span>
    </div>
  </section>

  <section class="block" id="works">
    <h2 class="sec">作品集${(shop.albums || []).length ? '与专辑' : ''}</h2>
    <p class="sec-sub">点击任意作品可进入互动预览端查看大图与多图细节</p>
    ${worksSection(shop)}
  </section>
  ${tiersSection(shop)}
  ${calendarSection(shop)}
  <section class="block" id="about">
    <h2 class="sec">关于${esc(shop.name)}</h2>
    ${shop.desc ? `<div class="about-txt">${nl2br(shop.desc)}</div>` : `<p class="more-note" style="margin-top:10px">${esc(seo.blurb)}</p>`}
    ${shop.notice ? `<div class="about-txt" style="margin-top:10px;color:var(--sub)">小铺公告：${nl2br(shop.notice)}</div>` : ''}
  </section>
  ${otherShops(shop)}
</main>
${FOOTER(now)}
</body>
</html>`;
}

/* ---------- sitemap 店铺区自动维护（只动标记区间） ---------- */
const S_MARK_OPEN = '<!-- SHOPS:AUTO(由 tools/gen_shop_pages.js 维护,勿手改本区间) -->';
const S_MARK_CLOSE = '<!-- /SHOPS:AUTO -->';

function updateSitemap(shops) {
  if (!SITEMAP) return;
  if (!fs.existsSync(SITEMAP)) { console.log('WARN sitemap not found, skip:', SITEMAP); return; }
  let xml = fs.readFileSync(SITEMAP, 'utf8');
  const date = j.generated_date || TODAY;
  const block = shops.map(s => `  <url>
    <loc>${SITE}shop/${s.id}/</loc>
    <lastmod>${date}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`).join('\n');
  const replacement = `${S_MARK_OPEN}\n${block}\n  ${S_MARK_CLOSE}`;
  const re = new RegExp(`(\\s*)${S_MARK_OPEN.replace(/[()]/g, '\\$&')}[\\s\\S]*?${S_MARK_CLOSE.replace(/[()]/g, '\\$&')}`);
  if (re.test(xml)) xml = xml.replace(re, '\n  ' + replacement);
  else console.log('WARN sitemap markers missing, skip');
  fs.writeFileSync(SITEMAP, xml, 'utf8');
  console.log('OK sitemap shops block =', shops.length, 'urls @', date);
}

/* ---------- 主流程 ---------- */
fs.mkdirSync(path.join(OUT, 'shop'), { recursive: true });
j.shops.forEach(shop => {
  const seo = Object.assign(autoCopy(shop), SEO_COPY[shop.id] || {});
  const dir = path.join(OUT, 'shop', String(shop.id));
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, 'index.html');
  fs.writeFileSync(file, renderPage(shop, seo), 'utf8');
  console.log('OK', file, fs.statSync(file).size, 'bytes', SEO_COPY[shop.id] ? '(人工文案)' : '(自动文案)');
});
updateSitemap(j.shops);
console.log('done, shops =', j.shops.length, ', snapshot =', j.generated_date);
