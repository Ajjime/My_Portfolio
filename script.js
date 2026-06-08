/* ============================================================
   Portfolio interactions
   ============================================================ */

/* ---------- Motion / input preferences ---------- */
const REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE_POINTER = window.matchMedia("(pointer: fine)").matches;
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

/* ---------- Smooth scrolling (Lenis, with native fallback) ---------- */
let lenis = null;
function initSmoothScroll() {
  if (REDUCE || typeof Lenis === "undefined") return; // native CSS smooth scroll handles the rest
  lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}

// Scroll to an element (or 0 for top). The sticky-navbar gap is handled by
// the CSS `scroll-padding-top` (80px), which Lenis and native scrolling both honor.
function scrollToTarget(target, { offset = 0 } = {}) {
  if (target === 0) {
    if (lenis) lenis.scrollTo(0, { offset: 0, duration: 1 });
    else window.scrollTo({ top: 0, behavior: REDUCE ? "auto" : "smooth" });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.1 });
  else el.scrollIntoView({ behavior: REDUCE ? "auto" : "smooth", block: "start" });
}

/* ---------- Brand icons (Lucide removed github/linkedin) ---------- */
const BRAND_SVG = {
  github:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg>',
};
function injectBrandIcons(root = document) {
  root.querySelectorAll("[data-brand]").forEach((el) => {
    const svg = BRAND_SVG[el.dataset.brand];
    if (svg && !el.firstChild) el.innerHTML = svg;
  });
}

/* ---------- Data ---------- */
const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";
const SI = "https://cdn.simpleicons.org/";

const SKILL_GROUPS = [
  {
    label: "Frontend",
    icon: "layout",
    items: [
      { name: "React",        logo: DI + "react/react-original.svg" },
      { name: "Next.js",      logo: DI + "nextjs/nextjs-original.svg",        dark: true },
      { name: "TypeScript",   logo: DI + "typescript/typescript-original.svg" },
      { name: "JavaScript",   logo: DI + "javascript/javascript-original.svg" },
      { name: "Tailwind CSS", logo: DI + "tailwindcss/tailwindcss-original.svg" },
      { name: "HTML & CSS",   logo: DI + "html5/html5-original.svg" },
    ],
  },
  {
    label: "Backend",
    icon: "server",
    items: [
      { name: "Node.js", logo: DI + "nodejs/nodejs-original.svg" },
      { name: "Express", logo: DI + "express/express-original.svg", dark: true },
      { name: "Python",  logo: DI + "python/python-original.svg" },
      { name: "PHP",     logo: DI + "php/php-original.svg" },
    ],
  },
  {
    label: "Database",
    icon: "database",
    items: [
      { name: "PostgreSQL", logo: DI + "postgresql/postgresql-original.svg" },
      { name: "MongoDB",    logo: DI + "mongodb/mongodb-original.svg" },
      { name: "MySQL",      logo: DI + "mysql/mysql-original.svg" },
      { name: "Firebase",   logo: DI + "firebase/firebase-plain.svg" },
    ],
  },
  {
    label: "Tools & Design",
    icon: "wrench",
    items: [
      { name: "Git",     logo: DI + "git/git-original.svg" },
      { name: "GitHub",  logo: DI + "github/github-original.svg",  dark: true },
      { name: "Docker",  logo: DI + "docker/docker-original.svg" },
      { name: "Figma",   logo: DI + "figma/figma-original.svg" },
      { name: "VS Code", logo: DI + "vscode/vscode-original.svg" },
      { name: "Vercel",  logo: SI  + "vercel",                      dark: true },
    ],
  },
  {
    label: "Motion & 3D",
    icon: "box",
    items: [
      { name: "Three.js",       logo: DI + "threejs/threejs-original.svg", dark: true },
      { name: "GSAP",           logo: SI + "greensock" },
      { name: "Framer Motion",  logo: SI + "framer" },
      { name: "Remotion",       icon: "clapperboard" },   // not on the icon CDNs → Lucide icon
      { name: "Spline",         icon: "shapes" },
      { name: "Blender",        logo: DI + "blender/blender-original.svg" },
    ],
  },
];

