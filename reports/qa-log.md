# QA log

Written by the QA Verifier after every review. Evidence is in evidence/qa/review-N/.

## Review 1 (2026-11-12T22:35:30.001Z)

Quality floor (scope: content-parity, claims, routes, accessibility, interactions, responsive, performance, design-fidelity, visual-review): not met (claims, design-fidelity, visual-review).

| Gate | Status | Findings |
| --- | --- | --- |
| content-parity | pass | 0 |
| claims | fail | 1 |
| routes | pass | 0 |
| accessibility | pass | 0 |
| interactions | pass | 8 |
| responsive | pass | 6 |
| performance | pass | 0 |
| design-fidelity | fail | 1 |
| visual-review | fail | 16 |

- Open D-001 (claims unsourced-claim): Claim without a source or client flag: "Each promise on the left meets the gate on the right.Speed-firstForgeSpeed-firstpromise'Fastest AI website builder for simple marketing sites'promise'Get online"
- Open D-002 (design-fidelity card-monotony): 6 of 19 sections render as card grids (limit 25%)
- Open D-003 (visual-review features-tape-section-graphite-inter): The advantages-reel tape screenshots show a different site: slate-navy ground, an Inter-style sans for every heading, white frame marks, a mute icon in the nav and a plain FORGE wordmark, with soft grey cards and flat black offset shadows. direction.md says 'No navy ... or fall back to the Graphite and Inter look' and the plan asks for 'Warm carbon projection ground (#1B1714)' with Big Shoulders Display and Newsreader. Either this section renders with a stale or foreign stylesheet or the build serves an older look. Fix: make the tape state use the manila/carbon tokens, Big Shoulders and Newsreader and the standard nav, then re-shoot.
- Open D-004 (visual-review reel-held-frame-text-illegible): On desktop the held frame B3 puts its gate title, sentence and source chip (right third of the viewfinder) in mid-grey on a mid-grey panel, about 1.3:1 contrast, so 'COPY, LOCKED WORD FOR WORD' is close to unreadable. The plan says 'Newsreader 400 at 18 px for the sentence in carbon on the frame face' and that the tone step goes toward carbon while text stays readable. Fix: keep the text colour fixed to carbon or manila by tone step so contrast stays at 4.5:1 or better at every step.
- Open D-005 (visual-review faq-stamps-cover-text): The 'NOT APPROVED B7' stamp lands on the Q7 question row and covers the end of 'WITHOUT MY APPROVAL?', and it is not stamp green. On Features the 'APPROVED DEMO' stamp hides the first line of the side note ('Side note: forge demo spends nothing on AI'). The plan says the stamp overlaps the row border by 24 px and never obscures text; an APPROVED stamp on a no-spend note also breaks the rule that green marks a human approval. Fix: move each stamp onto the row border or the note corner clear of the text, and use a neutral 'NO AI SPEND' mark on the note.
- Open D-006 (visual-review operator-tabs-broken-mobile): At phone width the tab bar is broken: a black block sits over the 'Cursor, step mode' tab and cuts its label to 'MODE', so the second tab cannot be read or tapped with confidence. The plan asks for 'two square-cornered tabs ... Claude Code and Cursor, step mode'. Fix: let the two tabs stack or share the width at 56 px each with wrapped labels.
- Open D-007 (visual-review advantages-first-figure-lost): The first counted figure '16' bleeds so far off the left edge that only the right side of the '6' shows on desktop and the 16 is cut to a sliver on mobile; its title '16 PHASES, 7 HUMAN GATES' and text then run over the sprocket ticks of the frame-counter strip. The plan says the first figure 'bleeds 6 percent off the left viewport edge' and the row reads as stepped film. Fix: reduce the bleed to about 6 percent, so the 16 stays readable, and move the text clear of the strip.

## Review 2 (2026-11-12T22:44:12.759Z)

Quality floor (scope: claims, design-fidelity, visual-review): not met (visual-review).

| Gate | Status | Findings |
| --- | --- | --- |
| claims | pass | 0 |
| design-fidelity | pass | 0 |
| visual-review | fail | 12 |

- Verified D-001 (claims unsourced-claim) with evidence/qa/review-2/claims.json
- Verified D-002 (design-fidelity card-monotony) with evidence/qa/review-2/design-fidelity.json
- Verified D-003 (visual-review features-tape-section-graphite-inter) with evidence/qa/review-2/visual-review.json
- Verified D-004 (visual-review reel-held-frame-text-illegible) with evidence/qa/review-2/visual-review.json
- Verified D-005 (visual-review faq-stamps-cover-text) with evidence/qa/review-2/visual-review.json
- Verified D-006 (visual-review operator-tabs-broken-mobile) with evidence/qa/review-2/visual-review.json
- Verified D-007 (visual-review advantages-first-figure-lost) with evidence/qa/review-2/visual-review.json
- Open D-008 (visual-review legacy-graphite-navy-sections-captured): Two captured sections, features-advantages-tape and features-phase-rail, are in no section-plan entry and render in the retired look: slate-navy ground, Inter-style sans headings, white frame marks, a mute icon in the nav, offset-shadow cards and orange-red stamps. direction.md bans navy and a third face, and the spec's identity is manila, carbon, signal red #B8321A and stamp green #2F4A3A in Big Shoulders Display plus Newsreader. If the build still renders these sections they break the whole film-leader system and read as a generic SaaS template; if not, the screenshots are stale and must be recaptured. Fix: remove or rebuild these sections from the current plan, or recapture the evidence from this build.

## Review 3 (2026-11-12T22:48:28.525Z)

Quality floor (scope: visual-review): met.

| Gate | Status | Findings |
| --- | --- | --- |
| visual-review | pass | 12 |

- Verified D-008 (visual-review legacy-graphite-navy-sections-captured) with evidence/qa/review-3/visual-review.json

## Review 4 (2026-11-12T22:52:37.828Z)

Quality floor (scope: content-parity, claims, routes, accessibility, interactions, responsive, performance, design-fidelity, visual-review): not met (visual-review).

| Gate | Status | Findings |
| --- | --- | --- |
| content-parity | pass | 0 |
| claims | pass | 0 |
| routes | pass | 0 |
| accessibility | pass | 0 |
| interactions | pass | 9 |
| responsive | pass | 6 |
| performance | pass | 0 |
| design-fidelity | pass | 0 |
| visual-review | fail | 12 |

- Open D-009 (visual-review features-hero-poster-and-drawing): The plan says 'The poster '16' ... about 18 rem is anchored bottom right, cropped by the right viewport edge and the section's bottom edge so the 6 loses a third of its width' and 'h1 ... overlapping the poster by about 80 px'. At 1440x900 only the top sliver of the 16 shows in the bottom-right corner (about 85 percent is cut off), and the h1 ends near x=730 so it never meets it. The scale contrast the plan wants is lost. A faint rectangle with a circle and diagonals floats top right with no label or relation to anything; it reads as an unfinished or misplaced drawing (a pitch or an envelope), not the track-diagram or gate-lamp-set asset. Fix: lift the 16 so about two thirds of both digits show and let the h1 overlap its left shoulder; remove the stray rectangle or redraw it as the strip ending in the seven frame marks, labelled and tied to the first lit frame.
- Open D-010 (visual-review operator-wants-hairline-strikes-copy): The plan says 'A sprocket-tick hairline crosses the full width at the vertical middle, passing behind the sheet and in front of the ground.' On desktop it is drawn straight through the second line of the 'You want' body copy ('and the code, while you keep the sign-off.'), so the key promise looks struck out, which is also the visual language the site uses for rejected claims. The plan also says the statement 'sits over the sheet's left edge, overlapping it by about 80 px' and that the sheet is 'cropped by the right viewport edge and by the section's bottom edge'; here the statement ends at x=675 while the sheet starts at x=735, so nothing overlaps, and the sheet is not cropped at the bottom. The poster 7 behind the sheet shows only as a taupe sliver at the top right corner, and the held stamp is a few plain boxes that barely read as a rubber stamp. Fix: place the hairline behind the text layer or move it into the gap between the statement and the first line; push the statement 80 px onto the sheet; enlarge the 7 so it reads; give the held stamp a handle, a pad and a shadow.

## Review 5 (2026-11-12T22:58:44.485Z)

Quality floor (scope: visual-review): not met (visual-review).

| Gate | Status | Findings |
| --- | --- | --- |
| visual-review | fail | 11 |

