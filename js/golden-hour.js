(() => {
  const goldenHourWindowEl = document.getElementById("goldenHourWindow");
  const sunriseTimeEl = document.getElementById("sunriseTime");
  const skyConditionEl = document.getElementById("skyCondition");
  const locationLabelEl = document.getElementById("shootLocationLabel");
  const useLocationBtn = document.getElementById("useMyLocationBtn");
  const ghCityForm = document.getElementById("ghCityForm");
  const ghCityInput = document.getElementById("ghCityInput");

  if (!goldenHourWindowEl || !sunriseTimeEl || !skyConditionEl) return;

  const WEATHER_CODES = {
    0: "Clear Sky",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Overcast",
    45: "Misty Fog",
    48: "Rime Fog",
    51: "Light Drizzle",
    61: "Light Rain",
    63: "Moderate Rain",
    80: "Rain Showers",
    95: "Thunderstorm",
  };

  function formatTime(isoString) {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return "--:--";
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  function formatGoldenWindow(sunsetIso) {
    const sunset = new Date(sunsetIso);
    if (Number.isNaN(sunset.getTime())) return "--:-- – --:--";
    const start = new Date(sunset.getTime() - 55 * 60 * 1000);
    const fmt = (d) => d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    return `${fmt(start)} – ${fmt(sunset)}`;
  }

  async function fetchConditions(lat, lon, label) {
    if (locationLabelEl) locationLabelEl.textContent = label;
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=sunrise,sunset&timezone=auto`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Weather API error");
      const data = await res.json();

      const sunrise = data.daily?.sunrise?.[0];
      const sunset = data.daily?.sunset?.[0];
      const temp = data.current?.temperature_2m;
      const code = data.current?.weather_code;

      sunriseTimeEl.textContent = sunrise ? formatTime(sunrise) : "--:--";
      goldenHourWindowEl.textContent = sunset ? formatGoldenWindow(sunset) : "--:--";
      const condition = WEATHER_CODES[code] || "Good Light";
      skyConditionEl.textContent =
        typeof temp === "number" ? `${Math.round(temp)}°C • ${condition}` : condition;
    } catch {
      sunriseTimeEl.textContent = "06:45 AM";
      goldenHourWindowEl.textContent = "05:15 PM – 06:10 PM";
      skyConditionEl.textContent = "Clear Light";
    }
  }

  // Default to Studio coordinates (Mumbai Heritage District)
  fetchConditions(19.076, 72.8777, "Studio Area");

  if (useLocationBtn && "geolocation" in navigator) {
    useLocationBtn.addEventListener("click", () => {
      useLocationBtn.disabled = true;
      useLocationBtn.textContent = "Locating...";
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          fetchConditions(pos.coords.latitude, pos.coords.longitude, "Your Location");
          useLocationBtn.innerHTML = '<i class="fa-solid fa-location-crosshairs"></i> Updated';
          useLocationBtn.disabled = false;
          if (window.showToast) window.showToast("Updated Golden Hour for your location");
        },
        () => {
          useLocationBtn.innerHTML = '<i class="fa-solid fa-location-crosshairs"></i> Use My Location';
          useLocationBtn.disabled = false;
          if (window.showToast) window.showToast("Using default studio coordinates");
        }
      );
    });
  }

  if (ghCityForm && ghCityInput) {
    ghCityForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const query = ghCityInput.value.trim();
      if (!query) return;
      try {
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=en&format=json`
        );
        if (!geoRes.ok) throw new Error("Geocoding failed");
        const geoData = await geoRes.json();
        const place = geoData.results?.[0];
        if (!place) {
          if (window.showToast) window.showToast(`City "${query}" not found`);
          return;
        }
        const label = place.country ? `${place.name}, ${place.country}` : place.name;
        await fetchConditions(place.latitude, place.longitude, label);
        if (window.showToast) window.showToast(`Updated light forecast for ${label}`);
      } catch {
        if (window.showToast) window.showToast("Could not look up city coordinates");
      }
    });
  }
})();
