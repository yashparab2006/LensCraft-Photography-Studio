(() => {
  const mainBox = document.querySelector(".main_box");
  const tintToggle = document.getElementById("tintToggle");
  const tintLabel = document.getElementById("tintLabel");

  if (!mainBox || !tintToggle || !tintLabel) return;

  const moods = [
    { className: "", label: "Mood: Classic" },
    { className: "mood_warm", label: "Mood: Warm" },
    { className: "mood_cool", label: "Mood: Cool" },
    { className: "mood_contrast", label: "Mood: Contrast" },
  ];
  let moodIndex = 0;

  tintToggle.addEventListener("click", () => {
    if (moods[moodIndex].className) {
      mainBox.classList.remove(moods[moodIndex].className);
    }
    moodIndex = (moodIndex + 1) % moods.length;
    if (moods[moodIndex].className) {
      mainBox.classList.add(moods[moodIndex].className);
    }
    tintLabel.textContent = moods[moodIndex].label;
    if (window.showToast) window.showToast(`Switched to ${moods[moodIndex].label}`);
  });
})();
