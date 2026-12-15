(() => {
  const filterButtons = document.querySelectorAll(".filter_pills .filter_btn");
  let photoCards = Array.from(document.querySelectorAll(".photo_card"));
  const likesCountEl = document.getElementById("likesCount");
  const likesFilterBtn = document.getElementById("likesFilterBtn");
  const gallerySearch = document.getElementById("gallerySearch");
  const photoGrid = document.querySelector(".gallery_full_grid");
  const layoutButtons = document.querySelectorAll(".layout_btn");
  const loadCommonsBtn = document.getElementById("loadCommonsBtn");
  const STORAGE_KEY = "lenscraft_liked_photos";
  let currentFilter = "all";
  let searchTerm = "";

  let likedIds = [];
  try {
    likedIds = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    likedIds = [];
  }

  function syncLikesUI() {
    photoCards.forEach((card) => {
      const id = card.dataset.id;
      const btn = card.querySelector(".like_btn");
      if (!btn || !id) return;
      const isLiked = likedIds.includes(id);
      btn.classList.toggle("liked", isLiked);
      btn.innerHTML = isLiked
        ? '<i class="fa-solid fa-heart"></i>'
        : '<i class="fa-regular fa-heart"></i>';
    });
    if (likesCountEl) {
      likesCountEl.textContent = String(likedIds.length);
    }
    applyGalleryFilters();
  }

  function applyGalleryFilters() {
    photoCards.forEach((card) => {
      const id = card.dataset.id;
      const matchesCategory =
        currentFilter === "all" ||
        (currentFilter === "saved" ? likedIds.includes(id) : card.dataset.category === currentFilter);
      const haystack = `${card.dataset.title || ""} ${card.dataset.category || ""} ${card.dataset.exif || ""}`.toLowerCase();
      const matchesSearch = !searchTerm || haystack.includes(searchTerm);
      card.classList.toggle("hidden", !(matchesCategory && matchesSearch));
    });
  }

  function bindCardEvents(card) {
    const btn = card.querySelector(".like_btn");
    const id = card.dataset.id;
    if (btn && id) {
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        if (likedIds.includes(id)) {
          likedIds = likedIds.filter((item) => item !== id);
          if (window.showToast) window.showToast(`Removed "${card.dataset.title}" from favorites`);
        } else {
          likedIds.push(id);
          if (window.showToast) window.showToast(`Saved "${card.dataset.title}" to favorites`);
        }
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(likedIds));
        } catch {
          // Ignore storage quota errors
        }
        syncLikesUI();
      });
    }

    card.addEventListener("click", (event) => {
      if (event.target.closest(".like_btn")) return;
      if (!lightbox || !lightboxImg) return;
      const visible = getVisibleCards();
      const idx = visible.indexOf(card);
      showPhotoAt(idx >= 0 ? idx : 0);
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  }

  photoCards.forEach(bindCardEvents);

  syncLikesUI();

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxExif = document.getElementById("lightboxExif");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxZoom = document.getElementById("lightboxZoom");
  const lightboxPlay = document.getElementById("lightboxPlay");
  const lightboxFullscreen = document.getElementById("lightboxFullscreen");
  const lightboxOrderPrint = document.getElementById("lightboxOrderPrint");
  const lightboxContent = document.getElementById("lightboxContent");
  const lightboxProgressBar = document.getElementById("lightboxProgressBar");

  let activeIndex = 0;
  let slideshowTimer = null;

  // Category filtering for Recent Frames
  function setActiveFilter(filterValue) {
    currentFilter = filterValue;
    filterButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === filterValue);
    });
    applyGalleryFilters();
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setActiveFilter(button.dataset.filter);
    });
  });

  if (likesFilterBtn) {
    likesFilterBtn.addEventListener("click", () => {
      setActiveFilter(currentFilter === "saved" ? "all" : "saved");
    });
  }

  if (gallerySearch) {
    gallerySearch.addEventListener("input", () => {
      searchTerm = gallerySearch.value.trim().toLowerCase();
      applyGalleryFilters();
    });
  }

  if (photoGrid && layoutButtons.length) {
    layoutButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        layoutButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        photoGrid.classList.toggle("masonry_mode", btn.dataset.layout === "masonry");
      });
    });
  }

  if (!lightbox || !lightboxImg || !lightboxTitle || !lightboxExif || !lightboxClose) return;

  function getVisibleCards() {
    return Array.from(photoCards).filter((card) => !card.classList.contains("hidden"));
  }

  function resetZoom() {
    lightboxImg.classList.remove("zoomed");
    if (lightboxZoom) {
      lightboxZoom.innerHTML = '<i class="fa-solid fa-magnifying-glass-plus"></i> Zoom';
    }
  }

  function showPhotoAt(index) {
    const visible = getVisibleCards();
    if (!visible.length) return;
    activeIndex = (index + visible.length) % visible.length;
    const card = visible[activeIndex];
    const img = card.querySelector("img");

    resetZoom();
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxImg.className = img.className;
    lightboxTitle.textContent = card.dataset.title || "";
    lightboxExif.textContent = card.dataset.exif || "";
  }

  function stopSlideshow() {
    if (slideshowTimer) {
      clearInterval(slideshowTimer);
      slideshowTimer = null;
    }
    if (lightboxPlay) {
      lightboxPlay.innerHTML = '<i class="fa-solid fa-play"></i> Slideshow';
    }
    if (lightboxProgressBar) {
      lightboxProgressBar.classList.remove("animating");
      lightboxProgressBar.style.width = "0%";
    }
  }

  function triggerProgressAnimation() {
    if (!lightboxProgressBar) return;
    lightboxProgressBar.classList.remove("animating");
    lightboxProgressBar.style.width = "0%";
    void lightboxProgressBar.offsetWidth;
    lightboxProgressBar.classList.add("animating");
  }

  function startSlideshow() {
    stopSlideshow();
    if (lightboxPlay) {
      lightboxPlay.innerHTML = '<i class="fa-solid fa-pause"></i> Pause';
    }
    triggerProgressAnimation();
    slideshowTimer = setInterval(() => {
      showPhotoAt(activeIndex + 1);
      triggerProgressAnimation();
    }, 3500);
  }

  function closeLightbox() {
    stopSlideshow();
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    resetZoom();
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  if (loadCommonsBtn && photoGrid) {
    loadCommonsBtn.addEventListener("click", async () => {
      loadCommonsBtn.disabled = true;
      loadCommonsBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Loading...';
      try {
        const apiUrl =
          "https://commons.wikimedia.org/w/api.php?action=query&generator=categorymembers&gcmtitle=Category:Featured_pictures_of_landscapes&gcmtype=file&gcmlimit=10&prop=imageinfo&iiprop=url|mime&iiurlwidth=900&format=json&origin=*";
        const res = await fetch(apiUrl);
        if (!res.ok) throw new Error("Commons API error");
        const data = await res.json();
        const pages = Object.values(data.query?.pages || {}).filter(
          (p) => p.imageinfo?.[0]?.mime?.match(/image\/(jpeg|png)/) && p.imageinfo?.[0]?.thumburl
        );

        let added = 0;
        pages.slice(0, 3).forEach((page) => {
          const cleanTitle = (page.title || "Featured Landscape")
            .replace(/^File:/, "")
            .replace(/\.[^.]+$/, "")
            .replace(/[_-]+/g, " ")
            .slice(0, 34);
          const id = `commons-${page.pageid}`;
          if (document.querySelector(`.photo_card[data-id="${id}"]`)) return;

          const article = document.createElement("article");
          article.className = "photo_card";
          article.dataset.id = id;
          article.dataset.category = "landscape";
          article.dataset.title = cleanTitle;
          article.dataset.exif = "Wikimedia Commons • Featured Archive";
          article.innerHTML = `
            <img src="${page.imageinfo[0].thumburl}" alt="${cleanTitle}" loading="lazy" />
            <button class="like_btn" type="button" aria-label="Save to favorites"><i class="fa-regular fa-heart"></i></button>
            <span class="exif_tooltip">Commons Archive</span>
            <div class="card_overlay">
              <span>Landscape</span>
              <h4>${cleanTitle}</h4>
            </div>
          `;
          photoGrid.appendChild(article);
          photoCards.push(article);
          bindCardEvents(article);
          added += 1;
        });

        syncLikesUI();
        if (window.showToast) {
          window.showToast(added ? `Loaded ${added} new frames from Wikimedia Commons` : "All featured frames already loaded");
        }
        loadCommonsBtn.innerHTML = '<i class="fa-solid fa-check"></i> Loaded';
      } catch {
        loadCommonsBtn.disabled = false;
        loadCommonsBtn.innerHTML = '<i class="fa-solid fa-cloud-arrow-down"></i> Retry Load';
        if (window.showToast) window.showToast("Could not reach Wikimedia Commons");
      }
    });
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => showPhotoAt(activeIndex - 1));
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => showPhotoAt(activeIndex + 1));
  }

  function toggleZoom() {
    const isZoomed = lightboxImg.classList.toggle("zoomed");
    if (lightboxZoom) {
      lightboxZoom.innerHTML = isZoomed
        ? '<i class="fa-solid fa-magnifying-glass-minus"></i> Reset'
        : '<i class="fa-solid fa-magnifying-glass-plus"></i> Zoom';
    }
  }

  if (lightboxZoom) {
    lightboxZoom.addEventListener("click", toggleZoom);
  }
  lightboxImg.addEventListener("click", toggleZoom);

  if (lightboxPlay) {
    lightboxPlay.addEventListener("click", () => {
      if (slideshowTimer) {
        stopSlideshow();
      } else {
        startSlideshow();
      }
    });
  }

  if (lightboxFullscreen && lightboxContent) {
    lightboxFullscreen.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        lightboxContent.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });
  }

  if (lightboxOrderPrint && lightboxOrderPrint.tagName === "BUTTON") {
    lightboxOrderPrint.addEventListener("click", () => {
      const title = lightboxTitle.textContent || "Fine Art Print";
      const storeBtn = document.querySelector('.store_btn[data-id="museum-matte"]');
      if (storeBtn) {
        storeBtn.click();
        closeLightbox();
        if (window.showToast) window.showToast(`Added print for "${title}" to your bag`);
      }
    });
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("open")) return;
    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      showPhotoAt(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      showPhotoAt(activeIndex + 1);
    }
  });
})();
