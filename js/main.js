/**
 * MAIN SCRIPT
 * ------------------------------------------------------------
 * 1. Render content from SITE (data.js) into the page
 * 2. Wire up small, independent interactions
 * Each feature is a single function so it's easy to find, change or remove.
 */

const $ = (selector) => document.querySelector(selector);
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Inline SVG icons used by the service cards */
const ICONS = {
  camera:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/></svg>',
  film:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4M3 12h4M3 16h4M17 8h4M17 12h4M17 16h4"/></svg>',
  megaphone:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 10v4a1 1 0 001 1h3l6 4V5L7 9H4a1 1 0 00-1 1z"/><path d="M17 8a5 5 0 010 8M20 5a9 9 0 010 14"/></svg>',
  play:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
};

/* ================= RENDERING ================= */

function renderAbout() {
  $("#aboutText").innerHTML = SITE.about.map((p) => `<p>${p}</p>`).join("");

  $("#process").innerHTML = SITE.process
    .map(
      (step, i) => `
      <li class="process__step reveal" style="--delay:${i * 100}ms">
        <span class="process__num">${String(i + 1).padStart(2, "0")}</span>
        <h3>${step.title}</h3>
        <p>${step.text}</p>
      </li>`
    )
    .join("");
}

function renderServices() {
  $("#servicesGrid").innerHTML = SITE.services
    .map(
      (service, i) => `
      <article class="card reveal" style="--delay:${i * 120}ms">
        <div class="card__icon">${ICONS[service.icon]}</div>
        <h3 class="card__title">${service.title}</h3>
        <ul class="card__list">
          ${service.items.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </article>`
    )
    .join("");
}

function renderWork() {
  $("#workGrid").innerHTML = SITE.work
    .map((project, i) => {
      const thumb = project.thumbnail
        ? `<img src="${project.thumbnail}" alt="${project.title}" loading="lazy" />`
        : `<div class="work__placeholder"><span>${project.category}</span></div>`;
      const playable = Boolean(project.video);

      return `
      <article class="work__item reveal" data-category="${project.category}" style="--delay:${(i % 3) * 100}ms">
        <button class="work__media" ${playable ? `data-video="${project.video}"` : "disabled"}
                aria-label="${playable ? `Play ${project.title}` : project.title}">
          ${thumb}
          ${playable ? `<span class="work__play">${ICONS.play}</span>` : ""}
        </button>
        <div class="work__info">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
        </div>
      </article>`;
    })
    .join("");

  const categories = ["All", ...SITE.services.map((s) => s.title)];
  $("#workFilters").innerHTML = categories
    .map(
      (cat, i) =>
        `<button class="filter ${i === 0 ? "is-active" : ""}" role="tab" aria-selected="${i === 0}" data-filter="${cat}">${cat}</button>`
    )
    .join("");
}

function renderSkills() {
  $("#skillsGrid").innerHTML = SITE.skills
    .map(
      (group, i) => `
      <div class="skill reveal" style="--delay:${i * 120}ms">
        <h3 class="skill__area">${group.area}</h3>
        <ul class="chips">${group.items.map((s) => `<li class="chip">${s}</li>`).join("")}</ul>
      </div>`
    )
    .join("");

  // Duplicate the list once so the marquee can loop seamlessly
  const tools = SITE.tools.map((t) => `<span class="marquee__item">${t}</span>`).join("");
  $("#toolsTrack").innerHTML = tools + tools;
}

function renderContact() {
  const email = $("#contactEmail");
  email.textContent = SITE.email;
  email.href = `mailto:${SITE.email}`;

  $("#socials").innerHTML = SITE.socials
    .map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.label}</a></li>`)
    .join("");

  $("#service").innerHTML = ["General enquiry", ...SITE.services.map((s) => s.title)]
    .map((opt) => `<option>${opt}</option>`)
    .join("");

  $("#year").textContent = new Date().getFullYear();
}

/* ================= INTERACTIONS ================= */

/** Mobile menu toggle + solid background once the page scrolls */
function initNav() {
  const nav = $("#nav");
  const toggle = $("#navToggle");
  const links = $("#navLinks");

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
  };

  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
  links.addEventListener("click", (e) => e.target.matches("a") && setOpen(false));

  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/** Highlight the nav link for the section currently in view */
function initActiveLink() {
  const links = document.querySelectorAll(".nav__links a");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) =>
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`)
        );
      });
    },
    { rootMargin: "-50% 0px -50% 0px" }
  );
  document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
}

