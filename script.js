document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".site-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  nav?.classList.toggle("is-open", !isOpen);
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    menuButton?.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  }
});

const revealSections = document.querySelectorAll(".reveal-section");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );

  revealSections.forEach((section) => observer.observe(section));
} else {
  revealSections.forEach((section) => section.classList.add("is-visible"));
}

const hero = document.querySelector(".hero");
const heroImage = document.querySelector(".hero-image");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

hero?.addEventListener("pointermove", (event) => {
  if (reducedMotion.matches || !(heroImage instanceof HTMLImageElement)) return;
  const bounds = hero.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  heroImage.style.transform = `scale(1.06) translate(${x * -10}px, ${y * -8}px)`;
});

hero?.addEventListener("pointerleave", () => {
  if (heroImage instanceof HTMLImageElement) {
    heroImage.style.transform = "scale(1.03)";
  }
});

const scrollTrackers = document.querySelectorAll("[data-scroll]");
let scrollQueued = false;

function clamp(value) {
  return Math.min(1, Math.max(0, value));
}

function updateScrollMotion() {
  const viewportHeight = window.innerHeight;
  const heroProgress = hero ? clamp(window.scrollY / Math.max(hero.offsetHeight, 1)) : 0;

  if (hero && !reducedMotion.matches) {
    const content = hero.querySelector(".hero-content");
    if (content instanceof HTMLElement) {
      content.style.transform = `translate3d(0, ${heroProgress * 90}px, 0)`;
      content.style.opacity = String(1 - heroProgress * 0.72);
    }
  }

  scrollTrackers.forEach((section) => {
    const bounds = section.getBoundingClientRect();
    const progress = clamp((viewportHeight - bounds.top) / (bounds.height + viewportHeight));
    section.classList.toggle("is-active", bounds.top < viewportHeight && bounds.bottom > 0);

    if (section.dataset.scroll === "track") {
      section.style.setProperty("--scroll-progress", progress.toFixed(4));
    }

    if (section.dataset.scroll === "story") {
      const storyProgress = clamp((viewportHeight - bounds.top) / (bounds.height + viewportHeight));
      const copyProgress = clamp((storyProgress - 0.24) / 0.45);
      section.style.setProperty("--story-progress", storyProgress.toFixed(4));
      section.style.setProperty("--story-copy", copyProgress.toFixed(4));
    }
  });

  scrollQueued = false;
}

function queueScrollMotion() {
  if (scrollQueued || reducedMotion.matches) return;
  scrollQueued = true;
  requestAnimationFrame(updateScrollMotion);
}

window.addEventListener("scroll", queueScrollMotion, { passive: true });
window.addEventListener("resize", queueScrollMotion);
queueScrollMotion();