- Verified D-009 (visual-review features-hero-poster-and-drawing) with evidence/qa/review-5/visual-review.json
- Verified D-010 (visual-review operator-wants-hairline-strikes-copy) with evidence/qa/review-5/visual-review.json
- Open D-011 (visual-review stale-graphite-inter-skin-on-features): Three Features sections render in the old Graphite and Inter look: a navy nav bar with a mute (speaker) icon and white square marks, a cold blue-grey #F5F7FA ground, Inter sans headings, grey boxy cards with hard black offset shadows, and signal-orange stamps and Join tab. direction.md says 'Use navy, neon or glowing blue, or fall back to the Graphite and Inter look' is a must-never, and the chosen palette is dir-leader-tape (manila, carbon, signal red #B8321A, stamp green #2F4A3A, Big Shoulders plus Newsreader, no third family). The mute icon is a leftover of the replaced APP-06 game-like approach, so this also mixes in another approach's technique. These sections do not match the rest of the site, which is the Leader Tape build, so the page reads as two different sites.
- Open D-012 (visual-review unplanned-duplicate-sections-on-features): The section plan for /features lists features-hero, features-gate-frames, features-operator-role, features-what-gates-catch, features-advantages-reel, features-retake-loop, features-plain-limits (plus the FAQ and waitlist). The build also has features-phase-rail and features-repair-loop, which are not planned, and a separate features-advantages-tape beside features-advantages-reel. The result is that the same content appears twice in two skins: the gate list (phase-rail vs gate-frames), the review loop (repair-loop in Inter vs retake-loop on manila), and the 14 / 150 KB / approaches bento (advantages-reel in navy vs advantages-tape on carbon). A visitor scrolls the same pipeline twice, which the plan explicitly avoids ('the visitor never scrolls the same pin twice'). The defect belongs to the build, not the plan.
- Open D-013 (visual-review cost-of-skipping-third-frame-missing): Plan: 'three failed frames on one long strip of film ... Each scene is a ... carbon frame ... 160 px square, offset 40 px below the strip ... The third dropped frame is cropped by the right viewport edge.' On desktop the first two scenes show a dropped frame under the strip, but the third scene ('A key in the wrong place') has an empty space where its frame should be and the frame that is drawn (a key or lock glyph) sits at the far right edge, detached from its own text by about 350 px. It reads as a missing image, not a deliberate crop. The scene titles also touch their body text with no gap ('A FACT NOBODY CAN SOURCE' runs straight into 'An AI writes...'), which looks cramped.
- Open D-014 (visual-review mobile-text-collides-with-counter-strip): Plan mobile: 'the strip runs down the left edge' with the content inside the 16 px margins. In these two sections the h2 lines, the lead and the compare ledger lines start at x=16, directly on top of the sprocket-tick strip, so the dots cut through the first letters ('WATCH A FINISHED', 'FORGE SELLS THE SIGN-OFF', the struck 'GET ONLINE IN 30 SECONDS' line, and the PROMISE labels). Other mobile sections (is-and-is-not, faq, advantages) keep a clear 28 to 40 px gutter, so the layout is inconsistent and the text is partly hard to read.
- Open D-015 (visual-review approach-not-preserved): The visual review found the chosen approach was not preserved

## Review 6 (2026-11-13T06:42:48.979Z)

Quality floor (scope: content-parity, claims, routes, accessibility, interactions, responsive, performance, design-fidelity, visual-review): not met (performance, design-fidelity, visual-review).

| Gate | Status | Findings |
| --- | --- | --- |
| content-parity | pass | 0 |
| claims | pass | 0 |
| routes | pass | 0 |
| accessibility | pass | 0 |
| interactions | pass | 7 |
| responsive | pass | 6 |
| performance | fail | 4 |
| design-fidelity | fail | 2 |
| visual-review | fail | 15 |

- Verified D-011 (visual-review stale-graphite-inter-skin-on-features) with evidence/qa/review-6/visual-review.json
- Verified D-013 (visual-review cost-of-skipping-third-frame-missing) with evidence/qa/review-6/visual-review.json
- Open D-016 (performance score): / scores 71 (minimum 90)
- Open D-017 (performance tbt): / Total Blocking Time is 942 ms (budget 200)
- Open D-018 (performance score): /features scores 81 (minimum 90)
- Open D-019 (performance tbt): /features Total Blocking Time is 609 ms (budget 200)
- Open D-020 (design-fidelity text-only-section): Section features-hero renders as text alone, with no visual anchor (no image, video, canvas, SVG or data-visual element of any size): it reads as a wireframe
- Open D-021 (design-fidelity motion-dead): Motion track-draw (scroll): scrolling to it changes nothing
- Open D-022 (visual-review stale-graphite-inter-skin-on-features): Three Features sections still render in the replaced Graphite and Inter look: navy nav bar with a speaker-mute icon (a leftover of the replaced APP-06 game), a cold blue-grey #F5F7FA ground, Inter sans headings, grey boxy cards with hard black offset shadows and signal-orange stamps. direction.md names the navy and Graphite fallback as a must-never, and design/direction.json says 'No navy, no neon and no glowing blue anywhere' and 'Two families are the limit' (Big Shoulders Display and Newsreader). The sections sit beside correct Leader Tape sections, so /features reads as two different sites. The correct versions exist: features-gate-frames, features-retake-loop and features-advantages-reel.
- Open D-023 (visual-review reel-held-frame-claims-phase-and-neighbours-blank): Plan: 'only P0, P15 and the seven gates are labelled and no phase names or positions are claimed' and 'a counter at the right reads 0 of 7 to 7 of 7 gates passed'; the visual says 'The reel of sixteen numbered manila frames'. On desktop the B3 held frame carries the corner label 'FRAME P6', which ties a gate to a phase position. The counter reads only 'OF 7 GATES PASSED' with the number missing. The neighbouring frames at both sides of the viewfinder are empty dark boxes with no P-numerals, so the signature scene does not read as a reel of sixteen numbered frames. The nav marks show B1 filled and B2 outlined while the B3 stamp is already down. The held frame, viewfinder brackets and stamp across the border are otherwise strong.
- Open D-024 (visual-review cost-of-skipping-third-frame-detached-and-titles-cramped): Plan: 'Each scene is a short piece of strip with a torn or dropped carbon frame ... 160 px square, offset 40 px below the strip ... The third dropped frame is cropped by the right viewport edge', with a Heading 3 label under it. On desktop the third scene ('A key in the wrong place') has an empty gap where its frame belongs, and its frame sits at the far right edge about 350 px from its own text, so it reads as a missing image rather than a deliberate crop. The Heading 3 titles also touch their body text with no gap ('A FACT NOBODY CAN SOURCE' runs into 'An AI writes ...').
- Escalated to the operator.

## Review 7 (2026-11-13T09:41:28.364Z)

Quality floor (scope: content-parity, claims, routes, accessibility, interactions, responsive, performance, design-fidelity, visual-review): not met (accessibility, interactions, performance, design-fidelity, visual-review).

| Gate | Status | Findings |
| --- | --- | --- |
| content-parity | pass | 0 |
| claims | pass | 0 |
| routes | pass | 0 |
| accessibility | fail | 1 |
| interactions | fail | 12 |
| responsive | pass | 0 |
| performance | fail | 3 |
| design-fidelity | fail | 9 |
| visual-review | fail | 28 |

