# Design direction: forge-site (dir-darkroom, APP-03 with APP-02)

## Concept

Forge is the darkroom for websites: a build sits in the tray under the red safelight, held at seven gates (B1 to B7) on its 16-phase line (P0 to P15), and no print comes out into the light until a human operator has looked at it and signed.

The concept rests on one fact only Forge can claim: a 16-phase production pipeline (P0 to P15) with 7 human approval gates (B1 to B7). Relume and Durable sell speed; Forge sells the sign-off. In APP-03's terms, the reel is the object a visitor can handle, and each approval is a stamp that lands on it. The other truths are proof the build passes through: the 14 quality gates (the contact sheet), the 150 KB script cap with 8 approaches ("one brief, four films"), and Anti-AI Slop checks with Remember My Error memory (the repair loop).

## The plan: the storyboard

On 2026-11-13 the operator approved the storyboard (`intake/material/storyboard-2026-11-13.html`, with `STORYBOARD-README.md`) in chat: "Yes, build it". It is the plan for the home page's structure, scenes, camera and scroll. The earlier redesign brief still holds for its rules: real facts only, Forge's own builds only, no navy or electric blue, no Inter or Space Grotesk. B2 stays dir-darkroom.

The home page is the nine scenes, in order, about 2,350vh of scroll:

1. **The creator** (pinned, the 3D set with a still fallback): behind a person at a desk, a wide monitor shows a wall of six real Forge builds; one red lamp. This is the first screen.
2. **What Forge is**: the monitor fills the frame and three lines of type reveal from light: Forge turns a brief into a finished website; AI agents research, design, write and build it; you approve it at seven gates.
3. **Into the screen**: the camera passes through the glass; the pixels become red and green stripes that part onto a dark room and a closed reel. The one fast move.
4. **The reel opens** (pinned): the lid lifts and the film strip unspools to the projector gate. "Sixteen phases. Seven approvals. One reel."
5. **Seven frames and seven stamps** (pinned, 100vh per frame): one plate per stage (brief P0 to P1, research P2, creative direction P3 to P4, content and UX P5 to P6, development P7 to P10, testing P11 to P12, delivery P13 to P15). APPROVED stamps land at B1, B2, B3, B6 and B7; B4 and B5 are tagged at the action.
6. **One brief, four films** (DOM): the real Cold Cafe Brew built four ways (APP-01, APP-02, APP-03, APP-04).
7. **The screening room** (pinned): five real builds on a cinema screen with a filmstrip scrubber; the Cold Cafe glass floats out as a plate that tilts with the pointer.
8. **The contact sheet** (DOM): the 14 quality gates on a light table, a loupe, one frame circled in red, re-shot and ticked.
9. **The last stamp** (DOM): a print hangs to dry; one email field and a stamp-shaped Join the waitlist button; end credits as the footer.

The Features page keeps its role as the detailed reference.

## Approach

**Primary: APP-03, Interactive 3D Website.** The operator chose it at the approach pause. The site is a showroom built around one object-stage: the studio room with its wide monitor and its film reel, directed like a product shoot (lamp, projector beam, saved camera views). The poster sells it before WebGL loads.

**Combined with APP-02, Cinematic Scroll.** The storyboard's slate says "APP-02 cinematic scroll + APP-03 3D scenes", and APP-03's `compatibleWith` allows APP-02 when the story needs pinned chapters around the object. It does: scroll is time, the page is a nine-scene film with one camera, pinned scenes, scrubbed moves and script-style copy, Lenis on pointer devices only.

**3D (`artDirection.threeD`: yes).** Vanilla Three.js, loaded after LCP, desktop-class devices only (768 px or wider, fine pointer, WebGL, no reduced motion), for scenes 1 to 5 as one continuous stage and for the Cold Cafe glass in scene 7. One GLB under 3 MB. The pass through the screen is the camera flying through the monitor plane with a CSS mask of red and green stripes that part like curtains. No shader, no React Three Fiber.

**Fallbacks (the storyboard's still frames):** phones (under 768 px), reduced motion, slow devices, no WebGL and scripts-off get pre-rendered stills of the same camera frames with the real sentences in HTML, CSS transitions, the reel as a vertical strip, pins off, and scene 7's glass as a poster. The first screen is an AVIF still plus HTML on every device, never a blank stage.

Script budget: base site within 150 KB (APP-01) at load; GSAP ScrollTrigger (APP-02 extra, about 40 to 60 KB) and vanilla Three.js (APP-03 extra, dynamic import after LCP, desktop only) are the only additions. The other approaches are rejected in `design/direction.json`.

## Palette and faces (the operator's dir-darkroom)

- Warm black `#160F0D` ground, print-white text `#F2E6DA`, muted `#B3A496`.
- Safelight red `#EC6A4F`: the lamp, primary actions, the active frame.
- Amber `#D9A441`: what is pending a human.
- Fixer green (about `#8FB59A`): approved and passed, only for that.
- Familjen Grotesk for display (tight tracking, tabular numerals), Instrument Sans for body and labels. No Inter, no Space Grotesk, no navy, no electric blue, no neon, no purple gradient.

## What the site must feel like

A film shown by a strict, fair darkroom printer. Dry and exact, honest about limits, patient: long shots, one fast move, nothing busy. Technical like a developer platform, but warm. It shows real builds rather than describing them, and every light has a source in the scene.

## Identity

- **Logo**: a temporary wordmark, FORGE in Familjen Grotesk Bold with a small red lamp square before it, flush left. The same red square is the lamp in scene 1.
- **Navigation**: a floating bar with wordmark, Home, Features, seven gate lights that go from amber to green as stamps land, and the red Join button; a Skip the reel link while the reel is pinned. The only glass in the page chrome. A full-width Menu panel on a phone.
- **Buttons**: 8 px radius, bold. Primary filled safelight red with warm-black text; secondary outlined. Hover leans toward the pointer with a light along the edge; press sinks 1 px; focus is a visible 3 px outline. In scene 9 the button is the rubber stamp.
- **Signature**: the camera that goes through the screen, then the reel of 16 phases with seven stamps.

Borrowed from outside web design: the photographic darkroom (safelight, trays, contact sheet, print hung to dry), 35mm film and the projector gate, the cinema screening room, proof-approval rubber stamps, end credits.

## Phones first

Visitors come from Google search and Instagram on phones. The first screen is the desk still with the headline and the Join the waitlist button in the thumb zone. Below 768 px pins and scrubbing are off; the reel is a vertical strip with snap points, the four films are a swipe stack, the compare of checks is a tappable list. 360 to 1440 px with no horizontal scroll, 44 px tap targets, 16 px body, AA contrast, nothing needs hover.

## What the site must never do

- Use navy, electric blue, purple gradients, neon glow, Inter or Space Grotesk.
- Show a client site or anything but Forge's own builds from sample briefs, each captioned as such.
- Invent a count, a user, a build time, a score, a percentage, an uptime or system status, or a count of people on the waitlist.
- Trap the scroll, autoplay a reel, play sound unless the visitor turns it on, or need hover to work on a phone.
- Block the first screen on a script, or show a blank stage.
- Use glass or glow as the whole language, equal three-card rows, empty bordered cards or a wireframe look.
- Animate everything: motion explains the story order or it is cut.