/** Fade elements in as they scroll into view */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (prefersReducedMotion) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((el) => observer.observe(el));
}

/** Typewriter effect cycling through SITE.roles */
function initRoleRotator() {
  const el = $("#roleText");
  if (prefersReducedMotion) {
    el.textContent = SITE.roles.join(" · ");
    return;
  }

  let roleIndex = 0;
  let charIndex = SITE.roles[0].length;
  let deleting = true;

  const tick = () => {
    const word = SITE.roles[roleIndex];
    charIndex += deleting ? -1 : 1;
    el.textContent = word.slice(0, charIndex);

    let delay = deleting ? 50 : 100;
    if (!deleting && charIndex === word.length) {
      deleting = true;
      delay = 1800; // pause on the full word
    } else if (deleting && charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % SITE.roles.length;
      charIndex = 0;
      delay = 300;
    }
    setTimeout(tick, delay);
  };
  setTimeout(tick, 2000);
}

/** Camera-style running timecode in the hero (HH:MM:SS:FF at 24fps) */
function initTimecode() {
  const el = $("#timecode");
  const start = performance.now();
  const pad = (n) => String(n).padStart(2, "0");

  const update = () => {
    const totalFrames = Math.floor(((performance.now() - start) / 1000) * 24);
    const frames = totalFrames % 24;
    const secs = Math.floor(totalFrames / 24);
    el.textContent = `${pad(Math.floor(secs / 3600))}:${pad(Math.floor(secs / 60) % 60)}:${pad(secs % 60)}:${pad(frames)}`;
    requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

/** Filter portfolio items by category */
function initWorkFilter() {
  const filters = $("#workFilters");
  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;

    filters.querySelectorAll(".filter").forEach((f) => {
      f.classList.toggle("is-active", f === btn);
      f.setAttribute("aria-selected", f === btn);
    });

    const selected = btn.dataset.filter;
    document.querySelectorAll(".work__item").forEach((item) => {
      const show = selected === "All" || item.dataset.category === selected;
      item.classList.toggle("is-hidden", !show);
    });
  });
}

/** Open project videos in a modal */
function initVideoModal() {
  const modal = $("#videoModal");
  const frame = $("#modalFrame");

  const open = (url) => {
    frame.innerHTML = `<iframe src="${url}" title="Project video" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#modalClose").focus();
  };
  const close = () => {
    modal.hidden = true;
    frame.innerHTML = ""; // stops playback
    document.body.style.overflow = "";
  };

  $("#workGrid").addEventListener("click", (e) => {
    const media = e.target.closest("[data-video]");
    if (media) open(media.dataset.video);
  });
  $("#modalClose").addEventListener("click", close);
  modal.addEventListener("click", (e) => e.target === modal && close());
  document.addEventListener("keydown", (e) => e.key === "Escape" && !modal.hidden && close());
}

/** Validate the form, then open the visitor's email app with the message filled in */
function initContactForm() {
  const form = $("#contactForm");
  const status = $("#formStatus");
  const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const { name, email, service, message } = form.elements;

    if (!name.value.trim() || !isEmail(email.value) || !message.value.trim()) {
      status.textContent = "Please fill in your name, a valid email and a message.";
      status.className = "form__status is-error";
      return;
    }

    const subject = encodeURIComponent(`${service.value} — ${name.value.trim()}`);
    const body = encodeURIComponent(`${message.value.trim()}\n\nFrom: ${name.value.trim()} (${email.value})`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;

    status.textContent = "Opening your email app… thank you for reaching out!";
    status.className = "form__status is-success";
    form.reset();
  });
}

/* ================= START ================= */
document.addEventListener("DOMContentLoaded", () => {
  renderAbout();
  renderServices();
  renderWork();
  renderSkills();
  renderContact();

  initNav();
  initActiveLink();
  initReveal();
  initRoleRotator();
  initTimecode();
  initWorkFilter();
  initVideoModal();
  initContactForm();
});
