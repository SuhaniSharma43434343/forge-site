# QA/QC report: forge-site

Review 18, 2026-11-16T07:27:21.164Z. Quality floor over the gates in scope (design-fidelity, visual-review): met.

Written by the QA Verifier from gate evidence. A defect is closed only when a later review, with fresh evidence, no longer finds it; nothing here rests on a builder's own report.

## By parameter

| Parameter | Result | Gates | Basis |
| --- | --- | --- | --- |
| Usability | not checked in this review | routes, forms, interactions, performance | Automated gates |
| Design | passes; not checked: accessibility | accessibility, design-fidelity | Automated gates |
| Creativity | passes | visual-review | A model reviewing screenshots: judgement, not measurement |
| Content | not checked in this review | content-parity, claims, seo | Automated gates |
| Responsiveness | not checked in this review | responsive | Automated gates |
| Release safety | not checked in this review | licences, secrets, dependencies | Automated gates |

## Screenshots by page

| Page | Viewport | Screenshots |
| --- | --- | --- |
| features | desktop | 7: evidence/visual/features-desktop-features-approaches.jpg, evidence/visual/features-desktop-features-gates.jpg, evidence/visual/features-desktop-features-hero.jpg, ... |
| features | mobile | 7: evidence/visual/features-mobile-features-approaches.jpg, evidence/visual/features-mobile-features-gates.jpg, evidence/visual/features-mobile-features-hero.jpg, ... |
| home | desktop | 9: evidence/visual/home-desktop-home-contact-sheet.jpg, evidence/visual/home-desktop-home-into-the-screen.jpg, evidence/visual/home-desktop-home-last-stamp.jpg, ... |
| home | mobile | 9: evidence/visual/home-mobile-home-contact-sheet.jpg, evidence/visual/home-mobile-home-into-the-screen.jpg, evidence/visual/home-mobile-home-last-stamp.jpg, ... |
| questions | desktop | 4: evidence/visual/questions-desktop-questions-desk.jpg, evidence/visual/questions-desktop-questions-hero.jpg, evidence/visual/questions-desktop-questions-open.jpg, ... |
| questions | mobile | 4: evidence/visual/questions-mobile-questions-desk.jpg, evidence/visual/questions-mobile-questions-hero.jpg, evidence/visual/questions-mobile-questions-open.jpg, ... |

## What was tested

| Gate | Status | Findings | Evidence |
| --- | --- | --- | --- |
| design-fidelity | pass | 8 | evidence/qa/review-18/design-fidelity.json |
| visual-review | pass | 7 | evidence/qa/review-18/visual-review.json |

## Defects

### D-001 - unsourced-claim (serious, claims)

- Status: Verified fixed in review 2
- Where: /
- What is wrong: Claim without a source or client flag: "Each promise on the left meets the gate on the right.Speed-firstForgeSpeed-firstpromise'Fastest AI website builder for simple marketing sites'promise'Get online"
- Reproduce: `forge gates forge-site --gate claims` (finding `unsourced-claim`)
- Found in review 1; evidence: evidence/qa/review-1/claims.json
- Repair tasks: repair-1-design
- Verification evidence: evidence/qa/review-2/claims.json

### D-002 - card-monotony (serious, design-fidelity)

- Status: Verified fixed in review 12
- What is wrong: 5 of 16 sections render as card grids (limit 25%)
- Reproduce: `forge gates forge-site --gate design-fidelity` (finding `card-monotony`)
- Found in review 1; evidence: evidence/qa/review-9/design-fidelity.json, evidence/visual/home-desktop-home-stage.jpg, evidence/visual/home-desktop-home-what-forge-is.jpg, evidence/visual/home-desktop-home-into-the-screen.jpg, evidence/visual/home-desktop-home-reel-opens.jpg, evidence/visual/home-desktop-home-seven-frames.jpg, evidence/visual/home-desktop-home-one-brief-four-films.jpg, evidence/visual/home-desktop-home-screening-room.jpg, evidence/visual/home-desktop-home-contact-sheet.jpg, evidence/visual/home-desktop-home-last-stamp.jpg, evidence/visual/features-desktop-features-hero.jpg, evidence/visual/features-desktop-features-pipeline.jpg, evidence/visual/features-desktop-features-gates.jpg, evidence/visual/features-desktop-features-approaches.jpg, evidence/visual/features-desktop-features-repair-memory.jpg, evidence/visual/features-desktop-features-questions.jpg, evidence/visual/features-desktop-features-waitlist.jpg, evidence/visual/home-mobile-home-stage.jpg, evidence/visual/home-mobile-home-what-forge-is.jpg, evidence/visual/home-mobile-home-into-the-screen.jpg, evidence/visual/home-mobile-home-reel-opens.jpg, evidence/visual/home-mobile-home-seven-frames.jpg, evidence/visual/home-mobile-home-one-brief-four-films.jpg, evidence/visual/home-mobile-home-screening-room.jpg, evidence/visual/home-mobile-home-contact-sheet.jpg, evidence/visual/home-mobile-home-last-stamp.jpg, evidence/visual/features-mobile-features-hero.jpg, evidence/visual/features-mobile-features-pipeline.jpg, evidence/visual/features-mobile-features-gates.jpg, evidence/visual/features-mobile-features-approaches.jpg, evidence/visual/features-mobile-features-repair-memory.jpg, evidence/visual/features-mobile-features-questions.jpg, evidence/visual/features-mobile-features-waitlist.jpg
- Repair tasks: repair-1-design
- Verification evidence: evidence/qa/review-12/design-fidelity.json, evidence/visual/home-desktop-home-stage.jpg, evidence/visual/home-desktop-home-what-forge-is.jpg, evidence/visual/home-desktop-home-into-the-screen.jpg, evidence/visual/home-desktop-home-reel-opens.jpg, evidence/visual/home-desktop-home-seven-frames.jpg, evidence/visual/home-desktop-home-one-brief-four-films.jpg, evidence/visual/home-desktop-home-screening-room.jpg, evidence/visual/home-desktop-home-contact-sheet.jpg, evidence/visual/home-desktop-home-last-stamp.jpg, evidence/visual/features-desktop-features-hero.jpg, evidence/visual/features-desktop-features-pipeline.jpg, evidence/visual/features-desktop-features-gates.jpg, evidence/visual/features-desktop-features-approaches.jpg, evidence/visual/features-desktop-features-repair-memory.jpg, evidence/visual/features-desktop-features-questions.jpg, evidence/visual/features-desktop-features-waitlist.jpg, evidence/visual/home-mobile-home-stage.jpg, evidence/visual/home-mobile-home-what-forge-is.jpg, evidence/visual/home-mobile-home-into-the-screen.jpg, evidence/visual/home-mobile-home-reel-opens.jpg, evidence/visual/home-mobile-home-seven-frames.jpg, evidence/visual/home-mobile-home-one-brief-four-films.jpg, evidence/visual/home-mobile-home-screening-room.jpg, evidence/visual/home-mobile-home-contact-sheet.jpg, evidence/visual/home-mobile-home-last-stamp.jpg, evidence/visual/features-mobile-features-hero.jpg, evidence/visual/features-mobile-features-pipeline.jpg, evidence/visual/features-mobile-features-gates.jpg, evidence/visual/features-mobile-features-approaches.jpg, evidence/visual/features-mobile-features-repair-memory.jpg, evidence/visual/features-mobile-features-questions.jpg, evidence/visual/features-mobile-features-waitlist.jpg

### D-003 - features-tape-section-graphite-inter (critical, visual-review)

- Status: Verified fixed in review 2
- Where: features-advantages-reel
- What is wrong: The advantages-reel tape screenshots show a different site: slate-navy ground, an Inter-style sans for every heading, white frame marks, a mute icon in the nav and a plain FORGE wordmark, with soft grey cards and flat black offset shadows. direction.md says 'No navy ... or fall back to the Graphite and Inter look' and the plan asks for 'Warm carbon projection ground (#1B1714)' with Big Shoulders Display and Newsreader. Either this section renders with a stale or foreign stylesheet or the build serves an older look. Fix: make the tape state use the manila/carbon tokens, Big Shoulders and Newsreader and the standard nav, then re-shoot.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `features-tape-section-graphite-inter`)
- Found in review 1; evidence: evidence/qa/review-1/visual-review.json
- Repair tasks: repair-1-design
- Verification evidence: evidence/qa/review-2/visual-review.json

### D-004 - reel-held-frame-text-illegible (serious, visual-review)

- Status: Verified fixed in review 2
- Where: home-reel
- What is wrong: On desktop the held frame B3 puts its gate title, sentence and source chip (right third of the viewfinder) in mid-grey on a mid-grey panel, about 1.3:1 contrast, so 'COPY, LOCKED WORD FOR WORD' is close to unreadable. The plan says 'Newsreader 400 at 18 px for the sentence in carbon on the frame face' and that the tone step goes toward carbon while text stays readable. Fix: keep the text colour fixed to carbon or manila by tone step so contrast stays at 4.5:1 or better at every step.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `reel-held-frame-text-illegible`)
- Found in review 1; evidence: evidence/qa/review-1/visual-review.json
- Repair tasks: repair-1-design
- Verification evidence: evidence/qa/review-2/visual-review.json

### D-005 - faq-stamps-cover-text (serious, visual-review)

- Status: Verified fixed in review 2
- Where: home-faq
- What is wrong: The 'NOT APPROVED B7' stamp lands on the Q7 question row and covers the end of 'WITHOUT MY APPROVAL?', and it is not stamp green. On Features the 'APPROVED DEMO' stamp hides the first line of the side note ('Side note: forge demo spends nothing on AI'). The plan says the stamp overlaps the row border by 24 px and never obscures text; an APPROVED stamp on a no-spend note also breaks the rule that green marks a human approval. Fix: move each stamp onto the row border or the note corner clear of the text, and use a neutral 'NO AI SPEND' mark on the note.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `faq-stamps-cover-text`)
- Found in review 1; evidence: evidence/qa/review-1/visual-review.json
- Repair tasks: repair-1-design
- Verification evidence: evidence/qa/review-2/visual-review.json

### D-006 - operator-tabs-broken-mobile (serious, visual-review)

- Status: Verified fixed in review 2
- Where: features-operator-role
- What is wrong: At phone width the tab bar is broken: a black block sits over the 'Cursor, step mode' tab and cuts its label to 'MODE', so the second tab cannot be read or tapped with confidence. The plan asks for 'two square-cornered tabs ... Claude Code and Cursor, step mode'. Fix: let the two tabs stack or share the width at 56 px each with wrapped labels.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `operator-tabs-broken-mobile`)
- Found in review 1; evidence: evidence/qa/review-1/visual-review.json
- Repair tasks: repair-1-design
- Verification evidence: evidence/qa/review-2/visual-review.json

### D-007 - advantages-first-figure-lost (serious, visual-review)

- Status: Verified fixed in review 2
- Where: home-advantages
- What is wrong: The first counted figure '16' bleeds so far off the left edge that only the right side of the '6' shows on desktop and the 16 is cut to a sliver on mobile; its title '16 PHASES, 7 HUMAN GATES' and text then run over the sprocket ticks of the frame-counter strip. The plan says the first figure 'bleeds 6 percent off the left viewport edge' and the row reads as stepped film. Fix: reduce the bleed to about 6 percent, so the 16 stays readable, and move the text clear of the strip.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `advantages-first-figure-lost`)
- Found in review 1; evidence: evidence/qa/review-1/visual-review.json
- Repair tasks: repair-1-design
- Verification evidence: evidence/qa/review-2/visual-review.json

### D-008 - legacy-graphite-navy-sections-captured (serious, visual-review)

- Status: Verified fixed in review 3
- Where: features-advantages-tape / features-phase-rail (both viewports)
- What is wrong: Two captured sections, features-advantages-tape and features-phase-rail, are in no section-plan entry and render in the retired look: slate-navy ground, Inter-style sans headings, white frame marks, a mute icon in the nav, offset-shadow cards and orange-red stamps. direction.md bans navy and a third face, and the spec's identity is manila, carbon, signal red #B8321A and stamp green #2F4A3A in Big Shoulders Display plus Newsreader. If the build still renders these sections they break the whole film-leader system and read as a generic SaaS template; if not, the screenshots are stale and must be recaptured. Fix: remove or rebuild these sections from the current plan, or recapture the evidence from this build.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `legacy-graphite-navy-sections-captured`)
- Found in review 2; evidence: evidence/qa/review-2/visual-review.json
- Repair tasks: repair-2-design
- Verification evidence: evidence/qa/review-3/visual-review.json