- Verified D-012 (visual-review unplanned-duplicate-sections-on-features) with evidence/qa/review-7/visual-review.json
- Verified D-014 (visual-review mobile-text-collides-with-counter-strip) with evidence/qa/review-7/visual-review.json
- Verified D-017 (performance tbt) with evidence/qa/review-7/performance.json
- Verified D-018 (performance score) with evidence/qa/review-7/performance.json
- Verified D-019 (performance tbt) with evidence/qa/review-7/performance.json
- Verified D-020 (design-fidelity text-only-section) with evidence/qa/review-7/design-fidelity.json
- Verified D-021 (design-fidelity motion-dead) with evidence/qa/review-7/design-fidelity.json
- Verified D-022 (visual-review stale-graphite-inter-skin-on-features) with evidence/qa/review-7/visual-review.json
- Verified D-023 (visual-review reel-held-frame-claims-phase-and-neighbours-blank) with evidence/qa/review-7/visual-review.json
- Verified D-024 (visual-review cost-of-skipping-third-frame-detached-and-titles-cramped) with evidence/qa/review-7/visual-review.json
- Open D-002 (design-fidelity card-monotony): 6 of 19 sections render as card grids (limit 25%)
- Open D-025 (accessibility color-contrast): /features: Elements must meet minimum color contrast ratio thresholds (#features-repair-memory-panel-0 > .terminal.ft-rm__term.panel > .terminal__body[data-astro-cid-n2ztvlru=""] > .ft-rm__line[data-line=""][data-astro-cid-n2ztvlru=""]:nth-child(1))
- Open D-026 (interactions toggle-dead): A toggle on /features ("Is Forge a one-click generator?") changes nothing when clicked: aria-expanded stays false
- Open D-027 (interactions text-covered): /features: text has something laid over it at 1280px: "14 (under div.ft-hero__wash)"
- Open D-028 (interactions text-covered): /features: text has something laid over it at 390px: "14 (under div.ft-hero__wash)"
- Open D-029 (performance lcp): / Largest Contentful Paint is 5500 ms (budget 2500)
- Open D-030 (performance lcp): /features Largest Contentful Paint is 2709 ms (budget 2500)
- Open D-031 (design-fidelity approach-missing): APP-03 Interactive 3D Website needs webgl, and the site has none
- Open D-032 (visual-review second-visual-system-on-home): Nine home sections are not in design/section-plan.json (its Home page is exactly the nine scenes: home-stage ... home-last-stamp). They are rendered in a different design language: cream and ink paper panels, a condensed all-caps display face, a serif body, a perforated film-edge rail, hard offset borders, and a different navigation (square logo mark, hollow or ticked square gate boxes, square red Join). The direction says: 'a film shown by a strict, fair darkroom printer', warm black ground, Familjen Grotesk display, Instrument Sans body, the floating glass pill as 'the one glass surface', and 'one dark canvas'. The page reads as two different sites glued together, and the nav changes shape mid-scroll. Fix: remove these legacy sections from the build (or add them to the plan and restyle them on the design-system tokens); keep one navigation. If the plan is meant to include them, the defect belongs to the plan stage, not the build.
- Open D-033 (visual-review second-visual-system-on-features): The Features plan has six sections (features-hero, -pipeline, -gates, -approaches, -repair-memory, -questions, -waitlist). The build adds nine more in two other systems: a cream paper system (condensed caps, serif body, perforated rails) and a slate-navy system with solid offset shadows, square boxes and a speaker icon in the nav (phase-rail and advantages-tape). Navy and hard flat boxes are exactly what the direction forbids ('no navy', 'no wireframe look') and what awwwards.md calls crude brutalism. Features duplicates its own content: the 14 gates, 150 KB, seven approvals and the questions each appear twice, once in plan sections and once in legacy ones. Fix: delete the off-plan sections or move them into the plan and restyle.
- Open D-034 (visual-review hero-headline-unreadable-over-wall): Plan: 'The headline sits in HTML over that shadow, lower left ... the biggest thing on the screen', over the dark shadow of the footage, with the wall of six builds on the monitor. In the build the 120 px headline 'Every one of these was built by Forge.' is laid directly across the bright screenshot tiles, so the words collide with the tiles' own headlines ('Cold Cafe Brew', 'We tell you the price'). The subheadline 'Forge turns a brief into a finished website...' runs over the white Harbor tile and is nearly invisible. The eyebrow 'FORGE HARNESS, BEFORE LAUNCH' sits under the nav and touches the wall's top edge. The person at the desk, the red lamp and the monitor frame are not legible: the first screen is a flat tile grid, not a staged shot. On a phone the same collision happens (the headline over the wall, the eyebrow over the tiles). Fix: put the wall in the upper two thirds on the monitor, dim it, and move the headline and subheadline into the dark lower-left shadow, with a scrim behind the text.
- Open D-035 (visual-review what-forge-is-lines-not-light): Plan: 'the screenshots are dimmed to about 55 percent so the lines read as light', the monitor at 70 percent of the frame, the three lines staggered on their own baselines, then seven tilted stamps. In the build the tiles are not dimmed: the eyebrow 'WHAT FORGE IS' sits on a blue AeroCraft button, and the first line ('Forge turns a brief into a finished website.') runs over a blue tile's text. The screenshots are cut off by a hard horizontal edge at the bottom of the frame. There is no monitor and no browser frame. The stamps are not in this view. Fix: dim the wall to about 55 percent, add a glow-and-scrim behind the lines, show the monitor frame, and keep the stamps in the same frame.
- Open D-036 (visual-review contact-sheet-frames-empty): Plan: 14 numbered hit areas on a lit table, 'a bounded warm print-white slab with a soft falloff' as the one bright scene, a loupe with an amber rim magnifying the negatives photograph, one frame circled in red with a green-ticked twin beside it. The build has a dark, dimmed negatives photo with a single straight row of 14 flat grey squares. There is no light table (the plan calls it 'the one light scene' and the whole page has no light moment of this kind), no loupe in view, and the frames are blank translucent boxes with a number: 'empty bordered cards' that the direction forbids. The circle and the tick are present but small. The negatives film strip is behind the frames and almost lost. On mobile the frames are a plain two-column list of flat boxes over a dim photo, and the copy says 'Move the loupe', which a phone cannot do. Fix: render the lit slab with the footage, put the loupe and the magnified crop on screen, and give each frame a picture.
- Open D-037 (visual-review features-pipeline-axis-and-panel-broken): Plan: the rail spans the full width over a band of reel footage with 'the 16-tick axis running the full width, cropped by both viewport edges, with P0 and P15 at its ends', and a detail panel with the real plate, title and a large tilted APPROVED stamp overlapping the panel's top-right corner by about 48 px. In the build the axis stops at about half the width (the P15 label is at x=688 of 1440) while the rail runs the full width, so the 16 ticks do not line up with B1 to B7; the line fills B1 to B4 only; the panel's plate is a small thumbnail (a third of the panel) beside the text, a big empty lower half, and the stamp sits at the bottom edge cut off by the viewport rather than on the corner. The reel footage band is not visible (the background is a face). The section title 'Seven stamps...' is cut under the nav. Mobile is more coherent (sideways rail, full-width plate), though the stamp is also cropped.
- Open D-038 (visual-review features-gates-dot-pattern-hurts-legibility): Plan: text at the left in 4 columns with three ruled rows, the board of 14 chips over the prints photograph, bleeding off the right edge, a scan band, the legend, a small round loupe crop beside the circled chip. The board and the circled chip with the loupe crop are well done and clearly labelled 'an illustration of the repair loop, not a result'. However, a white dot-grid overlay runs over the whole section including the text; the labels 'ANSWERED BY: THE CLAIMS GATE' (13 px tracked caps) and the row bodies are crossed by dots and are hard to read, and on a phone the body text 'A price, a time or a year lands on the page' is overlaid by dots at 16 px. The board does not bleed off the right edge; it stops at 1368 px inside a box, and no photograph spills past it. Fix: remove or fade the dot grid under text (4 to 8 percent grain only), and let the board bleed.
- Open D-039 (visual-review features-approaches-bento-is-equal-grid): Plan: 'a dense bento of different-sized tiles on a six-column grid that breaks the 1200 px column by 24 px', the tall 150 KB tile, APP-02 and APP-03 tiles spanning two columns with the screenshots 'bleeding off the tile's right edge' and approach chips overlapping the screenshot's lower edge. In the build the four approach tiles are the same size in a 2 x 2 grid beside the tall tile, each with a screenshot cropped in the same box and a title below: it reads as equal cards. The APP-03 and APP-02 tiles are not larger, the screenshot crops cut off the key content ('Her recipe.' is clipped at the baseline; APP-02 shows only a nav strip and white), there are no approach chips overlapping the images, and the figure '150 KB' is not counted up in view. The 150 KB tile with the film-reel texture is good. On mobile the tiles are a plain single column of cards.
- Open D-040 (visual-review invented-results-in-status-chips): Copy and plan rule: 'no invented pass or fail results', 'Forge has no measured pass rates to show', 'The counter reads 0 of 7 to 7 of 7'. The legacy 'what gates catch' section shows a '4 of 4 passed' tally and a green 'STOPPED' state on each of four rows, and the phase rail shows 'GATES PASSED 3 of 7' and a '3 OF 7' counter box, which present a result that no real project produced. The direction also bans 'an uptime or system status'. Fix: remove the tally and the STOPPED labels (or mark the state as an illustration, as the circled chip in features-gates does).
- Open D-041 (visual-review typeface-mix-off-system): design/direction.md fixes Familjen Grotesk for display and Instrument Sans for body, 'no Inter, no Space Grotesk'. The plan sections apply this (tight, heavy grotesk at scale against a calm sans, tracked caps at 13 px) and the scale contrast is strong. The legacy sections use a tall condensed all-caps display face with a serif body and italic serif chips, and the slate sections use a neutral grotesk with a serif body. That is three or four typographic voices on one page, and the plan faces appear on fewer than half of the captured sections.
- Escalated to the operator.

## Review 8 (2026-11-13T10:07:49.360Z)

Quality floor (scope: content-parity, claims, routes, accessibility, interactions, responsive, performance, design-fidelity, visual-review): not met (interactions, performance, design-fidelity, visual-review).

| Gate | Status | Findings |
| --- | --- | --- |
| content-parity | pass | 0 |
| claims | pass | 0 |
| routes | pass | 0 |
| accessibility | pass | 0 |
| interactions | fail | 12 |
| responsive | pass | 0 |
| performance | fail | 3 |
| design-fidelity | fail | 9 |
| visual-review | fail | 22 |

- Verified D-025 (accessibility color-contrast) with evidence/qa/review-8/accessibility.json
- Verified D-032 (visual-review second-visual-system-on-home) with evidence/qa/review-8/visual-review.json
- Verified D-033 (visual-review second-visual-system-on-features) with evidence/qa/review-8/visual-review.json
- Verified D-034 (visual-review hero-headline-unreadable-over-wall) with evidence/qa/review-8/visual-review.json
- Verified D-035 (visual-review what-forge-is-lines-not-light) with evidence/qa/review-8/visual-review.json
- Verified D-036 (visual-review contact-sheet-frames-empty) with evidence/qa/review-8/visual-review.json
- Verified D-037 (visual-review features-pipeline-axis-and-panel-broken) with evidence/qa/review-8/visual-review.json
- Verified D-038 (visual-review features-gates-dot-pattern-hurts-legibility) with evidence/qa/review-8/visual-review.json
- Verified D-039 (visual-review features-approaches-bento-is-equal-grid) with evidence/qa/review-8/visual-review.json
- Verified D-040 (visual-review invented-results-in-status-chips) with evidence/qa/review-8/visual-review.json
- Verified D-041 (visual-review typeface-mix-off-system) with evidence/qa/review-8/visual-review.json
- Open D-042 (visual-review legacy-design-system-on-home): Nine Home sections are captured in a different design system from the darkroom direction, and none of them is in the section plan or in content/copy.json (the Home plan ends with 'The composition: the nine scenes of the storyboard, in order, and nothing else', and copy.json carries home-stage and the scene ids only). They use a cream and charcoal ground, an all-caps condensed display face with a serif body, perforated-edge cards and a beige navigation bar with a square F logo and seven checkbox squares. The plan says the nav is 'A slim floating bar ... the FORGE wordmark ... with a small safelight-red filled square', that the fonts are 'Familjen Grotesk (display) and Instrument Sans (body)' and that there is 'no card grid anywhere on the home page'. The page is a dark film in scenes 1 to 9 and then switches to a second, unrelated site. The approach (APP-03 plus APP-02, nine scenes, one object, one camera) is not preserved as a complete method. Fix: the build must drop these sections or the plan and copy must be re-opened to include them; either way one design system, two families, one navigation.
- Open D-043 (visual-review legacy-design-system-on-features): Ten Features sections that the Features plan does not contain (plan ids: features-hero, features-pipeline, features-gates, features-approaches, features-repair-memory, features-questions, features-waitlist) render in two further foreign systems: a cream and charcoal condensed-caps system with perforated cards, and a slate-blue and white system with hard black offset shadows, thick borders, a serif body and a mute icon in the navigation. The plan's nav ('floating-glass-pill') is replaced by three different bars. These are the 'harsh square boxes with thick black borders and hard offset shadows' that awwwards.md names as crude brutalism. The Features page therefore carries duplicates of the pipeline (phase-rail, gate-frames), the gates (what-gates-catch), the approaches (advantages-reel, advantages-tape), the repair loop (repair-loop, retake-loop) and the FAQ (faq, plain-limits, operator-role) in styles that contradict the plan. Fix: remove or re-plan; the stale stage owns this if the plan was meant to include them.
- Open D-044 (visual-review home-stage-headline-collides-with-wall): Plan: 'The headline sits in HTML over that shadow, lower left ... the dark shadow of the footage fills the lower-left third', with a 'tiny sample-brief caption' as the smallest thing. In the render the display headline 'Every one of these was built by Forge.' sits on top of the left three tiles of the screenshot wall, so letters cross white and cream screenshot text, and the eyebrow 'Forge Harness, before launch' runs into the first tile edge. The subheadline 'Forge turns a brief into a finished website...' is cream text over a white Harbor tile and is close to unreadable. There is no person, desk, monitor or lamp visible: the plan's focal image (a seated silhouette under a red lamp facing a lit monitor) is absent, so the first screen reads as six pasted screenshots on a brown wash. On mobile the headline again overlaps the tiles ('these was' is cut by tile edges) and the wall is a rigid 3 x 2 block, not the 'cropped wall above, person low, headline in the shadow' recomposition.
- Open D-045 (visual-review home-what-forge-is-screens-not-dimmed): Plan: 'Behind them the screenshots are dimmed to about 55 percent so the lines read as light' and 'the monitor now fills about 70 percent of the frame'. In the render the four screenshots are at full brightness, tiled edge to edge with no monitor, and the three lines hang over a full-contrast AeroCraft screenshot whose own buttons and 'WHAT FORGE IS' label collide with the headline's first line. The third line and the stamps row are cut at the bottom of the frame, so the section's ending on 'seven small stamps B1 to B7' is not visible on desktop. On mobile the stamps are present as a list and the type is readable, but 'WHAT FORGE IS' sits on top of a screenshot's headline and the first line 'Forge turns' overlaps screenshot text.
- Open D-046 (visual-review home-contact-sheet-not-a-light-table): Plan: 'The one light scene: a real lit table of negatives', 'a bounded warm print-white slab with a soft falloff and a rim light', 14 frames 'in uneven rows of different sizes', and 'A loupe, a round lens with an amber rim, sits over one frame and magnifies the real photograph'. In the render the slab is a dark, dimmed photograph of a person's face, the 14 frames are a single strip of near-identical grey boxes (two larger), and there is no loupe lens or magnified photograph visible. The scene that was meant to be the one bright chapter is darker than its neighbours, so the planned rhythm (dark, dark, lit, red dark) is lost, and the circled frame 6 with its tick is the only designed moment. Mobile is a plain 2-column grid of grey buttons over a dimmed face, with the loupe panel not shown.
- Escalated to the operator.

## Review 9 (2026-11-13T10:16:18.417Z)

Quality floor: not met (seo, interactions, performance, design-fidelity, visual-review).

| Gate | Status | Findings |
| --- | --- | --- |
| content-parity | pass | 0 |
| claims | pass | 0 |
| licences | pass | 0 |
| secrets | pass | 0 |
| seo | fail | 2 |
| dependencies | pass | 14 |
| routes | pass | 0 |
| accessibility | pass | 0 |
| forms | pass | 0 |
| interactions | fail | 11 |
| responsive | pass | 0 |
| performance | fail | 3 |
| design-fidelity | fail | 9 |
| visual-review | fail | 19 |

- Verified D-042 (visual-review legacy-design-system-on-home) with evidence/qa/review-9/visual-review.json
- Verified D-043 (visual-review legacy-design-system-on-features) with evidence/qa/review-9/visual-review.json
- Verified D-044 (visual-review home-stage-headline-collides-with-wall) with evidence/qa/review-9/visual-review.json
- Verified D-045 (visual-review home-what-forge-is-screens-not-dimmed) with evidence/qa/review-9/visual-review.json
- Open D-047 (seo canonical-missing): / has no canonical URL (set site.url in src/site.json)
- Open D-048 (seo canonical-missing): /features has no canonical URL (set site.url in src/site.json)
- Open D-049 (visual-review home-stage-headline-over-wall): The plan says 'The headline sits in HTML over that shadow, lower left, at display scale' with the wall as the 'focal point' and the lit wall above it. In the render the 120 px headline 'Every one of these was built by Forge.' sits ON TOP of the bright screenshot wall: 'Every one' and 'was built' cross the Cold Cafe, Harbor and AeroCraft tiles, the subhead 'Forge turns a brief into a finished website. AI does the work. You…' is lost over the pale Harbor tile, and the eyebrow 'FORGE HARNESS, BEFORE LAUNCH' collides with the nav pill and the first tile row. The first screen is the page's one chance to sell it and the words are partly unreadable. On mobile the same overlap hits the 48 px headline and the eyebrow ('these was' over a bright tile). Fix: push the wall up and dim it (the plan's 'dark shadow fills the lower-left third'), keep the headline wholly on the dark zone, or scrim the area behind the text.
- Open D-050 (visual-review home-extra-sections-second-design-system): direction.json says 'The home page is the nine scenes of the storyboard, in order, and nothing else', 'Two families are the limit; no third face' (Familjen Grotesk + Instrument Sans), warm black #160F0D, 'no navy' and 'There is no card grid anywhere on the home page'. These eight sections are not in section-plan.json or content/copy.json (ids home-stage to home-last-stamp only) and are drawn in a different site: cream/beige paper ground, a tall condensed all-caps display face, a serif body face, ruled sprocket margins on the left, boxed 'readme / brief' source chips, a different nav (square tick-box gate lights, a rectangular red 'JOIN THE WAITLIST' tab with a clipped corner, a cream bar instead of the dark floating pill). Result: the page reads as two or three templates stitched together; the darkroom concept breaks at exactly the point where it should land the argument (count, compare, cost of skipping, FAQ, waitlist). advantages and cost-of-skipping also use rows of equal columns/cards. Fix: remove these sections or rebuild them in the dark system with the plan's faces and tokens, one nav, one footer.
- Open D-051 (visual-review features-extra-sections-second-design-system): section-plan.json lists seven Features sections (hero, pipeline, gates, approaches, repair-memory, questions, waitlist). The screenshots add ten more that the plan does not contain, drawn in the same off-brief systems as the home extras: cream paper with condensed caps and serif body (gate-frames, retake-loop), and features-phase-rail in a pale blue-white ground with a navy top bar, a mute icon, drop-shadow boxes and a different type face, which breaks 'no navy' and 'warm black #160F0D'. The nav changes shape between sections of one page. The legitimate dark sections (hero, gates, approaches, repair-memory, questions, waitlist) are a coherent system, so the page flips identity several times. Fix: delete the unplanned sections or re-specify them first in the plan and redraw them in the dark darkroom system.
- Open D-052 (visual-review home-what-forge-is-text-over-bright-screens): The plan says the screenshots are 'dimmed to about 55 percent so the lines read as light' and the monitor 'fills about 70 percent of the frame'. The render is a flat undimmed collage of six screenshots with no monitor frame, the small label 'WHAT FORGE IS' lands on top of the AeroCraft 'Request Mission Briefing' button, and the display lines run over bright tiles, with the third line cut off at the bottom of the capture ('AI agents research, design, write and…'). The seven stamps and the 'is not' line are not in view. On mobile the wall's bottom row (Mach 3.8 text) bleeds through the 'Forge turns a brief' headline. Fix: dim the wall to the specified 55 percent, drop the glow-free solid core behind the lines, and keep labels off the tile UI.
- Escalated to the operator.

