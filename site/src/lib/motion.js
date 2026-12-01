// Shared motion for the Forge site (APP-03 scroll-driven 3D with APP-02 pinned chapters; design/motion-plan.json,
// intensity 1: a safelight and a projector, scrubbed to scroll, eased out, entrances under 700 ms, stamps
// under 400 ms). Three.js and GSAP are loaded by app02/cinematic.js, after LCP, on qualifying devices only.
// One small module, loaded once by the base layout, wires every behaviour from data attributes. Page
// islands (the Home reel, the demo, the waitlist form) import the helpers below instead of writing their
// own. GSAP, ScrollTrigger and Lenis are not here: app02/cinematic.js loads them after first paint,
// only on devices that qualify (pointer, no reduced motion), and only the pointer devices get Lenis.
// Only transform and opacity are animated; nothing loops, scroll is never hijacked, the page is never
// pinned except by the Home reel.
//
// Words are never hidden on first paint. Every word is plain text in the HTML. Under
// prefers-reduced-motion, on a weak device, or if script fails, the page is the same frames as a static
// stacked layout: every word fully visible, lines drawn in full, stamps already on their cards, marks
// passed at once, the reel counter at 7 of 7. Only a line reveal or a stamp BELOW the first screen is
// held back (data-armed) until it scrolls in.
//
// Markup contract (all optional; with no script everything is simply visible):
//   [data-motion="track-draw"]    a .frame-strip, .track or .rule: draws once when 20 per cent in view
//                                 (FrameStrip.astro also sets data-scrub-css: browsers with CSS scroll
//                                 timelines scrub it from CSS alone)
//   [data-motion="strike-draw"]   a .strike: the line draws once on entry (data-state="in")
//   [data-motion="reveal-lines"]  a heading whose children are <span data-line>: each line reveals in
//                                 turn, 60 ms apart, once, ease-out, under 700 ms (on the first screen
//                                 the lines slide, fully visible; below it they appear as it scrolls in)
//   [data-motion="footer-rise"]   the footer wordmark: rises 24 px into place once (Footer.astro)
//   [data-motion="credits-roll"]  the footer: the credits roll up 32 px once and stop (static on a phone)
//   video[data-inview-video]      footage plays only while in view, on wide fine-pointer screens
//   [data-skip-reel]              the pill's Skip the reel link, shown while a reel is pinned
//   [data-magnetic] [data-reveal] set by showcase/Interactions.astro (lean toward the pointer, scroll reveals)
//   [data-motion="stamp-drop"]    a .stamp (Stamp.astro sets it). data-stamp-on: view (default, once at
//                                 60 per cent in view) | manual (call stampDrop) | open (when its
//                                 .qa__row opens) | none. data-gate fills that frame mark on contact.
//                                 "form-stamp-land" is accepted as an alias.
//   [data-stamp-card]             the element that takes the 2 px shake on contact. Use a wrapper
//                                 around the .panel, never the .panel or .btn itself.
//   [data-motion="lamp-light"]    a .lamp (Lamp.astro) that fills, with data-gate filling that gate
//   [data-lamps]                  every frame mark row (Lamps.astro) follows the gate count, kept in
//                                 sessionStorage so it carries across pages; the nav row is one
//   [data-motion="gate-frame"][data-gate=n]  a gate frame on Features holding a .stamp: stamps as it
//                                 crosses the middle of the viewport, once. [data-rail-count] elements
//                                 show the count, 0 up to the total.
//   [data-motion="rail-stamp-on-reach"]  the pinned Home reel (see app02/cinematic.js for its markup)
//   [data-scrub]                  sets --p (0 to 1) on the element as it crosses the viewport, for the
//                                 countdown ring sweep and the frame counter; data-scrub="section" runs
//                                 from its top reaching the top of the viewport to its bottom reaching
//                                 the bottom. Under reduced motion --p is 1 (finished). Fires
//                                 "forge:scrub" on the element.
//   [data-motion="faq-open"]      a .qa list of .qa__row[data-open] with a .qa__q button
//                                 (aria-expanded, aria-controls) and a .qa__panel > .qa__inner
//   [data-motion="compare-switch-swap"] role=tablist of [role=tab] with aria-controls, panels in a
//                                 [data-compare-panels] holding [role=tabpanel] with [data-line]
//                                 children; .strike lines in the active panel draw
//   [data-motion="tape-strip-drag"] a .tape: mouse drag scrolls it, plates [data-plate] lift 3 px
//   [data-site-header] [data-menu-toggle] [data-menu-panel]  the navigation strip (see Header.astro)
//
// Helpers for islands: lightLamp, setLamps, getLamps, stampDrop, shake, onView, play, reducedMotion.
import { all, onView, reducedMotion, lightLamp, setLamps, getLamps, highestLamp, stampDrop, play, EASE } from './frames.js';
import { startCinematic } from './app02/cinematic.js';

