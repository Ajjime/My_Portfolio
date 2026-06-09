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
function scrollToTarget(target, { offset = 0, immediate = false } = {}) {
  if (target === 0) {
    if (lenis) lenis.scrollTo(0, { offset: 0, duration: immediate ? 0 : 1, immediate });
    else window.scrollTo({ top: 0, behavior: immediate || REDUCE ? "auto" : "smooth" });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset, duration: immediate ? 0 : 1.1, immediate });
  else el.scrollIntoView({ behavior: immediate || REDUCE ? "auto" : "smooth", block: "start" });
}

/* ---------- Brand icons (Lucide removed github/linkedin) ---------- */
const BRAND_SVG = {
  github:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg>',
  facebook:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>',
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
      { name: "TypeScript",   logo: DI + "typescript/typescript-original.svg" },
      { name: "JavaScript",   logo: DI + "javascript/javascript-original.svg" },
      { name: "Tailwind CSS", logo: DI + "tailwindcss/tailwindcss-original.svg" },
      { name: "HTML & CSS",   logo: DI + "html5/html5-original.svg" },
      { name: "Flutter",      logo: DI + "flutter/flutter-original.svg" },
      { name: "Dart",         logo: DI + "dart/dart-original.svg" },
    ],
  },
  {
    label: "Backend",
    icon: "server",
    items: [
      { name: "Node.js",  logo: DI + "nodejs/nodejs-original.svg" },
      { name: "Python",   logo: DI + "python/python-original.svg" },
      { name: "PHP",      logo: DI + "php/php-original.svg" },
      { name: "Laravel",  logo: DI + "laravel/laravel-original.svg" },
      { name: "Java",     logo: DI + "java/java-original.svg" },
    ],
  },
  {
    label: "Database",
    icon: "database",
    items: [
      { name: "PostgreSQL", logo: DI + "postgresql/postgresql-original.svg" },
      { name: "MySQL",      logo: DI + "mysql/mysql-original.svg" },
      { name: "Firebase",   logo: DI + "firebase/firebase-plain.svg" },
    ],
  },
  {
    label: "Tools & Design",
    icon: "wrench",
    items: [
      { name: "Git",          logo: DI + "git/git-original.svg" },
      { name: "GitHub",       logo: DI + "github/github-original.svg",  dark: true },
      { name: "Figma",        logo: DI + "figma/figma-original.svg" },
      { name: "VS Code",      logo: DI + "vscode/vscode-original.svg" },
      { name: "XAMPP",        logo: SI  + "xampp" },
      { name: "Google Colab", logo: SI  + "googlecolab" },
      { name: "Canva",        logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='22' fill='%2300C4CC'/%3E%3Ctext x='50' y='70' font-family='Arial Black,Arial' font-size='64' font-weight='900' text-anchor='middle' fill='white'%3EC%3C/text%3E%3C/svg%3E" },
    ],
  },
];

/* PROJECTS — placeholder data for the 3D coverflow carousel.
   Per project you can set:
     image : path to a screenshot, e.g. "assets/projects/devboard.webp".
             If the file is missing it gracefully falls back to the `icon`.
     live  : URL to a live demo, or null to hide the "Live" link.
     code  : URL to the GitHub repo, or null. When null (no public source),
             the card shows a "Screenshots only" badge instead. */
const PROJECTS = [
  { title: "EnerSight",       desc: "Capstone project — a full-stack energy monitoring dashboard with GIS building mapping, OCR meter readings, analytics, and role-based access for admins and staff.", stack: ["React", "Vite", "FastAPI", "Tailwind"], cat: "web", icon: "zap",          image: "assets/projects/enersight.webp",   live: null, code: "#" },
  { title: "PrintFlow",       desc: "A smart campus printing app where students upload documents, pay via GCash QR, and track their print order in real time. Built for DNSC students.",                stack: ["Flutter", "Firebase"],                 cat: "app", icon: "printer",      image: "assets/projects/printflow.webp",   live: null, code: "#" },
  { title: "Taskenture",      desc: "A gamified task manager where completing tasks earns you badges and achievements. Built to make productivity feel more rewarding.",                                 stack: ["Laravel", "MySQL"],                    cat: "web", icon: "trophy",       image: "assets/projects/taskenture.webp",  live: null, code: "#" },
  { title: "DNSC Merch Store",desc: "A web merch store for DNSC where students can browse and buy org shirts, esports jerseys, and uniforms sorted by institute.",                                  stack: ["Java"],                                cat: "web", icon: "shopping-bag", image: "assets/projects/dnsc-merch.webp",  live: null, code: null },
  { title: "Gunshop System",  desc: "A Java desktop app for managing a gun shop — browse inventory, select items from a dropdown, and process purchases. Themed after Valorant weapons.",               stack: ["Java", "JFrame"],                      cat: "app", icon: "package",      image: "assets/projects/gunshop.webp",     live: null, code: null },
  { title: "MediTrack",       desc: "A Flutter mobile app for tracking medication schedules — countdown timer for next dose, streak tracking, taken/missed logs, and analytics.",                    stack: ["Flutter", "Dart", "Firebase"],          cat: "app", icon: "pill",         image: "assets/projects/meditrack.webp",  live: null, code: null },
];