## Review 10 (2026-11-13T19:10:58.070Z)

Quality floor (scope: visual-review): not met (visual-review).

| Gate | Status | Findings |
| --- | --- | --- |
| visual-review | fail | 1 |

- Verified D-015 (visual-review approach-not-preserved) with evidence/qa/review-10/visual-review.json
- Verified D-046 (visual-review home-contact-sheet-not-a-light-table) with evidence/qa/review-10/visual-review.json
- Verified D-049 (visual-review home-stage-headline-over-wall) with evidence/qa/review-10/visual-review.json
- Verified D-050 (visual-review home-extra-sections-second-design-system) with evidence/qa/review-10/visual-review.json
- Verified D-051 (visual-review features-extra-sections-second-design-system) with evidence/qa/review-10/visual-review.json
- Verified D-052 (visual-review home-what-forge-is-text-over-bright-screens) with evidence/qa/review-10/visual-review.json
- Open D-002 (design-fidelity card-monotony): 5 of 16 sections render as card grids (limit 25%)
- Open D-016 (performance score): / scores 80 (minimum 90)
- Open D-026 (interactions toggle-dead): A toggle on /features ("Is Forge a one-click generator?") changes nothing when clicked: aria-expanded stays false
- Open D-027 (interactions text-covered): /features: text has something laid over it at 1280px: "14 (under div.ft-hero__wash)"
- Open D-028 (interactions text-covered): /features: text has something laid over it at 390px: "14 (under div.ft-hero__wash)"
- Open D-029 (performance lcp): / Largest Contentful Paint is 5346 ms (budget 2500)
- Open D-030 (performance lcp): /features Largest Contentful Paint is 2706 ms (budget 2500)
- Open D-031 (design-fidelity approach-missing): APP-03 Interactive 3D Website needs webgl, and the site has none
- Open D-047 (seo canonical-missing): / has no canonical URL (set site.url in src/site.json)
- Open D-048 (seo canonical-missing): /features has no canonical URL (set site.url in src/site.json)
- Open D-053 (visual-review stale-visual-review): The visual review is of build 9a967edb2eb5737e, but the site is now de20d9fd29133eea

