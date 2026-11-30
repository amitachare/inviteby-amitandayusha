/* ==========================================================================
   CONFIG — edit this block to personalise the invitation
   ========================================================================== */
const CONFIG = {
  eventStart: '2027-02-28T12:26:00+05:30',   // Lagna muhurta
  eventEnd:   '2027-02-28T15:30:00+05:30',
  title:      'Amit & Ayusha — Wedding (Lagna)',
  details:    'Lagna (Antarpat, Mangalashtaka & Saptapadi) at 12:26 PM. With love, Achare & Mohite Family.',
  venue:      'Madhav Banquet Hall',
  address:    'Kalyan, Maharashtra',

  /* Halad Chadavane — fill these in when finalised; the card on the page updates automatically. */
  halad: { when: '', venue: '' },        // e.g. when: 'SAT, 20 FEB 2027 · 5:00 PM', venue: 'Venue name, City'

  /* Photos live in /images. Replace the files (keep the names) or change the paths here. */
  photos: {
    arch:   'images/couple1.jpg',
    circle: 'images/couple2.jpg',
    now:    'images/couple3.jpg',
    then:   'images/then.jpg',
    band:   'images/sunrise.jpg',
    garland: Array.from({length:10}, (_, i) => `images/couple${i+1}.jpg`),
    album:   Array.from({length:10}, (_, i) => `images/couple${i+1}.jpg`)
  }
};

const $  = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const clamp = (v,a,b) => Math.min(b, Math.max(a,v));
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FULL_ADDR = `${CONFIG.venue}, ${CONFIG.address}`;
(function halad(){ const h = CONFIG.halad || {}; if (h.when) document.getElementById('haladTime').textContent = h.when; if (h.venue) document.getElementById('haladVenue').textContent = h.venue; })();

/* ==========================================================================
   PLACEHOLDER PHOTO GENERATOR  (inline SVG data-URIs: zero network, zero 404s)
   ========================================================================== */
