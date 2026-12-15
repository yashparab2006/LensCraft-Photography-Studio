(() => {
  const exhibitImg = document.getElementById("exhibitImg");
  const exhibitTitle = document.getElementById("exhibitTitle");
  const exhibitMeta = document.getElementById("exhibitMeta");
  const prevBtn = document.getElementById("exhibitPrev");
  const nextBtn = document.getElementById("exhibitNext");

  if (!exhibitImg || !exhibitTitle || !exhibitMeta || !prevBtn || !nextBtn) return;

  const exhibits = [
    {
      title: "Shadows & Golden Hour",
      meta: "Annual Winter Showcase • Dec 15 – Jan 20",
      src: "images/featured-exhibit.jpg",
      filterClass: "",
    },
    {
      title: "Warm Studio Portraits",
      meta: "Natural Light Series • Jan 25 – Feb 18",
      src: "images/studio-silence.jpg",
      filterClass: "portrait_focus",
    },
    {
      title: "Midnight Rain & Neon",
      meta: "Urban Street Retrospective • Mar 02 – Mar 28",
      src: "images/neon-rain.jpg",
      filterClass: "",
    },
    {
      title: "Monochrome Horizons",
      meta: "Silver Gelatin Collection • Apr 10 – May 05",
      src: "images/monochrome-ridge.jpg",
      filterClass: "filter_bw",
    },
  ];

  let current = 0;

  function renderExhibit(index) {
    current = (index + exhibits.length) % exhibits.length;
    const item = exhibits[current];
    exhibitImg.src = item.src;
    exhibitTitle.textContent = item.title;
    exhibitMeta.textContent = item.meta;
    exhibitImg.className = item.filterClass;
  }

  prevBtn.addEventListener("click", () => renderExhibit(current - 1));
  nextBtn.addEventListener("click", () => renderExhibit(current + 1));
})();
