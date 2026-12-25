/** Runs `callback` at most once per frame while the page scrolls or resizes. Returns a cleanup function. */
export function onScrollFrame(callback: () => void): () => void {
  let frame = 0;
  const run = () => {
    frame = 0;
    callback();
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(run);
  };

  schedule();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}
