import { useState, useEffect } from "react";

/* ═══════════════════════════════════════════════════════════════════════════
   GLOBAL STYLES
═══════════════════════════════════════════════════════════════════════════ */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400&family=Cairo:wght@300;400;600;700;900&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --navy: #080F1C; --navy-mid: #0E1E35; --navy-light: #142240;
    --gold: #C9A84C; --gold-lt: #E8C96A; --gold-dim: rgba(201,168,76,0.14);
    --cream: #F2EDD7; --cream-d: rgba(242,237,215,0.65);
    --green: #52B788; --red: #E05252;
    --border: rgba(201,168,76,0.16); --card: rgba(255,255,255,0.038);
  }
  body { background: var(--navy); color: var(--cream); font-family:'Cairo','Amiri',sans-serif; min-height:100vh; line-height:1.6; }
  .display { font-family:'Cormorant Garamond','Amiri',serif; }
  .gold { color: var(--gold); }
  .gold-grad { background:linear-gradient(135deg,#C9A84C 0%,#F0D080 50%,#A0782A 100%); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
  .cream-d { color: var(--cream-d); }
  .container { max-width:1200px; margin:0 auto; padding:0 24px; }
  .section { padding:72px 0; }
  .card { background:var(--card); border:1px solid var(--border); border-radius:16px; backdrop-filter:blur(12px); transition:all .3s ease; }
  .card-hover:hover { border-color:rgba(201,168,76,.35); background:rgba(255,255,255,.065); transform:translateY(-3px); box-shadow:0 16px 40px rgba(201,168,76,.1); }
  .btn { display:inline-flex; align-items:center; justify-content:center; gap:8px; padding:11px 26px; border-radius:10px; font-family:'Cairo',sans-serif; font-weight:700; font-size:14px; cursor:pointer; border:none; transition:all .22s ease; white-space:nowrap; }
  .btn-gold { background:linear-gradient(135deg,#C9A84C,#9A7228); color:#060E1A; }
  .btn-gold:hover { background:linear-gradient(135deg,#E8C96A,#C9A84C); transform:translateY(-2px); box-shadow:0 8px 24px rgba(201,168,76,.3); }
  .btn-outline { background:transparent; border:1.5px solid var(--gold); color:var(--gold); }
  .btn-outline:hover { background:var(--gold-dim); }
  .btn-sm { padding:7px 16px; font-size:13px; border-radius:8px; }
  .btn-lg { padding:15px 36px; font-size:16px; border-radius:12px; }
  .input { background:rgba(255,255,255,.06); border:1px solid var(--border); color:var(--cream); border-radius:10px; padding:11px 15px; width:100%; font-family:'Cairo',sans-serif; font-size:14px; outline:none; transition:border-color .2s; }
  .input:focus { border-color:var(--gold); background:rgba(255,255,255,.09); }
  .label { display:block; color:var(--cream-d); font-size:12px; margin-bottom:5px; font-weight:600; letter-spacing:.5px; }
  select.input option { background:var(--navy); }
  .badge { display:inline-flex; align-items:center; gap:4px; padding:3px 10px; border-radius:6px; font-size:11.5px; font-weight:700; }
  .b-gold { background:rgba(201,168,76,.14); color:var(--gold); border:1px solid rgba(201,168,76,.28); }
  .b-green { background:rgba(82,183,136,.14); color:var(--green); border:1px solid rgba(82,183,136,.28); }
  .b-red { background:rgba(224,82,82,.14); color:var(--red); border:1px solid rgba(224,82,82,.28); }
  .b-dim { background:rgba(255,255,255,.05); color:var(--cream-d); border:1px solid var(--border); }
  @keyframes fadeUp { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:translateY(0)} }
  @keyframes pulseG { 0%,100%{color:var(--gold)} 50%{color:var(--gold-lt)} }
  @keyframes spin { to{transform:rotate(360deg)} }
  .fu1 { animation:fadeUp .55s ease both; }
  .fu2 { animation:fadeUp .55s .14s ease both; }
  .fu3 { animation:fadeUp .55s .28s ease both; }
  .fu4 { animation:fadeUp .55s .42s ease both; }
  .tick { animation:pulseG 2.2s ease-in-out infinite; font-variant-numeric:tabular-nums; }
  /* Nav */
  .nav { position:sticky; top:0; z-index:100; background:rgba(8,15,28,.9); backdrop-filter:blur(18px); border-bottom:1px solid var(--border); }
  .nav-inner { display:flex; align-items:center; justify-content:space-between; height:66px; }
  .nav-link { background:none; border:none; color:var(--cream-d); font-family:'Cairo',sans-serif; font-size:13.5px; padding:7px 13px; border-radius:8px; cursor:pointer; transition:all .2s; }
  .nav-link:hover { color:var(--cream); background:rgba(255,255,255,.05); }
  .nav-link.act { color:var(--gold); }
  .lang-btn { background:var(--gold-dim); border:1px solid rgba(201,168,76,.3); color:var(--gold); font-family:'Cairo',sans-serif; font-size:13px; font-weight:700; padding:6px 14px; border-radius:8px; cursor:pointer; transition:all .2s; }
  .lang-btn:hover { background:rgba(201,168,76,.24); }
  /* Hero */
  .hero { min-height:88vh; display:flex; align-items:center; position:relative; overflow:hidden; }
  .hero-bg { position:absolute; inset:0;
    background:radial-gradient(ellipse 90% 70% at 50% -10%,rgba(20,34,64,.9),transparent 65%),
               radial-gradient(ellipse 45% 45% at 85% 55%,rgba(201,168,76,.07),transparent 60%),
               radial-gradient(ellipse 50% 50% at 15% 65%,rgba(14,30,53,.7),transparent 55%); }
  .hero-grid { position:absolute; inset:0; opacity:.025;
    background-image:linear-gradient(var(--gold) 1px,transparent 1px),linear-gradient(90deg,var(--gold) 1px,transparent 1px);
    background-size:60px 60px; }
  /* Auction card */
  .a-card { cursor:pointer; overflow:hidden; }
  .a-card .img-box { height:175px; background:var(--navy-mid); display:flex; align-items:center; justify-content:center; font-size:62px; border-bottom:1px solid var(--border); position:relative; overflow:hidden; }
  .a-card .img-box::after { content:''; position:absolute; inset:0; background:radial-gradient(circle at 50% 120%,rgba(201,168,76,.1),transparent 60%); }
  .a-card .body { padding:18px; }
  .price-big { font-size:21px; font-weight:800; color:var(--gold); }
  .bid-bar { display:flex; justify-content:space-between; align-items:center; margin-top:12px; padding-top:12px; border-top:1px solid var(--border); }
  /* Filters */
  .chip { background:transparent; border:1px solid var(--border); color:var(--cream-d); font-family:'Cairo',sans-serif; font-size:13px; padding:6px 16px; border-radius:20px; cursor:pointer; transition:all .2s; }
  .chip.act, .chip:hover { border-color:var(--gold); color:var(--gold); background:var(--gold-dim); }
  /* Bid row */
  .bid-row { display:flex; justify-content:space-between; align-items:center; padding:11px 0; border-bottom:1px solid rgba(255,255,255,.05); }
  .bid-row:last-child { border-bottom:none; }
  /* Fee table */
  .ftable { width:100%; border-collapse:collapse; }
  .ftable th { background:rgba(201,168,76,.1); color:var(--gold); padding:13px 18px; text-align:inherit; font-size:13px; border-bottom:1px solid var(--border); font-weight:700; }
  .ftable td { padding:13px 18px; border-bottom:1px solid rgba(255,255,255,.05); font-size:13.5px; }
  .ftable tr:last-child td { border-bottom:none; }
  .ftable tr:hover td { background:rgba(255,255,255,.025); }
  /* Dashboard tabs */
  .tab-row { display:flex; border-bottom:1px solid var(--border); gap:2px; }
  .tab { background:none; border:none; border-bottom:2px solid transparent; margin-bottom:-1px; color:var(--cream-d); font-family:'Cairo',sans-serif; font-size:13.5px; padding:11px 18px; cursor:pointer; transition:all .2s; }
  .tab.act { color:var(--gold); border-bottom-color:var(--gold); }
  .tab:hover { color:var(--cream); }
  /* Notice */
  .notice { background:rgba(201,168,76,.07); border:1px solid rgba(201,168,76,.2); border-radius:10px; padding:13px 17px; font-size:13px; color:var(--cream-d); }
  /* Gallery */
  .gal-main { height:280px; background:var(--navy-mid); border-radius:14px; display:flex; align-items:center; justify-content:center; font-size:90px; border:1px solid var(--border); }
  .gal-thumb { width:72px; height:72px; background:var(--navy-mid); border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:28px; border:1px solid var(--border); cursor:pointer; transition:border-color .2s; flex-shrink:0; }
  .gal-thumb.act { border-color:var(--gold); }
  /* Section heading */
  .sh { display:flex; align-items:center; gap:16px; margin-bottom:36px; }
  .sh::after { content:''; flex:1; height:1px; background:linear-gradient(90deg,var(--border),transparent); }
  /* Scrollbar */
  ::-webkit-scrollbar { width:5px; } ::-webkit-scrollbar-track { background:var(--navy); } ::-webkit-scrollbar-thumb { background:rgba(201,168,76,.18); border-radius:3px; }
  /* Grid */
  .g2 { display:grid; grid-template-columns:repeat(2,1fr); gap:22px; }
  .g3 { display:grid; grid-template-columns:repeat(3,1fr); gap:22px; }
  .g4 { display:grid; grid-template-columns:repeat(4,1fr); gap:18px; }
  @media(max-width:960px){ .g3,.g4{grid-template-columns:repeat(2,1fr);} }
  @media(max-width:600px){ .g2,.g3,.g4{grid-template-columns:1fr;} .nav-links-d{display:none!important;} }
  /* Detail layout */
  .detail-grid { display:grid; grid-template-columns:1fr 380px; gap:32px; align-items:start; }
  @media(max-width:900px){ .detail-grid{grid-template-columns:1fr;} }
  /* Post layout */
  .post-grid { display:grid; grid-template-columns:1fr 300px; gap:32px; align-items:start; }
  @media(max-width:900px){ .post-grid{grid-template-columns:1fr;} }
  .stars-gold { color:var(--gold); letter-spacing:1.5px; }
  .divider { height:1px; background:linear-gradient(90deg,transparent,var(--border),transparent); margin:0; }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   TRANSLATIONS
═══════════════════════════════════════════════════════════════════════════ */
const S = {
  ar: {
    siteName:"مزاد", tagline:"وسيط المزادات الموثوق", sub:"منصة الجزائر الأولى للمزادات الإلكترونية الآمنة",
    browse:"تصفح المزادات", post:"انشر مزادك", howWorks:"كيف يعمل مزاد؟",
    s1t:"انشر منتجك", s1d:"أضف صورًا وتفاصيل منتجك وحدد سعر البداية",
    s2t:"استقبل المزايدات", s2d:"يتنافس المزايدون بشكل آمن وهوياتهم مخفية تمامًا",
    s3t:"استلم بأمان", s3d:"الدفع محمي والتسليم مضمون عبر منصة مزاد",
    featured:"المزادات المميزة", viewAll:"عرض الكل",
    timeLeft:"الوقت المتبقي", bidders:"مزايد", curBid:"أعلى سعر", entryFee:"رسوم الدخول", free:"مجانًا",
    placeBid:"شارك في المزاد", bidHist:"سجل المزايدات", sellerInfo:"معلومات البائع",
    rating:"التقييم", sales:"صفقة مكتملة",
    feeTitle:"هيكل الرسوم", feeDesc:"شفافية كاملة — لا رسوم خفية",
    dash:"لوحة التحكم", aBids:"مزايداتي النشطة", won:"مزادات مكسوبة", mine:"مزاداتي المنشورة",
    pts:"رصيد النقاط", trust:"مستوى الثقة",
    ptsNote:"النقاط تُستخدم فقط لدفع رسوم المنصة وليس لشراء المنتجات",
    entryNote:"رسوم الدخول غير قابلة للاسترداد بأي حال",
    commNote:"عمولة المنصة 5% من السعر النهائي تُدفع عند الفوز",
    postTitle:"نشر مزاد جديد", pName:"اسم المنتج", desc:"الوصف",
    startP:"سعر البداية (دج)", dur:"مدة المزاد", days:"يوم",
    photos:"رفع الصور", estFees:"الرسوم المقدرة", listFee:"رسوم النشر",
    entFeeC:"رسوم دخول المزايدين", commC:"عمولة المنصة (عند البيع)", submit:"نشر المزاد",
    fees:"الرسوم", idV:"هوية موثقة", secP:"دفع آمن", delP:"توصيل محمي",
    all:"الكل", phones:"هواتف", elec:"إلكترونيات", appl:"أجهزة منزلية", comp:"حواسيب",
    sortBy:"ترتيب حسب", sEnd:"ينتهي قريبًا", sNew:"الأحدث", sLow:"أقل سعر",
    active:"المزادات النشطة", back:"رجوع", ago:"منذ", DZD:"دج", lang:"FR",
    t1:"أقل من 1,500 دج", t2:"1,500 — 5,000 دج", t3:"5,000 — 30,000 دج", t4:"أكثر من 30,000 دج",
    cRange:"نطاق السعر", cList:"رسوم النشر", cEntry:"رسوم الدخول", cComm:"العمولة",
    noComm:"لا عمولة", noFee:"مجانًا",
    available:"مزاد متاح", activeBadge:"نشط", wonBadge:"فزت",
  },
  fr: {
    siteName:"MAZAD", tagline:"L'intermédiaire de confiance", sub:"La première plateforme d'enchères sécurisée en Algérie",
    browse:"Voir les enchères", post:"Publier une enchère", howWorks:"Comment fonctionne Mazad ?",
    s1t:"Publiez votre article", s1d:"Ajoutez photos, détails et définissez un prix de départ",
    s2t:"Recevez des offres", s2d:"Les enchérisseurs s'affrontent en sécurité, identités masquées",
    s3t:"Livraison sécurisée", s3d:"Paiement protégé et livraison garantie via la plateforme",
    featured:"Enchères vedettes", viewAll:"Voir tout",
    timeLeft:"Temps restant", bidders:"enchérisseurs", curBid:"Meilleure offre", entryFee:"Frais d'entrée", free:"Gratuit",
    placeBid:"Participer à l'enchère", bidHist:"Historique des offres", sellerInfo:"Info vendeur",
    rating:"Note", sales:"ventes réalisées",
    feeTitle:"Structure des frais", feeDesc:"Transparence totale — aucun frais caché",
    dash:"Mon espace", aBids:"Mes enchères actives", won:"Enchères gagnées", mine:"Mes annonces",
    pts:"Solde de points", trust:"Score de confiance",
    ptsNote:"Les points sont utilisés uniquement pour les frais de plateforme, pas pour les achats",
    entryNote:"Les frais d'entrée sont non remboursables dans tous les cas",
    commNote:"5% de commission sur le prix final, payable à la victoire",
    postTitle:"Publier une enchère", pName:"Titre du produit", desc:"Description",
    startP:"Prix de départ (DZD)", dur:"Durée", days:"jours",
    photos:"Télécharger des photos", estFees:"Frais estimés", listFee:"Frais de publication",
    entFeeC:"Frais d'entrée (enchérisseurs)", commC:"Commission plateforme (si vendu)", submit:"Publier l'enchère",
    fees:"Frais", idV:"Identité vérifiée", secP:"Paiement sécurisé", delP:"Livraison protégée",
    all:"Tout", phones:"Téléphones", elec:"Électronique", appl:"Électroménager", comp:"Ordinateurs",
    sortBy:"Trier par", sEnd:"Fin imminente", sNew:"Plus récent", sLow:"Prix bas",
    active:"Enchères actives", back:"Retour", ago:"il y a", DZD:"DZD", lang:"عر",
    t1:"Moins de 1 500 DZD", t2:"1 500 — 5 000 DZD", t3:"5 000 — 30 000 DZD", t4:"Plus de 30 000 DZD",
    cRange:"Tranche de prix", cList:"Frais de publication", cEntry:"Frais d'entrée", cComm:"Commission",
    noComm:"Aucune", noFee:"Gratuit",
    available:"enchère disponible", activeBadge:"Actif", wonBadge:"Gagné",
  }
};

/* ═══════════════════════════════════════════════════════════════════════════
   MOCK DATA
═══════════════════════════════════════════════════════════════════════════ */
const NOW = Date.now();
const AUCTIONS = [
  { id:1, ar:"سامسونج جالكسي S23 الترا", fr:"Samsung Galaxy S23 Ultra", cat:"phones", icon:"📱",
    bid:85000, start:60000, ends:NOW+3600000*5+60000*23, n:14, fee:100, sRating:4.8, sSales:23,
    bids:[{u:"Bidder_4821",v:85000,a:"4 min"},{u:"Bidder_7734",v:82000,a:"12 min"},{u:"Bidder_1192",v:78000,a:"25 min"},{u:"Bidder_5543",v:75000,a:"41 min"},{u:"Bidder_8821",v:70000,a:"1h"}] },
  { id:2, ar:"آيفون 14 برو ماكس 256 جيجا", fr:"iPhone 14 Pro Max 256 Go", cat:"phones", icon:"📱",
    bid:112000, start:90000, ends:NOW+3600000*1+60000*45, n:28, fee:100, sRating:4.9, sSales:41,
    bids:[{u:"Bidder_3310",v:112000,a:"2 min"},{u:"Bidder_9921",v:108000,a:"8 min"},{u:"Bidder_4477",v:104000,a:"15 min"},{u:"Bidder_2211",v:100000,a:"28 min"}] },
  { id:3, ar:"ثلاجة كوندور 500 لتر نوفروست", fr:"Réfrigérateur Condor 500L No-Frost", cat:"appl", icon:"🧊",
    bid:55000, start:40000, ends:NOW+3600000*22, n:7, fee:100, sRating:4.5, sSales:8,
    bids:[{u:"Bidder_2234",v:55000,a:"30 min"},{u:"Bidder_6612",v:50000,a:"2h"},{u:"Bidder_9913",v:46000,a:"4h"}] },
  { id:4, ar:"لابتوب ديل XPS 15 — i9 / 32GB", fr:"Dell XPS 15 — Core i9 / 32 Go RAM", cat:"comp", icon:"💻",
    bid:145000, start:120000, ends:NOW+3600000*48, n:11, fee:100, sRating:4.7, sSales:15,
    bids:[{u:"Bidder_8834",v:145000,a:"1h"},{u:"Bidder_3321",v:138000,a:"3h"},{u:"Bidder_7712",v:130000,a:"5h"}] },
  { id:5, ar:"تلفزيون سوني برافيا 65 بوصة OLED 4K", fr:"Sony Bravia 65\" OLED 4K Google TV", cat:"elec", icon:"📺",
    bid:78000, start:65000, ends:NOW+3600000*12, n:19, fee:100, sRating:4.6, sSales:12,
    bids:[{u:"Bidder_5544",v:78000,a:"20 min"},{u:"Bidder_1123",v:75000,a:"45 min"},{u:"Bidder_8832",v:72000,a:"1h 10min"}] },
  { id:6, ar:"غسالة بوش 7 كيلو موديل 2023", fr:"Lave-linge Bosch 7kg A+++ 2023", cat:"appl", icon:"🫧",
    bid:42000, start:35000, ends:NOW+3600000*36, n:5, fee:50, sRating:4.3, sSales:6,
    bids:[{u:"Bidder_9944",v:42000,a:"2h"},{u:"Bidder_3312",v:38000,a:"4h"}] },
  { id:7, ar:"كاميرا كانون EOS R5 — هيكل فقط", fr:"Canon EOS R5 — Boîtier Nu", cat:"elec", icon:"📷",
    bid:195000, start:180000, ends:NOW+3600000*8, n:9, fee:100, sRating:4.9, sSales:31,
    bids:[{u:"Bidder_7765",v:195000,a:"15 min"},{u:"Bidder_4423",v:190000,a:"40 min"},{u:"Bidder_2287",v:185000,a:"1h 5min"}] },
  { id:8, ar:"مكيف ميديا سبليت 24000 وحدة", fr:"Climatiseur Midea Split 24000 BTU Inverter", cat:"appl", icon:"❄️",
    bid:68000, start:55000, ends:NOW+3600000*72, n:3, fee:100, sRating:4.2, sSales:4,
    bids:[{u:"Bidder_1193",v:68000,a:"6h"},{u:"Bidder_4432",v:62000,a:"10h"}] },
];

/* ═══════════════════════════════════════════════════════════════════════════
   UTILITIES
═══════════════════════════════════════════════════════════════════════════ */
function useCountdown(end) {
  const calc = () => {
    const d = Math.max(0, end - Date.now());
    return { h:Math.floor(d/3600000), m:Math.floor((d%3600000)/60000), s:Math.floor((d%60000)/1000) };
  };
  const [t, setT] = useState(calc);
  useEffect(() => { const i = setInterval(() => setT(calc()), 1000); return () => clearInterval(i); }, [end]);
  return t;
}
const pad = n => String(n).padStart(2,'0');
const fP = n => n.toLocaleString('fr-DZ');
function calcFees(p) {
  if (!p || p < 1500) return { list:0, entry:0, commRate:0, tier:1 };
  if (p <= 5000)  return { list:50,  entry:50,  commRate:0,    tier:2 };
  if (p <= 30000) return { list:100, entry:100, commRate:0.05, tier:3 };
  return { list:Math.min(Math.round(p*.005),3000), entry:Math.min(Math.round(p*.005),3000), commRate:0.05, tier:4 };
}
function Stars({ v }) {
  const full = Math.floor(v); const half = v%1 >= .5;
  return <span className="stars-gold">{'★'.repeat(full)}{half?'½':''}</span>;
}
function Tick({ end }) {
  const { h, m, s } = useCountdown(end);
  return <span className="tick" style={{fontFamily:'monospace',fontWeight:800}}>
    {h>0&&`${pad(h)}:`}{pad(m)}:{pad(s)}
  </span>;
}

/* ═══════════════════════════════════════════════════════════════════════════
   SHARED COMPONENTS
═══════════════════════════════════════════════════════════════════════════ */
function Navbar({ lang, setLang, page, setPage, s }) {
  return (
    <nav className="nav">
      <div className="container">
        <div className="nav-inner">
          <div style={{display:'flex',alignItems:'center',gap:28}}>
            <button onClick={()=>setPage('home')} style={{all:'unset',cursor:'pointer'}}>
              <span className="display gold-grad" style={{fontSize:30,fontWeight:700,letterSpacing:-1}}>{s.siteName}</span>
            </button>
            <div className="nav-links-d" style={{display:'flex',gap:2}}>
              <button className={`nav-link${page==='auctions'?' act':''}`} onClick={()=>setPage('auctions')}>{s.active}</button>
              <button className={`nav-link${page==='fees'?' act':''}`} onClick={()=>setPage('fees')}>{s.fees}</button>
              <button className={`nav-link${page==='dash'?' act':''}`} onClick={()=>setPage('dash')}>{s.dash}</button>
            </div>
          </div>
          <div style={{display:'flex',gap:10,alignItems:'center'}}>
            <button className="btn btn-outline btn-sm" onClick={()=>setPage('post')}>{s.post}</button>
            <button className="lang-btn" onClick={()=>setLang(lang==='ar'?'fr':'ar')}>{s.lang}</button>
          </div>
        </div>
      </div>
    </nav>
  );
}

function ACard({ a, s, lang, onClick }) {
  return (
    <div className="card a-card card-hover" onClick={onClick}>
      <div className="img-box">{a.icon}</div>
      <div className="body">
        <div style={{marginBottom:10}}>
          <div style={{fontWeight:700,fontSize:14.5,lineHeight:1.4}}>{lang==='ar'?a.ar:a.fr}</div>
          <div style={{fontSize:12,color:'var(--cream-d)',marginTop:2}}>{lang==='ar'?a.fr:a.ar}</div>
        </div>
        <div style={{marginBottom:12}}>
          {a.fee>0
            ? <span className="badge b-gold">⬡ {s.entryFee}: {fP(a.fee)} {s.DZD}</span>
            : <span className="badge b-green">✓ {s.free}</span>}
        </div>
        <div className="price-big">{fP(a.bid)} <span style={{fontSize:13,fontWeight:400,color:'var(--cream-d)'}}>{s.DZD}</span></div>
        <div className="bid-bar">
          <span style={{fontSize:12,color:'var(--cream-d)'}}>👥 {a.n} {s.bidders}</span>
          <span style={{fontSize:12}}><Tick end={a.ends} /></span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PAGE: LANDING
═══════════════════════════════════════════════════════════════════════════ */
function Landing({ setPage, setAuction, s, lang }) {
  return (
    <div>
      {/* Hero */}
      <div className="hero">
        <div className="hero-bg"/><div className="hero-grid"/>
        <div className="container" style={{position:'relative',zIndex:1,width:'100%',textAlign:'center'}}>
          <div className="fu1" style={{fontSize:11.5,letterSpacing:7,color:'var(--gold)',textTransform:'uppercase',marginBottom:22}}>
            {lang==='ar'?'الجزائر — منذ 2024':'Algérie — Depuis 2024'}
          </div>
          <h1 className="display gold-grad fu2" style={{fontSize:'clamp(64px,11vw,120px)',lineHeight:.95,fontWeight:700,marginBottom:18}}>
            {s.siteName}
          </h1>
          <p className="fu3" style={{fontSize:'clamp(18px,2.8vw,26px)',fontWeight:300,marginBottom:10}}>
            {s.tagline}
          </p>
          <p style={{fontSize:14,color:'var(--cream-d)',maxWidth:480,margin:'0 auto 44px'}}>
            {s.sub}
          </p>
          <div className="fu3" style={{display:'flex',gap:14,justifyContent:'center',flexWrap:'wrap',marginBottom:64}}>
            <button className="btn btn-gold btn-lg" onClick={()=>setPage('auctions')}>⚡ {s.browse}</button>
            <button className="btn btn-outline btn-lg" onClick={()=>setPage('post')}>+ {s.post}</button>
          </div>
          {/* Trust bar */}
          <div className="fu4" style={{display:'flex',justifyContent:'center',gap:14,flexWrap:'wrap'}}>
            {[['🪪',s.idV],['🔒',s.secP],['📦',s.delP]].map(([ico,lbl],i)=>(
              <div key={i} style={{display:'flex',alignItems:'center',gap:10,background:'rgba(255,255,255,.04)',border:'1px solid var(--border)',borderRadius:12,padding:'12px 20px'}}>
                <span style={{fontSize:20}}>{ico}</span>
                <span style={{fontSize:13,fontWeight:600}}>{lbl}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="section" style={{background:'rgba(255,255,255,.02)',borderTop:'1px solid var(--border)',borderBottom:'1px solid var(--border)'}}>
        <div className="container">
          <div className="sh"><h2 className="display" style={{fontSize:34,fontWeight:600}}>{s.howWorks}</h2></div>
          <div className="g3">
            {[['📋','01',s.s1t,s.s1d],['⚡','02',s.s2t,s.s2d],['🛡️','03',s.s3t,s.s3d]].map(([ic,n,t,d],i)=>(
              <div key={i} className="card" style={{padding:30}}>
                <div style={{fontSize:44,marginBottom:14}}>{ic}</div>
                <div style={{fontSize:11,letterSpacing:5,color:'var(--gold)',marginBottom:8}}>{n}</div>
                <h3 style={{fontSize:19,fontWeight:700,marginBottom:10}}>{t}</h3>
                <p style={{color:'var(--cream-d)',lineHeight:1.75,fontSize:13.5}}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured */}
      <div className="section">
        <div className="container">
          <div className="sh" style={{justifyContent:'space-between'}}>
            <h2 className="display" style={{fontSize:34,fontWeight:600}}>{s.featured}</h2>
            <button className="btn btn-outline btn-sm" onClick={()=>setPage('auctions')}>{s.viewAll} →</button>
          </div>
          <div className="g3">
            {AUCTIONS.slice(0,6).map(a=>(
              <ACard key={a.id} a={a} s={s} lang={lang} onClick={()=>{setAuction(a);setPage('auction');}} />
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{borderTop:'1px solid var(--border)',padding:'40px 0',textAlign:'center'}}>
        <div className="container">
          <div className="display gold-grad" style={{fontSize:28,fontWeight:700,marginBottom:10}}>{s.siteName}</div>
          <p style={{color:'var(--cream-d)',fontSize:13}}>{lang==='ar'?'© 2024 مزاد — جميع الحقوق محفوظة':'© 2024 Mazad — Tous droits réservés'}</p>
        </div>
      </footer>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PAGE: AUCTIONS LIST
═══════════════════════════════════════════════════════════════════════════ */
function AuctionsList({ setPage, setAuction, s, lang }) {
  const [cat, setCat] = useState('all');
  const [sort, setSort] = useState('end');
  const cats = [{k:'all',l:s.all},{k:'phones',l:s.phones},{k:'elec',l:s.elec},{k:'appl',l:s.appl},{k:'comp',l:s.comp}];
  let data = cat==='all' ? [...AUCTIONS] : AUCTIONS.filter(a=>a.cat===cat);
  if(sort==='end') data.sort((a,b)=>a.ends-b.ends);
  if(sort==='new') data.sort((a,b)=>b.id-a.id);
  if(sort==='low') data.sort((a,b)=>a.bid-b.bid);
  return (
    <div style={{minHeight:'100vh',padding:'48px 0'}}>
      <div className="container">
        <h1 className="display" style={{fontSize:38,fontWeight:600,marginBottom:6}}>{s.active}</h1>
        <p style={{color:'var(--cream-d)',marginBottom:36,fontSize:13.5}}>{data.length} {s.available}</p>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:14,marginBottom:32}}>
          <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
            {cats.map(c=>(
              <button key={c.k} className={`chip${cat===c.k?' act':''}`} onClick={()=>setCat(c.k)}>{c.l}</button>
            ))}
          </div>
          <select className="input" style={{width:'auto',minWidth:180}} value={sort} onChange={e=>setSort(e.target.value)}>
            <option value="end">{s.sEnd}</option>
            <option value="new">{s.sNew}</option>
            <option value="low">{s.sLow}</option>
          </select>
        </div>
        <div className="g4">
          {data.map(a=>(
            <ACard key={a.id} a={a} s={s} lang={lang} onClick={()=>{setAuction(a);setPage('auction');}} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PAGE: AUCTION DETAIL
═══════════════════════════════════════════════════════════════════════════ */
function AuctionDetail({ a, s, lang, setPage }) {
  const [thumb, setThumb] = useState(0);
  const { h, m, s: secs } = useCountdown(a.ends);
  return (
    <div style={{minHeight:'100vh',padding:'40px 0'}}>
      <div className="container">
        <button className="btn btn-outline btn-sm" onClick={()=>setPage('auctions')} style={{marginBottom:32}}>← {s.back}</button>
        <div className="detail-grid">
          {/* LEFT */}
          <div>
            {/* Gallery */}
            <div className="gal-main" style={{marginBottom:12}}>{a.icon}</div>
            <div style={{display:'flex',gap:10,marginBottom:32}}>
              {[0,1,2,3].map(i=>(
                <div key={i} className={`gal-thumb${thumb===i?' act':''}`} onClick={()=>setThumb(i)}>{a.icon}</div>
              ))}
            </div>
            <h1 style={{fontSize:26,fontWeight:700,marginBottom:4}}>{lang==='ar'?a.ar:a.fr}</h1>
            <p style={{color:'var(--cream-d)',fontSize:13.5,marginBottom:28}}>{lang==='ar'?a.fr:a.ar}</p>
            {/* Bid history */}
            <div className="card" style={{padding:24}}>
              <h3 style={{fontSize:16,fontWeight:700,marginBottom:18}}>{s.bidHist}</h3>
              {a.bids.map((b,i)=>(
                <div key={i} className="bid-row">
                  <div style={{display:'flex',alignItems:'center',gap:12}}>
                    <div style={{width:38,height:38,borderRadius:'50%',background:'var(--navy-mid)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:16,border:`1px solid ${i===0?'var(--gold)':'var(--border)'}`}}>
                      {i===0?'👑':'👤'}
                    </div>
                    <div>
                      <div style={{fontSize:14,fontWeight:i===0?700:400,color:i===0?'var(--gold)':'var(--cream)'}}>{b.u}</div>
                      <div style={{fontSize:11.5,color:'var(--cream-d)'}}>{s.ago} {b.a}</div>
                    </div>
                  </div>
                  <div style={{fontWeight:700,color:i===0?'var(--gold)':'var(--cream)',fontSize:15}}>{fP(b.v)} {s.DZD}</div>
                </div>
              ))}
            </div>
          </div>
          {/* RIGHT — sticky panel */}
          <div>
            {/* Timer */}
            <div className="card" style={{padding:24,textAlign:'center',marginBottom:18}}>
              <div style={{fontSize:11,letterSpacing:5,color:'var(--cream-d)',textTransform:'uppercase',marginBottom:10}}>{s.timeLeft}</div>
              <div className="tick display" style={{fontSize:48,fontFamily:'monospace',fontWeight:900,letterSpacing:2}}>
                {pad(h)}:{pad(m)}:{pad(secs)}
              </div>
              <div style={{fontSize:12.5,color:'var(--cream-d)',marginTop:12}}>👥 {a.n} {s.bidders}</div>
            </div>
            {/* Bid panel */}
            <div className="card" style={{padding:24,marginBottom:18}}>
              <div style={{fontSize:11.5,color:'var(--cream-d)',marginBottom:4}}>{s.curBid}</div>
              <div className="price-big" style={{fontSize:30,marginBottom:18}}>{fP(a.bid)} {s.DZD}</div>
              <div className="notice" style={{marginBottom:16,fontSize:12.5}}>⚠️ {s.entryNote}</div>
              {/* Fee breakdown */}
              <div style={{border:'1px solid var(--border)',borderRadius:10,overflow:'hidden',marginBottom:18,fontSize:13}}>
                <div style={{background:'rgba(255,255,255,.04)',padding:'9px 15px',borderBottom:'1px solid var(--border)',fontWeight:700,fontSize:12.5}}>
                  {lang==='ar'?'تفاصيل الرسوم':'Détail des frais'}
                </div>
                {[
                  [s.entryFee, a.fee>0?`${fP(a.fee)} ${s.DZD}`:s.free],
                  [s.commNote, '5%'],
                ].map(([k,v],i)=>(
                  <div key={i} style={{display:'flex',justifyContent:'space-between',padding:'10px 15px',borderBottom:i<1?'1px solid var(--border)':'none'}}>
                    <span style={{color:'var(--cream-d)',fontSize:12}}>{k}</span>
                    <span style={{fontWeight:600,fontSize:12.5}}>{v}</span>
                  </div>
                ))}
              </div>
              <button className="btn btn-gold" style={{width:'100%',padding:'14px',fontSize:16}}>⚡ {s.placeBid}</button>
            </div>
            {/* Seller info */}
            <div className="card" style={{padding:20}}>
              <div style={{fontSize:12,fontWeight:700,color:'var(--cream-d)',marginBottom:14,letterSpacing:.5}}>{s.sellerInfo}</div>
              <div style={{display:'flex',alignItems:'center',gap:14}}>
                <div style={{width:46,height:46,borderRadius:'50%',background:'var(--navy-mid)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,border:'1px solid var(--border)',flexShrink:0}}>🏪</div>
                <div>
                  <div style={{fontWeight:700,fontSize:14,marginBottom:5}}>Seller_***{a.id}7</div>
                  <div style={{display:'flex',alignItems:'center',gap:8}}>
                    <Stars v={a.sRating}/>
                    <span style={{fontSize:12,color:'var(--cream-d)'}}>{a.sRating} · {a.sSales} {s.sales}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PAGE: FEES
═══════════════════════════════════════════════════════════════════════════ */
function FeesPage({ s, lang }) {
  const tiers = [
    [s.t1, s.noFee, s.noFee, s.noComm, false],
    [s.t2, `50 ${s.DZD}`, `50 ${s.DZD}`, s.noComm, false],
    [s.t3, `100 ${s.DZD}`, `100 ${s.DZD}`, '5%', true],
    [s.t4, `0.5% (max 3,000 ${s.DZD})`, `0.5% (max 3,000 ${s.DZD})`, '5%', true],
  ];
  const examples = [
    {p:1200, l:lang==='ar'?'منتج رخيص':'Petit article'},
    {p:3500, l:lang==='ar'?'منتج متوسط':'Article moyen'},
    {p:15000, l:lang==='ar'?'منتج غالي':'Article de valeur'},
    {p:50000, l:lang==='ar'?'منتج فاخر':'Article premium'},
  ];
  return (
    <div style={{minHeight:'100vh',padding:'60px 0'}}>
      <div className="container" style={{maxWidth:920}}>
        <h1 className="display" style={{fontSize:42,fontWeight:600,marginBottom:6}}>{s.feeTitle}</h1>
        <p style={{color:'var(--cream-d)',fontSize:15,marginBottom:44}}>{s.feeDesc}</p>
        {/* Notices */}
        <div style={{display:'flex',flexDirection:'column',gap:12,marginBottom:44}}>
          {[[' ⚠️',s.entryNote],['💎',s.ptsNote],['📊',s.commNote]].map(([ic,txt],i)=>(
            <div key={i} className="notice" style={{display:'flex',gap:12,alignItems:'flex-start'}}>
              <span style={{fontSize:17,flexShrink:0}}>{ic}</span><span>{txt}</span>
            </div>
          ))}
        </div>
        {/* Table */}
        <div className="card" style={{overflow:'hidden',marginBottom:52}}>
          <table className="ftable">
            <thead>
              <tr><th>{s.cRange}</th><th>{s.cList}</th><th>{s.cEntry}</th><th>{s.cComm}</th></tr>
            </thead>
            <tbody>
              {tiers.map(([range,list,entry,comm,hasComm],i)=>(
                <tr key={i}>
                  <td style={{fontWeight:700,color:'var(--gold)'}}>{range}</td>
                  <td>{list}</td>
                  <td>{entry}</td>
                  <td><span className={`badge ${hasComm?'b-gold':'b-green'}`}>{comm}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Examples */}
        <div className="sh"><h2 className="display" style={{fontSize:30,fontWeight:600}}>{lang==='ar'?'أمثلة توضيحية':'Exemples illustratifs'}</h2></div>
        <div className="g2">
          {examples.map((ex,i)=>{
            const f = calcFees(ex.p);
            const wComm = Math.round(ex.p*f.commRate);
            return (
              <div key={i} className="card" style={{padding:24}}>
                <div style={{fontSize:12,color:'var(--cream-d)',marginBottom:4}}>{ex.l}</div>
                <div style={{fontSize:26,fontWeight:800,color:'var(--gold)',marginBottom:20}}>{fP(ex.p)} {s.DZD}</div>
                {[[s.listFee,f.list===0?s.noFee:`${fP(f.list)} ${s.DZD}`],[s.entFeeC,f.entry===0?s.noFee:`${fP(f.entry)} ${s.DZD}`],[s.commC,wComm===0?s.noComm:`${fP(wComm)} ${s.DZD}`]].map(([k,v],j)=>(
                  <div key={j} style={{display:'flex',justifyContent:'space-between',padding:'9px 0',borderBottom:j<2?'1px solid rgba(255,255,255,.05)':'none',fontSize:13}}>
                    <span style={{color:'var(--cream-d)'}}>{k}</span>
                    <span style={{fontWeight:700}}>{v}</span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PAGE: DASHBOARD
═══════════════════════════════════════════════════════════════════════════ */
function Dashboard({ s, lang }) {
  const [tab, setTab] = useState(0);
  const tabs = [s.aBids, s.won, s.mine];
  const data = [AUCTIONS.slice(0,3), AUCTIONS.slice(3,5), AUCTIONS.slice(5,7)];
  const badges = [
    (a)=><><span className="badge b-gold">🔥 {s.activeBadge}</span> <Tick end={a.ends}/></>,
    ()=><span className="badge b-green">✓ {s.wonBadge}</span>,
    (a)=><span className="badge b-dim">📋 {a.n} {s.bidders}</span>,
  ];
  return (
    <div style={{minHeight:'100vh',padding:'48px 0'}}>
      <div className="container">
        {/* Profile */}
        <div className="card" style={{padding:28,marginBottom:28,display:'flex',gap:22,alignItems:'center',flexWrap:'wrap'}}>
          <div style={{width:76,height:76,borderRadius:'50%',background:'var(--navy-mid)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:32,border:'2px solid var(--gold)',flexShrink:0}}>👤</div>
          <div style={{flex:1,minWidth:160}}>
            <div style={{fontWeight:700,fontSize:20,marginBottom:6}}>User_8432</div>
            <div style={{display:'flex',gap:8,flexWrap:'wrap',alignItems:'center'}}>
              <span className="badge b-gold">⬡ {s.idV}</span>
              <Stars v={4.7}/><span style={{fontSize:12,color:'var(--cream-d)'}}>4.7 · 17 {s.sales}</span>
            </div>
          </div>
          <div style={{display:'flex',gap:14}}>
            {[[s.pts,'2,450 pts'],[s.trust,'94/100']].map(([lbl,val],i)=>(
              <div key={i} className="card" style={{padding:'14px 22px',textAlign:'center',minWidth:120}}>
                <div style={{fontSize:22,fontWeight:800,color:'var(--gold)'}}>{val}</div>
                <div style={{fontSize:11.5,color:'var(--cream-d)',marginTop:2}}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="notice" style={{marginBottom:24}}>💎 {s.ptsNote}</div>
        {/* Tabs */}
        <div className="tab-row" style={{marginBottom:28}}>
          {tabs.map((t,i)=><button key={i} className={`tab${tab===i?' act':''}`} onClick={()=>setTab(i)}>{t}</button>)}
        </div>
        <div className="g3">
          {data[tab].map(a=>(
            <div key={a.id} className="card" style={{padding:20}}>
              <div style={{display:'flex',gap:14,alignItems:'center',marginBottom:16}}>
                <div style={{fontSize:38,flexShrink:0}}>{a.icon}</div>
                <div>
                  <div style={{fontWeight:700,fontSize:14,lineHeight:1.4}}>{lang==='ar'?a.ar:a.fr}</div>
                  <div style={{fontSize:13,color:'var(--gold)',marginTop:3,fontWeight:700}}>{fP(a.bid)} {s.DZD}</div>
                </div>
              </div>
              <div style={{display:'flex',alignItems:'center',gap:10}}>{badges[tab](a)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PAGE: POST AUCTION
═══════════════════════════════════════════════════════════════════════════ */
function PostAuction({ s, lang }) {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [dur, setDur] = useState('3');
  const [desc, setDesc] = useState('');
  const num = Number(price)||0;
  const f = calcFees(num);
  const rows = [[s.listFee,f.list===0?s.noFee:`${fP(f.list)} ${s.DZD}`],[s.entFeeC,f.entry===0?s.noFee:`${fP(f.entry)} ${s.DZD}`],[s.commC,f.commRate===0?s.noComm:`${f.commRate*100}% ${lang==='ar'?'من السعر النهائي':'du prix final'}`]];
  return (
    <div style={{minHeight:'100vh',padding:'56px 0'}}>
      <div className="container" style={{maxWidth:820}}>
        <h1 className="display" style={{fontSize:38,fontWeight:600,marginBottom:6}}>{s.postTitle}</h1>
        <p style={{color:'var(--cream-d)',fontSize:13.5,marginBottom:44}}>{s.feeDesc}</p>
        <div className="post-grid">
          {/* Form */}
          <div style={{display:'flex',flexDirection:'column',gap:20}}>
            <div>
              <label className="label">{s.pName}</label>
              <input className="input" value={title} onChange={e=>setTitle(e.target.value)}
                placeholder={lang==='ar'?'مثال: آيفون 14 برو ماكس':'Ex: iPhone 14 Pro Max'}/>
            </div>
            <div>
              <label className="label">{s.desc}</label>
              <textarea className="input" rows={4} value={desc} onChange={e=>setDesc(e.target.value)}
                placeholder={lang==='ar'?'صف منتجك بدقة...':'Décrivez votre article en détail...'}
                style={{resize:'vertical'}}/>
            </div>
            <div>
              <label className="label">{s.startP}</label>
              <input className="input" type="number" min="0" value={price} onChange={e=>setPrice(e.target.value)} placeholder="0"/>
            </div>
            <div>
              <label className="label">{s.dur}</label>
              <select className="input" value={dur} onChange={e=>setDur(e.target.value)}>
                {[1,2,3,5,7,10,14].map(d=><option key={d} value={d}>{d} {s.days}</option>)}
              </select>
            </div>
            {/* Photo drop zone */}
            <div>
              <label className="label">{s.photos}</label>
              <div style={{border:'2px dashed var(--border)',borderRadius:12,padding:36,textAlign:'center',cursor:'pointer',transition:'border-color .2s,background .2s'}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--gold)';e.currentTarget.style.background='rgba(201,168,76,.04)';}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.background='transparent';}}>
                <div style={{fontSize:40,marginBottom:10}}>📸</div>
                <p style={{fontSize:13.5,color:'var(--cream-d)'}}>
                  {lang==='ar'?'اسحب الصور هنا أو انقر للاختيار':'Glissez vos photos ou cliquez pour sélectionner'}
                </p>
                <p style={{fontSize:11.5,color:'var(--cream-d)',marginTop:5}}>
                  {lang==='ar'?'حتى 10 صور · JPEG, PNG · أقصاه 5 ميغا':'Jusqu\'à 10 photos · JPEG, PNG · 5 Mo max'}
                </p>
              </div>
            </div>
            <button className="btn btn-gold btn-lg" style={{width:'100%'}}>✓ {s.submit}</button>
          </div>
          {/* Fee calculator */}
          <div>
            <div className="card" style={{padding:24,marginBottom:16}}>
              <h3 style={{fontSize:15,fontWeight:700,marginBottom:18}}>{s.estFees}</h3>
              {num > 0 ? (
                <>
                  <div style={{fontSize:28,fontWeight:800,color:'var(--gold)',marginBottom:6}}>{fP(num)} {s.DZD}</div>
                  <div style={{marginBottom:20}}><span className={`badge ${f.tier===1?'b-green':'b-gold'}`}>{lang==='ar'?`الشريحة ${f.tier}`:`Palier ${f.tier}`}</span></div>
                  {rows.map(([k,v],i)=>(
                    <div key={i} style={{display:'flex',justifyContent:'space-between',padding:'9px 0',borderBottom:i<2?'1px solid rgba(255,255,255,.05)':'none',fontSize:13}}>
                      <span style={{color:'var(--cream-d)'}}>{k}</span>
                      <span style={{fontWeight:700}}>{v}</span>
                    </div>
                  ))}
                  <div style={{marginTop:16,padding:12,background:'rgba(82,183,136,.08)',border:'1px solid rgba(82,183,136,.2)',borderRadius:8,fontSize:12,color:'var(--green)'}}>
                    ✓ {lang==='ar'?`تُدفع الآن: ${f.list===0?'مجانًا':fP(f.list)+' '+s.DZD}`:`À payer maintenant : ${f.list===0?s.noFee:fP(f.list)+' '+s.DZD}`}
                  </div>
                </>
              ) : (
                <div style={{textAlign:'center',padding:'24px 0',color:'var(--cream-d)',fontSize:13.5}}>
                  {lang==='ar'?'أدخل سعر البداية لحساب الرسوم':'Entrez le prix de départ pour calculer les frais'}
                </div>
              )}
            </div>
            <div className="notice" style={{fontSize:12.5}}>⚠️ {s.entryNote}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   ROOT APP
═══════════════════════════════════════════════════════════════════════════ */
export default function App() {
  const [lang, setLang]     = useState('ar');
  const [page, setPage]     = useState('home');
  const [auction, setAuction] = useState(null);
  const s = S[lang];
  return (
    <div dir={lang==='ar'?'rtl':'ltr'} style={{minHeight:'100vh',background:'var(--navy)',overflowX:'hidden'}}>
      <style>{CSS}</style>
      <Navbar lang={lang} setLang={setLang} page={page} setPage={setPage} s={s}/>
      {page==='home'    && <Landing      setPage={setPage} setAuction={setAuction} s={s} lang={lang}/>}
      {page==='auctions'&& <AuctionsList setPage={setPage} setAuction={setAuction} s={s} lang={lang}/>}
      {page==='auction' && auction && <AuctionDetail a={auction} s={s} lang={lang} setPage={setPage}/>}
      {page==='fees'    && <FeesPage  s={s} lang={lang}/>}
      {page==='dash'    && <Dashboard s={s} lang={lang}/>}
      {page==='post'    && <PostAuction s={s} lang={lang}/>}
    </div>
  );
}
