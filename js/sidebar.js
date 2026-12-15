(() => {
  const sidebarToggle = document.getElementById("check");
  const sidebar = document.querySelector(".sidebar_menu");
  const openBtn = document.querySelector(".btn_one");

  if (!sidebarToggle || !sidebar || !openBtn) return;

  // Close sidebar when clicking outside
  document.addEventListener("click", (event) => {
    if (!sidebarToggle.checked) return;
    if (event.target === sidebarToggle) return;
    const clickedInsideSidebar = sidebar.contains(event.target);
    const clickedOpenBtn = openBtn.contains(event.target);
    if (!clickedInsideSidebar && !clickedOpenBtn) {
      sidebarToggle.checked = false;
    }
  });

  // Close sidebar after clicking a navigation link
  document.querySelectorAll(".sidebar_menu .menu a").forEach((link) => {
    link.addEventListener("click", () => {
      sidebarToggle.checked = false;
    });
  });

  // Close sidebar on Escape when lightbox is not open
  document.addEventListener("keydown", (event) => {
    const lightbox = document.getElementById("lightbox");
    const isLightboxOpen = lightbox && lightbox.classList.contains("open");
    if (event.key === "Escape" && !isLightboxOpen && sidebarToggle.checked) {
      sidebarToggle.checked = false;
    }
  });
})();
