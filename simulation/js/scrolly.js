/* Scrollytelling helpers: step cards drive a sticky stage as they cross a trigger line. */

/**
 * Keep active the last step card whose top has passed the trigger line, and call onStep(index) when it changes.
 * The line is the middle of the viewport, or lower on narrow screens where the stage sticks to the top.
 * Reading positions on every scroll also handles jumps and fast flings. The first update waits a frame, after the router scrolls to the top.
 * Returns a function that stops watching.
 */
App.scrolly = function (steps, onStep) {
  const narrow = matchMedia('(max-width: 900px)');
  let current = -1;
  const update = () => {
    const line = innerHeight * (narrow.matches ? 0.75 : 0.5);
    const i = Math.max(0, steps.findLastIndex(s => s.getBoundingClientRect().top < line));
    if (i === current) return;
    current = i;
    steps.forEach((s, k) => s.classList.toggle('active', k === i));
    onStep(i);
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  const first = requestAnimationFrame(update);
  return () => {
    cancelAnimationFrame(first);
    removeEventListener('scroll', update);
    removeEventListener('resize', update);
  };
};

/** Call onSeen once, when el first scrolls into view. Returns a function that stops watching. */
App.onSeen = function (el, onSeen) {
  const io = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    io.disconnect();
    onSeen();
  });
  io.observe(el);
  return () => io.disconnect();
};
