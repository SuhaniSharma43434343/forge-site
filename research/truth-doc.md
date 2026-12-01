# Truth Doc: Forge Harness

Written by the harness from research/positioning.json and research/crux.json. Every line names its source; anything not known is a question for the client. Check that every fact is real before visual work starts.

## What only this business can claim

Only Forge turns a client brief into a verified Astro website through a 16-phase pipeline with 7 human approval gates (B1 to B7), for operators who want AI to do the work but keep the sign-off. [brief]

## What it is, and what it is not

- **Is:** An AI website production harness that turns client briefs into verified Astro websites [brief]
- **Is:** A command-line tool run with Claude Code, or from Cursor in step mode [readme]
- **Is:** A 16-phase pipeline (P0 to P15) with 7 human approval gates (B1 to B7) [brief]
- **Is:** 14 automated quality gates and a QA repair loop that re-tests every fix [brief]
- **Is:** An Astro static starter capped at 150 KB JavaScript, with 8 selectable approaches (APP-01 to APP-08) [brief]
- **Is:** Anti-AI Slop checks, a 6-step page hierarchy, TAYA growth content and Remember My Error agent memory [brief]
- **Is:** Deploys to a Vercel preview, and to production only after the operator's final approval (B7) [getting-started]
- **Is not:** Not a one-click, no-approval site generator: nothing important happens without the operator approving it [getting-started]
- **Is not:** Not a guarantee that no invented sentence slips through: the claims gate cannot catch every one, so the operator reads the copy at B3 [getting-started]
- **Is not:** Not free of model costs: real runs need a signed-in Claude Code, and B4 does not cover model calls [readme]
- **Is not:** Not a hosted visual editor or drag-and-drop builder; it produces a static Astro site in a project folder [getting-started]
- **Is not:** Not yet released under a licence: the licence has not been chosen [readme]
- **Is not:** Not a hard spending cap on every command: `forge design run --max-usd` is checked only between tasks, and QA repair takes no limit [getting-started]

## Who it is for

### Early adopters [brief]

- Wants: Understand the product quickly (brief); AI speed on client websites without losing control of what ships (assumption)
- Needs: A plain explanation of the pipeline, the approval gates and the quality gates (brief); Honest limits: requirements, what still needs a human, and costs (readme, getting-started); A way to see it working before committing, such as the no-spend demo (readme)
- The one action: Join the waitlist with their email

## The five content buckets

### About

- 16-phase website production pipeline (P0 to P15) with 7 human approval gates (B1 to B7) [brief]
- 14 automated quality gates checking accessibility, SEO, speed, CSS states, and content parity [brief]
- Astro static starter capped at 150 KB JavaScript with 8 selectable approaches (APP-01 to APP-08) [brief]
- Built-in Anti-AI Slop checks, 6-step page hierarchy, and Remember My Error agent memory [brief]
- Forge Harness is an AI website production harness that turns client briefs into verified Astro websites with human approval gates, anti-AI slop checks, TAYA growth content, and error memory [brief]
- Promise: agents write the plan, copy, design and code; automated gates verify every claim; nothing important happens without the operator approving it [getting-started]
- Value: quality is verified, never claimed; a builder saying 'fixed' closes nothing until QA re-tests it with fresh evidence [getting-started]
- Value: approvals belong to the operator alone, and the ledger decides whether one was given [getting-started]
- **Ask the client:** Who is behind Forge Harness: founders or team names, and may the site name them?
- **Ask the client:** What is the origin story: why was Forge built, and what problem made it necessary?
- **Ask the client:** Is there a mission statement in the client's own words?

### What We Do