const PH = (() => {
  const rnd = seed => { let s = (seed*2654435761)%2147483647 || 1; return () => (s = s*16807 % 2147483647)/2147483647; };
  const uri = svg => 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  const PAL = [
    ['#3b1a2b','#1a0a13','#e8a06a','#2c2c34','#f0d9c8','#e9b99a','#2a1a1a'],
    ['#4a2a3c','#22101a','#f3c982','#7a1442','#fbe7d6','#d9a07f','#1d1414'],
    ['#2d3547','#12151f','#9fb8ff','#e9e4dc','#f7e6d8','#e0ab8d','#241a1a'],
    ['#523023','#1c0f0a','#ffb255','#3a2a22','#f6dcc4','#dba583','#20140f'],
    ['#3a2b45','#150d1c','#ffd28a','#d9d3cb','#fbe3d3','#e3b090','#1b1218'],
    ['#27403f','#0d1a19','#a3e0c8','#8a1c4a','#f4ddc9','#d9a283','#1a1414'],
    ['#5a2540','#220c18','#ffbf80','#1f1f26','#f8e2d0','#e2aa8c','#190f12'],
    ['#2a2f4a','#0f1120','#ffd9a0','#f3efe8','#f9e5d6','#e5b293','#221819'],
  ];
  function couple(seed, kids=false){
    const r = rnd(seed+7), p = PAL[seed % PAL.length];
    let bokeh=''; for(let i=0;i<18;i++) bokeh+=`<circle cx="${r()*400|0}" cy="${r()*330|0}" r="${6+r()*28|0}" fill="${p[2]}" opacity="${(.06+r()*.22).toFixed(2)}"/>`;
    const s = kids ? .72 : 1, ty = kids ? 130 : 0;
    const body = `
      <g transform="translate(0 ${ty}) scale(${s}) ${kids?'translate(56 0)':''}">
        <!-- her -->
        <path d="M205 500C205 400 232 352 292 346 350 352 392 400 392 500Z" fill="${p[3]==='#e9e4dc'||p[3]==='#d9d3cb'||p[3]==='#f3efe8'?'#8a1c4a':'#e9e4dc'}" opacity=".95"/>
        <path d="M222 150C206 210 214 300 238 330L300 330C318 280 326 200 304 150Z" fill="${p[6]}"/>
        <rect x="244" y="282" width="34" height="50" rx="14" fill="${p[5]}"/>
        <ellipse cx="262" cy="232" rx="42" ry="52" fill="${p[4]}" transform="rotate(8 262 232)"/>
        <path d="M218 218C214 168 252 148 290 162 316 172 314 206 306 226 296 198 272 186 246 190 232 194 224 206 218 218Z" fill="${p[6]}"/>
        <!-- him -->
        <path d="M24 500C28 392 78 338 150 332 226 338 274 392 280 500Z" fill="${p[3]}"/>
        <path d="M112 316L150 372 188 316Z" fill="${p[4]}" opacity=".35"/>
        <rect x="132" y="286" width="38" height="52" rx="15" fill="${p[5]}"/>
        <ellipse cx="146" cy="224" rx="48" ry="58" fill="${p[5]}" transform="rotate(-6 146 224)"/>
        <path d="M96 214C90 150 140 124 188 146 208 156 204 196 198 214 186 184 156 170 128 178 108 184 100 198 96 214Z" fill="${p[6]}"/>
        <path d="M120 262Q146 288 176 262 160 296 146 296 130 296 120 262Z" fill="${p[6]}" opacity=".85"/>
      </g>`;
    return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient>
      <radialGradient id="v" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>
      <rect width="400" height="500" fill="url(#g)"/>${bokeh}${body}<rect width="400" height="500" fill="url(#v)"/></svg>`);
  }
  function band(){
    return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2236"/><stop offset=".45" stop-color="#8a5a52"/><stop offset=".72" stop-color="#e3a86a"/><stop offset="1" stop-color="#f6d9a0"/></linearGradient>
      <radialGradient id="sun" cx=".5" cy=".78" r=".38"><stop offset="0" stop-color="#fff4cf" stop-opacity=".95"/><stop offset="1" stop-color="#fff4cf" stop-opacity="0"/></radialGradient></defs>
      <rect width="1200" height="600" fill="url(#s)"/><rect width="1200" height="600" fill="url(#sun)"/>
      <g fill="#fff" opacity=".18"><ellipse cx="220" cy="190" rx="190" ry="20"/><ellipse cx="880" cy="150" rx="250" ry="22"/><ellipse cx="640" cy="260" rx="160" ry="14"/></g>
      <path d="M0 470C180 430 300 400 470 420S760 500 900 440 1120 360 1200 380V600H0Z" fill="#2a1a22"/>
      <path d="M0 520C220 480 420 500 600 470S980 430 1200 470V600H0Z" fill="#170c12"/>
      <g fill="#120810"><circle cx="760" cy="372" r="11"/><path d="M742 440c-2-40 6-58 18-58s20 18 18 58z"/><path d="M752 392l-30 28 8 6 22-18z"/>
      <circle cx="826" cy="360" r="10"/><path d="M808 436c-2-38 6-56 18-56s19 18 17 56z"/><path d="M778 408l36-26-6-8-34 26z"/></g></svg>`);
  }
  const cache = {};
  return {
    get(key, i=0){
      const cfg = CONFIG.photos;
      const custom = Array.isArray(cfg[key]) ? cfg[key][i] : cfg[key];
      if (custom) return custom;
      const k = key+i; if (cache[k]) return cache[k];
      let v;
      if (key==='band') v = band();
      else if (key==='then') v = couple(11,true);
      else if (key==='now') v = couple(3);
      else if (key==='arch') v = couple(1);
      else if (key==='circle') v = couple(5);
      else if (key==='garland') v = couple(i*3+2, i===0);
      else v = couple(i*2+4);
      return cache[k]=v;
    }
  };
})();

/* paint every [data-photo] */
$$('[data-photo]').forEach(el => el.style.backgroundImage = `url("${PH.get(el.dataset.photo)}")`);
$('#monoImg').setAttribute('href', PH.get('circle'));

/* ==========================================================================
   DECORATIVE SVG PARTS (garlands + mandala)
   ========================================================================== */
