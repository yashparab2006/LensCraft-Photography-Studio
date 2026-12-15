(() => {
  // Events RSVP buttons
  document.querySelectorAll(".rsvp_btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const reserved = btn.classList.toggle("selected");
      btn.textContent = reserved ? "Reserved ✓" : "RSVP Spot";
      const cardTitle = btn.closest(".glass_card")?.querySelector("h4")?.textContent || "Event";
      if (window.showToast) {
        window.showToast(reserved ? `Spot reserved for ${cardTitle}` : `Reservation canceled for ${cardTitle}`);
      }
    });
  });

  // Feedback & Inquiry form submission
  const feedbackForm = document.getElementById("feedback");
  const formStatus = document.getElementById("formStatus");

  if (feedbackForm && formStatus) {
    feedbackForm.addEventListener("submit", (event) => {
      event.preventDefault();
      formStatus.textContent = "Thank you! Your message has been received.";
      if (window.showToast) window.showToast("Feedback sent! Thank you.");
      feedbackForm.reset();
    });
  }

  // Print Room Wall Preview Modal
  const previewWallBtn = document.getElementById("previewWallBtn");
  const wallPreviewModal = document.getElementById("wallPreviewModal");
  const wallPreviewClose = document.getElementById("wallPreviewClose");
  const wallFrame = document.getElementById("wallFrame");
  const wallPreviewImg = document.getElementById("wallPreviewImg");
  const wallFrameBtns = document.querySelectorAll(".wall_frame_btn");
  const wallThumbBtns = document.querySelectorAll(".wall_thumb_btn");
  const wallAddToBagBtn = document.getElementById("wallAddToBagBtn");

  function closeWallModal() {
    if (!wallPreviewModal) return;
    wallPreviewModal.classList.remove("open");
    wallPreviewModal.setAttribute("aria-hidden", "true");
  }

  if (previewWallBtn && wallPreviewModal) {
    previewWallBtn.addEventListener("click", () => {
      wallPreviewModal.classList.add("open");
      wallPreviewModal.setAttribute("aria-hidden", "false");
    });
  }

  if (wallPreviewClose) {
    wallPreviewClose.addEventListener("click", closeWallModal);
  }

  if (wallPreviewModal) {
    wallPreviewModal.addEventListener("click", (event) => {
      if (event.target === wallPreviewModal) closeWallModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && wallPreviewModal?.classList.contains("open")) {
      closeWallModal();
    }
  });

  if (wallFrame) {
    wallFrameBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        wallFrameBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        wallFrame.className = `wall_frame ${btn.dataset.frame}`;
      });
    });
  }

  if (wallPreviewImg) {
    wallThumbBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        wallThumbBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        wallPreviewImg.src = btn.dataset.src;
        wallPreviewImg.alt = `${btn.dataset.title || "Framed"} print preview`;
      });
    });
  }

  if (wallAddToBagBtn) {
    wallAddToBagBtn.addEventListener("click", () => {
      const museumBtn = document.querySelector('.store_btn[data-id="museum-matte"]');
      if (museumBtn) museumBtn.click();
      closeWallModal();
    });
  }

  // Interactive Studio Map (Leaflet + OpenStreetMap)
  const studioMapEl = document.getElementById("studioMap");
  if (studioMapEl && window.L) {
    const studioCoords = [18.9281, 72.8321];
    const map = window.L.map(studioMapEl, {
      scrollWheelZoom: false,
      attributionControl: true,
    }).setView(studioCoords, 15);

    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
      maxZoom: 19,
    }).addTo(map);

    window.L.marker(studioCoords)
      .addTo(map)
      .bindPopup("<strong>LensCraft Studio</strong><br/>Studio 4B, Heritage Arts District");
  }
})();
