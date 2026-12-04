(function () {
  const banner = document.querySelector(".holiday-banner");
  if (!banner) return;

  window.setTimeout(() => {
    banner.classList.add("is-dismissed");
    banner.setAttribute("aria-hidden", "true");
  }, 7000);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  const layer = document.createElement("div");
  layer.className = "holiday-snow";
  layer.setAttribute("aria-hidden", "true");

  const flakeCount = window.matchMedia("(max-width: 640px)").matches ? 13 : 22;
  for (let index = 0; index < flakeCount; index += 1) {
    const flake = document.createElement("span");
    const duration = 14 + Math.random() * 16;
    flake.className = "holiday-snow__flake";
    flake.textContent = index % 3 === 0 ? "❄" : "•";
    flake.style.setProperty("--snow-left", `${Math.random() * 100}%`);
    flake.style.setProperty("--snow-size", `${index % 3 === 0 ? 11 + Math.random() * 7 : 4 + Math.random() * 4}px`);
    flake.style.setProperty("--snow-opacity", `${0.28 + Math.random() * 0.48}`);
    flake.style.setProperty("--snow-duration", `${duration}s`);
    flake.style.setProperty("--snow-delay", `${-Math.random() * duration}s`);
    flake.style.setProperty("--snow-drift", `${Math.round(Math.random() * 90 - 45)}px`);
    layer.appendChild(flake);
  }

  document.body.appendChild(layer);
})();