### D-009 - features-hero-poster-and-drawing (serious, visual-review)

- Status: Verified fixed in review 5
- Where: features-hero
- What is wrong: The plan says 'The poster '16' ... about 18 rem is anchored bottom right, cropped by the right viewport edge and the section's bottom edge so the 6 loses a third of its width' and 'h1 ... overlapping the poster by about 80 px'. At 1440x900 only the top sliver of the 16 shows in the bottom-right corner (about 85 percent is cut off), and the h1 ends near x=730 so it never meets it. The scale contrast the plan wants is lost. A faint rectangle with a circle and diagonals floats top right with no label or relation to anything; it reads as an unfinished or misplaced drawing (a pitch or an envelope), not the track-diagram or gate-lamp-set asset. Fix: lift the 16 so about two thirds of both digits show and let the h1 overlap its left shoulder; remove the stray rectangle or redraw it as the strip ending in the seven frame marks, labelled and tied to the first lit frame.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `features-hero-poster-and-drawing`)
- Found in review 4; evidence: evidence/qa/review-4/visual-review.json
- Repair tasks: repair-3-design
- Verification evidence: evidence/qa/review-5/visual-review.json

### D-010 - operator-wants-hairline-strikes-copy (serious, visual-review)

- Status: Verified fixed in review 5
- Where: home-operator-wants
- What is wrong: The plan says 'A sprocket-tick hairline crosses the full width at the vertical middle, passing behind the sheet and in front of the ground.' On desktop it is drawn straight through the second line of the 'You want' body copy ('and the code, while you keep the sign-off.'), so the key promise looks struck out, which is also the visual language the site uses for rejected claims. The plan also says the statement 'sits over the sheet's left edge, overlapping it by about 80 px' and that the sheet is 'cropped by the right viewport edge and by the section's bottom edge'; here the statement ends at x=675 while the sheet starts at x=735, so nothing overlaps, and the sheet is not cropped at the bottom. The poster 7 behind the sheet shows only as a taupe sliver at the top right corner, and the held stamp is a few plain boxes that barely read as a rubber stamp. Fix: place the hairline behind the text layer or move it into the gap between the statement and the first line; push the statement 80 px onto the sheet; enlarge the 7 so it reads; give the held stamp a handle, a pad and a shadow.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `operator-wants-hairline-strikes-copy`)
- Found in review 4; evidence: evidence/qa/review-4/visual-review.json
- Repair tasks: repair-3-design
- Verification evidence: evidence/qa/review-5/visual-review.json

### D-011 - stale-graphite-inter-skin-on-features (critical, visual-review)

- Status: Verified fixed in review 6
- Where: features-phase-rail, features-repair-loop, features-advantages-reel
- What is wrong: Three Features sections render in the old Graphite and Inter look: a navy nav bar with a mute (speaker) icon and white square marks, a cold blue-grey #F5F7FA ground, Inter sans headings, grey boxy cards with hard black offset shadows, and signal-orange stamps and Join tab. direction.md says 'Use navy, neon or glowing blue, or fall back to the Graphite and Inter look' is a must-never, and the chosen palette is dir-leader-tape (manila, carbon, signal red #B8321A, stamp green #2F4A3A, Big Shoulders plus Newsreader, no third family). The mute icon is a leftover of the replaced APP-06 game-like approach, so this also mixes in another approach's technique. These sections do not match the rest of the site, which is the Leader Tape build, so the page reads as two different sites.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `stale-graphite-inter-skin-on-features`)
- Found in review 5; evidence: evidence/qa/review-5/visual-review.json
- Verification evidence: evidence/qa/review-6/visual-review.json

### D-012 - unplanned-duplicate-sections-on-features (serious, visual-review)

- Status: Verified fixed in review 7
- Where: features-phase-rail, features-repair-loop, features-advantages-tape
- What is wrong: The /features plan lists features-hero, features-gate-frames, features-operator-role, features-what-gates-catch, features-advantages-reel, features-retake-loop, features-plain-limits, features-faq and features-waitlist. The build also has features-phase-rail, features-repair-loop and features-advantages-tape, which are not planned. The same content shows twice in two skins: the seven gates (phase-rail vs gate-frames), the QA loop (repair-loop vs retake-loop) and the 14 / 150 KB / 8 approaches (advantages-tape vs advantages-reel). The plan says 'the visitor never scrolls the same pin twice' and 'This is the page's one grid section'. The defect belongs to the build, not the plan.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `unplanned-duplicate-sections-on-features`)
- Found in review 5; evidence: evidence/qa/review-6/visual-review.json
- Verification evidence: evidence/qa/review-7/visual-review.json

### D-013 - cost-of-skipping-third-frame-missing (serious, visual-review)

- Status: Verified fixed in review 6
- Where: home-cost-of-skipping
- What is wrong: Plan: 'three failed frames on one long strip of film ... Each scene is a ... carbon frame ... 160 px square, offset 40 px below the strip ... The third dropped frame is cropped by the right viewport edge.' On desktop the first two scenes show a dropped frame under the strip, but the third scene ('A key in the wrong place') has an empty space where its frame should be and the frame that is drawn (a key or lock glyph) sits at the far right edge, detached from its own text by about 350 px. It reads as a missing image, not a deliberate crop. The scene titles also touch their body text with no gap ('A FACT NOBODY CAN SOURCE' runs straight into 'An AI writes...'), which looks cramped.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `cost-of-skipping-third-frame-missing`)
- Found in review 5; evidence: evidence/qa/review-5/visual-review.json
- Verification evidence: evidence/qa/review-6/visual-review.json

### D-014 - mobile-text-collides-with-counter-strip (serious, visual-review)

- Status: Verified fixed in review 7
- Where: home-demo-proof, home-compare
- What is wrong: Plan mobile: the strip runs down the left edge and the content sits inside the 16 px margins. In these two sections the h2, the lead, the terminal and the compare ledger lines start at x=16 on top of the sprocket-tick strip, so dots cut through the first letters ('WATCH A FINISHED', 'GET ONLINE IN 30 SECONDS', 'IN MINUTES', the PROMISE labels). Other mobile sections (is-and-is-not, faq, advantages) keep a 28 to 40 px gutter, so the layout is inconsistent and the text is partly hard to read.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `mobile-text-collides-with-counter-strip`)
- Found in review 5; evidence: evidence/qa/review-6/visual-review.json
- Verification evidence: evidence/qa/review-7/visual-review.json

### D-015 - approach-not-preserved (serious, visual-review)

- Status: Verified fixed in review 10
- What is wrong: The visual review found the chosen approach was not preserved
- Reproduce: `forge gates forge-site --gate visual-review` (finding `approach-not-preserved`)
- Found in review 5; evidence: evidence/qa/review-9/visual-review.json
- Verification evidence: evidence/qa/review-10/visual-review.json

### D-016 - score (serious, performance)

- Status: Open
- Where: /
- What is wrong: / scores 80 (minimum 90)
- Reproduce: `forge gates forge-site --gate performance` (finding `score`)
- Found in review 6; evidence: evidence/qa/review-12/performance.json

### D-017 - tbt (serious, performance)

- Status: Open
- Where: /
- What is wrong: / Total Blocking Time is 942 ms (budget 200)
- Reproduce: `forge gates forge-site --gate performance` (finding `tbt`)
- Found in review 6; evidence: evidence/qa/review-12/performance.json

### D-018 - score (serious, performance)

- Status: Open
- Where: /features
- What is wrong: /features scores 73 (minimum 90)
- Reproduce: `forge gates forge-site --gate performance` (finding `score`)
- Found in review 6; evidence: evidence/qa/review-12/performance.json

### D-019 - tbt (serious, performance)

- Status: Open
- Where: /features
- What is wrong: /features Total Blocking Time is 609 ms (budget 200)
- Reproduce: `forge gates forge-site --gate performance` (finding `tbt`)
- Found in review 6; evidence: evidence/qa/review-12/performance.json

### D-020 - text-only-section (serious, design-fidelity)

- Status: Verified fixed in review 7
- Where: /features @ desktop
- What is wrong: Section features-hero renders as text alone, with no visual anchor (no image, video, canvas, SVG or data-visual element of any size): it reads as a wireframe
- Reproduce: `forge gates forge-site --gate design-fidelity` (finding `text-only-section`)
- Found in review 6; evidence: evidence/qa/review-6/design-fidelity.json, evidence/visual/home-desktop-home-stage.jpg, evidence/visual/home-desktop-home-is-and-is-not.jpg, evidence/visual/home-desktop-home-operator-wants.jpg, evidence/visual/home-desktop-home-reel.jpg, evidence/visual/home-desktop-home-cost-of-skipping.jpg, evidence/visual/home-desktop-home-advantages.jpg, evidence/visual/home-desktop-home-demo-proof.jpg, evidence/visual/home-desktop-home-compare.jpg, evidence/visual/home-desktop-home-faq.jpg, evidence/visual/home-desktop-home-waitlist.jpg, evidence/visual/features-desktop-features-hero.jpg, evidence/visual/features-desktop-features-gate-frames.jpg, evidence/visual/features-desktop-features-operator-role.jpg, evidence/visual/features-desktop-features-what-gates-catch.jpg, evidence/visual/features-desktop-features-advantages-reel.jpg, evidence/visual/features-desktop-features-retake-loop.jpg, evidence/visual/features-desktop-features-plain-limits.jpg, evidence/visual/features-desktop-features-faq.jpg, evidence/visual/features-desktop-features-waitlist.jpg, evidence/visual/home-mobile-home-stage.jpg, evidence/visual/home-mobile-home-is-and-is-not.jpg, evidence/visual/home-mobile-home-operator-wants.jpg, evidence/visual/home-mobile-home-reel.jpg, evidence/visual/home-mobile-home-cost-of-skipping.jpg, evidence/visual/home-mobile-home-advantages.jpg, evidence/visual/home-mobile-home-demo-proof.jpg, evidence/visual/home-mobile-home-compare.jpg, evidence/visual/home-mobile-home-faq.jpg, evidence/visual/home-mobile-home-waitlist.jpg, evidence/visual/features-mobile-features-hero.jpg, evidence/visual/features-mobile-features-gate-frames.jpg, evidence/visual/features-mobile-features-operator-role.jpg, evidence/visual/features-mobile-features-what-gates-catch.jpg, evidence/visual/features-mobile-features-advantages-reel.jpg, evidence/visual/features-mobile-features-retake-loop.jpg, evidence/visual/features-mobile-features-plain-limits.jpg, evidence/visual/features-mobile-features-faq.jpg, evidence/visual/features-mobile-features-waitlist.jpg
- Verification evidence: evidence/qa/review-7/design-fidelity.json, evidence/visual/home-desktop-home-stage.jpg, evidence/visual/home-desktop-home-what-forge-is.jpg, evidence/visual/home-desktop-home-into-the-screen.jpg, evidence/visual/home-desktop-home-reel-opens.jpg, evidence/visual/home-desktop-home-seven-frames.jpg, evidence/visual/home-desktop-home-one-brief-four-films.jpg, evidence/visual/home-desktop-home-screening-room.jpg, evidence/visual/home-desktop-home-contact-sheet.jpg, evidence/visual/home-desktop-home-last-stamp.jpg, evidence/visual/features-desktop-features-hero.jpg, evidence/visual/features-desktop-features-pipeline.jpg, evidence/visual/features-desktop-features-gates.jpg, evidence/visual/features-desktop-features-approaches.jpg, evidence/visual/features-desktop-features-repair-memory.jpg, evidence/visual/features-desktop-features-questions.jpg, evidence/visual/features-desktop-features-waitlist.jpg, evidence/visual/home-mobile-home-stage.jpg, evidence/visual/home-mobile-home-what-forge-is.jpg, evidence/visual/home-mobile-home-into-the-screen.jpg, evidence/visual/home-mobile-home-reel-opens.jpg, evidence/visual/home-mobile-home-seven-frames.jpg, evidence/visual/home-mobile-home-one-brief-four-films.jpg, evidence/visual/home-mobile-home-screening-room.jpg, evidence/visual/home-mobile-home-contact-sheet.jpg, evidence/visual/home-mobile-home-last-stamp.jpg, evidence/visual/features-mobile-features-hero.jpg, evidence/visual/features-mobile-features-pipeline.jpg, evidence/visual/features-mobile-features-gates.jpg, evidence/visual/features-mobile-features-approaches.jpg, evidence/visual/features-mobile-features-repair-memory.jpg, evidence/visual/features-mobile-features-questions.jpg, evidence/visual/features-mobile-features-waitlist.jpg