const SVG = {
  top:`<svg class="sz top" width="44" height="58" viewBox="0 0 44 58"><circle cx="22" cy="5" r="4" fill="none" stroke="#c9a04a" stroke-width="1.6"/><path d="M22 9v8" stroke="#c9a04a" stroke-width="1.4"/>
    <path d="M22 30C8 12-2 22 4 33c6 10 14 4 18-3z" fill="#7a1442"/><path d="M22 30C36 12 46 22 40 33c-6 10-14 4-18-3z" fill="#9a1f56"/><path d="M22 30c-6 4-6 14 0 20 6-6 6-16 0-20z" fill="#e0711f"/><circle cx="22" cy="31" r="5.5" fill="#d9a441"/>
    <g fill="#f2b01e"><circle cx="22" cy="46" r="7"/></g><circle cx="22" cy="46" r="3.2" fill="#d9741a"/></svg>`,
  marigold:`<svg class="sz bow" width="30" height="30" viewBox="0 0 30 30"><g fill="#f4b81f">${Array.from({length:10},(_,i)=>`<ellipse cx="15" cy="6.5" rx="3.4" ry="6" transform="rotate(${i*36} 15 15)"/>`).join('')}</g><circle cx="15" cy="15" r="5" fill="#e07b13"/><circle cx="15" cy="15" r="2" fill="#a8480a"/></svg>`,
  rose:`<svg class="sz bow" width="36" height="34" viewBox="0 0 36 34"><path d="M18 18C10 22 4 28 2 31c8 1 14-4 16-13zM18 18c8 4 14 10 16 13-8 1-14-4-16-13z" fill="#2f7a3c"/><circle cx="18" cy="13" r="11" fill="#8a1c4a"/><path d="M18 5c6 0 9 5 6 9s-9 4-11-1 1-8 5-8z" fill="#b1285f"/><path d="M18 9c3 0 4 3 2 5s-5 1-5-2 1-3 3-3z" fill="#6b1237"/></svg>`,
  ribbon:`<svg class="sz bow" width="34" height="18" viewBox="0 0 34 18"><path d="M17 9C9 0 1 2 2 9c1 7 9 8 15 0z" fill="#7a1442"/><path d="M17 9c8-9 16-7 15 0-1 7-9 8-15 0z" fill="#9a1f56"/><circle cx="17" cy="9" r="3.6" fill="#d9a441"/></svg>`,
  tassel:`<svg class="sz tassel" width="26" height="82" viewBox="0 0 26 82"><path d="M13 0v6" stroke="#c9a04a" stroke-width="1.6"/><path d="M5 20C5 11 9 6 13 6s8 5 8 14z" fill="#e0b34f"/><rect x="4" y="19" width="18" height="4" rx="2" fill="#a8803a"/><circle cx="13" cy="27" r="3.4" fill="#e0b34f"/>
    <path d="M6 30h14l3 46c0 3-20 3-20 0z" fill="#9a1f3b"/><g stroke="#e0b34f" stroke-width="1.2" opacity=".85"><path d="M9 30l-1 46M13 30v48M17 30l1 46"/></g><rect x="5" y="40" width="16" height="3" fill="#e0b34f"/></svg>`
};
function buildGarland(root, key, slots, offset){
  let html = SVG.top;
  for (let i=0;i<slots;i++){
    const deco = [SVG.marigold, SVG.rose, SVG.ribbon, SVG.marigold, SVG.rose][(i+offset)%5];
    html += `<div class="item" data-i="${i}">${deco}<div class="medal"><i style="background-image:url('${PH.get(key, i+offset)}')"></i></div></div>`;
  }
  root.innerHTML = html + SVG.tassel;
}
buildGarland($('#gl'), 'garland', 5, 0);
buildGarland($('#gr'), 'garland', 5, 5);

(function mandala(){
  let s = '<svg viewBox="-300 -300 600 600" fill="none" stroke="currentColor" stroke-width="1.1">';
  s += '<circle r="292"/><circle r="276" stroke-dasharray="2 7"/><circle r="140"/>';
  for (let k=0;k<24;k++) s += `<path transform="rotate(${k*15})" d="M0 -120C34 -170 34 -230 0 -268 -34 -230 -34 -170 0 -120z"/>`;
  for (let k=0;k<12;k++) s += `<path transform="rotate(${k*30+15})" d="M0 -60C20 -90 20 -120 0 -140 -20 -120 -20 -90 0 -60z"/>`;
  for (let k=0;k<36;k++) s += `<circle transform="rotate(${k*10}) translate(0 -284)" r="2.2" fill="currentColor" stroke="none"/>`;
  $('#mandala').innerHTML = s + '</svg>';
})();

/* ==========================================================================
   SCROLL REVEAL  (IntersectionObserver)
   ========================================================================== */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); e.target.dispatchEvent(new Event('revealed')); } });
},{threshold:.18, rootMargin:'0px 0px -6% 0px'});
$$('.rv').forEach(el => io.observe(el));

/* ==========================================================================
   AUDIO — generative ambient score (WebAudio, no files needed)
   ========================================================================== */
