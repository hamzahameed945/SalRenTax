/* Little Makers admin — private. Cloudflare KV is the source of truth.
   Nothing is shown before login: the panel shows only a key prompt, and
   every /api/* call needs the admin key (X-Admin-Key header). The key is
   checked with POST /api/auth, then kept in sessionStorage only — never
   in code, never in localStorage. No article or pin data is embedded in
   this file; data loads from GET /api/data after login. localStorage
   (key lm-admin-v1) is kept as an offline backup only, and only a copy
   saved during a previous logged-in session is ever read back. */
(function () {
  "use strict";
  var LS_KEY = "lm-admin-v1";
  var API = "/api/data";
  var KEY_SESSION = "lm-admin-key";
  var cloudMode = "checking"; // "cloud" | "offline" | "unauthorised" | "checking"
  var adminKey = "";
  try { adminKey = sessionStorage.getItem(KEY_SESSION) || ""; } catch (e) {}
  var CATS = [
    { slug: "sensory-play", name: "Sensory Play & Screen-Free", desc: "Calm, screen-free sensory play for toddler and preschool moms — sealed bags, bottles, dry bins, 5-minute setup." },
    { slug: "paper-recycled-crafts", name: "Paper & Recycled Crafts", desc: "Zero-cost and pantry-only crafts from paper, cardboard and the recycling bin — no craft-store trip." },
    { slug: "learning-crafts", name: "Learning Crafts", desc: "Letters, numbers, colours and shapes learned by making — no worksheets, for homeschool moms." },
    { slug: "gifts-party-crafts", name: "Gifts, Keepsakes & Party", desc: "Grandparent gifts, birthday cards and party favours — all in one place, most under $5." },
    { slug: "seasonal-crafts", name: "Seasonal & Holiday Crafts", desc: "One home for every season — Christmas, Halloween, Valentine's, Easter, summer and back-to-school." }
  ];
  var CATNAME = {};
  CATS.forEach(function (c) { CATNAME[c.slug] = c.name; });
  // No article or pin data is embedded in this file: the panel loads
  // everything from GET /api/data after login. The only built-in data
  // is the 5 category definitions above (public site content).
  function emptyData() {
    return { articles: [], pins: [], cats: JSON.parse(JSON.stringify(CATS)), categories: JSON.parse(JSON.stringify(CATS)) };
  }
  // Offline fallback only: returns the copy saved in this browser during
  // a previous logged-in session, or null if there is none. Never called
  // before login, so a stranger's browser has nothing to fall back to.
  function loadLocal() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) { var d = JSON.parse(raw); if (d && d.articles) return normaliseDataset(d); }
    } catch (e) {}
    return null;
  }
  function saveLocal() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(data)); } catch (e) {}
  }
  function validDataset(d) {
    // The API returns `categories`; the panel (and its localStorage copy)
    // historically used `cats`. Accept either key.
    return d && Array.isArray(d.articles) && Array.isArray(d.pins) &&
           (Array.isArray(d.cats) || Array.isArray(d.categories));
  }
  // Normalise any dataset shape to the panel's shape, keeping BOTH keys so
  // the API, localStorage and exports all agree: { articles, pins, cats, categories }.
  function normaliseDataset(d) {
    if (!validDataset(d)) return null;
    var cats = Array.isArray(d.cats) ? d.cats : d.categories;
    var out = JSON.parse(JSON.stringify(d));
    out.cats = cats;
    out.categories = cats;
    if (!Array.isArray(out.pins)) out.pins = [];
    return out;
  }
  function setCloudStatus(mode, detail) {
    cloudMode = mode;
    if (typeof document === "undefined") return;
    var el = document.getElementById("cloudStatus");
    var banner = document.getElementById("offlineBanner");
    var msg = {
      checking: "Cloud saving: checking…",
      cloud: "Cloud saving: ON — articles and pins save to Cloudflare.",
      offline: "Cloud saving: OFF — offline, saving in this browser only.",
      unauthorised: "Cloud saving: OFF — check admin key."
    }[mode] || "";
    if (detail) msg += " " + detail;
    if (el) el.textContent = msg;
    if (banner) {
      banner.hidden = mode !== "offline" && mode !== "unauthorised";
      var reason = document.getElementById("offlineReason");
      if (reason) reason.textContent = detail || (mode === "unauthorised"
        ? "The admin key was not accepted."
        : "Cloudflare could not be reached.");
    }
  }
  function showKeyBox() {
    if (typeof document === "undefined") return;
    var box = document.getElementById("keyBox");
    if (box) { box.hidden = false; box.scrollIntoView({ behavior: "smooth" }); }
    var input = document.getElementById("keyInput");
    if (input) input.focus();
  }
  function hideKeyBox() {
    if (typeof document === "undefined") return;
    var box = document.getElementById("keyBox");
    if (box) box.hidden = true;
  }
  function cloudHeaders() {
    var h = { "Content-Type": "application/json" };
    if (adminKey) h["X-Admin-Key"] = adminKey;
    return h;
  }
  function fmtTime(d) {
    try { return d.toLocaleTimeString("en-GB"); } catch (e) { return d.toTimeString().slice(0, 8); }
  }
  // "Last synced" line: proves the numbers on screen are the numbers
  // Cloudflare holds right now, and when they were last confirmed.
  function setLastSynced(d) {
    lastSyncedAt = d || new Date();
    refreshPending = false;
    if (typeof document === "undefined") return;
    var el = $("lastSynced");
    if (el) el.textContent = "Last synced: " + fmtTime(lastSyncedAt);
    var rn = $("refreshNote");
    if (rn) rn.hidden = true;
  }
  function showSyncNote() {
    if (typeof document === "undefined") return;
    var sn = $("syncNote");
    if (sn) { sn.textContent = "Updated just now — " + fmtTime(new Date()); sn.hidden = false; }
  }
  // True while an article or pin editor is open: a background refresh must
  // never silently replace the dataset underneath an open editor.
  function isEditing() {
    if (typeof document === "undefined") return false;
    var ed = $("editor"), pe = $("pinEditor");
    return (ed && !ed.hidden) || (pe && !pe.hidden);
  }
  function cloudLoad(opts) {
    if (typeof fetch !== "function") { setCloudStatus("offline"); return Promise.resolve(false); }
    var background = !!(opts && opts.background);
    return fetch(API, { cache: "no-store", headers: cloudHeaders() }).then(function (res) {
      if (res.status === 401) {
        var e401 = new Error("unauthorised");
        e401.status = 401;
        throw e401;
      }
      if (!res.ok) throw new Error("HTTP " + res.status + " from the API");
      return res.json();
    }).then(function (d) {
      var n = normaliseDataset(d);
      if (!n) throw new Error("bad data from server — the API did not return articles, pins and categories");
      var before = "";
      try { before = JSON.stringify(data); } catch (e) {}
      data = n;
      if (!Array.isArray(data.pins)) data.pins = [];
      saveLocal();
      setCloudStatus("cloud");
      setLastSynced(new Date());
      if (background) {
        var after = "";
        try { after = JSON.stringify(data); } catch (e) {}
        if (before !== after) showSyncNote();
      }
      render();
      return true;
    }).catch(function (err) {
      if (err && err.status === 401) {
        setCloudStatus("unauthorised", "HTTP 401 — the admin key was not accepted");
        lock("That key was not accepted. Try again.");
        return false;
      }
      // Offline: use the copy saved in this browser during a previous
      // logged-in session, if there is one; otherwise stay empty.
      var local = loadLocal();
      if (local) { data = local; render(); }
      setCloudStatus("offline", err && err.message ? err.message : "network error — could not reach the API");
      return false;
    });
  }
  function cloudSave() {
    if (typeof fetch !== "function") { setCloudStatus("offline"); return Promise.resolve(false); }
    return fetch(API, {
      method: "POST",
      headers: cloudHeaders(),
      body: JSON.stringify(Object.assign({}, data, { categories: data.cats }))
    }).then(function (res) {
      if (res.status === 401) {
        setCloudStatus("unauthorised", "HTTP 401 — the admin key was not accepted");
        showKeyBox();
        return false;
      }
      if (!res.ok) throw new Error("HTTP " + res.status + " from the API");
      setCloudStatus("cloud");
      return true;
    }).catch(function (err) {
      setCloudStatus("offline", err && err.message ? err.message : "network error — could not reach the API");
      return false;
    });
  }
  // Save: local backup first, push to Cloudflare, then re-fetch the server
  // copy and re-render from it — so the numbers on screen are the numbers
  // Cloudflare actually holds, not just what this tab thinks it sent.
  // Returns a promise resolving to true only when Cloudflare confirmed
  // the save AND the fresh copy loaded. Callers must await it before
  // telling the user the save succeeded.
  function save() {
    saveLocal();
    return cloudSave().then(function (ok) {
      if (!ok) return false;
      return cloudLoad();
    });
  }
  // Background sync: re-fetch the server copy. If an editor is open with
  // unsaved changes, never clobber it — remember the refresh is pending
  // and offer a manual Refresh button instead.
  function refreshFromCloud() {
    if (!loggedIn) return Promise.resolve(false);
    if (isEditing()) {
      refreshPending = true;
      if (typeof document !== "undefined") {
        var rn = $("refreshNote");
        if (rn) rn.hidden = false;
      }
      return Promise.resolve(false);
    }
    return cloudLoad({ background: true });
  }
  function startSyncTimer() {
    stopSyncTimer();
    if (typeof setInterval === "function") {
      syncTimer = setInterval(function () {
        if (!loggedIn) return;
        if (typeof document !== "undefined" && document.hidden) return;
        refreshFromCloud();
      }, 30000);
    }
  }
  function stopSyncTimer() {
    if (syncTimer !== null) { try { clearInterval(syncTimer); } catch (e) {} syncTimer = null; }
  }
  function savedMessage() {
    if (cloudMode === "cloud") return "Saved to Cloudflare — it will show on every device.";
    if (cloudMode === "unauthorised") return "Saved in this browser only — the admin key was not accepted. Enter the admin key to save to Cloudflare.";
    return "Saved in this browser (Cloudflare is unreachable right now). It will sync when the API is back — or use Export JSON as a backup.";
  }
  var data = emptyData();
  var loggedIn = false;
  var editingId = null;
  // Realtime sync state: when the numbers were last confirmed against
  // Cloudflare, the 30-second background refresh timer, and whether a
  // refresh is waiting because an editor is open.
  var lastSyncedAt = null;
  var syncTimer = null;
  var refreshPending = false;

  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function slugify(s) {
    return String(s == null ? "" : s).toLowerCase().trim()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "article";
  }

  function renderStats() {
    var pub = data.articles.filter(function (a) { return a.status === "Published"; }).length;
    var pins = data.pins || [];
    var pinReady = pins.filter(function (p) { return p.status === "Ready"; }).length;
    var pinPub = pins.filter(function (p) { return p.status === "Published"; }).length;
    $("stats").innerHTML =
      stat(data.articles.length, "articles") + stat(pub, "published") +
      stat(data.articles.length - pub, "drafts") + stat(data.cats.length, "categories") +
      stat(pins.length, "pins") + stat(pinReady, "pins ready") + stat(pinPub, "pins published");
    function stat(n, label) { return '<div class="stat"><b>' + n + '</b>' + label + '</div>'; }
  }
  function filtered() {
    var q = ($("q").value || "").toLowerCase();
    var c = $("fCat").value, st = $("fStatus").value;
    return data.articles.filter(function (a) {
      return (!q || a.title.toLowerCase().indexOf(q) > -1) &&
             (!c || a.category === c) && (!st || a.status === st);
    });
  }
  function render() {
    renderStats();
    var rows = filtered();
    $("countLine").textContent = rows.length + " of " + data.articles.length + " articles shown.";
    $("rows").innerHTML = rows.map(function (a) {
      var view = a.status === "Published"
        ? ' <a class="btn mini paper" href="/articles/' + esc(a.slug) + '/">View</a>' : "";
      return "<tr><td><strong>" + esc(a.title) + "</strong><br><span class='small'>/" + esc(a.slug) + "/</span></td>" +
        "<td>" + esc(CATNAME[a.category] || a.category) + "</td><td>" + esc(a.age) + "</td>" +
        '<td><span class="badge ' + (a.status === "Published" ? "pub" : "draft") + '">' + esc(a.status) + "</span></td>" +
        "<td>" + view +
        ' <button class="btn mini sun" data-edit="' + a.id + '" type="button">Edit</button>' +
        ' <button class="btn mini teal" data-dup="' + a.id + '" type="button">Duplicate</button>' +
        ' <button class="btn mini" data-del="' + a.id + '" type="button">Delete</button></td></tr>';
    }).join("");
    var catSel = $("fCat");
    if (catSel.options.length <= 1) {
      data.cats.forEach(function (c) {
        var o = document.createElement("option"); o.value = c.slug; o.textContent = c.name;
        catSel.appendChild(o);
      });
    }
    var fCat = $("fCategory");
    fCat.innerHTML = data.cats.map(function (c) {
      return '<option value="' + esc(c.slug) + '">' + esc(c.name) + "</option>";
    }).join("");
    $("catRows").innerHTML = data.cats.map(function (c) {
      var n = data.articles.filter(function (a) { return a.category === c.slug; }).length;
      return "<tr><td><strong>" + esc(c.name) + "</strong></td><td>/" + esc(c.slug) + "/</td><td>" + n + "</td><td>" +
        esc(c.desc) + "</td><td>" +
        ' <button class="btn mini sun" data-catedit="' + esc(c.slug) + '" type="button">Edit</button></td></tr>';
    }).join("");
    renderPins();
  }
  function pinFiltered() {
    var q = ($("pq").value || "").toLowerCase();
    var st = $("pfStatus").value;
    return (data.pins || []).filter(function (p) {
      return (!q || p.title.toLowerCase().indexOf(q) > -1 || (p.board || "").toLowerCase().indexOf(q) > -1) &&
             (!st || p.status === st);
    });
  }
  function renderPins() {
    var rows = pinFiltered();
    $("pinCountLine").textContent = rows.length + " of " + (data.pins || []).length + " pins shown.";
    $("pinRows").innerHTML = rows.map(function (p) {
      var art = data.articles.find(function (a) { return a.slug === p.article; });
      var artName = art ? art.title : (p.article || "—");
      var thumb = p.img ? '<br><img src="' + esc(p.img) + '" alt="" style="max-width:120px;border:2px solid var(--ink);border-radius:8px;margin-top:6px">' : '<br><span class="small">No image URL yet</span>';
      var badge = p.status === "Published" ? "pub" : "draft";
      return "<tr><td><strong>" + esc(p.title) + "</strong>" + thumb + "</td>" +
        "<td>" + esc(p.board || "") + "</td><td>" + esc(artName) + "<br><span class='small'>/articles/" + esc(p.article || "") + "/</span></td>" +
        '<td><span class="badge ' + badge + '">' + esc(p.status) + "</span></td><td>" + esc(p.date || "") + "</td><td>" +
        ' <button class="btn mini sun" data-pinedit="' + p.id + '" type="button">Edit</button>' +
        ' <button class="btn mini teal" data-pindup="' + p.id + '" type="button">Duplicate</button>' +
        ' <button class="btn mini" data-pindel="' + p.id + '" type="button">Delete</button></td></tr>';
    }).join("");
  }
  function openEditor(a) {
    editingId = a ? a.id : null;
    $("edTitle").textContent = a ? "Edit article" : "Add new article";
    $("fTitle").value = a ? a.title : "";
    $("fSlug").value = a ? a.slug : "";
    $("fCategory").value = a ? a.category : data.cats[0].slug;
    $("fAge").value = a ? a.age : "3–5";
    $("fTags").value = a ? a.tags : "";
    $("fPerson").value = a ? a.person : "";
    $("fProblem").value = a ? a.problem : "";
    $("fStatus2").value = a ? a.status : "Draft";
    $("fIntro").value = a ? a.intro : "";
    $("fMaterials").value = a ? a.materials : "";
    $("fSteps").value = a ? a.steps : "";
    $("fTips").value = a ? a.tips : "";
    $("fFaq").value = a ? a.faq : "";
    $("fPin").value = a ? a.pin : "";
    $("editor").hidden = false;
    $("editor").scrollIntoView({ behavior: "smooth" });
    $("fTitle").focus();
  }
  $("edForm").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var rec = {
      id: editingId || ("a" + Date.now()),
      title: $("fTitle").value.trim(),
      slug: ($("fSlug").value.trim() || slugify($("fTitle").value)).toLowerCase(),
      category: $("fCategory").value, age: $("fAge").value,
      tags: $("fTags").value.trim(), person: $("fPerson").value.trim(),
      problem: $("fProblem").value.trim(), status: $("fStatus2").value,
      intro: $("fIntro").value, materials: $("fMaterials").value,
      steps: $("fSteps").value, tips: $("fTips").value,
      faq: $("fFaq").value, pin: $("fPin").value
    };
    if (!rec.title) return;
    var i = data.articles.findIndex(function (a) { return a.id === rec.id; });
    if (i > -1) data.articles[i] = rec; else data.articles.unshift(rec);
    var p = save(); render();
    $("editor").hidden = true;
    // Wait for the save to be confirmed by Cloudflare before saying so:
    // savedMessage() reads the live cloud status, which is only true
    // once the POST — and the re-fetch after it — have finished.
    p.then(function () { render(); alert(savedMessage()); });
  });
  $("cancelEdit").addEventListener("click", function () { $("editor").hidden = true; });
  $("addBtn").addEventListener("click", function () { openEditor(null); });
  $("rows").addEventListener("click", function (ev) {
    var b = ev.target.closest("button"); if (!b) return;
    var id = b.getAttribute("data-edit") || b.getAttribute("data-dup") || b.getAttribute("data-del");
    var a = data.articles.find(function (x) { return x.id === id; }); if (!a) return;
    if (b.hasAttribute("data-edit")) openEditor(a);
    else if (b.hasAttribute("data-dup")) {
      var copy = JSON.parse(JSON.stringify(a));
      copy.id = "a" + Date.now(); copy.title = a.title + " (copy)";
      copy.slug = a.slug + "-copy"; copy.status = "Draft";
      data.articles.unshift(copy); save(); render();
    } else if (b.hasAttribute("data-del")) {
      if (confirm('Delete "' + a.title + '"? This deletes it from Cloudflare.')) {
        data.articles = data.articles.filter(function (x) { return x.id !== id; });
        save(); render();
      }
    }
  });
  $("catRows").addEventListener("click", function (ev) {
    var b = ev.target.closest("button[data-catedit]"); if (!b) return;
    var c = data.cats.find(function (x) { return x.slug === b.getAttribute("data-catedit"); }); if (!c) return;
    var name = prompt("Category name:", c.name); if (name === null) return;
    var slug = prompt("Category slug (letters, numbers, dashes):", c.slug); if (slug === null) return;
    var desc = prompt("Category description:", c.desc); if (desc === null) return;
    var oldSlug = c.slug;
    c.name = name.trim() || c.name;
    c.slug = (slug.trim() || c.slug).toLowerCase().replace(/[^a-z0-9-]/g, "-");
    c.desc = desc.trim();
    data.articles.forEach(function (a) { if (a.category === oldSlug) a.category = c.slug; });
    CATNAME[c.slug] = c.name;
    save(); render();
  });
  $("exportBtn").addEventListener("click", function () {
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "articles.json"; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });
  $("importFile").addEventListener("change", function (ev) {
    var file = ev.target.files[0]; if (!file) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var d = JSON.parse(r.result);
        if (!d || !validDataset(d)) throw new Error("bad file");
        data = normaliseDataset(d); save(); render();
        alert("Imported " + d.articles.length + " articles.");
      } catch (e) { alert("That file could not be imported — it must be an articles.json exported from this panel."); }
      ev.target.value = "";
    };
    r.readAsText(file);
  });
  $("resetBtn").addEventListener("click", function () {
    if (!confirm("Reset everything to the defaults? Your changes in Cloudflare will be lost.")) return;
    if (typeof fetch !== "function") { alert("Reset needs a connection to Cloudflare."); return; }
    fetch("/api/reset", { method: "POST", headers: cloudHeaders() }).then(function (res) {
      if (res.status === 401) { setCloudStatus("unauthorised", "HTTP 401 — the admin key was not accepted"); showKeyBox(); return; }
      if (!res.ok) throw new Error("HTTP " + res.status + " from the API");
      return cloudLoad();
    }).catch(function (err) {
      alert("Reset failed: " + (err && err.message ? err.message : "could not reach Cloudflare."));
    });
  });
  ["q", "fCat", "fStatus"].forEach(function (id) {
    $(id).addEventListener("input", render);
    $(id).addEventListener("change", render);
  });
  var editingPinId = null;
  function fillArticleSelect() {
    $("pArticle").innerHTML = data.articles.map(function (a) {
      return '<option value="' + esc(a.slug) + '">' + esc(a.title) + "</option>";
    }).join("");
  }
  function openPinEditor(p) {
    editingPinId = p ? p.id : null;
    fillArticleSelect();
    $("pinEdTitle").textContent = p ? "Edit pin" : "Add new pin";
    $("pTitle").value = p ? p.title : "";
    $("pDesc").value = p ? p.desc : "";
    $("pImg").value = p ? p.img : "";
    $("pBoard").value = p ? p.board : "";
    $("pArticle").value = p ? p.article : (data.articles[0] ? data.articles[0].slug : "");
    $("pStatus").value = p ? p.status : "Draft";
    $("pDate").value = p ? p.date : new Date().toISOString().slice(0, 10);
    $("pPreview").textContent = "";
    $("pinEditor").hidden = false;
    $("pinEditor").scrollIntoView({ behavior: "smooth" });
    $("pTitle").focus();
  }
  $("pImg").addEventListener("input", function () {
    var u = $("pImg").value.trim();
    $("pPreview").innerHTML = u ? 'Preview: <br><img src="' + esc(u) + '" alt="Pin image preview" style="max-width:200px;border:2px solid var(--ink);border-radius:8px;margin-top:6px">' : "";
  });
  $("pinForm").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var rec = {
      id: editingPinId || ("p" + Date.now()),
      title: $("pTitle").value.trim(),
      desc: $("pDesc").value, img: $("pImg").value.trim(),
      board: $("pBoard").value.trim(), article: $("pArticle").value,
      status: $("pStatus").value, date: $("pDate").value || new Date().toISOString().slice(0, 10)
    };
    if (!rec.title) return;
    var i = (data.pins || []).findIndex(function (x) { return x.id === rec.id; });
    if (i > -1) data.pins[i] = rec; else data.pins.unshift(rec);
    var p2 = save(); render();
    $("pinEditor").hidden = true;
    p2.then(function () { render(); alert(savedMessage()); });
  });
  $("cancelPinEdit").addEventListener("click", function () { $("pinEditor").hidden = true; });
  $("addPinBtn").addEventListener("click", function () { openPinEditor(null); });
  $("pinRows").addEventListener("click", function (ev) {
    var b = ev.target.closest("button"); if (!b) return;
    var id = b.getAttribute("data-pinedit") || b.getAttribute("data-pindup") || b.getAttribute("data-pindel");
    var p = (data.pins || []).find(function (x) { return x.id === id; }); if (!p) return;
    if (b.hasAttribute("data-pinedit")) openPinEditor(p);
    else if (b.hasAttribute("data-pindup")) {
      var copy = JSON.parse(JSON.stringify(p));
      copy.id = "p" + Date.now(); copy.title = p.title + " (copy)"; copy.status = "Draft";
      data.pins.unshift(copy); save(); render();
    } else if (b.hasAttribute("data-pindel")) {
      if (confirm('Delete pin "' + p.title + '"? This deletes it from Cloudflare.')) {
        data.pins = data.pins.filter(function (x) { return x.id !== id; });
        save(); render();
      }
    }
  });
  ["pq", "pfStatus"].forEach(function (id) {
    $(id).addEventListener("input", renderPins);
    $(id).addEventListener("change", renderPins);
  });
  // Admin key: typed once in the panel, kept in sessionStorage only.
  var keyBtn = $("keyBtn");
  if (keyBtn) keyBtn.addEventListener("click", function () {
    var box = $("keyBox");
    if (box && box.hidden) showKeyBox(); else hideKeyBox();
  });
  var keySaveBtn = $("keySaveBtn");
  if (keySaveBtn) keySaveBtn.addEventListener("click", function () {
    var input = $("keyInput");
    var typed = input ? input.value.trim() : "";
    if (input) input.value = "";
    hideKeyBox();
    tryAuth(typed).then(function (ok) {
      if (ok) { alert("Admin key accepted — cloud saving is ON."); cloudLoad(); }
      else alert("That admin key was not accepted. Try again, or ask for a new one.");
    });
  });
  var retryBtn = $("retryCloudBtn");
  if (retryBtn) retryBtn.addEventListener("click", function () {
    setCloudStatus("checking");
    cloudLoad().then(function (ok) {
      if (ok) alert("Cloud saving is ON — loaded " + data.articles.length + " articles from Cloudflare.");
    });
  });
  var refreshNowBtn = $("refreshNowBtn");
  if (refreshNowBtn) refreshNowBtn.addEventListener("click", function () {
    if (isEditing() && !confirm("You have unsaved changes in the editor. Refreshing will discard them. Continue?")) return;
    cloudLoad();
  });
  // Live refresh: re-fetch whenever the tab comes back into view or the
  // window regains focus, so edits made on another device or tab show up.
  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) refreshFromCloud();
    });
  }
  if (typeof window !== "undefined" && window.addEventListener) {
    window.addEventListener("focus", function () { refreshFromCloud(); });
  }
  var keyForgetBtn = $("keyForgetBtn");
  if (keyForgetBtn) keyForgetBtn.addEventListener("click", function () { lock(); });
  // ---- Login gate: nothing is rendered before a successful login. ----
  var loginScreen = $("loginScreen");
  var adminContent = $("adminContent");
  var loginForm = $("loginForm");
  var loginInput = $("loginKeyInput");
  var loginError = $("loginError");
  function showLogin(message) {
    loggedIn = false;
    if (loginScreen) loginScreen.hidden = false;
    if (adminContent) adminContent.hidden = true;
    if (loginError) {
      if (message) { loginError.textContent = message; loginError.hidden = false; }
      else loginError.hidden = true;
    }
    if (loginInput) loginInput.focus();
  }
  function showAdmin() {
    loggedIn = true;
    if (loginScreen) loginScreen.hidden = true;
    if (adminContent) adminContent.hidden = false;
    startSyncTimer();
  }
  // Hide all data and return to the login screen. The localStorage backup
  // stays in this browser (it is only ever read back after a login).
  function lock(message) {
    adminKey = "";
    try { sessionStorage.removeItem(KEY_SESSION); } catch (e) {}
    data = emptyData();
    stopSyncTimer();
    lastSyncedAt = null;
    refreshPending = false;
    if (typeof document === "undefined") return;
    var rows = $("rows"); if (rows) rows.innerHTML = "";
    var pinRows = $("pinRows"); if (pinRows) pinRows.innerHTML = "";
    var catRows = $("catRows"); if (catRows) catRows.innerHTML = "";
    var stats = $("stats"); if (stats) stats.innerHTML = "";
    var ls = $("lastSynced"); if (ls) ls.textContent = "Last synced: —";
    var sn = $("syncNote"); if (sn) sn.hidden = true;
    var rn = $("refreshNote"); if (rn) rn.hidden = true;
    var countLine = $("countLine"); if (countLine) countLine.textContent = "";
    var pinCountLine = $("pinCountLine"); if (pinCountLine) pinCountLine.textContent = "";
    var editor = $("editor"); if (editor) editor.hidden = true;
    var pinEditor = $("pinEditor"); if (pinEditor) pinEditor.hidden = true;
    hideKeyBox();
    showLogin(message);
  }
  function tryAuth(key) {
    if (typeof fetch !== "function") return Promise.resolve(false);
    return fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: key || "" })
    }).then(function (res) {
      if (!res.ok) return false;
      return res.json().then(function (d) { return !!(d && d.ok); });
    }).then(function (ok) {
      if (!ok) return false;
      adminKey = key || "";
      try { sessionStorage.setItem(KEY_SESSION, adminKey); } catch (e) {}
      return true;
    }).catch(function () { return false; });
  }
  if (loginForm) loginForm.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var typed = loginInput ? loginInput.value.trim() : "";
    if (loginInput) loginInput.value = "";
    if (!typed) { showLogin("Enter the admin key to continue."); return; }
    setCloudStatus("checking");
    tryAuth(typed).then(function (ok) {
      if (!ok) { showLogin("That key was not accepted. Try again."); return; }
      showAdmin();
      setCloudStatus("checking");
      cloudLoad();
    });
  });
  var lockBtn = $("lockBtn");
  if (lockBtn) lockBtn.addEventListener("click", function () { lock(); });
  // On load: only the login screen is shown. If this browser session
  // already has a key, try it silently; a rejected key falls back to
  // the login screen. No data is rendered before a successful login.
  showLogin();
  if (adminKey) {
    setCloudStatus("checking");
    tryAuth(adminKey).then(function (ok) {
      if (!ok) { try { sessionStorage.removeItem(KEY_SESSION); } catch (e) {} adminKey = ""; showLogin(); return; }
      showAdmin();
      setCloudStatus("checking");
      cloudLoad();
    });
  }
})();
