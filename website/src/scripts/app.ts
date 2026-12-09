/* Client behaviour: theme, menu, progress, sidebar, TOC, copy buttons. */
const STORAGE_KEY = "fs90:progress:v1";
const THEME_KEY = "fs90:theme";

const pad = (n: number) => String(n).padStart(2, "0");
const root = document.documentElement;

/* ------------------------------------------------------------------ theme */

function applyTheme(theme: string) {
  root.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#12100b" : "#f4efe4");
  document.querySelectorAll<HTMLElement>("[data-theme-toggle]").forEach((button) => {
    button.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    button.setAttribute("title", theme === "dark" ? "Light theme" : "Dark theme");
  });
}

document.querySelectorAll<HTMLElement>("[data-theme-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* storage may be blocked */
    }
  });
});
applyTheme(root.dataset.theme || "light");

/* ------------------------------------------------------------------- menu */

const header = document.querySelector<HTMLElement>("[data-site-header]");
const menuButton = document.querySelector<HTMLElement>("[data-menu-toggle]");

function setMenu(open: boolean) {
  if (!header || !menuButton) return;
  header.toggleAttribute("data-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuButton?.addEventListener("click", () => {
  setMenu(!header?.hasAttribute("data-open"));
});

header?.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenu(false);
    closeSidebar();
  }
  const target = event.target as HTMLElement | null;
  const typing =
    target?.closest("input, textarea, select, [contenteditable='true']") !== null;
  if (!typing && (event.key === "/" || ((event.metaKey || event.ctrlKey) && event.key === "k"))) {
    const search = document.querySelector<HTMLAnchorElement>("[data-search-link]");
    if (search) {
      event.preventDefault();
      window.location.href = search.href;
    }
  }
});

/* ---------------------------------------------------------------- sidebar */

const sidebar = document.querySelector<HTMLElement>("[data-sidebar]");
const sidebarButton = document.querySelector<HTMLElement>("[data-sidebar-toggle]");
const sidebarBackdrop = document.querySelector<HTMLElement>("[data-sidebar-backdrop]");

function setSidebar(open: boolean) {
  sidebar?.toggleAttribute("data-open", open);
  sidebarButton?.setAttribute("aria-expanded", String(open));
  sidebarBackdrop?.toggleAttribute("data-open", open);
  document.body.classList.toggle("sidebar-open", open);
}

function closeSidebar() {
  setSidebar(false);
}

sidebarButton?.addEventListener("click", () => {
  setSidebar(!sidebar?.hasAttribute("data-open"));
});

sidebarBackdrop?.addEventListener("click", closeSidebar);

sidebar?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeSidebar);
});

/* ----------------------------------------------------------------- progress */

type Progress = { done: string[] };

function readProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { done: [] };
    const parsed = JSON.parse(raw) as Partial<Progress>;
    if (!Array.isArray(parsed.done)) return { done: [] };
    return { done: parsed.done.filter((day) => /^\d{2}$/.test(day)) };
  } catch {
    return { done: [] };
  }
}

let progress = readProgress();

function writeProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    /* storage may be blocked */
  }
  renderProgress();
  window.dispatchEvent(new CustomEvent("fs90:progress", { detail: progress }));
}

function isDone(day: string) {
  return progress.done.includes(day);
}

function toggleDay(day: string) {
  progress.done = isDone(day)
    ? progress.done.filter((value) => value !== day)
    : [...progress.done, day].sort();
  writeProgress();
}

function completeWeeks() {
  let count = 0;
  for (let week = 1; week <= 13; week++) {
    const days = Array.from({ length: 7 }, (_, index) => pad((week - 1) * 7 + index + 1)).filter(
      (day) => Number(day) <= 90,
    );
    if (days.every((day) => isDone(day))) count++;
  }
  return count;
}