const Music = (() => {
  let ctx, master, timer, step = 0, playing = false, started = false;
  const ROOT = 146.83;                       // D3
  const SC = [0,2,4,6,7,9,11,12,14,16,18,19]; // Lydian-ish, raga-Yaman flavoured
  const f = s => ROOT * Math.pow(2, s/12);
  const SEQ = [7,9,11,9,7,4,6,4, 2,4,7,null,9,7,4,2, 0,2,4,7,9,11,12,11, 9,7,6,4,2,null,0,null];

  function init(){
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = 0;
    const lp = ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value = 2400;
    const dl = ctx.createDelay(1.5); dl.delayTime.value = .46;
    const fb = ctx.createGain(); fb.gain.value = .4; const wet = ctx.createGain(); wet.gain.value = .45;
    master.connect(lp); lp.connect(ctx.destination);
    lp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(ctx.destination);
    // tanpura-like drone pad
    [[-12,0],[-5,.4],[0,.8],[4,1.2]].forEach(([semi,ph],i)=>{
      const o = ctx.createOscillator(); o.type='sine'; o.frequency.value = f(semi); o.detune.value = (i-1.5)*5;
      const g = ctx.createGain(); g.gain.value = .05;
      const l = ctx.createOscillator(); l.frequency.value = .06 + i*.03; const lg = ctx.createGain(); lg.gain.value = .02;
      l.connect(lg); lg.connect(g.gain); o.connect(g); g.connect(master); o.start(); l.start();
    });
    return true;
  }
  function pluck(semi, t, vel=1){
    const o = ctx.createOscillator(); o.type='triangle'; o.frequency.value = f(semi);
    const o2 = ctx.createOscillator(); o2.type='sine'; o2.frequency.value = f(semi)*2;
    const g = ctx.createGain(); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.16*vel,t+.012); g.gain.exponentialRampToValueAtTime(.0006,t+1.8);
    const g2 = ctx.createGain(); g2.gain.value = .35;
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
    o.start(t); o2.start(t); o.stop(t+1.9); o2.stop(t+1.9);
  }
  function tick(){
    if (!playing) return;
    const n = SEQ[step % SEQ.length];
    if (n !== null && Math.random() > .12) pluck(n + (Math.random()<.1?12:0), ctx.currentTime+.04, .7+Math.random()*.4);
    step++; timer = setTimeout(tick, 520);
  }
  return {
    get playing(){ return playing; },
    async start(){
      if (!started){ if (!init()) return false; started = true; }
      await ctx.resume(); playing = true;
      master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(.9, ctx.currentTime, .8);
      clearTimeout(timer); tick(); return true;
    },
    stop(){
      if (!started) return; playing = false; clearTimeout(timer);
      master.gain.setTargetAtTime(0, ctx.currentTime, .25);
    }
  };
})();

const soundBtn = $('#sound');
function setSoundUI(on){ soundBtn.classList.toggle('on', on); soundBtn.setAttribute('aria-pressed', on); }
soundBtn.addEventListener('click', async () => {
  if (Music.playing){ Music.stop(); setSoundUI(false); }
  else { const ok = await Music.start(); setSoundUI(!!ok); if(!ok) toast('Audio is not supported on this device'); }
});
document.addEventListener('visibilitychange', () => { if (document.hidden && Music.playing){ Music.stop(); setSoundUI(false); } });

/* ==========================================================================
   TOAST
   ========================================================================== */
let toastT;
function toast(msg){
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(()=>t.classList.remove('show'), 2400);
}

/* ==========================================================================
   CONFETTI + PETALS (canvas)
   ========================================================================== */
const Confetti = (() => {
  const cv = $('#confetti'), cx = cv.getContext('2d'); let parts = [], raf = 0, W, H, dpr;
  function size(){ dpr = Math.min(devicePixelRatio||1, 2); W = innerWidth; H = innerHeight; cv.width = W*dpr; cv.height = H*dpr; cx.setTransform(dpr,0,0,dpr,0,0); }
  size(); addEventListener('resize', size);
  const COL = ['#ecd49a','#d8b46a','#f4c7d4','#c1274f','#ffffff','#8a1c4a'];
  function burst(x, y, n=150){
    if (REDUCED) return;
    for (let i=0;i<n;i++){
      const a = Math.random()*Math.PI*2, sp = 3 + Math.random()*9;
      parts.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-5,w:4+Math.random()*6,h:2+Math.random()*4,r:Math.random()*6.28,vr:(Math.random()-.5)*.4,c:COL[i%COL.length],life:1});
    }
    if (!raf) raf = requestAnimationFrame(loop);
  }
  function loop(){
    cx.clearRect(0,0,W,H);
    parts = parts.filter(p => p.life > 0 && p.y < H+40);
    parts.forEach(p => {
      p.vy += .22; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life -= .006;
      cx.save(); cx.globalAlpha = Math.max(0,p.life); cx.translate(p.x,p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.w/2,-p.h/2,p.w,p.h); cx.restore();
    });
    raf = parts.length ? requestAnimationFrame(loop) : (cx.clearRect(0,0,W,H), 0);
  }
  return { burst };
})();