const PROJECTS = [
  { title: "DevBoard", desc: "A real-time kanban board for student dev teams with drag-and-drop, presence, and activity feeds.", stack: ["React", "Node.js", "Socket.io"], cat: "web", icon: "columns-3" },
  { title: "Weatherly", desc: "A minimalist weather app with geolocation, hourly forecasts, and smooth animated transitions.", stack: ["React Native", "Expo", "API"], cat: "app", icon: "cloud-sun" },
  { title: "Notes API", desc: "A secure REST API with JWT auth, rate limiting, and full CRUD — documented with OpenAPI.", stack: ["Node.js", "Express", "PostgreSQL"], cat: "api", icon: "server-cog" },
  { title: "Portfolio CMS", desc: "A headless content system with a markdown-driven editor that powers this very portfolio.", stack: ["Next.js", "Prisma", "Tailwind"], cat: "web", icon: "layout-template" },
  { title: "StudyTracker", desc: "A habit & study tracker with streaks, charts, and reminders to keep momentum during finals.", stack: ["Flutter", "Firebase"], cat: "app", icon: "chart-line" },
  { title: "ShortLink", desc: "A fast URL shortener API with click analytics, custom slugs, and Redis-backed caching.", stack: ["Go", "Redis", "Docker"], cat: "api", icon: "link" },
];

const TIMELINE = [
  { date: "2024 — Present", badge: "Work", title: "Freelance Web Developer", org: "Self-employed", text: "Building responsive websites and small web apps for local businesses and student organizations." },
  { date: "2023 — 2024", badge: "Open source", title: "Open Source Contributor", org: "Various projects", text: "Contributed bug fixes and documentation to community React and JavaScript libraries." },
  { date: "2022 — Present", badge: "Education", title: "BS Computer Science", org: "University · 3rd Year", text: "Coursework in data structures, algorithms, databases, and software engineering. Dean's lister." },
];

const CERTS = [
  { title: "Responsive Web Design", org: "freeCodeCamp", year: "2024", icon: "badge-check" },
  { title: "JavaScript Algorithms & DS", org: "freeCodeCamp", year: "2024", icon: "award" },
  { title: "Meta Front-End Developer", org: "Coursera", year: "2023", icon: "trophy" },
  { title: "Hackathon Finalist", org: "University CS Society", year: "2023", icon: "medal" },
];

/* ---------- Renderers ---------- */
// A skill shows either a CDN logo (img) or, when no reliable logo exists, a Lucide icon.
function skillMedia(s) {
  if (s.logo) {
    return `<img class="skill-logo${s.dark ? " skill-logo--dark" : ""}" src="${s.logo}" alt="${s.name}" loading="lazy" onerror="this.style.display='none'">`;
  }
  if (s.icon) return `<i data-lucide="${s.icon}"></i>`;
  return "";
}

function renderSkills() {
  document.getElementById("skillsWrap").innerHTML = SKILL_GROUPS.map(
    (g) => `
    <div class="skill-group reveal" data-reveal>
      <h3><i data-lucide="${g.icon}"></i> ${g.label}</h3>
      <div class="skill-badges">
        ${g.items.map((s) => `<span class="skill-badge">${skillMedia(s)}${s.name}</span>`).join("")}
      </div>
    </div>`
  ).join("");
}

function renderProjects() {
  document.getElementById("projectsGrid").innerHTML = PROJECTS.map(
    (p) => `
    <article class="project" data-cat="${p.cat}" data-reveal>
      <div class="project-thumb">
        <div class="ptn"></div>
        <i data-lucide="${p.icon}"></i>
        <div class="project-overlay">
          <a href="#" aria-label="${p.title} live demo"><i data-lucide="external-link"></i> Live</a>
          <a href="#" aria-label="${p.title} source code"><span class="brand-ico" data-brand="github"></span> Code</a>
        </div>
      </div>
      <div class="project-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="project-stack">${p.stack.map((t) => `<span>${t}</span>`).join("")}</div>
        <div class="project-links">
          <a href="#" aria-label="${p.title} live demo"><i data-lucide="external-link"></i> Live Demo</a>
          <a href="#" aria-label="${p.title} source code"><span class="brand-ico" data-brand="github"></span> GitHub</a>
        </div>
      </div>
    </article>`
  ).join("");
}

function renderTimeline() {
  document.getElementById("timeline").innerHTML = TIMELINE.map(
    (t) => `
    <div class="tl-item" data-reveal>
      <div class="tl-head">
        <span class="tl-date">${t.date}</span>
        <span class="tl-badge">${t.badge}</span>
      </div>
      <h3>${t.title}</h3>
      <div class="tl-org">${t.org}</div>
      <p>${t.text}</p>
    </div>`
  ).join("");
}

