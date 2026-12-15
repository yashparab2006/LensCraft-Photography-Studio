(() => {
  const form = document.getElementById("bookingForm");
  const sessionInputs = document.querySelectorAll('input[name="session"]');
  const addonChecks = document.querySelectorAll(".addon_check");
  const shootDate = document.getElementById("shootDate");
  const shootTime = document.getElementById("shootTime");
  const summarySession = document.getElementById("summarySession");
  const summarySchedule = document.getElementById("summarySchedule");
  const summaryAddons = document.getElementById("summaryAddons");
  const bookingTotal = document.getElementById("bookingTotal");
  const bookingStatus = document.getElementById("bookingStatus");

  if (!form || !bookingTotal) return;

  function updateSummary() {
    const selectedSession = document.querySelector('input[name="session"]:checked');
    const basePrice = selectedSession ? Number(selectedSession.value) : 0;
    const sessionLabel = selectedSession ? selectedSession.dataset.label : "None";

    const chosenAddons = [];
    let addonsPrice = 0;
    addonChecks.forEach((box) => {
      if (box.checked) {
        addonsPrice += Number(box.value);
        chosenAddons.push(box.dataset.label);
      }
    });

    if (summarySession) summarySession.textContent = sessionLabel;
    if (summarySchedule) {
      const dateStr = shootDate && shootDate.value ? shootDate.value : "Select a date";
      const timeStr = shootTime ? shootTime.value : "";
      summarySchedule.textContent = `${dateStr} • ${timeStr}`;
    }
    if (summaryAddons) {
      summaryAddons.textContent = chosenAddons.length ? chosenAddons.join(", ") : "None";
    }
    bookingTotal.textContent = `$${basePrice + addonsPrice}`;
  }

  sessionInputs.forEach((input) => input.addEventListener("change", updateSummary));
  addonChecks.forEach((box) => box.addEventListener("change", updateSummary));
  if (shootDate) shootDate.addEventListener("change", updateSummary);
  if (shootTime) shootTime.addEventListener("change", updateSummary);

  updateSummary();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const clientName = document.getElementById("clientName")?.value || "there";
    if (bookingStatus) {
      bookingStatus.textContent = `Request received for ${clientName}! Confirmation sent by email.`;
    }
    if (window.showToast) {
      window.showToast("Shoot request submitted!");
    }
    form.reset();
    updateSummary();
  });
})();