export * from './frames.js';

// Backward compatibility stubs for legacy sections
export const slideIn = () => {};
export const slideOut = () => {};
export const pushBack = () => {};
export const printLines = () => {};

const root = document.documentElement;

/* Drawn lines, line reveals and the footer wordmark. */
function wireDraw() {
  const scrubbedByCss = typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline: view()');
  for (const el of all('[data-motion="track-draw"], [data-motion="strike-draw"]')) {
    if (reducedMotion()) el.dataset.state = 'in';
    else if (scrubbedByCss && el.hasAttribute('data-scrub-css')) el.dataset.state = 'in';
    else onView(el, (target) => (target.dataset.state = 'in'), { threshold: 0.2 });
  }
  // The footer credits roll up once and stop; static under reduced motion.
  for (const el of all('[data-motion="credits-roll"]')) {
    if (reducedMotion()) el.dataset.state = 'in';
    else onView(el, (target) => (target.dataset.state = 'in'), { threshold: 0.15 });
  }
  for (const el of all('[data-motion="footer-rise"]')) {
    if (reducedMotion()) el.dataset.state = 'in';
    else onView(el, (target) => (target.dataset.state = 'in'), { threshold: 0.2 });
  }
  const headings = all('[data-motion="reveal-lines"]');
  const onFirstScreen = new Map(headings.map((h) => [h, h.getBoundingClientRect().top < innerHeight * 0.9]));
  for (const heading of headings) {
    const lines = all(':scope > [data-line]', heading);
    lines.forEach((line, i) => line.style.setProperty('--i', String(i)));
    const show = () => lines.forEach((line) => (line.dataset.state = 'in'));
    if (reducedMotion()) show();
    else if (onFirstScreen.get(heading)) {
      // On the first screen every word is already visible: the lines only slide into place (transform
      // only, never opacity), 60 ms apart, ease-out, under 700 ms.
      show();
      lines.forEach((line, i) => play(line, [{ transform: 'translateY(0.35em)' }, { transform: 'translateY(0)' }], { duration: 560, delay: i * 60, easing: EASE.out, fill: 'backwards' }));
    } else {
      // Below the first screen the lines wait, unseen, until the heading scrolls in.
      lines.forEach((line) => line.setAttribute('data-armed', ''));
      onView(heading, show, { threshold: 0.2 });
    }
  }
}

/* Scroll progress as a custom property (the countdown ring, the frame counter). */
function wireScrub() {
  const items = all('[data-scrub]');
  if (!items.length) return;
  const set = (el, p) => {
    el.style.setProperty('--p', p.toFixed(4));
    el.dispatchEvent(new CustomEvent('forge:scrub', { detail: { progress: p } }));
  };
  if (reducedMotion()) return items.forEach((el) => set(el, 1));
  let pending = false;
  const update = () => {
    pending = false;
    for (const el of items) {
      const r = el.getBoundingClientRect();
      const span = el.dataset.scrub === 'section' ? r.height - innerHeight : r.height + innerHeight;
      const done = el.dataset.scrub === 'section' ? -r.top : innerHeight - r.top;
      set(el, span > 0 ? Math.min(1, Math.max(0, done / span)) : done > 0 ? 1 : 0);
    }
  };
  const request = () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  };
  update();
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
}

