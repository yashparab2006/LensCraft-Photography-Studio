(() => {
  // Active Sidebar Link Highlight (Scroll Spy)
  const navLinks = document.querySelectorAll('.sidebar_menu .menu a[href^="#"]');
  const observedSections = [];

  navLinks.forEach((link) => {
    const id = link.getAttribute("href").slice(1);
    const target = document.getElementById(id);
    if (target) {
      observedSections.push({ link, target });
    }
  });

  if (observedSections.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((l) => l.parentElement.classList.remove("active_nav"));
          const match = observedSections.find((item) => item.target === entry.target);
          if (match) {
            match.link.parentElement.classList.add("active_nav");
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    observedSections.forEach((item) => observer.observe(item.target));
  }

  // Keyboard Shortcuts Modal & Global Hotkeys
  const shortcutsModal = document.getElementById("shortcutsModal");
  const shortcutsClose = document.getElementById("shortcutsClose");
  const shortcutsLink = document.getElementById("shortcutsLink");
  const sidebarToggle = document.getElementById("check");
  const tintToggle = document.getElementById("tintToggle");
  const bagToggle = document.getElementById("bagToggle");
  const cartDrawer = document.getElementById("cartDrawer");

  function openShortcuts() {
    if (!shortcutsModal) return;
    shortcutsModal.classList.add("open");
    shortcutsModal.setAttribute("aria-hidden", "false");
  }

  function closeShortcuts() {
    if (!shortcutsModal) return;
    shortcutsModal.classList.remove("open");
    shortcutsModal.setAttribute("aria-hidden", "true");
  }

  if (shortcutsLink) {
    shortcutsLink.addEventListener("click", (event) => {
      event.preventDefault();
      openShortcuts();
    });
  }

  if (shortcutsClose) {
    shortcutsClose.addEventListener("click", closeShortcuts);
  }

  if (shortcutsModal) {
    shortcutsModal.addEventListener("click", (event) => {
      if (event.target === shortcutsModal) closeShortcuts();
    });
  }

  document.addEventListener("keydown", (event) => {
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    if (event.key === "Escape" && shortcutsModal && shortcutsModal.classList.contains("open")) {
      closeShortcuts();
      return;
    }

    if (event.key === "?") {
      if (shortcutsModal && shortcutsModal.classList.contains("open")) {
        closeShortcuts();
      } else {
        openShortcuts();
      }
    } else if (event.key.toLowerCase() === "m" && sidebarToggle) {
      sidebarToggle.checked = !sidebarToggle.checked;
    } else if (event.key.toLowerCase() === "t" && tintToggle) {
      tintToggle.click();
    } else if (event.key.toLowerCase() === "b") {
      if (cartDrawer && cartDrawer.classList.contains("open")) {
        const cartClose = document.getElementById("cartClose");
        if (cartClose) cartClose.click();
      } else if (bagToggle) {
        bagToggle.click();
      }
    }
  });
})();