const TIMELINE = [
  { date: "2024 — Present", badge: "Work", title: "Freelance Web Developer", org: "Self-employed · Davao del Norte", text: "Taking on web development projects for small local businesses and fellow students. Mostly word-of-mouth clients needing simple websites, basic systems, and landing pages." },
  { date: "2024", badge: "Achievement", title: "Venture Pitching Participant", org: "Davao del Norte State College", text: "Presented a tech-based business concept in a school venture pitching event, combining software development skills with entrepreneurial thinking." },
  { date: "2022 — Present", badge: "Education", title: "BS Information Technology", org: "Davao del Norte State College · 3rd Year", text: "Studying software development, databases, networking, and systems analysis. Dean's Lister — consistently making it to the list since first year." },
];

const CERTS = [
  { title: "CCNA: Switching, Routing & Wireless Essentials", org: "Cisco Networking Academy · DNSC", year: "2025", icon: "network" },
  { title: "CCNA: Introduction to Networks", org: "Cisco Networking Academy · DNSC", year: "2025", icon: "route" },
  { title: "Getting Started with Cisco Packet Tracer", org: "Cisco Networking Academy · DNSC", year: "2025", icon: "cable" },
  { title: "Data Analytics Essentials", org: "DICT–ITU DTC Initiative", year: "2026", icon: "bar-chart-3" },
  { title: "Top 16 Finalist — PrintFlow", org: "Level App 3.0 · DNSC", year: "2026", icon: "trophy" },
  { title: "Pitching Competition Participant", org: "Level App 3.0 · DNSC", year: "2026", icon: "medal" },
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
  const slides = PROJECTS.map((p, i) => {
    // Live + source links are conditional: some projects are private (screenshots only).
    const live = p.live
      ? `<a class="cf-link" href="${p.live}" target="_blank" rel="noopener" aria-label="${p.title} live demo"><i data-lucide="external-link"></i> Live Demo</a>`
      : "";
    const code = p.code
      ? `<a class="cf-link" href="${p.code}" target="_blank" rel="noopener" aria-label="${p.title} source code"><span class="brand-ico" data-brand="github"></span> GitHub</a>`
      : `<span class="cf-link cf-private"><i data-lucide="image"></i> Screenshots only</span>`;
    // Screenshot sits on top of the icon fallback; on a 404 it removes itself, revealing the icon.
    const shot = p.image
      ? `<img class="cf-shot" src="${p.image}" alt="${p.title} screenshot" loading="lazy" onerror="this.remove()">`
      : "";
    return `
    <article class="cf-slide" data-cat="${p.cat}" data-index="${i}" aria-roledescription="slide" aria-label="${p.title}">
      <div class="cf-card">
        <div class="cf-media">
          <div class="ptn"></div>
          <span class="cf-ico"><i data-lucide="${p.icon}"></i></span>
          ${shot}
          <span class="cf-cat">${p.cat}</span>
        </div>
        <div class="cf-info">
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <div class="project-stack">${p.stack.map((t) => `<span>${t}</span>`).join("")}</div>
          <div class="cf-links">${live}${code}</div>
        </div>
      </div>
    </article>`;
  }).join("");

  document.getElementById("projectsGrid").innerHTML = `
    <div class="coverflow" id="coverflow" data-reveal tabindex="0" role="region" aria-roledescription="carousel" aria-label="Projects carousel">
      <button class="cf-arrow cf-prev" id="cfPrev" type="button" aria-label="Previous project"><i data-lucide="chevron-left"></i></button>
      <div class="cf-stage" id="cfStage">${slides}</div>
      <button class="cf-arrow cf-next" id="cfNext" type="button" aria-label="Next project"><i data-lucide="chevron-right"></i></button>
    </div>
    <div class="cf-dots" id="cfDots" role="tablist" aria-label="Select project"></div>`;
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

/* ---------- Projects: 3D coverflow carousel (filter-aware) ---------- */
function initProjectCarousel() {
  const stage = document.getElementById("cfStage");
  const dotsWrap = document.getElementById("cfDots");
  const filters = document.getElementById("projectFilters");
  if (!stage) return;

  const allSlides = [...stage.querySelectorAll(".cf-slide")];
  let visible = allSlides.slice();   // slides matching the active filter
  let index = 0;                     // active position within `visible`
  let timer = null;

  // Lay every slide out in 3D relative to the centered (active) one.
  function layout() {
    // Hide filtered-out slides entirely; show + position the rest.
    allSlides.forEach((s) => { if (!visible.includes(s)) s.classList.add("cf-gone"); });

    visible.forEach((slide, vi) => {
      slide.classList.remove("cf-gone");
      const pos = vi - index;             // signed distance from center
      const abs = Math.abs(pos);
      const sign = Math.sign(pos);
      const onStage = abs <= 2;           // only the nearest 2 each side are visible

      const gap = Math.min(stage.clientWidth * 0.34, 240);
      const x = sign * (gap * Math.min(abs, 1) + Math.max(abs - 1, 0) * 40);
      const z = -abs * 180;
      const rotY = REDUCE ? 0 : (pos === 0 ? 0 : -sign * 34);
      const scale = abs === 0 ? 1 : Math.max(0.62, 0.82 - (abs - 1) * 0.08);

      slide.style.transform =
        `translateX(${x.toFixed(1)}px) translateY(-50%) translateZ(${z}px) rotateY(${rotY}deg) scale(${scale})`;
      slide.style.opacity = onStage ? (pos === 0 ? "1" : "0.5") : "0";
      slide.style.zIndex = String(50 - abs);
      slide.style.pointerEvents = onStage ? "auto" : "none";
      slide.classList.toggle("cf-active", pos === 0);
      slide.setAttribute("aria-hidden", pos === 0 ? "false" : "true");
      slide.tabIndex = pos === 0 ? 0 : -1;
    });

    // Sync dots.
    [...dotsWrap.children].forEach((d, i) => {
      const on = i === index;
      d.classList.toggle("is-active", on);
      d.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  function go(n) {
    index = (n + visible.length) % visible.length;
    layout();
  }
  const next = () => go(index + 1);
  const prev = () => go(index - 1);

  // Dots reflect the current (filtered) set.
  function buildDots() {
    dotsWrap.innerHTML = visible.map((_, i) =>
      `<button class="cf-dot" type="button" role="tab" aria-label="Project ${i + 1}"></button>`
    ).join("");
    [...dotsWrap.children].forEach((d, i) =>
      d.addEventListener("click", () => { go(i); restart(); })
    );
  }

  function setFilter(f) {
    visible = f === "all" ? allSlides.slice() : allSlides.filter((s) => s.dataset.cat === f);
    if (!visible.length) visible = allSlides.slice();
    index = 0;
    buildDots();
    layout();
    restart();
  }

  const start = () => {};
  const stop = () => {};
  const restart = () => {};

  // Arrows.
  document.getElementById("cfPrev").addEventListener("click", () => { prev(); restart(); });
  document.getElementById("cfNext").addEventListener("click", () => { next(); restart(); });

  // Click a side card to bring it to the center.
  visible.length && stage.addEventListener("click", (e) => {
    const slide = e.target.closest(".cf-slide");
    if (!slide || slide.classList.contains("cf-active")) return;
    const vi = visible.indexOf(slide);
    if (vi > -1) { go(vi); restart(); }
  });

  // Keyboard nav when the carousel has focus.
  document.getElementById("coverflow").addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { prev(); restart(); }
    else if (e.key === "ArrowRight") { next(); restart(); }
  });

  // Pause on hover / focus.
  const cf = document.getElementById("coverflow");
  cf.addEventListener("mouseenter", stop);
  cf.addEventListener("mouseleave", start);
  cf.addEventListener("focusin", stop);
  cf.addEventListener("focusout", start);

  // Drag / swipe with a little live follow for feedback.
  let down = false, sx = 0, moved = 0;
  cf.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".cf-arrow")) return;
    down = true; sx = e.clientX; moved = 0; stop();
    cf.setPointerCapture?.(e.pointerId);
  });
  cf.addEventListener("pointermove", (e) => {
    if (!down) return;
    moved = e.clientX - sx;
    stage.style.transform = `translateX(${(moved * 0.25).toFixed(1)}px)`;
  });
  const release = () => {
    if (!down) return;
    down = false;
    stage.style.transform = "";
    if (Math.abs(moved) > 60) { moved < 0 ? next() : prev(); }
    restart();
  };
  cf.addEventListener("pointerup", release);
  cf.addEventListener("pointercancel", release);

  // Filter chips drive which slides are in play.
  if (filters) {
    filters.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      filters.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
      btn.classList.add("is-active");
      setFilter(btn.dataset.filter);
    });
  }

  window.addEventListener("resize", layout, { passive: true });

  buildDots();
  layout();
  start();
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

