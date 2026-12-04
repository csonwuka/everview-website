// Everview website interactions: scroll sunrise, the "describe a view" demo,
// the rotating screen, the lock screen typewriter, and settings from config.js.
(function () {
  "use strict";

  const config = window.EVERVIEW_CONFIG || {};
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (id) => document.getElementById(id);
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

  function mix(a, b, t) {
    const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
    const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
    return "rgb(" + pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(",") + ")";
  }

  // ---------- Photos (Unsplash, hotlinked as Unsplash's API guidelines require) ----------
  // One photo per prompt, chosen from an Unsplash search for that exact prompt.
  const UTM = "utm_source=everview&utm_medium=referral";
  const P = (raw, name, profile, page) => ({ raw, name, profile: profile + "?" + UTM, page: page + "?" + UTM });
  const photos = {
    mistyLake: P("https://images.unsplash.com/photo-1779378027650-3930e4d9f429?ixid=M3wxMTQzNTM0fDB8MXxzZWFyY2h8M3x8bWlzdHklMjBtb3VudGFpbiUyMGxha2VzJTIwYXQlMjBkYXdufGVufDF8MHx8fDE3OTYzMDU3MzR8MA&ixlib=rb-4.1.0",
      "Scott Goodwill", "https://unsplash.com/@scottagoodwill", "https://unsplash.com/photos/misty-lake-reflecting-sunrise-over-mountains-and-forest-MprDXksPXlE"),
    alpineValley: P("https://images.unsplash.com/photo-1767110317092-63f7d2999788?ixid=M3wxMTQzNTM0fDB8MXxzZWFyY2h8MTF8fGZvZ2d5JTIwYWxwaW5lJTIwdmFsbGV5fGVufDF8MHx8fDE3OTYzMDU3MzZ8MA&ixlib=rb-4.1.0",
      "Andreas Slotosch", "https://unsplash.com/@slotosch", "https://unsplash.com/photos/hazy-mountain-layers-under-an-orange-sky-aJwTZm1eHc0"),
    loneTree: P("https://images.unsplash.com/photo-1549886607-9375fb7b6911?ixid=M3wxMTQzNTM0fDB8MXxzZWFyY2h8M3x8c2luZ2xlJTIwdHJlZSUyMG9uJTIwYSUyMGhpbGx8ZW58MXwwfHx8MTc5NjMwODIxOXww&ixlib=rb-4.1.0",
      "Dominik Van Opdenbosch", "https://unsplash.com/@derobi", "https://unsplash.com/photos/green-and-brown-tree-Bjis2abz9Og"),
    pastelWater: P("https://images.unsplash.com/photo-1774381273533-c6aa6fa7d721?ixid=M3wxMTQzNTM0fDB8MXxzZWFyY2h8Mnx8cGFzdGVsJTIwc2t5JTIwb3ZlciUyMHN0aWxsJTIwd2F0ZXJ8ZW58MXwwfHx8MTc5NjMwNzYyN3ww&ixlib=rb-4.1.0",
      "Howard Walsh", "https://unsplash.com/@hswalsh", "https://unsplash.com/photos/clouds-reflected-in-a-calm-body-of-water-at-sunrise-rggPYMJM8Cg"),
    dunes: P("https://images.unsplash.com/photo-1714273709936-e5363d76b88f?ixid=M3wxMTQzNTM0fDB8MXxzZWFyY2h8M3x8ZGVzZXJ0JTIwZHVuZXMlMjBhdCUyMGdvbGRlbiUyMGhvdXJ8ZW58MXwwfHx8MTc5NjMwNTc0MXww&ixlib=rb-4.1.0",
      "Brad Stell", "https://unsplash.com/@bradley_stell", "https://unsplash.com/photos/a-large-group-of-sand-dunes-with-mountains-in-the-background-I-IfnvGqMW4"),
    turquoise: P("https://images.unsplash.com/photo-1765912370033-55c931d69a02?ixid=M3wxMTQzNTM0fDB8MXxzZWFyY2h8MTB8fHR1cnF1b2lzZSUyMG9jZWFuJTIwZnJvbSUyMGFib3ZlfGVufDF8MHx8fDE3OTYzMDU3NDN8MA&ixlib=rb-4.1.0",
      "Look Up Look Down Photography", "https://unsplash.com/@greg_nunes", "https://unsplash.com/photos/turquoise-ocean-waves-gently-lap-a-sandy-beach-AiS2ADWuXpg"),
    calmSea: P("https://images.unsplash.com/photo-1717491172427-0d0e0a3f0788?ixid=M3wxMTQzNTM0fDB8MXxzZWFyY2h8OXx8Y2FsbSUyMHNlYSUyMGF0JTIwZmlyc3QlMjBsaWdodHxlbnwxfDB8fHwxNzk2MzA1NzQ0fDA&ixlib=rb-4.1.0",
      "Milin John", "https://unsplash.com/@milinjohn", "https://unsplash.com/photos/a-lone-boat-in-the-middle-of-a-large-body-of-water-4Ea5DzmfXKU"),
    quietForest: P("https://images.unsplash.com/photo-1600781980959-118cf6eae2ef?ixid=M3wxMTQzNTM0fDB8MXxzZWFyY2h8MXx8cXVpZXQlMjBmb3Jlc3QlMjBhZnRlciUyMHJhaW58ZW58MXwwfHx8MTc5NjMwNTc0NXww&ixlib=rb-4.1.0",
      "moreau tokyo", "https://unsplash.com/@moreau_tokyo", "https://unsplash.com/photos/grayscale-photo-of-trees-and-rocks-FhvlyHFmQjc"),
    mossyWoods: P("https://images.unsplash.com/photo-1789115855714-813fd6b42d9c?ixid=M3wxMTQzNTM0fDB8MXxzZWFyY2h8MTJ8fG1vc3N5JTIwd29vZHMlMjBpbiUyMG1vcm5pbmclMjBsaWdodHxlbnwxfDB8fHwxNzk2MzA1NzQ2fDA&ixlib=rb-4.1.0",
      "Didier VEILLON", "https://unsplash.com/@didpics", "https://unsplash.com/photos/green-moss-on-tree-trunk-AFG1rwZaHvQ")
  };

  /// A sized photo layered over its scene gradient, which shows until the photo has loaded.
  function photoBackground(photo, gradient, width) {
    const url = photo.raw + "&w=" + width + "&q=75&auto=format&fit=crop";
    return 'url("' + url + '") center / cover no-repeat, ' + gradient;
  }

  /// "Photo: Name on Unsplash" with links, as Unsplash asks.
  function setCredit(el, photo) {
    el.textContent = "";
    const who = document.createElement("a");
    who.href = photo.profile; who.target = "_blank"; who.rel = "noopener";
    who.textContent = photo.name;
    const site = document.createElement("a");
    site.href = photo.page; site.target = "_blank"; site.rel = "noopener";
    site.textContent = "Unsplash";
    el.append("Photo: ", who, " on ", site);
  }

  // Scenes: the gradients are placeholders while each scene's photo loads.
  const scenes = [
    { name: "misty mountain lake", keys: ["mist", "mountain", "lake", "fog", "alpine", "dawn", "hill"],
      bg: "radial-gradient(ellipse at 50% 58%, rgba(255,255,255,0.55), rgba(255,255,255,0) 45%), linear-gradient(180deg, #E4E7E6 0%, #CBD3D5 34%, #9AA8AE 34%, #8797A0 46%, #6E8089 46%, #5F717A 58%, #B9C6CB 58%, #D5DDDF 72%, #9FB0B7 100%)" },
    { name: "lone tree on a green hill", keys: ["lone", "tree", "minimal", "simple", "pastel", "still", "empty", "field", "meadow"],
      bg: "linear-gradient(180deg, #8DB4DA 0%, #B9D2E8 55%, #7FA35A 55%, #5E8A3C 100%)" },
    { name: "desert dunes at sunset", keys: ["desert", "dune", "sand", "sahara", "sunset", "golden", "warm"],
      bg: "radial-gradient(circle at 70% 34%, rgba(255,236,200,0.8), rgba(255,236,200,0) 18%), linear-gradient(180deg, #F1C9A0 0%, #E8A97E 40%, #D98C62 41%, #C77A52 60%, #B86A45 61%, #8F4F33 100%)" },
    { name: "ocean from above", keys: ["ocean", "sea", "beach", "coast", "wave", "island", "water"],
      bg: "linear-gradient(160deg, #1F5F73 0%, #2D7F92 40%, #5FB0B8 62%, #E8DCC4 63%, #F2E9D6 100%)" },
    { name: "quiet forest", keys: ["forest", "wood", "green", "jungle", "moss", "nature"],
      bg: "radial-gradient(ellipse at 40% 0%, rgba(255,250,220,0.5), rgba(255,250,220,0) 50%), linear-gradient(180deg, #CFD8C8 0%, #9FB096 35%, #5D7055 36%, #4A5C44 60%, #3A4936 61%, #2C3829 100%)" }
  ];

  // The photo each scene shows in the demo and the slideshow.
  [photos.mistyLake, photos.loneTree, photos.dunes, photos.turquoise, photos.quietForest]
    .forEach((photo, i) => (scenes[i].photo = photo));

  // ---------- 1. Hero: scroll to watch the sun rise ----------
  const hero = $("hero");
  const stage = hero.querySelector(".hero-stage");
  const navLinks = hero.querySelectorAll(".hero-nav a");
  let raf = null;

  function renderHero(p) {
    const t1 = ease(clamp(p / 0.8));
    const stageBg = mix("#2A2A2C", "#D4C4A8", t1);
    const rp = ease(clamp((p - 0.78) / 0.17));
    const ray = (x0, y0, x1, y1) =>
      "M" + x0 + " " + y0 + "L" + (x0 + (x1 - x0) * rp).toFixed(1) + " " + (y0 + (y1 - y0) * rp).toFixed(1);
    const w = ease(clamp((p - 0.55) / 0.35));
    const tg = clamp((p - 0.88) / 0.12);
    const sunCy = (90 - 30 * t1).toFixed(2);
    const sunFill = mix("#E9C9A0", "#F6F5F2", t1);

    hero.style.background = stageBg;
    stage.style.background = stageBg;
    $("sunMask").setAttribute("fill", stageBg);
    navLinks.forEach((a) => (a.style.color = mix("#F6F5F2", "#3C3C3E", t1)));
    $("heroHint").style.opacity = (1 - clamp(p / 0.12)).toFixed(3);

    const glow = $("sunGlow"), core = $("sunCore");
    glow.setAttribute("cy", sunCy); core.setAttribute("cy", sunCy);
    glow.setAttribute("fill", sunFill); core.setAttribute("fill", sunFill);
    glow.setAttribute("opacity", (0.35 * Math.sin(Math.PI * t1)).toFixed(3));

    const rays = $("sunRays");
    rays.setAttribute("d", rp > 0
      ? ray(250, 22.9, 250, 13.6) + " " + ray(276.2, 33.8, 282.8, 27.2) + " " + ray(223.8, 33.8, 217.2, 27.2)
      : "M250 22.9L250 22.9");
    rays.setAttribute("opacity", rp.toFixed(3));

    const horizon = $("horizon");
    horizon.setAttribute("x1", (10 + (205.4 - 10) * t1).toFixed(1));
    horizon.setAttribute("x2", (490 - (490 - 294.6) * t1).toFixed(1));
    horizon.setAttribute("stroke", mix("#8C8A85", "#3C3C3E", t1));
    horizon.setAttribute("stroke-width", (1.2 + (8.5 - 1.2) * t1).toFixed(2));

    const word = $("heroWord");
    word.style.opacity = w.toFixed(3);
    word.style.filter = "blur(" + ((1 - w) * 12).toFixed(1) + "px)";
    word.style.transform = "translateY(" + ((1 - w) * 24).toFixed(1) + "px)";
    $("heroTagline").style.opacity = tg.toFixed(3);
  }

  function onScroll() {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = null;
      const travel = Math.max(1, hero.offsetHeight - stage.offsetHeight);
      renderHero(clamp(-hero.getBoundingClientRect().top / travel));
    });
  }

  if (reduced) {
    renderHero(1); // show the risen sun straight away
  } else {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  }

  // ---------- 2. Try it: describe a view ----------
  const tryScene = $("tryScene");
  const input = $("evDesc");
  let findTimer = null;

  function showScene(idx) {
    tryScene.style.background = photoBackground(scenes[idx].photo, scenes[idx].bg, 1920);
    tryScene.style.opacity = "1";
    $("tryShown").textContent = "Now showing: " + scenes[idx].name + ". Describe another, or pick one.";
    setCredit($("tryBadge"), scenes[idx].photo);
    $("tryBadge").hidden = false;
  }

  function find(text) {
    const q = (text || "").toLowerCase().trim();
    if (!q) return;
    // The scene with the most matching words wins; ties go to the earlier scene.
    let idx = -1, best = 0;
    scenes.forEach((s, i) => {
      const score = s.keys.filter((k) => q.includes(k)).length;
      if (score > best) { best = score; idx = i; }
    });
    if (idx < 0) idx = q.length % scenes.length;
    clearTimeout(findTimer);
    input.value = text;
    tryScene.style.opacity = "0";
    $("tryShown").textContent = "";
    $("tryBadge").hidden = true;
    const finding = $("tryFinding");
    finding.hidden = false;
    // restart the progress animation
    const bar = finding.querySelector(".progress-bar");
    bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = "";
    findTimer = setTimeout(() => {
      finding.hidden = true;
      showScene(idx);
      setSlide(idx);
    }, 1100);
  }

  $("tryForm").addEventListener("submit", (e) => { e.preventDefault(); find(input.value); });
  ["misty mountains", "lone tree on a hill", "desert dunes", "ocean from above", "quiet forest"].forEach((label) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = label;
    chip.addEventListener("click", () => find(label));
    $("tryChips").appendChild(chip);
  });
  showScene(0);

  // ---------- 3. Every hour: rotating screen + interval chips ----------
  function makeSlides(container, items, width) {
    return items.map((item) => {
      const el = document.createElement("div");
      el.className = "slide";
      el.setAttribute("aria-hidden", "true");
      el.style.background = photoBackground(item.photo, item.bg, width);
      container.appendChild(el);
      return el;
    });
  }
  function activate(slides, idx) {
    slides.forEach((el, i) => el.classList.toggle("is-active", i === idx));
  }

  const mainSlides = makeSlides($("slides"), scenes, 1600);
  let slide = 0;
  function setSlide(idx) {
    slide = idx;
    activate(mainSlides, idx);
  }
  setSlide(0);
  if (!reduced) setInterval(() => setSlide((slide + 1) % scenes.length), 2800);

  // Same intervals as the app.
  const intervalWords = { "30m": "half hour", "1h": "hour", "3h": "three hours", "6h": "six hours", "12h": "12 hours", "1d": "day", "1w": "week" };
  const intervalButtons = Object.keys(intervalWords).map((id) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "interval";
    b.textContent = id;
    b.setAttribute("aria-pressed", id === "1h" ? "true" : "false");
    b.addEventListener("click", () => {
      intervalButtons.forEach((other) => other.setAttribute("aria-pressed", other === b ? "true" : "false"));
      $("intervalWord").textContent = intervalWords[id];
    });
    $("intervals").appendChild(b);
    return b;
  });

  // ---------- 4. Lock screen: two descriptions typing in turn ----------
  // Each prompt shows its own photo, so the typed words always match the picture.
  const prompts = [
    { scene: 0, text: "misty mountain lakes at dawn", photo: photos.mistyLake },
    { scene: 0, text: "foggy alpine valley", photo: photos.alpineValley },
    { scene: 1, text: "lone tree on a green hill", photo: photos.loneTree },
    { scene: 1, text: "pastel sky over still water", photo: photos.pastelWater },
    { scene: 2, text: "desert dunes at golden hour", photo: photos.dunes },
    { scene: 3, text: "turquoise ocean from above", photo: photos.turquoise },
    { scene: 3, text: "calm sea at first light", photo: photos.calmSea },
    { scene: 4, text: "quiet forest after rain", photo: photos.quietForest },
    { scene: 4, text: "mossy woods in morning light", photo: photos.mossyWoods }
  ].map((p) => Object.assign(p, { bg: scenes[p.scene].bg }));
  const deskSlides = makeSlides($("deskSlides"), prompts, 960);
  const lockSlides = makeSlides($("lockSlides"), prompts, 960);
  const state = { desk: 0, lock: 2 };
  function showPrompt(which, idx) {
    activate(which === "desk" ? deskSlides : lockSlides, idx);
  }
  showPrompt("desk", state.desk);
  showPrompt("lock", state.lock);

  function seqStep(which) {
    const isDesk = which === "desk";
    const cur = isDesk ? state.desk : state.lock;
    const other = isDesk ? state.lock : state.desk;
    let idx = cur;
    for (let tries = 0; tries < 50; tries++) {
      idx = Math.floor(Math.random() * prompts.length);
      if (prompts[idx].scene !== prompts[cur].scene && prompts[idx].scene !== prompts[other].scene) break;
    }
    state[which] = idx;
    showPrompt(which, idx);

    const typed = $(isDesk ? "deskTyped" : "lockTyped");
    const caret = $(isDesk ? "deskCaret" : "lockCaret");
    const text = prompts[idx].text;
    typed.textContent = "";
    caret.hidden = false;
    let i = 0;
    const tick = () => {
      i += 1;
      typed.textContent = text.slice(0, i);
      if (i < text.length) {
        setTimeout(tick, 45);
      } else {
        caret.hidden = true;
        setTimeout(() => seqStep(isDesk ? "lock" : "desk"), 2000);
      }
    };
    setTimeout(tick, 400);
  }
  if (!reduced) setTimeout(() => seqStep("desk"), 2000);

  // ---------- 5. Download (from config.js) ----------
  // A missing link shows "Coming soon" on that button. Windows extras (the steps tab and
  // its FAQ answers) only appear once config.windowsURL is set.
  function setupDownload(os, url, label, meta) {
    const button = $(os + "Button");
    if (url) {
      button.href = url;
      button.setAttribute("download", "");
    } else {
      $(os + "Label").textContent = "Coming soon for " + label;
      button.removeAttribute("href");
      button.setAttribute("aria-disabled", "true");
    }
    $(os + "Meta").textContent = url ? meta.filter(Boolean).join(" · ") : "";
  }
  setupDownload("mac", config.downloadURL, "Mac", [
    config.version && "Version " + config.version,
    config.minMacOS && "macOS " + config.minMacOS + " or later",
    config.sizeMB && config.sizeMB + " MB"
  ]);
  setupDownload("windows", config.windowsURL, "Windows", [
    config.windowsVersion && "Version " + config.windowsVersion,
    "Windows 10 or 11",
    config.windowsSizeMB && config.windowsSizeMB + " MB"
  ]);

  // Put the visitor's own system first (and make it the green button).
  const platform = ((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || "").toLowerCase();
  const onWindows = platform.indexOf("win") !== -1 && !!config.windowsURL;
  if (onWindows) {
    $("downloadOptions").prepend($("windowsOption"));
    $("windowsButton").className = "button button-primary";
    $("macButton").className = "button button-secondary";
  }

  // Mac | Windows switch for the install steps.
  const tabs = { mac: $("tabMac"), windows: $("tabWindows") };
  const panels = { mac: $("stepsMac"), windows: $("stepsWindows") };
  function showSteps(os) {
    Object.keys(tabs).forEach((key) => {
      const on = key === os;
      tabs[key].setAttribute("aria-selected", on ? "true" : "false");
      tabs[key].tabIndex = on ? 0 : -1;
      panels[key].hidden = !on;
    });
  }
  if (config.windowsURL) {
    $("osSwitch").hidden = false;
    document.querySelectorAll("[data-windows]").forEach((el) => { el.hidden = false; });
    Object.keys(tabs).forEach((key) => tabs[key].addEventListener("click", () => showSteps(key)));
    $("osSwitch").addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const next = tabs.mac.getAttribute("aria-selected") === "true" ? "windows" : "mac";
      showSteps(next);
      tabs[next].focus();
    });
    showSteps(onWindows ? "windows" : "mac");
  }

  $("emailLink").href = "mailto:?subject=" + encodeURIComponent("Everview") +
    "&body=" + encodeURIComponent(location.href.split("#")[0]);

  // ---------- 6. Coffee ----------
  const coffeeOptions = [
    { n: 1, title: "One sunrise", sub: "1 coffee" },
    { n: 3, title: "A week of mornings", sub: "3 coffees" },
    { n: 5, title: "A whole season", sub: "5 coffees" }
  ];
  const prices = config.coffeePrices || [];
  const coffeeButton = $("coffeeButton");
  const coffeeButtons = coffeeOptions.map((c, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "coffee-option";
    b.setAttribute("aria-pressed", c.n === 1 ? "true" : "false");
    const title = document.createElement("span");
    title.className = "coffee-title";
    title.textContent = c.title;
    const detail = document.createElement("span");
    detail.className = "coffee-detail";
    detail.textContent = prices[i] ? c.sub + " · " + prices[i] : c.sub;
    b.append(title, detail);
    b.addEventListener("click", () => {
      coffeeButtons.forEach((other) => other.setAttribute("aria-pressed", other === b ? "true" : "false"));
      if (config.coffeeURL) coffeeButton.textContent = c.n === 1 ? "Buy a coffee" : "Buy " + c.n + " coffees";
    });
    $("coffees").appendChild(b);
    return b;
  });
  if (config.coffeeURL) {
    coffeeButton.href = config.coffeeURL;
    coffeeButton.target = "_blank";
    coffeeButton.rel = "noopener";
  } else {
    coffeeButton.textContent = "Coffee link coming soon";
    coffeeButton.removeAttribute("href");
    coffeeButton.setAttribute("aria-disabled", "true");
  }

  // ---------- Footer ----------
  // Unsplash asks for photographer credit; it lives here, once for every photo on the page.
  const creditList = $("photoCredits");
  Object.values(photos).forEach((photo, i, all) => {
    const a = document.createElement("a");
    a.href = photo.profile; a.target = "_blank"; a.rel = "noopener";
    a.textContent = photo.name;
    creditList.append(a, i < all.length - 1 ? ", " : ".");
  });

  if (config.contactEmail) {
    const contact = $("contactLink");
    contact.href = "mailto:" + config.contactEmail;
    contact.hidden = false;
  }
})();