### D-021 - motion-dead (serious, design-fidelity)

- Status: Verified fixed in review 7
- Where: /features @ desktop
- What is wrong: Motion track-draw (scroll): scrolling to it changes nothing
- Reproduce: `forge gates forge-site --gate design-fidelity` (finding `motion-dead`)
- Found in review 6; evidence: evidence/qa/review-6/design-fidelity.json, evidence/visual/home-desktop-home-stage.jpg, evidence/visual/home-desktop-home-is-and-is-not.jpg, evidence/visual/home-desktop-home-operator-wants.jpg, evidence/visual/home-desktop-home-reel.jpg, evidence/visual/home-desktop-home-cost-of-skipping.jpg, evidence/visual/home-desktop-home-advantages.jpg, evidence/visual/home-desktop-home-demo-proof.jpg, evidence/visual/home-desktop-home-compare.jpg, evidence/visual/home-desktop-home-faq.jpg, evidence/visual/home-desktop-home-waitlist.jpg, evidence/visual/features-desktop-features-hero.jpg, evidence/visual/features-desktop-features-gate-frames.jpg, evidence/visual/features-desktop-features-operator-role.jpg, evidence/visual/features-desktop-features-what-gates-catch.jpg, evidence/visual/features-desktop-features-advantages-reel.jpg, evidence/visual/features-desktop-features-retake-loop.jpg, evidence/visual/features-desktop-features-plain-limits.jpg, evidence/visual/features-desktop-features-faq.jpg, evidence/visual/features-desktop-features-waitlist.jpg, evidence/visual/home-mobile-home-stage.jpg, evidence/visual/home-mobile-home-is-and-is-not.jpg, evidence/visual/home-mobile-home-operator-wants.jpg, evidence/visual/home-mobile-home-reel.jpg, evidence/visual/home-mobile-home-cost-of-skipping.jpg, evidence/visual/home-mobile-home-advantages.jpg, evidence/visual/home-mobile-home-demo-proof.jpg, evidence/visual/home-mobile-home-compare.jpg, evidence/visual/home-mobile-home-faq.jpg, evidence/visual/home-mobile-home-waitlist.jpg, evidence/visual/features-mobile-features-hero.jpg, evidence/visual/features-mobile-features-gate-frames.jpg, evidence/visual/features-mobile-features-operator-role.jpg, evidence/visual/features-mobile-features-what-gates-catch.jpg, evidence/visual/features-mobile-features-advantages-reel.jpg, evidence/visual/features-mobile-features-retake-loop.jpg, evidence/visual/features-mobile-features-plain-limits.jpg, evidence/visual/features-mobile-features-faq.jpg, evidence/visual/features-mobile-features-waitlist.jpg
- Verification evidence: evidence/qa/review-7/design-fidelity.json, evidence/visual/home-desktop-home-stage.jpg, evidence/visual/home-desktop-home-what-forge-is.jpg, evidence/visual/home-desktop-home-into-the-screen.jpg, evidence/visual/home-desktop-home-reel-opens.jpg, evidence/visual/home-desktop-home-seven-frames.jpg, evidence/visual/home-desktop-home-one-brief-four-films.jpg, evidence/visual/home-desktop-home-screening-room.jpg, evidence/visual/home-desktop-home-contact-sheet.jpg, evidence/visual/home-desktop-home-last-stamp.jpg, evidence/visual/features-desktop-features-hero.jpg, evidence/visual/features-desktop-features-pipeline.jpg, evidence/visual/features-desktop-features-gates.jpg, evidence/visual/features-desktop-features-approaches.jpg, evidence/visual/features-desktop-features-repair-memory.jpg, evidence/visual/features-desktop-features-questions.jpg, evidence/visual/features-desktop-features-waitlist.jpg, evidence/visual/home-mobile-home-stage.jpg, evidence/visual/home-mobile-home-what-forge-is.jpg, evidence/visual/home-mobile-home-into-the-screen.jpg, evidence/visual/home-mobile-home-reel-opens.jpg, evidence/visual/home-mobile-home-seven-frames.jpg, evidence/visual/home-mobile-home-one-brief-four-films.jpg, evidence/visual/home-mobile-home-screening-room.jpg, evidence/visual/home-mobile-home-contact-sheet.jpg, evidence/visual/home-mobile-home-last-stamp.jpg, evidence/visual/features-mobile-features-hero.jpg, evidence/visual/features-mobile-features-pipeline.jpg, evidence/visual/features-mobile-features-gates.jpg, evidence/visual/features-mobile-features-approaches.jpg, evidence/visual/features-mobile-features-repair-memory.jpg, evidence/visual/features-mobile-features-questions.jpg, evidence/visual/features-mobile-features-waitlist.jpg

### D-022 - stale-graphite-inter-skin-on-features (critical, visual-review)

- Status: Verified fixed in review 7
- Where: features-phase-rail, features-repair-loop, features-advantages-tape
- What is wrong: Three Features sections still render in the replaced Graphite and Inter look: navy nav bar with a speaker-mute icon (a leftover of the replaced APP-06 game), a cold blue-grey #F5F7FA ground, Inter sans headings, grey boxy cards with hard black offset shadows and signal-orange stamps. direction.md names the navy and Graphite fallback as a must-never, and design/direction.json says 'No navy, no neon and no glowing blue anywhere' and 'Two families are the limit' (Big Shoulders Display and Newsreader). The sections sit beside correct Leader Tape sections, so /features reads as two different sites. The correct versions exist: features-gate-frames, features-retake-loop and features-advantages-reel.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `stale-graphite-inter-skin-on-features`)
- Found in review 6; evidence: evidence/qa/review-6/visual-review.json
- Verification evidence: evidence/qa/review-7/visual-review.json

### D-023 - reel-held-frame-claims-phase-and-neighbours-blank (serious, visual-review)

- Status: Verified fixed in review 7
- Where: home-reel
- What is wrong: Plan: 'only P0, P15 and the seven gates are labelled and no phase names or positions are claimed' and 'a counter at the right reads 0 of 7 to 7 of 7 gates passed'; the visual says 'The reel of sixteen numbered manila frames'. On desktop the B3 held frame carries the corner label 'FRAME P6', which ties a gate to a phase position. The counter reads only 'OF 7 GATES PASSED' with the number missing. The neighbouring frames at both sides of the viewfinder are empty dark boxes with no P-numerals, so the signature scene does not read as a reel of sixteen numbered frames. The nav marks show B1 filled and B2 outlined while the B3 stamp is already down. The held frame, viewfinder brackets and stamp across the border are otherwise strong.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `reel-held-frame-claims-phase-and-neighbours-blank`)
- Found in review 6; evidence: evidence/qa/review-6/visual-review.json
- Verification evidence: evidence/qa/review-7/visual-review.json

### D-024 - cost-of-skipping-third-frame-detached-and-titles-cramped (serious, visual-review)

- Status: Verified fixed in review 7
- Where: home-cost-of-skipping
- What is wrong: Plan: 'Each scene is a short piece of strip with a torn or dropped carbon frame ... 160 px square, offset 40 px below the strip ... The third dropped frame is cropped by the right viewport edge', with a Heading 3 label under it. On desktop the third scene ('A key in the wrong place') has an empty gap where its frame belongs, and its frame sits at the far right edge about 350 px from its own text, so it reads as a missing image rather than a deliberate crop. The Heading 3 titles also touch their body text with no gap ('A FACT NOBODY CAN SOURCE' runs into 'An AI writes ...').
- Reproduce: `forge gates forge-site --gate visual-review` (finding `cost-of-skipping-third-frame-detached-and-titles-cramped`)
- Found in review 6; evidence: evidence/qa/review-6/visual-review.json
- Verification evidence: evidence/qa/review-7/visual-review.json

### D-025 - color-contrast (serious, accessibility)