- Intake asks the client's questions in rounds and records accepted recommendations as assumptions, ending in a brief, plan and estimate [getting-started]
- `forge run <project> --advance` works phase after phase (research, design directions, copy, build), stopping only where an approval is due [getting-started]
- Approvals: B1 brief, plan and estimate; B2 design direction; B3 copy locked word for word; B4 paid assets and plugins; B5 integrations; B6 preview; B7 production deploy [getting-started]
- `forge qa <project> --repair` reviews the site with every gate, hands defects to the builder, re-tests fixes and runs a full regression review before saying 'passed' [getting-started]
- Each project produces a brief and estimate, a design direction, sourced copy, a built static site, QA evidence and reports, and an append-only ledger [getting-started]
- Eight approaches with modules, including APP-02 Cinematic Scroll, APP-03 Interactive 3D, APP-04 Spline, APP-05 Shader, APP-06 Game-Like, APP-07 composite and APP-08 Frame Animation [readme]
- Plugins: git, local-preview, vercel, form-function and spline, off until enabled [readme]
- Runs with Claude Code (headless workers limited to their task contract) or from Cursor in step mode [readme]
- Secrets stay out: agents never read .env, a pre-commit scan guards every project repository, and the secrets gate scans the built site [getting-started]
- Deploys to a Vercel preview, and to production only after B7 [getting-started]
- TAYA growth content as part of the harness [brief]
- **Ask the client:** The brief says 14 quality gates; the getting-started guide names 13 checks in the QA step. Which 14 gates should the Features page list, by name?
- **Ask the client:** What do 'TAYA growth content' and the '6-step page hierarchy' produce for a client, in one sentence each, for the Features page?

### Our Work

- `forge demo` replays a finished sample project to a local preview with no model or paid API [readme]
- **Ask the client:** Are there real sites built with Forge we may show, with the owner's permission, and their gate results?
- **Ask the client:** Are there any measured results (build time, QA pass rates, Lighthouse scores) from real projects, with their source?
- **Ask the client:** Do any early users or testers agree to be quoted, by name?

### Resource Hub

- QUICKSTART.md: the full worked walkthrough from brief to a gated, QA-reviewed site [readme]
- Getting started guide: the short tour of the journey and the approvals [getting-started]
- Reference docs: approaches, gates, QA and repair loop, intake, design, starter, plugins, security, troubleshooting [readme]
- **Ask the client:** Will the docs be public at launch, and at what URL, so the site can link to them?
- **Ask the client:** Is there an FAQ the client wants published, beyond the buyer questions below?

### Reach Us

- Primary call to action on every page: Join the waitlist (email only) [brief]
- **Ask the client:** Is there a contact email, GitHub repository or community channel to list on the site?
- **Ask the client:** What does someone on the waitlist receive, and when (a confirmation email, an invite, a launch date)?
- **Ask the client:** Which privacy notice covers the waitlist emails, and who is the data controller?

## What buyers ask before they buy

### Pricing and costs

- How much does Forge cost? **Ask the client:** The client has given no price or plan. Will Forge be free, open source, paid, or tiered at launch?
- What will I spend on AI model calls to build one site? **Ask the client:** Real runs need Claude Code and B4 does not cover model calls (readme); the client must say what a typical project costs in model usage, if it has measured it.
- Can I cap what a run spends? [getting-started]
- Can I try it without paying for AI? [readme]

### Problems and risks

- What happens if the AI invents a fact on my client's site? [getting-started]
- What if the builder says a defect is fixed but it is not? [getting-started]
- Could my API keys or secrets leak into the site or a commit? [getting-started]
- What happens if a run is interrupted halfway? [readme]

### Comparisons

- How is Forge different from AI builders like Relume or Durable? **Ask the client:** Our research shows they sell speed and Forge sells verification and approval gates; the client must confirm this comparison and say whether naming competitors on the site is acceptable.
- Why use Forge instead of prompting Claude Code or Cursor directly? **Ask the client:** The client must say, in their words, what the harness adds over raw Claude Code or Cursor sessions, with any measured difference.
- Why Astro and a static site, rather than WordPress, Webflow or Next.js? **Ask the client:** The brief names the Astro starter and 150 KB cap but not the reason; the client must give the reasoning to publish.