function wireStamps() {
  // Read every stamp's position before writing any attribute: interleaved reads and writes forced a
  // full layout of the page per stamp (hand fix, 2026-11-14, blocking time).
  const stamps = all('[data-motion="stamp-drop"], [data-motion="form-stamp-land"]');
  const below = new Map(stamps.map((el) => [el, el.getBoundingClientRect().top > innerHeight * 0.9]));
  for (const el of stamps) {
    const mode = el.dataset.stampOn ?? 'view';
    if (mode === 'none' || el.closest('[data-motion="rail-stamp-on-reach"]')) continue; // the reel stamps its own
    if (reducedMotion()) {
      // The stamp is already on, a static mark; its frame mark still fills when it is reached.
      el.dataset.state = 'done';
      const gate = Number(el.dataset.gate);
      if (mode === 'view' && gate) onView(el, () => lightLamp(gate, { animate: false }), { threshold: 0.6 });
    } else if (mode === 'view') {
      // A stamp below the first screen is held back (data-armed) until it lands; one already in view never is.
      if (below.get(el)) el.setAttribute('data-armed', '');
      onView(el, (target) => stampDrop(target), { threshold: 0.6 });
    }
  }
  // A stamp with on="open" lands the first time its question row opens.
  document.addEventListener('forge:open', (event) => {
    const stamp = event.target.querySelector?.('.stamp[data-stamp-on="open"]');
    if (stamp) stampDrop(stamp);
  });
}

function wireLamps() {
  setLamps(getLamps(), { animate: false });
  for (const el of all('[data-motion="lamp-light"]')) {
    onView(el, (target) => {
      const gate = Number(target.dataset.gate);
      if (gate) lightLamp(gate);
    }, { threshold: 0.6 });
  }
  // The corner slate label follows the count.
  const gateLabel = document.querySelector('[data-hud-gate]');
  const show = (count) => gateLabel && (gateLabel.textContent = `B${count}`);
  show(highestLamp());
  document.addEventListener('forge:lamps', (event) => show(event.detail.highest));
}

// Features: each gate frame stamps as it crosses the middle of the viewport, once. Scrolling back up
// never undoes a stamp; a frame scrolled past without crossing stamps at once, without motion.
function wireGateFrames() {
  const plates = all('[data-motion="gate-frame"]');
  if (!plates.length) return;
  const counters = all('[data-rail-count]');
  const total = plates.length;
  let stamped = 0;
  const show = (value, tick) => {
    for (const counter of counters) {
      counter.textContent = String(value);
      if (tick) play(counter, [{ transform: 'translateY(40%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 120, easing: EASE.out });
    }
  };
  const stampPlate = (plate, animate) => {
    if (plate.dataset.reached) return;
    plate.dataset.reached = 'true';
    stamped += 1;
    const stamp = plate.querySelector('.stamp');
    const gate = Number(plate.dataset.gate) || 0;
    if (animate) stampDrop(stamp, { gate, card: plate });
    else {
      if (stamp) stamp.dataset.state = 'done';
      if (gate) lightLamp(gate, { animate: false });
    }
    show(stamped, animate);
  };
  if (reducedMotion() || !('IntersectionObserver' in window)) {
    plates.forEach((plate) => stampPlate(plate, false));
    show(total, false);
    return;
  }
  show(0, false);
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        // Anything above this frame has been passed too.
        plates.filter((p) => Number(p.dataset.gate) < Number(entry.target.dataset.gate)).forEach((p) => stampPlate(p, false));
        stampPlate(entry.target, true);
      }
    },
    { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
  );
  plates.forEach((plate) => io.observe(plate));
  // A jump past the whole strip (an anchor link) crosses no centre line: catch up once scrolling settles.
  let timer;
  addEventListener('scroll', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      for (const plate of plates) if (plate.getBoundingClientRect().bottom < innerHeight / 2) stampPlate(plate, false);
    }, 200);
  }, { passive: true });
}