## Review 11 (2026-11-13T19:40:36.608Z)

Quality floor (scope: content-parity, claims, routes, accessibility, interactions, responsive, performance, design-fidelity, visual-review): not met (routes, accessibility, interactions, performance, design-fidelity, visual-review).

| Gate | Status | Findings |
| --- | --- | --- |
| content-parity | pass | 0 |
| claims | pass | 0 |
| routes | error | 0 |
| accessibility | error | 0 |
| interactions | fail | 6 |
| responsive | pass | 6 |
| performance | fail | 2 |
| design-fidelity | error | 0 |
| visual-review | fail | 12 |

- Verified D-016 (performance score) with evidence/qa/review-11/performance.json
- Verified D-026 (interactions toggle-dead) with evidence/qa/review-11/interactions.json
- Verified D-027 (interactions text-covered) with evidence/qa/review-11/interactions.json
- Verified D-028 (interactions text-covered) with evidence/qa/review-11/interactions.json
- Verified D-029 (performance lcp) with evidence/qa/review-11/performance.json
- Verified D-053 (visual-review stale-visual-review) with evidence/qa/review-11/visual-review.json
- Open D-002 (design-fidelity card-monotony): 5 of 16 sections render as card grids (limit 25%)
- Open D-018 (performance score): /features scores 81 (minimum 90)
- Open D-030 (performance lcp): /features Largest Contentful Paint is 2707 ms (budget 2500)
- Open D-031 (design-fidelity approach-missing): APP-03 Interactive 3D Website needs webgl, and the site has none
- Open D-047 (seo canonical-missing): / has no canonical URL (set site.url in src/site.json)
- Open D-048 (seo canonical-missing): /features has no canonical URL (set site.url in src/site.json)
- Open D-054 (routes gate-error): routes could not run: GATE_FAILED page.goto: Timeout 30000ms exceeded. Call log: [2m - navigating to "http://127.0.0.1:54085/features", waiting until "load"[22m
- Open D-055 (accessibility gate-error): accessibility could not run: GATE_FAILED page.goto: Timeout 30000ms exceeded. Call log: [2m - navigating to "http://127.0.0.1:53554/", waiting until "load"[22m
- Open D-056 (interactions interaction-check-error): /: the page broke while the toggles were operated: page.goto: Timeout 30000ms exceeded. Call log: [2m - navigating to "http://127.0.0.1:51798/", waiting until "load"[22m 
- Open D-057 (interactions details-dead): A collapsed section on / ("Can I try it without paying for AI?") does not open when clicked
- Open D-058 (design-fidelity gate-error): design-fidelity could not run: GATE_FAILED page.goto: Timeout 30000ms exceeded. Call log: [2m - navigating to "http://127.0.0.1:61822/features", waiting until "load"[22m
- Open D-059 (visual-review home-one-brief-four-films-empty-screens): The plan says 'Four screens hang in a staggered row ... each a real screenshot of the Cold Cafe Brew builds (cold-cafe-brew-home.jpg, cold-cafe-cinematic-home.jpg, cold-cafe-showroom-home.jpg, cold-cafe-spline-home.jpg)'. On desktop only the APP-03 screen shows its screenshot; the APP-02, APP-04 and APP-01 screens are empty dark rectangles with a chip and a caption under them, so the scene's whole idea (the same brief made four ways) is unreadable. The APP-01 screen also drops below the first viewport so its title is cut off. The brief sheet is a plain tilted polaroid of a coffee jar, not the planned 4-column sheet with a clip window and a beam splitting into four. On mobile the same four screens do load, so the desktop screens are probably gated behind a lazy-load or reveal state that never fires. Fix: load the four screenshots eagerly (or make the reveal not depend on scroll position), keep all four in the first screenful of the section, and draw the projector beam splitting through the sheet.
- Open D-060 (visual-review features-approaches-empty-tiles-equal-grid): The plan says 'the four approaches with real sample-brief builds (APP-01 to APP-04) show a real screenshot' and 'the APP-02 and APP-03 tiles each span two columns ... APP-01 and APP-04 are one-column tiles'. On desktop only the APP-01 tile shows a screenshot; Cinematic Scroll, Interactive 3D and Spline are empty dark tiles with just a title. The tiles are four equal boxes in a 2 x 2 block beside the 150 KB tile, with no two-column weighting, no screenshot bleeding off a tile edge and no overlapping approach chip: the equal-card grid that the craft guide names as a serious finding. On mobile the screenshots show but are cropped to a strip with no chip. Fix: load the screenshots, give APP-02 and APP-03 the two-column span and bleed the image off the tile edge, and put the tracked-capital approach chip over the image edge.
- Open D-061 (visual-review features-pipeline-placeholder-plate-broken-rail): The plan says 'a wide rail across the full width ... seven numbered step nodes joined by a line that fills with light', 'the 16-tick axis runs the full width ... with P0 and P15 at its ends' and the detail panel 'carries that step's real plate ... as a cropped picture'. On desktop the line joins only B1 to B2 and the other nodes float unjoined, the 16-tick axis is a short stub fragment at the far left with no P0 or P15 labels, and the panel's plate is a black dot pattern placeholder instead of the real brief print (the mobile render shows the real photograph, so desktop is the failing one). The panel is a large box with its right half empty and the APPROVED stamp hangs half out of the bottom of the capture. The page's signature moment reads as unfinished. Fix: draw the connecting line across all seven nodes, run the axis full width with both end labels, and load the real plate in the desktop panel.
- Open D-062 (visual-review home-last-stamp-stamp-covers-form): The plan says the stamp 'comes down on submit' and the stamp-shaped button is the call to action, with 'Gate 7 of 7' as a small label above the panel. In the render a finished 'APPROVED B7' stamp already sits over the top-right of the waitlist panel before anything has been submitted. On desktop it covers the right end of the email field and the hint line ('...is not decided yet' runs into its edge); on mobile it overlaps the EMAIL label and the top of the input. The form is the page's one action, so an obstruction on it is a usability fault, and showing 'APPROVED' on an empty form tells the visitor the step is already done. Fix: keep the stamp off the form until submit, or move the at-rest stamp clear of the field and hint with at least 16 px of space and mark it as decoration.

## Review 12 (2026-11-13T19:57:39.651Z)

Quality floor: not met (seo, performance, visual-review).

| Gate | Status | Findings |
| --- | --- | --- |
| content-parity | pass | 0 |
| claims | pass | 0 |
| licences | pass | 0 |
| secrets | pass | 0 |
| seo | fail | 2 |
| dependencies | pass | 14 |
| routes | pass | 0 |
| accessibility | pass | 0 |
| forms | pass | 0 |
| interactions | pass | 3 |
| responsive | pass | 6 |
| performance | fail | 5 |
| design-fidelity | pass | 7 |
| visual-review | fail | 12 |

- Verified D-002 (design-fidelity card-monotony) with evidence/qa/review-12/design-fidelity.json
- Verified D-030 (performance lcp) with evidence/qa/review-12/performance.json
- Verified D-031 (design-fidelity approach-missing) with evidence/qa/review-12/design-fidelity.json
- Verified D-054 (routes gate-error) with evidence/qa/review-12/routes.json
- Verified D-055 (accessibility gate-error) with evidence/qa/review-12/accessibility.json
- Verified D-056 (interactions interaction-check-error) with evidence/qa/review-12/interactions.json
- Verified D-057 (interactions details-dead) with evidence/qa/review-12/interactions.json
- Verified D-058 (design-fidelity gate-error) with evidence/qa/review-12/design-fidelity.json
- Open D-016 (performance score): / scores 80 (minimum 90)
- Open D-017 (performance tbt): / Total Blocking Time is 942 ms (budget 200)
- Open D-018 (performance score): /features scores 73 (minimum 90)
- Open D-019 (performance tbt): /features Total Blocking Time is 609 ms (budget 200)
- Open D-029 (performance lcp): / Largest Contentful Paint is 5346 ms (budget 2500)
- Open D-047 (seo canonical-missing): / has no canonical URL (set site.url in src/site.json)
- Open D-048 (seo canonical-missing): /features has no canonical URL (set site.url in src/site.json)
- Open D-059 (visual-review home-one-brief-four-films-empty-screens): The plan says 'Four screens hang in a staggered row ... each a real screenshot of the Cold Cafe Brew builds (cold-cafe-brew-home.jpg, cold-cafe-cinematic-home.jpg, cold-cafe-showroom-home.jpg, cold-cafe-spline-home.jpg)'. On desktop only the APP-03 screen shows its screenshot; the APP-02, APP-04 and APP-01 screens are empty dark rectangles with a chip and a caption under them, so the scene's whole idea (the same brief made four ways) is unreadable. The APP-01 screen also drops below the first viewport so its title is cut off. The brief sheet is a plain tilted polaroid of a coffee jar, not the planned 4-column sheet with a clip window and a beam splitting into four. On mobile the same four screens do load, so the desktop screens are probably gated behind a lazy-load or reveal state that never fires. Fix: load the four screenshots eagerly (or make the reveal not depend on scroll position), keep all four in the first screenful of the section, and draw the projector beam splitting through the sheet.
- Open D-060 (visual-review features-approaches-empty-tiles-equal-grid): The plan says 'the four approaches with real sample-brief builds (APP-01 to APP-04) show a real screenshot' and 'the APP-02 and APP-03 tiles each span two columns ... APP-01 and APP-04 are one-column tiles'. On desktop only the APP-01 tile shows a screenshot; Cinematic Scroll, Interactive 3D and Spline are empty dark tiles with just a title. The tiles are four equal boxes in a 2 x 2 block beside the 150 KB tile, with no two-column weighting, no screenshot bleeding off a tile edge and no overlapping approach chip: the equal-card grid that the craft guide names as a serious finding. On mobile the screenshots show but are cropped to a strip with no chip. Fix: load the screenshots, give APP-02 and APP-03 the two-column span and bleed the image off the tile edge, and put the tracked-capital approach chip over the image edge.
- Open D-061 (visual-review features-pipeline-placeholder-plate-broken-rail): The plan says 'a wide rail across the full width ... seven numbered step nodes joined by a line that fills with light', 'the 16-tick axis runs the full width ... with P0 and P15 at its ends' and the detail panel 'carries that step's real plate ... as a cropped picture'. On desktop the line joins only B1 to B2 and the other nodes float unjoined, the 16-tick axis is a short stub fragment at the far left with no P0 or P15 labels, and the panel's plate is a black dot pattern placeholder instead of the real brief print (the mobile render shows the real photograph, so desktop is the failing one). The panel is a large box with its right half empty and the APPROVED stamp hangs half out of the bottom of the capture. The page's signature moment reads as unfinished. Fix: draw the connecting line across all seven nodes, run the axis full width with both end labels, and load the real plate in the desktop panel.
- Open D-062 (visual-review home-last-stamp-stamp-covers-form): The plan says the stamp 'comes down on submit' and the stamp-shaped button is the call to action, with 'Gate 7 of 7' as a small label above the panel. In the render a finished 'APPROVED B7' stamp already sits over the top-right of the waitlist panel before anything has been submitted. On desktop it covers the right end of the email field and the hint line ('...is not decided yet' runs into its edge); on mobile it overlaps the EMAIL label and the top of the input. The form is the page's one action, so an obstruction on it is a usability fault, and showing 'APPROVED' on an empty form tells the visitor the step is already done. Fix: keep the stamp off the form until submit, or move the at-rest stamp clear of the field and hint with at least 16 px of space and mark it as decoration.

## Review 13 (2026-11-14T08:28:37.549Z)

Quality floor (scope: design-fidelity, visual-review): not met (visual-review).

| Gate | Status | Findings |
| --- | --- | --- |
| design-fidelity | pass | 6 |
| visual-review | fail | 20 |

- Verified D-059 (visual-review home-one-brief-four-films-empty-screens) with evidence/qa/review-13/visual-review.json
- Verified D-060 (visual-review features-approaches-empty-tiles-equal-grid) with evidence/qa/review-13/visual-review.json
- Verified D-061 (visual-review features-pipeline-placeholder-plate-broken-rail) with evidence/qa/review-13/visual-review.json
- Verified D-062 (visual-review home-last-stamp-stamp-covers-form) with evidence/qa/review-13/visual-review.json
- Open D-016 (performance score): / scores 80 (minimum 90)
- Open D-017 (performance tbt): / Total Blocking Time is 942 ms (budget 200)
- Open D-018 (performance score): /features scores 73 (minimum 90)
- Open D-019 (performance tbt): /features Total Blocking Time is 609 ms (budget 200)
- Open D-029 (performance lcp): / Largest Contentful Paint is 5346 ms (budget 2500)
- Open D-047 (seo canonical-missing): / has no canonical URL (set site.url in src/site.json)
- Open D-048 (seo canonical-missing): /features has no canonical URL (set site.url in src/site.json)
- Open D-063 (visual-review home-last-stamp-stamp-still-covers-form): This was reported in the last round and is still not fixed. The plan says the stamp-shaped button 'comes down on the hanging print on submit' and that 'A small Gate 7 of 7 label sits above the panel'. On desktop a finished 'APPROVED B7' stamp sits over the top-right of the waitlist panel before anything has been submitted. It covers the right end of the email input, and the hint line '...is not decided yet' runs into its edge. The form is the page's one action, and an APPROVED mark on an empty form tells the visitor the step is already done. The mobile capture also shows the six decision answers above the 'GATE 7 OF 7' label, so the answers come before the panel. The plan's mobile order is 'the closing line first ..., the full-width panel ..., then the photograph ..., then the answers as accordions'. Fix: keep the stamp off the panel until a successful submit, or park the resting stamp at least 16 px clear of the field and hint. On a phone, put the closing line and the panel before the answers.
- Open D-064 (visual-review features-pipeline-register-text-overlaps): The P7 detail panel 'ASSETS/REGISTER.JSON · FORGE-SITE' prints its keys and values on top of each other. 'media/video/*.mp4' sits over 'Pexels License', 'media/photo/*.jpg' over 'Pexels License' and 'showcase/*.jpg' over 'Forge own work', so the first three rows cannot be read on desktop or on mobile. The plan says the panel carries 'a title, one sentence' and the copy for the active approval. Here the panel is the signature moment of the Features page, and it shows broken text. The 16-station rail with P0 to P15 labels follows content/copy.json 'stations' and reads well. Fix: give the key column a fixed width (or a grid with minmax), so that long paths wrap inside their own column instead of running under the value.
- Open D-065 (visual-review home-seven-frames-strip-became-list-and-lights-lie): The plan says 'The film strip runs horizontally and is much wider than the viewport: the active frame is large and sharp in the projector gate at the centre-left ... the previous and next frames sit dim at the edges and are cropped by the viewport'. It also asks for 'A frame counter ... set large and tilted 3 to 6 degrees at the upper right' and 'a row of seven gate boxes B1 to B7'. On desktop the scene is now a sticky picture at the left with a scrolling text list of all seven frames at the right: the common sticky-scrollytelling template. There are no dim cropped neighbours and no row of gate boxes, and the counter is a small untilted chip ('Frame 3 of 7 B3'). The last round's capture showed the planned strip, so this is a regression. In the same capture the navigation's seven gate lights are all green with ticks while the list says 'FRAME 4 OF 7 · PENDING' and 'FRAME 5 OF 7 · PENDING'. The plan says the lights go green 'as the stamps land', and B4 and B5 never get a stamp, so the navigation states something false. The mobile vertical strip matches its plan. Fix: restore the horizontal pinned strip on desktop, with dim cropped neighbours, the large tilted counter and the gate-box row. Keep the B4 and B5 lights amber, with their clock icon, while those frames are pending.
- Open D-066 (visual-review features-hero-template-split): The plan says 'A full-bleed opening ... over the real footage video/darkroom-developing-10276358.mp4. The poster numeral 14 ... on the right and cropped by the right viewport edge ... the row of seven gate lights B1 to B7 on a hairline'. The render is a headline on the left and an ungraded photograph of stamps and paper on the right, with one button: the 'headline on the left and a photo on the right' hero that the craft guide lists as machine-made. There is no darkroom footage, no poster 14, no gate-light row, no red safelight wash and no hairline. The 16 / 14 / 7 figures from the copy sit in an equal three-column row below the fold. On mobile the same parts are merely stacked: headline, button, photo, then the figures. The copy (headline, subheadline, items 16 / 14 / 7) does not conflict with the planned composition, so the defect is in the build. Fix: build the planned composition. That means the darkroom footage graded warm black with the safelight wash, the 14 at up to 224 px cropped by the right edge and overlapped 64 px by the text block, the gate-light row on a hairline, and the 16 and 7 as smaller captions. The photograph goes.
- Open D-067 (visual-review home-what-forge-is-split-not-lines-of-light): The plan says 'the monitor now fills about 70 percent of the frame and its edges leave the frame left, right and top ... The three display lines hang in front of the screen ... so they overlap the screen's lower edge'. It also asks for 'seven small square-shouldered stamp impressions B1 to B7 ... each 40 px, tilted 3 to 6 degrees and cropped at the left edge'. On desktop the scene is a two-column split instead: the headline at the left, and at the right a small browser frame of one Cold Cafe Brew build with a tilted brief card over it. The type does not overlap the screen, the screen does not leave the frame, and the six builds are reduced to one. The stamps are a row of seven equal ruled columns (B1 to B7 with 'YOU APPROVE IT'), the equal-card row the craft guide warns about, with no tilt and no crop. This scene is the second beat of the one-camera film, and it now looks like a standard SaaS feature split. Fix: put the wall of real builds at about 70 percent of the frame, bleeding off three edges and dimmed to about 55 percent. Set the three lines over its lower edge as light, and make the stamps tilted, cropped impressions.
- Open D-068 (visual-review home-screening-room-no-glass-equal-columns): The plan says 'The glass plate, a layered crop of one sample build, is lifted out of the screen and floats in front of the screen's right side, overlapping the screen edge by about 80 px'. It also says 'A title card sits at the upper left of the screen, overlapping its corner' and 'the seat photograph cuts across the lower fifth of the frame as silhouettes'. On desktop there is no glass plate on screen. The title card is a flat bar fixed to the bottom of the screen, and no seat silhouettes cross the frame. Under the scrubber, the copy's three items ('Choose a build', 'Read the title card', 'Turn the glass') are set as three equal ruled columns: the 'three equal cards in a row' pattern. 'Turn the glass' now describes an object the visitor cannot find. The screen of real builds, the filmstrip scrubber and the warm cinema dark are good. Fix: add the floating glass plate (a poster plate on touch), overlap the title card on the screen's upper-left corner, crop the seat photograph along the bottom, and fold the three how-to lines into small captions next to the parts they describe.

## Review 14 (2026-11-14T09:46:05.356Z)

Quality floor (scope: design-fidelity, visual-review): not met (visual-review).

| Gate | Status | Findings |
| --- | --- | --- |
| design-fidelity | pass | 6 |
| visual-review | fail | 16 |

- Verified D-063 (visual-review home-last-stamp-stamp-still-covers-form) with evidence/qa/review-14/visual-review.json
- Verified D-064 (visual-review features-pipeline-register-text-overlaps) with evidence/qa/review-14/visual-review.json
- Verified D-065 (visual-review home-seven-frames-strip-became-list-and-lights-lie) with evidence/qa/review-14/visual-review.json
- Verified D-066 (visual-review features-hero-template-split) with evidence/qa/review-14/visual-review.json
- Verified D-067 (visual-review home-what-forge-is-split-not-lines-of-light) with evidence/qa/review-14/visual-review.json
- Open D-016 (performance score): / scores 80 (minimum 90)
- Open D-017 (performance tbt): / Total Blocking Time is 942 ms (budget 200)
- Open D-018 (performance score): /features scores 73 (minimum 90)
- Open D-019 (performance tbt): /features Total Blocking Time is 609 ms (budget 200)
- Open D-029 (performance lcp): / Largest Contentful Paint is 5346 ms (budget 2500)
- Open D-047 (seo canonical-missing): / has no canonical URL (set site.url in src/site.json)
- Open D-048 (seo canonical-missing): /features has no canonical URL (set site.url in src/site.json)
- Open D-068 (visual-review home-screening-room-no-glass-equal-columns): Not fixed since the last round, and this section's plan has not been rewritten. The plan says 'The glass plate, a layered crop of one sample build, is lifted out of the screen and floats in front of the screen's right side, overlapping the screen edge by about 80 px', 'A title card sits at the upper left of the screen, overlapping its corner' and 'the seat photograph cuts across the lower fifth of the frame as silhouettes along the bottom edge'. On desktop there is still no glass plate. The title card is a flat bar fixed to the bottom of the screen ('Harbor Home Renovations ... APP-01 FULL WEBSITE'), and no seat silhouettes cross the frame. Under the scrubber, the copy's three items ('Choose a build', 'Read the title card', 'Turn the glass') are set as three equal columns with red rules: the equal-card row the craft guide warns against. 'Turn the glass' ('A plate lifted from one sample build tilts a few degrees with the pointer') describes an object the visitor cannot find. On mobile the same three items stack as a ruled list under the scrubber, and the plan's poster glass plate is missing there as well. The cinema footage, the large screen of a real build and the filmstrip scrubber are good. Fix: add the floating glass plate (a poster plate on touch) overlapping the screen's right edge by about 80 px. Move the title card so it overlaps the screen's upper-left corner. Crop the seat photograph along the bottom fifth. Turn the three how-to lines into small captions beside the parts they describe.
- Open D-069 (visual-review nav-gate-lights-state-false-approvals): The navigation plan says the seven gate lights are 'amber (#D9A441) while pending and fixer green (#8FB59A) once passed, each with an accessible name such as Gate B3, passed and a tick inside the green ones', and that they 'tick from amber to green as the stamps land in the seven-frame scene'. In the seven-frames capture all seven lights are green with ticks, while the list beside them says 'FRAME 4 OF 7 · PENDING, WAITS FOR PAID ASSETS AND PLUGINS' and 'FRAME 5 OF 7 · PENDING, WAITS FOR INTEGRATIONS'. They stay all green with ticks through one-brief-four-films, the contact sheet and the last stamp. B4 and B5 never get a stamp, so the navigation tells every visitor that two approvals were given when the page says they were not. The lights also disagree between pages: on the first screen of Home, B1 is already green before any stamp has landed. On Features B1 is green and the rest amber, and on Questions all seven are amber, whereas the plan says the lights 'stay green on Features once passed'. Fix: B4 and B5 stay amber, with their clock icon and a 'pending' accessible name, whenever their frames are pending. Turn a light green only when its stamp lands. Carry the same state to Features and Questions.
- Open D-070 (visual-review home-into-the-screen-signature-is-a-centred-card): The plan calls this the 'Signature moment of the Home page'. It says 'The last screenshot plate scales up past the viewport so its pixels become vertical red and green stripes ... that part like curtains from the centre', with the projector footage 'graded to warm black with its warm white cone at 18 to 30 percent' and 'the Skip the reel link at the lower left'. The desktop capture is unchanged from the last round. A Saltline screenshot sits as a centred rounded card over light, flat grey projector footage that is much brighter than the darkroom grade of every other scene. No stripes and no seam are visible, and Skip the reel is not on screen. The phone capture is the same centred card, smaller, with the Skip the reel button at the lower left. A centred box over a photograph is the opposite of the 'one fast move' the direction builds the film around, and in a still it reads as a template media block. Fix: grade the footage to warm black with the cone at 18 to 30 percent. Let the screenshot fill and overflow the frame, then split into red and green stripes that open to a seam about 40 percent wide (a still of the half-open stripes on fallback devices). Show Skip the reel at the lower left on desktop.

## Review 15 (2026-11-14T10:39:22.698Z)

Quality floor (scope: design-fidelity, visual-review): not met (visual-review).

| Gate | Status | Findings |
| --- | --- | --- |
| design-fidelity | pass | 5 |
| visual-review | fail | 16 |

- Verified D-068 (visual-review home-screening-room-no-glass-equal-columns) with evidence/qa/review-15/visual-review.json
- Verified D-069 (visual-review nav-gate-lights-state-false-approvals) with evidence/qa/review-15/visual-review.json
- Verified D-070 (visual-review home-into-the-screen-signature-is-a-centred-card) with evidence/qa/review-15/visual-review.json
- Open D-016 (performance score): / scores 80 (minimum 90)
- Open D-017 (performance tbt): / Total Blocking Time is 942 ms (budget 200)
- Open D-018 (performance score): /features scores 73 (minimum 90)
- Open D-019 (performance tbt): /features Total Blocking Time is 609 ms (budget 200)
- Open D-029 (performance lcp): / Largest Contentful Paint is 5346 ms (budget 2500)
- Open D-047 (seo canonical-missing): / has no canonical URL (set site.url in src/site.json)
- Open D-048 (seo canonical-missing): /features has no canonical URL (set site.url in src/site.json)
- Open D-071 (visual-review home-into-the-screen-curtains-half-height-mismatched): This is the plan's 'Signature moment of the Home page'. The current composition says: 'the Cold Cafe cinematic build fills the frame edge to edge, then splits down the middle and parts like curtains as the visitor scrolls, opening a seam onto the real projector footage graded to warm black'. Its focal point is 'The real screenshot splitting down the middle and parting'. The curtain split is now built, and the projector footage is graded dark, which fixes part of the last round's finding. But the two halves fill only the top half of the frame, about 450 of 900 px, with bare footage below them, so the screenshot never fills the frame edge to edge. The halves also do not read as one image parting. The left curtain shows the end of the headline ('ss, / wly.') and the right curtain shows its start ('One glass, told slowly.'), so the still looks like two mismatched copies of one screenshot. On mobile only two thin slivers remain at the top, under the navigation pill. At rest this reads as a broken layout, not a pass through a screen. Fix: size each half to the full section height (100vh). Give the left half the left side of the screenshot (object-position left) and the right half the right side, so that closing the seam rebuilds the image. On phones, start the wipe with the screenshot covering the first screen.
- Open D-072 (visual-review home-screening-room-mobile-glass-covers-caption): The last round's desktop finding is fixed. The glass plate now floats off the screen's right edge, and the title card overlaps the screen's upper-left corner ('Its title card overlaps the screen's upper-left corner. A glass plate ... floats off the screen's right edge by about 80 px'). On mobile, however, the glass plate sits on top of the 'Turn the glass' caption. It covers the right half of the copy line 'A plate lifted from one sample build tilts a few degrees with the pointer. Where a photograph in a build is stock, its caption says so.', which reads 'A plate lifted from one sample build / degrees with the pointer. Where a p / a build is stock'. That copy is the stock-photo disclosure, and it is unreadable. The plan's mobile composition is 'The screen full width with the card at its corner and the plate resting at the lower right, then the captions in order and the scrubber'. The captions are also drawn inside the screen's border box rather than after it. On desktop the title card covers the build's own header and navigation, hiding part of the evidence. Fix: on phones, rest the plate at the lower-right corner of the screen image (inside the screen's bounds) and start the captions below it with no overlap. On desktop, shift the title card up and left so that it overlaps the frame corner rather than the build's navigation.
- Open D-073 (visual-review home-contact-sheet-no-loupe-screenshots-not-negatives): Not fixed for two rounds. The plan asks for 'the real footage video/lighttable-negatives-10276474.mp4', '14 numbered hit areas in uneven rows of different sizes (two larger, the rest small)' and 'A loupe, a round lens with an amber rim, sits over one frame and magnifies the real photograph photo/negatives-loupe-29751956.jpg'. The plan's hierarchy puts 'the loupe over the magnified frame' first. The render still repeats the same six build screenshots as 14 equal frames in two even rows of seven on desktop, and as a two-column grid of equal frames on mobile. No loupe is visible at rest at either width. The locked copy tells the visitor 'Move the loupe over a frame to read its number: Gate 1 of 14, and on to Gate 14 of 14.', so phone and keyboard visitors are directed to an interactive object that does not appear. It reads as a broken interaction. The slab is also a rounded box inside the column; the plan says it is 'cropped by the left and right viewport edges so it bleeds off both sides'. The tilted sheet, the gate names, the red grease-pencil circle and the green tick work well. Fix: put the real negatives behind the frames, make two frames larger, bleed the slab off both edges, and show the amber-rimmed loupe resting over one frame before any pointer movement (a tap-to-magnify panel on phones, as planned).

## Review 16 (2026-11-16T06:30:38.270Z)

Quality floor (scope: design-fidelity, visual-review): not met (visual-review).

| Gate | Status | Findings |
| --- | --- | --- |
| design-fidelity | pass | 7 |
| visual-review | fail | 11 |

- Verified D-071 (visual-review home-into-the-screen-curtains-half-height-mismatched) with evidence/qa/review-16/visual-review.json
- Verified D-072 (visual-review home-screening-room-mobile-glass-covers-caption) with evidence/qa/review-16/visual-review.json
- Verified D-073 (visual-review home-contact-sheet-no-loupe-screenshots-not-negatives) with evidence/qa/review-16/visual-review.json
- Open D-016 (performance score): / scores 80 (minimum 90)
- Open D-017 (performance tbt): / Total Blocking Time is 942 ms (budget 200)
- Open D-018 (performance score): /features scores 73 (minimum 90)
- Open D-019 (performance tbt): /features Total Blocking Time is 609 ms (budget 200)
- Open D-029 (performance lcp): / Largest Contentful Paint is 5346 ms (budget 2500)
- Open D-047 (seo canonical-missing): / has no canonical URL (set site.url in src/site.json)
- Open D-048 (seo canonical-missing): /features has no canonical URL (set site.url in src/site.json)
- Open D-074 (visual-review home-four-films-desktop-screens-empty): Fixed since the last round: the four beams now run from the brief sheet to the screens, and the polaroid is cropped tighter on the jar. New problem: at desktop width two of the four hanging screens are empty dark rectangles. APP-01 'The starter website' and APP-04 'Spline' show no screenshot, so half of 'One brief. Four websites.' has nothing to show. The plan's composition says 'Four soft beams run from the sheet to the four screens', and its imageTreatment says 'Real screenshots of Forge's own builds ... They are the same brief made four ways'. On mobile the APP-01 screenshot does render, so the files exist. The images are loading="lazy" (site/src/sections/APP-03/HomeOneBriefFourFilms.astro:42) and do not load while the screens are staggered or transformed in this scene. The section's focal point and its proof are missing. Fix: load these four screenshots eagerly, or with an IntersectionObserver on the section rather than on each transformed screen, so that all four are painted when the scene is in view. Then capture again.
- Open D-075 (visual-review features-approaches-open-row-empty): The plan's hierarchy puts '2 the open row and its screenshots' second, and its composition says 'Choosing a row opens it in place to the build screenshots full width'. On desktop the open APP-01 row shows two large empty dark frames, about 580 x 360 px each, where the Cold Cafe Brew and Harbor Home screenshots belong. The section's focal point ('The open row and its real build screenshots') is a blank area. On mobile the open row's screenshot renders, so this is the lazy-loading problem again (site/src/sections/APP-03/FeaturesApproaches.astro:68, loading="lazy" inside a collapsed row that is opened by script). The chart itself reads well: the amber codes, the needs/never/allowed marks and the thumbnails. Fix: load the open row's screenshots eagerly. Or set loading to eager when a row is expanded, and show each frame's poster or alt caption until the image paints, so that a frame is never empty.

## Review 17 (2026-11-16T07:13:47.020Z)

Quality floor (scope: design-fidelity, visual-review): not met (design-fidelity, visual-review).

| Gate | Status | Findings |
| --- | --- | --- |
| design-fidelity | fail | 9 |
| visual-review | fail | 10 |

- Verified D-074 (visual-review home-four-films-desktop-screens-empty) with evidence/qa/review-17/visual-review.json
- Verified D-075 (visual-review features-approaches-open-row-empty) with evidence/qa/review-17/visual-review.json
- Open D-016 (performance score): / scores 80 (minimum 90)
- Open D-017 (performance tbt): / Total Blocking Time is 942 ms (budget 200)
- Open D-018 (performance score): /features scores 73 (minimum 90)
- Open D-019 (performance tbt): /features Total Blocking Time is 609 ms (budget 200)
- Open D-029 (performance lcp): / Largest Contentful Paint is 5346 ms (budget 2500)
- Open D-031 (design-fidelity approach-missing): APP-03 Interactive 3D Website needs webgl, and the site has none
- Open D-047 (seo canonical-missing): / has no canonical URL (set site.url in src/site.json)
- Open D-048 (seo canonical-missing): /features has no canonical URL (set site.url in src/site.json)
- Open D-076 (design-fidelity reduced-motion-hidden): With reduced motion, text stays hidden: "06 Interactions"
- Open D-077 (visual-review seven-frames-empty-gate): On desktop the projector gate, which the section plan names as the focal point, is an empty black rectangle: only the sprocket border, the 'Frame 3 of 7 B3' counter and the APPROVED stamp sit on nothing. The plan says: 'A projector gate pinned on the left shows the current approval large, a real image for each with its stamp or the amber PENDING tag', with hierarchy '1 the active real frame in the gate'. On mobile the same list item does show its photograph, so the plate exists and the desktop gate is not painting it. This is likely a video frame that plays only while active, with no poster. Fix: give every gate frame a poster or still image that paints before and without playback, so the gate is never empty at any scroll position.
- Open D-078 (visual-review features-gates-empty-photo): The left column holds an empty bordered box where the photograph should be. The plan says: 'Left: the eyebrow, h2 and lead, a real photograph of negatives under a loupe, then the three failure stories', and the visual imageTreatment says 'One real photograph, a light table with negatives and a loupe.' An empty frame on a dark ground reads as a broken or placeholder tile. Fix: load the negatives-under-a-loupe photograph into that slot with a poster or eager load, or remove the slot if the asset is missing.
- Open D-079 (visual-review what-forge-is-mobile-empty-browser-frame): On a phone the browser frame behind the brief card is empty black: the URL bar 'cold-cafe-brew · built by Forge' shows, but no site screenshot shows under it. The plan's mobile line is: 'Under 640 px: the three lines, then the brief card over the browser frame of the site', and the focal point is 'The brief over the site built from it.' Without the site, the real input / real output pairing that this section exists for is lost. On desktop the same frame does show the Cold Cafe Brew screenshot. Fix: make the screenshot paint at mobile widths (a source or srcset missing for the small breakpoint, or lazy loading that never fires), and keep the brief card over its lower edge.
- Open D-080 (visual-review screening-room-title-card-collides): On desktop the 'Harbor Home Renovations' title card sits above the screen and covers the section's intro sentence ('Forge's own builds, from sample briefs. Choose a reel and the screen changes'), so the word 'changes' is cut off under the card: text over text, unreadable. The plan says: 'Its title card overlaps the screen's upper-left corner.' Here it floats free of the screen and over the copy instead. Fix: anchor the title card to the screen's upper-left corner, overlapping the screenshot rather than the heading block, and give the intro text its own clear space above the pinned room.

## Review 18 (2026-11-16T07:27:21.158Z)

Quality floor (scope: design-fidelity, visual-review): met.

| Gate | Status | Findings |
| --- | --- | --- |
| design-fidelity | pass | 8 |
| visual-review | pass | 7 |

- Verified D-031 (design-fidelity approach-missing) with evidence/qa/review-18/design-fidelity.json
- Verified D-076 (design-fidelity reduced-motion-hidden) with evidence/qa/review-18/design-fidelity.json
- Verified D-077 (visual-review seven-frames-empty-gate) with evidence/qa/review-18/visual-review.json
- Verified D-078 (visual-review features-gates-empty-photo) with evidence/qa/review-18/visual-review.json
- Verified D-079 (visual-review what-forge-is-mobile-empty-browser-frame) with evidence/qa/review-18/visual-review.json
- Verified D-080 (visual-review screening-room-title-card-collides) with evidence/qa/review-18/visual-review.json
- Open D-016 (performance score): / scores 80 (minimum 90)
- Open D-017 (performance tbt): / Total Blocking Time is 942 ms (budget 200)
- Open D-018 (performance score): /features scores 73 (minimum 90)
- Open D-019 (performance tbt): /features Total Blocking Time is 609 ms (budget 200)
- Open D-029 (performance lcp): / Largest Contentful Paint is 5346 ms (budget 2500)
- Open D-047 (seo canonical-missing): / has no canonical URL (set site.url in src/site.json)
- Open D-048 (seo canonical-missing): /features has no canonical URL (set site.url in src/site.json)

