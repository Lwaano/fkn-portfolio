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
      const preview = project.preview
        ? `<video class="work__preview" src="${project.preview}" muted loop playsinline preload="none"></video>`
        : "";

      // A card either plays a video, links somewhere (e.g. the gallery), or just shows an image
      const media = project.link
        ? `<a class="work__media" href="${project.link}" aria-label="View ${project.title}">
             ${thumb}<span class="work__badge">View gallery</span>
           </a>`
        : `<button class="work__media" ${playable ? `data-video="${project.video}"` : "disabled"}
                   aria-label="${playable ? `Play ${project.title}` : project.title}">
             ${thumb}${preview}
             ${playable ? `<span class="work__play">${ICONS.play}</span>` : ""}
           </button>`;

      return `
      <article class="work__item reveal" data-category="${project.category}" style="--delay:${(i % 3) * 100}ms">
        ${media}
        <div class="work__info">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
        </div>
      </article>`;
    })
    .join("");

  const categories = ["All", ...new Set(SITE.work.map((w) => w.category))];
  $("#workFilters").innerHTML = categories
    .map(
      (cat, i) =>
        `<button class="filter ${i === 0 ? "is-active" : ""}" role="tab" aria-selected="${i === 0}" data-filter="${cat}">${cat}</button>`
    )
    .join("");
}

const photoPath = (size, num) => `assets/photos/${size}/photo-${String(num).padStart(2, "0")}.jpg`;

