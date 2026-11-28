/* Hire2Need – site behaviour (vanilla JS, no build step) */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- footer year ---------- */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- scroll: progress bar, navbar, back-to-top, parallax ---------- */
  var navbar = $("#navbar"), progress = $("#progress"), toTop = $("#totop");
  var parallax = [];
  function collectParallax(root) {
    $$("[data-parallax]", root).forEach(function (el) {
      parallax.push({ el: el, speed: parseFloat(el.getAttribute("data-parallax")) || 0 });
    });
  }
  collectParallax();
  var ticking = false;
  function update() {
    ticking = false;
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? y / max : 0;
    if (progress) progress.style.transform = "scaleX(" + p + ")";
    if (navbar) navbar.classList.toggle("navbar--scrolled", y > 12);
    if (toTop) toTop.classList.toggle("is-visible", p > 0.12);
    if (!reduced) {
      parallax.forEach(function (it) {
        var r = it.el.getBoundingClientRect();
        var off = (r.top + r.height / 2 - window.innerHeight / 2) * it.speed;
        it.el.style.setProperty("--parallax", off.toFixed(1) + "px");
      });
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* ---------- scroll reveal ---------- */
  var io = "IntersectionObserver" in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
        });
      }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" })
    : null;
  function initReveal(root) {
    $$(".reveal:not(.is-visible)", root).forEach(function (el) {
      if (io) io.observe(el); else el.classList.add("is-visible");
    });
  }
  initReveal();

  /* ---------- mobile menu ---------- */
  var toggle = $("#navtoggle"), links = $("#navlinks");
  if (toggle && links) {
    var setMenu = function (open) {
      links.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open);
      toggle.innerHTML = toggle.getAttribute(open ? "data-icon-close" : "data-icon-menu");
    };
    toggle.addEventListener("click", function () { setMenu(!links.classList.contains("is-open")); });
    links.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  }

  /* ---------- custom dropdown ---------- */
  function checkIcon() {
    var n = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    n.setAttribute("class", "icon dd__check");
    n.setAttribute("width", 16); n.setAttribute("height", 16); n.setAttribute("viewBox", "0 0 24 24");
    n.setAttribute("fill", "none"); n.setAttribute("stroke", "currentColor"); n.setAttribute("stroke-width", 2.4);
    n.setAttribute("stroke-linecap", "round"); n.setAttribute("stroke-linejoin", "round"); n.setAttribute("aria-hidden", "true");
    n.innerHTML = '<path d="m5 12 5 5 9-10" />';
    return n;
  }
  function initDropdown(root) {
    var input = $("input[type=hidden]", root), trigger = $(".dd__trigger", root);
    var valueEl = $(".dd__value", root), menu = $(".dd__menu", root), opts = $$(".dd__opt", root);
    var hover = -1, open = false;

    function idx() { return Math.max(0, opts.findIndex(function (o) { return o.dataset.value === input.value; })); }
    function setHover(i) {
      hover = i;
      opts.forEach(function (o, n) { o.classList.toggle("is-hover", n === i); });
      if (open && opts[i]) opts[i].scrollIntoView({ block: "nearest" });
    }
    function setOpen(v) {
      open = v;
      root.classList.toggle("is-open", v);
      trigger.setAttribute("aria-expanded", v);
      menu.setAttribute("aria-hidden", !v);
      opts.forEach(function (o, n) { o.style.transitionDelay = v ? n * 22 + "ms" : "0ms"; });
      if (v) setHover(idx());
    }
    function set(value) {
      input.value = value;
      var sel = null;
      opts.forEach(function (o) {
        var on = o.dataset.value === value;
        o.classList.toggle("is-selected", on);
        o.setAttribute("aria-selected", on);
        var c = $(".dd__check", o); if (c) c.remove();
        if (on) { o.appendChild(checkIcon()); if (value !== "") sel = o; }
      });
      valueEl.textContent = sel ? $(".dd__opt-label", sel).textContent : "Job Category";
      valueEl.classList.toggle("has-value", !!sel);
    }
    root._dd = { set: set };

    trigger.addEventListener("click", function () { setOpen(!open); });
    trigger.addEventListener("keydown", function (e) {
      if (!open) {
        if (["Enter", " ", "ArrowDown"].indexOf(e.key) > -1) { e.preventDefault(); setOpen(true); }
        return;
      }
      if (e.key === "Escape") setOpen(false);
      else if (e.key === "ArrowDown") { e.preventDefault(); setHover(Math.min(opts.length - 1, hover + 1)); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setHover(Math.max(0, hover - 1)); }
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (hover >= 0) { set(opts[hover].dataset.value); setOpen(false); } }
    });
    opts.forEach(function (o, n) {
      o.addEventListener("mouseenter", function () { setHover(n); });
      o.addEventListener("mousedown", function (e) { e.preventDefault(); });
      o.addEventListener("click", function () { set(o.dataset.value); setOpen(false); });
    });
    document.addEventListener("mousedown", function (e) { if (open && !root.contains(e.target)) setOpen(false); });
    document.addEventListener("touchstart", function (e) { if (open && !root.contains(e.target)) setOpen(false); }, { passive: true });
  }
  $$("[data-dd]").forEach(initDropdown);

  /* ---------- search forms: send only filled-in fields ---------- */
  $$("form[data-search]").forEach(function (form) {
    form.addEventListener("submit", function () {
      $$("input", form).forEach(function (i) { if (!i.value.trim()) i.disabled = true; else i.value = i.value.trim(); });
    });
  });
  window.addEventListener("pageshow", function () { $$("form[data-search] input").forEach(function (i) { i.disabled = false; }); });

  /* ---------- saved jobs (localStorage) ---------- */
  var KEY = "h2n_saved_jobs";
  function loadSaved() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } }
  var saved = loadSaved();
  function paintSaved() {
    $$("[data-save]").forEach(function (b) {
      var on = saved.indexOf(b.dataset.save) > -1;
      b.setAttribute("aria-pressed", on);
      if (b.hasAttribute("data-save-label")) {
        $("span", b).textContent = on ? "Saved" : "Save job";
        var ic = $("svg", b); if (ic) ic.classList.toggle("fill-blue", on);
      } else {
        b.classList.toggle("is-saved", on);
        b.setAttribute("aria-label", on ? "Remove bookmark" : "Save job");
      }
    });
    document.dispatchEvent(new CustomEvent("h2n-saved-changed"));
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-save]");
    if (!b) return;
    var id = b.dataset.save;
    saved = saved.indexOf(id) > -1 ? saved.filter(function (x) { return x !== id; }) : saved.concat(id);
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (err) { /* storage blocked – keep in memory */ }
    paintSaved();
  });
  window.addEventListener("storage", function (e) { if (e.key === KEY) { saved = loadSaved(); paintSaved(); } });
  paintSaved();

  /* ---------- FAQ accordion ---------- */
  $$(".faq").forEach(function (faq) {
    faq.addEventListener("click", function (e) {
      var q = e.target.closest(".faq__q"); if (!q) return;
      var item = q.parentNode, wasOpen = item.classList.contains("is-open");
      $$(".faq__item", faq).forEach(function (i) {
        i.classList.remove("is-open"); $(".faq__q", i).setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) { item.classList.add("is-open"); q.setAttribute("aria-expanded", "true"); }
    });
  });

  /* ---------- forms ----------
     Every form below just logs its data. Replace the console.log with your
     own fetch() call / form service (Formspree, EmailJS, your backend…).   */
  function formData(form) {
    var o = {}; new FormData(form).forEach(function (v, k) { o[k] = v instanceof File ? v.name : v; }); return o;
  }
  $$("form[data-form]").forEach(function (form) {
    var kind = form.dataset.form, btn = $("button[type=submit]", form);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = formData(form);
      console.log("[Hire2Need] " + kind + " form:", data);   // ← connect to your backend here
      if (kind === "apply") {
        data.job = form.dataset.job;
        $("#apply-name").textContent = data.name || "there";
        form.hidden = true; $("#apply-success").hidden = false;
        $("#apply-success").scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
        return;
      }
      btn.innerHTML = btn.dataset.done; btn.classList.add("is-sent");
      if (!btn.dataset.keep) {
        form.reset();
        var role = $("[data-role]", form); if (role) setRole(form, "Employer");
        setTimeout(function () { btn.innerHTML = btn.dataset.idle; btn.classList.remove("is-sent"); },
          parseInt(form.dataset.sentMs, 10) || 4000);
      } else { form.reset(); }
    });
  });
  function setRole(form, r) {
    $("input[name=role]", form).value = r;
    $$("[data-role-btn]", form).forEach(function (b) { b.classList.toggle("is-on", b.dataset.roleBtn === r); });
  }
  $$("[data-role]").forEach(function (seg) {
    seg.addEventListener("click", function (e) {
      var b = e.target.closest("[data-role-btn]"); if (b) setRole(seg.closest("form"), b.dataset.roleBtn);
    });
  });
  $$(".upload input[type=file]").forEach(function (inp) {
    var label = $("[data-upload-label]", inp.parentNode), dflt = label.textContent;
    inp.addEventListener("change", function () { label.textContent = inp.files && inp.files[0] ? inp.files[0].name : dflt; });
  });

  /* ---------- Find Jobs page ---------- */
  var resultsEl = $("#results");
  if (resultsEl && window.H2N) {
    var H = window.H2N, PAGE = 6, visible = PAGE;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var ic = function (n, s, cls, sw) {
      return '<svg class="icon ' + (cls || "") + '" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + H.icons[n] + "</svg>";
    };
    var csv = function (p, k) { return p.get(k) ? p.get(k).split(",").filter(Boolean) : []; };
    var params = new URLSearchParams(location.search);

    function state() {
      return { q: params.get("q") || "", loc: params.get("loc") || "", cat: params.get("cat") || "", ind: params.get("ind") || "",
        types: csv(params, "type"), modes: csv(params, "mode"), exp: params.get("exp") || "",
        sort: params.get("sort") || "new", savedOnly: params.get("saved") === "1" };
    }
    function setParams(patch, reset) {
      if (reset) params = new URLSearchParams();
      Object.keys(patch || {}).forEach(function (k) {
        var v = patch[k]; v = Array.isArray(v) ? v.join(",") : v;
        if (v) params.set(k, v); else params.delete(k);
      });
      var qs = params.toString();
      history.replaceState({}, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
      visible = PAGE;
      render();
    }
    function toggleIn(key, arr, v) { setParams((function () { var o = {}; o[key] = arr.indexOf(v) > -1 ? arr.filter(function (x) { return x !== v; }) : arr.concat(v); return o; })()); }

    function filtered(f) {
      var q = f.q.toLowerCase().trim(), loc = f.loc.toLowerCase().trim();
      var out = H.jobs.filter(function (j) {
        if (q) {
          var hay = [j.title, j.desc, j.category, j.industry].concat(j.skills).join(" ").toLowerCase();
          if (!q.split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; })) return false;
        }
        if (loc && j.location.toLowerCase().indexOf(loc) < 0) return false;
        if (f.cat && j.category !== f.cat) return false;
        if (f.ind && j.industry !== f.ind) return false;
        if (f.types.length && f.types.indexOf(j.type) < 0) return false;
        if (f.modes.length && f.modes.indexOf(j.mode) < 0) return false;
        if (f.exp && j.experience !== f.exp) return false;
        if (f.savedOnly && saved.indexOf(j.id) < 0) return false;
        return true;
      });
      return out.sort(function (a, b) { return f.sort === "az" ? a.title.localeCompare(b.title) : a.posted - b.posted; });
    }

    function card(j, i) {
      return '<div class="reveal reveal-up" style="transition-delay:' + (i % 2) * 0.08 + 's"><article class="job-card">' +
        '<div class="job-card__icon">' + ic(j.icon, 22) + "</div>" +
        '<h3><a href="jobs/' + j.id + '.html">' + esc(j.title) + "</a></h3>" +
        '<p class="job-card__loc">' + ic("pin", 15) + " " + esc(j.location) + "</p>" +
        '<div class="tags"><span class="tag">' + esc(j.type) + '</span><span class="tag">' + esc(j.mode) + "</span></div>" +
        '<p class="job-card__desc">' + esc(j.desc) + "</p>" +
        '<div class="job-card__foot"><a href="jobs/' + j.id + '.html#apply" class="link">Apply Now ' + ic("arrow", 15) + "</a>" +
        '<button class="bookmark" data-save="' + j.id + '" aria-label="Save job" aria-pressed="false">' + ic("bookmark", 20) + "</button></div></article></div>";
    }

    function render() {
      var f = state(), results = filtered(f);

      // search-bar fields mirror the URL
      $$("form[data-search]").forEach(function (form) {
        $("input[name=q]", form).value = f.q; $("input[name=loc]", form).value = f.loc;
        var dd = $("[data-dd]", form); if (dd && dd._dd) dd._dd.set(f.cat);
      });

      // filter widgets
      $$("[data-cat]").forEach(function (b) { b.classList.toggle("is-on", f.cat === b.dataset.cat); });
      $$("input[data-f=type]").forEach(function (i) { i.checked = f.types.indexOf(i.value) > -1; });
      $$("input[data-f=mode]").forEach(function (i) { i.checked = f.modes.indexOf(i.value) > -1; });
      $$("input[data-f=exp]").forEach(function (i) { i.checked = f.exp === i.value; });
      $$("[data-sort]").forEach(function (b) { b.classList.toggle("is-on", f.sort === b.dataset.sort); });
      $("#saved-pill").classList.toggle("is-on", f.savedOnly);
      $("#saved-count").textContent = saved.length;

      // chips
      var chips = [];
      if (f.q) chips.push({ label: "“" + f.q + "”", clear: { q: "" } });
      if (f.loc) chips.push({ label: f.loc, clear: { loc: "" } });
      if (f.cat) chips.push({ label: f.cat, clear: { cat: "" } });
      if (f.ind) chips.push({ label: f.ind, clear: { ind: "" } });
      f.types.forEach(function (t) { chips.push({ label: t, toggle: ["type", f.types, t] }); });
      f.modes.forEach(function (m) { chips.push({ label: m, toggle: ["mode", f.modes, m] }); });
      if (f.exp) chips.push({ label: f.exp, clear: { exp: "" } });
      if (f.savedOnly) chips.push({ label: "Saved jobs", clear: { saved: "" } });
      var chipBox = $("#chips");
      chipBox.hidden = !chips.length;
      chipBox.innerHTML = chips.map(function (c, i) {
        return '<button class="chip" data-chip="' + i + '" aria-label="Remove ' + esc(c.label) + '">' + esc(c.label) + " " + ic("close", 12, "", 2.6) + "</button>";
      }).join("");
      chipBox._chips = chips;
      $("#clear-all").hidden = !chips.length;
      var badge = $("#filters-badge"); badge.hidden = !chips.length; badge.textContent = chips.length;

      // results
      $("#count").innerHTML = "<strong>" + results.length + "</strong> " + (results.length === 1 ? "job" : "jobs") + " found";
      if (!results.length) {
        resultsEl.innerHTML = '<div class="empty">' + ic("search", 40) + "<h3>No jobs match your search</h3><p>Try removing a filter or searching with different keywords.</p>" +
          '<button class="btn btn--primary" data-clear>Clear all filters</button></div>';
      } else {
        resultsEl.innerHTML = '<div class="job-grid job-grid--2">' + results.slice(0, visible).map(card).join("") + "</div>" +
          (visible < results.length ? '<div class="loadmore"><button class="btn btn--outline" data-more>Load more jobs (' + (results.length - visible) + " left)</button></div>" : "");
      }
      initReveal(resultsEl);
      paintSavedOnly();
    }
    function paintSavedOnly() { // re-apply bookmark state on freshly rendered cards
      $$("[data-save]", resultsEl).forEach(function (b) {
        var on = saved.indexOf(b.dataset.save) > -1;
        b.classList.toggle("is-saved", on); b.setAttribute("aria-pressed", on);
        b.setAttribute("aria-label", on ? "Remove bookmark" : "Save job");
      });
    }

    // events
    $("#chips").addEventListener("click", function (e) {
      var b = e.target.closest("[data-chip]"); if (!b) return;
      var c = $("#chips")._chips[+b.dataset.chip];
      if (c.toggle) toggleIn(c.toggle[0], c.toggle[1], c.toggle[2]); else setParams(c.clear);
    });
    $("#clear-all").addEventListener("click", function () { setParams({}, true); });
    resultsEl.addEventListener("click", function (e) {
      if (e.target.closest("[data-clear]")) setParams({}, true);
      if (e.target.closest("[data-more]")) { visible += PAGE; render(); }
    });
    $$("[data-cat]").forEach(function (b) {
      b.addEventListener("click", function () { setParams({ cat: state().cat === b.dataset.cat ? "" : b.dataset.cat }); });
    });
    $$("input[data-f=type]").forEach(function (i) { i.addEventListener("change", function () { toggleIn("type", state().types, i.value); }); });
    $$("input[data-f=mode]").forEach(function (i) { i.addEventListener("change", function () { toggleIn("mode", state().modes, i.value); }); });
    $$("input[data-f=exp]").forEach(function (i) {
      i.addEventListener("click", function () { var cur = state().exp; setParams({ exp: cur === i.value ? "" : i.value }); });
    });
    $$("[data-sort]").forEach(function (b) { b.addEventListener("click", function () { setParams({ sort: b.dataset.sort === "new" ? "" : b.dataset.sort }); }); });
    $("#saved-pill").addEventListener("click", function () { setParams({ saved: state().savedOnly ? "" : "1" }); });
    $("#filters-toggle").addEventListener("click", function () {
      var open = $("#filters").classList.toggle("is-open");
      $("#filters-toggle").setAttribute("aria-expanded", open);
      $("#filters-toggle-label").textContent = open ? "Hide filters" : "Show filters";
    });
    document.addEventListener("h2n-saved-changed", function () {
      $("#saved-count").textContent = saved.length;
      if (state().savedOnly) render(); else paintSavedOnly();
    });

    render();
  }
})();
