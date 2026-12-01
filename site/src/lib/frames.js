// Shared helpers for the film-and-paperwork motion (design/motion-plan.json, intensity 1): the gate
// frame marks (lamps), the stamp, small Web Animations, and a once-in-view observer. motion.js wires
// them from data attributes and re-exports everything here; the pinned reel in app02/cinematic.js uses
// them too. Only transform and opacity are animated; nothing loops. Easing is ease-out in, never bouncy.
//
// Under reduced motion every helper finishes at once: stamps already on the card, marks lit, nothing
// moved, nothing hidden.
import { reducedMotion } from './capability.js';

export { reducedMotion };

export const GATES = 7;
const STORE = 'forge-lamps';
export const EASE = { out: 'cubic-bezier(0.22, 1, 0.36, 1)', in: 'cubic-bezier(0.55, 0.06, 0.68, 0.19)', inOut: 'cubic-bezier(0.65, 0, 0.35, 1)' };
export const all = (selector, scope = document) => [...scope.querySelectorAll(selector)];

// Runs a Web Animation, or finishes at once when motion is reduced or unsupported.
export function play(el, keyframes, options) {
  if (!el || reducedMotion() || typeof el.animate !== 'function') return Promise.resolve();
  const animation = el.animate(keyframes, options);
  return animation.finished.catch(() => {});
}

// Calls fn once when el is `threshold` in view. Without IntersectionObserver it runs at once.
export function onView(el, fn, { threshold = 0.2, rootMargin = '0px' } = {}) {
  if (!('IntersectionObserver' in window)) return void fn(el);
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      fn(el);
    },
    { threshold, rootMargin },
  );
  io.observe(el);
}

/* Gate frame marks, one per approval. Rewritten by hand (visual review, 2026-11-14): the marks used to be a
   count, so lighting B6 lit B4 and B5 too, and the navigation told every visitor that two approvals had been
   given that the page says are pending. Now each mark is lit only by its own stamp, and B4 and B5 never light:
   on this site they wait for paid assets and integrations. The set is kept in sessionStorage across pages. */
export const PENDING = new Set([4, 5]);
let lit = new Set();
try {
  const saved = JSON.parse(sessionStorage.getItem(STORE) || '[]');
  if (Array.isArray(saved)) lit = new Set(saved.filter((g) => g >= 1 && g <= GATES && !PENDING.has(g)));
} catch {
  lit = new Set();
}

function paintLamp(li, on, pulse) {
  li.dataset.lit = String(on);
  const state = li.querySelector('.lamp__state');
  if (state) state.textContent = on ? 'passed' : 'pending';
  if (on && pulse) {
    li.setAttribute('data-pulse', '');
    setTimeout(() => li.removeAttribute('data-pulse'), 300);
  }
}

export function paintLamps(animate) {
  const pulse = animate && !reducedMotion();
  for (const row of all('[data-lamps]')) {
    for (const li of all('.lamp', row)) {
      const on = lit.has(Number(li.dataset.gate));
      if (on !== (li.dataset.lit === 'true')) paintLamp(li, on, pulse);
    }
    row.dataset.litCount = String(lit.size);
  }
}

// How many gates are lit, and the highest one (for the corner slate).
export const getLamps = () => lit.size;
export const highestLamp = () => (lit.size ? Math.max(...lit) : 0);

function save() {
  try {
    sessionStorage.setItem(STORE, JSON.stringify([...lit]));
  } catch {
    /* private mode: the state simply is not kept */
  }
}

// Kept for callers that restore the saved state: repaints without changing it.
export function setLamps(_count, { animate = true } = {}) {
  paintLamps(animate);
}

// Gate n's stamp landed: mark n, and only mark n, turns green. A pending approval (B4, B5) never does.
export function lightLamp(gate, { animate = true } = {}) {
  if (!gate || PENDING.has(gate) || lit.has(gate)) return;
  lit.add(gate);
  save();
  paintLamps(animate);
  document.dispatchEvent(new CustomEvent('forge:lamps', { detail: { count: lit.size, gate, highest: highestLamp() } }));
}

// The 2 px shake an invalid field or a stamped card takes.
export const shake = (el) => play(el, [{ transform: 'translateX(0)' }, { transform: 'translateX(-2px)', offset: 0.25 }, { transform: 'translateX(2px)', offset: 0.75 }, { transform: 'translateX(0)' }], { duration: 200, easing: EASE.out });

/* The stamp (stamp-drop): drops from 6 per cent larger and 4 degrees off its resting rotation into
   place in 360 ms, ease-out, with a 2 px settle. Once per stamp, never loops. On contact the card
   takes a 2 px shake and the gate mark fills. Resolves when the stamp has settled. */
export function stampDrop(stamp, { gate, card, force = false } = {}) {
  if (!stamp) return Promise.resolve();
  if (stamp.dataset.state === 'done' && !force) return Promise.resolve();
  const number = Number(gate ?? stamp.dataset.gate) || 0;
  const rot = parseFloat(getComputedStyle(stamp).getPropertyValue('--stamp-rot')) || 4;
  stamp.dataset.state = 'done';
  const target = card ?? stamp.closest('[data-stamp-card]');
  const announce = () => stamp.dispatchEvent(new CustomEvent('forge:stamp', { bubbles: true, detail: { gate: number } }));
  if (reducedMotion() || typeof stamp.animate !== 'function') {
    if (number) lightLamp(number, { animate: false });
    announce();
    return Promise.resolve();
  }
  const drop = stamp.animate(
    [
      { transform: `scale(1.06) rotate(${rot + 4}deg)`, opacity: 0 },
      { transform: `translateY(2px) scale(1) rotate(${rot}deg)`, opacity: 1, offset: 0.7 },
      { transform: `translateY(0) scale(1) rotate(${rot}deg)`, opacity: 1 },
    ],
    { duration: 360, easing: EASE.out, fill: 'backwards' },
  );
  setTimeout(() => {
    if (target) shake(target);
    if (number) lightLamp(number);
    announce();
  }, 250);
  return drop.finished.catch(() => {});
}
