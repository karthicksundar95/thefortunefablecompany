(() => {
  const config = window.WEBSITE_CRAFT_GROUNDING || {};
  const state = { enabled: true, targets: [], previousFocus: null, drawer: null };
  const load = async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to load ${url}: ${response.status}`);
    return response.json();
  };
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const error = (message) => {
    console.error(`[grounding-overlay] ${message}`);
    document.body.append(make("div", "wgc-toolbar wgc-error", message));
  };
  function closeDrawer() {
    if (!state.drawer) return;
    state.drawer.classList.remove("wgc-open");
    const layer = state.drawer;
    state.drawer = null;
    setTimeout(() => layer.remove(), 280);
    state.previousFocus?.focus();
  }
  const openDrawer = (component, catalog, trigger) => {
    closeDrawer();
    state.previousFocus = trigger;
    state.drawer = document.createElement("div");
    state.drawer.className = "wgc-layer";
    state.drawer.innerHTML = `
      <div class="wgc-drawer-backdrop"></div>
      <aside class="wgc-drawer" role="dialog" aria-modal="true" aria-labelledby="wgc-title">
        <button class="wgc-close" type="button">Close</button>
        <p>Grounded component</p><h2 id="wgc-title"></h2>
        <p><code class="wgc-selector"></code></p>
        <h3>Exact contribution</h3><p class="wgc-contribution"></p>
        <h3>Sources used</h3><div class="wgc-sources"></div>
        <h3>Evidence</h3><ul class="wgc-evidence"></ul>
      </aside>`;
    document.body.append(state.drawer);
    state.drawer.querySelector("h2").textContent = component.name;
    state.drawer.querySelector(".wgc-selector").textContent = component.selector;
    state.drawer.querySelector(".wgc-contribution").textContent = component.contribution;
    const sources = state.drawer.querySelector(".wgc-sources");
    component.sourceIds.forEach((id) => {
      const source = catalog.get(id);
      const item = make("section", "wgc-source");
      item.append(make("h4", "", source ? `${id}. ${source.name}` : `${id}. Unknown source`));
      if (source) {
        item.append(make("p", "", component.sourceContributions[id] || component.contribution));
        item.append(make("p", "", `Adapted: ${component.adapted}`));
        item.append(make("p", "", `Not copied: ${component.notCopied}`));
        if (source.url) {
          const link = make("a", "", "Open source");
          link.href = source.url;
          link.target = "_blank";
          link.rel = "noreferrer";
          item.append(link);
        }
        item.append(make("span", "wgc-status", component.rightsStatus));
      }
      sources.append(item);
    });
    const evidence = state.drawer.querySelector(".wgc-evidence");
    component.evidence.forEach((entry) => evidence.append(make("li", "", entry)));
    const close = state.drawer.querySelector(".wgc-close");
    close.addEventListener("click", closeDrawer);
    state.drawer.querySelector(".wgc-drawer-backdrop").addEventListener("click", closeDrawer);
    state.drawer.addEventListener("keydown", (event) => {
      if (event.key !== "Tab") return;
      const focusable = [...state.drawer.querySelectorAll("button,a[href]")];
      if (event.shiftKey && document.activeElement === focusable[0]) {
        event.preventDefault();
        focusable.at(-1)?.focus();
      } else if (!event.shiftKey && document.activeElement === focusable.at(-1)) {
        event.preventDefault();
        focusable[0]?.focus();
      }
    });
    requestAnimationFrame(() => state.drawer?.classList.add("wgc-open"));
    close.focus();
  };
  const position = () => {
    state.targets.forEach(({ node, component }) => {
      const target = document.querySelector(component.selector);
      if (!target) return;
      const bounds = target.getBoundingClientRect();
      node.style.left = `${Math.max(18, Math.min(innerWidth - 18, bounds.left + 12))}px`;
      node.style.top = `${Math.max(18, Math.min(innerHeight - 18, bounds.top + 12))}px`;
      node.hidden = !state.enabled;
      target.classList.toggle("wgc-target", state.enabled);
    });
  };
  const init = async () => {
    try {
      const [sourceData, map] = await Promise.all([load(config.sourceUrl), load(config.mapUrl)]);
      const catalog = new Map(sourceData.sources.map((source) => [source.id, source]));
      const missing = map.components.filter((component) => !document.querySelector(component.selector));
      if (missing.length) throw new Error(`Missing selectors: ${missing.map((item) => item.selector).join(", ")}`);
      const toolbar = make("div", "wgc-toolbar");
      const sourceCount = new Set(map.components.flatMap((component) => component.sourceIds)).size;
      toolbar.append(make("span", "", `Grounding: ${map.components.length} components · ${sourceCount} sources`));
      const toggle = make("button", "", "Hide");
      toggle.type = "button";
      toggle.addEventListener("click", () => {
        state.enabled = !state.enabled;
        toggle.textContent = state.enabled ? "Hide" : "Show";
        position();
      });
      toolbar.append(toggle);
      document.body.append(toolbar);
      map.components.forEach((component, index) => {
        const callout = make("button", "wgc-callout", String(index + 1).padStart(2, "0"));
        callout.type = "button";
        callout.setAttribute("aria-label", `${component.name}. Open source grounding.`);
        callout.addEventListener("click", () => openDrawer(component, catalog, callout));
        document.body.append(callout);
        state.targets.push({ node: callout, component });
      });
      position();
      addEventListener("scroll", position, { passive: true });
      addEventListener("resize", position, { passive: true });
      addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeDrawer();
      });
    } catch (caught) {
      error(caught.message);
    }
  };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