- Status: Verified fixed in review 8
- Where: /features @ 390px
- What is wrong: /features: Elements must meet minimum color contrast ratio thresholds (#features-repair-memory-panel-0 > .terminal.ft-rm__term.panel > .terminal__body[data-astro-cid-n2ztvlru=""] > .ft-rm__line[data-line=""][data-astro-cid-n2ztvlru=""]:nth-child(1))
- Reproduce: `forge gates forge-site --gate accessibility` (finding `color-contrast`)
- Found in review 7; evidence: evidence/qa/review-7/accessibility.json
- Verification evidence: evidence/qa/review-8/accessibility.json

### D-026 - toggle-dead (serious, interactions)

- Status: Verified fixed in review 11
- Where: /features
- What is wrong: A toggle on /features ("Is Forge a one-click generator?") changes nothing when clicked: aria-expanded stays false
- Reproduce: `forge gates forge-site --gate interactions` (finding `toggle-dead`)
- Found in review 7; evidence: evidence/qa/review-9/interactions.json
- Verification evidence: evidence/qa/review-11/interactions.json

### D-027 - text-covered (serious, interactions)

- Status: Verified fixed in review 11
- Where: /features @ 1280px
- What is wrong: /features: text has something laid over it at 1280px: "14 (under div.ft-hero__wash)"
- Reproduce: `forge gates forge-site --gate interactions` (finding `text-covered`)
- Found in review 7; evidence: evidence/qa/review-9/interactions.json
- Verification evidence: evidence/qa/review-11/interactions.json

### D-028 - text-covered (serious, interactions)

- Status: Verified fixed in review 11
- Where: /features @ 390px
- What is wrong: /features: text has something laid over it at 390px: "14 (under div.ft-hero__wash)"
- Reproduce: `forge gates forge-site --gate interactions` (finding `text-covered`)
- Found in review 7; evidence: evidence/qa/review-9/interactions.json
- Verification evidence: evidence/qa/review-11/interactions.json

### D-029 - lcp (serious, performance)

- Status: Open
- Where: /
- What is wrong: / Largest Contentful Paint is 5346 ms (budget 2500)
- Reproduce: `forge gates forge-site --gate performance` (finding `lcp`)
- Found in review 7; evidence: evidence/qa/review-12/performance.json

### D-030 - lcp (serious, performance)

- Status: Verified fixed in review 12
- Where: /features
- What is wrong: /features Largest Contentful Paint is 2707 ms (budget 2500)
- Reproduce: `forge gates forge-site --gate performance` (finding `lcp`)
- Found in review 7; evidence: evidence/qa/review-11/performance.json
- Verification evidence: evidence/qa/review-12/performance.json

### D-031 - approach-missing (serious, design-fidelity)

- Status: Verified fixed in review 18
- What is wrong: APP-03 Interactive 3D Website needs webgl, and the site has none
- Reproduce: `forge gates forge-site --gate design-fidelity` (finding `approach-missing`)
- Found in review 7; evidence: evidence/qa/review-17/design-fidelity.json, evidence/visual/home-desktop-home-stage.jpg, evidence/visual/home-desktop-home-what-forge-is.jpg, evidence/visual/home-desktop-home-into-the-screen.jpg, evidence/visual/home-desktop-home-reel-opens.jpg, evidence/visual/home-desktop-home-seven-frames.jpg, evidence/visual/home-desktop-home-one-brief-four-films.jpg, evidence/visual/home-desktop-home-screening-room.jpg, evidence/visual/home-desktop-home-contact-sheet.jpg, evidence/visual/home-desktop-home-last-stamp.jpg, evidence/visual/features-desktop-features-hero.jpg, evidence/visual/features-desktop-features-pipeline.jpg, evidence/visual/features-desktop-features-gates.jpg, evidence/visual/features-desktop-features-approaches.jpg, evidence/visual/features-desktop-features-repair-memory.jpg, evidence/visual/features-desktop-features-questions.jpg, evidence/visual/features-desktop-features-waitlist.jpg, evidence/visual/questions-desktop-questions-hero.jpg, evidence/visual/questions-desktop-questions-open.jpg, evidence/visual/questions-desktop-questions-sources.jpg, evidence/visual/questions-desktop-questions-desk.jpg, evidence/visual/home-mobile-home-stage.jpg, evidence/visual/home-mobile-home-what-forge-is.jpg, evidence/visual/home-mobile-home-into-the-screen.jpg, evidence/visual/home-mobile-home-reel-opens.jpg, evidence/visual/home-mobile-home-seven-frames.jpg, evidence/visual/home-mobile-home-one-brief-four-films.jpg, evidence/visual/home-mobile-home-screening-room.jpg, evidence/visual/home-mobile-home-contact-sheet.jpg, evidence/visual/home-mobile-home-last-stamp.jpg, evidence/visual/features-mobile-features-hero.jpg, evidence/visual/features-mobile-features-pipeline.jpg, evidence/visual/features-mobile-features-gates.jpg, evidence/visual/features-mobile-features-approaches.jpg, evidence/visual/features-mobile-features-repair-memory.jpg, evidence/visual/features-mobile-features-questions.jpg, evidence/visual/features-mobile-features-waitlist.jpg, evidence/visual/questions-mobile-questions-hero.jpg, evidence/visual/questions-mobile-questions-open.jpg, evidence/visual/questions-mobile-questions-sources.jpg, evidence/visual/questions-mobile-questions-desk.jpg
- Verification evidence: evidence/qa/review-18/design-fidelity.json, evidence/visual/home-desktop-home-stage.jpg, evidence/visual/home-desktop-home-what-forge-is.jpg, evidence/visual/home-desktop-home-into-the-screen.jpg, evidence/visual/home-desktop-home-reel-opens.jpg, evidence/visual/home-desktop-home-seven-frames.jpg, evidence/visual/home-desktop-home-one-brief-four-films.jpg, evidence/visual/home-desktop-home-screening-room.jpg, evidence/visual/home-desktop-home-contact-sheet.jpg, evidence/visual/home-desktop-home-last-stamp.jpg, evidence/visual/features-desktop-features-hero.jpg, evidence/visual/features-desktop-features-pipeline.jpg, evidence/visual/features-desktop-features-gates.jpg, evidence/visual/features-desktop-features-approaches.jpg, evidence/visual/features-desktop-features-repair-memory.jpg, evidence/visual/features-desktop-features-questions.jpg, evidence/visual/features-desktop-features-waitlist.jpg, evidence/visual/questions-desktop-questions-hero.jpg, evidence/visual/questions-desktop-questions-open.jpg, evidence/visual/questions-desktop-questions-sources.jpg, evidence/visual/questions-desktop-questions-desk.jpg, evidence/visual/home-mobile-home-stage.jpg, evidence/visual/home-mobile-home-what-forge-is.jpg, evidence/visual/home-mobile-home-into-the-screen.jpg, evidence/visual/home-mobile-home-reel-opens.jpg, evidence/visual/home-mobile-home-seven-frames.jpg, evidence/visual/home-mobile-home-one-brief-four-films.jpg, evidence/visual/home-mobile-home-screening-room.jpg, evidence/visual/home-mobile-home-contact-sheet.jpg, evidence/visual/home-mobile-home-last-stamp.jpg, evidence/visual/features-mobile-features-hero.jpg, evidence/visual/features-mobile-features-pipeline.jpg, evidence/visual/features-mobile-features-gates.jpg, evidence/visual/features-mobile-features-approaches.jpg, evidence/visual/features-mobile-features-repair-memory.jpg, evidence/visual/features-mobile-features-questions.jpg, evidence/visual/features-mobile-features-waitlist.jpg, evidence/visual/questions-mobile-questions-hero.jpg, evidence/visual/questions-mobile-questions-open.jpg, evidence/visual/questions-mobile-questions-sources.jpg, evidence/visual/questions-mobile-questions-desk.jpg

### D-032 - second-visual-system-on-home (critical, visual-review)

- Status: Verified fixed in review 8
- Where: home-reel, home-advantages, home-compare, home-cost-of-skipping, home-demo-proof, home-faq, home-is-and-is-not, home-operator-wants, home-waitlist
- What is wrong: Nine home sections are not in design/section-plan.json (its Home page is exactly the nine scenes: home-stage ... home-last-stamp). They are rendered in a different design language: cream and ink paper panels, a condensed all-caps display face, a serif body, a perforated film-edge rail, hard offset borders, and a different navigation (square logo mark, hollow or ticked square gate boxes, square red Join). The direction says: 'a film shown by a strict, fair darkroom printer', warm black ground, Familjen Grotesk display, Instrument Sans body, the floating glass pill as 'the one glass surface', and 'one dark canvas'. The page reads as two different sites glued together, and the nav changes shape mid-scroll. Fix: remove these legacy sections from the build (or add them to the plan and restyle them on the design-system tokens); keep one navigation. If the plan is meant to include them, the defect belongs to the plan stage, not the build.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `second-visual-system-on-home`)
- Found in review 7; evidence: evidence/qa/review-7/visual-review.json
- Verification evidence: evidence/qa/review-8/visual-review.json

### D-033 - second-visual-system-on-features (critical, visual-review)

- Status: Verified fixed in review 8
- Where: features-phase-rail, features-gate-frames, features-retake-loop, features-plain-limits, features-operator-role, features-what-gates-catch, features-advantages-reel, features-advantages-tape, features-faq
- What is wrong: The Features plan has six sections (features-hero, -pipeline, -gates, -approaches, -repair-memory, -questions, -waitlist). The build adds nine more in two other systems: a cream paper system (condensed caps, serif body, perforated rails) and a slate-navy system with solid offset shadows, square boxes and a speaker icon in the nav (phase-rail and advantages-tape). Navy and hard flat boxes are exactly what the direction forbids ('no navy', 'no wireframe look') and what awwwards.md calls crude brutalism. Features duplicates its own content: the 14 gates, 150 KB, seven approvals and the questions each appear twice, once in plan sections and once in legacy ones. Fix: delete the off-plan sections or move them into the plan and restyle.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `second-visual-system-on-features`)
- Found in review 7; evidence: evidence/qa/review-7/visual-review.json
- Verification evidence: evidence/qa/review-8/visual-review.json

### D-034 - hero-headline-unreadable-over-wall (serious, visual-review)

- Status: Verified fixed in review 8
- Where: home-stage
- What is wrong: Plan: 'The headline sits in HTML over that shadow, lower left ... the biggest thing on the screen', over the dark shadow of the footage, with the wall of six builds on the monitor. In the build the 120 px headline 'Every one of these was built by Forge.' is laid directly across the bright screenshot tiles, so the words collide with the tiles' own headlines ('Cold Cafe Brew', 'We tell you the price'). The subheadline 'Forge turns a brief into a finished website...' runs over the white Harbor tile and is nearly invisible. The eyebrow 'FORGE HARNESS, BEFORE LAUNCH' sits under the nav and touches the wall's top edge. The person at the desk, the red lamp and the monitor frame are not legible: the first screen is a flat tile grid, not a staged shot. On a phone the same collision happens (the headline over the wall, the eyebrow over the tiles). Fix: put the wall in the upper two thirds on the monitor, dim it, and move the headline and subheadline into the dark lower-left shadow, with a scrim behind the text.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `hero-headline-unreadable-over-wall`)
- Found in review 7; evidence: evidence/qa/review-7/visual-review.json
- Verification evidence: evidence/qa/review-8/visual-review.json

### D-035 - what-forge-is-lines-not-light (serious, visual-review)

- Status: Verified fixed in review 8
- Where: home-what-forge-is
- What is wrong: Plan: 'the screenshots are dimmed to about 55 percent so the lines read as light', the monitor at 70 percent of the frame, the three lines staggered on their own baselines, then seven tilted stamps. In the build the tiles are not dimmed: the eyebrow 'WHAT FORGE IS' sits on a blue AeroCraft button, and the first line ('Forge turns a brief into a finished website.') runs over a blue tile's text. The screenshots are cut off by a hard horizontal edge at the bottom of the frame. There is no monitor and no browser frame. The stamps are not in this view. Fix: dim the wall to about 55 percent, add a glow-and-scrim behind the lines, show the monitor frame, and keep the stamps in the same frame.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `what-forge-is-lines-not-light`)
- Found in review 7; evidence: evidence/qa/review-7/visual-review.json
- Verification evidence: evidence/qa/review-8/visual-review.json

### D-036 - contact-sheet-frames-empty (serious, visual-review)

- Status: Verified fixed in review 8
- Where: home-contact-sheet
- What is wrong: Plan: 14 numbered hit areas on a lit table, 'a bounded warm print-white slab with a soft falloff' as the one bright scene, a loupe with an amber rim magnifying the negatives photograph, one frame circled in red with a green-ticked twin beside it. The build has a dark, dimmed negatives photo with a single straight row of 14 flat grey squares. There is no light table (the plan calls it 'the one light scene' and the whole page has no light moment of this kind), no loupe in view, and the frames are blank translucent boxes with a number: 'empty bordered cards' that the direction forbids. The circle and the tick are present but small. The negatives film strip is behind the frames and almost lost. On mobile the frames are a plain two-column list of flat boxes over a dim photo, and the copy says 'Move the loupe', which a phone cannot do. Fix: render the lit slab with the footage, put the loupe and the magnified crop on screen, and give each frame a picture.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `contact-sheet-frames-empty`)
- Found in review 7; evidence: evidence/qa/review-7/visual-review.json
- Verification evidence: evidence/qa/review-8/visual-review.json

### D-037 - features-pipeline-axis-and-panel-broken (serious, visual-review)

- Status: Verified fixed in review 8
- Where: features-pipeline
- What is wrong: Plan: the rail spans the full width over a band of reel footage with 'the 16-tick axis running the full width, cropped by both viewport edges, with P0 and P15 at its ends', and a detail panel with the real plate, title and a large tilted APPROVED stamp overlapping the panel's top-right corner by about 48 px. In the build the axis stops at about half the width (the P15 label is at x=688 of 1440) while the rail runs the full width, so the 16 ticks do not line up with B1 to B7; the line fills B1 to B4 only; the panel's plate is a small thumbnail (a third of the panel) beside the text, a big empty lower half, and the stamp sits at the bottom edge cut off by the viewport rather than on the corner. The reel footage band is not visible (the background is a face). The section title 'Seven stamps...' is cut under the nav. Mobile is more coherent (sideways rail, full-width plate), though the stamp is also cropped.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `features-pipeline-axis-and-panel-broken`)
- Found in review 7; evidence: evidence/qa/review-7/visual-review.json
- Verification evidence: evidence/qa/review-8/visual-review.json

### D-038 - features-gates-dot-pattern-hurts-legibility (serious, visual-review)

- Status: Verified fixed in review 8
- Where: features-gates
- What is wrong: Plan: text at the left in 4 columns with three ruled rows, the board of 14 chips over the prints photograph, bleeding off the right edge, a scan band, the legend, a small round loupe crop beside the circled chip. The board and the circled chip with the loupe crop are well done and clearly labelled 'an illustration of the repair loop, not a result'. However, a white dot-grid overlay runs over the whole section including the text; the labels 'ANSWERED BY: THE CLAIMS GATE' (13 px tracked caps) and the row bodies are crossed by dots and are hard to read, and on a phone the body text 'A price, a time or a year lands on the page' is overlaid by dots at 16 px. The board does not bleed off the right edge; it stops at 1368 px inside a box, and no photograph spills past it. Fix: remove or fade the dot grid under text (4 to 8 percent grain only), and let the board bleed.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `features-gates-dot-pattern-hurts-legibility`)
- Found in review 7; evidence: evidence/qa/review-7/visual-review.json
- Verification evidence: evidence/qa/review-8/visual-review.json

### D-039 - features-approaches-bento-is-equal-grid (serious, visual-review)

- Status: Verified fixed in review 8
- Where: features-approaches
- What is wrong: Plan: 'a dense bento of different-sized tiles on a six-column grid that breaks the 1200 px column by 24 px', the tall 150 KB tile, APP-02 and APP-03 tiles spanning two columns with the screenshots 'bleeding off the tile's right edge' and approach chips overlapping the screenshot's lower edge. In the build the four approach tiles are the same size in a 2 x 2 grid beside the tall tile, each with a screenshot cropped in the same box and a title below: it reads as equal cards. The APP-03 and APP-02 tiles are not larger, the screenshot crops cut off the key content ('Her recipe.' is clipped at the baseline; APP-02 shows only a nav strip and white), there are no approach chips overlapping the images, and the figure '150 KB' is not counted up in view. The 150 KB tile with the film-reel texture is good. On mobile the tiles are a plain single column of cards.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `features-approaches-bento-is-equal-grid`)
- Found in review 7; evidence: evidence/qa/review-7/visual-review.json
- Verification evidence: evidence/qa/review-8/visual-review.json