function renderCerts() {
  document.getElementById("certsGrid").innerHTML = CERTS.map(
    (c) => `
    <div class="cert" data-reveal>
      <div class="cert-ico"><i data-lucide="${c.icon}"></i></div>
      <div>
        <h3>${c.title}</h3>
        <div class="cert-org">${c.org}</div>
        <span class="cert-year">${c.year}</span>
      </div>
    </div>`
  ).join("");
}

/* ---------- Hero photo carousel (3 photos, one slot) ---------- */
function initPhotoCarousel() {
  const stack = document.getElementById("photoStack");
  const dotsWrap = document.getElementById("photoDots");
  if (!stack) return;
  const imgs = [...stack.querySelectorAll(".photo-img")];
  if (imgs.length <= 1) { if (dotsWrap) dotsWrap.style.display = "none"; return; }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let i = 0;
  let timer = null;

  const dots = imgs.map((_, idx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", `Show photo ${idx + 1}`);
    if (idx === 0) b.classList.add("is-active");
    b.addEventListener("click", () => { show(idx); restart(); });
    dotsWrap.appendChild(b);
    return b;
  });

  function show(n) {
    imgs[i].classList.remove("is-active");
    dots[i].classList.remove("is-active");
    i = (n + imgs.length) % imgs.length;
    imgs[i].classList.add("is-active");
    dots[i].classList.add("is-active");
  }
  const next = () => show(i + 1);
  const start = () => { if (!reduce) timer = setInterval(next, 3500); };
  const restart = () => { clearInterval(timer); start(); };

  // Pause while hovering / focusing the card
  const card = stack.closest(".photo-card");
  card.addEventListener("mouseenter", () => clearInterval(timer));
  card.addEventListener("mouseleave", restart);
  card.addEventListener("focusin", () => clearInterval(timer));
  card.addEventListener("focusout", restart);

  start();
}

/* ---------- Theme toggle ---------- */
function initTheme() {
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  if (saved) root.classList.toggle("dark", saved === "dark");
  else root.classList.toggle("dark", window.matchMedia("(prefers-color-scheme: dark)").matches);

  const apply = () => {
    const isDark = root.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    window.dispatchEvent(new CustomEvent("themechange")); // lets the 3D scene recolor
  };
  document.getElementById("themeToggle").addEventListener("click", () => {
    if (document.startViewTransition && !REDUCE) document.startViewTransition(apply);
    else apply();
  });
}

/* ---------- Mobile menu ---------- */
function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("mobileMenu");

  const setIcon = (name) => {
    toggle.innerHTML = `<i data-lucide="${name}"></i>`;
    if (window.lucide) lucide.createIcons();
  };

  const open = () => {
    menu.classList.remove("closing");
    menu.removeAttribute("hidden");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    setIcon("x");
  };

  const close = () => {
    if (menu.hasAttribute("hidden")) return;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    setIcon("menu");
    if (REDUCE) { menu.setAttribute("hidden", ""); return; }
    menu.classList.add("closing");
    menu.addEventListener("animationend", () => {
      menu.setAttribute("hidden", "");
      menu.classList.remove("closing");
    }, { once: true });
  };

  toggle.addEventListener("click", () => {
    if (menu.hasAttribute("hidden")) open(); else close();
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
  // Close on Escape for keyboard users.
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hasAttribute("hidden")) close();
  });
}

/* ---------- Navbar scroll state ---------- */
function initNavbarScroll() {
  const nav = document.getElementById("navbar");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- Scroll-spy active nav ---------- */
function initScrollSpy() {
  const links = [...document.querySelectorAll("#navLinks a")];
  const map = new Map();
  links.forEach((l) => {
    const id = l.getAttribute("href").slice(1);
    const sec = document.getElementById(id);
    if (sec) map.set(sec, l);
  });
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((l) => l.classList.remove("active"));
          map.get(entry.target)?.classList.add("active");
          // Let the sliding indicator glide to the newly active link.
          window.dispatchEvent(new CustomEvent("nav:active"));
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );
  map.forEach((_, sec) => io.observe(sec));
}

