/* Little Makers admin — Cloudflare KV is the source of truth.
   Data loads from GET /api/data and saves via POST /api/data.
   localStorage (key lm-admin-v1) is kept as an offline backup only.
   Writes need the admin key (X-Admin-Key header); the key is typed once
   in the panel and kept in sessionStorage only — never in code, never
   in localStorage. If the API cannot be reached, the panel falls back
   to the browser copy and says so. */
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
  // [title, category, age, person, problem, status]
  var DEFAULTS = [
    ["21 Sensory Bins for Toddler Moms Who Need a No-Mess Afternoon", "sensory-play", "1–3", "Toddler moms", "No-mess afternoon", "Published"],
    ["21 Mess-Free Sensory Bags for Toddler Moms Who Dread Cleanup", "sensory-play", "1–3", "Toddler moms", "Dread of cleanup", "Published"],
    ["15 Sensory Bottles for Busy Working Moms Who Need 30 Minutes of Quiet", "sensory-play", "1–3", "Busy working moms", "Need 30 minutes of quiet", "Published"],
    ["21 Rainbow Rice Sensory Play Ideas for Toddler Moms With 5 Minutes to Set Up", "sensory-play", "1–3", "Toddler moms", "5-minute setup", "Published"],
    ["15 Taste-Safe Finger Paints for Toddler Moms Worried About Mouthing", "sensory-play", "1–3", "Toddler moms", "Worried about mouthing", "Published"],
    ["21 Homemade Playdough Recipes for Homeschool Moms Teaching Colours Without Worksheets", "sensory-play", "3–5", "Homeschool moms", "Teaching colours, no worksheets", "Published"],
    ["21 Paper Plate Crafts for Preschool Moms With No Craft Store Trip", "paper-recycled-crafts", "3–5", "Preschool moms", "No craft store trip", "Published"],
    ["21 Cardboard Box Crafts for Budget Moms Who Only Have the Recycling Bin", "paper-recycled-crafts", "3–8", "Budget moms", "Tight budget, recycling only", "Published"],
    ["21 Toilet Roll Crafts for Toddler Moms Who Want Zero-Cost Play", "paper-recycled-crafts", "1–3", "Toddler moms", "Zero cost", "Published"],
    ["21 Sticker Crafts for Preschool Moms Who Need a No-Mess Rainy Day Plan", "paper-recycled-crafts", "3–5", "Preschool moms", "No-mess rainy day", "Published"],
    ["21 Cloud Dough & Moon Sand Recipes for Preschool Moms Who Want Sensory Play Without the Mess", "sensory-play", "3–5", "Preschool moms", "Sensory play, no mess", "Draft"],
    ["21 Water Beads & Scoop Play Ideas for Toddler Moms Who Need a Screen-Free Afternoon", "sensory-play", "1–3", "Toddler moms", "Screen-free afternoon", "Draft"],
    ["21 Mess-Free Sensory Play Ideas for Preschool Moms Who Want Screen-Free Play Without the Cleanup", "sensory-play", "3–5", "Preschool moms", "Screen-free play, no cleanup", "Draft"],
    ["How to Set Up a Sensory Bin in 10 Minutes (for Toddler Moms With No Spare Time)", "sensory-play", "1–3", "Toddler moms", "No spare time", "Draft"],
    ["21 Water Play Ideas for Preschool Moms Who Need a Screen-Free Hot Afternoon", "sensory-play", "3–5", "Preschool moms", "Screen-free hot afternoon", "Draft"],
    ["21 Quiet-Time Crafts for Busy Working Moms Whose Toddler Won't Nap", "sensory-play", "1–3", "Busy working moms", "Quiet time, toddler won't nap", "Draft"],
    ["21 Egg Carton Crafts for Preschool Moms Who Need a Rainy Day Boredom Buster", "paper-recycled-crafts", "3–5", "Preschool moms", "Rainy-day boredom", "Draft"],
    ["21 Paper Crafts for Moms of 5–8 Year Olds Who Need a 5-Minute Setup After School", "paper-recycled-crafts", "5–8", "Moms of 5–8 year olds", "5-minute setup after school", "Draft"],
    ["21 Popsicle Stick Crafts for Moms of 5–8 Year Olds Who Need a Rainy Day Boredom Buster", "paper-recycled-crafts", "5–8", "Moms of 5–8 year olds", "Rainy-day boredom", "Draft"],
    ["21 Yarn & Pom-Pom Crafts for Preschool Moms Who Want a No-Glue Afternoon", "paper-recycled-crafts", "3–5", "Preschool moms", "No glue, low mess", "Draft"],
    ["How to Make a Cardboard Castle With a 5-Year-Old (for Budget Moms With One Box and No Extra Supplies)", "paper-recycled-crafts", "5–8", "Budget moms", "One box only, no extra supplies", "Draft"],
    ["21 Cardboard Crafts for Homeschool Moms Teaching Building & Balance Without Buying a Kit", "paper-recycled-crafts", "5–8", "Homeschool moms", "Teach building and balance, no kit", "Draft"],
    ["21 Recycled Crafts for Stay-at-Home Moms Who Want a Zero-Waste Craft Afternoon", "paper-recycled-crafts", "3–8", "Stay-at-home moms", "Zero-waste, use what you have", "Draft"],
    ["21 Nature Collages for Preschool Moms Stuck Inside on a Rainy Day", "learning-crafts", "3–5", "Preschool moms", "Rainy day, stuck inside", "Draft"],
    ["21 Leaf & Pinecone Crafts for Moms of 5–8 Year Olds Who Want an Outdoor Afternoon Without a Screen", "learning-crafts", "5–8", "Moms of 5–8 year olds", "Outdoor afternoon, screen-free", "Draft"],
    ["21 Rock Painting Ideas for Toddler Moms Who Need a Garden Activity That Survives Toddlers", "learning-crafts", "1–3", "Toddler moms", "Garden activity, toddler-proof", "Draft"],
    ["21 Nature Crafts for Busy Working Moms Who Only Have a Weekend Walk to Collect Supplies", "learning-crafts", "3–8", "Busy working moms", "Only a weekend walk to collect", "Draft"],
    ["21 Letter Crafts for Homeschool Moms Teaching the Alphabet Without Worksheets", "learning-crafts", "3–5", "Homeschool moms", "Teach alphabet, no worksheets", "Draft"],
    ["21 Number Crafts for Preschool Moms Whose Child Hates Counting Worksheets", "learning-crafts", "3–5", "Preschool moms", "Child hates counting worksheets", "Draft"],
    ["21 Colour-Mixing Crafts for Toddler Moms Teaching Colours in a Screen-Free Afternoon", "learning-crafts", "1–3", "Toddler moms", "Teach colours, screen-free", "Draft"],
    ["21 Shape Crafts for Preschool Moms Whose Child Won't Sit Still for Flashcards", "learning-crafts", "3–5", "Preschool moms", "Child won't sit for flashcards", "Draft"],
    ["21 Handprint Keepsakes for Toddler Moms Who Want a Gift Grandma Actually Keeps", "gifts-party-crafts", "1–3", "Toddler moms", "Gift Grandma actually keeps", "Draft"],
    ["21 Salt Dough Ornaments for Budget Moms Who Need a Gift Under $5", "gifts-party-crafts", "3–8", "Budget moms", "Gift under $5", "Draft"],
    ["21 Photo Frame Crafts for Moms of 5–8 Year Olds Who Need a Grandparent Gift in One Sitting", "gifts-party-crafts", "5–8", "Moms of 5–8 year olds", "Grandparent gift, one sitting", "Draft"],
    ["21 Friendship Bracelets for Moms of 9–12 Year Olds Who Need a Screen-Free Sleepover Activity", "gifts-party-crafts", "9–12", "Moms of 9–12 year olds", "Screen-free sleepover", "Draft"],
    ["21 DIY Birthday Cards for Preschool Moms Who Forgot the Party Is Tomorrow", "gifts-party-crafts", "3–5", "Preschool moms", "Forgot the party, last-minute", "Draft"],
    ["21 Party Bag Crafts for Budget Moms Who Need 10 Party Favours for Under $10", "gifts-party-crafts", "3–8", "Budget moms", "10 favours under $10", "Draft"],
    ["21 Christmas Crafts for Preschool Moms Who Need a 10-Minute Activity Before Dinner", "seasonal-crafts", "3–5", "Preschool moms", "10 minutes before dinner", "Draft"],
    ["21 Handprint Christmas Cards for Toddler Moms Who Want a Keepsake, Not a Mess", "seasonal-crafts", "1–3", "Toddler moms", "Keepsake, not a mess", "Draft"],
    ["21 Paper Plate Christmas Crafts for Budget Moms With No Extra Supplies to Buy", "seasonal-crafts", "3–5", "Budget moms", "No extra supplies to buy", "Draft"],
    ["21 Salt Dough Christmas Ornaments for Moms of 5–8 Year Olds Who Need a Gift for Grandma", "seasonal-crafts", "5–8", "Moms of 5–8 year olds", "Gift for Grandma", "Draft"],
    ["21 Christmas Crafts for Homeschool Moms Who Need a Calm December Morning Activity, Not a Glitter Explosion", "seasonal-crafts", "3–8", "Homeschool moms", "Calm December morning, no glitter", "Draft"],
    ["How to Make a Paper Chain Countdown With a Preschooler (for Moms Who Want Christmas Excitement Without Daily Meltdowns)", "seasonal-crafts", "3–5", "Preschool moms", "Christmas excitement, no meltdowns", "Draft"],
    ["21 Pinecone Christmas Crafts for Moms of 5–8 Year Olds Who Collected Pinecones on a Walk", "seasonal-crafts", "5–8", "Moms of 5–8 year olds", "Use walk-collected pinecones", "Draft"],
    ["21 Christmas Gift Wrap Crafts for Kids for Busy Working Moms Who Need the Kids Busy While They Wrap", "seasonal-crafts", "3–8", "Busy working moms", "Kids busy while mum wraps", "Draft"],
    ["21 Halloween Crafts for Preschool Moms Who Want Cute, Not Scary", "seasonal-crafts", "3–5", "Preschool moms", "Cute, not scary", "Draft"],
    ["21 Paper Bag Halloween Puppets for Toddler Moms Who Need a 5-Minute Costume Activity", "seasonal-crafts", "1–3", "Toddler moms", "5-minute costume activity", "Draft"],
    ["21 Cardboard Halloween Crafts for Budget Moms Who Won't Buy a Single Decoration", "seasonal-crafts", "5–8", "Budget moms", "Won't buy a decoration", "Draft"],
    ["21 Valentine Crafts for Preschool Moms Who Need 20 Class Valentines by Tomorrow", "seasonal-crafts", "3–5", "Preschool moms", "20 class valentines by tomorrow", "Draft"],
    ["21 Heart Crafts for Toddler Moms Who Want a No-Mess Valentine's Activity", "seasonal-crafts", "1–3", "Toddler moms", "No-mess Valentine's", "Draft"],
    ["21 Valentine Crafts for Classroom Moms Who Need One Craft for 25 Kids With No Extra Cost", "seasonal-crafts", "3–5", "Classroom moms", "One craft, 25 kids, no extra cost", "Draft"],
    ["21 Easter Egg Crafts for Preschool Moms Who Need a Rainy Easter Weekend Plan", "seasonal-crafts", "3–5", "Preschool moms", "Rainy Easter weekend", "Draft"],
    ["21 Bunny Crafts for Toddler Moms Who Want an Easter Activity Without Chocolate or Sugar", "seasonal-crafts", "1–3", "Toddler moms", "Easter activity, no chocolate or sugar", "Draft"],
    ["21 Spring Flower Crafts for Moms of 5–8 Year Olds Who Want an Outdoor Craft After Winter Indoors", "seasonal-crafts", "5–8", "Moms of 5–8 year olds", "Outdoor craft after winter indoors", "Draft"],
    ["21 Outdoor Summer Crafts for Preschool Moms Who Need a Screen-Free Garden Afternoon", "seasonal-crafts", "3–5", "Preschool moms", "Screen-free garden afternoon", "Draft"],
    ["21 Summer Boredom Busters for Stay-at-Home Moms Facing 6 Weeks With No School", "seasonal-crafts", "3–8", "Stay-at-home moms", "6 weeks, no school", "Draft"],
    ["21 Back-to-School Crafts for Preschool Moms Whose Child Is Nervous About the First Day", "seasonal-crafts", "3–5", "Preschool moms", "First-day nerves", "Draft"],
    ["21 Teacher Gift Crafts for Moms of 5–8 Year Olds Who Need a First-Week Gift Under $5", "seasonal-crafts", "5–8", "Moms of 5–8 year olds", "First-week teacher gift under $5", "Draft"],
    ["21 Apple Crafts for Toddler Moms Who Need a First-Week-of-School Activity in 5 Minutes", "seasonal-crafts", "1–3", "Toddler moms", "First week of school, 5 minutes", "Draft"]
  ];
  var PUBLISHED_SLUGS = {
    "21 Sensory Bins for Toddler Moms Who Need a No-Mess Afternoon": "sensory-bins-no-mess-afternoon",
    "21 Mess-Free Sensory Bags for Toddler Moms Who Dread Cleanup": "mess-free-sensory-bags",
    "15 Sensory Bottles for Busy Working Moms Who Need 30 Minutes of Quiet": "sensory-bottles-quiet-time",
    "21 Rainbow Rice Sensory Play Ideas for Toddler Moms With 5 Minutes to Set Up": "rainbow-rice-sensory-play",
    "15 Taste-Safe Finger Paints for Toddler Moms Worried About Mouthing": "taste-safe-finger-paints",
    "21 Homemade Playdough Recipes for Homeschool Moms Teaching Colours Without Worksheets": "homemade-playdough-recipes",
    "21 Paper Plate Crafts for Preschool Moms With No Craft Store Trip": "paper-plate-crafts",
    "21 Cardboard Box Crafts for Budget Moms Who Only Have the Recycling Bin": "cardboard-box-crafts",
    "21 Toilet Roll Crafts for Toddler Moms Who Want Zero-Cost Play": "toilet-roll-crafts",
    "21 Sticker Crafts for Preschool Moms Who Need a No-Mess Rainy Day Plan": "sticker-crafts-rainy-day"
  };
  var PIN_DEFAULTS = [
    { title: "21 Sensory Bins for Toddler Moms", desc: "No-mess sensory bins a toddler mom can set up in 5 minutes — dry, sealed and scoopable. #sensoryplay #toddleractivities #screenfree", board: "Sensory Play Ideas", article: "sensory-bins-no-mess-afternoon", status: "Ready", date: "2026-12-01" },
    { title: "Mess-Free Sensory Bags (Zero Spills)", desc: "Sealed sensory bags with zero spills on the floor — sensory play without the cleanup dread. #sensorybags #messfree #toddlercrafts", board: "Sensory Play Ideas", article: "mess-free-sensory-bags", status: "Ready", date: "2026-12-01" },
    { title: "15 Sensory Bottles for 30 Minutes of Quiet", desc: "Shake, watch, calm down — a quiet-time bottle for busy working moms. #sensorybottles #quiettime #busymom", board: "Quiet Time Ideas", article: "sensory-bottles-quiet-time", status: "Ready", date: "2026-12-01" },
    { title: "Rainbow Rice Sensory Play — 5-Minute Setup", desc: "Dye it once, play all week. Rainbow rice sensory play with a 5-minute setup. #rainbowrice #sensoryplay #toddleractivities", board: "Sensory Play Ideas", article: "rainbow-rice-sensory-play", status: "Ready", date: "2026-12-01" },
    { title: "Taste-Safe Finger Paints for Toddlers", desc: "Taste-safe finger paints for toddlers who put everything in their mouths. #fingerpaint #tastesafe #toddlercrafts", board: "Toddler Crafts", article: "taste-safe-finger-paints", status: "Ready", date: "2026-12-01" },
    { title: "21 Homemade Playdough Recipes — Learn Colours, No Worksheets", desc: "Soft, squishy colour learning with homemade playdough — no worksheets, just hands and dough. #playdough #homeschool #learnthroughplay", board: "Learning Crafts", article: "homemade-playdough-recipes", status: "Ready", date: "2026-12-01" },
    { title: "21 Paper Plate Crafts — No Craft Store Trip", desc: "Pantry-only paper plate crafts — no craft-store trip, no special supplies. #paperplatecrafts #preschoolcrafts #rainyday", board: "Paper Crafts for Kids", article: "paper-plate-crafts", status: "Ready", date: "2026-12-01" },
    { title: "21 Cardboard Box Crafts — Recycling Bin Only", desc: "Big builds from one recycling bin — cardboard box crafts for budget moms. #cardboardcrafts #recycle #budgetcrafts", board: "Recycled Crafts", article: "cardboard-box-crafts", status: "Ready", date: "2026-12-01" },
    { title: "21 Toilet Roll Crafts — Zero-Cost Play", desc: "Zero-cost play from toilet rolls saved over a week — 21 animals and builds. #toiletpaperrollcrafts #zerocost #kidscrafts", board: "Paper Crafts for Kids", article: "toilet-roll-crafts", status: "Ready", date: "2026-12-01" },
    { title: "21 Sticker Crafts for a No-Mess Rainy Day", desc: "Sticker crafts for a no-mess rainy day plan — peel, stick, done. #stickercrafts #rainyday #preschoolcrafts", board: "Rainy Day Crafts", article: "sticker-crafts-rainy-day", status: "Ready", date: "2026-12-01" }
  ];
  function slugify(t) {
    return t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
  }
  function defaults() {
    return {
      articles: DEFAULTS.map(function (d, i) {
        return { id: "a" + (i + 1), title: d[0], slug: PUBLISHED_SLUGS[d[0]] || slugify(d[0]),
                 category: d[1], age: d[2], person: d[3], problem: d[4], status: d[5],
                 tags: "", intro: "", materials: "", steps: "", tips: "", faq: "", pin: "" };
      }),
      cats: JSON.parse(JSON.stringify(CATS)),
      pins: PIN_DEFAULTS.map(function (d, i) {
        return { id: "p" + (i + 1), title: d.title, desc: d.desc, img: "", board: d.board,
                 article: d.article, status: d.status, date: d.date };
      })
    };
  }
  function load() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) { var d = JSON.parse(raw); if (d && d.articles) { var n = normaliseDataset(d); return n || d; } }
    } catch (e) {}
    return defaults();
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
    if (!Array.isArray(out.pins)) out.pins = defaults().pins;
    return out;
  }
  function setCloudStatus(mode, detail) {
    cloudMode = mode;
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
    var box = document.getElementById("keyBox");
    if (box) { box.hidden = false; box.scrollIntoView({ behavior: "smooth" }); }
    var input = document.getElementById("keyInput");
    if (input) input.focus();
  }
  function hideKeyBox() {
    var box = document.getElementById("keyBox");
    if (box) box.hidden = true;
  }
  function cloudHeaders() {
    var h = { "Content-Type": "application/json" };
    if (adminKey) h["X-Admin-Key"] = adminKey;
    return h;
  }
  function cloudLoad() {
    if (typeof fetch !== "function") { setCloudStatus("offline"); return Promise.resolve(false); }
    return fetch(API, { cache: "no-store" }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status + " from the API");
      return res.json();
    }).then(function (d) {
      var n = normaliseDataset(d);
      if (!n) throw new Error("bad data from server — the API did not return articles, pins and categories");
      data = n;
      if (!Array.isArray(data.pins)) data.pins = defaults().pins;
      saveLocal();
      setCloudStatus("cloud");
      render();
      return true;
    }).catch(function (err) {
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
  // Save: localStorage backup first (synchronous, so the panel and the
  // headless tests always see the change), then push to Cloudflare.
  function save() {
    saveLocal();
    cloudSave();
  }
  function savedMessage() {
    if (cloudMode === "cloud") return "Saved to Cloudflare — it will show on every device.";
    if (cloudMode === "unauthorised") return "Saved in this browser only — the admin key was not accepted. Enter the admin key to save to Cloudflare.";
    return "Saved in this browser (Cloudflare is unreachable right now). It will sync when the API is back — or use Export JSON as a backup.";
  }
  var data = load();
  if (!Array.isArray(data.pins)) { data.pins = defaults().pins; saveLocal(); }
  var editingId = null;

  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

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
    save(); render();
    $("editor").hidden = true;
    alert(savedMessage());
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
      if (confirm('Delete "' + a.title + '"? This only removes it from this browser.')) {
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
    if (confirm("Reset everything to the defaults? Your changes in this browser will be lost.")) {
      data = defaults(); save(); render();
    }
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
    save(); render();
    $("pinEditor").hidden = true;
    alert(savedMessage());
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
      if (confirm('Delete pin "' + p.title + '"? This only removes it from this browser.')) {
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
    adminKey = input ? input.value.trim() : "";
    try {
      if (adminKey) sessionStorage.setItem(KEY_SESSION, adminKey);
      else sessionStorage.removeItem(KEY_SESSION);
    } catch (e) {}
    if (input) input.value = "";
    hideKeyBox();
    setCloudStatus("checking");
    cloudSave().then(function (ok) {
      if (ok) alert("Admin key accepted — cloud saving is ON.");
      else if (cloudMode === "unauthorised") alert("That admin key was not accepted. Try again, or ask for a new one.");
    });
  });
  var retryBtn = $("retryCloudBtn");
  if (retryBtn) retryBtn.addEventListener("click", function () {
    setCloudStatus("checking");
    cloudLoad().then(function (ok) {
      if (ok) alert("Cloud saving is ON — loaded " + data.articles.length + " articles from Cloudflare.");
    });
  });
  var keyForgetBtn = $("keyForgetBtn");
  if (keyForgetBtn) keyForgetBtn.addEventListener("click", function () {
    adminKey = "";
    try { sessionStorage.removeItem(KEY_SESSION); } catch (e) {}
    var input = $("keyInput");
    if (input) input.value = "";
    hideKeyBox();
    setCloudStatus("unauthorised", "No admin key saved in this browser session.");
  });
  // Render the browser copy immediately, then replace it with the cloud
  // copy when the API answers. If the API cannot be reached, the browser
  // copy stays and the offline banner shows.
  render();
  setCloudStatus("checking");
  cloudLoad();
})();
