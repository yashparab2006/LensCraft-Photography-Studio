(() => {
  const compareRange = document.getElementById("compareRange");
  const compareBeforeWrap = document.getElementById("compareBeforeWrap");
  const compareDivider = document.getElementById("compareDivider");
  const compareAfterImg = document.getElementById("compareAfterImg");
  const compareBeforeImg = document.getElementById("compareBeforeImg");
  const compareGradedTag = document.getElementById("compareGradedTag");
  const presetButtons = document.querySelectorAll(".preset_btn");
  const compareUpload = document.getElementById("compareUpload");

  if (!compareRange || !compareBeforeWrap || !compareDivider) return;

  const PRESETS = {
    cinematic: "contrast(1.18) saturate(1.28) brightness(1.02)",
    warm: "sepia(0.24) saturate(1.35) contrast(1.12) brightness(1.04)",
    teal: "hue-rotate(15deg) saturate(1.2) contrast(1.22) brightness(0.94)",
    matte: "contrast(0.95) saturate(0.88) brightness(1.06) sepia(0.12)",
    bw: "grayscale(1) contrast(1.3) brightness(1.02)",
  };

  compareRange.addEventListener("input", () => {
    const value = compareRange.value;
    compareBeforeWrap.style.clipPath = `inset(0 ${100 - value}% 0 0)`;
    compareDivider.style.left = `${value}%`;
  });

  presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const key = btn.dataset.preset;
      if (compareAfterImg && PRESETS[key]) {
        compareAfterImg.style.filter = PRESETS[key];
      }
      if (compareGradedTag) {
        compareGradedTag.textContent = btn.dataset.label || "Color Graded";
      }
    });
  });

  if (compareUpload && compareAfterImg && compareBeforeImg) {
    compareUpload.addEventListener("change", () => {
      const file = compareUpload.files?.[0];
      if (!file) return;
      const objectUrl = URL.createObjectURL(file);
      compareAfterImg.src = objectUrl;
      compareBeforeImg.src = objectUrl;
      if (window.showToast) {
        window.showToast(`Loaded "${file.name}" for grade preview`);
      }
    });
  }
})();
