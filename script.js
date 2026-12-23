const WA = "13347890592";

const BIKES = {
  lightbee: { name: "Surron Light Bee X", img: "lightbee.jpg", color: "Black / White", page: "lightbee.html", spec: "75km/h - 100km range - Lightweight" },
  ultrabee: { name: "Surron Ultra Bee", img: "ultrabee.jpg", color: "White", page: "ultrabee.html", spec: "90km/h - 140km range - More power" },
  stormbee: { name: "Surron Storm Bee", img: "stormbee.jpg", color: "Red / Black", page: "stormbee.html", spec: "110km/h - Full-size - Maximum power" }
};

const WA_ICON = '<img class="wa-icon" src="https://cdn.simpleicons.org/whatsapp/ffffff" alt="WhatsApp">';
const WA_GREEN = '<img class="wa-icon" src="https://cdn.simpleicons.org/whatsapp/128C4B" alt="WhatsApp">';

function notify(type, data) {
  if (type !== "NEW EVOBIKE ORDER") return;
  var payload = {};
  payload.type = type;
  payload.data = data;
  fetch("/api/notify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  }).catch(function () {});
}

function chatWA(m) {
  window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(m), "_blank");
}

function buyNow() {
  var t = document.querySelector("h1").textContent;
  var k = t.includes("Ultra") ? "ultrabee" : t.includes("Storm") ? "stormbee" : "lightbee";
  location.href = "checkout.html?bike=" + k;
}

function toggleMenu(o) {
  var d = document.getElementById("drawer");
  var b = document.getElementById("drawer-bg");
  if (d) d.classList.toggle("show", o);
  if (b) b.classList.toggle("show", o);
  document.body.style.overflow = o ? "hidden" : "";
}

document.addEventListener("DOMContentLoaded", function () {

  var h = document.getElementById("site-header");
  if (h) {
    h.innerHTML =
      '<div class="topbar"><div class="marquee">' +
      '<span>NEXT DAY DELIVERY WORLDWIDE</span><span>CHRISTMAS SALE - ALL SURRON $100</span><span>PAY ON WHATSAPP</span>' +
      '<span>NEXT DAY DELIVERY WORLDWIDE</span><span>CHRISTMAS SALE - ALL SURRON $100</span><span>PAY ON WHATSAPP</span>' +
      '</div></div>' +
      '<header><div class="wrap nav">' +
      '<a href="index.html"><img src="logo.png" alt="EVOBIKE"></a>' +
      '<nav class="menu"><a href="index.html">Home</a><a href="shop.html">Shop</a>' +
      '<a href="lightbee.html">Light Bee</a><a href="ultrabee.html">Ultra Bee</a><a href="stormbee.html">Storm Bee</a></nav>' +
      '<div style="display:flex;gap:10px;align-items:center">' +
      '<a class="btn" style="padding:10px 20px" href="shop.html">Order - $100</a>' +
      '<button class="burger" type="button" onclick="toggleMenu(true)">&#9776;</button>' +
      '</div></div></header>' +
      '<div id="drawer-bg" onclick="toggleMenu(false)"></div>' +
      '<aside id="drawer">' +
      '<button class="drawer-close" type="button" onclick="toggleMenu(false)">X</button>' +
      '<img src="logo.png" alt="EVOBIKE"><nav>' +
      '<a href="index.html">Home</a>' +
      '<a href="shop.html">Shop All Bikes</a>' +
      '<a href="lightbee.html">Light Bee X - $100</a>' +
      '<a href="ultrabee.html">Ultra Bee - $100</a>' +
      '<a href="stormbee.html">Storm Bee - $100</a>' +
      '<a href="warranty.pdf" target="_blank">Warranty Document</a>' +
      '</nav>' +
      '<button class="btn wa-btn" type="button" style="margin-top:auto;padding:16px;width:100%" onclick="chatWA(\'Hello EVOBIKE, I want to buy a Surron for $100\')">' + WA_ICON + ' Chat on WhatsApp</button>' +
      '</aside>';
  }

  var f = document.getElementById("site-footer");
  if (f) {
    f.innerHTML =
      '<footer><div class="wrap">' +
      '<img src="logo.png" alt="EVOBIKE">' +
      '<p style="margin-top:16px;font-weight:800;color:#128C4B">' + WA_GREEN + '<span>+1 334 789 0592</span></p>' +
      '<p style="color:#666;margin-top:8px">Email: evobike@gmail.com</p>' +
      '<p style="margin-top:14px;gap:18px!important">' +
      '<a href="warranty.pdf" target="_blank" style="color:#e10600;font-weight:700">Warranty</a>' +
      '<a href="inspection.pdf" target="_blank" style="color:#e10600;font-weight:700">Inspection</a>' +
      '<a href="shop.html" style="font-weight:700">Shop</a></p>' +
      '<p style="color:#999;font-size:14px;margin-top:20px">&copy; 2026 EVOBIKE - evobike.store</p>' +
      '</div></footer>' +
      '<a class="wa-float" href="#" onclick="chatWA(\'Hello EVOBIKE, I need help choosing a Surron\');return false">' + WA_ICON + '</a>';
  }

  document.querySelectorAll("button,a").forEach(function (el) {
    if (/whatsapp/i.test(el.textContent) && !el.querySelector(".wa-icon") && !el.classList.contains("wa-float")) {
      el.insertAdjacentHTML("afterbegin", WA_ICON);
      if (/chat|pay/i.test(el.textContent)) el.classList.add("wa-btn");
    }
  });

  var hp = document.querySelector(".hero-photo");
  if (hp && !hp.querySelector(".road")) {
    hp.insertAdjacentHTML("beforeend", '<div class="road"></div>');
  }

  var grid = document.getElementById("bike-grid");
  if (grid) {
    grid.innerHTML = Object.values(BIKES).map(function (b) {
      return '<article class="card reveal">' +
        '<a href="' + b.page + '"><div class="imgbox"><img src="' + b.img + '" alt="' + b.name + '"></div></a>' +
        '<div class="card-body"><span class="badge">CHRISTMAS SALE</span>' +
        '<h3 style="font-size:21px;font-weight:900;margin-top:12px">' + b.name + '</h3>' +
        '<p style="color:#666;font-size:14px;margin-top:6px">' + b.spec + '</p>' +
        '<p style="margin-top:8px"><b>Colour:</b> ' + b.color + '</p>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px">' +
        '<div><span class="old">$4,499</span><p class="price">$100</p></div>' +
        '<a class="btn" href="' + b.page + '">View Bike</a></div>' +
        '<p class="stock">In stock - next day delivery</p>' +
        '</div></article>';
    }).join("");
  }

  if (location.pathname.includes("bee.html")) {
    document.body.classList.add("has-sticky");
    document.body.insertAdjacentHTML("beforeend",
      '<div class="sticky-buy" id="stickyBuy">' +
      '<div><span class="old">$4,499</span><p class="price" style="font-size:26px;line-height:1">$100</p></div>' +
      '<button class="btn" type="button" onclick="buyNow()">Buy Now</button></div>');
    setTimeout(function () {
      document.getElementById("stickyBuy").classList.add("show");
    }, 500);
  }

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) e.target.classList.add("show");
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal").forEach(function (el) {
    io.observe(el);
  });
});

