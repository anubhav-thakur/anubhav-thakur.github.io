const fiverrProfileUrl = "https://www.fiverr.com/";

document.querySelectorAll(".fiverr-link").forEach((link) => {
  link.href = fiverrProfileUrl;
});

const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light" || savedTheme === "dark") {
  root.dataset.theme = savedTheme;
}

function updateThemeButton() {
  const isLight = root.dataset.theme === "light";
  themeToggle.setAttribute(
    "aria-label",
    isLight ? "Switch to dark theme" : "Switch to light theme",
  );
  themeToggle.title = isLight
    ? "Switch to dark theme"
    : "Switch to light theme";
  themeToggle
    .querySelector("use")
    .setAttribute("href", isLight ? "#i-moon" : "#i-sun");
}

updateThemeButton();
themeToggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  localStorage.setItem("portfolio-theme", root.dataset.theme);
  updateThemeButton();
});

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Open navigation" : "Close navigation",
  );
  siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    siteNav.classList.remove("is-open");
  });
});

const navigationTargets = [...siteNav.querySelectorAll('a[href^="#"]')]
  .map((link) => ({
    link,
    target: document.querySelector(link.getAttribute("href")),
  }))
  .filter(({ target }) => target)
  .sort((first, second) => {
    const position = first.target.compareDocumentPosition(second.target);
    return position & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  });
const siteHeader = document.querySelector(".site-header");
let navigationUpdatePending = false;

function updateActiveNavigation() {
  const marker = siteHeader.getBoundingClientRect().height + 160;
  let activeLink = null;

  navigationTargets.forEach(({ link, target }) => {
    if (target.getBoundingClientRect().top <= marker) activeLink = link;
  });

  if (
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 2
  ) {
    activeLink = navigationTargets[navigationTargets.length - 1]?.link ?? activeLink;
  }

  navigationTargets.forEach(({ link }) => {
    if (link === activeLink) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function scheduleNavigationUpdate() {
  if (navigationUpdatePending) return;
  navigationUpdatePending = true;
  window.requestAnimationFrame(() => {
    navigationUpdatePending = false;
    updateActiveNavigation();
  });
}

window.addEventListener("scroll", scheduleNavigationUpdate, { passive: true });
window.addEventListener("resize", scheduleNavigationUpdate);
updateActiveNavigation();

const projects = {
  actions: {
    id: "01 — 05",
    title: "A safer path from commit to release.",
    problem:
      "Manual release steps can make delivery inconsistent and difficult to audit.",
    solution:
      "Explore a reusable GitHub Actions workflow that brings build, test, and deployment checks into one reviewable delivery path.",
    architecture:
      "Git push → workflow triggers → build & test → environment approval → deploy",
    implementation:
      "Reusable workflow · protected environments · scoped secrets · visible job summaries",
    stack: ["GitHub Actions", "YAML", "CI / CD"],
    center: "Actions",
    end: "Release",
    icon: "⇢",
    endIcon: "◈",
    className: "preview-actions",
  },
  terraform: {
    id: "02 — 05",
    title: "Cloud infrastructure, described as code.",
    problem:
      "Hand-built cloud resources are difficult to reproduce, review, and safely change.",
    solution:
      "Explore a modular Terraform foundation for AWS with an explicit plan-and-review step before infrastructure changes are applied.",
    architecture:
      "Terraform config → validate & plan → reviewed change → AWS resources",
    implementation:
      "Reusable modules · remote state design · environment inputs · least-privilege IAM",
    stack: ["Terraform", "AWS", "IaC"],
    center: "Terraform",
    end: "AWS",
    icon: "⌘",
    endIcon: "☁",
    className: "preview-terraform",
  },
  docker: {
    id: "03 — 05",
    title: "A portable route from source to container.",
    problem:
      "Differences between local and deployment environments can make application releases brittle.",
    solution:
      "Explore a containerized application flow with a clear image build, validation, and deployment handoff.",
    architecture:
      "Application source → Docker build → image validation → container runtime",
    implementation:
      "Multi-stage image · explicit configuration · health check · documented run path",
    stack: ["Docker", "Containers", "CI / CD"],
    center: "Docker",
    end: "Runtime",
    icon: "▧",
    endIcon: "▥",
    className: "preview-docker",
  },
  kubernetes: {
    id: "04 — 05",
    title: "Workloads that are easier to operate.",
    problem:
      "Container orchestration needs repeatable configuration and observable rollout behavior.",
    solution:
      "Explore a Kubernetes deployment with declarative manifests, workload health checks, and a controlled rollout path.",
    architecture:
      "Container image → Kubernetes manifests → cluster rollout → service endpoint",
    implementation:
      "Deployments & Services · resource requests · probes · Helm-ready configuration",
    stack: ["Kubernetes", "Helm", "Containers"],
    center: "Cluster",
    end: "Service",
    icon: "⠿",
    endIcon: "◎",
    className: "preview-kubernetes",
  },
  observability: {
    id: "05 — 05",
    title: "Useful signals, close to the service.",
    problem:
      "Without clear telemetry, teams can struggle to spot and diagnose service issues.",
    solution:
      "Explore a cloud monitoring foundation that connects service metrics to readable dashboards and actionable alerts.",
    architecture:
      "Workloads → metrics collection → Prometheus → Grafana & alert rules",
    implementation:
      "Service metrics · dashboard panels · alert thresholds · runbook context",
    stack: ["Prometheus", "Grafana", "Observability"],
    center: "Metrics",
    end: "Signals",
    icon: "⌁",
    endIcon: "⌖",
    className: "preview-observability",
  },
};

const tabs = [...document.querySelectorAll(".project-tab")];
const detail = document.querySelector(".project-detail");
const preview = document.querySelector(".project-preview");

function selectProject(key) {
  const project = projects[key];
  if (!project) return;

  tabs.forEach((tab) => {
    const isActive = tab.dataset.project === key;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });

  detail.setAttribute("aria-labelledby", `tab-${key}`);
  preview.className = `project-preview ${project.className}`;
  document.querySelector("#project-id").textContent = project.id;
  document.querySelector("#project-title").textContent = project.title;
  document.querySelector("#project-problem").lastElementChild.textContent =
    project.problem;
  document.querySelector("#project-solution").textContent = project.solution;
  document.querySelector("#project-architecture").textContent =
    project.architecture;
  document.querySelector("#project-implementation").textContent =
    project.implementation;
  document.querySelector("#flow-center").textContent = project.center;
  document.querySelector("#flow-end").textContent = project.end;
  document.querySelector("#flow-icon").textContent = project.icon;
  document.querySelector("#flow-end-icon").textContent = project.endIcon;
  document.querySelector("#project-stack").replaceChildren(
    ...project.stack.map((technology) => {
      const tag = document.createElement("span");
      tag.textContent = technology;
      return tag;
    }),
  );
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectProject(tab.dataset.project));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const direction = event.key === "ArrowDown" ? 1 : -1;
    const nextTab = tabs[(index + direction + tabs.length) % tabs.length];
    nextTab.focus();
    selectProject(nextTab.dataset.project);
  });
});

