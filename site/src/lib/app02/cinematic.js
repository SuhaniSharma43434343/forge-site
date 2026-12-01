import { capability, loadOrFallback, markMode } from '../capability.js';
import { EASE, GATES, all, onView, play, setLamps, stampDrop } from '../frames.js';

// APP-02 runtime, adapted from the Cinematic Scroll recipe (design/reference/skill/recipes/lib/cinematic.js):
// one per page, shared by every APP-02 section on it. In full mode it loads Lenis (pointer devices
// only, never on touch) and, when the page has a reel or chapter, GSAP with ScrollTrigger, then scrubs
// the pinned reel from scroll. Otherwise (reduced motion, weak device, slow network, load failure, or
// ?forge-fallback=<reason>) the page stays a static stacked layout in normal flow: every frame
// already stamped, the counter reading 7 of 7, every word readable. <html data-app02> records
// "full" or "fallback" and data-app02-reason says why.
//
// Reel markup contract (the Home reel, motion "rail-stamp-on-reach"):
//   <section data-motion="rail-stamp-on-reach">
//     <div data-reel-stage>                 pinned; the viewfinder bracket lives here
//       <div data-reel-track>               the strip of frames; slides left under the viewfinder
//         <article data-reel-frame>         sixteen of them, P0 to P15 (data-phase="n" optional)
//         <article data-reel-frame data-held data-gate="n">   seven of them, B1 to B7, each with a
//                                           <Stamp on="manual" gate={n}> inside
//       <output data-reel-count>            gates passed, 0 to 7 (the text 7 is the no-script value)
//       <span data-reel-phase>              the ticking P-code
// motion.js adds .is-pinned to the section while it is pinned; the section's own CSS lays the track out
// as a horizontal strip in that state and as stacked frames otherwise.
// Chapter markup: [data-app02="chapter"] with [data-app02-reveal] parts (media and rules, not body
// text; words are never faded).
let started;

export function startCinematic() {
  started ??= run();
  return started;
}

async function run() {
  const decision = capability();
  // Only a section that follows the reel contract (it has a [data-reel-stage]) is a pinned reel; an
  // element that merely carries the motion name does not load GSAP (hand fix, 2026-11-14).
  const reels = all('[data-motion="rail-stamp-on-reach"]').filter((r) => r.querySelector('[data-reel-stage]') || r.closest('[data-reel-stage]'));
  const chapters = all('[data-app02="chapter"]');
  if (!decision.full) return fallback(decision.reason, reels);
  const wantsGsap = reels.length > 0 || chapters.length > 0;
  const smooth = matchMedia('(pointer: fine)').matches;
  if (!wantsGsap && !smooth) return markMode('app02', 'full');
  try {
    const [gsapMod, stMod, lenisMod] = await loadOrFallback(() =>
      Promise.all([
        wantsGsap ? import('gsap') : null,
        wantsGsap ? import('gsap/ScrollTrigger') : null,
        smooth ? import('lenis') : null,
      ]),
    );
    full({ gsap: gsapMod?.gsap, ScrollTrigger: stMod?.ScrollTrigger, Lenis: lenisMod?.default, reels, chapters });
  } catch {
    fallback('load-failed', reels);
  }
}

// Static layout: every held frame stamped and desaturated, the counter at 7 of 7, the marks all passed.
function fallback(reason, reels) {
  markMode('app02', 'fallback', reason);
  for (const root of reels) {
    root.classList.remove('is-pinned');
    const held = all('[data-held]', root);
    held.forEach((frame, i) => freeze(frame, i, held.length));
    all('.stamp', root).forEach((stamp) => (stamp.dataset.state = 'done'));
    all('[data-reel-count]', root).forEach((c) => (c.textContent = String(held.length)));
  }
  if (reels.length) setLamps(GATES, { animate: false });
}

// A held frame freezes: it drops one step of tone toward carbon per gate (--sat 1 at B1, 0 at B7; parts.css
// turns it into the manila-to-deep-brown fill).
function freeze(frame, index, total) {
  frame.dataset.frozen = '';
  frame.style.setProperty('--sat', String(total > 1 ? 1 - index / (total - 1) : 0));
}

