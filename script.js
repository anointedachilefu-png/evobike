const WA = "13347890592";
const PRICE = 100;

const BIKES = {
  lightbee:{name:"Surron Light Bee X",img:"lightbee.jpg",color:"Black / White",page:"lightbee.html",spec:"75km/h • 100km range • Lightweight"},
  ultrabee:{name:"Surron Ultra Bee",img:"ultrabee.jpg",color:"White",page:"ultrabee.html",spec:"90km/h • 140km range • More power"},
  stormbee:{name:"Surron Storm Bee",img:"stormbee.jpg",color:"Red / Black",page:"stormbee.html",spec:"110km/h • Full-size • Maximum power"}
};

async function notify(type,data){
  try{await fetch('/api/notify',{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({type,data,page:location.pathname,time:new Date().toLocaleString()})})}catch(e){}
}
function chatWA(msg){
  notify('WHATSAPP CLICK',{message:msg});
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,'_blank');
}

/* HEADER + FOOTER on every page */
document.addEventListener('DOMContentLoaded',()=>{
  const h=document.getElementById('site-header');
  if(h)h.innerHTML=`
  <div class="topbar"><div class="marquee">
    <span>NEXT DAY DELIVERY WORLDWIDE</span><span>•</span><span>CHRISTMAS SALE - ALL SURRON $100</span><span>•</span><span>PAY ON WHATSAPP</span><span>•</span>
    <span>NEXT DAY DELIVERY WORLDWIDE</span><span>•</span><span>CHRISTMAS SALE - ALL SURRON $100</span><span>•</span><span>PAY ON WHATSAPP</span><span>•</span>
  </div></div>
  <header><div class="wrap nav">
    <a href="index.html"><img src="logo.png" alt="EVOBIKE" fetchpriority="high"></a>
    <nav class="menu"><a href="index.html">Home</a><a href="shop.html">Shop</a>
    <a href="lightbee.html">Light Bee</a><a href="ultrabee.html">Ultra Bee</a><a href="stormbee.html">Storm Bee</a></nav>
    <a class="btn" style="padding:10px 22px" href="shop.html">Order - $100</a>
  </div></header>`;

  const f=document.getElementById('site-footer');
  if(f)f.innerHTML=`
  <footer><div class="wrap">
    <img src="logo.png" alt="EVOBIKE">
    <p style="margin-top:16px;font-weight:800">WhatsApp: +1 334 789 0592</p>
    <p style="color:#666;margin-top:6px">Email: evobike@gmail.com</p>
    <p style="color:#999;font-size:14px;margin-top:20px">© 2026 EVOBIKE. All rights reserved.</p>
  </div></footer>
  <a class="wa-float" href="#" onclick="chatWA('Hello EVOBIKE, I need help choosing a Surron');return false">WhatsApp Us</a>`;

  /* Bike cards where needed */
  const grid=document.getElementById('bike-grid');
  if(grid)grid.innerHTML=Object.values(BIKES).map(b=>`
    <article class="card reveal">
      <a href="${b.page}"><div class="imgbox"><img src="${b.img}" alt="${b.name}" loading="eager" fetchpriority="high"></div></a>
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

  /* Scroll reveal */
  const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('show')),{threshold:.1});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  notify('PAGE VISIT',{});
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
  const hero=document.getElementById('heroImg'); if(hero)hero.classList.add('flash');
  notify('GARAGE OPENED',{});
  setTimeout(()=>{document.getElementById('garage').classList.add('done');
  sessionStorage.setItem('evoOpened','1')},1900);
}
function skipGarage(){
  document.getElementById('garage').classList.add('done');
  sessionStorage.setItem('evoOpened','1');
}

/* SNOW - call startSnow() on homepage only */
function startSnow(){
  const c=document.getElementById('snow'); if(!c)return;
  const x=c.getContext('2d'); let W,H,flakes=[];
  function size(){W=c.width=c.offsetWidth;H=c.height=c.offsetHeight;
    flakes=Array.from({length:70},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.5+1,s:Math.random()+.4}));}
  size(); addEventListener('resize',size);
  (function draw(){
    x.clearRect(0,0,W,H); x.fillStyle='rgba(170,195,220,.85)';
    flakes.forEach(f=>{x.beginPath();x.arc(f.x,f.y,f.r,0,7);x.fill();
      f.y+=f.s; f.x+=Math.sin(f.y/30)*.3;
      if(f.y>H){f.y=-5;f.x=Math.random()*W}});
    requestAnimationFrame(draw);
  })();
}

/* COUNTDOWN */
function startCountdown(){
  const el=document.getElementById('countdown'); if(!el)return;
  setInterval(()=>{
    let end=new Date(new Date().getFullYear(),11,25),diff=Math.max(0,end-new Date());
    let d=Math.floor(diff/864e5),h=Math.floor(diff/36e5)%24,m=Math.floor(diff/6e4)%60,s=Math.floor(diff/1e3)%60;
    el.textContent=`Christmas Sale ends in ${d}d ${h}h ${m}m ${s}s`;
  },1000);
}