const Petals = (() => {
  const cv = $('#petals'), cx = cv.getContext('2d'); let W,H,dpr,list=[],raf=0,running=true;
  function size(){ dpr = Math.min(devicePixelRatio||1,2); W = cv.clientWidth; H = cv.clientHeight; cv.width=W*dpr; cv.height=H*dpr; cx.setTransform(dpr,0,0,dpr,0,0); }
  size(); addEventListener('resize', size);
  const COL = ['#a8284f','#c9456f','#e8a5b8','#f6d2dc','#d8b46a','#8a1c4a'];
  function make(fromTop=true, y){
    const kind = Math.random() < .2 ? 'spark' : 'petal';
    return { k:kind, x:Math.random()*W, y: y ?? (fromTop ? -20 : Math.random()*H), s: kind==='spark' ? 1+Math.random()*1.8 : 5+Math.random()*9,
      vy:.5+Math.random()*1.3, sw:Math.random()*6.28, sws:.01+Math.random()*.02, amp:.4+Math.random()*1.2, r:Math.random()*6.28, vr:(Math.random()-.5)*.05,
      c:COL[(Math.random()*COL.length)|0], a:.35+Math.random()*.6 };
  }
  const N = REDUCED ? 0 : Math.min(60, Math.round(W/22));
  for (let i=0;i<N;i++) list.push(make(false));
  function loop(){
    if (!running) return;
    cx.clearRect(0,0,W,H);
    list.forEach((p,i) => {
      p.sw += p.sws; p.x += Math.sin(p.sw)*p.amp; p.y += p.vy; p.r += p.vr;
      if (p.y > H+20) list[i] = make(true);
      cx.save(); cx.globalAlpha = p.a; cx.translate(p.x,p.y); cx.rotate(p.r); cx.fillStyle = p.c;
      if (p.k==='spark'){ cx.beginPath(); cx.arc(0,0,p.s,0,6.28); cx.fill(); }
      else { cx.scale(1, .62 + Math.abs(Math.sin(p.sw*1.5))*.38); cx.beginPath(); cx.ellipse(0,0,p.s,p.s*.62,0,0,6.28); cx.fill(); }
      cx.restore();
    });
    raf = requestAnimationFrame(loop);
  }
  if (!REDUCED) raf = requestAnimationFrame(loop);
  return { stop(){ running = false; cancelAnimationFrame(raf); },
    gust(){ for (let i=0;i<40;i++){ const p = make(false, H*(.6+Math.random()*.4)); p.vy = -2 - Math.random()*3; p.x = W/2 + (Math.random()-.5)*W*.5; list.push(p); } if(list.length>140) list.splice(0,list.length-140); } };
})();

/* ==========================================================================
   INTRO SEQUENCE
   ========================================================================== */
(function intro(){
  const el = $('#intro'), btn = $('#stepIn');
  let opened = false;
  btn.focus({preventScroll:true});
  btn.addEventListener('click', async e => {
    if (opened) return; opened = true;
    // ripple
    const r = btn.getBoundingClientRect(), rip = document.createElement('span'), d = Math.max(r.width,r.height);
    rip.className = 'rip'; rip.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;
    btn.appendChild(rip); setTimeout(()=>rip.remove(), 800);

    // user gesture → start the music
    Music.start().then(ok => setSoundUI(!!ok)).catch(()=>{});
    Petals.gust();
    el.classList.add('opening');
    setTimeout(() => {
      el.classList.add('leaving');
      document.body.classList.add('opened');
      window.scrollTo(0,0);
      setTimeout(() => $('#hero').classList.add('go'), 350);
      setTimeout(() => { el.classList.add('gone'); Petals.stop(); }, 1900);
    }, REDUCED ? 50 : 1000);
  });
})();

/* ==========================================================================
   SCROLL ENGINE  (garland growth, parallax, mandala drift)  — one rAF-throttled handler
   ========================================================================== */
(function scrollEngine(){
  const gl = $$('#gl .item'), gr = $$('#gr .item');
  const archImg = $('#archImg'), band = $('#bandBg'), bandSec = band.parentElement, mandala = $('#mandala');
  let ticking = false;
  function update(){
    ticking = false;
    const y = scrollY, vh = innerHeight, max = Math.max(1, document.documentElement.scrollHeight - vh);
    const p = clamp(y/max, 0, 1);
    const cl = 2 + Math.floor(p*3.7), cr = 2 + Math.floor(p*4.4);
    gl.forEach((n,i)=>n.classList.toggle('on', i < cl));
    gr.forEach((n,i)=>n.classList.toggle('on', i < cr));
    if (!REDUCED){
      archImg.style.transform = `translateY(${clamp(y*.12,0,80)}px) scale(${1+clamp(y/4000,0,.08)})`;
      mandala.style.transform = `translate(-50%,calc(-50% + ${y*.08}px))`;
      const r = bandSec.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) band.style.transform = `translateY(${((r.top + r.height/2) - vh/2) * -.14}px)`;
    }
  }
  addEventListener('scroll', () => { if (!ticking){ ticking = true; requestAnimationFrame(update); } }, {passive:true});
  addEventListener('resize', update); update();
})();