function renderProgress() {
  const done = progress.done.length;
  const percent = Math.round((done / 90) * 100);

  document.querySelectorAll<HTMLElement>("[data-progress-count]").forEach((node) => {
    node.textContent = `${done} / 90`;
  });
  document.querySelectorAll<HTMLElement>("[data-progress-number]").forEach((node) => {
    node.textContent = String(done);
  });
  document.querySelectorAll<HTMLElement>("[data-progress-percent]").forEach((node) => {
    node.textContent = `${percent}%`;
  });
  document.querySelectorAll<HTMLElement>("[data-progress-remaining]").forEach((node) => {
    node.textContent = String(90 - done);
  });
  document.querySelectorAll<HTMLElement>("[data-progress-weeks]").forEach((node) => {
    node.textContent = String(completeWeeks());
  });
  document.querySelectorAll<HTMLElement>("[data-progress-bar]").forEach((node) => {
    node.style.setProperty("--p", `${percent}%`);
  });

  document.querySelectorAll<HTMLElement>("[data-week-count]").forEach((node) => {
    const week = Number(node.dataset.weekCount);
    const days = Array.from({ length: 7 }, (_, index) => pad((week - 1) * 7 + index + 1)).filter(
      (day) => Number(day) <= 90,
    );
    node.textContent = String(days.filter((day) => isDone(day)).length);
  });

  const continueLink = document.querySelector<HTMLAnchorElement>("[data-continue-link]");
  if (continueLink) {
    const firstOpen = Array.from({ length: 90 }, (_, index) => pad(index + 1)).find(
      (day) => !isDone(day),
    );
    const target = firstOpen ?? "01";
    const url = new URL(continueLink.href);
    url.pathname = url.pathname.replace(/day-\d{2}/, `day-${target}`);
    continueLink.href = url.toString();
    continueLink.textContent = firstOpen
      ? `Continue at Day ${target}`
      : "Review from Day 01";
  }

  document.querySelectorAll<HTMLElement>("[data-day-link]").forEach((node) => {
    const day = node.dataset.dayLink || "";
    node.classList.toggle("is-done", isDone(day));
    node.dataset.done = String(isDone(day));
  });

  document.querySelectorAll<HTMLElement>("[data-day-cell]").forEach((node) => {
    const day = node.dataset.dayCell || "";
    node.classList.toggle("is-done", isDone(day));
    node.dataset.done = String(isDone(day));
  });

  document.querySelectorAll<HTMLElement>("[data-progress-day]").forEach((node) => {
    const day = node.dataset.progressDay || "";
    node.classList.toggle("is-done", isDone(day));
    const button = node.querySelector<HTMLElement>("[data-day-toggle]");
    if (button) {
      button.setAttribute("aria-pressed", String(isDone(day)));
      button.setAttribute("aria-label", `${isDone(day) ? "Unmark" : "Mark"} day ${Number(day)} complete`);
    }
  });

  document.querySelectorAll<HTMLElement>("[data-complete-day]").forEach((button) => {
    const day = button.dataset.completeDay || "";
    const complete = isDone(day);
    button.classList.toggle("is-done", complete);
    button.setAttribute("aria-pressed", String(complete));
    const label = button.querySelector<HTMLElement>("[data-complete-label]");
    if (label) label.textContent = complete ? "Day complete" : "Mark day complete";
  });
}

document.querySelectorAll<HTMLElement>("[data-complete-day]").forEach((button) => {
  button.addEventListener("click", () => toggleDay(button.dataset.completeDay || ""));
});

document.querySelectorAll<HTMLElement>("[data-day-toggle]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    toggleDay(button.dataset.dayToggle || "");
  });
});

document.querySelectorAll<HTMLElement>("[data-progress-reset]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!window.confirm("Clear every completed day on this device?")) return;
    progress = { done: [] };
    writeProgress();
  });
});

window.addEventListener("storage", (event) => {
  if (event.key !== STORAGE_KEY) return;
  progress = readProgress();
  renderProgress();
});

renderProgress();

/* --------------------------------------------------------------------- toc */

const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-toc] a[href^='#']"));
if (tocLinks.length > 0) {
  const headings = tocLinks
    .map((link) => {
      const id = decodeURIComponent(link.hash.slice(1));
      return { link, element: document.getElementById(id) };
    })
    .filter((item): item is { link: HTMLAnchorElement; element: HTMLElement } => Boolean(item.element));

  if (headings.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          tocLinks.forEach((link) => link.classList.remove("is-active"));
          const match = headings.find((item) => item.element === entry.target);
          match?.link.classList.add("is-active");
        });
      },
      { rootMargin: "-90px 0px -70% 0px", threshold: 0 },
    );
    headings.forEach((item) => observer.observe(item.element));
  }
}

/* ----------------------------------------------------------- copy buttons */

const canCopy = Boolean(navigator.clipboard?.writeText);
document.querySelectorAll<HTMLElement>(".prose pre").forEach((pre) => {
  if (!canCopy) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy-btn";
  button.textContent = "Copy";
  button.setAttribute("aria-label", "Copy code to clipboard");
  button.addEventListener("click", async () => {
    const code = pre.querySelector("code")?.textContent ?? pre.textContent ?? "";
    try {
      await navigator.clipboard.writeText(code);
      button.textContent = "Copied";
      window.setTimeout(() => {
        button.textContent = "Copy";
      }, 1600);
    } catch {
      button.textContent = "Failed";
    }
  });
  pre.appendChild(button);
});
