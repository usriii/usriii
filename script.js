/* =============================================================
   USRIII — CONFIG + WORKOUTS + APP (ALL-IN-ONE)
   ============================================================= */

const CONFIG = {
  site: {
    name: "USRIII",
    signature: "USRIII",
    tagline: "MY TRAINING ROUTINE",
    title: "USRIII — My Training Routine",
    description: "My personal training routine. Upper / Lower / Upper / Recovery."
  },
  nav: [
    { label: "HOME",            href: "#home" },
    { label: "TRAINING SYSTEM", href: "#split" },
    { label: "ABOUT",           href: "#about" },
    { label: "CONTACT",         href: "#contact" }
  ],
  social: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/m7md_usriii?gwpx=MTRlZGo2dXZzMmdsaQ==",
      icon: "instagram"
    },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@usriii_1?_r=1&_t=ZS-9Bwymig58OV",
      icon: "tiktok"
    }
  ],
  settings: {
    defaultTheme: "dark",
    respectSystemTheme: true,
    scrollReveal: true,
    smoothScroll: true
  },
  assets: {
    introVideo: "assets/videos/intro.mp4",
    heroImage: "assets/images/hero.jpg"
  }
};

const workouts = [
  {
    day: "DAY 01",
    type: "UPPER",
    title: "UPPER",
    image: "assets/images/exercises/bench.jpg",
    focus: ["Chest", "Back", "Shoulders", "Biceps", "Triceps"],
    estTime: "60 - 90 Minutes",
    note: "Heavy barbell work first, then accessories.",
    exercises: [
      { name: "Lat Pulldown",                        sets: 2, reps: "6 - 10",  thumbnail: "assets/images/exercises/bench.jpg",            gif: "assets/videos/exercises/lat-pulldown-web.gif" },
      { name: "Incline Chest — Dumbbell or Machine", sets: 2, reps: "6 - 10",  thumbnail: "assets/images/exercises/barbell-row.jpg",      video: "assets/videos/exercises/barbell-row-web.mp4" },
      { name: "Seated Cable Row — One Arm",          sets: 2, reps: "6 - 10",  thumbnail: "assets/images/exercises/pullups.jpg",          video: "assets/videos/exercises/pullups-web-encoded.mp4" },
      { name: "Pec Deck",                            sets: 2, reps: "6 - 10",  thumbnail: "assets/images/exercises/lateral-raises.jpg",   gif: "assets/videos/exercises/Pec Deck.gif" },
      { name: "Front Shoulder",                      sets: 2, reps: "6 - 10",  thumbnail: "assets/images/exercises/biceps-curl.jpg",      gif: "assets/videos/exercises/Front Shoulder.gif" },
      { name: "Triceps",                             sets: 2, reps: "6 - 10",  thumbnail: "assets/images/exercises/triceps-pushdown.jpg", gif: "assets/videos/exercises/Triceps.gif" },
      { name: "Biceps",                              sets: 2, reps: "6 - 10",  thumbnail: "assets/images/exercises/biceps-curl.jpg",      gif: "assets/videos/exercises/Biceps.gif" },
      { name: "Forearms",                            sets: 2, reps: "12 - 15", thumbnail: "assets/images/exercises/lateral-raises.jpg",   gif: "assets/videos/exercises/Forearms.gif" }
    ]
  },
  {
    day: "DAY 02",
    type: "LOWER",
    title: "LOWER",
    image: "assets/images/exercises/squat.jpg",
    focus: ["Quads", "Hamstrings", "Glutes", "Calves"],
    estTime: "60 - 90 Minutes",
    note: "Squat-focused quad session.",
    exercises: [
      { name: "Deadlift",                sets: 2, reps: "6 - 10", thumbnail: "assets/images/exercises/squat.jpg",         gif: "assets/videos/exercises/Deadlift.gif" },
      { name: "Squat",                   sets: 2, reps: "6 - 10", thumbnail: "assets/images/exercises/rdl.jpg",           gif: "assets/videos/exercises/Squat.gif" },
      { name: "Leg Curl — Machine",      sets: 2, reps: "6 - 10", thumbnail: "assets/images/exercises/leg-press.jpg",     gif: "assets/videos/exercises/Leg Curl — Machine.gif" },
      { name: "Leg Extension — Machine", sets: 2, reps: "6 - 10", thumbnail: "assets/images/exercises/leg-extension.jpg", gif: "assets/videos/exercises/Leg Extension —Machine.gif" },
      { name: "Adductor Machine",        sets: 2, reps: "6 - 10", thumbnail: "assets/images/exercises/leg-curl.jpg",      gif: "assets/videos/exercises/Adductor Machine.gif" },
      { name: "Calves",                  sets: 2, reps: "6 - 10", thumbnail: "assets/images/exercises/calf-raises.jpg",   gif: "assets/videos/exercises/Calves.gif" },
      { name: "Abs — High Cable Crunch", sets: 2, reps: "6 - 10", thumbnail: "assets/images/exercises/leg-press.jpg",     gif: "assets/videos/exercises/Abs — High Cable Crunch.gif" }
    ]
  },
  {
    day: "DAY 03",
    type: "UPPER",
    title: "UPPER",
    image: "assets/images/exercises/incline-press.jpg",
    focus: ["Chest", "Back", "Shoulders", "Biceps", "Triceps"],
    estTime: "60 - 90 Minutes",
    note: "Incline and dumbbell work, higher volume.",
    exercises: [
      { name: "Single-Arm Close-Grip Lat Pulldown / Iliac Lat", sets: 2, reps: "6 - 10", thumbnail: "assets/images/exercises/incline-press.jpg",    video: "assets/videos/exercises/bench.mp4" },
      { name: "Flat Bench Press - Dumbbell / Machine",          sets: 2, reps: "6 - 10", thumbnail: "assets/images/exercises/pullups.jpg",          gif: "assets/videos/exercises/upper2-pull-ups.gif" },
      { name: "T-Bar Row",                                      sets: 2, reps: "6 - 10", thumbnail: "assets/images/exercises/barbell-row.jpg",      gif: "assets/videos/exercises/upper2-barbell-row.gif" },
      { name: "Decline Chest Press / Cable Crossover",          sets: 2, reps: "6 - 10", thumbnail: "assets/images/exercises/lateral-raises.jpg",   gif: "assets/videos/exercises/upper2-lateral-raises.gif" },
      { name: "Lateral Delt Raises",                            sets: 2, reps: "6 - 10", thumbnail: "assets/images/exercises/biceps-curl.jpg",      gif: "assets/videos/exercises/upper2-biceps-curl.gif" },
      { name: "Rear Delt Flyes",                                sets: 2, reps: "6 - 10", thumbnail: "assets/images/exercises/triceps-pushdown.jpg", gif: "assets/videos/exercises/upper2-rear-delt.gif" },
      { name: "Single-Arm Triceps Pushdown",                    sets: 2, reps: "6 - 10", thumbnail: "assets/images/exercises/incline-press.jpg",    gif: "assets/videos/exercises/upper2-triceps-pushdown.gif" },
      { name: "Preacher / Short Head Biceps Curl",              sets: 2, reps: "6 - 10", thumbnail: "assets/images/exercises/incline-press.jpg",    gif: "assets/videos/exercises/upper2-cable-biceps-curl-long-head.gif" },
      { name: "Forearms",                                       sets: 2, reps: "6 - 10", thumbnail: "assets/images/exercises/incline-press.jpg",    gif: "assets/videos/exercises/upper2-forearms.gif" }
    ]
  },
  {
    day: "DAY 04",
    type: "RECOVERY",
    title: "RECOVERY",
    image: "assets/images/rest.jpg",
    focus: ["Mobility", "Stretching", "Light Cardio"],
    estTime: "As Needed",
    note: "No training today."
  }
];