function full({ gsap, ScrollTrigger, Lenis, reels, chapters }) {
  let lenis;
  if (gsap && ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  if (Lenis) lenis = smoothScroll(Lenis, gsap, ScrollTrigger);
  markMode('app02', 'full');
  if (!gsap) return;

  reels.forEach((root) => reel(root, gsap, ScrollTrigger));

  // Chapter: scrub the media and rules in as the chapter crosses the viewport. Text is never faded.
  for (const chapter of chapters) {
    const parts = chapter.querySelectorAll('[data-app02-reveal]');
    if (!parts.length) continue;
    gsap.fromTo(parts, { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, stagger: 0.15, ease: 'none', scrollTrigger: { trigger: chapter, start: 'top 85%', end: 'top 35%', scrub: true } });
  }
  if (ScrollTrigger) addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  return lenis;
}

// Lenis, synced with ScrollTrigger when it is there. Stops while the mobile menu is open.
function smoothScroll(Lenis, gsap, ScrollTrigger) {
  const lenis = new Lenis({ autoRaf: false, lerp: 0.1 });
  if (gsap && ScrollTrigger) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const frame = (t) => {
      lenis.raf(t);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }
  document.addEventListener('forge:menu', (event) => (event.detail?.open ? lenis.stop() : lenis.start()));
  // Same-page anchors glide under the fixed strip; the skip link and other links stay native.
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href*="#"]');
    if (!link || link.classList.contains('skip-link') || event.defaultPrevented || event.metaKey || event.ctrlKey) return;
    const url = new URL(link.href, location.href);
    if (url.pathname.replace(/\/$/, '') !== location.pathname.replace(/\/$/, '') || !url.hash || url.hash === '#') return;
    const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!target) return;
    event.preventDefault();
    lenis.scrollTo(target, { offset: -(document.querySelector('[data-site-header]')?.offsetHeight ?? 56) + 8, onComplete: () => target.focus?.({ preventScroll: true }) });
    history.pushState(null, '', url.hash);
  });
  return lenis;
}

// The Home reel: the section pins (about 250 vh on desktop, 180 vh on tablet) while a strip of sixteen
// frames slides left under the fixed viewfinder. At each held frame the slide holds, the frame
// desaturates one step and its stamp lands, the gate count goes up and the nav mark fills; then the
// strip releases. Stamps are never undone by scrolling back. Phones get no pin: each frame is stamped
// as it enters.
function reel(root, gsap, ScrollTrigger) {
  const stage = root.querySelector('[data-reel-stage]') ?? root;
  const track = root.querySelector('[data-reel-track]');
  const frames = all('[data-reel-frame]', root);
  const held = frames.filter((f) => f.hasAttribute('data-held'));
  if (!track || frames.length < 2 || !held.length) return;
  const counters = all('[data-reel-count]', root);
  const phases = all('[data-reel-phase]', root);
  const total = held.length;
  let passed = 0;

  const reach = (frame, animate = true) => {
    if (frame.dataset.frozen !== undefined) return;
    const index = held.indexOf(frame);
    freeze(frame, index, total);
    passed = Math.max(passed, index + 1);
    counters.forEach((c) => {
      c.textContent = String(passed);
      if (animate) play(c, [{ transform: 'translateY(40%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 120, easing: EASE.out });
    });
    stampDrop(frame.querySelector('.stamp'), { gate: Number(frame.dataset.gate) || index + 1, card: frame });
  };
  const showPhase = (frame) => {
    const label = `P${frame.dataset.phase ?? frames.indexOf(frame)}`;
    phases.forEach((p) => (p.textContent = label));
  };

  counters.forEach((c) => (c.textContent = '0'));
  const mm = gsap.matchMedia();
  mm.add({ pinned: '(min-width: 640px)' }, (ctx) => {
    if (!ctx.conditions.pinned) {
      // Phone: an unpinned vertical sequence; each held frame stamps as it enters.
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            io.unobserve(e.target);
            held.slice(0, held.indexOf(e.target)).forEach((f) => reach(f, false));
            reach(e.target);
          }
        },
        { threshold: 0.6 },
      );
      frames.forEach((f) => (f.hasAttribute('data-held') ? io.observe(f) : onView(f, showPhase, { threshold: 0.6 })));
      return () => io.disconnect();
    }

    root.classList.add('is-pinned');
    const targetX = (frame) => {
      const max = Math.max(0, track.scrollWidth - stage.clientWidth);
      return -Math.min(max, Math.max(0, frame.offsetLeft + frame.offsetWidth / 2 - stage.clientWidth / 2));
    };
    const stops = [];
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: stage,
        start: 'top top',
        end: () => `+=${Math.round(innerHeight * (innerWidth >= 1024 ? 2.5 : 1.8))}`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
      onUpdate() {
        const t = tl.time();
        const here = stops.filter((s) => t >= s.time - 0.001);
        if (here.length) showPhase(here[here.length - 1].frame);
        here.filter((s) => s.held).forEach((s) => reach(s.frame));
      },
    });
    gsap.set(track, { x: () => targetX(frames[0]) });
    frames.forEach((frame, i) => {
      if (i > 0) tl.to(track, { x: () => targetX(frame), duration: 1 });
      stops.push({ frame, time: tl.duration(), held: frame.hasAttribute('data-held') });
      if (frame.hasAttribute('data-held')) tl.to({}, { duration: 0.6 }); // the hold, where the stamp lands
    });
    showPhase(frames[0]);
    return () => {
      root.classList.remove('is-pinned');
      gsap.set(track, { clearProps: 'transform' });
    };
  });
  // Reduced motion never reaches here (the page is static), but a late preference change should not strand a pin.
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (event) => {
    if (!event.matches) return;
    mm.revert();
    ScrollTrigger.getAll().forEach((st) => st.kill());
    fallback('reduced-motion', [root]);
  });
}
