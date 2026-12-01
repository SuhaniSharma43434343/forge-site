// Starts loading a section's lazy images well before the section is reached (about one and a half screens
// early), so large screenshots inside transformed or script-opened frames are painted by the time a visitor
// (or the review capture) arrives, while the first screen's load stays light (visual review, 2026-11-16:
// empty screens in "One brief, four films" and the approach chart).
export function warmImages(section, margin = '150% 0px') {
  if (!section) return;
  const go = () => section.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
  if (!('IntersectionObserver' in window)) return go();
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting || e.boundingClientRect.top < 0)) { go(); io.disconnect(); }
  }, { rootMargin: margin });
  io.observe(section);
}