(function () {
  "use strict";
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const esc = (str) => String(str).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONS = {
    instagram: `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.4" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/></svg>`,
    tiktok: `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M14.4 3v9.9a3.4 3.4 0 1 1-2.7-3.3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M14.4 3c.5 2.7 2.3 4.4 5 4.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    play: `<svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M8.5 5.5 18 12l-9.5 6.5z" fill="currentColor"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M4 12h15M12.5 5.5 19 12l-6.5 6.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  const state = { workoutIndex: 0, exerciseIndex: 0, lastFocus: null };

  function renderNav() {
    const nav = $("#navLinks");
    const mobile = $("#mobileLinks");
    if (nav) nav.innerHTML = CONFIG.nav.map((item) => `<a class="nav-link" href="${esc(item.href)}" data-nav="${esc(item.href)}">${esc(item.label)}</a>`).join("");
    if (mobile) {
      mobile.innerHTML = CONFIG.nav.map((item, i) => `<a class="mobile-link" href="${esc(item.href)}" data-nav="${esc(item.href)}"><span class="idx">0${i + 1}</span>${esc(item.label)}</a>`).join("");
      $$("#mobileLinks a").forEach((a) => a.addEventListener("click", () => window.closeMobileMenu && window.closeMobileMenu()));
    }
  }

  function renderSocials() {
    const iconHTML = (s) => ICONS[s.icon] || "";
    const tile = (s) => `<a class="social-link" href="${esc(s.href)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.label)}" title="${esc(s.label)}">${iconHTML(s)}</a>`;
    const row = (s) => `<a class="contact-link" href="${esc(s.href)}" target="_blank" rel="noopener noreferrer">${iconHTML(s)}<span class="cname">${esc(s.label)}</span><span class="arrow">${ICONS.arrow}</span></a>`;
    Object.entries({ heroSocials: tile, footerSocials: tile, mobileSocials: tile, contactSocials: row }).forEach(([id, tpl]) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = CONFIG.social.map(tpl).join("");
    });
  }

  function renderSplitCards() {
    const wrap = $("#splitCards");
    if (!wrap) return;
    wrap.innerHTML = workouts.map((workout, index) => {
      const num = (workout.day || "").replace(/\D/g, "") || String(index + 1).padStart(2, "0");
      const exerciseCount = (workout.exercises || []).length;
      const meta = [workout.estTime, exerciseCount ? exerciseCount + (exerciseCount === 1 ? " EXERCISE" : " EXERCISES") : null].filter(Boolean).join(" · ");
      return `<div class="split-card-item">
        <button class="card reveal is-visible" type="button" data-index="${index}" aria-pressed="false">
          <img class="card-img" src="${esc(workout.image)}" alt="${esc(workout.title)}" loading="lazy" />
          <span class="card-shade" aria-hidden="true"></span>
          <span class="card-num" aria-hidden="true">${esc(num)}</span>
          <span class="card-body">
            <span class="card-day">${esc(workout.day)}</span>
            <span class="card-foot">
              <span class="card-title">${esc(workout.title)}</span>
              <span class="card-meta">${esc(meta)}</span>
            </span>
          </span>
          <span class="card-arrow" aria-hidden="true">${ICONS.arrow}</span>
        </button>
      </div>`;
    }).join("");

    $$(".card", wrap).forEach((card) => {
      card.addEventListener("click", () => {
        const index = Number(card.dataset.index);
        selectWorkout(index);
        const target = isRecoveryDay(workouts[index]) ? $("#details") : $("#exercises");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function isRecoveryDay(w) { return !w || (w.exercises || []).length === 0; }

  function selectWorkout(index) {
    const w = workouts[index];
    if (!w) return;
    state.workoutIndex = index;
    state.exerciseIndex = 0;

    $$("#splitCards .card").forEach((c, i) => {
      c.classList.toggle("is-active", i === index);
      c.setAttribute("aria-pressed", String(i === index));
    });

    $("#infoDay").textContent = w.day;
    $("#infoTitle").textContent = w.title;
    $("#infoNote").textContent = w.note || "";
    $("#infoTime").textContent = w.estTime || "—";
    $("#infoFocus").innerHTML = w.focus.map((f) => `<li class="focus-tag">${esc(f)}</li>`).join("");

    const recovery = isRecoveryDay(w);
    const grid = $("#detailsGrid");
    grid.classList.toggle("is-recovery", recovery);
    const recEl = $(".recovery-state", grid);
    if (recEl) recEl.hidden = !recovery;

    if (!recovery) {
      const n = w.exercises.length;
      $("#exerciseCount").textContent = n + (n === 1 ? " EXERCISE" : " EXERCISES");
      $("#exerciseRows").innerHTML = w.exercises.map((ex, i) => `
        <tr data-ex="${i}" class="${i === 0 ? "is-selected" : ""}">
          <td><span class="ex-num">${String(i + 1).padStart(2, "0")}</span></td>
          <td><span class="ex-thumb"><img src="${esc(ex.gif || ex.thumbnail)}" alt="${esc(ex.name)}" /></span></td>
          <td><span class="ex-name">${esc(ex.name)}</span></td>
          <td><span class="ex-sets">${esc(ex.sets)}</span></td>
          <td><span class="ex-reps">${esc(ex.reps)}</span></td>
          <td><button class="ex-demo" type="button" data-demo="${i}">${ICONS.play} WATCH DEMO</button></td>
        </tr>`).join("");

      $$("#exerciseRows tr[data-ex]").forEach((row) => {
        row.addEventListener("click", (e) => {
          if (e.target.closest("[data-demo]")) return;
          selectExercise(Number(row.dataset.ex));
        });
      });
      $$("[data-demo]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          openDemoModal(Number(btn.dataset.demo));
        });
      });
      renderPreview(w, 0);
    }
  }

  function selectExercise(index) {
    const w = workouts[state.workoutIndex];
    if (!w || !w.exercises[index]) return;
    state.exerciseIndex = index;
    renderPreview(w, index);
    $$("#exerciseRows tr[data-ex]").forEach((r, i) => r.classList.toggle("is-selected", i === index));
  }

  function renderPreview(w, idx) {
    const ex = w.exercises[idx];
    if (!ex) return;
    const img = $("#previewImage");
    const video = $("#previewVideo");
    if (ex.video) {
      img.hidden = true;
      video.hidden = false;
      video.src = ex.video;
      video.play().catch(() => {});
    } else {
      video.hidden = true;
      img.hidden = false;
      img.src = ex.gif || ex.thumbnail;
    }
    $("#previewName").textContent = ex.name.toUpperCase();
    $("#previewVolume").textContent = `${ex.sets} × ${ex.reps}`;
    $("#previewPlay").dataset.ex = String(idx);
  }

  function openDemoModal(index) {
    const w = workouts[state.workoutIndex];
    const ex = w && w.exercises[index];
    if (!ex) return;
    selectExercise(index);

    $("#demoModalTitle").textContent = ex.name.toUpperCase();
    $("#demoMeta").innerHTML = `<span>${esc(w.day)} · ${esc(w.title)}</span><span><strong>${ex.sets} SETS · ${esc(ex.reps)} REPS</strong></span>`;

    const video = $("#demoVideo");
    const gif = $("#demoGif");
    const ph = $("#demoPlaceholder");
    video.hidden = true; gif.hidden = true; ph.hidden = true;

    if (ex.gif) {
      gif.src = ex.gif;
      gif.hidden = false;
      gif.onerror = () => { gif.hidden = true; ph.hidden = false; };
    } else if (ex.video) {
      video.src = ex.video;
      video.hidden = false;
      video.onerror = () => { video.hidden = true; ph.hidden = false; };
      video.play().catch(() => {});
    } else {
      ph.hidden = false;
    }

    const modal = $("#demoModal");
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add("is-open"));
  }

  function initUI() {
    $$("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const m = btn.closest(".modal");
        if (!m) return;
        m.classList.remove("is-open");
        setTimeout(() => { m.hidden = true; }, 300);
      });
    });

    $("#introOpen")?.addEventListener("click", () => {
      const m = $("#introModal");
      const v = $("#introVideo");
      const ph = $("#introPlaceholder");
      v.src = CONFIG.assets.introVideo;
      v.onerror = () => { v.hidden = true; ph.hidden = false; };
      m.hidden = false;
      requestAnimationFrame(() => m.classList.add("is-open"));
    });

    $("#previewPlay")?.addEventListener("click", () => {
      openDemoModal(Number($("#previewPlay").dataset.ex || 0));
    });

    $("#themeToggle")?.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
    });

    const menu = $("#mobileMenu");
    window.closeMobileMenu = () => { menu.classList.remove("is-open"); setTimeout(() => menu.hidden = true, 300); };
    $("#menuToggle")?.addEventListener("click", () => { menu.hidden = false; requestAnimationFrame(() => menu.classList.add("is-open")); });
    $("#menuClose")?.addEventListener("click", window.closeMobileMenu);

    $$(".reveal").forEach((el) => el.classList.add("is-visible"));
    const yr = $("#currentYear");
    if (yr) yr.textContent = String(new Date().getFullYear());
  }

  renderNav();
  renderSocials();
  renderSplitCards();
  initUI();
  selectWorkout(0);
})();