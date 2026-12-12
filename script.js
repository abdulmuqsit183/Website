@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap');

:root {
  --bg:#080d18;
  --panel:#111b2c;
  --panel2:#0c1524;
  --text:#edf4ff;
  --muted:#9aaac1;
  --cyan:#45ddc8;
  --purple:#9485ff;
  --line:#263750;
  --good:#8ce7bd;
  --danger:#ff8585;
}

*{box-sizing:border-box;margin:0;padding:0}

html{scroll-behavior:smooth;scroll-padding-top:90px}

body{
  background:radial-gradient(ellipse at 80% 0%,#172341 0,transparent 34%),var(--bg);
  color:var(--text);
  font-family:'DM Sans',Arial,sans-serif;
  line-height:1.6
}

.container{width:min(1160px,92%);margin:auto}

.site-header{
  position:sticky;
  top:0;
  z-index:20;
  background:#080d18eF;
  border-bottom:1px solid var(--line);
  backdrop-filter:blur(14px)
}

.nav-wrap{
  height:76px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:22px
}

.brand{
  font:700 23px 'Space Grotesk',sans-serif;
  color:var(--text);
  text-decoration:none;
  letter-spacing:.5px;
  white-space:nowrap
}

.brand span:last-child{color:var(--cyan)}
.brand-mark{color:var(--cyan);margin-right:5px}

nav{display:flex;gap:26px}
nav a{color:var(--muted);text-decoration:none;font-size:14px}
nav a:hover{color:var(--cyan)}

.btn{
  border:0;
  border-radius:10px;
  padding:13px 18px;
  background:linear-gradient(115deg,var(--purple),#587fff);
  color:white;
  font-weight:700;
  font-family:inherit;
  cursor:pointer;
  transition:transform .2s,opacity .2s
}

.btn:hover{transform:translateY(-2px);opacity:.94}
.btn-small{padding:10px 15px}
.btn-outline{background:transparent;border:1px solid #53627e;color:var(--text)}
.btn-full{width:100%;margin-top:16px}

.text-button{
  background:none;
  border:0;
  color:var(--muted);
  padding:12px;
  cursor:pointer;
  font:inherit
}

.hero{
  display:grid;
  grid-template-columns:1.25fr .75fr;
  gap:60px;
  align-items:center;
  padding:90px 0 75px
}

.eyebrow{
  color:var(--cyan);
  font-size:11px;
  font-weight:700;
  letter-spacing:2px;
  text-transform:uppercase;
  margin-bottom:10px
}

h1,h2,h3,.formula{font-family:'Space Grotesk',sans-serif}

h1{
  font-size:clamp(42px,5.6vw,66px);
  line-height:1.08;
  letter-spacing:-2px;
  margin:16px 0 22px
}

h1 span{color:var(--cyan)}
.hero-text{max-width:650px;color:var(--muted);font-size:17px}
.hero-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:26px}
.micro-note,.updated{font-size:12px;color:var(--muted);margin-top:16px}

.hero-panel{
  padding:30px;
  border:1px solid #514a83;
  border-radius:22px;
  background:linear-gradient(145deg,#1a2540,#111827);
  box-shadow:0 20px 70px #0003
}

.orb{
  width:64px;
  height:64px;
  border-radius:18px;
  display:grid;
  place-items:center;
  font-size:34px;
  color:var(--cyan);
  background:#45ddc81a;
  margin-bottom:25px
}

.hero-panel h2{font-size:25px;line-height:1.25;margin:8px 0 12px}
.hero-panel>p:not(.eyebrow){color:var(--muted);font-size:14px}
.hero-tags{display:flex;flex-wrap:wrap;gap:7px;margin-top:23px}
.hero-tags span,.status-pill{
  font-size:11px;
  border:1px solid #3b5265;
  border-radius:30px;
  padding:6px 10px;
  color:var(--good);
  background:#45ddc811
}

.section{padding:38px 0}

.section-heading{
  display:flex;
  align-items:end;
  justify-content:space-between;
  gap:20px;
  margin-bottom:22px
}

.section-heading h2{font-size:30px;letter-spacing:-.5px}
.section-intro{color:var(--muted);font-size:13px;margin-top:5px}
.status-pill{white-space:nowrap}

.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:15px}

.stat-card,.panel{
  background:linear-gradient(145deg,var(--panel),#0f1828);
  border:1px solid var(--line);
  border-radius:16px;
  padding:22px
}

.stat-icon{
  display:grid;
  place-items:center;
  width:35px;
  height:35px;
  border-radius:10px;
  background:#45ddc815;
  color:var(--cyan);
  font-size:20px;
  margin-bottom:13px
}

.stat-card p{font-size:13px;color:var(--muted);min-height:42px}
.stat-card strong{display:block;font:700 25px 'Space Grotesk',sans-serif;color:var(--cyan);margin:5px 0}
.stat-card small{font-size:10px;color:#7f91aa}

.calc-layout{
  display:grid;
  grid-template-columns:1.12fr .88fr;
  gap:18px;
  align-items:start
}

.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:17px}

.field label{
  display:block;
  font-size:12px;
  font-weight:700;
  margin-bottom:7px;
  color:#dce6f5
}

.field input,.field select{
  width:100%;
  background:var(--panel2);
  border:1px solid #34445e;
  color:var(--text);
  border-radius:9px;
  padding:12px;
  font:inherit;
  font-size:13px;
  outline:none
}

.field input:focus,.field select:focus{
  border-color:var(--purple);
  box-shadow:0 0 0 2px #9485ff20
}

.field select option{background:var(--panel2)}
.full{grid-column:1/-1}

.form-actions{
  display:flex;
  align-items:center;
  flex-wrap:wrap;
  gap:7px;
  margin-top:22px
}

.error{color:var(--danger);font-size:12px;min-height:20px;margin-top:8px}
.form-footnote{font-size:11px;color:var(--muted);margin-top:12px}

.result-panel h3{font-size:22px;margin-bottom:18px}

.empty-state{
  min-height:180px;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  text-align:center;
  color:var(--muted);
  gap:10px
}

.empty-state>span{font-size:32px;color:var(--cyan)}
.empty-state p{max-width:340px;font-size:13px}

.result-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}

.result-box{
  padding:13px;
  border-radius:11px;
  background:var(--panel2);
  border:1px solid var(--line);
  min-width:0
}

.result-box small{display:block;color:var(--muted);font-size:10px}

.result-box strong{
  display:block;
  color:var(--text);
  font:600 17px 'Space Grotesk',sans-serif;
  margin-top:5px;
  overflow-wrap:anywhere
}

.result-box.highlight{border-color:#3a9f96;background:#102b30}
.result-box.highlight strong{color:var(--cyan)}
.result-explain{font-size:11px;color:var(--muted);margin-top:14px}

.notice{
  border:1px solid #68512e;
  background:#2b2419;
  color:#e8d1a5;
  border-radius:12px;
  padding:15px 17px;
  font-size:12px;
  margin-top:18px
}

.notice b{color:#ffe0a3}

.recommendation-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:15px}
.tech-card{position:relative;overflow:hidden}
.tech-card.top-match{border-color:#45ddc8;box-shadow:0 0 0 1px #45ddc822}
.tech-card .rank{color:var(--good);font-size:10px;font-weight:700;letter-spacing:1px}
.tech-icon{font-size:27px;margin:10px 0}
.tech-card h3{font-size:18px;color:var(--cyan)}
.tech-card p{font-size:12px;color:var(--muted);margin-top:8px}
.tech-card .why{color:#dce6f5;margin-top:12px}
.tech-card .check{padding-top:10px;border-top:1px solid var(--line);margin-top:13px}

.chart-panel{padding:22px}
.chart-summary{display:flex;gap:40px;margin-bottom:10px}
.chart-summary small{display:block;color:var(--muted);font-size:11px}
.chart-summary strong{font:600 20px 'Space Grotesk',sans-serif;color:var(--cyan)}
canvas{width:100%;height:230px;display:block}

.method-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:15px}
.method-grid h3{font-size:17px;margin:8px 0}
.method-grid p{font-size:12px;color:var(--muted)}
.step{color:var(--cyan);font:700 13px 'Space Grotesk',sans-serif}

.formula{
  font-size:19px;
  color:#d8d1ff;
  background:#0a1322;
  border:1px solid var(--line);
  border-radius:9px;
  padding:12px;
  margin:12px 0
}

footer{
  border-top:1px solid var(--line);
  margin-top:45px;
  padding:35px 0;
  text-align:center
}

footer p{color:var(--muted);font-size:13px;margin:8px 0}
footer small{color:#71829a;font-size:11px}
.hidden{display:none!important}

/* Read-only automatic technical parameter panel */

.locked-values{
  margin-top:24px;
  padding:20px;
  border:1px solid rgba(69,221,200,.35);
  border-radius:14px;
  background:rgba(69,221,200,.045)
}

.locked-heading{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:14px;
  margin-bottom:16px
}

.locked-heading h3{margin:0 0 5px;font-size:1.05rem}

.locked-heading p,.locked-note{
  margin:0;
  color:var(--muted,#9aaac1);
  font-size:.84rem;
  line-height:1.5
}

.locked-badge{
  flex-shrink:0;
  padding:7px 11px;
  border:1px solid rgba(69,221,200,.45);
  border-radius:30px;
  color:#45ddc8;
  font-size:.72rem;
  font-weight:700;
  letter-spacing:.06em
}

.locked-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}

.locked-field{position:relative;display:flex;flex-direction:column;gap:7px}

.locked-field label{font-size:.8rem;color:var(--muted,#9aaac1)}

.locked-field input{
  width:100%;
  box-sizing:border-box;
  padding:11px 78px 11px 12px;
  border:1px solid #34465f;
  border-radius:8px;
  background:#111d30;
  color:#dce8f5;
  font:inherit;
  cursor:not-allowed;
  opacity:1
}

.locked-field small{
  position:absolute;
  right:12px;
  bottom:12px;
  color:#8fa2ba;
  font-size:.72rem;
  pointer-events:none
}

.locked-note{margin-top:14px}

/* Tolerance section - matches the existing HEATWISE result cards */

.tolerance-panel{padding:22px}

.tolerance-intro{
  display:flex;
  align-items:center;
  gap:14px;
  flex-wrap:wrap;
  margin-bottom:18px
}

.tolerance-intro p{font-size:12px;color:var(--muted)}

.tolerance-assumptions{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:10px;
  margin-bottom:20px
}

.tolerance-assumptions .result-box strong{color:var(--cyan);font-size:16px}

.tolerance-subtitle{font-size:16px;margin:22px 0 10px;color:var(--text)}

.tolerance-range-grid{
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:10px
}

.tolerance-range-grid .result-box strong{font-size:17px}

.tolerance-footnote{
  border-top:1px solid var(--line);
  padding-top:14px;
  line-height:1.6
}

@media(max-width:900px){
  .hero{gap:25px}
  .stats-grid{grid-template-columns:repeat(2,1fr)}
  .calc-layout{grid-template-columns:1fr}
  .recommendation-grid,.method-grid{grid-template-columns:1fr 1fr}
  .tolerance-assumptions{grid-template-columns:repeat(2,1fr)}
}

@media(max-width:620px){
  .nav-wrap{height:auto;min-height:68px;flex-wrap:wrap;padding:12px 0}
  .nav-wrap nav{order:3;width:100%;justify-content:space-between;gap:8px}
  .nav-wrap nav a{font-size:12px}
  .nav-wrap>.btn{font-size:11px}
  .hero{grid-template-columns:1fr;padding:55px 0 35px}
  .hero-panel{padding:23px}
  .section-heading{align-items:start;flex-direction:column}
  .stats-grid{gap:9px}
  .stat-card{padding:15px}
  .stat-card strong{font-size:20px}
  .form-grid{grid-template-columns:1fr}
  .full{grid-column:auto}
  .recommendation-grid,.method-grid{grid-template-columns:1fr}
  .result-grid{gap:7px}
  .result-box{padding:10px}
  .result-box strong{font-size:15px}
  .chart-summary{gap:20px}
  .locked-grid{grid-template-columns:1fr}
  .locked-heading{align-items:flex-start}
  .tolerance-range-grid{grid-template-columns:1fr}
  .tolerance-assumptions{grid-template-columns:1fr 1fr}
}

@media print{
  body{background:#fff;color:#111}
  .site-header,footer,.hero,.form-actions,.notice,.btn,.text-button{display:none!important}
  .container{width:100%}
  .section{padding:12px 0}
  .panel,.stat-card,.result-box{background:#fff;color:#111;border:1px solid #aaa;break-inside:avoid}
  .stat-card p,.stat-card small,.result-box small,.result-explain,.section-intro,.updated{color:#444}
  .stat-card strong,.result-box strong{color:#111}
  .calc-layout{grid-template-columns:1fr 1fr}
  .recommendation-grid{grid-template-columns:repeat(3,1fr)}
  #tolerance{break-inside:avoid}
  .tolerance-panel{background:#fff;border:1px solid #aaa}
  .tolerance-assumptions .result-box,.tolerance-range-grid .result-box{background:#fff;border:1px solid #aaa}
}
