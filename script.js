(() => {
  const tuner = document.getElementById("tuner");
  if (!tuner) return;
  const frequency = document.getElementById("frequency");
  const signalState = document.getElementById("signal-state");
  const lock = document.getElementById("lock-indicator");
  const meter = document.getElementById("meter-fill");
  const transmission = document.getElementById("transmission");
  const tuneButton = document.getElementById("tune-button");
  const path = document.getElementById("missing-path");
  const target = 40.4;

  // Display the requested path safely; never parse a URL as HTML.
  path.textContent = window.location.pathname || "/unknown";

  function update() {
    const value = Number(tuner.value);
    const exact = Math.abs(value - target) < 0.001;
    frequency.textContent = value.toFixed(1);
    signalState.textContent = exact ? "CARRIER LOCKED" : "SEARCHING...";
    lock.textContent = exact ? "LOCKED" : "UNLOCKED";
    lock.classList.toggle("locked", exact);
    meter.style.width = exact ? "100%" : `${Math.max(8, 18 + (1 - Math.abs(value - target) / 2.2) * 45)}%`;
    transmission.hidden = !exact;
    tuneButton.textContent = exact ? "✓  SIGNAL RECOVERED" : "⌁  TUNE TO 40.4 MHz";
    if (exact) signalState.setAttribute("aria-label", "Carrier locked at 40.4 megahertz. Transmission recovered.");
  }

  tuner.addEventListener("input", update);
  tuneButton.addEventListener("click", () => {
    tuner.value = target.toFixed(1);
    update();
    transmission.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "nearest"
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.target === tuner || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft") tuner.value = Math.max(38, Number(tuner.value) - 0.1).toFixed(1);
    else if (event.key === "ArrowRight") tuner.value = Math.min(42, Number(tuner.value) + 0.1).toFixed(1);
    else return;
    update();
  });
  update();
})();