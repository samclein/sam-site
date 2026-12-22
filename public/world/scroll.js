(() => {
  const game = document.querySelector("[data-game]");
  if (!game || !("IntersectionObserver" in window)) return;

  const stops = document.querySelectorAll("[data-stop]");
  const links = document.querySelectorAll(".chapter-nav a");
  const visible = new Map();

  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        if (isIntersecting) visible.set(target, intersectionRatio);
        else visible.delete(target);
      }

      let current;
      let largest = 0;
      for (const [stop, ratio] of visible) {
        if (ratio <= largest) continue;
        largest = ratio;
        current = stop;
      }

      if (!current || game.dataset.scene === current.id) return;
      document
        .getElementById(game.dataset.scene)
        ?.removeAttribute("data-active");
      current.dataset.active = "";
      game.dataset.scene = current.id;
      const section = current.dataset.nav ?? current.id;

      for (const link of links) {
        if (link.hash === `#${section}`)
          link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    },
    { threshold: [0, 0.25, 0.5, 0.75, 1] },
  );

  for (const stop of stops) observer.observe(stop);

  const map = document.querySelector(".atlantic");
  if (map) {
    const flight = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.65)
          map.setAttribute("data-in-view", "");
        else if (entry.intersectionRatio < 0.25)
          map.removeAttribute("data-in-view");
      },
      { threshold: [0.25, 0.65] },
    );
    flight.observe(map);
  }

  if (
    !CSS.supports(
      "(animation-timeline: scroll()) and (animation-range: 0% 100%)",
    ) ||
    !("ResizeObserver" in window)
  )
    return;

  const journey = game.closest(".journey");
  const platforms = Array.from(stops, (stop) => ({
    stop,
    player: stop.querySelector(".platform-player"),
  }));
  const motion = document.createElement("style");
  document.head.append(motion);

  function updateTravelPath() {
    const viewport = document.scrollingElement;
    const height = viewport.clientHeight;
    const distance = viewport.scrollHeight - height;
    if (distance <= 0) return;

    const bounds = journey.getBoundingClientRect();
    const points = platforms.map(({ stop, player }) => {
      const rect = player.getBoundingClientRect();
      return {
        stop,
        top: stop.getBoundingClientRect().top - bounds.top,
        x: rect.left + rect.width / 2 - bounds.left,
        y: rect.bottom - bounds.top,
      };
    });
    const percent = (value) => `${((100 * value) / distance).toFixed(5)}%`;
    const path = [];
    const running = ["0% { opacity: 0; }"];
    const airborne = ["0% { opacity: 0; }"];
    let arrival = 0;

    const position = (time, x, y) =>
      `${percent(time)} { transform: translate(${x.toFixed(2)}px, ${y.toFixed(
        2,
      )}px); }`;

    points.slice(0, -1).forEach((from, index) => {
      const to = points[index + 1];
      const landing = Math.min(to.y - height * 0.94, distance);
      // On taller stops the platform enters the viewport after the heading.
      const platformEntry = Math.max(from.top, from.y - height * 0.9);
      const span = Math.min(
        landing - platformEntry,
        (from.y - platformEntry) / 0.8,
      );
      const run = platformEntry + span * 0.57;
      const jump = platformEntry + span * 0.69;
      const direction = Math.sign(to.x - from.x) || 1;
      const edge =
        from.x +
        direction * Math.min(50, Math.max(22, Math.abs(to.x - from.x) * 0.33));
      const rise = Math.min(84, (to.y - from.y) * 0.13);

      from.stop.style.setProperty("--activity-start", percent(arrival));
      from.stop.style.setProperty("--activity-end", percent(run));
      path.push(position(run, from.x, from.y));
      for (const step of [0, 0.18, 0.38, 0.62, 0.82, 1]) {
        const x = edge + (to.x - edge) * step;
        const y =
          from.y +
          (to.y - from.y) * step ** 2 -
          Math.sin(Math.PI * step) * rise;
        path.push(position(jump + (landing - jump) * step, x, y));
      }
      running.push(
        `${percent(run)} { opacity: 1; scale: ${direction} 1; }`,
        `${percent(jump)} { opacity: 0; }`,
      );
      airborne.push(
        `${percent(jump)} { opacity: 1; scale: ${
          Math.sign(to.x - edge) || direction
        } 1; }`,
        `${percent(landing)} { opacity: 0; }`,
      );
      arrival = landing;
    });
    const cabin = points.at(-1).stop;
    cabin.style.setProperty("--activity-start", percent(arrival));
    cabin.style.setProperty("--activity-end", "100%");

    motion.textContent = `@keyframes travel-path { ${path.join("\n")} }
      @keyframes travel-run { ${running.join("\n")} 100% { opacity: 0; } }
      @keyframes travel-air { ${airborne.join("\n")} 100% { opacity: 0; } }`;
    journey.dataset.motionReady = "";
  }

  // Rebuild the compositor path when layout changes. Scrolling only updates the timeline.
  const layout = new ResizeObserver(updateTravelPath);
  for (const { stop } of platforms) layout.observe(stop);
  let resize;
  window.addEventListener("resize", () => {
    clearTimeout(resize);
    resize = setTimeout(updateTravelPath, 100);
  });
})();