/* ==========================================================================
   SCRATCH-TO-REVEAL
   ========================================================================== */
(function scratch(){
  const wrap = $('#scratch'), cv = $('#scratchCv'), ctx = cv.getContext('2d', {willReadFrequently:true});
  const note = $('#scratchNote'), revealBtn = $('#revealBtn');
  let w, h, dpr, drawing = false, last = null, done = false, touched = false, checkT = 0;

  function paintFoil(){
    dpr = Math.min(devicePixelRatio||1, 2);
    const r = wrap.getBoundingClientRect(); w = r.width; h = r.height;
    cv.width = Math.round(w*dpr); cv.height = Math.round(h*dpr); ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.globalCompositeOperation = 'source-over';
    const g = ctx.createLinearGradient(0,0,w,h);
    [[0,'#b8892f'],[.2,'#f1d98f'],[.38,'#c9a04a'],[.56,'#f7e7b4'],[.78,'#bf9238'],[1,'#e9cf84']].forEach(([o,c])=>g.addColorStop(o,c));
    ctx.fillStyle = g; ctx.fillRect(0,0,w,h);
    for (let i=0;i<340;i++){ ctx.fillStyle = `rgba(255,255,255,${Math.random()*.1})`; ctx.fillRect(Math.random()*w, Math.random()*h, 6+Math.random()*60, 1); }
    for (let i=0;i<120;i++){ ctx.fillStyle = `rgba(90,55,10,${Math.random()*.07})`; ctx.fillRect(Math.random()*w, Math.random()*h, 1, 4+Math.random()*30); }
    ctx.strokeStyle = 'rgba(120,80,20,.55)'; ctx.lineWidth = 1; ctx.strokeRect(9.5,9.5,w-19,h-19);
    ctx.strokeStyle = 'rgba(255,245,210,.5)'; ctx.strokeRect(13.5,13.5,w-27,h-27);
    ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(110,68,18,.92)';
    ctx.font = `${Math.round(w*.15)}px "Pinyon Script", cursive`; ctx.fillText('Our big day', w/2, h*.52);
    ctx.font = `italic 500 ${Math.round(w*.05)}px "Cormorant Garamond", serif`; ctx.fillText('scratch here to reveal', w/2, h*.7);
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(paintFoil);
  paintFoil();
  addEventListener('resize', () => { if (!touched && !done) paintFoil(); });

  const pos = e => { const r = cv.getBoundingClientRect(); return {x:e.clientX-r.left, y:e.clientY-r.top}; };
  function stroke(a, b){
    ctx.globalCompositeOperation = 'destination-out'; ctx.lineCap = ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(36, w*.1);
    ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
  }
  function cleared(){
    const step = 14*dpr, W = cv.width, H = cv.height; let total = 0, clear = 0;
    const d = ctx.getImageData(0,0,W,H).data;
    for (let y=0;y<H;y+=step) for (let x=0;x<W;x+=step){ total++; if (d[((y|0)*W+(x|0))*4+3] < 40) clear++; }
    return clear/total;
  }
  function finish(){
    if (done) return; done = true;
    cv.classList.add('gone'); cv.style.cursor = 'default';
    note.textContent = "Sunday, 28 February. We'll be waiting for you!";
    revealBtn.remove();
    const r = wrap.getBoundingClientRect(); Confetti.burst(r.left+r.width/2, r.top+r.height/2);
    setTimeout(()=>Confetti.burst(r.left+r.width*.2, r.top+r.height*.7, 70), 250);
    setTimeout(()=>Confetti.burst(r.left+r.width*.8, r.top+r.height*.7, 70), 450);
  }
  cv.addEventListener('pointerdown', e => { if (done) return; drawing = true; touched = true; cv.setPointerCapture(e.pointerId); last = pos(e); stroke(last, {x:last.x+.1,y:last.y}); });
  cv.addEventListener('pointermove', e => {
    if (!drawing || done) return; const p = pos(e); stroke(last, p); last = p;
    const now = performance.now(); if (now - checkT > 140){ checkT = now; if (cleared() > .5) finish(); }
  });
  const end = () => { if (!drawing) return; drawing = false; if (!done && cleared() > .5) finish(); };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  revealBtn.addEventListener('click', finish);
  if (REDUCED) finish();
})();

/* ==========================================================================
   COUNTDOWN + CALENDAR
   ========================================================================== */
(function countdown(){
  const target = new Date(CONFIG.eventStart).getTime();
  const els = {d:$('[data-u=d]'), h:$('[data-u=h]'), m:$('[data-u=m]'), s:$('[data-u=s]')}, label = $('#cdLabel');
  const pad = n => String(n).padStart(2,'0');
  function set(el, v){ if (el.textContent !== v){ el.textContent = v; if(!REDUCED){ el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); } } }
  function tick(){
    let diff = target - Date.now();
    if (diff <= 0){
      ['d','h','m','s'].forEach(k => set(els[k], '00')); label.textContent = 'the celebrations have begun';
      return;                                   // stop ticking once the day has arrived
    }
    label.textContent = 'counting down to the big day';
    const s = Math.floor(diff/1000);
    set(els.d, pad(Math.floor(s/86400))); set(els.h, pad(Math.floor(s%86400/3600))); set(els.m, pad(Math.floor(s%3600/60))); set(els.s, pad(s%60));
    setTimeout(tick, 1000 - (Date.now()%1000));
  }
  tick();

  // Google Calendar link
  const z = d => new Date(d).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
  const g = new URL('https://calendar.google.com/calendar/render');
  g.search = new URLSearchParams({ action:'TEMPLATE', text:CONFIG.title, dates:`${z(CONFIG.eventStart)}/${z(CONFIG.eventEnd)}`, details:CONFIG.details, location:FULL_ADDR });
  $('#gcal').href = g.toString();

  // .ics download
  const esc = s => s.replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');
  $('#icsLink').addEventListener('click', e => {
    e.preventDefault();
    const ics = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Amit & Ayusha//Invitation//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH','BEGIN:VEVENT',
      `UID:${z(CONFIG.eventStart)}-wedding@invitation`,`DTSTAMP:${z(Date.now())}`,`DTSTART:${z(CONFIG.eventStart)}`,`DTEND:${z(CONFIG.eventEnd)}`,
      `SUMMARY:${esc(CONFIG.title)}`,`DESCRIPTION:${esc(CONFIG.details)}`,`LOCATION:${esc(FULL_ADDR)}`,
      'BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY','DESCRIPTION:Wedding tomorrow!','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));
    a.download = 'amit-ayusha-wedding.ics'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href), 1000);
    toast('Calendar file downloaded');
  });
})();