function startSnow() {
  var c = document.getElementById("snow");
  if (!c) return;
  var x = c.getContext("2d"), W, H, fl = [];
  function size() {
    W = c.width = c.offsetWidth;
    H = c.height = c.offsetHeight;
    fl = Array.from({ length: innerWidth < 800 ? 38 : 70 }, function () {
      return { x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.5 + 1, s: Math.random() + 0.4 };
    });
  }
  size();
  addEventListener("resize", size);
  (function draw() {
    x.clearRect(0, 0, W, H);
    x.fillStyle = "rgba(170,195,220,.85)";
    fl.forEach(function (a) {
      x.beginPath();
      x.arc(a.x, a.y, a.r, 0, 7);
      x.fill();
      a.y += a.s;
      if (a.y > H) { a.y = -5; a.x = Math.random() * W; }
    });
    requestAnimationFrame(draw);
  })();
}

function startCountdown() {
  var el = document.getElementById("countdown");
  if (!el) return;
  function tick() {
    var end = new Date(new Date().getFullYear(), 11, 25);
    var d = Math.max(0, end - new Date());
    el.textContent = "Christmas Sale ends in " +
      Math.floor(d / 864e5) + "d " +
      (Math.floor(d / 36e5) % 24) + "h " +
      (Math.floor(d / 6e4) % 60) + "m " +
      (Math.floor(d / 1e3) % 60) + "s";
  }
  tick();
  setInterval(tick, 1000);
}

["contextmenu", "copy", "cut", "selectstart"].forEach(function (ev) {
  document.addEventListener(ev, function (e) {
    if (!e.target.closest("input,select,textarea")) e.preventDefault();
  });
});

document.addEventListener("dragstart", function (e) {
  e.preventDefault();
});

document.addEventListener("keydown", function (e) {
  var k = (e.key || "").toLowerCase();
  if ((e.ctrlKey || e.metaKey) && ["c", "x", "u", "s", "a"].includes(k)) {
    if (!e.target.closest("input,select,textarea")) e.preventDefault();
  }
  if (e.key === "F12") e.preventDefault();
});