### D-040 - invented-results-in-status-chips (serious, visual-review)

- Status: Verified fixed in review 8
- Where: features-what-gates-catch, features-phase-rail
- What is wrong: Copy and plan rule: 'no invented pass or fail results', 'Forge has no measured pass rates to show', 'The counter reads 0 of 7 to 7 of 7'. The legacy 'what gates catch' section shows a '4 of 4 passed' tally and a green 'STOPPED' state on each of four rows, and the phase rail shows 'GATES PASSED 3 of 7' and a '3 OF 7' counter box, which present a result that no real project produced. The direction also bans 'an uptime or system status'. Fix: remove the tally and the STOPPED labels (or mark the state as an illustration, as the circled chip in features-gates does).
- Reproduce: `forge gates forge-site --gate visual-review` (finding `invented-results-in-status-chips`)
- Found in review 7; evidence: evidence/qa/review-7/visual-review.json
- Verification evidence: evidence/qa/review-8/visual-review.json

### D-041 - typeface-mix-off-system (serious, visual-review)

- Status: Verified fixed in review 8
- Where: site-wide typography
- What is wrong: design/direction.md fixes Familjen Grotesk for display and Instrument Sans for body, 'no Inter, no Space Grotesk'. The plan sections apply this (tight, heavy grotesk at scale against a calm sans, tracked caps at 13 px) and the scale contrast is strong. The legacy sections use a tall condensed all-caps display face with a serif body and italic serif chips, and the slate sections use a neutral grotesk with a serif body. That is three or four typographic voices on one page, and the plan faces appear on fewer than half of the captured sections.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `typeface-mix-off-system`)
- Found in review 7; evidence: evidence/qa/review-7/visual-review.json
- Verification evidence: evidence/qa/review-8/visual-review.json

### D-042 - legacy-design-system-on-home (critical, visual-review)

- Status: Verified fixed in review 9
- Where: home-advantages, home-compare, home-cost-of-skipping, home-demo-proof, home-faq, home-is-and-is-not, home-operator-wants, home-reel, home-waitlist
- What is wrong: Nine Home sections are captured in a different design system from the darkroom direction, and none of them is in the section plan or in content/copy.json (the Home plan ends with 'The composition: the nine scenes of the storyboard, in order, and nothing else', and copy.json carries home-stage and the scene ids only). They use a cream and charcoal ground, an all-caps condensed display face with a serif body, perforated-edge cards and a beige navigation bar with a square F logo and seven checkbox squares. The plan says the nav is 'A slim floating bar ... the FORGE wordmark ... with a small safelight-red filled square', that the fonts are 'Familjen Grotesk (display) and Instrument Sans (body)' and that there is 'no card grid anywhere on the home page'. The page is a dark film in scenes 1 to 9 and then switches to a second, unrelated site. The approach (APP-03 plus APP-02, nine scenes, one object, one camera) is not preserved as a complete method. Fix: the build must drop these sections or the plan and copy must be re-opened to include them; either way one design system, two families, one navigation.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `legacy-design-system-on-home`)
- Found in review 8; evidence: evidence/qa/review-8/visual-review.json
- Verification evidence: evidence/qa/review-9/visual-review.json

### D-043 - legacy-design-system-on-features (critical, visual-review)

- Status: Verified fixed in review 9
- Where: features-advantages-reel, features-advantages-tape, features-faq, features-gate-frames, features-operator-role, features-phase-rail, features-plain-limits, features-repair-loop, features-retake-loop, features-what-gates-catch
- What is wrong: Ten Features sections that the Features plan does not contain (plan ids: features-hero, features-pipeline, features-gates, features-approaches, features-repair-memory, features-questions, features-waitlist) render in two further foreign systems: a cream and charcoal condensed-caps system with perforated cards, and a slate-blue and white system with hard black offset shadows, thick borders, a serif body and a mute icon in the navigation. The plan's nav ('floating-glass-pill') is replaced by three different bars. These are the 'harsh square boxes with thick black borders and hard offset shadows' that awwwards.md names as crude brutalism. The Features page therefore carries duplicates of the pipeline (phase-rail, gate-frames), the gates (what-gates-catch), the approaches (advantages-reel, advantages-tape), the repair loop (repair-loop, retake-loop) and the FAQ (faq, plain-limits, operator-role) in styles that contradict the plan. Fix: remove or re-plan; the stale stage owns this if the plan was meant to include them.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `legacy-design-system-on-features`)
- Found in review 8; evidence: evidence/qa/review-8/visual-review.json
- Verification evidence: evidence/qa/review-9/visual-review.json

### D-044 - home-stage-headline-collides-with-wall (serious, visual-review)

- Status: Verified fixed in review 9
- Where: home-stage
- What is wrong: Plan: 'The headline sits in HTML over that shadow, lower left ... the dark shadow of the footage fills the lower-left third', with a 'tiny sample-brief caption' as the smallest thing. In the render the display headline 'Every one of these was built by Forge.' sits on top of the left three tiles of the screenshot wall, so letters cross white and cream screenshot text, and the eyebrow 'Forge Harness, before launch' runs into the first tile edge. The subheadline 'Forge turns a brief into a finished website...' is cream text over a white Harbor tile and is close to unreadable. There is no person, desk, monitor or lamp visible: the plan's focal image (a seated silhouette under a red lamp facing a lit monitor) is absent, so the first screen reads as six pasted screenshots on a brown wash. On mobile the headline again overlaps the tiles ('these was' is cut by tile edges) and the wall is a rigid 3 x 2 block, not the 'cropped wall above, person low, headline in the shadow' recomposition.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `home-stage-headline-collides-with-wall`)
- Found in review 8; evidence: evidence/qa/review-8/visual-review.json
- Verification evidence: evidence/qa/review-9/visual-review.json

### D-045 - home-what-forge-is-screens-not-dimmed (serious, visual-review)

- Status: Verified fixed in review 9
- Where: home-what-forge-is
- What is wrong: Plan: 'Behind them the screenshots are dimmed to about 55 percent so the lines read as light' and 'the monitor now fills about 70 percent of the frame'. In the render the four screenshots are at full brightness, tiled edge to edge with no monitor, and the three lines hang over a full-contrast AeroCraft screenshot whose own buttons and 'WHAT FORGE IS' label collide with the headline's first line. The third line and the stamps row are cut at the bottom of the frame, so the section's ending on 'seven small stamps B1 to B7' is not visible on desktop. On mobile the stamps are present as a list and the type is readable, but 'WHAT FORGE IS' sits on top of a screenshot's headline and the first line 'Forge turns' overlaps screenshot text.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `home-what-forge-is-screens-not-dimmed`)
- Found in review 8; evidence: evidence/qa/review-8/visual-review.json
- Verification evidence: evidence/qa/review-9/visual-review.json

### D-046 - home-contact-sheet-not-a-light-table (serious, visual-review)

- Status: Verified fixed in review 10
- Where: home-contact-sheet
- What is wrong: The plan: 'the one light scene: a real lit table', 'a bounded warm print-white slab ... rotated 2 to 3 degrees', 'a loupe, a round lens with an amber rim ... magnifies the real photograph', 'two larger, the rest small' frames, 'text on the slab in warm black'. The render is dark: the slab is a dimmed brown wash, the negatives photograph (a person's face and hand) is hardly readable, there is no visible loupe lens, the 14 frames are flat grey square boxes in one row (only 1 and 2 larger) with a plain number, and the section does not read as the page's bright chapter. On mobile it is a 2 x 7 grid of flat grey boxes over the dimmed face. This is the flat-box failure the art direction warns against and the page loses its planned light/dark rhythm. Fix: render the print-white slab with rim light, show the loupe lens, give frames the negatives crop behind them.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `home-contact-sheet-not-a-light-table`)
- Found in review 8; evidence: evidence/qa/review-9/visual-review.json
- Verification evidence: evidence/qa/review-10/visual-review.json

### D-047 - canonical-missing (serious, seo)

- Status: Open
- Where: site/dist/index.html
- What is wrong: / has no canonical URL (set site.url in src/site.json)
- Reproduce: `forge gates forge-site --gate seo` (finding `canonical-missing`)
- Found in review 9; evidence: evidence/qa/review-12/seo.json

### D-048 - canonical-missing (serious, seo)

- Status: Open
- Where: site/dist/features/index.html
- What is wrong: /features has no canonical URL (set site.url in src/site.json)
- Reproduce: `forge gates forge-site --gate seo` (finding `canonical-missing`)
- Found in review 9; evidence: evidence/qa/review-12/seo.json

### D-049 - home-stage-headline-over-wall (serious, visual-review)

- Status: Verified fixed in review 10
- Where: home-stage
- What is wrong: The plan says 'The headline sits in HTML over that shadow, lower left, at display scale' with the wall as the 'focal point' and the lit wall above it. In the render the 120 px headline 'Every one of these was built by Forge.' sits ON TOP of the bright screenshot wall: 'Every one' and 'was built' cross the Cold Cafe, Harbor and AeroCraft tiles, the subhead 'Forge turns a brief into a finished website. AI does the work. You…' is lost over the pale Harbor tile, and the eyebrow 'FORGE HARNESS, BEFORE LAUNCH' collides with the nav pill and the first tile row. The first screen is the page's one chance to sell it and the words are partly unreadable. On mobile the same overlap hits the 48 px headline and the eyebrow ('these was' over a bright tile). Fix: push the wall up and dim it (the plan's 'dark shadow fills the lower-left third'), keep the headline wholly on the dark zone, or scrim the area behind the text.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `home-stage-headline-over-wall`)
- Found in review 9; evidence: evidence/qa/review-9/visual-review.json
- Verification evidence: evidence/qa/review-10/visual-review.json

### D-050 - home-extra-sections-second-design-system (serious, visual-review)

- Status: Verified fixed in review 10
- Where: home-advantages, home-compare, home-cost-of-skipping, home-demo-proof, home-faq, home-is-and-is-not, home-operator-wants, home-waitlist
- What is wrong: direction.json says 'The home page is the nine scenes of the storyboard, in order, and nothing else', 'Two families are the limit; no third face' (Familjen Grotesk + Instrument Sans), warm black #160F0D, 'no navy' and 'There is no card grid anywhere on the home page'. These eight sections are not in section-plan.json or content/copy.json (ids home-stage to home-last-stamp only) and are drawn in a different site: cream/beige paper ground, a tall condensed all-caps display face, a serif body face, ruled sprocket margins on the left, boxed 'readme / brief' source chips, a different nav (square tick-box gate lights, a rectangular red 'JOIN THE WAITLIST' tab with a clipped corner, a cream bar instead of the dark floating pill). Result: the page reads as two or three templates stitched together; the darkroom concept breaks at exactly the point where it should land the argument (count, compare, cost of skipping, FAQ, waitlist). advantages and cost-of-skipping also use rows of equal columns/cards. Fix: remove these sections or rebuild them in the dark system with the plan's faces and tokens, one nav, one footer.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `home-extra-sections-second-design-system`)
- Found in review 9; evidence: evidence/qa/review-9/visual-review.json
- Verification evidence: evidence/qa/review-10/visual-review.json

### D-051 - features-extra-sections-second-design-system (serious, visual-review)

- Status: Verified fixed in review 10
- Where: features-advantages-reel, features-advantages-tape, features-gate-frames, features-phase-rail, features-retake-loop, features-operator-role, features-plain-limits, features-what-gates-catch, features-repair-loop, features-faq
- What is wrong: section-plan.json lists seven Features sections (hero, pipeline, gates, approaches, repair-memory, questions, waitlist). The screenshots add ten more that the plan does not contain, drawn in the same off-brief systems as the home extras: cream paper with condensed caps and serif body (gate-frames, retake-loop), and features-phase-rail in a pale blue-white ground with a navy top bar, a mute icon, drop-shadow boxes and a different type face, which breaks 'no navy' and 'warm black #160F0D'. The nav changes shape between sections of one page. The legitimate dark sections (hero, gates, approaches, repair-memory, questions, waitlist) are a coherent system, so the page flips identity several times. Fix: delete the unplanned sections or re-specify them first in the plan and redraw them in the dark darkroom system.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `features-extra-sections-second-design-system`)
- Found in review 9; evidence: evidence/qa/review-9/visual-review.json
- Verification evidence: evidence/qa/review-10/visual-review.json