/* ---------- Project filtering (animated) ---------- */
function initFilters() {
  const filters = document.getElementById("projectFilters");
  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    filters.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
    btn.classList.add("is-active");
    const f = btn.dataset.filter;
    let shown = 0;

    document.querySelectorAll(".project").forEach((p) => {
      const match = f === "all" || p.dataset.cat === f;
      const hidden = p.classList.contains("is-hidden");

      if (match && hidden) {
        if (REDUCE) { p.classList.remove("is-hidden"); }
        else {
          p.classList.remove("is-hidden", "filter-out");
          p.style.animationDelay = `${shown * 45}ms`;
          p.classList.add("filter-in");
          p.addEventListener("animationend", () => {
            p.classList.remove("filter-in");
            p.style.animationDelay = "";
          }, { once: true });
        }
      } else if (!match && !hidden) {
        if (REDUCE) { p.classList.add("is-hidden"); }
        else {
          p.classList.add("filter-out");
          p.addEventListener("animationend", () => {
            p.classList.add("is-hidden");
            p.classList.remove("filter-out");
          }, { once: true });
        }
      }
      if (match) shown++;
    });
  });
}

/* ---------- Scroll reveal (staggered, REPLAYS on every enter) ---------- */
function initReveal() {
  const items = [...document.querySelectorAll("[data-reveal]")];

  // Stagger via a custom property feeding animation-delay (doesn't affect hover transitions).
  items.forEach((el) => {
    const siblings = [...el.parentElement.children].filter((c) => c.hasAttribute("data-reveal"));
    const idx = siblings.indexOf(el);
    el.style.setProperty("--rd", `${Math.min(idx, 8) * 80}ms`);
    // When the entrance animation finishes, settle into a stable state so the finished
    // animation no longer overrides the element's own hover transforms.
    el.addEventListener("animationend", () => {
      if (el.classList.contains("in-view")) {
        el.classList.add("revealed");
        el.classList.remove("in-view");
      }
    });
  });

  if (REDUCE || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("revealed"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target;
        if (entry.isIntersecting) {
          if (!el.classList.contains("revealed")) {
            el.classList.remove("in-view");
            void el.offsetWidth;            // restart the keyframe animation
            el.classList.add("in-view");
          }
        } else {
          el.classList.remove("in-view", "revealed");  // re-arm so it replays next time
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((el) => io.observe(el));
}

/* ---------- Timeline connector line — draws as you scroll ---------- */
function initTimelineLine() {
  const tl = document.getElementById("timeline");
  if (!tl) return;
  if (REDUCE) { tl.classList.add("line-in"); return; }
  let ticking = false;
  const update = () => {
    const r = tl.getBoundingClientRect();
    const fill = window.innerHeight * 0.8;            // line fills up to 80% viewport height
    const p = clamp((fill - r.top) / r.height, 0, 1);
    tl.style.setProperty("--tl-progress", p.toFixed(3));
    ticking = false;
  };
  update();
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener("resize", update, { passive: true });
}

/* ---------- Contact form validation ---------- */
function initForm() {
  const form = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");

  const setError = (name, msg) => {
    const field = form.querySelector(`[name="${name}"]`);
    const err = form.querySelector(`[data-error-for="${name}"]`);
    field.classList.toggle("invalid", !!msg);
    err.textContent = msg || "";
  };

  const validators = {
    name: (v) => (v.trim().length >= 2 ? "" : "Please enter your name."),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Enter a valid email address."),
    message: (v) => (v.trim().length >= 10 ? "" : "Message should be at least 10 characters."),
  };

  Object.keys(validators).forEach((name) => {
    const field = form.querySelector(`[name="${name}"]`);
    field.addEventListener("blur", () => setError(name, validators[name](field.value)));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    success.setAttribute("hidden", "");
    let firstInvalid = null;
    Object.keys(validators).forEach((name) => {
      const field = form.querySelector(`[name="${name}"]`);
      const msg = validators[name](field.value);
      setError(name, msg);
      if (msg) {
        // Restart the shake even if the field was already flagged.
        if (!REDUCE) { field.classList.remove("invalid"); void field.offsetWidth; field.classList.add("invalid"); }
        if (!firstInvalid) firstInvalid = field;
      }
    });
    if (firstInvalid) { firstInvalid.focus(); return; }

    const btn = document.getElementById("submitBtn");
    btn.disabled = true;
    btn.querySelector(".btn-label").textContent = "Sending...";
    setTimeout(() => {
      btn.disabled = false;
      btn.querySelector(".btn-label").textContent = "Send message";
      form.reset();
      success.removeAttribute("hidden");
    }, 900);
  });
}

/* ---------- Scroll progress bar ---------- */
function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;
  let ticking = false;
  const update = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
    ticking = false;
  };
  update();
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
}

/* ---------- Cursor spotlight (+ 3D tilt & icon parallax on project cards) ---------- */
function initSpotlight() {
  if (!FINE_POINTER) return;
  document.querySelectorAll(".project, .mini-card, .cert, .contact-item, .skill-group").forEach((card) => {
    card.classList.add("spotlight");
    const tilt = card.classList.contains("project") && !REDUCE;
    const icon = tilt ? card.querySelector(".project-thumb svg, .project-thumb i") : null;
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
      if (tilt) {
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          `translateY(-6px) perspective(900px) rotateX(${(ny * -7).toFixed(2)}deg) rotateY(${(nx * 7).toFixed(2)}deg)`;
        // Parallax the thumbnail icon for depth.
        if (icon) icon.style.transform = `translate(${(nx * 16).toFixed(1)}px, ${(ny * 16).toFixed(1)}px) scale(1.12)`;
      }
    });
    if (tilt) card.addEventListener("pointerleave", () => {
      card.style.transform = "";
      if (icon) icon.style.transform = "";
    });
  });
}

