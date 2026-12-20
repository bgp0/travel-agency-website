// Wander Atlas — demo interactions (no external dependencies)
(function () {
  "use strict";

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  // Trip catalogue + region filter
  var trips = [
    { name: "Kyoto in Spring", region: "asia", days: 9, price: 1890, glyph: "🌸",
      art: "linear-gradient(140deg,#f7c8d8,#e88ca0)",
      blurb: "Temples at dawn, tea houses in Gion and a rail day-trip to Nara's deer park." },
    { name: "Lisbon & the Coast", region: "europe", days: 6, price: 990, glyph: "🚋",
      art: "linear-gradient(140deg,#f9d976,#f39f5a)",
      blurb: "Tram-lined hills, custard tarts in Belém and surf towns along the Atlantic." },
    { name: "Patagonia Wild", region: "americas", days: 12, price: 2280, glyph: "🏔️",
      art: "linear-gradient(140deg,#a8d8ea,#5b8eaa)",
      blurb: "Granite towers, glacier lagoons and estancia nights under southern stars." },
    { name: "Marrakech & the Atlas", region: "africa", days: 8, price: 1440, glyph: "🕌",
      art: "linear-gradient(140deg,#f6bd60,#e07a5f)",
      blurb: "Medina mornings, a Berber village trek and one night in the Agafay desert." },
    { name: "Hanoi & Ha Long Bay", region: "asia", days: 7, price: 1050, glyph: "⛵",
      art: "linear-gradient(140deg,#95d5b2,#40916c)",
      blurb: "Street-food trails, limestone karsts and an overnight cruise on the bay." },
    { name: "Iceland Ring Road", region: "europe", days: 10, price: 2150, glyph: "🌋",
      art: "linear-gradient(140deg,#cdb4db,#7f8cbd)",
      blurb: "Waterfalls, black beaches and — with luck — the northern lights." }
  ];

  var grid = document.getElementById("tripGrid");
  var empty = document.getElementById("emptyNote");

  function money(n) { return "$" + n.toLocaleString("en-US"); }

  function renderTrips(filter) {
    var shown = trips.filter(function (t) { return filter === "all" || t.region === filter; });
    grid.innerHTML = shown.map(function (t) {
      return '<article class="trip-card">' +
        '<div class="trip-art" style="background:' + t.art + '">' +
          '<span class="region">' + t.region + '</span><span class="glyph">' + t.glyph + "</span></div>" +
        '<div class="trip-body"><h3>' + t.name + "</h3><p>" + t.blurb + "</p>" +
        '<div class="trip-meta"><span class="days">' + t.days + ' days</span>' +
        '<span class="price">from ' + money(t.price) + "</span></div></div></article>";
    }).join("");
    empty.hidden = shown.length > 0;
  }
  renderTrips("all");

  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      renderTrips(btn.dataset.filter);
    });
  });

  // Holiday cost estimator
  var dest = document.getElementById("destSelect");
  var days = document.getElementById("daysRange");
  var daysOut = document.getElementById("daysOut");
  var travellers = document.getElementById("travellersSelect");
  var total = document.getElementById("estimateTotal");
  var detail = document.getElementById("estimateDetail");
  var styleNames = { "0.8": "Backpacker", "1": "Comfort", "1.6": "Luxury" };

  function updateEstimate() {
    var style = document.querySelector('input[name="style"]:checked').value;
    var d = Number(days.value), t = Number(travellers.value);
    var sum = Math.round(Number(dest.value) * d * t * Number(style));
    daysOut.textContent = d;
    total.textContent = money(sum);
    detail.textContent = d + " days · " + t + (t === 1 ? " traveller" : " travellers") + " · " + styleNames[style];
  }
  [dest, days, travellers].forEach(function (el) { el.addEventListener("input", updateEstimate); });
  document.querySelectorAll('input[name="style"]').forEach(function (r) {
    r.addEventListener("change", updateEstimate);
  });
  updateEstimate();

  // Contact form validation
  var form = document.getElementById("contactForm");
  var msg = document.getElementById("formMsg");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("nameInput").value.trim();
    var email = document.getElementById("emailInput").value.trim();
    if (!name) { msg.textContent = "Please add your name so we know who to write to."; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = "That email looks incomplete — please check it."; return; }
    msg.textContent = "Thanks, " + name.split(" ")[0] + "! Your itinerary request is in — expect a reply within one working day. (Demo only, nothing was sent.)";
    form.reset();
  });
})();
