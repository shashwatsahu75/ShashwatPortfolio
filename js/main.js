/* ============================================================================
   SHASHWAT SAHU — PERSONAL PORTFOLIO
   Vanilla JavaScript · Progressive Enhancement · Accessible Interactions
   ============================================================================ */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --------------------------------------------------------------------------
     Verified Project Data (strictly grounded in provided profile facts)
     -------------------------------------------------------------------------- */
  const PROJECTS = [
    {
      id: "railsamanvayai",
      index: "FIG. 01 · SCHEDULING SCHEMATIC",
      category: "01 / DECISION SUPPORT & OPTIMIZATION",
      title: "RailSamanvayAI",
      summary:
        "Decision-support components for railway maintenance block scheduling, designed for conflict-aware planning across schedules, risk factors, and crew resources.",
      details:
        "Developed decision-support components for railway maintenance block scheduling. Designed optimization logic that weighs asset failure risks, train schedules, and crew availability together to support conflict-aware maintenance planning.",
      highlights: [
        "Modeled optimization logic factoring in asset failure risks alongside operational train schedules.",
        "Incorporated crew availability constraints for conflict-aware maintenance block planning.",
        "Paired Python and Scikit-learn backend components with a TypeScript, React, and Tailwind CSS interface."
      ],
      stack: ["Python", "Scikit-learn", "TypeScript", "React", "Tailwind CSS"]
    },
    {
      id: "varshapurvanumanai",
      index: "FIG. 02 · DOWNSCALING CONTOURS",
      category: "02 / AI/ML POST-PROCESSING",
      title: "VarshaPurvanumanAI",
      summary:
        "An AI/ML-based rainfall-prediction post-processing system focused on spatial downscaling of precipitation forecasts.",
      details:
        "Worked on an AI/ML-based rainfall-prediction post-processing system, focusing on spatial downscaling of precipitation forecasts. Implemented machine learning workflows and FastAPI services to support model inference and backend processing.",
      highlights: [
        "Focused on spatial downscaling workflows for precipitation forecast post-processing.",
        "Built FastAPI backend services to expose model inference and processing pipelines.",
        "Integrated PyTorch ML workflows with a React, TypeScript, and Tailwind CSS frontend."
      ],
      stack: ["Python", "PyTorch", "FastAPI", "React", "TypeScript", "Tailwind CSS"]
    },
    {
      id: "opticrop",
      index: "FIG. 03 · DECISION BOUNDARY",
      category: "03 / APPLIED ML WEB APPLICATION",
      title: "OptiCrop — ML-Based Crop Recommendation System",
      summary:
        "A deployed machine learning web application recommending suitable crops from soil and environmental parameters.",
      details:
        "Developed OptiCrop during the AI & ML internship at TheSmartBridge. Trained and evaluated multiple classification models—including Random Forest, SVM, and XGBoost—and deployed the best-performing model on Render for real-time crop prediction via a Flask web interface.",
      highlights: [
        "Trained and evaluated multiple ML classifiers: Random Forest, SVM, and XGBoost.",
        "Built data preparation and prediction workflows using Scikit-learn, Pandas, and NumPy.",
        "Deployed the best-performing model with Flask on Render for real-time crop recommendations."
      ],
      stack: ["Python", "Flask", "Scikit-learn", "Pandas", "NumPy"]
    },
    {
      id: "alumni-nexus",
      index: "FIG. 04 · NETWORK TOPOLOGY",
      category: "04 / FULL-STACK PLATFORM",
      title: "Alumni Nexus",
      summary:
        "A full-stack MERN platform connecting college students and alumni through profiles, directory discovery, events, and job postings.",
      details:
        "Built a full-stack web platform connecting college students and alumni. Implemented authentication, alumni profiles, directory features, event updates, and job postings using MongoDB, Express.js, React.js, and Node.js.",
      highlights: [
        "Implemented user authentication and structured alumni profile management.",
        "Built directory features helping students discover and connect with alumni.",
        "Added event updates and job postings within a cohesive MERN stack architecture."
      ],
      stack: ["MongoDB", "Express.js", "React.js", "Node.js"]
    }
  ];

  const FOCUS_NOTES = {
    ai: "FOCUS 01 — Machine learning applications & inference workflows",
    data: "FOCUS 02 — Data-driven solutions, analysis & optimization logic",
    web: "FOCUS 03 — Full-stack development, REST APIs & thoughtful UI"
  };

  /* --------------------------------------------------------------------------
     Dynamic Year
     -------------------------------------------------------------------------- */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* --------------------------------------------------------------------------
     Theme Toggle (Light / Dark)
     -------------------------------------------------------------------------- */
  const themeToggle = document.getElementById("theme-toggle");
  const root = document.documentElement;

  function applyTheme(theme) {
    const isDark = theme === "dark";
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
      );
    }
    try {
      localStorage.setItem("ss-theme", theme);
    } catch (err) {
      /* Ignore storage quota/privacy restrictions */
    }
  }

  if (themeToggle) {
    const initialTheme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    applyTheme(initialTheme);

    themeToggle.addEventListener("click", () => {
      const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });
  }

  /* --------------------------------------------------------------------------
     Sticky Header State & Scroll Progress Bar
     -------------------------------------------------------------------------- */
  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress");
  let scrollTicking = false;

  function updateScrollUI() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 12);
    }
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
      progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }
    scrollTicking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );
  updateScrollUI();

  /* --------------------------------------------------------------------------
     Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function setMenuOpen(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileMenu.hidden = !open;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 820) {
        setMenuOpen(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Active Section Navigation Highlighting
     -------------------------------------------------------------------------- */
  const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link"));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("data-nav");
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const visibleRatios = new Map();
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        });
        let bestId = null;
        let bestRatio = -1;
        visibleRatios.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });
        if (bestId) {
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("data-nav") === bestId);
          });
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0, 0.15, 0.35, 0.6]
      }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  /* --------------------------------------------------------------------------
     Hero Identity Plate Interactive Focus Nodes
     -------------------------------------------------------------------------- */
  const focusChips = Array.from(document.querySelectorAll(".plate-chip"));
  const diagramNodes = Array.from(document.querySelectorAll(".diagram-node"));
  const plateCaption = document.getElementById("plate-caption");

  function setFocusNode(key) {
    focusChips.forEach((chip) => {
      const isMatch = chip.getAttribute("data-focus-target") === key;
      chip.classList.toggle("is-active", isMatch);
      chip.setAttribute("aria-pressed", String(isMatch));
    });
    diagramNodes.forEach((node) => {
      node.classList.toggle("is-active", node.getAttribute("data-node") === key);
    });
    if (plateCaption && FOCUS_NOTES[key]) {
      plateCaption.textContent = FOCUS_NOTES[key];
    }
  }

  focusChips.forEach((chip) => {
    const key = chip.getAttribute("data-focus-target");
    if (!key) return;
    chip.addEventListener("click", () => setFocusNode(key));
    chip.addEventListener("mouseenter", () => setFocusNode(key));
  });

  /* --------------------------------------------------------------------------
     Project Domain Filter
     -------------------------------------------------------------------------- */
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      projectCards.forEach((card) => {
        const cats = (card.getAttribute("data-categories") || "").split(/\s+/);
        const visible = filter === "all" || cats.includes(filter);
        card.hidden = !visible;
        if (visible) {
          card.classList.add("is-visible");
        }
      });
    });
  });

  /* --------------------------------------------------------------------------
     Accessible Project Case-Study Dialog
     -------------------------------------------------------------------------- */
  const dialog = document.getElementById("project-dialog");
  const dialogClose = document.getElementById("dialog-close");
  const dialogPrev = document.getElementById("dialog-prev");
  const dialogNext = document.getElementById("dialog-next");
  const dialogIndex = document.getElementById("dialog-index");
  const dialogFigure = document.getElementById("dialog-figure");
  const dialogCategory = document.getElementById("dialog-category");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogSummary = document.getElementById("dialog-summary");
  const dialogDetails = document.getElementById("dialog-details");
  const dialogHighlights = document.getElementById("dialog-highlights");
  const dialogStack = document.getElementById("dialog-stack");

  let activeProjectIndex = 0;
  let lastTriggerEl = null;

  function populateDialog(index) {
    const project = PROJECTS[index];
    if (!project) return;

    activeProjectIndex = index;
    dialogIndex.textContent = project.index;
    dialogCategory.textContent = project.category;
    dialogTitle.textContent = project.title;
    dialogSummary.textContent = project.summary;
    dialogDetails.textContent = project.details;

    // Clone the card's schematic SVG so it stays consistent with zero duplication
    dialogFigure.innerHTML = "";
    const sourceCard = document.querySelector('[data-project-id="' + project.id + '"]');
    if (sourceCard) {
      const svg = sourceCard.querySelector(".schematic-svg");
      if (svg) {
        const clone = svg.cloneNode(true);
        clone.removeAttribute("role");
        clone.setAttribute("aria-hidden", "true");
        dialogFigure.appendChild(clone);
      }
    }

    dialogHighlights.innerHTML = "";
    project.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      dialogHighlights.appendChild(li);
    });

    dialogStack.innerHTML = "";
    project.stack.forEach((tech) => {
      const li = document.createElement("li");
      li.textContent = tech;
      dialogStack.appendChild(li);
    });

    const content = dialog.querySelector(".dialog-content");
    if (content) content.scrollTop = 0;
  }

  function openProjectDialog(projectId, triggerEl) {
    if (!dialog) return;
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    if (idx === -1) return;

    lastTriggerEl = triggerEl || document.activeElement;
    populateDialog(idx);

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    if (dialogClose) dialogClose.focus();
  }

  function closeProjectDialog() {
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  }

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectDialog(btn.getAttribute("data-open-project"), btn);
    });
  });

  if (dialog) {
    if (dialogClose) {
      dialogClose.addEventListener("click", closeProjectDialog);
    }

    if (dialogPrev) {
      dialogPrev.addEventListener("click", () => {
        const prevIdx = (activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
        populateDialog(prevIdx);
      });
    }

    if (dialogNext) {
      dialogNext.addEventListener("click", () => {
        const nextIdx = (activeProjectIndex + 1) % PROJECTS.length;
        populateDialog(nextIdx);
      });
    }

    // Close when clicking the backdrop outside the dialog shell
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        closeProjectDialog();
      }
    });

    // Restore focus cleanly when closed via Esc or button
    dialog.addEventListener("close", () => {
      if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
        lastTriggerEl.focus();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Copy Email Interaction (with accessible fallback)
     -------------------------------------------------------------------------- */
  const copyBtn = document.getElementById("copy-email-btn");
  const copyLabel = document.getElementById("copy-email-label");
  const copyFeedback = document.getElementById("copy-feedback");
  let resetTimer = null;

  function fallbackCopyText(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "sahushashwat75@gmail.com";
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch (err) {
          copied = fallbackCopyText(email);
        }
      } else {
        copied = fallbackCopyText(email);
      }

      if (resetTimer) window.clearTimeout(resetTimer);

      if (copied) {
        if (copyLabel) copyLabel.textContent = "Email copied";
        if (copyFeedback) copyFeedback.textContent = "Copied " + email + " to clipboard.";
      } else {
        if (copyLabel) copyLabel.textContent = "Copy unavailable";
        if (copyFeedback) copyFeedback.textContent = "Please copy manually: " + email;
      }

      resetTimer = window.setTimeout(() => {
        if (copyLabel) copyLabel.textContent = "Copy email";
        if (copyFeedback) copyFeedback.textContent = "";
      }, 3200);
    });
  }

  /* --------------------------------------------------------------------------
     Subtle Scroll Reveal (Progressive Enhancement)
     -------------------------------------------------------------------------- */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -36px 0px"
      }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }
})();