/* ==========================================================================
   THEN / NOW SLIDER
   ========================================================================== */
(function compare(){
  const box = $('#cmp'), knob = $('.knob', box); let pos = 50, anim;
  function set(p){ pos = clamp(p, 0, 100); box.style.setProperty('--pos', pos+'%'); knob.setAttribute('aria-valuenow', Math.round(pos)); }
  const fromEvent = e => { const r = box.getBoundingClientRect(); set((e.clientX - r.left)/r.width*100); };
  box.addEventListener('pointerdown', e => { cancelAnimationFrame(anim); box.classList.add('drag'); box.setPointerCapture(e.pointerId); fromEvent(e); });
  box.addEventListener('pointermove', e => { if (box.classList.contains('drag')) fromEvent(e); });
  ['pointerup','pointercancel'].forEach(t => box.addEventListener(t, () => box.classList.remove('drag')));
  knob.addEventListener('keydown', e => {
    const k = {ArrowLeft:-4, ArrowRight:4, Home:-100, End:100}[e.key]; if (k === undefined) return; e.preventDefault(); set(e.key==='Home'?0:e.key==='End'?100:pos+k);
  });
  // gentle "peek" sweep when first revealed, to teach the interaction
  box.addEventListener('revealed', () => {
    if (REDUCED) return;
    const t0 = performance.now(), dur = 2400;
    (function f(now){
      const t = clamp((now-t0)/dur, 0, 1); if (box.classList.contains('drag')) return;
      set(50 + Math.sin(t*Math.PI*2) * 26 * (1-t*.4)); if (t < 1) anim = requestAnimationFrame(f); else set(50);
    })(t0);
  });
})();

/* ==========================================================================
   ALBUM — cover open + 3D page flips
   ========================================================================== */
