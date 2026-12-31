/* ============================================================
   Vayu Layout - shared responsive navigation, footer and modals.
   - Desktop: compact icon navigation.
   - Mobile: labelled hamburger drawer.
   - On Flappybird.html: no chrome at all.
   - Roadmap statuses: completed | working | soon | vacation
   - Page transitions run on every section.
   ============================================================ */
(function(){
  'use strict';

/* Temporary holiday celebration layer. Automatically expires after 1 January 2027 (IST). */
(function(){
  'use strict';
  const expiresAt = Date.parse('2027-01-02T00:00:00+05:30');
  if (Date.now() >= expiresAt) return;
  const start = () => {
    if (!document.body || Date.now() >= expiresAt) return;
    document.body.classList.add('holiday-party-theme');
    const canvas = document.createElement('canvas');
    canvas.id = 'holiday-confetti';
    canvas.setAttribute('aria-hidden','true');
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:30;';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) { canvas.remove(); return; }
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width=0,height=0,raf=0,particles=[];
    const colors=['#ffd166','#ff6b8a','#73e0ff','#b69cff','#7ce7b0','#fff0c2'];
    const resize=()=>{const dpr=Math.min(window.devicePixelRatio||1,1.5);width=window.innerWidth;height=window.innerHeight;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)};
    const seed=()=>{particles=Array.from({length:Math.min(64,Math.max(26,Math.round(width/19)))},()=>({x:Math.random()*width,y:Math.random()*height,w:3+Math.random()*4,h:5+Math.random()*7,vx:(Math.random()-.5)*.55,vy:.35+Math.random()*.85,rot:Math.random()*6.28,spin:(Math.random()-.5)*.045,color:colors[Math.floor(Math.random()*colors.length)],alpha:.35+Math.random()*.55,phase:Math.random()*6.28}))};
    resize();seed();window.addEventListener('resize',()=>{resize();seed()},{passive:true});
    if(reduced){ctx.clearRect(0,0,width,height);return}
    const draw=()=>{if(Date.now()>=expiresAt){cancelAnimationFrame(raf);canvas.remove();document.body.classList.remove('holiday-party-theme');return}ctx.clearRect(0,0,width,height);for(const p of particles){p.x+=p.vx+Math.sin(p.phase)*.16;p.y+=p.vy;p.rot+=p.spin;p.phase+=.012;if(p.y>height+16){p.y=-16;p.x=Math.random()*width}if(p.x<-12)p.x=width+12;if(p.x>width+12)p.x=-12;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.globalAlpha=p.alpha;ctx.fillStyle=p.color;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.restore()}raf=requestAnimationFrame(draw)};
    raf=requestAnimationFrame(draw);
    const expiryDelay=Math.max(0,expiresAt-Date.now());
    window.setTimeout(()=>{cancelAnimationFrame(raf);canvas.remove();document.body.classList.remove('holiday-party-theme')},expiryDelay);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();

  const ICONS = {
    about:'<img class="nav-symbol-icon" src="https://api.iconify.design/lucide/info.svg?color=%23c5d9eb" alt="" width="16" height="16">',
    syntax:'<img class="nav-symbol-icon" src="https://api.iconify.design/lucide/code-xml.svg?color=%23c5d9eb" alt="" width="16" height="16">',
    docs:'<img class="nav-symbol-icon" src="https://api.iconify.design/lucide/book-open.svg?color=%23c5d9eb" alt="" width="16" height="16">',
    speed:'<img class="nav-symbol-icon" src="https://api.iconify.design/lucide/gauge.svg?color=%23c5d9eb" alt="" width="16" height="16">',
    vib:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="12" cy="12" r="5" stroke="currentColor" stroke-width="1.8" fill="none"/></svg>',
    github:'<img class="nav-brand-icon nav-github-icon" src="https://cdn.simpleicons.org/github/FFFFFF" alt="" width="16" height="16">',
    faq:'<img class="nav-symbol-icon" src="https://api.iconify.design/lucide/circle-help.svg?color=%23c5d9eb" alt="" width="16" height="16">',
    roadmap:'<img class="nav-symbol-icon" src="https://api.iconify.design/lucide/map.svg?color=%23c5d9eb" alt="" width="16" height="16">',
    release:'<img class="nav-symbol-icon" src="https://api.iconify.design/lucide/package.svg?color=%23c5d9eb" alt="" width="16" height="16">',
    donate:'<img class="nav-symbol-icon" src="https://api.iconify.design/lucide/heart-handshake.svg?color=%23c5d9eb" alt="" width="16" height="16">'
  };
  const NAV_LINKS = [
    { href: '/about/', nav: 'about', label: 'About', icon: ICONS.about },
    { href: '/syntax/', nav: 'syntax', label: 'Syntax', icon: ICONS.syntax },
    { href: '/docs/', nav: 'docs', label: 'Wiki', icon: ICONS.docs },
    { href: '/speed/', nav: 'speed', label: 'Speed', icon: ICONS.speed },
    { href: '/VIB/', nav: 'vib', label: 'VIB', icon: ICONS.vib },
    { href: '/github/', nav: 'github', label: 'GitHub', icon: ICONS.github },
    { href: '/faq/', nav: 'faq', label: 'FAQ', icon: ICONS.faq },
    { href: '/roadmap/', nav: 'roadmap', label: 'Roadmap', icon: ICONS.roadmap },
    { href: '/release', nav: 'release', label: 'Release', icon: ICONS.release },
    { href: '/Donate/', nav: 'donate', label: 'Donate', icon: ICONS.donate }
  ];

  const NAV_HTML = `
    <nav class="vayu-topbar">
      <div class="container nav-inner">
        <button class="nav-hamburger" type="button" data-hamburger aria-label="Open navigation" aria-expanded="false"><span></span><span></span><span></span></button>
        <a class="brand" href="/" data-nav="home" aria-label="Vayu home" title="Vayu Home"><img src="/Vayu_logo.png" alt="Vayu logo" width="39" height="39"><span>VAYU</span></a>
        <div class="navlinks" aria-label="Main navigation">
          ${NAV_LINKS.filter(l => l.nav !== 'home').map(l => '<a href="' + l.href + '" data-nav="' + l.nav + '" aria-label="' + l.label + '" data-tooltip="' + l.label + '" title="' + l.label + '">' + l.icon + '</a>').join('')}
        </div>
        <div class="nav-actions">
          <a class="btn ghost nav-vscode" href="https://marketplace.visualstudio.com/items?itemName=NotY215.vayu-Official" target="_blank" rel="noopener">VS Code Extension</a>
          <a class="btn primary nav-download" href="https://github.com/NotY215/Vayu/releases/download/V0.1-Alpha/Vayu-Alpha-Release-V01.zip" data-vayu-download>↓ Download</a>
          <a class="btn primary nav-patreon" href="https://www.patreon.com/cw/Ficzo" target="_blank" rel="noopener">Patreon</a>
        </div>
      </div>
    </nav>
    <style>
      .vayu-topbar{position:sticky;top:0;z-index:1000}
      .nav-inner{gap:clamp(10px,1.1vw,18px)}
      .brand{display:inline-flex;align-items:center;gap:8px;flex-shrink:0}
      .navlinks{display:flex!important;align-items:center;justify-content:center;gap:clamp(7px,1vw,15px);min-width:0;flex:1}
      .navlinks a{position:relative;display:grid;place-items:center;width:32px;height:34px;border-radius:9px;color:#b9cbe0;text-decoration:none;font-size:1.05rem;transition:background .18s ease,color .18s ease,transform .18s ease}
      .navlinks a.active{color:#fff;background:rgba(85,217,255,.16);box-shadow:inset 0 -2px 0 #55d9ff}
      .navlinks a:hover,.navlinks a:focus-visible{color:#fff;background:rgba(85,217,255,.12);transform:translateY(-1px);outline:none}
      .navlinks a::after{content:attr(data-tooltip);position:absolute;top:calc(100% + 9px);left:50%;transform:translate(-50%,-4px);padding:6px 9px;border:1px solid rgba(160,220,255,.22);border-radius:8px;background:rgba(7,16,31,.97);box-shadow:0 8px 25px rgba(0,0,0,.35);color:#eaf7ff;font:500 12px/1.2 system-ui,sans-serif;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .15s ease,transform .15s ease}
      .navlinks a:hover::after,.navlinks a:focus-visible::after{opacity:1;transform:translate(-50%,0)}
      .navlinks a[hidden]{display:grid!important}
      .nav-download,.nav-patreon{white-space:nowrap;padding:10px 12px}
      .nav-hamburger{display:none!important;flex:0 0 34px;width:34px;height:34px;border:1px solid rgba(140,205,245,.25);border-radius:9px;background:rgba(255,255,255,.045);align-items:center;justify-content:center;flex-direction:column;gap:4px;color:#dcefff;cursor:pointer}
      .nav-hamburger span{display:block;width:15px;height:1.5px;border-radius:3px;background:currentColor}
      .nav-symbol-icon,.nav-brand-icon{display:block;object-fit:contain;width:16px;height:16px}.nav-github-icon{width:13px;height:13px}
      .drawer-link-content{display:flex;align-items:center;gap:12px}
      .nav-drawer-link .nav-icon img{width:18px;height:18px;object-fit:contain;vertical-align:middle}
      /* Desktop/PC: icon-only full navigation. Touch/mobile: labelled hamburger drawer. */
      @media (hover:hover) and (pointer:fine) and (min-width:701px){
        .navlinks{display:flex!important}
        .nav-hamburger{display:none!important}
        .nav-inner{justify-content:space-between}
      }
      @media (hover:none), (pointer:coarse), (max-width:700px){
        .nav-hamburger{display:flex!important}
        .navlinks{display:none!important}
        .nav-inner{gap:10px}
        .nav-actions{display:flex;gap:6px;margin-left:auto}
        .nav-actions .nav-patreon{display:none}
        .nav-download{padding:8px 10px;font-size:.78rem}
      }
      @media(max-width:520px){.brand span{display:inline}.brand img{width:32px;height:32px}.nav-download{padding:8px 9px;font-size:.72rem}}
      
    </style>
  `;

  const DRAWER_HTML = `
    <div class="nav-drawer-backdrop" data-drawer-backdrop></div>
    <aside class="nav-drawer" role="dialog" aria-modal="true" aria-label="Site navigation" data-drawer>
      <div class="nav-drawer-head">
        <span class="nav-drawer-title">Explore Vayu</span>
        <button class="nav-drawer-close" type="button" aria-label="Close menu" data-drawer-close>✕</button>
      </div>
      <div class="nav-drawer-list">
        ${[{ href: '/', nav: 'home', label: 'Home', icon: '<img src="/Vayu_logo.png" alt="" width="18" height="18">' }, ...NAV_LINKS].map(l => '<a class="nav-drawer-link" href="' + l.href + '" data-nav="' + l.nav + '">' +
          '<span class="drawer-link-content"><span class="nav-icon" aria-hidden="true">' + l.icon + '</span><span>' + l.label + '</span></span>' +
          '<span class="nav-drawer-link-arrow">›</span></a>').join('')}
      </div>
      <div class="nav-drawer-actions">
        <a class="btn primary" href="https://marketplace.visualstudio.com/items?itemName=NotY215.vayu-Official" target="_blank" rel="noopener">Install Vayu Official for VS Code</a>
        <a class="btn primary" href="https://github.com/NotY215/Vayu/releases/download/V0.1-Alpha/Vayu-Alpha-Release-V01.zip" data-vayu-download>↓ Download latest Alpha</a>
        <a class="btn ghost" href="https://github.com/NotY215/Vayu" target="_blank" rel="noopener">⌘ Source</a>
        <button class="btn ghost hard-refresh-btn" type="button" data-hard-refresh><span class="hard-refresh-icon">⟳</span><span class="hard-refresh-text">Hard refresh</span></button>
      </div>
    </aside>
  `;

  const FOOTER_HTML = `
    <footer>
      <div class="container footer-inner">
        <div>© 2026 Vayu · Independently developed by NotY215 · Apache 2.0</div>
        <div>
          <a href="https://github.com/NotY215/Vayu" target="_blank" rel="noopener">GitHub</a>
          ·
          <a href="https://github.com/NotY215/Vayu/releases" target="_blank" rel="noopener">Releases</a>
        </div>
      </div>
    </footer>
  `;

  const MODAL_EXAMPLES_HTML = `
    <div class="modal" id="examplesModal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Vayu examples">
      <div class="modal-backdrop" data-close></div>
      <div class="modal-panel lfm-panel">
        <div class="lfm-root" data-lfm-root>
          <header class="lfm-header">
            <div class="lfm-traffic">
              <span class="lfm-dot red"></span>
              <span class="lfm-dot yellow"></span>
              <span class="lfm-dot green"></span>
            </div>
            <div class="lfm-title">Examples - Vayu Files</div>
            <button class="lfm-close" type="button" data-close aria-label="Close">✕</button>
          </header>
          <div class="lfm-pathbar">
            <button class="lfm-nav-btn" data-nav="back" title="Back" type="button">←</button>
            <button class="lfm-nav-btn" data-nav="forward" title="Forward" type="button">→</button>
            <button class="lfm-nav-btn" data-nav="up" title="Up" type="button">↑</button>
            <button class="lfm-nav-btn" data-nav="refresh" title="Refresh" type="button">⟳</button>
            <div class="lfm-breadcrumb" data-breadcrumb></div>
            <div class="lfm-search" data-search-wrap>
              <span class="lfm-search-icon">⌕</span>
              <input type="text" data-search placeholder="Search files…" autocomplete="off" spellcheck="false" />
              <button class="lfm-search-clear" type="button" data-search-clear aria-label="Clear search">✕</button>
            </div>
          </div>
          <div class="fm-legend">
            <span><span class="fm-legend-dot"></span>Has recorded output - click to Run</span>
            <span class="fm-legend-sep">·</span>
            <span data-search-status>Ready</span>
          </div>
          <div class="lfm-body">
            <aside class="lfm-sidebar" data-sidebar></aside>
            <main class="lfm-list-wrap">
              <div class="lfm-list-head">
                <div class="lfm-cell-icon"></div>
                <div class="lfm-cell-name">Name</div>
                <div class="lfm-cell-size">Size</div>
                <div class="lfm-cell-type">Type</div>
              </div>
              <div class="lfm-list" data-list></div>
            </main>
            <aside class="lfm-preview" data-preview>
              <div class="lfm-empty">
                <div class="lfm-empty-icon">📄</div>
                <div>Select a file</div>
              </div>
            </aside>
          </div>
          <footer class="lfm-status">
            <span data-status-text>Ready</span>
          </footer>
        </div>
      </div>
    </div>
  `;

  const MODAL_GITHUB_HTML = `
    <div class="modal" id="githubModal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Vayu repository">
      <div class="modal-backdrop" data-close></div>
      <div class="modal-panel">
        <div class="modal-head">
          <div class="modal-title">⌘ Repository <span class="tag">NotY215/Vayu · full repository</span></div>
          <button class="modal-close" type="button" data-close aria-label="Close repository">✕</button>
        </div>
        <div class="modal-body">
          <aside class="fm-side">
            <div class="fm-side-head">
              <button class="fm-back" type="button">← Back</button>
              <span class="fm-crumb"></span>
            </div>
            <div class="fm-list"></div>
          </aside>
          <section class="fm-view">
            <div class="fm-empty">Select a file from the list to preview it here.</div>
          </section>
        </div>
      </div>
    </div>
  `;

  /* ============================================================
     ROADMAP DATA + PHASE BINDINGS
     ============================================================ */
  let ROADMAP_DATA = null;

  async function loadRoadmapData(){
    if(ROADMAP_DATA) return ROADMAP_DATA;
    try {
      const res = await fetch('https://raw.githubusercontent.com/NotY215/Vayu-Website/main/roadmap.json?_=' + Date.now(), { cache: 'no-store' });
      if(res.ok) ROADMAP_DATA = await res.json();
    } catch(err){
      console.warn('[Vayu roadmap] fetch failed', err);
    }
    return ROADMAP_DATA;
  }

  function getPhaseById(id){
    if(!ROADMAP_DATA || !Array.isArray(ROADMAP_DATA.phases)) return null;
    return ROADMAP_DATA.phases.find(p => Number(p.id) === Number(id)) || null;
  }
  function getWorkingPhase(){
    if(!ROADMAP_DATA || !Array.isArray(ROADMAP_DATA.phases)) return null;
    return ROADMAP_DATA.phases.find(p => p.status === 'working') || null;
  }
  function getCurrentPhaseNumber(){
    if(!ROADMAP_DATA) return 0;
    const w = getWorkingPhase();
    if(w) return Number(w.id);
    if(ROADMAP_DATA.currentPhase) return Number(ROADMAP_DATA.currentPhase);
    return 0;
  }
  function getCurrentPhase(){
    const num = getCurrentPhaseNumber();
    return getPhaseById(num) || getWorkingPhase();
  }
  function phaseStatusShort(p){
    if(!p) return '';
    const s = p.status || 'planned';
    if(s === 'completed') return 'COMPLETED';
    if(s === 'working')   return 'WORKING';
    if(s === 'vacation')  return 'VACATION';
    return 'PLANNED';
  }
  function resolvePhaseRef(ref){
    if(ref === 'current') return getCurrentPhase();
    if(ref === 'working') return getWorkingPhase();
    if(ref === 'next'){
      const w = getWorkingPhase();
      const n = w ? Number(w.id) + 1 : getCurrentPhaseNumber() + 1;
      return getPhaseById(n);
    }
    return getPhaseById(ref);
  }

  function applyPhaseBindings(){
    if(!ROADMAP_DATA) return;
    const current = getCurrentPhase();
    const currentNum = getCurrentPhaseNumber();
    const currentName = current ? current.name : '';
    const statusShort = phaseStatusShort(current);

    const phases = ROADMAP_DATA.phases || [];
    const completedCount = phases.filter(p => p.status === 'completed').length;
    const totalCount = phases.length;

    const setAll = (sel, val) => {
      document.querySelectorAll(sel).forEach(el => { el.textContent = val; });
    };

    setAll('[data-phase-number]', String(currentNum));
    setAll('[data-phase-name]', currentName);
    setAll('[data-phase-status]', statusShort);
    setAll('[data-phase-badge]', 'PHASE ' + currentNum + ' · ' + statusShort);
    setAll('[data-phase-short]', 'PHASE ' + currentNum + ' · ' + (currentName || '').toUpperCase());
    setAll('[data-phase-completed]', String(completedCount));
    setAll('[data-phase-total]', String(totalCount));

    document.querySelectorAll('[data-phase-id]').forEach(el => {
      const ref = el.dataset.phaseId;
      const prop = el.dataset.phaseProp || 'name';
      const p = resolvePhaseRef(ref);
      if(!p) return;
      if(prop === 'number')      el.textContent = String(p.id);
      else if(prop === 'status') el.textContent = phaseStatusShort(p);
      else if(prop === 'short')  el.textContent = (p.name || '').toUpperCase();
      else                       el.textContent = p.name;
    });

    window.VayuRoadmap = ROADMAP_DATA;
    window.VayuPhase = {
      data: ROADMAP_DATA,
      current, currentNumber: currentNum, currentName,
      completedCount, totalCount,
      get: getPhaseById, working: getWorkingPhase,
      label: phaseStatusShort, apply: applyPhaseBindings
    };
  }

  function initDownloadModal(){
    if(document.getElementById('vayu-download-modal')) return;
    const root=document.createElement('div');
    root.id='vayu-download-modal';
    root.className='vayu-download-overlay';
    root.hidden=true;
    root.innerHTML='<div class="vayu-download-backdrop" data-download-close></div><section class="vayu-download-dialog" role="dialog" aria-modal="true" aria-labelledby="vayu-download-title"><button type="button" class="vayu-download-x" aria-label="Close" data-download-close>×</button><div class="vayu-download-mark">↓</div><p class="vayu-download-eyebrow">VAYU ALPHA RELEASE</p><h2 id="vayu-download-title">Download Vayu?</h2><p class="vayu-download-copy">You are about to download the Vayu Alpha release ZIP from GitHub.</p><div class="vayu-download-file">Vayu-Alpha-Release-V01.zip</div><div class="vayu-download-actions"><button type="button" class="btn ghost" data-download-close>Cancel</button><a class="btn primary" data-download-confirm href="https://github.com/NotY215/Vayu/releases/download/V0.1-Alpha/Vayu-Alpha-Release-V01.zip">Download ZIP</a></div></section>';
    document.body.appendChild(root);
    const style=document.createElement('style');
    style.textContent='.vayu-download-overlay[hidden]{display:none!important}.vayu-download-overlay{position:fixed;inset:0;z-index:20000;display:grid;place-items:center;padding:22px}.vayu-download-backdrop{position:absolute;inset:0;background:rgba(2,7,16,.76);backdrop-filter:blur(10px)}.vayu-download-dialog{position:relative;width:min(440px,100%);padding:30px;border:1px solid rgba(145,220,255,.25);border-radius:22px;background:linear-gradient(145deg,rgba(20,38,67,.98),rgba(6,14,28,.98));box-shadow:0 35px 100px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.1);color:#f3f8ff;text-align:center}.vayu-download-x{position:absolute;right:13px;top:10px;border:0;background:transparent;color:#a9bfd5;font-size:26px;cursor:pointer}.vayu-download-mark{display:grid;place-items:center;width:54px;height:54px;margin:0 auto 16px;border:1px solid rgba(85,217,255,.35);border-radius:16px;background:rgba(85,217,255,.1);font-size:28px;color:#7de2ff}.vayu-download-eyebrow{font-size:.7rem;letter-spacing:.16em;color:#80dfff;font-weight:800}.vayu-download-dialog h2{margin:8px 0;font-size:1.65rem}.vayu-download-copy{color:#a9bfd5;line-height:1.6;font-size:.9rem}.vayu-download-file{margin:18px 0;padding:12px;border-radius:10px;border:1px solid rgba(180,220,255,.13);background:rgba(255,255,255,.04);font: .8rem monospace;overflow-wrap:anywhere}.vayu-download-actions{display:flex;justify-content:center;gap:10px;margin-top:20px}.vayu-download-actions .btn{text-decoration:none;cursor:pointer}';
    document.head.appendChild(style);

    root.addEventListener('click',e=>{if(e.target.closest('[data-download-close]')) root.hidden=true;});
    document.addEventListener('keydown',e=>{if(e.key==='Escape') root.hidden=true;});
    document.addEventListener('click',e=>{
      const btn=e.target.closest('[data-vayu-download]');
      if(!btn) return;
      e.preventDefault();
      root.hidden=false;
      const confirmLink=root.querySelector('[data-download-confirm]');
      confirmLink.focus();
    },true);
  }

  /* ---------- helpers ---------- */
  function phaseClass(p){
    const s = p.status || 'planned';
    if(s === 'completed') return 'done';
    if(s === 'working')   return 'active';
    if(s === 'vacation')  return 'vacation';
    return 'planned';
  }
  function markerClass(p){
    const s = p.status || 'planned';
    if(s === 'completed') return 'done';
    if(s === 'working')   return 'active';
    if(s === 'vacation')  return 'vacation';
    return 'planned';
  }
  function markerInner(p){
    const s = p.status || 'planned';
    if(s === 'completed') return '✓';
    if(s === 'working')   return '<span class="dev-dot"></span>';
    if(s === 'vacation')  return 'Ⅱ';
    return '';
  }
  function statusClass(p){
    const s = p.status || 'planned';
    if(s === 'completed') return 'done';
    if(s === 'working')   return 'dev';
    if(s === 'vacation')  return 'vacation';
    return 'planned';
  }
  function escapeHtml(s){
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function padPhaseId(id){
    const s = String(id);
    return s.length < 2 ? '0' + s : s;
  }
  function subDotClass(status){
    if(status === 'completed') return '';
    if(status === 'working')   return 'working';
    if(status === 'vacation')  return 'vacation';
    return 'planned';
  }

  function buildRoadmapTimeline(){
    const timeline = document.querySelector('.timeline, [data-timeline]');
    if(!timeline || !ROADMAP_DATA || !Array.isArray(ROADMAP_DATA.phases)) return;

    const phases = ROADMAP_DATA.phases;

    function renderSubphases(subs, open=false){
      if(!Array.isArray(subs) || !subs.length) return '';
      let html = '<div class="phase-subphases" data-subphases' + (open ? '' : ' hidden') + '><div class="phase-subphases-inner">';
      subs.forEach(sp => {
        const spStatus = sp.status || 'completed';
        html += '<div class="phase-subphase" data-sub-status="' + escapeHtml(spStatus) + '" id="roadmap-' + escapeHtml(sp.id) + '">' +
                  '<span class="phase-subphase-id">' + escapeHtml(sp.id) + '</span>' +
                  '<span class="phase-subphase-dot ' + subDotClass(spStatus) + '"></span>' +
                  '<span class="phase-subphase-copy"><span class="phase-subphase-name">' + escapeHtml(sp.name) + '</span>' +
                    '<span class="phase-subphase-status status-' + escapeHtml(spStatus === 'next' ? 'planned' : spStatus) + '">' + escapeHtml(sp.displayStatus || String(spStatus).toUpperCase()) + '</span>' +
                    (sp.description ? '<span class="phase-subphase-description">' + escapeHtml(sp.description) + '</span>' : '') +
                  '</span>' +
                '</div>';
      });
      html += '</div></div>';
      return html;
    }

    function renderRootPhase(rp){
      const hasSubs = Array.isArray(rp.subphases) && rp.subphases.length > 0;
      const open = rp.status === 'working';
      let html = '<div class="phase-root ' + phaseClass(rp) + (open ? ' subphases-open' : '') + '" data-root-phase="' + escapeHtml(rp.id) + '" id="roadmap-' + escapeHtml(rp.id) + '">';
      html += '<div class="phase-root-top">';
      html += '<span class="phase-root-number">' + escapeHtml(rp.id) + '</span>';
      html += '<span class="phase-status ' + statusClass(rp) + '">' + phaseStatusShort(rp) + '</span>';
      if(hasSubs){
        html += '<button class="phase-toggle root-toggle" type="button" data-phase-toggle aria-expanded="' + String(open) + '">' +
                  '<span class="phase-toggle-chevron">▾</span>' +
                  '<span class="phase-toggle-text">' + rp.subphases.length + ' subphase' + (rp.subphases.length === 1 ? '' : 's') + '</span>' +
                '</button>';
      }
      html += '</div>';
      html += '<h4>' + escapeHtml(rp.name) + '</h4>';
      if(rp.description) html += '<p>' + escapeHtml(rp.description) + '</p>';
      if(hasSubs) html += renderSubphases(rp.subphases, open);
      html += '</div>';
      return html;
    }

    let html = '';
    phases.forEach(p => {
      const hasRoots = Array.isArray(p.rootPhases) && p.rootPhases.length > 0;
      const hasSubs = Array.isArray(p.subphases) && p.subphases.length > 0;
      const subsCount = hasSubs ? p.subphases.length : 0;

      html += '<div class="phase ' + phaseClass(p) + ' reveal" data-phase="' + p.id + '" id="roadmap-phase-' + p.id + '">';
      html += '<div class="phase-marker ' + markerClass(p) + '">' + markerInner(p) + '</div>';
      html += '<div class="phase-main">';
      html += '<div class="phase-top">';
      html += '<span class="phase-number">' + padPhaseId(p.id) + '</span>';
      html += '<span class="phase-status ' + statusClass(p) + '">' + phaseStatusShort(p) + '</span>';
      if(hasSubs){
        html += '<button class="phase-toggle" type="button" data-phase-toggle aria-expanded="false">' +
                  '<span class="phase-toggle-chevron">▾</span>' +
                  '<span class="phase-toggle-text">' + subsCount + ' subphase' + (subsCount === 1 ? '' : 's') + '</span>' +
                '</button>';
      }
      html += '</div>';
      html += '<h3>' + escapeHtml(p.name) + '</h3>';
      if(p.description) html += '<p>' + escapeHtml(p.description) + '</p>';

      if(hasRoots){
        html += '<div class="phase-root-phases">';
        p.rootPhases.forEach(rp => { html += renderRootPhase(rp); });
        html += '</div>';
      } else if(hasSubs) {
        html += renderSubphases(p.subphases);
      }

      html += '</div></div>';
    });

    timeline.innerHTML = html;
    bindAccordions(timeline);
    runRevealObserver(timeline);

    const working = getWorkingPhase();
    if(working){
      const target = timeline.querySelector('#roadmap-phase-' + CSS.escape(String(working.id)));
      if(target) target.classList.add('working-target');
    }
  }

  function scrollRoadmapToWorking(){
    const page = currentPage();
    if(page !== 'roadmap') return;
    const working = getWorkingPhase();
    if(!working) return;
    const target = document.getElementById('roadmap-phase-' + working.id);
    if(!target) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 94);
    window.scrollTo({top, behavior: reduce ? 'auto' : 'smooth'});
  }

  function bindAccordions(timeline){
    timeline.querySelectorAll('[data-phase-toggle]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const root = btn.closest('.phase-root');
        const phaseEl = btn.closest('.phase');
        const owner = root || phaseEl;
        if(!owner) return;
        const body = owner.querySelector(':scope > .phase-subphases, .phase-main > .phase-subphases');
        if(!body) return;
        const isOpen = owner.classList.contains('subphases-open');
        if(isOpen){
          owner.classList.remove('subphases-open');
          body.hidden = true;
          btn.setAttribute('aria-expanded', 'false');
        } else {
          owner.classList.add('subphases-open');
          body.hidden = false;
          btn.setAttribute('aria-expanded', 'true');
        }
        if(window.VayuHaptics) window.VayuHaptics.fire('tap', btn);
      });
    });
  }

  function runRevealObserver(scope){
    if(!('IntersectionObserver' in window)){
      scope.querySelectorAll('.reveal').forEach(el => el.classList.add('show'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      for(const e of entries){
        if(e.isIntersecting){
          e.target.classList.add('show');
          io.unobserve(e.target);
        }
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    scope.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }

  function syncRoadmapTimeline(){
    if(!ROADMAP_DATA) return;
    const timeline = document.querySelector('.timeline, [data-timeline]');
    if(!timeline) return;
    buildRoadmapTimeline();
    
    if(window.VayuAnim && typeof window.VayuAnim.refreshScrollAnim === 'function'){
      window.VayuAnim.refreshScrollAnim();
    }
    setTimeout(scrollRoadmapToWorking, 80);
  }

  /* ============================================================
     PAGE + SLOT HELPERS
     ============================================================ */
  function currentPage(){
    let p = location.pathname.replace(/\.html$/, '').replace(/\/+$/, '');
    if(p === '' || p === '/index' || p === '/home') return 'home';
    const parts = p.split('/').filter(Boolean);
    return (parts[parts.length - 1] || 'home').toLowerCase();
  }

  function isBareGamePage(page){
    return page === 'flappybird';
  }

  function ensureSlot(id, position){
    let slot = document.getElementById(id);
    if(slot) return slot;
    slot = document.createElement('div');
    slot.id = id;
    if(position === 'before-main'){
      const main = document.querySelector('main');
      if(main && main.parentNode) main.parentNode.insertBefore(slot, main);
      else document.body.insertBefore(slot, document.body.firstChild);
    } else {
      document.body.appendChild(slot);
    }
    return slot;
  }

  function injectChrome(){
    if(isBareGamePage(currentPage())) return;

    ensureSlot('slot-nav', 'before-main').innerHTML = NAV_HTML;
    ensureSlot('slot-footer', 'end').innerHTML = FOOTER_HTML;
    ensureSlot('slot-modal-examples', 'end').innerHTML = MODAL_EXAMPLES_HTML;
    ensureSlot('slot-modal-github', 'end').innerHTML = MODAL_GITHUB_HTML;

    if(!document.querySelector('[data-drawer]')){
      const wrap = document.createElement('div');
      wrap.innerHTML = DRAWER_HTML;
      const main = document.body.querySelector('main');
      const backdrop = wrap.firstElementChild;
      const drawer   = wrap.firstElementChild.nextElementSibling;
      if(main){
        document.body.insertBefore(backdrop, main);
        document.body.insertBefore(drawer, main);
      } else {
        document.body.appendChild(backdrop);
        document.body.appendChild(drawer);
      }
    }
  }

  function setActiveNav(){
    if(isBareGamePage(currentPage())) return;
    let page = currentPage();
    if(page === 'features' || page === 'feature') page = 'syntax';
    if(page === 'compare' || page === 'comparison') page = 'speed';
    if(page === 'developer') page = 'github';
    if(page === 'games') page = 'home';
    document.querySelectorAll('.navlinks a[data-nav]').forEach(a => {
      const active = a.dataset.nav === page;
      a.hidden = active;
      a.classList.toggle('active', active);
      if(active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.querySelectorAll('.nav-drawer-link[data-nav]').forEach(a => {
      const active = a.dataset.nav === page;
      a.classList.toggle('active', active);
      if(active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function initDrawer(){
    const burger = document.querySelector('[data-hamburger]');
    const drawer = document.querySelector('[data-drawer]');
    const backdrop = document.querySelector('[data-drawer-backdrop]');
    const closeBtn = document.querySelector('[data-drawer-close]');
    if(!burger || !drawer || !backdrop) return;
    let open = false;
    function setOpen(next){
      open = next;
      drawer.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      burger.classList.toggle('active', open);
      burger.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('nav-drawer-open', open);
    }
    burger.addEventListener('click', (e) => { e.preventDefault(); setOpen(!open); });
    backdrop.addEventListener('click', () => setOpen(false));
    if(closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
    drawer.querySelectorAll('.nav-drawer-link').forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => { if(e.key === 'Escape' && open) setOpen(false); });
  }

  function initHardRefresh(){
    document.querySelectorAll('[data-hard-refresh]').forEach(btn => {
      if(btn.dataset.hrBound) return;
      btn.dataset.hrBound = '1';
      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        if(btn.classList.contains('refreshing')) return;
        btn.classList.add('refreshing');

        const drawer = document.querySelector('[data-drawer]');
        if(drawer && drawer.classList.contains('open')){
          drawer.classList.remove('open');
          const bd = document.querySelector('[data-drawer-backdrop]');
          if(bd) bd.classList.remove('open');
          const bg = document.querySelector('[data-hamburger]');
          if(bg){ bg.classList.remove('active'); bg.setAttribute('aria-expanded', 'false'); }
          document.body.classList.remove('nav-drawer-open');
        }

        if(window.VayuHaptics) window.VayuHaptics.fire('medium', btn);

        const preserved = {};
        ['vayu-game-flappy-score','vayu-game-data-flappy'].forEach(k => {
          try {
            const v = localStorage.getItem(k);
            if(v !== null) preserved[k] = v;
          } catch(_) {}
        });

        try { if(window.caches){ const keys = await caches.keys(); await Promise.all(keys.map(k => caches.delete(k))); } } catch(_) {}
        try { if(navigator.serviceWorker){ const regs = await navigator.serviceWorker.getRegistrations(); await Promise.all(regs.map(r => r.unregister())); } } catch(_) {}
        try { sessionStorage.clear(); } catch(_) {}
        try { localStorage.clear(); } catch(_) {}
        try {
          if(window.indexedDB && indexedDB.databases){
            const dbs = await indexedDB.databases();
            await Promise.all(dbs.map(db => {
              if(!db.name) return Promise.resolve();
              return new Promise(res => {
                const req = indexedDB.deleteDatabase(db.name);
                req.onsuccess = req.onerror = req.onblocked = () => res();
              });
            }));
          }
        } catch(_) {}

        Object.keys(preserved).forEach(k => {
          try { localStorage.setItem(k, preserved[k]); } catch(_) {}
        });

        const url = location.pathname + '?_hr=' + Date.now();
        setTimeout(() => { location.replace(url); }, 400);
      });
    });
  }

  function initExamplesModal(){
    const openBtn = document.getElementById('openExamples');
    const modal = document.getElementById('examplesModal');
    if(!modal) return;
    let inited = false;
    function openModal(){
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if(!inited){
        inited = true;
        if(window.VayuExamples && typeof window.VayuExamples.init === 'function'){
          window.VayuExamples.init();
        }
      }
      setTimeout(() => {
        const closeBtn = modal.querySelector('.lfm-close, .modal-close');
        if(closeBtn) closeBtn.focus();
      }, 60);
    }
    function closeModal(){
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
    if(openBtn) openBtn.addEventListener('click', openModal);
    modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
    document.addEventListener('keydown', (e) => {
      if(e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
    window.VayuOpenExamples = openModal;
  }

  function loadScript(src){
    return new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-vayu-src="' + src + '"]');
      if(existing){
        if(existing.dataset.loaded === '1') return resolve();
        existing.addEventListener('load', () => resolve());
        existing.addEventListener('error', () => reject(new Error('Failed: ' + src)));
        return;
      }
      const s = document.createElement('script');
      s.src = src;
      s.dataset.vayuSrc = src;
      s.onload = () => { s.dataset.loaded = '1'; resolve(); };
      s.onerror = () => reject(new Error('Failed: ' + src));
      document.body.appendChild(s);
    });
  }



  async function boot(){
    const page = currentPage();
    const bareGame = isBareGamePage(page);

    injectChrome();
    setActiveNav();
    initDrawer();
    initHardRefresh();
    initDownloadModal();

    const loadingEl = document.getElementById('vayu-loading');

    try {
      await loadRoadmapData();
      applyPhaseBindings();

      await loadScript('/js/haptics.js');

      if(!bareGame){
        await loadScript('/animation.js');
        if(window.VayuAnim && typeof window.VayuAnim.boot === 'function'){
          window.VayuAnim.boot();
        }
      }

      if(!bareGame){
        await loadScript('/js/markdown.js');
        await loadScript('/js/mermaid.js');
        await loadScript('/js/outputs.js');
        await loadScript('/js/Live_output.js?v=20260926-livefix3');
        await loadScript('/js/run-animation.js');
        await loadScript('/js/examples.js');
        await loadScript('/js/filemanager.js');
        await loadScript('/js/page-transition.js');
        await loadScript('/js/glass-ui.js');
        initExamplesModal();
      }

      if(page === 'home')   await loadScript('/js/github-stats.js');
  
      if(page === 'github'){
        await loadScript('/js/explorer.js');
        if(window.VayuExplorer) window.VayuExplorer.init('vayu-explorer');
      }

      if(page === 'roadmap') syncRoadmapTimeline();

      if(page === 'flappybird'){
        await loadScript('/js/game-token.js');
        await loadScript('/js/flappybird.js');
      }

      applyPhaseBindings();

      const refresh = () => {
        if(window.VayuAnim && typeof window.VayuAnim.refreshScrollAnim === 'function'){
          window.VayuAnim.refreshScrollAnim();
        }
      };
      refresh();
      setTimeout(refresh, 150);
      setTimeout(refresh, 500);
    } catch(err){
      console.error('[Vayu layout]', err);
    }

    if(loadingEl){
      loadingEl.classList.add('hide');
      setTimeout(() => { if(loadingEl.parentNode) loadingEl.remove(); }, 500);
    }
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();


/* === DELUXE HOLIDAY EXPERIENCE: trees, Santa, gifts, snow, fireworks + opt-in bells === */
(function(){
  'use strict';
  var endAt = Date.parse('2027-01-02T00:00:00+05:30');
  if (Date.now() >= endAt || document.getElementById('holiday-deluxe-layer')) return;

  function boot(){
    if (!document.body || Date.now() >= endAt || document.getElementById('holiday-deluxe-layer')) return;
    var style = document.createElement('style');
    style.id = 'holiday-deluxe-style';
    style.textContent = [
      'body.holiday-party-theme{--holiday-gold:#ffd166;--holiday-red:#ff617d;--holiday-green:#49d69a;}',
      '#holiday-deluxe-layer{position:fixed;inset:0;z-index:26;pointer-events:none;overflow:hidden;isolation:isolate;}',
      '#holiday-deluxe-layer .holiday-lights{position:absolute;top:0;left:0;width:100%;height:34px;opacity:.95;background:radial-gradient(circle at 4% 13px,#ffdf70 0 4px,transparent 5px),radial-gradient(circle at 12% 17px,#ff6b8a 0 4px,transparent 5px),radial-gradient(circle at 20% 12px,#72e7ff 0 4px,transparent 5px),radial-gradient(circle at 28% 17px,#8cf0b4 0 4px,transparent 5px),radial-gradient(circle at 36% 12px,#ffdf70 0 4px,transparent 5px),radial-gradient(circle at 44% 17px,#ff6b8a 0 4px,transparent 5px),radial-gradient(circle at 52% 12px,#72e7ff 0 4px,transparent 5px),radial-gradient(circle at 60% 17px,#8cf0b4 0 4px,transparent 5px),radial-gradient(circle at 68% 12px,#ffdf70 0 4px,transparent 5px),radial-gradient(circle at 76% 17px,#ff6b8a 0 4px,transparent 5px),radial-gradient(circle at 84% 12px,#72e7ff 0 4px,transparent 5px),radial-gradient(circle at 92% 17px,#8cf0b4 0 4px,transparent 5px),linear-gradient(175deg,transparent 0 8px,rgba(220,235,255,.35) 9px 10px,transparent 11px);filter:drop-shadow(0 0 5px #ffd166);animation:holiday-twinkle 2s ease-in-out infinite alternate;}',
      '#holiday-deluxe-layer .holiday-tree{position:absolute;bottom:-12px;width:clamp(78px,10vw,138px);height:auto;max-height:25vh;object-fit:contain;filter:drop-shadow(0 0 16px rgba(255,205,100,.5));opacity:.92;}',
      '#holiday-deluxe-layer .holiday-tree.left{left:8px;}#holiday-deluxe-layer .holiday-tree.right{right:8px;transform:scaleX(-1);}',
      '#holiday-deluxe-layer .holiday-santa{position:absolute;top:54px;left:-130px;font-size:clamp(38px,5vw,64px);white-space:nowrap;filter:drop-shadow(0 5px 12px rgba(255,210,130,.4));animation:holiday-santa-flight 27s linear infinite;}',
      '#holiday-deluxe-layer .holiday-santa span{display:inline-block;animation:holiday-bob 1.8s ease-in-out infinite;}',
      '#holiday-deluxe-layer .holiday-sticker{position:absolute;font-size:clamp(25px,3.2vw,42px);filter:drop-shadow(0 4px 12px rgba(0,0,0,.25));animation:holiday-float 4s ease-in-out infinite;}',
      '#holiday-deluxe-layer .holiday-sticker.bell{top:48px;left:3%;}#holiday-deluxe-layer .holiday-sticker.gift{top:46px;right:3%;animation-delay:-1.7s;}',
      '#holiday-deluxe-layer .holiday-sticker.candy{bottom:19%;left:2%;animation-delay:-2.4s;}#holiday-deluxe-layer .holiday-sticker.star{bottom:20%;right:2%;animation-delay:-.8s;}',
      '#holiday-deluxe-layer .holiday-snow{position:absolute;inset:0;opacity:.24;background-image:radial-gradient(2px 2px at 20px 30px,#fff 98%,transparent),radial-gradient(2px 2px at 100px 80px,#fff 98%,transparent),radial-gradient(1.5px 1.5px at 180px 150px,#fff 98%,transparent),radial-gradient(2px 2px at 260px 45px,#fff 98%,transparent);background-size:300px 220px;animation:holiday-snowfall 16s linear infinite;}',
      '#holiday-deluxe-layer canvas{position:absolute;inset:0;width:100%;height:100%;}',
      '#holiday-audio-toggle{position:fixed;right:18px;bottom:18px;z-index:1200;pointer-events:auto;border:1px solid rgba(255,218,130,.55);border-radius:999px;padding:11px 15px;background:linear-gradient(135deg,rgba(23,91,65,.96),rgba(111,35,58,.96));color:#fff7dc;font:700 13px/1.2 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.32),0 0 20px rgba(255,205,100,.18);cursor:pointer;backdrop-filter:blur(12px);}',
      '#holiday-audio-toggle:hover{transform:translateY(-2px);box-shadow:0 10px 34px rgba(255,205,100,.25);}',
      '#holiday-audio-credit{position:fixed;right:18px;bottom:62px;z-index:1200;color:#fff2cf;background:rgba(8,15,24,.86);padding:5px 8px;border-radius:7px;font:10px/1.4 system-ui,sans-serif;pointer-events:none;}',
      '#holiday-welcome{position:relative;z-index:2;text-align:center;padding:9px 14px;background:linear-gradient(90deg,rgba(91,20,43,.97),rgba(15,91,65,.97),rgba(91,20,43,.97));color:#fff1cb;border-bottom:1px solid rgba(255,218,130,.35);font:700 13px/1.45 system-ui,sans-serif;letter-spacing:.04em;text-shadow:0 1px 10px rgba(255,220,150,.3);}',
      '@keyframes holiday-twinkle{from{opacity:.62;filter:drop-shadow(0 0 3px #ffd166)}to{opacity:1;filter:drop-shadow(0 0 10px #ffd166)}}',
      '@keyframes holiday-santa-flight{0%{transform:translateX(0)}100%{transform:translateX(calc(100vw + 280px))}}',
      '@keyframes holiday-bob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-8px) rotate(3deg)}}',
      '@keyframes holiday-float{0%,100%{transform:translateY(0) rotate(-7deg)}50%{transform:translateY(-13px) rotate(8deg)}}',
      '@keyframes holiday-snowfall{from{background-position:0 -220px,80px -220px,160px -220px,240px -220px}to{background-position:0 900px,80px 900px,160px 900px,240px 900px}}',
      '@media(max-width:700px){#holiday-deluxe-layer .holiday-tree{width:76px;opacity:.7}#holiday-deluxe-layer .holiday-sticker.candy,#holiday-deluxe-layer .holiday-sticker.star{display:none}#holiday-audio-toggle{right:10px;bottom:10px;padding:9px 12px}}',
      '@media(prefers-reduced-motion:reduce){#holiday-deluxe-layer *,#holiday-audio-toggle{animation:none!important;transition:none!important}}'
    ].join('');
    document.head.appendChild(style);

    var layer = document.createElement('div');
    layer.id = 'holiday-deluxe-layer';
    layer.setAttribute('aria-hidden','true');
    layer.innerHTML = '<div class="holiday-lights"></div><div class="holiday-snow"></div><div class="holiday-santa"><span>🎅 🛷 🦌</span></div><div class="holiday-sticker bell">🔔</div><div class="holiday-sticker gift">🎁</div><div class="holiday-sticker candy">🍬</div><div class="holiday-sticker star">⭐</div><img class="holiday-tree left" alt="" src="https://commons.wikimedia.org/wiki/Special:FilePath/500px-Xmas_tree_animated.gif"><img class="holiday-tree right" alt="" src="https://commons.wikimedia.org/wiki/Special:FilePath/500px-Xmas_tree_animated.gif"><canvas id="holiday-fireworks"></canvas>';
    document.body.appendChild(layer);

    var banner = document.createElement('div');
    banner.id = 'holiday-welcome';
    banner.textContent = '🎄 ✨ SEASON OF CELEBRATION · MERRY CHRISTMAS & HAPPY NEW YEAR · SPREAD THE JOY ✨ 🎁';
    document.body.insertBefore(banner,document.body.firstChild);

    var sound = document.createElement('audio');
    sound.id = 'holiday-jingle-audio';
    sound.preload = 'none';
    sound.loop = true;
    sound.src = 'https://commons.wikimedia.org/wiki/Special:FilePath/WWS_Santa8217sToyfactory.ogg';
    document.body.appendChild(sound);
    var soundButton = document.createElement('button');
    soundButton.id = 'holiday-audio-toggle';
    soundButton.type = 'button';
    soundButton.textContent = '🔔 Enable jingle bells';
    soundButton.setAttribute('aria-pressed','false');
    soundButton.title = 'Play or pause the Wikimedia Commons Christmas bell recording';
    document.body.appendChild(soundButton);
    var credit = document.createElement('div');
    credit.id = 'holiday-audio-credit';
    credit.textContent = 'Audio: Work With Sounds / La Fonderie · CC BY 4.0';
    document.body.appendChild(credit);
    soundButton.addEventListener('click',function(){
      if(sound.paused){
        sound.play().then(function(){soundButton.textContent='🔕 Turn bells off';soundButton.setAttribute('aria-pressed','true');})
          .catch(function(){soundButton.textContent='🔔 Tap to retry bells';});
      }else{sound.pause();soundButton.textContent='🔔 Enable jingle bells';soundButton.setAttribute('aria-pressed','false');}
    });

    var canvas=document.getElementById('holiday-fireworks');
    var ctx=canvas.getContext('2d');
    var w=0,h=0,dpr=1,bursts=[],lastLaunch=0,raf=0;
    var reduced=window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function resize(){dpr=Math.min(window.devicePixelRatio||1,1.5);w=window.innerWidth;h=window.innerHeight;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);}
    function launch(now){
      var x=w*(.12+Math.random()*.76), target=h*(.12+Math.random()*.43);
      bursts.push({x:x,y:h+10,tx:x+(Math.random()-.5)*70,ty:target,age:0,phase:'rise',particles:[],hue:Math.floor(Math.random()*360)});
    }
    function frame(now){
      if(Date.now()>=endAt){cleanup();return;}
      ctx.clearRect(0,0,w,h);
      if(now-lastLaunch>1450){launch(now);lastLaunch=now;}
      for(var i=bursts.length-1;i>=0;i--){
        var b=bursts[i];
        if(b.phase==='rise'){
          b.x+=(b.tx-b.x)*.035;b.y+=(b.ty-b.y)*.055;b.age++;
          ctx.beginPath();ctx.moveTo(b.x,b.y+18);ctx.lineTo(b.x,b.y+38);ctx.strokeStyle='rgba(255,225,170,.8)';ctx.lineWidth=2;ctx.stroke();
          if(b.age>34){b.phase='burst';for(var j=0;j<34;j++){var a=Math.PI*2*j/34+(Math.random()-.5)*.16;var speed=1.1+Math.random()*3.1;b.particles.push({x:b.x,y:b.y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:38+Math.random()*22,max:60,size:1+Math.random()*2.2});}}
        }else{
          for(var k=b.particles.length-1;k>=0;k--){var p=b.particles[k];p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.99;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle='hsl('+b.hue+',100%,68%)';ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();if(p.life<=0)b.particles.splice(k,1);}
          ctx.globalAlpha=1;
          if(!b.particles.length)bursts.splice(i,1);
        }
      }
      raf=requestAnimationFrame(frame);
    }
    function cleanup(){
      cancelAnimationFrame(raf);sound.pause();sound.removeAttribute('src');sound.load();
      layer.remove();banner.remove();soundButton.remove();credit.remove();style.remove();
      document.body.classList.remove('holiday-party-theme');
    }
    resize();window.addEventListener('resize',resize,{passive:true});
    if(!reduced)raf=requestAnimationFrame(frame);
    window.setTimeout(cleanup,Math.max(0,endAt-Date.now()));
    window.addEventListener('pagehide',function(){cancelAnimationFrame(raf);sound.pause();},{once:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();


/* Add a freely licensed animated Santa sleigh rider from Wikimedia Commons. */
(function(){
  function addSanta(){
    var host=document.querySelector('#holiday-deluxe-layer .holiday-santa span');
    if(!host || host.querySelector('.holiday-santa-art')) return;
    var img=document.createElement('img');
    img.className='holiday-santa-art';
    img.src='https://commons.wikimedia.org/wiki/Special:FilePath/Santa_on_reindeer.gif';
    img.alt='';
    img.width=64;img.height=78;
    img.loading='eager';
    img.style.cssText='width:64px;height:78px;object-fit:contain;vertical-align:middle;filter:drop-shadow(0 4px 10px rgba(255,210,130,.45));';
    host.insertBefore(img,host.firstChild);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addSanta,{once:true});else addSanta();
})();


/* MyInstants visitor-triggered soundboard: the two requested original sound buttons. */
(function(){
  function mountMyInstantsSoundboard(){
    if(!document.body || document.getElementById('holiday-myinstants-launcher')) return;
    var legacy=document.getElementById('holiday-audio-toggle');
    var legacyAudio=document.getElementById('holiday-jingle-audio');
    var legacyCredit=document.getElementById('holiday-audio-credit');
    if(legacy) legacy.remove();
    if(legacyAudio){legacy.pause();legacy.remove();}
    if(legacyCredit) legacyCredit.remove();

    var launcher=document.createElement('button');
    launcher.id='holiday-myinstants-launcher';
    launcher.type='button';
    launcher.textContent='🔊 Christmas sounds';
    launcher.setAttribute('aria-expanded','false');
    launcher.style.cssText='position:fixed;right:18px;bottom:18px;z-index:1300;border:1px solid rgba(255,218,130,.65);border-radius:999px;padding:12px 17px;background:linear-gradient(135deg,#175b41,#6f233a);color:#fff7dc;font:700 13px system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.32),0 0 20px rgba(255,205,100,.2);cursor:pointer;';

    var panel=document.createElement('section');
    panel.id='holiday-myinstants-panel';
    panel.hidden=true;
    panel.setAttribute('aria-label','Christmas sound buttons');
    panel.style.cssText='position:fixed;right:18px;bottom:70px;z-index:1300;width:min(290px,calc(100vw - 28px));padding:14px;border:1px solid rgba(255,218,130,.5);border-radius:16px;background:rgba(13,22,29,.97);color:#fff4d6;box-shadow:0 14px 42px rgba(0,0,0,.42);backdrop-filter:blur(14px);font:13px/1.4 system-ui,sans-serif;';
    panel.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px"><strong>🎄 Christmas soundboard</strong><button type="button" id="holiday-myinstants-close" aria-label="Close soundboard" style="border:0;background:transparent;color:#fff;font-size:20px;cursor:pointer">×</button></div><div style="display:flex;gap:12px;justify-content:space-around;align-items:flex-start;flex-wrap:wrap"><div style="width:116px;text-align:center"><div style="font-weight:700;margin-bottom:4px">🔔 Bells</div><iframe title="Christmas bells sound button" src="https://www.myinstants.com/instant/christmas-bells-91179/embed/" width="110" height="200" frameborder="0" scrolling="no" loading="lazy" allow="autoplay"></iframe></div><div style="width:116px;text-align:center"><div style="font-weight:700;margin-bottom:4px">🎅 Santa says</div><iframe title="Ho ho ho Merry Christmas sound button" src="https://www.myinstants.com/instant/ho-ho-ho-merry-christmas-83131/embed/" width="110" height="200" frameborder="0" scrolling="no" loading="lazy" allow="autoplay"></iframe></div></div><div style="font-size:10px;opacity:.72;text-align:center;margin-top:8px">Sounds play only when you press their buttons. Sound buttons hosted by MyInstants.</div>';

    document.body.appendChild(panel);
    document.body.appendChild(launcher);
    function toggle(force){
      var open=typeof force==='boolean'?force:panel.hidden;
      panel.hidden=!open;
      launcher.setAttribute('aria-expanded',String(open));
      launcher.textContent=open?'🔊 Close soundboard':'🔊 Christmas sounds';
    }
    launcher.addEventListener('click',function(){toggle();});
    panel.querySelector('#holiday-myinstants-close').addEventListener('click',function(){toggle(false);});
    var expiry=Date.parse('2027-01-02T00:00:00+05:30');
    window.setTimeout(function(){panel.remove();launcher.remove();},Math.max(0,expiry-Date.now()));
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountMyInstantsSoundboard,{once:true});
  else mountMyInstantsSoundboard();
})();



/* New Year 2027 theme: remove all Christmas/Santa/soundboard UI and mount interactive fireworks. */
(function(){
  function mountNewYearTheme(){
    if(!document.body || document.getElementById('newyear-2027-layer')) return;
    [
      'holiday-deluxe-layer','holiday-welcome','holiday-audio-toggle',
      'holiday-jingle-audio','holiday-audio-credit','holiday-myinstants-launcher',
      'holiday-myinstants-panel'
    ].forEach(function(id){
      var node=document.getElementById(id);
      if(node){if(node.pause)node.pause();node.remove();}
    });
    document.querySelectorAll('style').forEach(function(node){
      if(node.textContent && (node.textContent.indexOf('holiday-deluxe-layer')!==-1 ||
          node.textContent.indexOf('holiday-welcome')!==-1)) node.remove();
    });
    document.body.classList.remove('holiday-party-theme');

    var expiry=Date.parse('2027-01-02T00:00:00+05:30');
    if(Date.now()>=expiry) return;

    var style=document.createElement('style');
    style.id='newyear-2027-style';
    style.textContent=
      '#newyear-2027-layer{position:fixed;inset:0;z-index:1200;pointer-events:none;overflow:hidden;font-family:system-ui,sans-serif}' +
      '#newyear-2027-canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}' +
      '#newyear-2027-banner{position:fixed;z-index:1201;top:12px;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 24px);box-sizing:border-box;padding:11px 20px;border:1px solid rgba(255,220,140,.7);border-radius:18px;background:linear-gradient(110deg,rgba(10,24,55,.94),rgba(55,20,78,.94),rgba(10,48,65,.94));color:#fff5cf;text-align:center;font-size:clamp(12px,2vw,16px);font-weight:800;letter-spacing:.06em;box-shadow:0 8px 35px rgba(0,0,0,.3),0 0 25px rgba(255,205,90,.2);backdrop-filter:blur(10px);pointer-events:none}' +
      '#newyear-2027-banner .ny-year{color:#ffd36d;text-shadow:0 0 15px rgba(255,211,109,.65)}' +
      '#newyear-2027-controls{position:fixed;z-index:1202;right:16px;bottom:16px;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;pointer-events:auto}' +
      '#newyear-2027-controls button{border:1px solid rgba(255,220,140,.72);border-radius:999px;padding:11px 15px;background:linear-gradient(135deg,#152c58,#54235e);color:#fff6d9;font:700 12px system-ui,sans-serif;box-shadow:0 7px 24px rgba(0,0,0,.32);cursor:pointer;backdrop-filter:blur(10px)}' +
      '#newyear-2027-controls button:focus-visible{outline:3px solid #ffe28a;outline-offset:3px}' +
      '#newyear-2027-caption{position:fixed;z-index:1201;left:16px;bottom:18px;color:#fff1c7;font:700 11px system-ui,sans-serif;text-shadow:0 2px 8px #000;pointer-events:none}' +
      '@media(max-width:600px){#newyear-2027-banner{top:8px;padding:9px 12px;letter-spacing:.02em}#newyear-2027-controls{right:10px;bottom:10px;left:10px;justify-content:center}#newyear-2027-controls button{padding:10px 12px}#newyear-2027-caption{display:none}}' +
      '@media(prefers-reduced-motion:reduce){#newyear-2027-layer *{animation:none!important;transition:none!important}}';
    document.head.appendChild(style);

    var layer=document.createElement('div');
    layer.id='newyear-2027-layer';
    layer.setAttribute('aria-hidden','true');
    layer.innerHTML='<canvas id="newyear-2027-canvas"></canvas>';
    document.body.appendChild(layer);

    var banner=document.createElement('div');
    banner.id='newyear-2027-banner';
    banner.innerHTML='✨ WELCOME <span class="ny-year">2027</span> · NEW YEAR, NEW BEGINNINGS · LET THE SKY SHINE ✨';
    document.body.appendChild(banner);

    var controls=document.createElement('div');
    controls.id='newyear-2027-controls';
    controls.innerHTML='<button type="button" id="newyear-launch">🎆 Launch fireworks</button><button type="button" id="newyear-style">Design: Starburst ✦</button>';
    document.body.appendChild(controls);

    var caption=document.createElement('div');
    caption.id='newyear-2027-caption';
    caption.textContent='Tap “Launch fireworks” to create your own display';
    document.body.appendChild(caption);

    var canvas=document.getElementById('newyear-2027-canvas');
    var ctx=canvas.getContext('2d');
    var w=0,h=0,dpr=1,bursts=[],raf=0,lastAuto=0,styleIndex=0;
    var reduced=!!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var styles=['Starburst ✦','Golden ring ◎','Spiral galaxy ✧'];
    function resize(){
      dpr=Math.min(window.devicePixelRatio||1,1.5);
      w=window.innerWidth;h=window.innerHeight;
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    function launch(x,y,kind){
      var hue=[45,190,285,335,125][Math.floor(Math.random()*5)];
      var count=kind===1?56:kind===2?72:48;
      var particles=[];
      for(var i=0;i<count;i++){
        var angle=(Math.PI*2*i/count)+(Math.random()-.5)*.08;
        var speed=kind===1?2.25:kind===2?1.15+(i/count)*2.5:1.4+Math.random()*2.6;
        if(kind===0 && i%2===0)speed*=.55;
        if(kind===2)angle+=i*.035;
        particles.push({x:x,y:y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,
          life:48+Math.random()*28,max:76,size:1.2+Math.random()*2.2,
          hue:hue+(Math.random()*28-14),twinkle:Math.random()>.55});
      }
      bursts.push({x:x,y:y,particles:particles,ring:kind===1,age:0});
      if(reduced){
        ctx.save();
        particles.forEach(function(p){ctx.fillStyle='hsl('+p.hue+',100%,70%)';ctx.beginPath();ctx.arc(x+Math.cos(Math.atan2(p.vy,p.vx))*35,y+Math.sin(Math.atan2(p.vy,p.vx))*35,2,0,Math.PI*2);ctx.fill();});
        ctx.restore();
        window.setTimeout(function(){ctx.clearRect(0,0,w,h);},900);
      }
    }
    function frame(now){
      if(Date.now()>=expiry){cleanup();return;}
      ctx.clearRect(0,0,w,h);
      if(now-lastAuto>1850){
        launch(w*(.12+Math.random()*.76),h*(.16+Math.random()*.48),Math.floor(Math.random()*3));
        lastAuto=now;
      }
      for(var i=bursts.length-1;i>=0;i--){
        var b=bursts[i];b.age++;
        if(b.ring){
          ctx.beginPath();ctx.arc(b.x,b.y,Math.min(80,b.age*2.2),0,Math.PI*2);
          ctx.strokeStyle='rgba(255,220,120,'+Math.max(0,1-b.age/36)+')';ctx.lineWidth=2;ctx.stroke();
        }
        for(var j=b.particles.length-1;j>=0;j--){
          var p=b.particles[j];p.x+=p.vx;p.y+=p.vy;p.vy+=.018;p.vx*=.988;p.life--;
          var alpha=Math.max(0,p.life/p.max);
          ctx.globalAlpha=alpha;
          ctx.fillStyle='hsl('+p.hue+',100%,'+(p.twinkle?'76%':'62%')+')';
          ctx.beginPath();ctx.arc(p.x,p.y,p.size*(p.twinkle?(p.life%8<4?1.5:0.75):1),0,Math.PI*2);ctx.fill();
          if(p.life<=0)b.particles.splice(j,1);
        }
        ctx.globalAlpha=1;
        if(!b.particles.length)bursts.splice(i,1);
      }
      raf=requestAnimationFrame(frame);
    }
    function cleanup(){
      cancelAnimationFrame(raf);
      layer.remove();banner.remove();controls.remove();caption.remove();style.remove();
    }
    document.getElementById('newyear-launch').addEventListener('click',function(){
      launch(w*(.2+Math.random()*.6),h*(.18+Math.random()*.48),styleIndex);
    });
    document.getElementById('newyear-style').addEventListener('click',function(){
      styleIndex=(styleIndex+1)%styles.length;
      this.textContent='Design: '+styles[styleIndex];
      caption.textContent='Selected '+styles[styleIndex]+' · press Launch fireworks';
    });
    resize();
    window.addEventListener('resize',resize,{passive:true});
    if(!reduced)raf=requestAnimationFrame(frame);
    else caption.textContent='Reduced-motion mode · launch a static fireworks design';
    window.setTimeout(cleanup,Math.max(0,expiry-Date.now()));
    window.addEventListener('pagehide',function(){cancelAnimationFrame(raf);},{once:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountNewYearTheme,{once:true});
  else mountNewYearTheme();
})();