function renderGallery() {
  const { title, subtitle, photos, initialCount } = SITE.gallery;
  $("#galleryTitle").innerHTML = `<span class="silver">${title}</span>`;
  $("#gallerySubtitle").textContent = subtitle;

  $("#galleryGrid").innerHTML = photos
    .map(
      ([num, caption], i) => `
      <button class="gallery__item reveal ${i >= initialCount ? "is-hidden" : ""}" data-index="${i}"
              style="--delay:${(i % 4) * 80}ms" aria-label="Open photo: ${caption}">
        <img src="${photoPath("thumb", num)}" alt="${caption}" loading="lazy" />
      </button>`
    )
    .join("");

  const more = $("#galleryMore");
  more.textContent = `View all ${photos.length} photos`;
  more.hidden = photos.length <= initialCount;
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

/** WhatsApp chat link for the number marked whatsapp: true, optionally with a pre-written message */
function whatsappLink(text = "") {
  const phone = SITE.phones.find((p) => p.whatsapp);
  const digits = phone.number.replace(/\D/g, "");
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

function renderContact() {
  const email = $("#contactEmail");
  email.textContent = SITE.email;
  email.href = `mailto:${SITE.email}`;

  // Phone numbers (WhatsApp chat or tap to call) followed by social profiles
  const phones = SITE.phones.map(({ number, whatsapp }) =>
    whatsapp
      ? `<li><span class="contact__label">WhatsApp</span>
           <a href="${whatsappLink()}" target="_blank" rel="noopener">${number}</a></li>`
      : `<li><span class="contact__label">Phone</span><a href="tel:+${number.replace(/\D/g, "")}">${number}</a></li>`
  );
  const socials = SITE.socials.map(
    (s) => `<li><span class="contact__label">${s.label}</span>
              <a href="${s.url}" target="_blank" rel="noopener">${s.handle}</a></li>`
  );
  $("#contactList").innerHTML = [...phones, ...socials].join("");

  $("#footerSocials").innerHTML = SITE.socials
    .map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.label}</a></li>`)
    .join("");

  $("#service").innerHTML =
    `<option value="" disabled selected>Choose a service</option>` +
    SITE.booking.services.map((opt) => `<option>${opt}</option>`).join("");

  // Bookings are for the future, so the date picker starts at today
  $("#date").min = new Date().toLocaleDateString("en-CA"); // en-CA gives YYYY-MM-DD

  $("#waFloat").href = whatsappLink(SITE.booking.greeting);

  $("#year").textContent = new Date().getFullYear();
}

/* ================= INTERACTIONS ================= */

/** Mobile menu toggle */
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
}

/**
 * Everything that reacts to scrolling, in one handler run once per frame:
 *  - nav gets a solid background, hides when scrolling down and returns when scrolling up
 *  - silver progress bar across the top
 *  - hero title drifts up and fades as you leave it
 */
function initScrollEffects() {
  const nav = $("#nav");
  const progress = $("#progress");
  const heroContent = $(".hero__content");
  let lastY = window.scrollY;
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    nav.classList.toggle("is-scrolled", y > 40);
    // Hide only after the hero, and never while the mobile menu is open
    const scrollingDown = y > lastY;
    nav.classList.toggle("is-hidden", scrollingDown && y > window.innerHeight * 0.6 && !nav.classList.contains("is-open"));

    progress.style.transform = `scaleX(${maxScroll > 0 ? y / maxScroll : 0})`;

    if (!prefersReducedMotion && y < window.innerHeight) {
      heroContent.style.transform = `translateY(${y * 0.35}px)`;
      heroContent.style.opacity = String(1 - y / (window.innerHeight * 0.8));
    }

    lastY = y;
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
  update();
}

/** Cinematic opening: letterbox bars part, then the intro is removed. Plays once per visit. */
function initIntro() {
  const intro = $("#intro");
  if (prefersReducedMotion || sessionStorage.getItem("introSeen")) {
    intro.remove();
    return;
  }
  sessionStorage.setItem("introSeen", "1");
  document.body.classList.add("is-intro");

  // Wait for the page to load (or 2.5s at most) so the reveal isn't of a half-drawn page
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    intro.classList.add("is-open");
    document.body.classList.remove("is-intro");
    intro.addEventListener("animationend", (e) => e.target === intro && intro.remove());
    setTimeout(() => intro.remove(), 1600); // safety net if animationend never fires
  };
  window.addEventListener("load", () => setTimeout(start, 600));
  setTimeout(start, 2500);
}

/** Hero background video: play it unless the visitor prefers reduced motion */
function initHeroVideo() {
  const video = $("#heroVideo");
  if (prefersReducedMotion) return; // the poster photo shows instead
  video.play().catch(() => {}); // some browsers block autoplay; the poster stays visible
}

/** Work cards with a preview clip play it silently while hovered */
function initWorkPreview() {
  document.querySelectorAll(".work__item").forEach((item) => {
    const video = item.querySelector(".work__preview");
    if (!video) return;
    item.addEventListener("mouseenter", () => video.play().catch(() => {}));
    item.addEventListener("mouseleave", () => {
      video.pause();
      video.currentTime = 0;
    });
  });
}

/** Cards tilt slightly toward the mouse, with a soft glare (mouse/trackpad only) */
function initTilt() {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!canHover || prefersReducedMotion) return;

  document.querySelectorAll(".card, .skill").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width; // 0 → 1 across the card
      const y = (e.clientY - rect.top) / rect.height;
      card.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
      card.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
      card.style.setProperty("--gx", `${x * 100}%`);
      card.style.setProperty("--gy", `${y * 100}%`);
    });
    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  });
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
    // Local video files play in a <video> tag; YouTube/Vimeo links use an embed
    frame.innerHTML = /\.(mp4|webm)$/i.test(url)
      ? `<video src="${url}" controls autoplay playsinline></video>`
      : `<iframe src="${url}" title="Project video" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    // Start playback directly too; if the browser still blocks it, the controls are there to press play
    frame.querySelector("video")?.play().catch(() => {});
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

/** "View all" button + full-screen photo viewer with arrow-key navigation */
function initGallery() {
  const { photos } = SITE.gallery;
  const box = $("#lightbox");
  const img = $("#lightboxImg");
  let current = 0;

  $("#galleryMore").addEventListener("click", (e) => {
    document.querySelectorAll(".gallery__item.is-hidden").forEach((el) => el.classList.remove("is-hidden"));
    e.currentTarget.hidden = true;
  });

  const show = (index) => {
    current = (index + photos.length) % photos.length; // wrap around at either end
    const [num, caption] = photos[current];
    img.classList.remove("is-loaded"); // fade the new photo in once it has loaded
    img.onload = () => img.classList.add("is-loaded");
    img.src = photoPath("full", num);
    img.alt = caption;
    $("#lightboxCaption").textContent = caption;
    $("#lightboxCount").textContent = `${current + 1} / ${photos.length}`;
  };

  const open = (index) => {
    show(index);
    box.hidden = false;
    document.body.style.overflow = "hidden";
    $("#lightboxClose").focus();
  };

  const close = () => {
    box.hidden = true;
    document.body.style.overflow = "";
  };

  $("#galleryGrid").addEventListener("click", (e) => {
    const item = e.target.closest(".gallery__item");
    if (item) open(Number(item.dataset.index));
  });
  $("#lightboxPrev").addEventListener("click", () => show(current - 1));
  $("#lightboxNext").addEventListener("click", () => show(current + 1));
  $("#lightboxClose").addEventListener("click", close);
  box.addEventListener("click", (e) => e.target === box && close());

  document.addEventListener("keydown", (e) => {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
}

/** Turns "2027-03-14" into "14 March 2027" */
function formatDate(value) {
  return new Date(`${value}T00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Build the booking message as lines; empty optional fields are left out */
function bookingLines({ name, date, location, details }) {
  return [
    `Name: ${name}`,
    date && `Date: ${formatDate(date)}`,
    location && `Location: ${location}`,
    `Details: ${details}`,
  ].filter(Boolean);
}

/** Booking form: checks the required fields, then opens WhatsApp or email with the request written out */
function initBookingForm() {
  const form = $("#bookingForm");
  const status = $("#formStatus");

  const setStatus = (text, type) => {
    status.textContent = text;
    status.className = `form__status is-${type}`;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Read and trim every field into a plain object
    const data = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));

    if (!data.name || !data.service || !data.details) {
      setStatus("Please add your name, choose a service and tell me about the project.", "error");
      return;
    }

    const lines = bookingLines(data);

    if (e.submitter?.dataset.channel === "email") {
      const subject = encodeURIComponent(`Booking request — ${data.service} — ${data.name}`);
      const body = encodeURIComponent(lines.join("\n"));
      window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
      setStatus("Opening your email app… thank you for your booking request!", "success");
    } else {
      // *text* shows as bold in WhatsApp
      window.open(whatsappLink([`*Booking request — ${data.service}*`, ...lines].join("\n")), "_blank", "noopener");
      setStatus("Opening WhatsApp… just press send. Thank you for your booking request!", "success");
    }
  });
}

/* ================= START ================= */
document.addEventListener("DOMContentLoaded", () => {
  renderAbout();
  renderServices();
  renderWork();
  renderGallery();
  renderSkills();
  renderContact();

  initIntro();
  initNav();
  initScrollEffects();
  initActiveLink();
  initReveal();
  initHeroVideo();
  initWorkPreview();
  initTilt();
  initRoleRotator();
  initTimecode();
  initWorkFilter();
  initVideoModal();
  initGallery();
  initBookingForm();
});
