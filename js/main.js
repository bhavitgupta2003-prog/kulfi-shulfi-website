/* Kulfi Shulfi — shared behaviour: header/footer, rendering, forms, animations */
(function () {
  "use strict";
  var KS = window.KS || { config: {}, stick: [], sugarfree: [], slice: [], family: [], protein: [], stores: [], jobs: [] };
  var C = KS.config || {};
  /* cache-busting: reuse the ?v= number from this script tag so replaced photos show up straight away */
  var VER = (((document.currentScript || {}).src || "").match(/[?&]v=(\d+)/) || [])[1] || "";
  var bust = function (u) { return u && VER && u.indexOf("?") < 0 ? u + "?v=" + VER : u; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  var ICON = {
    pin: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };
  window.KS_ICON = ICON;

  /* ---------- Header & footer ---------- */
  var page = document.body.getAttribute("data-page") || "";
  var links = [
    ["home", "index.html", "Home"],
    ["kulfis", "kulfis.html", "Our Kulfis"],
    ["stores", "stores.html", "Store Locator"],
    ["business", "business.html", "Business Enquiries"]
  ];
  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="container nav">' +
      '<a class="brand" href="index.html" aria-label="Kulfi Shulfi home"><img src="assets/img/brand/logo.png" alt="" width="74" height="58"><span>Kulfi Shulfi</span></a>' +
      '<button class="menu-btn" aria-expanded="false" aria-controls="nav-links" aria-label="Toggle menu"><span></span></button>' +
      '<ul class="nav-links" id="nav-links">' +
      links.map(function (l) {
        var cur = l[0] === page ? ' aria-current="page"' : "";
        var cls = l[0] === "business" ? ' class="cta"' : "";
        return "<li" + cls + '><a href="' + l[1] + '"' + cur + ">" + l[2] + "</a></li>";
      }).join("") + "</ul></div>";
    var msg = "Hand-crafted kulfis made for you. Partner with Kulfi Shulfi for supply, white-label and custom flavours.";
    var bar = document.createElement("div");
    bar.className = "announce";
    bar.innerHTML = '<a href="business.html"><div class="announce-track">' +
      [1, 2, 3, 4, 5, 6].map(function () { return "<span>" + msg + "</span>"; }).join("") + "</div></a>";
    header.parentNode.insertBefore(bar, header);
    var btn = $(".menu-btn", header), nav = $("#nav-links", header);
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }); });
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    var contact = [];
    if (C.email) contact.push('<li><a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a></li>");
    if (C.phone) contact.push('<li><a href="tel:' + esc(C.phone.replace(/\s/g, "")) + '">' + esc(C.phone) + "</a></li>");
    if (C.phone2) contact.push('<li><a href="tel:' + esc(C.phone2.replace(/\s/g, "")) + '">' + esc(C.phone2) + "</a></li>");
    if (C.phone3) contact.push('<li><a href="tel:' + esc(C.phone3.replace(/\s/g, "")) + '">' + esc(C.phone3) + "</a></li>");
    if (C.address) contact.push("<li>" + esc(C.address) + "</li>");
    if (!contact.length) contact.push('<li class="muted-note">Contact details coming soon.</li>');
    var soc = [["instagram", "IG"], ["facebook", "FB"], ["youtube", "YT"], ["linkedin", "in"], ["whatsapp", "WA"]]
      .filter(function (s) { return C[s[0]]; })
      .map(function (s) { return '<a href="' + esc(C[s[0]]) + '" target="_blank" rel="noopener" aria-label="' + s[0] + '">' + s[1] + "</a>"; }).join("");
    footer.innerHTML =
      '<div class="container"><div class="footer-grid">' +
      '<div class="foot-brand"><img src="assets/img/brand/logo.png" alt="Kulfi Shulfi logo" width="122" height="96" loading="lazy">' +
      "<p>Bringing back the taste of traditional kulfi, one bite at a time.</p>" +
      (soc ? '<div class="socials">' + soc + "</div>" : "") + "</div>" +
      '<div><h4>Explore</h4><ul><li><a href="index.html">Home</a></li><li><a href="kulfis.html">Our Kulfis</a></li><li><a href="stores.html">Store Locator</a></li></ul></div>' +
      '<div><h4>Our Kulfis</h4><ul><li><a href="kulfis.html#stick">Stick Kulfis</a></li><li><a href="kulfis.html#family">Slice &amp; Family Packs</a></li><li><a href="kulfis.html#sugarfree">Sugar-Free &amp; Protein</a></li></ul></div>' +
      '<div><h4>Work with us</h4><ul><li><a href="business.html">Business Enquiries</a></li><li><a href="business.html#enquiry">Partner With Us</a></li></ul></div>' +
      "<div><h4>Contact</h4><ul>" + contact.join("") + "</ul></div></div>" +
      '<div class="footer-bottom"><span>&copy; ' + new Date().getFullYear() + " Kulfi Shulfi. All rights reserved.</span><span>Images are for representation purposes only.</span></div></div>";
  }

  /* ---------- Product cards ---------- */
  var BADGES = {
    sugarfree: '<span class="badge-sym sf" title="Sugar free"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="7" width="11" height="11" rx="2"/><path d="M5 11h11M9 7v4"/><path d="M3 3l18 18" stroke-width="2.4"/></svg><b>Sugar Free</b></span>',
    protein: '<span class="badge-sym pr" title="Protein"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9v6M5 6v12M19 6v12M22 9v6M5 12h14"/></svg><b>Protein</b></span>'
  };
  function productCard(p, tag, badge) {
    return '<article class="product reveal"><div class="img">' + (badge && BADGES[badge] ? BADGES[badge] : "") + (p.image ? '<img src="' + esc(bust(p.image)) + '" alt="' + esc(p.name) + '" width="1000" height="667" loading="lazy">' : '<span class="no-photo">Photo coming soon</span>') + "</div>" +
      '<div class="body"><h3>' + esc(p.name) + "</h3>" + (p.desc ? "<p>" + esc(p.desc) + "</p>" : "") + (tag ? '<span class="tag">' + esc(tag) + "</span>" : "") + "</div></article>";
  }
  $$("[data-products]").forEach(function (el) {
    var key = el.getAttribute("data-products");
    var list = KS[key] || [];
    el.innerHTML = list.map(function (p) { return productCard(p, key === "protein" ? "Coming soon" : "", key === "sugarfree" || key === "protein" ? key : ""); }).join("");
    var c = document.querySelector('[data-count="' + key + '"]');
    if (c) c.textContent = list.length + (list.length === 1 ? " flavour" : " flavours");
  });
  $$("[data-flavour-count]").forEach(function (el) { el.textContent = (KS[el.getAttribute("data-flavour-count")] || []).length; });

  // Client logos (edit KS.clients in data.js). No logo file? The name is shown as text.
  $$("[data-clients]").forEach(function (el) {
    el.innerHTML = (KS.clients || []).map(function (c) {
      return '<div class="client reveal">' + (c.logo ? '<img src="' + esc(c.logo) + '" alt="' + esc(c.name) + '" loading="lazy">' : '<span class="client-name">' + esc(c.name) + "</span>") + "</div>";
    }).join("");
  });

  // Protein coming soon
  var soon = $("[data-protein]");
  if (soon) {
    soon.innerHTML = (KS.protein || []).map(function (p) {
      return '<div class="soon-card reveal"><div class="ph">' + (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + ' protein kulfi" loading="lazy">' : "Photo coming soon") + "</div><span>Coming soon</span><h3>" + esc(p.name) + " Protein Kulfi</h3></div>";
    }).join("");
  }

  /* ---------- Catalogue category tabs highlight ---------- */
  var catLinks = $$(".cat-nav a");
  if (catLinks.length && "IntersectionObserver" in window) {
    var secs = catLinks.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); }).filter(Boolean);
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) catLinks.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    secs.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Stores ---------- */
  var storeGrid = $("[data-stores]");
  if (storeGrid) {
    var stores = KS.stores || [];
    var input = $("#store-search"), count = $("#store-count"), layout = $("#store-layout");
    var render = function (q) {
      q = (q || "").trim().toLowerCase();
      var list = stores.filter(function (s) { return !q || [s.name, s.area, s.address].join(" ").toLowerCase().indexOf(q) > -1; });
      if (count) count.textContent = stores.length ? list.length + " of " + stores.length + " stores" : "";
      if (!stores.length) {
        storeGrid.innerHTML = '<div class="empty"><div class="big">' + ICON.pin + '</div><h3>Our store list is on its way</h3><p class="lead" style="margin:0 auto">We\'re adding our outlets here. Check back soon to find a Kulfi Shulfi near you.</p></div>';
      } else if (!list.length) {
        storeGrid.innerHTML = '<div class="empty"><h3>No stores match "' + esc(q) + '"</h3><p>Try a different area or locality.</p></div>';
      } else {
        storeGrid.innerHTML = list.map(function (s) {
          var inner = '<span class="sl-area">' + esc(s.area || s.name) + "</span>" +
            (s.address ? '<span class="sl-addr">' + esc(s.address) + "</span>" : "") +
            (s.mapsUrl ? '<span class="sl-go" aria-hidden="true">' + ICON.arrow + "</span>" : "");
          return s.mapsUrl
            ? '<a class="store-link" href="' + esc(s.mapsUrl) + '" target="_blank" rel="noopener" aria-label="' + esc((s.area || s.name) + " on Google Maps") + '">' + inner + "</a>"
            : '<div class="store-link is-plain">' + inner + "</div>";
        }).join("");
      }
    };
    render("");
    if (input) input.addEventListener("input", function () { render(input.value); });
    if (!stores.length) { var tools = $(".store-tools"); if (tools) tools.style.display = "none"; }

    // Optional interactive map: only if at least one store has coordinates
    var geo = stores.filter(function (s) { return typeof s.lat === "number" && typeof s.lng === "number"; });
    if (geo.length && layout) {
      layout.classList.add("has-map");
      var mapEl = document.createElement("div"); mapEl.id = "map"; mapEl.setAttribute("aria-label", "Map of Kulfi Shulfi stores"); layout.appendChild(mapEl);
      var css = document.createElement("link"); css.rel = "stylesheet"; css.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"; document.head.appendChild(css);
      var js = document.createElement("script"); js.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
      js.onload = function () {
        var map = L.map("map", { scrollWheelZoom: false });
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap contributors", maxZoom: 19 }).addTo(map);
        var pts = geo.map(function (s) {
          L.marker([s.lat, s.lng]).addTo(map).bindPopup("<strong>" + esc(s.name) + "</strong><br>" + esc(s.address || "") + (s.mapsUrl ? '<br><a href="' + esc(s.mapsUrl) + '" target="_blank" rel="noopener">Get directions</a>' : ""));
          return [s.lat, s.lng];
        });
        map.fitBounds(pts, { padding: [40, 40], maxZoom: 15 });
      };
      document.body.appendChild(js);
    }
  }

  /* ---------- Jobs ---------- */
  var jobsEl = $("[data-jobs]");
  if (jobsEl) {
    var jobs = KS.jobs || [];
    jobsEl.innerHTML = jobs.length ? jobs.map(function (j) {
      return '<article class="job reveal"><div><h3>' + esc(j.title) + '</h3><div class="meta">' +
        (j.location ? '<span class="pill">' + esc(j.location) + "</span>" : "") + (j.type ? '<span class="pill">' + esc(j.type) + "</span>" : "") + "</div>" +
        (j.description ? "<p>" + esc(j.description) + "</p>" : "") + '</div><a class="btn btn-primary" href="#apply" data-role="' + esc(j.title) + '">Apply Now</a></article>';
    }).join("") : '<div class="empty"><h3>No open positions right now</h3><p class="lead" style="margin:0 auto">But we\'re always keen to meet passionate people. Send us a general application below.</p></div>';
    $$("[data-role]", jobsEl).forEach(function (a) {
      a.addEventListener("click", function () { var f = $("#position"); if (f) f.value = a.getAttribute("data-role"); });
    });
  }

  /* ---------- Forms ---------- */
  $$("form[data-form]").forEach(function (form) {
    var status = $(".form-status", form);
    var show = function (type, msg) { status.className = "form-status show " + type; status.textContent = msg; };
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var hp = form.querySelector('[name="_gotcha"]'); if (hp && hp.value) return; // spam trap
      var endpoint = form.getAttribute("data-form") === "careers" ? C.careersFormEndpoint : C.businessFormEndpoint;
      if (!endpoint) { show("err", "This form isn't connected yet, so your message wasn't sent. Please check back soon."); return; }
      var btn = $('button[type="submit"]', form), label = btn.textContent;
      btn.disabled = true; btn.textContent = "Sending…";
      fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); show("ok", "Thank you! We've received your message and will get back to you soon."); })
        .catch(function () { show("err", "Sorry, something went wrong while sending. Please try again in a moment."); })
        .then(function () { btn.disabled = false; btn.textContent = label; });
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var obs = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) : null;
  $$(".reveal").forEach(function (el) { obs ? obs.observe(el) : el.classList.add("in"); });

  /* ---------- Auto-running carousel ---------- */
  $$(".carousel").forEach(function (car) {
    var slides = $$(".slide", car), dots = $$(".dot", car), i = 0, timer = null;
    if (slides.length < 2) return;
    function show(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle("is-active", k === i); });
      dots.forEach(function (d, k) { d.classList.toggle("is-active", k === i); });
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function start() { stop(); timer = setInterval(function () { show(i + 1); }, 5000); }
    dots.forEach(function (d, k) { d.addEventListener("click", function () { show(k); start(); }); });
    var pv = $(".car-arrow.prev", car), nx = $(".car-arrow.next", car);
    if (pv) pv.addEventListener("click", function () { show(i - 1); start(); });
    if (nx) nx.addEventListener("click", function () { show(i + 1); start(); });
    car.addEventListener("mouseenter", stop);
    car.addEventListener("mouseleave", start);
    document.addEventListener("visibilitychange", function () { if (document.hidden) { stop(); } else { start(); } });
    if (!window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches) start();
  });
})();
