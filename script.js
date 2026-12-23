const WA = "13347890592";
const PRICE = 100;

const BIKES = {
  lightbee:{name:"Surron Light Bee X",img:"lightbee.jpg",color:"Black / White",page:"lightbee.html",spec:"75km/h • 100km range • Lightweight"},
  ultrabee:{name:"Surron Ultra Bee",img:"ultrabee.jpg",color:"White",page:"ultrabee.html",spec:"90km/h • 140km range • More power"},
  stormbee:{name:"Surron Storm Bee",img:"stormbee.jpg",color:"Red / Black",page:"stormbee.html",spec:"110km/h • Full-size • Maximum power"}
};

/* REAL WHATSAPP ICON (SVG, no image file needed) */
const WA_ICON = [STRIPPED 648 bytes];

/* NOTIFICATION: real orders only. All other pings are blocked here. */
async function notify(type, data){
  if(!type || !type.startsWith('NEW EVOBIKE ORDER')) return;
  try{
    await fetch('/api/notify',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({type,data,page:location.pathname,time:new Date().toLocaleString()})
    });
  }catch(e){}
}

function chatWA(msg){
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,'_blank');
}

function toggleMenu(open){
  document.getElementById('drawer').classList.toggle('show', open);
  document.getElementById('drawer-bg').classList.toggle('show', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

document.addEventListener('DOMContentLoaded',()=>{

  /* HEADER + MOBILE MENU */
  const h=document.getElementById('site-header');
  if(h)h.innerHTML=`
  <div class="topbar"><div class="marquee">
    <span>NEXT DAY DELIVERY WORLDWIDE</span><span>•</span><span>CHRISTMAS SALE - ALL SURRON $100</span><span>•</span><span>PAY ON WHATSAPP</span><span>•</span>
    <span>NEXT DAY DELIVERY WORLDWIDE</span><span>•</span><span>CHRISTMAS SALE - ALL SURRON $100</span><span>•</span><span>PAY ON WHATSAPP</span><span>•</span>
  </div></div>
  <header><div class="wrap nav">
    <a href="index.html"><img src="logo.png" alt="EVOBIKE" fetchpriority="high"></a>
    <nav class="menu">
      <a href="index.html">Home</a><a href="shop.html">Shop</a>
      <a href="lightbee.html">Light Bee</a><a href="ultrabee.html">Ultra Bee</a>
      <a href="stormbee.html">Storm Bee</a>
    </nav>
    <div style="display:flex;gap:10px;align-items:center">
      <a class="btn" style="padding:10px 20px" href="shop.html">Order - $100</a>
      <button class="burger" onclick="toggleMenu(true)" aria-label="Open menu">☰</button>
    </div>
  </div></header>
  <div id="drawer-bg" onclick="toggleMenu(false)"></div>
  <aside id="drawer">
    <button class="drawer-close" onclick="toggleMenu(false)" aria-label="Close menu">✕</button>
    <img src="logo.png" alt="EVOBIKE">
    <nav>
      <a href="index.html">🏠 &nbsp;Home</a>
      <a href="shop.html">🏍️ &nbsp;Shop All Bikes</a>
      <a href="lightbee.html">Light Bee X — $100</a>
      <a href="ultrabee.html">Ultra Bee — $100</a>
      <a href="stormbee.html">Storm Bee — $100</a>
    </nav>
    <button class="btn wa-btn" style="margin-top:auto;padding:16px"
      onclick="chatWA('Hello EVOBIKE, I want to buy a Surron for $100')">
      ${WA_ICON} Chat on WhatsApp
    </button>
    <p style="text-align:center;color:#888;font-size:13px;margin-top:14px">
      Next day delivery worldwide
    </p>
  </aside>`;

  /* FOOTER + FLOATING WHATSAPP ICON */
  const f=document.getElementById('site-footer');
  if(f)f.innerHTML=`
  <footer><div class="wrap">
    <img src="logo.png" alt="EVOBIKE">
    <p style="margin-top:16px;font-weight:800;display:flex;justify-content:center;align-items:center;gap:8px;color:#128C4B">
      ${WA_ICON} +1 334 789 0592
    </p>
    <p style="color:#666;margin-top:8px">Email: evobike@gmail.com</p>
    <p style="color:#999;font-size:14px;margin-top:20px">© 2026 EVOBIKE. All rights reserved.</p>
  </div></footer>
  <a class="wa-float" href="#" aria-label="Chat on 【entity-WhatsApp¦canonical_name=WhatsApp】"
     onclick="chatWA('Hello EVOBIKE, I need help choosing a Surron');return false">${WA_ICON}</a>`;

  /* ADD REAL ICON TO EXISTING 【entity-WHATSAPP¦canonical_name=WhatsApp】 BUTTONS ON EVERY PAGE */
  document.querySelectorAll('button, a').forEach(el=>{
    const t = el.textContent.trim();
    if(/whatsapp/i.test(t) && !el.querySelector('.wa-icon') && !el.classList.contains('wa-float')){
      el.insertAdjacentHTML('afterbegin', WA_ICON);
      if(/chat|ask|help/i.test(t)) el.classList.add('wa-btn');
    }
  });

  /* MOVING ROAD UNDER HERO BIKE */
  const heroPhoto=document.querySelector('.hero-photo');
  if(heroPhoto && !heroPhoto.querySelector('.road')){
    heroPhoto.insertAdjacentHTML('beforeend','<div class="road"></div>');
  }

  /* BIKE CARDS */
  const grid=document.getElementById('bike-grid');
  if(grid)grid.innerHTML=Object.values(BIKES).map(b=>`
    <article class="card reveal">
      <a href="${b.page}"><div class="imgbox">
        <img src="${b.img}" alt="${b.name}" loading="eager" fetchpriority="high">
      </div></a>
      <div class="card-body">
        <span class="badge">CHRISTMAS SALE</span>
        <h3 style="font-size:21px;font-weight:900;margin-top:12px">${b.name}</h3>
        <p style="color:#666;font-size:14px;margin-top:6px">${b.spec}</p>
        <p style="margin-top:8px"><b>Colour:</b> ${b.color}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px">
          <div><span class="old">$4,499</span><p class="price">$100</p></div>
          <a class="btn" href="${b.page}">View Bike</a>
        </div>
        <p class="stock">● In stock - next day delivery</p>
      </div>
    </article>`).join('');

  /* STICKY BUY BAR - product pages, phone only (CSS hides it on desktop) */
  if(typeof window.buyNow === 'function' || document.querySelector('h1')?.textContent.includes('Surron')){
    const title=document.querySelector('h1')?.textContent.trim() || 'Surron';
    if(/Light Bee|Ultra Bee|Storm Bee/.test(title)){
      document.body.classList.add('has-sticky');
      document.body.insertAdjacentHTML('beforeend',`
        <div class="sticky-buy" id="stickyBuy">
          <div><span class="old">$4,499</span>
          <p class="price" style="font-size:26px;line-height:1">$100</p></div>
          <button class="btn" onclick="buyNow()">Buy Now</button>
        </div>`);
      setTimeout(()=>document.getElementById('stickyBuy')?.classList.add('show'), 500);
    }
  }

  /* SCROLL REVEAL */
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting) e.target.classList.add('show');
  }),{threshold:.1});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
});

