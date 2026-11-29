"use strict";
(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const video = document.getElementById("cinema-video");
  if (!video) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  function updatePlayback() {
    if (reducedMotion.matches) {
      video.pause();
      if (video.currentTime > 0) video.currentTime = 0;
      return;
    }
    video.play().catch(() => {
      // Il browser può bloccare la riproduzione automatica.
    });
  }

  reducedMotion.addEventListener("change", updatePlayback);
  updatePlayback();
})();