### D-052 - home-what-forge-is-text-over-bright-screens (serious, visual-review)

- Status: Verified fixed in review 10
- Where: home-what-forge-is
- What is wrong: The plan says the screenshots are 'dimmed to about 55 percent so the lines read as light' and the monitor 'fills about 70 percent of the frame'. The render is a flat undimmed collage of six screenshots with no monitor frame, the small label 'WHAT FORGE IS' lands on top of the AeroCraft 'Request Mission Briefing' button, and the display lines run over bright tiles, with the third line cut off at the bottom of the capture ('AI agents research, design, write and…'). The seven stamps and the 'is not' line are not in view. On mobile the wall's bottom row (Mach 3.8 text) bleeds through the 'Forge turns a brief' headline. Fix: dim the wall to the specified 55 percent, drop the glow-free solid core behind the lines, and keep labels off the tile UI.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `home-what-forge-is-text-over-bright-screens`)
- Found in review 9; evidence: evidence/qa/review-9/visual-review.json
- Verification evidence: evidence/qa/review-10/visual-review.json

### D-053 - stale-visual-review (critical, visual-review)

- Status: Verified fixed in review 11
- What is wrong: The visual review is of build 9a967edb2eb5737e, but the site is now de20d9fd29133eea
- Reproduce: `forge gates forge-site --gate visual-review` (finding `stale-visual-review`)
- Found in review 10; evidence: evidence/qa/review-10/visual-review.json
- Verification evidence: evidence/qa/review-11/visual-review.json

### D-054 - gate-error (critical, routes)

- Status: Verified fixed in review 12
- What is wrong: routes could not run: GATE_FAILED page.goto: Timeout 30000ms exceeded. Call log: [2m - navigating to "http://127.0.0.1:54085/features", waiting until "load"[22m
- Reproduce: `forge gates forge-site --gate routes` (finding `gate-error`)
- Found in review 11; evidence: evidence/qa/review-11/routes.json
- Verification evidence: evidence/qa/review-12/routes.json

### D-055 - gate-error (critical, accessibility)

- Status: Verified fixed in review 12
- What is wrong: accessibility could not run: GATE_FAILED page.goto: Timeout 30000ms exceeded. Call log: [2m - navigating to "http://127.0.0.1:53554/", waiting until "load"[22m
- Reproduce: `forge gates forge-site --gate accessibility` (finding `gate-error`)
- Found in review 11; evidence: evidence/qa/review-11/accessibility.json
- Verification evidence: evidence/qa/review-12/accessibility.json

### D-056 - interaction-check-error (serious, interactions)

- Status: Verified fixed in review 12
- Where: /
- What is wrong: /: the page broke while the toggles were operated: page.goto: Timeout 30000ms exceeded. Call log: [2m - navigating to "http://127.0.0.1:51798/", waiting until "load"[22m
- Reproduce: `forge gates forge-site --gate interactions` (finding `interaction-check-error`)
- Found in review 11; evidence: evidence/qa/review-11/interactions.json
- Verification evidence: evidence/qa/review-12/interactions.json

### D-057 - details-dead (serious, interactions)

- Status: Verified fixed in review 12
- Where: /
- What is wrong: A collapsed section on / ("Can I try it without paying for AI?") does not open when clicked
- Reproduce: `forge gates forge-site --gate interactions` (finding `details-dead`)
- Found in review 11; evidence: evidence/qa/review-11/interactions.json
- Verification evidence: evidence/qa/review-12/interactions.json

### D-058 - gate-error (critical, design-fidelity)

- Status: Verified fixed in review 12
- What is wrong: design-fidelity could not run: GATE_FAILED page.goto: Timeout 30000ms exceeded. Call log: [2m - navigating to "http://127.0.0.1:61822/features", waiting until "load"[22m
- Reproduce: `forge gates forge-site --gate design-fidelity` (finding `gate-error`)
- Found in review 11; evidence: evidence/qa/review-11/design-fidelity.json
- Verification evidence: evidence/qa/review-12/design-fidelity.json, evidence/visual/home-desktop-home-stage.jpg, evidence/visual/home-desktop-home-what-forge-is.jpg, evidence/visual/home-desktop-home-into-the-screen.jpg, evidence/visual/home-desktop-home-reel-opens.jpg, evidence/visual/home-desktop-home-seven-frames.jpg, evidence/visual/home-desktop-home-one-brief-four-films.jpg, evidence/visual/home-desktop-home-screening-room.jpg, evidence/visual/home-desktop-home-contact-sheet.jpg, evidence/visual/home-desktop-home-last-stamp.jpg, evidence/visual/features-desktop-features-hero.jpg, evidence/visual/features-desktop-features-pipeline.jpg, evidence/visual/features-desktop-features-gates.jpg, evidence/visual/features-desktop-features-approaches.jpg, evidence/visual/features-desktop-features-repair-memory.jpg, evidence/visual/features-desktop-features-questions.jpg, evidence/visual/features-desktop-features-waitlist.jpg, evidence/visual/home-mobile-home-stage.jpg, evidence/visual/home-mobile-home-what-forge-is.jpg, evidence/visual/home-mobile-home-into-the-screen.jpg, evidence/visual/home-mobile-home-reel-opens.jpg, evidence/visual/home-mobile-home-seven-frames.jpg, evidence/visual/home-mobile-home-one-brief-four-films.jpg, evidence/visual/home-mobile-home-screening-room.jpg, evidence/visual/home-mobile-home-contact-sheet.jpg, evidence/visual/home-mobile-home-last-stamp.jpg, evidence/visual/features-mobile-features-hero.jpg, evidence/visual/features-mobile-features-pipeline.jpg, evidence/visual/features-mobile-features-gates.jpg, evidence/visual/features-mobile-features-approaches.jpg, evidence/visual/features-mobile-features-repair-memory.jpg, evidence/visual/features-mobile-features-questions.jpg, evidence/visual/features-mobile-features-waitlist.jpg

### D-059 - home-one-brief-four-films-empty-screens (serious, visual-review)

- Status: Verified fixed in review 13
- Where: home-one-brief-four-films
- What is wrong: The plan says 'Four screens hang in a staggered row ... each a real screenshot of the Cold Cafe Brew builds (cold-cafe-brew-home.jpg, cold-cafe-cinematic-home.jpg, cold-cafe-showroom-home.jpg, cold-cafe-spline-home.jpg)'. On desktop only the APP-03 screen shows its screenshot; the APP-02, APP-04 and APP-01 screens are empty dark rectangles with a chip and a caption under them, so the scene's whole idea (the same brief made four ways) is unreadable. The APP-01 screen also drops below the first viewport so its title is cut off. The brief sheet is a plain tilted polaroid of a coffee jar, not the planned 4-column sheet with a clip window and a beam splitting into four. On mobile the same four screens do load, so the desktop screens are probably gated behind a lazy-load or reveal state that never fires. Fix: load the four screenshots eagerly (or make the reveal not depend on scroll position), keep all four in the first screenful of the section, and draw the projector beam splitting through the sheet.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `home-one-brief-four-films-empty-screens`)
- Found in review 11; evidence: evidence/qa/review-12/visual-review.json
- Verification evidence: evidence/qa/review-13/visual-review.json

### D-060 - features-approaches-empty-tiles-equal-grid (serious, visual-review)

- Status: Verified fixed in review 13
- Where: features-approaches
- What is wrong: The plan says 'the four approaches with real sample-brief builds (APP-01 to APP-04) show a real screenshot' and 'the APP-02 and APP-03 tiles each span two columns ... APP-01 and APP-04 are one-column tiles'. On desktop only the APP-01 tile shows a screenshot; Cinematic Scroll, Interactive 3D and Spline are empty dark tiles with just a title. The tiles are four equal boxes in a 2 x 2 block beside the 150 KB tile, with no two-column weighting, no screenshot bleeding off a tile edge and no overlapping approach chip: the equal-card grid that the craft guide names as a serious finding. On mobile the screenshots show but are cropped to a strip with no chip. Fix: load the screenshots, give APP-02 and APP-03 the two-column span and bleed the image off the tile edge, and put the tracked-capital approach chip over the image edge.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `features-approaches-empty-tiles-equal-grid`)
- Found in review 11; evidence: evidence/qa/review-12/visual-review.json
- Verification evidence: evidence/qa/review-13/visual-review.json

### D-061 - features-pipeline-placeholder-plate-broken-rail (serious, visual-review)

- Status: Verified fixed in review 13
- Where: features-pipeline
- What is wrong: The plan says 'a wide rail across the full width ... seven numbered step nodes joined by a line that fills with light', 'the 16-tick axis runs the full width ... with P0 and P15 at its ends' and the detail panel 'carries that step's real plate ... as a cropped picture'. On desktop the line joins only B1 to B2 and the other nodes float unjoined, the 16-tick axis is a short stub fragment at the far left with no P0 or P15 labels, and the panel's plate is a black dot pattern placeholder instead of the real brief print (the mobile render shows the real photograph, so desktop is the failing one). The panel is a large box with its right half empty and the APPROVED stamp hangs half out of the bottom of the capture. The page's signature moment reads as unfinished. Fix: draw the connecting line across all seven nodes, run the axis full width with both end labels, and load the real plate in the desktop panel.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `features-pipeline-placeholder-plate-broken-rail`)
- Found in review 11; evidence: evidence/qa/review-12/visual-review.json
- Verification evidence: evidence/qa/review-13/visual-review.json

### D-062 - home-last-stamp-stamp-covers-form (serious, visual-review)

- Status: Verified fixed in review 13
- Where: home-last-stamp
- What is wrong: The plan says the stamp 'comes down on submit' and the stamp-shaped button is the call to action, with 'Gate 7 of 7' as a small label above the panel. In the render a finished 'APPROVED B7' stamp already sits over the top-right of the waitlist panel before anything has been submitted. On desktop it covers the right end of the email field and the hint line ('...is not decided yet' runs into its edge); on mobile it overlaps the EMAIL label and the top of the input. The form is the page's one action, so an obstruction on it is a usability fault, and showing 'APPROVED' on an empty form tells the visitor the step is already done. Fix: keep the stamp off the form until submit, or move the at-rest stamp clear of the field and hint with at least 16 px of space and mark it as decoration.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `home-last-stamp-stamp-covers-form`)
- Found in review 11; evidence: evidence/qa/review-12/visual-review.json
- Verification evidence: evidence/qa/review-13/visual-review.json

### D-063 - home-last-stamp-stamp-still-covers-form (serious, visual-review)

- Status: Verified fixed in review 14
- Where: home-last-stamp
- What is wrong: This was reported in the last round and is still not fixed. The plan says the stamp-shaped button 'comes down on the hanging print on submit' and that 'A small Gate 7 of 7 label sits above the panel'. On desktop a finished 'APPROVED B7' stamp sits over the top-right of the waitlist panel before anything has been submitted. It covers the right end of the email input, and the hint line '...is not decided yet' runs into its edge. The form is the page's one action, and an APPROVED mark on an empty form tells the visitor the step is already done. The mobile capture also shows the six decision answers above the 'GATE 7 OF 7' label, so the answers come before the panel. The plan's mobile order is 'the closing line first ..., the full-width panel ..., then the photograph ..., then the answers as accordions'. Fix: keep the stamp off the panel until a successful submit, or park the resting stamp at least 16 px clear of the field and hint. On a phone, put the closing line and the panel before the answers.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `home-last-stamp-stamp-still-covers-form`)
- Found in review 13; evidence: evidence/qa/review-13/visual-review.json
- Verification evidence: evidence/qa/review-14/visual-review.json

### D-064 - features-pipeline-register-text-overlaps (serious, visual-review)

- Status: Verified fixed in review 14
- Where: features-pipeline
- What is wrong: The P7 detail panel 'ASSETS/REGISTER.JSON · FORGE-SITE' prints its keys and values on top of each other. 'media/video/*.mp4' sits over 'Pexels License', 'media/photo/*.jpg' over 'Pexels License' and 'showcase/*.jpg' over 'Forge own work', so the first three rows cannot be read on desktop or on mobile. The plan says the panel carries 'a title, one sentence' and the copy for the active approval. Here the panel is the signature moment of the Features page, and it shows broken text. The 16-station rail with P0 to P15 labels follows content/copy.json 'stations' and reads well. Fix: give the key column a fixed width (or a grid with minmax), so that long paths wrap inside their own column instead of running under the value.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `features-pipeline-register-text-overlaps`)
- Found in review 13; evidence: evidence/qa/review-13/visual-review.json
- Verification evidence: evidence/qa/review-14/visual-review.json

### D-065 - home-seven-frames-strip-became-list-and-lights-lie (serious, visual-review)

- Status: Verified fixed in review 14
- Where: home-seven-frames
- What is wrong: The plan says 'The film strip runs horizontally and is much wider than the viewport: the active frame is large and sharp in the projector gate at the centre-left ... the previous and next frames sit dim at the edges and are cropped by the viewport'. It also asks for 'A frame counter ... set large and tilted 3 to 6 degrees at the upper right' and 'a row of seven gate boxes B1 to B7'. On desktop the scene is now a sticky picture at the left with a scrolling text list of all seven frames at the right: the common sticky-scrollytelling template. There are no dim cropped neighbours and no row of gate boxes, and the counter is a small untilted chip ('Frame 3 of 7 B3'). The last round's capture showed the planned strip, so this is a regression. In the same capture the navigation's seven gate lights are all green with ticks while the list says 'FRAME 4 OF 7 · PENDING' and 'FRAME 5 OF 7 · PENDING'. The plan says the lights go green 'as the stamps land', and B4 and B5 never get a stamp, so the navigation states something false. The mobile vertical strip matches its plan. Fix: restore the horizontal pinned strip on desktop, with dim cropped neighbours, the large tilted counter and the gate-box row. Keep the B4 and B5 lights amber, with their clock icon, while those frames are pending.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `home-seven-frames-strip-became-list-and-lights-lie`)
- Found in review 13; evidence: evidence/qa/review-13/visual-review.json
- Verification evidence: evidence/qa/review-14/visual-review.json

### D-066 - features-hero-template-split (serious, visual-review)

- Status: Verified fixed in review 14
- Where: features-hero
- What is wrong: The plan says 'A full-bleed opening ... over the real footage video/darkroom-developing-10276358.mp4. The poster numeral 14 ... on the right and cropped by the right viewport edge ... the row of seven gate lights B1 to B7 on a hairline'. The render is a headline on the left and an ungraded photograph of stamps and paper on the right, with one button: the 'headline on the left and a photo on the right' hero that the craft guide lists as machine-made. There is no darkroom footage, no poster 14, no gate-light row, no red safelight wash and no hairline. The 16 / 14 / 7 figures from the copy sit in an equal three-column row below the fold. On mobile the same parts are merely stacked: headline, button, photo, then the figures. The copy (headline, subheadline, items 16 / 14 / 7) does not conflict with the planned composition, so the defect is in the build. Fix: build the planned composition. That means the darkroom footage graded warm black with the safelight wash, the 14 at up to 224 px cropped by the right edge and overlapped 64 px by the text block, the gate-light row on a hairline, and the 16 and 7 as smaller captions. The photograph goes.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `features-hero-template-split`)
- Found in review 13; evidence: evidence/qa/review-13/visual-review.json
- Verification evidence: evidence/qa/review-14/visual-review.json

### D-067 - home-what-forge-is-split-not-lines-of-light (serious, visual-review)

- Status: Verified fixed in review 14
- Where: home-what-forge-is
- What is wrong: The plan says 'the monitor now fills about 70 percent of the frame and its edges leave the frame left, right and top ... The three display lines hang in front of the screen ... so they overlap the screen's lower edge'. It also asks for 'seven small square-shouldered stamp impressions B1 to B7 ... each 40 px, tilted 3 to 6 degrees and cropped at the left edge'. On desktop the scene is a two-column split instead: the headline at the left, and at the right a small browser frame of one Cold Cafe Brew build with a tilted brief card over it. The type does not overlap the screen, the screen does not leave the frame, and the six builds are reduced to one. The stamps are a row of seven equal ruled columns (B1 to B7 with 'YOU APPROVE IT'), the equal-card row the craft guide warns about, with no tilt and no crop. This scene is the second beat of the one-camera film, and it now looks like a standard SaaS feature split. Fix: put the wall of real builds at about 70 percent of the frame, bleeding off three edges and dimmed to about 55 percent. Set the three lines over its lower edge as light, and make the stamps tilted, cropped impressions.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `home-what-forge-is-split-not-lines-of-light`)
- Found in review 13; evidence: evidence/qa/review-13/visual-review.json
- Verification evidence: evidence/qa/review-14/visual-review.json

### D-068 - home-screening-room-no-glass-equal-columns (serious, visual-review)

- Status: Verified fixed in review 15
- Where: home-screening-room
- What is wrong: Not fixed since the last round, and this section's plan has not been rewritten. The plan says 'The glass plate, a layered crop of one sample build, is lifted out of the screen and floats in front of the screen's right side, overlapping the screen edge by about 80 px', 'A title card sits at the upper left of the screen, overlapping its corner' and 'the seat photograph cuts across the lower fifth of the frame as silhouettes along the bottom edge'. On desktop there is still no glass plate. The title card is a flat bar fixed to the bottom of the screen ('Harbor Home Renovations ... APP-01 FULL WEBSITE'), and no seat silhouettes cross the frame. Under the scrubber, the copy's three items ('Choose a build', 'Read the title card', 'Turn the glass') are set as three equal columns with red rules: the equal-card row the craft guide warns against. 'Turn the glass' ('A plate lifted from one sample build tilts a few degrees with the pointer') describes an object the visitor cannot find. On mobile the same three items stack as a ruled list under the scrubber, and the plan's poster glass plate is missing there as well. The cinema footage, the large screen of a real build and the filmstrip scrubber are good. Fix: add the floating glass plate (a poster plate on touch) overlapping the screen's right edge by about 80 px. Move the title card so it overlaps the screen's upper-left corner. Crop the seat photograph along the bottom fifth. Turn the three how-to lines into small captions beside the parts they describe.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `home-screening-room-no-glass-equal-columns`)
- Found in review 13; evidence: evidence/qa/review-14/visual-review.json
- Verification evidence: evidence/qa/review-15/visual-review.json

### D-069 - nav-gate-lights-state-false-approvals (serious, visual-review)

- Status: Verified fixed in review 15
- Where: chrome.navigation
- What is wrong: The navigation plan says the seven gate lights are 'amber (#D9A441) while pending and fixer green (#8FB59A) once passed, each with an accessible name such as Gate B3, passed and a tick inside the green ones', and that they 'tick from amber to green as the stamps land in the seven-frame scene'. In the seven-frames capture all seven lights are green with ticks, while the list beside them says 'FRAME 4 OF 7 · PENDING, WAITS FOR PAID ASSETS AND PLUGINS' and 'FRAME 5 OF 7 · PENDING, WAITS FOR INTEGRATIONS'. They stay all green with ticks through one-brief-four-films, the contact sheet and the last stamp. B4 and B5 never get a stamp, so the navigation tells every visitor that two approvals were given when the page says they were not. The lights also disagree between pages: on the first screen of Home, B1 is already green before any stamp has landed. On Features B1 is green and the rest amber, and on Questions all seven are amber, whereas the plan says the lights 'stay green on Features once passed'. Fix: B4 and B5 stay amber, with their clock icon and a 'pending' accessible name, whenever their frames are pending. Turn a light green only when its stamp lands. Carry the same state to Features and Questions.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `nav-gate-lights-state-false-approvals`)
- Found in review 14; evidence: evidence/qa/review-14/visual-review.json
- Verification evidence: evidence/qa/review-15/visual-review.json

### D-070 - home-into-the-screen-signature-is-a-centred-card (serious, visual-review)

- Status: Verified fixed in review 15
- Where: home-into-the-screen
- What is wrong: The plan calls this the 'Signature moment of the Home page'. It says 'The last screenshot plate scales up past the viewport so its pixels become vertical red and green stripes ... that part like curtains from the centre', with the projector footage 'graded to warm black with its warm white cone at 18 to 30 percent' and 'the Skip the reel link at the lower left'. The desktop capture is unchanged from the last round. A Saltline screenshot sits as a centred rounded card over light, flat grey projector footage that is much brighter than the darkroom grade of every other scene. No stripes and no seam are visible, and Skip the reel is not on screen. The phone capture is the same centred card, smaller, with the Skip the reel button at the lower left. A centred box over a photograph is the opposite of the 'one fast move' the direction builds the film around, and in a still it reads as a template media block. Fix: grade the footage to warm black with the cone at 18 to 30 percent. Let the screenshot fill and overflow the frame, then split into red and green stripes that open to a seam about 40 percent wide (a still of the half-open stripes on fallback devices). Show Skip the reel at the lower left on desktop.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `home-into-the-screen-signature-is-a-centred-card`)
- Found in review 14; evidence: evidence/qa/review-14/visual-review.json
- Verification evidence: evidence/qa/review-15/visual-review.json