// Footage plays only while in view, muted, and only where it qualifies: a wide screen with a fine pointer,
// no reduced motion, no save-data. Everywhere else the poster is the still. [data-inview-video] / [data-inview].
function wireVideos() {
  // A video's poster image downloads at once, even with preload="none", so posters are written as
  // data-poster and set when the video comes within 600 px of the screen: the first screen's font and
  // image no longer queue behind nine posters far down the page (hand fix, 2026-11-14, LCP).
  const later = all('video[data-poster]');
  const setPoster = (v) => { if (v.dataset.poster && !v.getAttribute('poster')) v.setAttribute('poster', v.dataset.poster); };
  if ('IntersectionObserver' in window) {
    const near = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { setPoster(e.target); near.unobserve(e.target); } }), { rootMargin: '600px 0px' });
    later.forEach((v) => near.observe(v));
  } else later.forEach(setPoster);
  const videos = all('video[data-inview-video], video[data-inview]');
  if (!videos.length) return;
  const saveData = navigator.connection?.saveData === true;
  const ok = !reducedMotion() && !saveData && matchMedia('(min-width: 768px) and (pointer: fine)').matches && 'IntersectionObserver' in window;
  if (!ok) return;
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const video = entry.target;
      if (entry.isIntersecting) video.play?.().catch(() => {});
      else video.pause?.();
    }
  }, { threshold: 0.25 });
  videos.forEach((video) => io.observe(video));
}

// "Skip the reel": shown beside the gate lights while a pinned reel is on screen (wide screens only);
// it moves focus to the first scene after the reel.
function wireReelSkip() {
  const link = document.querySelector('[data-skip-reel]');
  const header = document.querySelector('[data-site-header]');
  const reels = all('[data-motion="rail-stamp-on-reach"]');
  if (!link || !header || !reels.length) return;
  const state = new Map();
  const update = () => {
    const show = reels.some((reel) => state.get(reel) && reel.classList.contains('is-pinned'));
    link.hidden = !show;
    header.classList.toggle('has-reel', show);
  };
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((entry) => state.set(entry.target, entry.isIntersecting));
    update();
  }) : null;
  reels.forEach((reel) => {
    io?.observe(reel);
    new MutationObserver(update).observe(reel, { attributes: true, attributeFilter: ['class'] });
  });
  link.addEventListener('click', (event) => {
    const reel = reels.find((r) => state.get(r)) ?? reels[0];
    const next = reel.nextElementSibling;
    if (!next) return;
    event.preventDefault();
    if (!next.hasAttribute('tabindex')) next.setAttribute('tabindex', '-1');
    next.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
    next.focus({ preventScroll: true });
  });
}