### Reviews

- Who has used Forge, and what do they say about it? **Ask the client:** There are no testimonials, users or case studies in the client material. Who can be quoted, with permission?

### Best-in-class guides

- What are the best practices for shipping AI-built websites safely? **Ask the client:** Does the client want a guide (approval gates, sourced claims, quality gates) on the site or blog, and who will author it?
- Which website approach suits which kind of project (APP-01 to APP-08)? **Ask the client:** Is the approach registry and selection matrix public material we can turn into a guide?

### Edge cases

- Do I need Claude Code, or does it work with Cursor alone? [readme]
- What do I need installed to run Forge? [readme]
- Can Forge deploy to production without my approval? [getting-started]
- What licence is Forge released under? **Ask the client:** The licence has not been chosen yet (readme). Which licence applies at launch?
- Where can the finished site be hosted besides Vercel? **Ask the client:** The material names only the vercel plugin; the client must say whether other hosts are supported.
- When does Forge launch, and what does joining the waitlist get me? **Ask the client:** No launch date or waitlist benefit is in the brief; the client must give both or tell us to leave them out.

## Competitors and references

- **Relume** (https://www.relume.ai/): Headline 'Fastest AI website builder for simple marketing sites'. Prompt or old site in, sitemap then wireframes out, exported to Figma, Webflow or React or published on their hosting. Heavy social proof ('1m+' freelancers and agencies, '2 million websites', logo wall), demo projects to clone, and an eight-question FAQ that covers pricing and comparisons. Learn: Show the process as visible stages (sitemap, then wireframe) and let the visitor try an example; an FAQ that answers pricing and 'how is this different' openly is a They Ask, You Answer pattern worth matching. Avoid: Leading on speed and scale numbers. Forge has no user counts or logos yet, and its claim is verification, not speed; borrowed-scale proof would be invented.
- **Durable** (https://durable.com/): Headline 'The complete AI business builder', sub 'Get online in 30 seconds'. Aimed at small service businesses (industry carousel), sells an all-in-one platform, compares $396/month of tools against a $25/month plan, and stacks ratings and volume claims. The page text shows inconsistent figures ('10M+' and '11M+' sites, '0+ Businesses'). Learn: A direct cost comparison answers the pricing question before it is asked; a short FAQ near the end catches remaining doubts. Avoid: Generic promise copy and inconsistent numbers on the page: exactly the unsourced-claim failure Forge's claims gate exists to stop. Do not chase 'fastest'.
- **Linear** (https://linear.app/): learn A calm, near-black, almost achromatic page with one accent colour and large, tightly tracked headlines; product UI shown as the hero proof. For Forge, the terminal output and the B1 to B7 approval timeline can play the role Linear's product UI plays.; avoid Copying the dark-mode look wholesale; the brief's tone is clear and trustworthy, and contrast must meet WCAG 2.2 AA.
- **Astro** (https://astro.build/): learn A one-line category statement ('The web framework for content-driven websites') followed by proof about shipping less JavaScript. Forge can borrow the shape: one-line category, then the 150 KB JavaScript cap as the first proof point.; avoid Restating Astro's own performance claims as Forge's; only the 150 KB cap belongs to Forge.
- **Stripe** (https://stripe.com/): learn One live, specific proof element on the homepage (Stripe's GDP counter) instead of a wall of vague claims. Forge's equivalent is a real, sourced count: 7 approval gates, 14 quality gates, 16 phases.; avoid The animated WebGL gradient: costly on a mid-range device floor and against the motion intensity of 1.

Research limits: Web fetch reached relume.ai and durable.com as text only; linear.app, astro.build, stripe.com and lovable.dev failed DNS lookup from this machine, so those references rest on search results and third-party design analyses, cited in research/sources.json. No browser screenshots were taken (the contract does not include research/screenshots/). Competitor figures quoted above are their own marketing claims, not verified. No Forge user numbers, testimonials, pricing or launch date exist in the client material.