/* ---------- Floating tech badges around the photo card ---------- */
function initTechBadges() {
  const card = document.querySelector(".photo-card");
  if (!card) return;
  const badges = [
    ["tb-web", "Web"], ["tb-mobile", "Mobile"], ["tb-desktop", "Desktop"],
    ["tb-api", "API"], ["tb-database", "Database"], ["tb-uiux", "UI/UX"],
  ];
  const frag = document.createDocumentFragment();
  badges.forEach(([cls, label]) => {
    const b = document.createElement("span");
    b.className = `tech-badge ${cls}`;
    b.setAttribute("aria-hidden", "true");
    b.textContent = label;
    frag.appendChild(b);
  });
  card.appendChild(frag);
}

/* ---------- Hero motion: mouse + scroll parallax, tilt, float, reactive glow ---------- */
function initHeroMotion() {
  const hero = document.getElementById("home");
  if (!hero || REDUCE) return;
  const grid = hero.querySelector(".hero-grid-bg");
  const aurora = hero.querySelector(".hero-aurora");
  const glow = hero.querySelector(".hero-glow");
  const card = hero.querySelector(".photo-card");

  const mouseEnabled = FINE_POINTER;
  if (mouseEnabled && glow) hero.classList.add("js-motion"); // let JS drive the glow

  let scrollY = window.scrollY;
  let tmx = 0, tmy = 0, mx = 0, my = 0;   // viewport mouse (eased)
  let tcx = 0, tcy = 0, cx = 0, cy = 0;   // card-local mouse (eased)

  if (mouseEnabled) {
    window.addEventListener("pointermove", (e) => {
      tmx = e.clientX / window.innerWidth - 0.5;
      tmy = e.clientY / window.innerHeight - 0.5;
      if (card) {
        const r = card.getBoundingClientRect();
        tcx = clamp((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5);
        tcy = clamp((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5);
      }
    }, { passive: true });
    hero.addEventListener("pointerleave", () => { tmx = tmy = tcx = tcy = 0; });
  }
  window.addEventListener("scroll", () => { scrollY = window.scrollY; }, { passive: true });

  const loop = (t) => {
    mx += (tmx - mx) * 0.06; my += (tmy - my) * 0.06;
    cx += (tcx - cx) * 0.09; cy += (tcy - cy) * 0.09;

    if (scrollY < hero.offsetHeight + 300) {
      if (grid)   grid.style.transform   = `translate3d(${(mx * 16).toFixed(1)}px, ${(scrollY * 0.15 + my * 16).toFixed(1)}px, 0)`;
      if (aurora) aurora.style.transform = `translate3d(${(mx * 26).toFixed(1)}px, ${(scrollY * -0.08 + my * 22).toFixed(1)}px, 0)`;
      if (glow && mouseEnabled) {
        const breathe = (1 + Math.sin(t / 1600) * 0.08).toFixed(3);
        glow.style.transform = `translateX(-50%) translate3d(${(mx * 34).toFixed(1)}px, ${(scrollY * 0.1 + my * 28).toFixed(1)}px, 0) scale(${breathe})`;
      }
    }
    if (card) {
      const floatY = Math.sin(t / 1400) * 8;
      card.style.transform =
        `translate3d(${(cx * 16).toFixed(1)}px, ${(floatY + cy * 12).toFixed(1)}px, 0) ` +
        `rotateX(${(cy * -16).toFixed(2)}deg) rotateY(${(cx * 16).toFixed(2)}deg)`;
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ---------- Three.js ambient hero scene (desktop only, perf-gated) ---------- */
function initHero3D() {
  const hero = document.getElementById("home");
  if (!hero) return;
  // Gate: needs the library, motion allowed, a fine pointer, and a desktop-width layout.
  if (typeof THREE === "undefined" || REDUCE || !FINE_POINTER) return;
  if (window.matchMedia("(max-width: 980px)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.className = "hero-3d";
  canvas.setAttribute("aria-hidden", "true");
  hero.appendChild(canvas);
  hero.classList.add("has-3d");

  const w = () => hero.clientWidth;
  const h = () => hero.clientHeight;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, w() / h(), 0.1, 100);
  camera.position.z = 4.4;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(w(), h(), false);

  // Monochrome wireframe object that adopts the theme's foreground color.
  const readColor = () => new THREE.Color(
    (getComputedStyle(document.documentElement).getPropertyValue("--foreground").trim()) || "#ffffff"
  );
  const material = new THREE.MeshBasicMaterial({ color: readColor(), wireframe: true, transparent: true, opacity: 0.7 });
  const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 1), material);
  mesh.position.x = 0.9; // nudge right so the globe clears the hero copy
  scene.add(mesh);

  // Mouse-reactive rotation (eased).
  let tx = 0, ty = 0, cx = 0, cy = 0;
  window.addEventListener("pointermove", (e) => {
    tx = e.clientX / window.innerWidth - 0.5;
    ty = e.clientY / window.innerHeight - 0.5;
  }, { passive: true });

  // Pause the render loop when the hero is off-screen or the tab is hidden (perf).
  let onScreen = true, active = true;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => { onScreen = entries[0].isIntersecting; }, { threshold: 0 }).observe(hero);
  }
  document.addEventListener("visibilitychange", () => { active = !document.hidden; });
  window.addEventListener("themechange", () => { material.color = readColor(); });
  window.addEventListener("resize", () => {
    camera.aspect = w() / h();
    camera.updateProjectionMatrix();
    renderer.setSize(w(), h(), false);
  }, { passive: true });

  const clock = new THREE.Clock();
  const loop = () => {
    requestAnimationFrame(loop);
    if (!onScreen || !active) return;
    const t = clock.getElapsedTime();
    cx += (tx - cx) * 0.05;
    cy += (ty - cy) * 0.05;
    mesh.rotation.y = t * 0.14 + cx * 0.9;
    mesh.rotation.x = t * 0.07 + cy * 0.7;
    renderer.render(scene, camera);
  };
  requestAnimationFrame(loop);
}

/* ---------- Navbar + smooth anchor navigation (reveals replay on arrival) ---------- */
function initNavPageTransition() {
  // Navbar / mobile-menu links → pulse + smooth scroll. The section's cards re-animate
  // on their own (initReveal replays) as the section scrolls into view.
  const navTo = (hash, link) => {
    const target = document.querySelector(hash);
    if (!target) return;
    history.replaceState(null, "", hash);
    if (link && !REDUCE) {
      link.classList.add("nav-clicked");
      setTimeout(() => link.classList.remove("nav-clicked"), 450);
    }
    scrollToTarget(target);
  };

  document.querySelectorAll('#navLinks a[href^="#"], #mobileMenu a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const hash = a.getAttribute("href");
      if (!hash || hash.length < 2) return;
      e.preventDefault();
      navTo(hash, a);
    });
  });

  // Every other in-page anchor → plain smooth scroll (placeholder "#" links are no-ops).
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    if (a.closest("#navLinks") || a.closest("#mobileMenu")) return;
    a.addEventListener("click", (e) => {
      const hash = a.getAttribute("href");
      if (!hash || hash === "#") { e.preventDefault(); return; }
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      scrollToTarget(target);
      history.replaceState(null, "", hash);
    });
  });
}