/* ---------- Contact form (validation + Formspree) ----------
   Real submissions go to Formspree. To receive messages in your email:
     1) Create a free form at https://formspree.io and copy its endpoint.
     2) Paste it into FORMSPREE_ENDPOINT below (e.g. "https://formspree.io/f/abcdwxyz").
   Until that's set, the form still validates + confirms, but does NOT send. */
const FORMSPREE_ENDPOINT = "https://formspree.io/f/REPLACE_WITH_YOUR_ID";

function initForm() {
  const form = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");
  const errorBox = document.getElementById("formError");
  const configured = FORMSPREE_ENDPOINT && !FORMSPREE_ENDPOINT.includes("REPLACE_WITH_YOUR_ID");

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

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    success.setAttribute("hidden", "");
    if (errorBox) errorBox.setAttribute("hidden", "");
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
    const label = btn.querySelector(".btn-label");
    btn.disabled = true;
    label.textContent = "Sending...";

    const finish = (ok) => {
      btn.disabled = false;
      label.textContent = "Send message";
      if (ok) { form.reset(); success.removeAttribute("hidden"); }
      else if (errorBox) errorBox.removeAttribute("hidden");
    };

    // No endpoint configured yet → confirm locally so the page never looks broken.
    if (!configured) {
      console.warn("[contact] Set FORMSPREE_ENDPOINT in script.js to actually receive messages.");
      setTimeout(() => finish(true), 700);
      return;
    }

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      finish(res.ok);
    } catch {
      finish(false);
    }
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
  document.querySelectorAll(".cf-card, .mini-card, .cert, .contact-item, .skill-group").forEach((card) => {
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

/* ---------- Cinematic slide transitions between sections ---------- */
/* Each section has its OWN signature transition (PowerPoint-morph feel): clicking a
   nav link / in-page anchor covers the screen with a per-section animation, jumps to
   the target while hidden (showing the slide title), then reveals it. */
const SECTION_SLIDES = {
  home:           { num: "00", title: "Home",         variant: "iris" },
  about:          { num: "01", title: "About",        variant: "panels" },
  skills:         { num: "02", title: "Skills",       variant: "tiles" },
  projects:       { num: "03", title: "Projects",     variant: "flip" },
  experience:     { num: "04", title: "Experience",   variant: "blinds" },
  certifications: { num: "05", title: "Achievements", variant: "zoom" },
  contact:        { num: "06", title: "Contact",      variant: "diagonal" },
};
const SLIDE_COVER_MS = 900;   // time for the cover animation to fully hide the page
const SLIDE_REVEAL_MS = 880;  // time for the reveal animation to clear the page

function initSlideTransitions() {
  // One reusable overlay, rebuilt per transition for the active variant.
  const pt = document.createElement("div");
  pt.className = "pt";
  pt.id = "pageTransition";
  pt.setAttribute("aria-hidden", "true");
  document.body.appendChild(pt);

  let transitioning = false;

  // Generate the layers each variant needs (tiles/blinds get staggered children).
  const buildOverlay = (meta) => {
    const v = meta.variant;
    let inner = "";
    if (v === "iris") {
      inner = `<div class="pt-iris"></div>`;
    } else if (v === "panels") {
      inner = `<div class="pt-panel pt-panel-a"></div><div class="pt-panel pt-panel-b"></div>`;
    } else if (v === "tiles") {
      const cols = 6, rows = 4;
      let t = "";
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) t += `<span class="pt-tile" style="--i:${r + c}"></span>`;
      inner = `<div class="pt-tiles" style="--cols:${cols};--rows:${rows}">${t}</div>`;
    } else if (v === "flip") {
      inner = `<div class="pt-flip-wrap"><div class="pt-card3d"></div></div>`;
    } else if (v === "blinds") {
      const n = 8;
      let b = "";
      for (let i = 0; i < n; i++) b += `<span class="pt-blind" style="--i:${i}"></span>`;
      inner = `<div class="pt-blinds" style="--n:${n}">${b}</div>`;
    } else if (v === "diagonal") {
      inner = `<div class="pt-diagonal"></div>`;
    } else {
      inner = `<div class="pt-zoom"></div>`;
    }
    inner += `<div class="pt-label"><span class="pt-num">${meta.num}</span><span class="pt-title">${meta.title}</span></div>`;
    pt.innerHTML = inner;
  };

  // Re-arm a section's scroll-reveal items so they animate in as the cover lifts.
  const replayReveals = (section) => {
    const items = section.querySelectorAll("[data-reveal]");
    items.forEach((el) => el.classList.remove("revealed", "in-view"));
    void section.offsetWidth; // force reflow → restart the keyframes
    items.forEach((el) => el.classList.add("in-view"));
  };

  const setActiveLink = (id) => {
    document.querySelectorAll("#navLinks a").forEach((l) =>
      l.classList.toggle("active", l.getAttribute("href") === "#" + id)
    );
    window.dispatchEvent(new CustomEvent("nav:active")); // glide the nav indicator
  };

  const play = (id, link) => {
    const target = document.getElementById(id);
    if (!target || transitioning) return;
    const meta = SECTION_SLIDES[id];
    // Unknown target (e.g. skip-link #main) → plain scroll, no overlay.
    if (!meta) { scrollToTarget(target); history.replaceState(null, "", "#" + id); return; }

    transitioning = true;
    if (link) { link.classList.add("nav-clicked"); setTimeout(() => link.classList.remove("nav-clicked"), 450); }

    buildOverlay(meta);
    pt.dataset.variant = meta.variant;
    pt.setAttribute("aria-hidden", "false");
    pt.classList.remove("pt-reveal");
    void pt.offsetWidth;
    pt.classList.add("pt-active", "pt-cover");

    // At full cover: jump to the section while hidden, then start the reveal.
    setTimeout(() => {
      scrollToTarget(target, { immediate: true });
      setActiveLink(id);
      replayReveals(target);
      history.replaceState(null, "", "#" + id);
      pt.classList.remove("pt-cover");
      pt.classList.add("pt-reveal");
    }, SLIDE_COVER_MS);

    // Tear the overlay down once the reveal has cleared.
    setTimeout(() => {
      pt.classList.remove("pt-active", "pt-reveal");
      pt.setAttribute("aria-hidden", "true");
      pt.removeAttribute("data-variant");
      pt.innerHTML = "";
      transitioning = false;
    }, SLIDE_COVER_MS + SLIDE_REVEAL_MS);
  };

  // Intercept every in-page anchor. Nav / mobile links also get the click pulse.
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const hash = a.getAttribute("href");
      if (!hash || hash.length < 2) { if (hash === "#") e.preventDefault(); return; }
      const id = hash.slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      if (REDUCE) { scrollToTarget(target); history.replaceState(null, "", hash); return; }
      const isNav = a.closest("#navLinks") || a.closest("#mobileMenu");
      play(id, isNav ? a : null);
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

/* ---------- Intro: AJJI signature reveal ---------- */
function initIntro() {
  const intro = document.getElementById("intro");
  if (!intro) return;
  if (REDUCE) { intro.remove(); return; }

  const pct = intro.querySelector("#introPct");
  const fill = intro.querySelector(".intro-line-fill");
  let skipped = false;

  // Count 0 → 100 and fill the hairline in sync, inside the curtain's pre-roll.
  // Letters rise first (CSS), so the count holds at 0 briefly before climbing.
  const startMs = 600, durMs = 1700;
  const t0 = performance.now();
  const tick = (now) => {
    if (skipped) return;
    const p = Math.min(1, Math.max(0, (now - t0 - startMs) / durMs));
    if (pct) pct.textContent = Math.round(p * 100);
    if (fill) fill.style.transform = "scaleX(" + p + ")";
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  // The curtain runs on a baked CSS delay; remove the node once it finishes
  // opening (with a safety-net timeout otherwise).
  const done = () => { if (intro.isConnected) intro.remove(); };
  intro.addEventListener("animationend", (e) => { if (e.animationName === "introBottom") done(); });
  setTimeout(done, 5200);

  // Let visitors skip the intro with a click/tap or any key.
  const skip = () => {
    if (skipped) return;
    skipped = true;
    if (pct) pct.textContent = 100;
    if (fill) fill.style.transform = "scaleX(1)";
    document.documentElement.classList.add("intro-skip");
    intro.style.transition = "opacity 0.3s var(--ease)";
    intro.style.opacity = "0";
    setTimeout(done, 320);
  };
  intro.addEventListener("click", skip);
  window.addEventListener("keydown", skip, { once: true });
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
  initProjectCarousel();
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
  initSlideTransitions();
  initTypewriter();
  initCursorGlow();
  initMarquee();
  initIntro();

  injectBrandIcons();
  if (window.lucide) lucide.createIcons();
});
