(() => {
  const filterBtns = document.querySelectorAll(".blog_filter");
  const blogCards = document.querySelectorAll(".blog_card");
  const modal = document.getElementById("articleModal");
  const titleEl = document.getElementById("articleTitle");
  const metaEl = document.getElementById("articleMeta");
  const bodyEl = document.getElementById("articleBody");
  const closeBtn = document.getElementById("articleClose");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.category;
      blogCards.forEach((card) => {
        const match = cat === "all" || card.dataset.category === cat;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  if (!modal || !titleEl || !metaEl || !bodyEl || !closeBtn) return;

  function closeArticle() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".read_article_btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".blog_card");
      if (!card) return;
      titleEl.textContent = card.dataset.title || "";
      metaEl.textContent = card.dataset.meta || "";
      bodyEl.textContent = card.dataset.body || "";
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  closeBtn.addEventListener("click", closeArticle);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeArticle();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeArticle();
    }
  });
})();
