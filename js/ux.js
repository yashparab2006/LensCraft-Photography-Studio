(() => {
  const toastContainer = document.getElementById("toastContainer");
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  // Toast Notifications
  window.showToast = (message) => {
    if (!toastContainer || !message) return;
    const toast = document.createElement("div");
    toast.className = "toast_item";
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>${message}</span>`;
    toastContainer.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add("show");
    });

    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 300);
    }, 2600);
  };

  // Top Logo: return to top smoothly if already on index.html
  const topLogo = document.querySelector(".top_logo");
  const topBar = document.querySelector(".top_bar");
  if (topLogo) {
    topLogo.addEventListener("click", (event) => {
      const path = window.location.pathname;
      const isHome = path.endsWith("index.html") || path.endsWith("/");
      if (isHome) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  // Sticky Top Bar Glass State on Scroll
  if (topBar) {
    const syncTopBar = () => {
      topBar.classList.toggle("scrolled", window.scrollY > 24);
    };
    syncTopBar();
    window.addEventListener("scroll", syncTopBar, { passive: true });
  }

  // Scroll-to-Top Floating Button
  if (scrollTopBtn) {
    window.addEventListener("scroll", () => {
      scrollTopBtn.classList.toggle("visible", window.scrollY > 360);
    });

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Scroll Reveal Animations
  const revealTargets = document.querySelectorAll(
    ".gallery_strip, .info_section, .contact_grid"
  );

  if (revealTargets.length) {
    revealTargets.forEach((el) => el.classList.add("reveal_item"));

    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12 }
      );
      revealTargets.forEach((el) => revealObserver.observe(el));
    } else {
      revealTargets.forEach((el) => el.classList.add("revealed"));
    }
  }
})();