/* GARAGE DOOR + SOUND */
function garageSound(){
  try{
    const ctx=new (window.AudioContext||window.webkitAudioContext)();
    const o=ctx.createOscillator(),g=ctx.createGain(),f=ctx.createBiquadFilter();
    o.type='sawtooth';
    o.frequency.setValueAtTime(55,ctx.currentTime);
    o.frequency.linearRampToValueAtTime(95,ctx.currentTime+1.6);
    f.type='lowpass';f.frequency.value=220;
    g.gain.setValueAtTime(.12,ctx.currentTime);
    g.gain.linearRampToValueAtTime(0,ctx.currentTime+1.8);
    o.connect(f);f.connect(g);g.connect(ctx.destination);
    o.start();o.stop(ctx.currentTime+1.8);
  }catch(e){}
}
function openGarage(){
  garageSound();
  document.getElementById('garage').classList.add('open');
  const hero=document.getElementById('heroImg');
  if(hero) setTimeout(()=>hero.classList.add('flash'), 900);
  setTimeout(()=>{
    document.getElementById('garage').classList.add('done');
    sessionStorage.setItem('evoOpened','1');
  },1900);
}
function skipGarage(){
  document.getElementById('garage').classList.add('done');
  sessionStorage.setItem('evoOpened','1');
}

/* SNOW - homepage hero only, lighter on phone */
function startSnow(){
  const c=document.getElementById('snow'); if(!c)return;
  const x=c.getContext('2d'); let W,H,flakes=[];
  const COUNT = innerWidth < 800 ? 38 : 70;
  function size(){
    W=c.width=c.offsetWidth; H=c.height=c.offsetHeight;
    flakes=Array.from({length:COUNT},()=>({
      x:Math.random()*W, y:Math.random()*H,
      r:Math.random()*2.5+1, s:Math.random()+.4
    }));
  }
  size(); addEventListener('resize',size);
  (function draw(){
    x.clearRect(0,0,W,H); x.fillStyle='rgba(170,195,220,.85)';
    flakes.forEach(f=>{
      x.beginPath(); x.arc(f.x,f.y,f.r,0,7); x.fill();
      f.y+=f.s; f.x+=Math.sin(f.y/30)*.3;
      if(f.y>H){f.y=-5; f.x=Math.random()*W;}
    });
    requestAnimationFrame(draw);
  })();
}

/* COUNTDOWN */
function startCountdown(){
  const el=document.getElementById('countdown'); if(!el)return;
  function tick(){
    let end=new Date(new Date().getFullYear(),11,25);
    let diff=Math.max(0,end-new Date());
    let d=Math.floor(diff/864e5),h=Math.floor(diff/36e5)%24,
        m=Math.floor(diff/6e4)%60,s=Math.floor(diff/1e3)%60;
    el.textContent=`Christmas Sale ends in ${d}d ${h}h ${m}m ${s}s`;
  }
  tick(); setInterval(tick,1000);
}