// The navigation pill: after 80 px of scroll it condenses (CSS reads data-scrolled) to the wordmark, the
// gate lights and Join; on a phone the Menu button opens the dark panel.
function wireHeader() {
  const header = document.querySelector('[data-site-header]');
  if (!header) return;
  let pending = false;
  const update = () => {
    pending = false;
    const scrolled = scrollY > 80;
    header.toggleAttribute('data-scrolled', scrolled); // the pill is glass (the .glass class) at every scroll position
  };
  update();
  addEventListener('scroll', () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });

  const toggle = header.querySelector('[data-menu-toggle]');
  const panel = header.querySelector('[data-menu-panel]');
  if (!toggle || !panel) return;
  const behind = [document.querySelector('main'), document.querySelector('footer')].filter(Boolean);
  const focusable = () => [toggle, ...all('a[href], button:not([disabled])', panel)];
  const set = (open, { restore = true } = {}) => {
    panel.dataset.open = String(open);
    toggle.setAttribute('aria-expanded', String(open));
    behind.forEach((el) => (open ? el.setAttribute('inert', '') : el.removeAttribute('inert')));
    document.dispatchEvent(new CustomEvent('forge:menu', { detail: { open } }));
    if (open) panel.querySelector('a, button')?.focus();
    else if (restore && panel.contains(document.activeElement)) toggle.focus();
  };
  toggle.addEventListener('click', () => set(panel.dataset.open !== 'true'));
  panel.addEventListener('click', (event) => {
    if (event.target.closest('a')) set(false, { restore: false });
  });
  header.addEventListener('keydown', (event) => {
    if (panel.dataset.open !== 'true') return;
    if (event.key === 'Escape') {
      set(false);
      toggle.focus();
    } else if (event.key === 'Tab') {
      const items = focusable();
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
  matchMedia('(min-width: 640px)').addEventListener('change', (event) => event.matches && set(false, { restore: false }));
}

// Question rows: one open at a time; the answer opens by grid-template-rows (see parts.css).
function wireFaq(list) {
  const rows = all('.qa__row', list);
  const set = (row, open) => {
    row.dataset.open = String(open);
    row.querySelector('.qa__q')?.setAttribute('aria-expanded', String(open));
    if (open) row.dispatchEvent(new CustomEvent('forge:open', { bubbles: true }));
  };
  // Under reduced motion every answer starts open, so no text waits behind a toggle (hand fix, 2026-11-13).
  rows.forEach((row) => set(row, reducedMotion()));
  for (const row of rows) {
    row.querySelector('.qa__q')?.addEventListener('click', () => {
      const open = row.dataset.open !== 'true';
      rows.forEach((other) => other !== row && set(other, false));
      set(row, open);
    });
  }
}

// The compare switch: tabs with arrow keys, a short hard cut, new lines revealed top to bottom in about 160 ms.
function wireCompare(switcher) {
  const tabs = all('[role="tab"]', switcher);
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
  const lines = (panel) => all('[data-line]', panel);
  const strikes = (panel) => all('.strike', panel);
  const show = async (index, { focus = false, first = false } = {}) => {
    const previous = panels.findIndex((p) => p?.dataset.active === 'true');
    if (previous === index) return;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    if (focus) tabs[index].focus();
    if (previous >= 0) {
      strikes(panels[previous]).forEach((s) => s.removeAttribute('data-state'));
      await play(panels[previous], [{ opacity: 1 }, { opacity: 0 }], { duration: 80, easing: EASE.in });
      panels[previous].dataset.active = 'false';
    }
    panels.forEach((p, i) => p && (p.dataset.active = String(i === index)));
    const rows = lines(panels[index]);
    // On first load the lines are simply there: no fade for a reader (or a checker) to catch half-drawn.
    if (!first) rows.forEach((line, i) => play(line, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 160, delay: i * (160 / Math.max(1, rows.length)), easing: EASE.out, fill: 'backwards' }));
    // The strike-through rules draw across once the lines are in.
    setTimeout(() => strikes(panels[index]).forEach((s) => (s.dataset.state = 'in')), first || reducedMotion() ? 0 : 160);
  };
  tabs.forEach((tab, i) => tab.addEventListener('click', () => show(i)));
  switcher.addEventListener('keydown', (event) => {
    const at = tabs.indexOf(document.activeElement);
    if (at < 0) return;
    const next = { ArrowRight: (at + 1) % tabs.length, ArrowLeft: (at - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    show(next, { focus: true });
  });
  panels.forEach((p) => p && (p.dataset.active = 'false'));
  show(0, { first: true });
}

// The tape strip: a mouse drags it like a belt; touch and keys use native scrolling and snap.
function wireTape(strip) {
  if (!strip.hasAttribute('tabindex')) strip.tabIndex = 0;
  let down = false;
  let moved = false;
  let startX = 0;
  let startLeft = 0;
  let held;
  strip.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    down = true;
    moved = false;
    startX = event.clientX;
    startLeft = strip.scrollLeft;
    held = event.target.closest('[data-plate]');
  });
  addEventListener('pointermove', (event) => {
    if (!down) return;
    const dx = event.clientX - startX;
    if (!moved && Math.abs(dx) > 4) {
      moved = true;
      strip.setAttribute('data-dragging', '');
      held?.setAttribute('data-held', '');
    }
    if (moved) strip.scrollLeft = startLeft - dx;
  });
  const release = () => {
    if (!down) return;
    down = false;
    strip.removeAttribute('data-dragging');
    held?.removeAttribute('data-held');
    if (moved) strip.addEventListener('click', (event) => event.preventDefault(), { capture: true, once: true });
  };
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
}

function init() {
  root.setAttribute('data-motion-ready', '');
  root.setAttribute('data-motion', reducedMotion() ? 'reduced' : 'on');
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (event) => root.setAttribute('data-motion', event.matches ? 'reduced' : 'on'));
  wireLamps();
  wireDraw();
  wireScrub();
  wireStamps();
  wireGateFrames();
  wireHeader();
  wireVideos();
  wireReelSkip();
  all('[data-motion="faq-open"]').forEach(wireFaq);
  all('[data-motion="compare-switch-swap"], [data-motion="compare-switch"]').forEach(wireCompare);
  all('[data-motion="tape-strip-drag"]').forEach(wireTape);
  // GSAP, ScrollTrigger and Lenis load after the first screen, deferred, and only where they qualify.
  const start = () => startCinematic();
  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1500 });
  else setTimeout(start, 200);
}

init();