### D-071 - home-into-the-screen-curtains-half-height-mismatched (serious, visual-review)

- Status: Verified fixed in review 16
- Where: home-into-the-screen
- What is wrong: This is the plan's 'Signature moment of the Home page'. The current composition says: 'the Cold Cafe cinematic build fills the frame edge to edge, then splits down the middle and parts like curtains as the visitor scrolls, opening a seam onto the real projector footage graded to warm black'. Its focal point is 'The real screenshot splitting down the middle and parting'. The curtain split is now built, and the projector footage is graded dark, which fixes part of the last round's finding. But the two halves fill only the top half of the frame, about 450 of 900 px, with bare footage below them, so the screenshot never fills the frame edge to edge. The halves also do not read as one image parting. The left curtain shows the end of the headline ('ss, / wly.') and the right curtain shows its start ('One glass, told slowly.'), so the still looks like two mismatched copies of one screenshot. On mobile only two thin slivers remain at the top, under the navigation pill. At rest this reads as a broken layout, not a pass through a screen. Fix: size each half to the full section height (100vh). Give the left half the left side of the screenshot (object-position left) and the right half the right side, so that closing the seam rebuilds the image. On phones, start the wipe with the screenshot covering the first screen.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `home-into-the-screen-curtains-half-height-mismatched`)
- Found in review 15; evidence: evidence/qa/review-15/visual-review.json
- Verification evidence: evidence/qa/review-16/visual-review.json

### D-072 - home-screening-room-mobile-glass-covers-caption (serious, visual-review)

- Status: Verified fixed in review 16
- Where: home-screening-room
- What is wrong: The last round's desktop finding is fixed. The glass plate now floats off the screen's right edge, and the title card overlaps the screen's upper-left corner ('Its title card overlaps the screen's upper-left corner. A glass plate ... floats off the screen's right edge by about 80 px'). On mobile, however, the glass plate sits on top of the 'Turn the glass' caption. It covers the right half of the copy line 'A plate lifted from one sample build tilts a few degrees with the pointer. Where a photograph in a build is stock, its caption says so.', which reads 'A plate lifted from one sample build / degrees with the pointer. Where a p / a build is stock'. That copy is the stock-photo disclosure, and it is unreadable. The plan's mobile composition is 'The screen full width with the card at its corner and the plate resting at the lower right, then the captions in order and the scrubber'. The captions are also drawn inside the screen's border box rather than after it. On desktop the title card covers the build's own header and navigation, hiding part of the evidence. Fix: on phones, rest the plate at the lower-right corner of the screen image (inside the screen's bounds) and start the captions below it with no overlap. On desktop, shift the title card up and left so that it overlaps the frame corner rather than the build's navigation.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `home-screening-room-mobile-glass-covers-caption`)
- Found in review 15; evidence: evidence/qa/review-15/visual-review.json
- Verification evidence: evidence/qa/review-16/visual-review.json

### D-073 - home-contact-sheet-no-loupe-screenshots-not-negatives (serious, visual-review)

