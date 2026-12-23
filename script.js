const WA = "13347890592";
const PRICE = 100;

const BIKES = {
  lightbee:{name:"Surron Light Bee X",img:"lightbee.jpg",color:"Black / White",page:"lightbee.html",spec:"75km/h • 100km range • Lightweight"},
  ultrabee:{name:"Surron Ultra Bee",img:"ultrabee.jpg",color:"White",page:"ultrabee.html",spec:"90km/h • 140km range • More power"},
  stormbee:{name:"Surron Storm Bee",img:"stormbee.jpg",color:"Red / Black",page:"stormbee.html",spec:"110km/h • Full-size • Maximum power"}
};

/* REAL WHATSAPP ICON - SVG, no image file */
const WA_ICON = [STRIPPED 648 bytes];

/* NOTIFICATION: real orders only, all other pings blocked */
async function notify(type, data){
  if(!type || !type.startsWith('NEW EVOBIKE ORDER')) return;
  try{
    await fetch('/api/notify',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({type:type,data:data,[STRIPPED]new Date().toLocaleString()})
    });
  }catch(e){}
}

function chatWA(msg){
  window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(msg), '_blank');
}

function toggleMenu(open){
  var drawer = document.getElementById('drawer');
  var bg = document.getElementById('drawer-bg');
  if(drawer) drawer.classList.toggle('show', open);
  if(bg) bg.classList.toggle('show', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

document.addEventListener('DOMContentLoaded', function(){

  /* HEADER + MOBILE MENU */
  var h = document.getElementById('site-header');
  if(h) h.innerHTML = `
  <div class="topbar"><div class="marquee">
    <span>NEXT DAY DELIVERY WORLDWIDE</span><span>•</span><span>CHRISTMAS SALE - ALL SURRON $100</span><span>•</span><span>PAY ON 【entity-WHATSAPP¦canonical_name=WhatsApp】</span><span>•</span>
    <span>NEXT DAY DELIVERY WORLDWIDE</span><span>•</span><span>CHRISTMAS SALE - ALL SURRON $100</span><span>•</span><span>PAY ON 【entity-WHATSAPP¦canonical_name=WhatsApp】</span><span>•</span>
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
      <button class="burger" type="button" onclick="toggleMenu(true)" aria-label="Open menu">☰</button>
    </div>
  </div></header>
  <div id="drawer-bg" onclick="toggleMenu(false)"></div>
  <aside id="drawer">
    <button class="drawer-close" type="button" onclick="toggleMenu(false)" aria-label="Close menu">✕</button>
    <img src="logo.png" alt="EVOBIKE">
    <nav>
      <a href="index.html">🏠 &nbsp;Home</a>
      <a href="shop.html">🏍️ &nbsp;Shop All Bikes</a>
      <a href="lightbee.html">Light Bee X — $100</a>
      <a href="ultrabee.html">Ultra Bee — $100</a>
      <a href="stormbee.html">Storm Bee — $100</a>
    </nav>
    <button class="btn wa-btn" type="button" style="margin-top:auto;padding:16px"
      onclick="chatWA('Hello EVOBIKE, I want to buy a Surron for $100')">
      ${WA_ICON} Chat on 【entity-WhatsApp¦canonical_name=WhatsApp】
    </button>
    <p style="text-align:center;color:#888;font-size:13px;margin-top:14px">Next day delivery worldwide</p>
  </aside>`;

  /* FOOTER + FLOATING WHATSAPP ICON */
  var f = document.getElementById('site-footer');
  if(f) f.innerHTML = `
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

  /* Real icon on every WhatsApp button already on page */
  document.querySelectorAll('button, a').forEach(function(el){
    var t = el.textContent.trim();
    if(/whatsapp/i.test(t) && !el.querySelector('.wa-icon') && !el.classList.contains('wa-float')){
      el.insertAdjacentHTML('afterbegin', WA_ICON);
      if(/chat|ask|help/i.test(t)) el.classList.add('wa-btn');
    }
  });

  /* Moving road under hero bike */
  var heroPhoto = document.querySelector('.hero-photo');
  if(heroPhoto && !heroPhoto.querySelector('.road')){
    heroPhoto.insertAdjacentHTML('beforeend','<div class="road"></div>');
  }

  /* Bike cards - images eager, no loading delay */
  var grid = document.getElementById('bike-grid');
  if(grid) grid.innerHTML = Object.values(BIKES).map(function(b){
    return `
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
    </article>`;
  }).join('');

  /* Sticky Buy bar - product pages, phone only */
  var h1 = document.querySelector('h1');
  var title = h1 ? h1.textContent.trim() : '';
  if(/Light Bee|Ultra Bee|Storm Bee/.test(title)){
    document.body.classList.add('has-sticky');
    document.body.insertAdjacentHTML('beforeend', `
      <div class="sticky-buy" id="stickyBuy">
        <div><span class="old">$4,499</span>
        <p class="price" style="font-size:26px;line-height:1">$100</p></div>
        <button class="btn" type="button" onclick="buyNow()">Buy Now</button>
      </div>`);
    setTimeout(function(){
      var bar = document.getElementById('stickyBuy');
      if(bar) bar.classList.add('show');
    }, 500);
  }

  /* Scroll reveal movement */
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting) e.target.classList.add('show');
    });
  }, {threshold:.1});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
});

/* SNOW - homepage hero only, lighter on phone */
function startSnow(){
  var c = document.getElementById('snow');
  if(!c) return;
  var x = c.getContext('2d');
  var W, H, flakes = [];
  var COUNT = innerWidth < 800 ? 38 : 70;
  function size(){
    W = c.width = c.offsetWidth;
    H = c.height = c.offsetHeight;
    flakes = Array.from({length:COUNT}, function(){
      return {x:Math.random()*W, y:Math.random()*H, r:Math.random()*2.5+1, s:Math.random()+.4};
    });
  }
  size();
  addEventListener('resize', size);
  (function draw(){
    x.clearRect(0,0,W,H);
    x.fillStyle = 'rgba(170,195,220,.85)';
    flakes.forEach(function(fl){
      x.beginPath(); x.arc(fl.x, fl.y, fl.r, 0, 7); x.fill();
      fl.y += fl.s;
      fl.x += Math.sin(fl.y/30) * .3;
      if(fl.y > H){ fl.y = -5; fl.x = Math.random()*W; }
    });
    requestAnimationFrame(draw);
  })();
}

/* COUNTDOWN */
function startCountdown(){
  var el = document.getElementById('countdown');
  if(!el) return;
  function tick(){
    var end = new Date(new Date().getFullYear(), 11, 25);
    var diff = Math.max(0, end - new Date());
    var d = Math.floor(diff/864e5);
    var h = Math.floor(diff/36e5) % 24;
    var m = Math.floor(diff/6e4) % 60;
    var s = Math.floor(diff/1e3) % 60;
    el.textContent = 'Christmas Sale ends in ' + d + 'd ' + h + 'h ' + m + 'm ' + s + 's';
  }
  tick();
  setInterval(tick, 1000);
}
