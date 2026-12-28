import { createHashRouter } from "./build/bricks-js/hash-router/index.js";
import { createTheme } from "./build/bricks-js/theme/index.js";
import { skipLink } from "./build/bricks-html/bricks/skip-link/skip-link.js";
import { iconButton } from "./build/bricks-html/bricks/icon-button/icon-button.js";
import { NAV, linkButton, renderPage, renderFooter } from "./pages.js";

const ROUTES = NAV.map(({ path, name }) => ({ path, name }));

const app = document.querySelector("#app");
const theme = createTheme({ storageKey: "bb-theme" });
const router = createHashRouter({ routes: ROUTES });

function themeButton() {
  const dark = theme.get().resolved === "dark";
  const next = dark ? "light" : "dark";
  return iconButton({
    icon: dark ? "sun" : "moon",
    label: `Switch to ${next} theme`,
    variant: "ghost",
    className: "site-theme-toggle",
  });
}

function navLinks(activePath) {
  return NAV.map(({ path, label }) =>
    linkButton({
      label,
      href: `#${path}`,
      variant: "ghost",
      size: "sm",
      current: path === activePath,
    }),
  ).join("");
}

function render() {
  const path = router.current();
  const match = router.match(path);
  const active = NAV.find((entry) => entry.path === (match ? match.path : path));
  document.title = active
    ? `brickbay · ${active.label}`
    : "brickbay · bricks for every software type, built for AI agents";

  app.innerHTML = `<div class="site-app">
    ${skipLink({ target: "#main" })}
    <header class="topbar">
      <div class="topbar-inner">
        <a class="brand" href="#/" aria-label="brickbay home">
          <img class="brand-mark" src="assets/mark.svg" alt="" width="26" height="26">
          <span>brickbay</span>
        </a>
        <nav class="topbar-nav" aria-label="Primary">${navLinks(active ? active.path : "")}</nav>
        <span id="theme-toggle-slot">${themeButton()}</span>
      </div>
    </header>
    <main id="main" tabindex="-1">${renderPage(match ? match.path : path)}</main>
    ${renderFooter()}
  </div>`;
}

function refreshThemeButton() {
  const slot = document.querySelector("#theme-toggle-slot");
  if (slot) slot.innerHTML = themeButton();
}

function setAccordionItem(trigger, open) {
  const item = trigger.closest(".bb-accordion__item");
  const panel = item ? item.querySelector(".bb-accordion__panel") : null;
  trigger.setAttribute("aria-expanded", String(open));
  if (item) item.classList.toggle("bb-accordion__item--open", open);
  if (panel) panel.hidden = !open;
}

function toggleAccordion(trigger) {
  const root = trigger.closest("[data-bb-accordion]");
  if (!root) return;
  const multiple = root.dataset.bbMultiple === "true";
  const collapsible = root.dataset.bbCollapsible !== "false";
  const isOpen = trigger.getAttribute("aria-expanded") === "true";
  if (isOpen && !collapsible) return;
  if (!isOpen && !multiple) {
    for (const other of root.querySelectorAll(".bb-accordion__trigger")) {
      if (other !== trigger) setAccordionItem(other, false);
    }
  }
  setAccordionItem(trigger, !isOpen);
}

app.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  if (target.closest("#theme-toggle-slot button")) {
    theme.toggle();
    return;
  }
  const trigger = target.closest(".bb-accordion__trigger");
  if (trigger) toggleAccordion(trigger);
});

app.addEventListener("keydown", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  const trigger = target.closest(".bb-accordion__trigger");
  if (!trigger) return;
  const root = trigger.closest("[data-bb-accordion]");
  if (!root) return;
  const triggers = Array.from(root.querySelectorAll(".bb-accordion__trigger")).filter(
    (candidate) => !candidate.disabled,
  );
  const index = triggers.indexOf(trigger);
  if (index < 0) return;
  let next = null;
  if (event.key === "ArrowDown") next = triggers[(index + 1) % triggers.length];
  else if (event.key === "ArrowUp") next = triggers[(index - 1 + triggers.length) % triggers.length];
  else if (event.key === "Home") next = triggers[0];
  else if (event.key === "End") next = triggers[triggers.length - 1];
  if (!next) return;
  event.preventDefault();
  next.focus();
});

theme.subscribe(refreshThemeButton);
router.subscribe((match, path) => {
  render();
  const heading = app.querySelector("main h1");
  if (heading) {
    heading.setAttribute("tabindex", "-1");
  }
  if (match && path !== "/") window.scrollTo({ top: 0 });
});

render();
