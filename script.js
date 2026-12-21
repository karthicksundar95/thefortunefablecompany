document.documentElement.classList.add("js");

if (new URLSearchParams(window.location.search).get("grounding") === "1") {
  window.WEBSITE_CRAFT_GROUNDING = {
    sourceUrl: "/grounding/grounding-sources.json",
    mapUrl: "/docs/website-factory/grounding-map.json",
  };
  const groundingStyle = document.createElement("link");
  groundingStyle.rel = "stylesheet";
  groundingStyle.href = "/grounding/grounding-overlay.css";
  document.head.append(groundingStyle);
  const groundingScript = document.createElement("script");
  groundingScript.src = "/grounding/grounding-overlay.js";
  groundingScript.defer = true;
  document.body.append(groundingScript);
}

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
  hero.style.setProperty("--lens-x", `${event.clientX - bounds.left}px`);
  hero.style.setProperty("--lens-y", `${event.clientY - bounds.top}px`);
  hero.style.setProperty("--lens-size", "155px");
});

hero?.addEventListener("pointerleave", () => {
  if (heroImage instanceof HTMLImageElement) {
    heroImage.style.transform = "scale(1.03)";
  }
  hero?.style.setProperty("--lens-size", "0px");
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

const worldTabs = [...document.querySelectorAll(".world-tab")];
const worldPanels = [...document.querySelectorAll(".world-panel")];
const worldColors = ["#72d6ff", "#f0c66d", "#b7e29a", "#d6a7ff", "#ff886e"];
const worldNames = ["Technology", "Community", "Study", "Learning", "Commerce"];
let activeWorld = 0;
let activeWorldTransition = null;

function selectWorld(index) {
  const apply = () => {
    activeWorld = index;
    worldTabs.forEach((tab, tabIndex) => {
      const active = tabIndex === index;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
    worldPanels.forEach((panel, panelIndex) => {
      const active = panelIndex === index;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
    const worldsSection = document.querySelector(".worlds");
    const current = document.querySelector(".world-current");
    const ghost = document.querySelector(".world-stage__ghost");
    worldsSection?.style.setProperty("--world-color", worldColors[index]);
    if (current) current.textContent = String(index + 1).padStart(2, "0");
    if (ghost) ghost.textContent = worldNames[index];
    const url = new URL(window.location.href);
    url.searchParams.set("world", worldTabs[index].dataset.world);
    history.replaceState({ world: worldTabs[index].dataset.world }, "", url);
  };
  if (document.startViewTransition && !reducedMotion.matches) {
    activeWorldTransition?.skipTransition();
    activeWorldTransition = document.startViewTransition(apply);
    activeWorldTransition.finished.finally(() => {
      activeWorldTransition = null;
    });
  } else {
    apply();
  }
}

const initialWorld = new URLSearchParams(window.location.search).get("world");
const initialWorldIndex = worldTabs.findIndex((tab) => tab.dataset.world === initialWorld);
selectWorld(initialWorldIndex >= 0 ? initialWorldIndex : 0);

worldTabs.forEach((tab, index) => {
  tab.setAttribute("aria-pressed", String(index === activeWorld));
  tab.addEventListener("click", () => selectWorld(index));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + worldTabs.length) % worldTabs.length;
    selectWorld(nextIndex);
    worldTabs[nextIndex].focus();
  });
});

const worlds = document.querySelector(".worlds");
const networkCanvas = document.querySelector(".worlds__network");
let networkVisible = false;
let networkFrame = 0;

if (worlds instanceof HTMLElement && networkCanvas instanceof HTMLCanvasElement) {
  const context = networkCanvas.getContext("2d");

  function resizeNetwork() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const bounds = worlds.getBoundingClientRect();
    networkCanvas.width = Math.round(bounds.width * ratio);
    networkCanvas.height = Math.round(bounds.height * ratio);
    networkCanvas.style.width = `${bounds.width}px`;
    networkCanvas.style.height = `${bounds.height}px`;
    context?.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function drawNetwork(time = 0) {
    if (!context || reducedMotion.matches || !networkVisible) return;
    const width = networkCanvas.clientWidth;
    const height = networkCanvas.clientHeight;
    const center = { x: width * 0.32, y: height * 0.5 };
    const nodes = [
      { x: width * 0.08, y: height * 0.16 },
      { x: width * 0.2, y: height * 0.28 },
      { x: width * 0.2, y: height * 0.72 },
      { x: width * 0.08, y: height * 0.84 },
      { x: width * 0.42, y: height * 0.23 },
    ];
    const pulse = (Math.sin(time / 620) + 1) / 2;

    context.clearRect(0, 0, width, height);
    nodes.forEach((node, index) => {
      const active = index === activeWorld;
      context.beginPath();
      context.moveTo(center.x, center.y);
      context.lineTo(node.x, node.y);
      context.strokeStyle = active ? "rgba(244,242,236,.38)" : "rgba(244,242,236,.12)";
      context.lineWidth = active ? 1.25 : 0.75;
      context.stroke();

      context.beginPath();
      context.arc(node.x, node.y, active ? 4 + pulse * 3 : 3, 0, Math.PI * 2);
      context.fillStyle = active ? "rgba(244,242,236,.9)" : "rgba(244,242,236,.35)";
      context.fill();
    });
    networkFrame = requestAnimationFrame(drawNetwork);
  }

  const networkObserver = new IntersectionObserver(
    ([entry]) => {
      networkVisible = entry.isIntersecting;
      cancelAnimationFrame(networkFrame);
      if (networkVisible && !reducedMotion.matches) {
        resizeNetwork();
        networkFrame = requestAnimationFrame(drawNetwork);
      } else if (context) {
        context.clearRect(0, 0, networkCanvas.clientWidth, networkCanvas.clientHeight);
      }
    },
    { threshold: 0.08 },
  );

  networkObserver.observe(worlds);
  window.addEventListener("resize", resizeNetwork, { passive: true });
}
