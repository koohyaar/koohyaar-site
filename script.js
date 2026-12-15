// Progressive enhancement for KOOHYAAR quiet monograph + EPK
(function () {
  "use strict";

  // 1. Mobile navigation drawer toggle
  const toggleBtn = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");

  if (toggleBtn && nav) {
    const closeNav = () => {
      nav.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    };

    toggleBtn.addEventListener("click", () => {
      const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("is-open", !expanded);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });
  }

  // 2. Click-to-reveal Bandcamp player (lazy-loads iframe src on first click)
  document.querySelectorAll("[data-player-toggle]").forEach((btn) => {
    const targetId = btn.getAttribute("data-player-toggle");
    const slot = targetId ? document.getElementById(targetId) : null;
    if (!slot) return;

    btn.addEventListener("click", () => {
      const isOpen = !slot.hasAttribute("hidden");
      if (isOpen) {
        slot.setAttribute("hidden", "");
        btn.setAttribute("aria-expanded", "false");
        btn.textContent = "Listen";
      } else {
        const iframe = slot.querySelector("iframe[data-src]");
        if (iframe && !iframe.getAttribute("src")) {
          iframe.setAttribute("src", iframe.getAttribute("data-src"));
        }
        slot.removeAttribute("hidden");
        btn.setAttribute("aria-expanded", "true");
        btn.textContent = "Hide player";
      }
    });
  });

  // 3. One-click copy buttons (data-copy="literal" or data-copy-target="#selector")
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch (_) {
        // Fall back to execCommand when Clipboard API permission is restricted
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  document.querySelectorAll("[data-copy], [data-copy-target]").forEach((btn) => {
    const originalLabel = btn.textContent;
    let resetTimer = null;

    btn.addEventListener("click", async () => {
      let text = btn.getAttribute("data-copy") || "";
      const targetSelector = btn.getAttribute("data-copy-target");

      if (!text && targetSelector) {
        const target = document.querySelector(targetSelector);
        if (target) text = target.innerText.trim();
      }
      if (!text) return;

      try {
        await copyText(text);
        btn.classList.add("is-copied");
        btn.textContent = "Copied";
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          btn.classList.remove("is-copied");
          btn.textContent = originalLabel;
        }, 1800);
      } catch (_) {
        btn.textContent = "Copy failed";
      }
    });
  });

  // 4. Print button hook (EPK)
  document.querySelectorAll("[data-print]").forEach((btn) => {
    btn.addEventListener("click", () => window.print());
  });
})();