/* ---------- Magnetic buttons ---------- */
function initMagnetic() {
  if (!FINE_POINTER || REDUCE) return;
  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = clamp((e.clientX - r.left - r.width / 2) * 0.3, -10, 10);
      const y = clamp((e.clientY - r.top - r.height / 2) * 0.3, -10, 10);
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}

/* ---------- Animated count-up stats ---------- */
function initCountUp() {
  const stats = document.querySelector(".hero-stats");
  if (!stats) return;
  const nums = [...stats.querySelectorAll(".stat-num")];

  const run = () => {
    nums.forEach((el) => {
      const m = el.textContent.trim().match(/^(\d+)(.*)$/);
      if (!m) return;
      const target = parseInt(m[1], 10);
      const suffix = m[2];
      if (REDUCE) { el.textContent = target + suffix; return; }
      const dur = 1200, start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
        else { el.textContent = target + suffix; el.classList.add("counted"); } // small bounce on finish
      };
      requestAnimationFrame(tick);
    });
  };

  // When at the top on load, wait for the intro curtain to open before counting.
  const trigger = () => {
    const wait = (!REDUCE && performance.now() < 1700) ? 1700 - performance.now() : 0;
    setTimeout(run, wait);
  };

  if (!("IntersectionObserver" in window)) { trigger(); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { trigger(); io.disconnect(); }
    });
  }, { threshold: 0.5 });
  io.observe(stats);
}

