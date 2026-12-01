# Forge marketing site: Suhani's build, for comparison

Prince, this is a summary of what I built, laid out so you can put your version next to it. I've left a "Your version" column empty in each table for you to fill in.

- **Live preview:** https://forge-site-7ttixz23f-suhani-a982.vercel.app (pages: `/`, `/features`, `/questions`)
- **Code:** this repo (the site lives in `site/`, and the design spec Forge wrote lives in `design/`)
- **Harness changes from the same period:** branch `forge-site-work-2026-12` in `SuhaniSharma43434343/harness`

## 1. What it is

This is the marketing site for **Forge**, our multi-agent website harness. The Forge harness built it from a brief, and I then did several rounds of redesign and fixes by hand on top of that build.

**Concept, "dir-darkroom":** Forge is the darkroom for websites. A build waits in the tray under the red safelight, is held at 7 human approval gates (B1 to B7) on a 16-phase line (P0 to P15), and no print leaves the room until a human signs it off. Competitors like Relume and Durable sell speed; Forge sells the sign-off.

| | Mine | Your version |
|---|---|---|
| Framework | Astro 7.3.8, static | |
| Approach | APP-03 Interactive 3D (primary) + APP-02 Cinematic Scroll | |
| Motion | GSAP ScrollTrigger, Lenis (pointer devices only) | |
| 3D | Vanilla Three.js, loaded after LCP, desktop only; CSS still wall as fallback | |
| Fonts | Familjen Grotesk (display), Instrument Sans (body), via Fontsource | |
| Palette | Darkroom: near-black browns, red safelight `#ec6a4f`, paper cream; no navy, no neon | |
| Pages | 3 (Home, Features, Questions) | |
| Hosting | Vercel preview (not production) | |

## 2. Page structure

**Home (`/`)**, nine scenes in one scroll film:

1. **Stage:** headline on the left over four lines; on the right, a 3D bank of six real Forge builds tilted toward the viewer, over real desk footage. Below 1024 px the builds sit above the text.
2. **What Forge is:** browser-frame showcase.
3. **Into the screen:** red and green curtain halves part onto a dark room.
4. **The reel opens:** a scroll-driven scene.
5. **Seven frames:** a pipeline stepper with one plate per stage, and APPROVED stamps at the gates.
6. **One brief, four films:** the same Cold Cafe brief built four ways (APP-01 to APP-04).
7. **Screening room:** a tabbed demo of five real builds on a cinema screen.
8. **Contact sheet:** the 14 quality gates as a status matrix on a light table.
9. **Last stamp:** answers in an accordion, the waitlist field, and a credits footer.

**Features (`/features`):** hero → pipeline line → quality gates → approach chart (spotlight bento) → repair memory (tabs) → a person-and-Forge FAQ dialogue → waitlist.

**Questions (`/questions`):** hero → open questions as a ledger on a dim cinema still → sources → desk.

| | Mine | Your version |
|---|---|---|
| Hero layout | Side by side: copy left, 3D bank of builds right | |
| Number of home sections | 9 | |
| FAQ format | A dialogue between a person and Forge, plus a separate `/questions` page | |
| Footer | Credits, plus a full wordmark plate | |

## 3. Design rules I held to

- Real media only: real screenshots of Forge's own builds, real photos and footage. No placeholder tiles and no numbered grey boxes.
- No "AI slop": no coloured glows, conic light beams, grain or dot textures, gradient text, light sweeps or dotted pills. In the last pass I removed every glow, the conic beams and the glow planes behind the 3D screens.
- Three effects are kept on purpose: the frosted nav (the one glass surface in the plan), the tick icon in the gate lights, and a blinking terminal cursor.
- Every scroll step must visibly change something. No dead steps.
- Every fact comes from the research truth doc (`research/truth-doc.md`). No invented numbers.

## 4. Quality checks (Forge's release gates, last run 2026-11-16)

| Gate | Result |
|---|---|
| content-parity, claims, licences (56 of 56 assets cleared), secrets, dependencies, routes, accessibility, forms, interactions, responsive, performance, design-fidelity | Pass |
| visual-review | Passed on the last scored run (distinctiveness 4, composition 4, typography 4, content fit 4, spec fidelity 3.5). It's now **stale** because the build changed after that run. |
| seo | **Blocked:** no real site URL yet for canonical links |

I also checked by hand that the Home hero has no overlap at 10 window sizes, from 390 px to 1895 px, and that all three pages load with 0 console errors on the live preview.

**Spend:** $78.30 of the $120 cap (model usage, from `reports/spend.json`).

## 5. Known gaps (still open)

- The waitlist form isn't connected yet; it needs a destination (a Google Sheet or a webhook).
- SEO needs the production URL.
- Moderate review notes not yet fixed:
    - the four-films screens are small;
    - the screening room screen is small, with no seats;
    - the cinema image reads as specks;
    - the nav lights run ahead of the frames;
    - pipes in the repair-tab table;
    - the hero display scale.

## 6. How to compare

| Question | Mine | Yours |
|---|---|---|
| First impression in 5 seconds: is it clear what the product is? | | |
| Hero: does it look different from the usual template (headline left, photo right)? | | |
| Does every section use real content? | | |
| Phone (390 px): does it read well, with nothing overlapping? | | |
| Load speed / Lighthouse performance | | |
| JS shipped at load (budget 150 KB + GSAP + Three after LCP) | | |
| Any AI-slop effects left? | None, apart from the three kept on purpose | |
| Time and cost to build | Harness run + manual rounds, $78.30 | |

## 7. Run it locally

```bash
cd site
npm install
npm run dev
```

The build is `npm run build` (output goes to `site/dist`). The raw asset library (`assets/`) and the QA screenshots (`evidence/`) are left out of this repo because of their size. `site/public` already holds every file the site uses.
