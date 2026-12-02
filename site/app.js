(function () {
  "use strict";
  var S = window.GM_SITE, $ = function (s, r) { return (r || document).querySelector(s); };
  var main = $("#main");

  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  // hrefs: a key in S.links, an in-page "#/route", or a full URL. Missing links render as a draft marker.
  function href(h) { if (!h) return null; if (h.charAt(0) === "#" || /^https?:/.test(h)) return h; return S.links[h] || null; }
  function btn(c, cls) {
    var u = href(c.href), ext = u && /^https?:/.test(u);
    if (!u) return '<span class="draft">' + esc(c.label) + ' · link to confirm</span>';
    return '<a class="' + (cls || "btn-p") + '" href="' + esc(u) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + esc(c.label) + (ext ? " ↗" : "") + "</a>";
  }
  var DRAFT = '<span class="draft">Draft · staff to write</span>';
  function txt(t) { return t ? esc(t) : DRAFT; }
  function stageById(k) { return S.stages.filter(function (s) { return s.key === k; })[0]; }
  function endCta(c, lead) {
    return '<section class="endcta"><p class="eyebrow">Your next step</p><h2>' + esc(lead || "Ready?") + "</h2>" +
      '<div class="btns">' + btn(c) + "</div>" + (c.note ? '<p class="small">' + esc(c.note) + "</p>" : "") + "</section>";
  }

  // ---- seasons ----
  function seasonFor(d) {
    var md = (d.getMonth() + 1) * 100 + d.getDate(), best = S.seasons[S.seasons.length - 1];
    S.seasons.forEach(function (s) { if (s.start[0] * 100 + s.start[1] <= md) best = s; });
    return best;
  }
  function currentSeason() {
    var q = new URLSearchParams(location.search).get("season") || sessionStorageGet("gm-season");
    var hit = S.seasons.filter(function (s) { return s.key === q; })[0];
    return hit || seasonFor(new Date());
  }
  function sessionStorageGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function sessionStorageSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }

  // ---- pages ----
  function home() {
    var se = currentSeason(), a = S.services;
    var rgf = S.stages.map(function (s, i) {
      return '<div class="card"><span class="stagenum">0' + (i + 1) + "</span><h3>" + esc(s.name) + "</h3><p>" + esc(s.def) + "</p>" + btn(s.cta) + "</div>";
    }).join("");
    var pillars = S.pillars.map(function (p) {
      return '<div class="card"><p class="eyebrow">' + esc(p.sub) + "</p><h3>" + esc(p.name) + "</h3><ul>" +
        p.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + '</ul><a class="btn-g" href="' + p.to + '">Learn more</a></div>';
    }).join("");
    var evs = S.featuredEvents.length ? '<div class="cards">' + S.featuredEvents.slice(0, 3).map(function (e) {
      return '<div class="card"><h3>' + esc(e.title) + "</h3><p>" + esc(e.when) + "</p>" + btn({ label: "Details", href: e.url }, "btn-g") + "</div>";
    }).join("") + "</div>" :
      '<div class="events-empty">Featured events will appear here from Church Center (up to three, changing with each season). <span class="draft">Placeholder</span></div>';
    return '<section class="wrap hero"><p class="eyebrow">Monroe, Georgia</p><h1>' + esc(S.mission) + "</h1>" +
      '<p class="lede">Rooted, Growing, Fruitful.</p><div class="btns">' + btn({ label: "Plan a Visit", href: "#/plan-a-visit" }) + btn({ label: "Watch Online", href: "#/watch" }, "btn-g") + "</div></section>" +
      '<section class="wrap blk"><p class="eyebrow">Sunday gatherings</p><div class="sundays"><div class="times">' +
      a.map(function (t) { var p = t.split(" "); return "<div><b>" + esc(p[0]) + "</b><span>" + esc(p[1]) + "</span></div>"; }).join("") +
      "</div><div><b>" + esc(S.address) + "</b></div></div></section>" +
      '<section class="rgf"><div class="wrap"><p class="eyebrow" style="color:inherit;opacity:.7">The pathway</p><h2>Rooted, Growing, Fruitful</h2><div class="cards">' + rgf + "</div></div></section>" +
      '<section class="wrap blk"><p class="eyebrow">This season · ' + esc(se.name) + '</p><div class="season"><p class="eyebrow">Your next step</p><div class="step">' + esc(se.step) + "</div><p>" + esc(se.why) + "</p>" +
      '<div class="btns">' + btn(se.cta) + "</div></div></section>" +
      '<section class="wrap blk pillars"><p class="eyebrow">Mission and vision</p><h2>' + esc(S.mission) + '</h2><p class="lede" style="margin:0 0 24px">' + esc(S.pillarsIntro) + '</p><div class="cards">' + pillars + "</div></section>" +
      '<section class="wrap blk"><p class="eyebrow">Coming up</p><h2>Featured events</h2>' + evs + '<div class="btns">' + btn({ label: "All events", href: "events" }, "btn-g") + "</div></section>" +
      '<div class="wrap">' + endCta({ label: "Take a Next Step", href: "nextStepForm", note: "A real person answers within 48 hours." }, "Not sure where to start?") + "</div>";
  }

  function head(h, extra) {
    var chips = "";
    if (h.stage !== undefined) {
      chips = '<div class="where" aria-label="Where this sits on the pathway">' + S.stages.map(function (s) {
        return '<span class="chip' + (s.key === h.stage ? " on" : "") + '">' + esc(s.name) + "</span>";
      }).join("") + "</div>";
    }
    return '<section class="wrap page-head"><p class="eyebrow">' + (h.stage ? "On the pathway: " + esc(stageById(h.stage).name) : "Ministries") + "</p><h1>" + esc(h.title) + "</h1>" +
      '<p class="lede">' + txt(h.why) + "</p>" + (h.stage ? '<p class="small" style="margin:14px 0 0">' + esc(stageById(h.stage).name) + ": " + esc(stageById(h.stage).def) + "</p>" : "") + chips + (extra || "") + "</section>";
  }
  function mlist(list) {
    return '<ul class="mlist">' + list.map(function (m) {
      return "<li><b>" + esc(m.name) + (m.external ? ' <span class="small">(external link)</span>' : "") + "</b><span>" + txt(m.line) + "</span></li>";
    }).join("") + "</ul>";
  }
  function hub(key) {
    var h = S.hubs[key], body = "";
    if (h.groups) body = h.groups.map(function (g) {
      return '<h2 style="margin-top:36px">' + esc(g.name) + ' <span class="small">· ' + esc(g.sub) + "</span></h2>" + mlist(g.ministries);
    }).join("");
    else body = mlist(h.ministries);
    return head(h) + '<section class="wrap blk" style="padding-top:36px">' + (h.altTitle ? '<p class="small">Tab label to confirm: ' + esc(h.title) + " or " + esc(h.altTitle) + ".</p>" : "") + body + "</section>" +
      '<div class="wrap">' + endCta(h.cta) + "</div>";
  }
  function nextSteps() {
    var h = S.hubs["next-steps"];
    var rows = S.stages.map(function (s, i) {
      return '<div class="stage-row"><div><span class="stagenum">0' + (i + 1) + "</span><h2>" + esc(s.name) + "</h2></div><div><p style=\"margin:0\">" + esc(s.def) + '</p><div class="chips">' +
        s.items.map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div>" +
        (s.note ? '<p class="small">' + esc(s.note) + ' <span class="draft">Draft · wording to confirm</span></p>' : "") + btn(s.cta, "btn-g") + "</div></div>";
    }).join("");
    return head({ title: h.title, why: h.why }) + '<section class="wrap blk" style="padding-top:12px"><p class="lede" style="margin:0 0 20px">' + esc(h.intro) + ' <span class="draft">Draft · staff to confirm</span></p>' + rows + "</section>" +
      '<div class="wrap">' + endCta(h.cta) + "</div>";
  }
  function stub(key) {
    var s = S.stubs[key];
    return '<section class="wrap page-head"><p class="eyebrow">Coming in the next build phase</p><h1>' + esc(s.title) + "</h1>" +
      '<p class="lede"><span class="draft">Draft · staff to write</span> This page is outlined in the build plan and waits for staff content.</p></section><div class="wrap">' + endCta(s.cta) + "</div>";
  }

  // ---- router ----
  var routes = { "": home, "next-steps": nextSteps, "next-gen": function () { return hub("next-gen"); }, "adults": function () { return hub("adults"); }, "mission": function () { return hub("mission"); } };
  var titles = { "": "Grace Monroe", "next-steps": "Next Steps", "next-gen": "Next Gen", "adults": "Adults", "mission": "Mission" };
  function render() {
    var key = location.hash.replace(/^#\/?/, "").split("?")[0];
    var fn = routes[key], title = titles[key];
    if (!fn && S.stubs[key]) { fn = function () { return stub(key); }; title = S.stubs[key].title; }
    if (!fn) { key = ""; fn = routes[""]; title = titles[""]; }
    main.innerHTML = fn();
    document.title = key ? title + " · Grace Monroe" : "Grace Monroe";
    Array.prototype.forEach.call(document.querySelectorAll("nav a"), function (a) {
      if (a.getAttribute("href") === "#/" + key) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    $("#nav").classList.remove("open"); $("#menu").setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0); main.focus({ preventScroll: true });
  }
  window.addEventListener("hashchange", render);

  // ---- chrome ----
  $("#foot-links").innerHTML = btn({ label: "All events", href: "events" }, "x") .replace('class="x"', "") +
    '<a href="#/about">Grace Family of Churches</a><a href="#/next-steps">Next Steps</a><a href="#/give">Give</a>';
  $("#foot-addr").textContent = S.name + " · " + S.address;
  var pick = $("#season-pick"), cur = currentSeason().key;
  pick.innerHTML = '<option value="">Today</option>' + S.seasons.map(function (s) { return '<option value="' + s.key + '">' + esc(s.step + " (" + s.name + ")") + "</option>"; }).join("");
  pick.value = sessionStorageGet("gm-season") || "";
  pick.addEventListener("change", function () { sessionStorageSet("gm-season", pick.value); render(); });
  $("#menu").addEventListener("click", function () { var o = $("#nav").classList.toggle("open"); this.setAttribute("aria-expanded", o); });
  var sb = $(".sub-btn"); sb.addEventListener("click", function () { var o = sb.parentNode.classList.toggle("open"); sb.setAttribute("aria-expanded", o); });
  var root = document.documentElement;
  try { var t = localStorage.getItem("gm-theme"); if (t) root.setAttribute("data-theme", t); } catch (e) {}
  $("#theme").addEventListener("click", function () {
    var dark = root.getAttribute("data-theme") === "dark" || (!root.getAttribute("data-theme") && matchMedia("(prefers-color-scheme: dark)").matches);
    var n = dark ? "light" : "dark"; root.setAttribute("data-theme", n); try { localStorage.setItem("gm-theme", n); } catch (e) {}
  });
  render();
})();