/* ---------- Back to top ---------- */
function initBackToTop() {
  const btn = document.createElement("button");
  btn.className = "to-top";
  btn.id = "toTop";
  btn.type = "button";
  btn.setAttribute("aria-label", "Back to top");
  btn.innerHTML = '<i data-lucide="arrow-up"></i>';
  document.body.appendChild(btn);

  btn.addEventListener("click", () => scrollToTarget(0));

  let ticking = false;
  const update = () => { btn.classList.toggle("show", window.scrollY > 600); ticking = false; };
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
}

/* ---------- Sliding nav hover indicator ---------- */
function initNavIndicator() {
  const wrap = document.getElementById("navLinks");
  if (!wrap) return;
  const ind = document.createElement("span");
  ind.className = "nav-indicator";
  wrap.appendChild(ind);

  const moveTo = (el) => {
    if (!el) { ind.style.opacity = "0"; return; }
    ind.style.opacity = "1";
    ind.style.width = `${el.offsetWidth}px`;
    ind.style.transform = `translateX(${el.offsetLeft}px)`;
  };
  const moveToActive = () => moveTo(wrap.querySelector("a.active"));

  wrap.querySelectorAll("a").forEach((a) =>
    a.addEventListener("pointerenter", () => moveTo(a))
  );
  // On leave, glide back to the active section rather than disappearing.
  wrap.addEventListener("pointerleave", moveToActive);
  // Follow scroll-spy + keep position correct on resize / font load.
  window.addEventListener("nav:active", moveToActive);
  window.addEventListener("resize", moveToActive, { passive: true });
  window.addEventListener("load", moveToActive);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveToActive);
  moveToActive();
}

/* ---------- Typewriter role ---------- */
function initTypewriter() {
  const el = document.getElementById("typewriter");
  if (!el) return;
  const roles = ["Aspiring Full-Stack Developer", "Software Developer", "Web App Developer", "Mobile App Developer", "Desktop App Developer", "BSIT Student"];
  if (REDUCE) { el.textContent = roles[0]; return; }

  let r = 0, c = 0, deleting = false;
  const tick = () => {
    const word = roles[r];
    el.textContent = word.slice(0, c);
    if (!deleting && c < word.length) { c++; setTimeout(tick, 70); }
    else if (!deleting) { deleting = true; setTimeout(tick, 1500); }       // hold full word
    else if (c > 0) { c--; setTimeout(tick, 38); }
    else { deleting = false; r = (r + 1) % roles.length; setTimeout(tick, 320); }
  };
  el.textContent = "";
  setTimeout(tick, 1500); // begin as the intro curtain opens + hero reveals
}