(function album(){
  const CAPS = ['he still looks at her like this','even the streetlights were jealous','her laugh, his favourite sound','my favourite place is next to you','home is right here',
                'forehead to forehead, always','warm hands, warmer hearts','on top of the world, together','these hands, for a lifetime','same sky, new chapter'];
  const ROT = [-2.4, 1.8, -1.2, 2.2, -1.8, 1.4];
  const orn = `<svg class="o" viewBox="0 0 120 14" fill="none" stroke="currentColor" stroke-width="1"><path d="M0 7h46M74 7h46"/><path d="M60 1l6 6-6 6-6-6z"/></svg>`;
  const pol = (i, r) => `<div class="pol" style="--r:${r}deg"><span class="tape"></span><div class="ph" style="background-image:url('${PH.get('album', i)}')"></div><div class="cap">${CAPS[i]}</div></div>`;
  // [left, right] markup for each of the 6 spreads
  const intro = `<div class="pgtxt"><div class="t">Our little<br>moments</div>${orn}<div class="s">a few pages from our story,<br>before the next chapter begins</div></div>`;
  const outro = `<div class="pgtxt end"><div class="t">to be continued…</div>${orn}<div class="s">the next page,<br>we'll write with you.</div></div>`;
  const S = [
    [intro,        pol(0, ROT[0])],
    [pol(1,ROT[1]), pol(2,ROT[2])],
    [pol(3,ROT[3]), pol(4,ROT[4])],
    [pol(5,ROT[5]), pol(6,ROT[0])],
    [pol(7,ROT[1]), pol(8,ROT[2])],
    [pol(9,ROT[3]), outro]
  ];
  const book = $('#book'), L = $('#pgL'), R = $('#pgR'), leaf = $('#leaf'), cover = $('#cover');
  const front = $('.front', leaf), back = $('.back', leaf), prev = $('#prevBtn'), next = $('#nextBtn'), cnt = $('#cnt'), ctl = $('#albumCtl'), hint = $('#openHint');
  let idx = 0, busy = false, isOpen = false;

  const render = () => { L.innerHTML = S[idx][0]; R.innerHTML = S[idx][1]; cnt.textContent = `${idx+1} / ${S.length}`; prev.disabled = idx === 0; next.disabled = idx === S.length-1; next.textContent = idx === S.length-1 ? 'The end ♥' : 'Next page'; };
  render();

  function open(){
    if (isOpen) return; isOpen = true;
    cover.classList.add('open'); book.classList.remove('closed'); hint.style.opacity = 0;
    const done = () => { cover.classList.add('gone'); ctl.classList.add('on'); hint.remove(); };
    REDUCED ? done() : setTimeout(() => { L.style.transition='none'; done(); }, 1400);
  }
  cover.addEventListener('click', open);
  cover.addEventListener('keydown', e => { if (e.key==='Enter' || e.key===' '){ e.preventDefault(); open(); } });

  function flip(dir){
    if (busy || !isOpen) return;
    const to = idx + dir; if (to < 0 || to >= S.length) return;
    busy = true;
    const fwd = dir > 0;
    leaf.className = 'leaf ' + (fwd ? 'fwd' : 'bwd'); leaf.style.display = 'block';
    front.innerHTML = fwd ? S[idx][1] : S[idx][0];   // the face visible at the start
    back.innerHTML  = fwd ? S[to][0]  : S[to][1];    // the face revealed at the end
    if (fwd) R.innerHTML = S[to][1]; else L.innerHTML = S[to][0];   // page uncovered underneath
    cnt.textContent = `${to+1} / ${S.length}`;
    const finish = () => { idx = to; render(); leaf.style.display = 'none'; busy = false; };
    if (REDUCED){ finish(); return; }
    const sh = '0 0 0 rgba(0,0,0,0)', mid = '0 0 70px rgba(0,0,0,.55)';
    leaf.animate([
      {transform:'rotateY(0deg)', boxShadow:sh},
      {transform:`rotateY(${fwd?-90:90}deg)`, boxShadow:mid, offset:.5},
      {transform:`rotateY(${fwd?-180:180}deg)`, boxShadow:sh}
    ], {duration:1000, easing:'cubic-bezier(.645,.045,.355,1)', fill:'forwards'}).onfinish = finish;
  }
  next.addEventListener('click', () => flip(1));
  prev.addEventListener('click', () => flip(-1));

  // swipe + keyboard
  let sx = null;
  const stage = $('#album');
  stage.addEventListener('pointerdown', e => { if (isOpen) sx = e.clientX; });
  stage.addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) flip(dx < 0 ? 1 : -1); });
  addEventListener('keydown', e => {
    const r = stage.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    if (e.target.matches('input,textarea,select,[role=slider]')) return;
    if (e.key === 'ArrowRight') flip(1); if (e.key === 'ArrowLeft') flip(-1);
  });
})();

/* ==========================================================================
   VENUE LINKS + COPY
   ========================================================================== */
(function venue(){
  const q = encodeURIComponent(FULL_ADDR);
  $('#mapBtn').href = `https://www.google.com/maps/search/?api=1&query=${q}`;
  $('#dirBtn').href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  $('#copyBtn').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(FULL_ADDR); }
    catch {
      const ta = document.createElement('textarea'); ta.value = FULL_ADDR; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch {} ta.remove();
    }
    toast('Address copied to clipboard');
  });
})();

