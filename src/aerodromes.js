(() => {
  "use strict";

  // Render the playable layout without starting a simulation or opening a career.
  for (const canvas of document.querySelectorAll(".aerodrome-map canvas[data-icao]")) {
    const airport = AirstryAirports.loadAirport(canvas.dataset.icao);
    // Keep the runway numbers visible on phones and frame the wider airfield on desktop.
    const map = new AirstryMap(canvas, {
      getInsets(width) {
        const side = Math.max(30, width * 0.075);
        return { left: side, right: side };
      }
    });
    const state = { airport, flights: [] };
    const theme = document.documentElement.dataset.theme;
    const observer = new ResizeObserver(() => {
      map.render(state, null, { theme, chartStyle: true, reducedMotion: true });
    });
    observer.observe(canvas);
  }
})();