/* ---------- Cursor-trailing ambient glow ---------- */
function initCursorGlow() {
  const glow = document.getElementById("cursorGlow");
  if (!glow || !FINE_POINTER || REDUCE) return;
  let tx = innerWidth / 2, ty = innerHeight / 2, cx = tx, cy = ty, shown = false;

  window.addEventListener("pointermove", (e) => {
    tx = e.clientX; ty = e.clientY;
    if (!shown) { glow.classList.add("show"); shown = true; }
  });
  document.addEventListener("mouseleave", () => { glow.classList.remove("show"); shown = false; });

  const loop = () => {
    cx += (tx - cx) * 0.12;
    cy += (ty - cy) * 0.12;
    glow.style.transform = `translate(${cx - 210}px, ${cy - 210}px)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ---------- Skills marquee (seamless loop) ---------- */
function initMarquee() {
  const wrap = document.getElementById("skillsMarquee");
  if (!wrap) return;
  const items = SKILL_GROUPS.flatMap((g) => g.items);
  const html = items
    .map((s) => `<span class="marquee-item">${skillMedia(s)}${s.name}</span><span class="marquee-dot"></span>`)
    .join("");
  wrap.innerHTML = `<div class="marquee-track">${html}${html}</div>`; // 2 copies → -50% loops seamlessly
}

/* ---------- Intro: terminal boot sequence ---------- */
function initIntro() {
  const intro = document.getElementById("intro");
  if (!intro) return;
  if (REDUCE) { intro.remove(); return; }

  const body = intro.querySelector("#termBody");
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let skipped = false;

  const line = (html = "", cls = "") => {
    const el = document.createElement("div");
    el.className = "term-line" + (cls ? " " + cls : "");
    el.innerHTML = html;
    body.appendChild(el);
    return el;
  };

  // Type text into a node one character at a time (instant once skipped).
  async function type(el, text, speed) {
    for (let i = 0; i < text.length && !skipped; i++) {
      el.textContent += text[i];
      await sleep(speed);
    }
    if (skipped) el.textContent = text;
  }

  async function run() {
    // Typed command with a live caret.
    const cmd = line('<span class="term-prompt">$</span> ');
    const typed = document.createElement("span");
    const caret = document.createElement("span");
    caret.className = "term-caret";
    cmd.append(typed, caret);
    await type(typed, "npm run portfolio", 36);
    caret.remove();
    await sleep(skipped ? 0 : 220);

    line("&nbsp;");
    line('<span class="term-dim">&gt; cyrel.dev@2026 dev</span>');
    line('<span class="term-muted">&gt; building modules…</span>');
    await sleep(skipped ? 0 : 260);

    // Modules report in one by one.
    const mods = [["theme", "42ms"], ["projects", "88ms"], ["experience", "31ms"], ["skills", "57ms"]];
    for (const [name, time] of mods) {
      line('<span class="term-ok">✓</span> ' + name + '<span class="term-dim">  ·  ' + time + '</span>');
      await sleep(skipped ? 0 : 135);
    }
    await sleep(skipped ? 0 : 120);

    // Progress bar + live percentage.
    line("&nbsp;");
    const prog = line('<span class="term-bar-track"><span class="term-bar-fill"></span></span><span class="term-muted term-pct">0%</span>');
    const fill = prog.querySelector(".term-bar-fill");
    const pct = prog.querySelector(".term-pct");
    await sleep(40);
    fill.classList.add("is-full");
    const dur = 800, t0 = performance.now();
    await new Promise((res) => {
      const tick = (now) => {
        const p = skipped ? 1 : Math.min(1, (now - t0) / dur);
        pct.textContent = Math.round(p * 100) + "%";
        if (p < 1) requestAnimationFrame(tick); else res();
      };
      requestAnimationFrame(tick);
    });
    await sleep(skipped ? 0 : 160);

    line("&nbsp;");
    line('<span class="term-muted">ready in 2.41s</span>  <span class="term-dim">➜</span>  <span class="term-accent">http://cyrel.dev</span>');
    line('<span class="term-prompt">$</span> <span class="term-muted">launch</span><span class="term-caret"></span>');
  }

  // The curtain runs on a baked CSS delay; JS types within that window and
  // removes the node once the curtain has finished opening (safety net otherwise).
  const done = () => { if (intro.isConnected) intro.remove(); };
  intro.addEventListener("animationend", (e) => { if (e.animationName === "introBottom") done(); });
  setTimeout(done, 5200);

  // Let visitors skip the boot with a click/tap or any key.
  const skip = () => {
    if (skipped) return;
    skipped = true;
    document.documentElement.classList.add("intro-skip");
    intro.style.transition = "opacity 0.3s var(--ease)";
    intro.style.opacity = "0";
    setTimeout(done, 320);
  };
  intro.addEventListener("click", skip);
  window.addEventListener("keydown", skip, { once: true });

  run();
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  initTheme();
  initSmoothScroll();
  renderSkills();
  renderProjects();
  renderTimeline();
  renderCerts();
  initMobileMenu();
  initNavbarScroll();
  initScrollSpy();
  initFilters();
  initForm();
  initReveal();
  initTimelineLine();
  initPhotoCarousel();

  // Interactive enhancements
  initScrollProgress();
  initSpotlight();
  initTechBadges();
  initHeroMotion();
  initHero3D();
  initMagnetic();
  initCountUp();
  initBackToTop();
  initNavIndicator();
  initNavPageTransition();
  initTypewriter();
  initCursorGlow();
  initMarquee();
  initIntro();

  injectBrandIcons();
  if (window.lucide) lucide.createIcons();
});