const year = document.querySelector("#current-year");
year.textContent = new Date().getFullYear();

if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  document.querySelectorAll(".expertise-row.reveal").forEach((row, index) => {
    row.style.setProperty("--reveal-delay", `${Math.min(index, 4) * 45}ms`);
  });

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12 },
  );

  document
    .querySelectorAll(".reveal")
    .forEach((element) => observer.observe(element));
} else {
  document
    .querySelectorAll(".reveal")
    .forEach((element) => element.classList.add("is-visible"));
}

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".bento-cell, .project-preview").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty(
        "--spotlight-x",
        `${event.clientX - bounds.left}px`,
      );
      card.style.setProperty(
        "--spotlight-y",
        `${event.clientY - bounds.top}px`,
      );
    });
  });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("[data-magnetic]").forEach((button) => {
      button.addEventListener("pointermove", (event) => {
        const bounds = button.getBoundingClientRect();
        const offsetX = (event.clientX - bounds.left - bounds.width / 2) * 0.12;
        const offsetY = (event.clientY - bounds.top - bounds.height / 2) * 0.12;
        button.style.setProperty(
          "--magnet-x",
          `${Math.max(-5, Math.min(5, offsetX))}px`,
        );
        button.style.setProperty(
          "--magnet-y",
          `${Math.max(-5, Math.min(5, offsetY))}px`,
        );
      });
      button.addEventListener("pointerleave", () => {
        button.style.removeProperty("--magnet-x");
        button.style.removeProperty("--magnet-y");
      });
      button.addEventListener("pointercancel", () => {
        button.style.removeProperty("--magnet-x");
        button.style.removeProperty("--magnet-y");
      });
    });
  }
}