- Status: Verified fixed in review 16
- Where: home-contact-sheet
- What is wrong: Not fixed for two rounds. The plan asks for 'the real footage video/lighttable-negatives-10276474.mp4', '14 numbered hit areas in uneven rows of different sizes (two larger, the rest small)' and 'A loupe, a round lens with an amber rim, sits over one frame and magnifies the real photograph photo/negatives-loupe-29751956.jpg'. The plan's hierarchy puts 'the loupe over the magnified frame' first. The render still repeats the same six build screenshots as 14 equal frames in two even rows of seven on desktop, and as a two-column grid of equal frames on mobile. No loupe is visible at rest at either width. The locked copy tells the visitor 'Move the loupe over a frame to read its number: Gate 1 of 14, and on to Gate 14 of 14.', so phone and keyboard visitors are directed to an interactive object that does not appear. It reads as a broken interaction. The slab is also a rounded box inside the column; the plan says it is 'cropped by the left and right viewport edges so it bleeds off both sides'. The tilted sheet, the gate names, the red grease-pencil circle and the green tick work well. Fix: put the real negatives behind the frames, make two frames larger, bleed the slab off both edges, and show the amber-rimmed loupe resting over one frame before any pointer movement (a tap-to-magnify panel on phones, as planned).
- Reproduce: `forge gates forge-site --gate visual-review` (finding `home-contact-sheet-no-loupe-screenshots-not-negatives`)
- Found in review 15; evidence: evidence/qa/review-15/visual-review.json
- Verification evidence: evidence/qa/review-16/visual-review.json

### D-074 - home-four-films-desktop-screens-empty (serious, visual-review)

- Status: Verified fixed in review 17
- Where: home-one-brief-four-films
- What is wrong: Fixed since the last round: the four beams now run from the brief sheet to the screens, and the polaroid is cropped tighter on the jar. New problem: at desktop width two of the four hanging screens are empty dark rectangles. APP-01 'The starter website' and APP-04 'Spline' show no screenshot, so half of 'One brief. Four websites.' has nothing to show. The plan's composition says 'Four soft beams run from the sheet to the four screens', and its imageTreatment says 'Real screenshots of Forge's own builds ... They are the same brief made four ways'. On mobile the APP-01 screenshot does render, so the files exist. The images are loading="lazy" (site/src/sections/APP-03/HomeOneBriefFourFilms.astro:42) and do not load while the screens are staggered or transformed in this scene. The section's focal point and its proof are missing. Fix: load these four screenshots eagerly, or with an IntersectionObserver on the section rather than on each transformed screen, so that all four are painted when the scene is in view. Then capture again.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `home-four-films-desktop-screens-empty`)
- Found in review 16; evidence: evidence/qa/review-16/visual-review.json
- Verification evidence: evidence/qa/review-17/visual-review.json

### D-075 - features-approaches-open-row-empty (serious, visual-review)

- Status: Verified fixed in review 17
- Where: features-approaches
- What is wrong: The plan's hierarchy puts '2 the open row and its screenshots' second, and its composition says 'Choosing a row opens it in place to the build screenshots full width'. On desktop the open APP-01 row shows two large empty dark frames, about 580 x 360 px each, where the Cold Cafe Brew and Harbor Home screenshots belong. The section's focal point ('The open row and its real build screenshots') is a blank area. On mobile the open row's screenshot renders, so this is the lazy-loading problem again (site/src/sections/APP-03/FeaturesApproaches.astro:68, loading="lazy" inside a collapsed row that is opened by script). The chart itself reads well: the amber codes, the needs/never/allowed marks and the thumbnails. Fix: load the open row's screenshots eagerly. Or set loading to eager when a row is expanded, and show each frame's poster or alt caption until the image paints, so that a frame is never empty.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `features-approaches-open-row-empty`)
- Found in review 16; evidence: evidence/qa/review-16/visual-review.json
- Verification evidence: evidence/qa/review-17/visual-review.json

### D-076 - reduced-motion-hidden (serious, design-fidelity)

- Status: Verified fixed in review 18
- Where: /
- What is wrong: With reduced motion, text stays hidden: "06 Interactions"
- Reproduce: `forge gates forge-site --gate design-fidelity` (finding `reduced-motion-hidden`)
- Found in review 17; evidence: evidence/qa/review-17/design-fidelity.json, evidence/visual/home-desktop-home-stage.jpg, evidence/visual/home-desktop-home-what-forge-is.jpg, evidence/visual/home-desktop-home-into-the-screen.jpg, evidence/visual/home-desktop-home-reel-opens.jpg, evidence/visual/home-desktop-home-seven-frames.jpg, evidence/visual/home-desktop-home-one-brief-four-films.jpg, evidence/visual/home-desktop-home-screening-room.jpg, evidence/visual/home-desktop-home-contact-sheet.jpg, evidence/visual/home-desktop-home-last-stamp.jpg, evidence/visual/features-desktop-features-hero.jpg, evidence/visual/features-desktop-features-pipeline.jpg, evidence/visual/features-desktop-features-gates.jpg, evidence/visual/features-desktop-features-approaches.jpg, evidence/visual/features-desktop-features-repair-memory.jpg, evidence/visual/features-desktop-features-questions.jpg, evidence/visual/features-desktop-features-waitlist.jpg, evidence/visual/questions-desktop-questions-hero.jpg, evidence/visual/questions-desktop-questions-open.jpg, evidence/visual/questions-desktop-questions-sources.jpg, evidence/visual/questions-desktop-questions-desk.jpg, evidence/visual/home-mobile-home-stage.jpg, evidence/visual/home-mobile-home-what-forge-is.jpg, evidence/visual/home-mobile-home-into-the-screen.jpg, evidence/visual/home-mobile-home-reel-opens.jpg, evidence/visual/home-mobile-home-seven-frames.jpg, evidence/visual/home-mobile-home-one-brief-four-films.jpg, evidence/visual/home-mobile-home-screening-room.jpg, evidence/visual/home-mobile-home-contact-sheet.jpg, evidence/visual/home-mobile-home-last-stamp.jpg, evidence/visual/features-mobile-features-hero.jpg, evidence/visual/features-mobile-features-pipeline.jpg, evidence/visual/features-mobile-features-gates.jpg, evidence/visual/features-mobile-features-approaches.jpg, evidence/visual/features-mobile-features-repair-memory.jpg, evidence/visual/features-mobile-features-questions.jpg, evidence/visual/features-mobile-features-waitlist.jpg, evidence/visual/questions-mobile-questions-hero.jpg, evidence/visual/questions-mobile-questions-open.jpg, evidence/visual/questions-mobile-questions-sources.jpg, evidence/visual/questions-mobile-questions-desk.jpg
- Verification evidence: evidence/qa/review-18/design-fidelity.json, evidence/visual/home-desktop-home-stage.jpg, evidence/visual/home-desktop-home-what-forge-is.jpg, evidence/visual/home-desktop-home-into-the-screen.jpg, evidence/visual/home-desktop-home-reel-opens.jpg, evidence/visual/home-desktop-home-seven-frames.jpg, evidence/visual/home-desktop-home-one-brief-four-films.jpg, evidence/visual/home-desktop-home-screening-room.jpg, evidence/visual/home-desktop-home-contact-sheet.jpg, evidence/visual/home-desktop-home-last-stamp.jpg, evidence/visual/features-desktop-features-hero.jpg, evidence/visual/features-desktop-features-pipeline.jpg, evidence/visual/features-desktop-features-gates.jpg, evidence/visual/features-desktop-features-approaches.jpg, evidence/visual/features-desktop-features-repair-memory.jpg, evidence/visual/features-desktop-features-questions.jpg, evidence/visual/features-desktop-features-waitlist.jpg, evidence/visual/questions-desktop-questions-hero.jpg, evidence/visual/questions-desktop-questions-open.jpg, evidence/visual/questions-desktop-questions-sources.jpg, evidence/visual/questions-desktop-questions-desk.jpg, evidence/visual/home-mobile-home-stage.jpg, evidence/visual/home-mobile-home-what-forge-is.jpg, evidence/visual/home-mobile-home-into-the-screen.jpg, evidence/visual/home-mobile-home-reel-opens.jpg, evidence/visual/home-mobile-home-seven-frames.jpg, evidence/visual/home-mobile-home-one-brief-four-films.jpg, evidence/visual/home-mobile-home-screening-room.jpg, evidence/visual/home-mobile-home-contact-sheet.jpg, evidence/visual/home-mobile-home-last-stamp.jpg, evidence/visual/features-mobile-features-hero.jpg, evidence/visual/features-mobile-features-pipeline.jpg, evidence/visual/features-mobile-features-gates.jpg, evidence/visual/features-mobile-features-approaches.jpg, evidence/visual/features-mobile-features-repair-memory.jpg, evidence/visual/features-mobile-features-questions.jpg, evidence/visual/features-mobile-features-waitlist.jpg, evidence/visual/questions-mobile-questions-hero.jpg, evidence/visual/questions-mobile-questions-open.jpg, evidence/visual/questions-mobile-questions-sources.jpg, evidence/visual/questions-mobile-questions-desk.jpg

### D-077 - seven-frames-empty-gate (serious, visual-review)

- Status: Verified fixed in review 18
- Where: home-seven-frames
- What is wrong: On desktop the projector gate, which the section plan names as the focal point, is an empty black rectangle: only the sprocket border, the 'Frame 3 of 7 B3' counter and the APPROVED stamp sit on nothing. The plan says: 'A projector gate pinned on the left shows the current approval large, a real image for each with its stamp or the amber PENDING tag', with hierarchy '1 the active real frame in the gate'. On mobile the same list item does show its photograph, so the plate exists and the desktop gate is not painting it. This is likely a video frame that plays only while active, with no poster. Fix: give every gate frame a poster or still image that paints before and without playback, so the gate is never empty at any scroll position.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `seven-frames-empty-gate`)
- Found in review 17; evidence: evidence/qa/review-17/visual-review.json
- Verification evidence: evidence/qa/review-18/visual-review.json

### D-078 - features-gates-empty-photo (serious, visual-review)

- Status: Verified fixed in review 18
- Where: features-gates
- What is wrong: The left column holds an empty bordered box where the photograph should be. The plan says: 'Left: the eyebrow, h2 and lead, a real photograph of negatives under a loupe, then the three failure stories', and the visual imageTreatment says 'One real photograph, a light table with negatives and a loupe.' An empty frame on a dark ground reads as a broken or placeholder tile. Fix: load the negatives-under-a-loupe photograph into that slot with a poster or eager load, or remove the slot if the asset is missing.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `features-gates-empty-photo`)
- Found in review 17; evidence: evidence/qa/review-17/visual-review.json
- Verification evidence: evidence/qa/review-18/visual-review.json

### D-079 - what-forge-is-mobile-empty-browser-frame (serious, visual-review)

- Status: Verified fixed in review 18
- Where: home-what-forge-is
- What is wrong: On a phone the browser frame behind the brief card is empty black: the URL bar 'cold-cafe-brew · built by Forge' shows, but no site screenshot shows under it. The plan's mobile line is: 'Under 640 px: the three lines, then the brief card over the browser frame of the site', and the focal point is 'The brief over the site built from it.' Without the site, the real input / real output pairing that this section exists for is lost. On desktop the same frame does show the Cold Cafe Brew screenshot. Fix: make the screenshot paint at mobile widths (a source or srcset missing for the small breakpoint, or lazy loading that never fires), and keep the brief card over its lower edge.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `what-forge-is-mobile-empty-browser-frame`)
- Found in review 17; evidence: evidence/qa/review-17/visual-review.json
- Verification evidence: evidence/qa/review-18/visual-review.json

### D-080 - screening-room-title-card-collides (serious, visual-review)

- Status: Verified fixed in review 18
- Where: home-screening-room
- What is wrong: On desktop the 'Harbor Home Renovations' title card sits above the screen and covers the section's intro sentence ('Forge's own builds, from sample briefs. Choose a reel and the screen changes'), so the word 'changes' is cut off under the card: text over text, unreadable. The plan says: 'Its title card overlaps the screen's upper-left corner.' Here it floats free of the screen and over the copy instead. Fix: anchor the title card to the screen's upper-left corner, overlapping the screenshot rather than the heading block, and give the intro text its own clear space above the pinned room.
- Reproduce: `forge gates forge-site --gate visual-review` (finding `screening-room-title-card-collides`)
- Found in review 17; evidence: evidence/qa/review-17/visual-review.json
- Verification evidence: evidence/qa/review-18/visual-review.json

## Advisories

15 moderate or minor finding(s) in the latest review did not block: see evidence/qa/review-18/ for each gate's full list.

## Limitations

- This review ran 2 of the 14 default gates. Not in scope, so not covered here: content-parity, claims, licences, secrets, seo, dependencies, routes, accessibility, forms, interactions, responsive, performance.

