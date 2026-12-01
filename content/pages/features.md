---
title: "Features"
description: "What Forge does: a 16-phase pipeline, 7 human approval gates, 14 automated quality gates, 8 approaches and a repair loop. Join the waitlist."
order: 1
status: "locked"
cta:
  label: "Join the waitlist"
  href: "#features-waitlist"
sections:
  - use: "APP-03/FeaturesHero"
    id: "features-hero"
    eyebrow: "What Forge does"
    headline: "The AI builds it. You sign it."
    subheadline: "Forge turns a client brief into a verified Astro website. Fourteen gates check the build. Seven approvals stay yours."
    items:
      - title: "16"
        text: "phases, P0 to P15"
      - title: "14"
        text: "automated quality gates"
      - title: "7"
        text: "approvals only you record"
    cta:
      label: "Join the waitlist"
      href: "#features-waitlist"
  - use: "APP-03/FeaturesPipeline"
    id: "features-pipeline"
    eyebrow: "The line"
    headline: "Sixteen phases. Five of them end where only you can sign."
    subheadline: "Forge moves a project from P0 to P15. It cannot leave intake, creative directions, content, the preview report or production deploy until you record the approval."
    stations:
      -  "P0 Created"
      -  "P1 Intake"
      -  "P2 Research"
      -  "P3 Approach selection"
      -  "P4 Creative directions"
      -  "P5 UX and design system"
      -  "P6 Content"
      -  "P7 Assets and licensing"
      -  "P8 Technical plan"
      -  "P9 Build"
      -  "P10 Integration tests"
      -  "P11 Quality review"
      -  "P12 Repair"
      -  "P13 Preview report"
      -  "P14 Production deploy"
      -  "P15 Handoff"
    items:
      - title: "B1 · Brief, plan and estimate"
        text: "The project as understood. You approve it before the agents go further."
        meta: "P1"
      - title: "B2 · Design direction"
        text: "The look the agents will build from. You approve the direction."
        meta: "P4"
      - title: "B3 · Copy, locked word for word"
        text: "The written copy, with every factual claim traced to a source. You read it and lock it."
        meta: "P6"
      - title: "B4 · Paid assets and plugins"
        text: "Anything that spends money. Model calls are not covered by B4."
        meta: "Off the line"
      - title: "B5 · Integrations"
        text: "The forms endpoint and the deploy tokens."
        meta: "Off the line"
      - title: "B6 · The preview"
        text: "You have seen the site on a preview, and you accept it."
        meta: "P13"
      - title: "B7 · Production deploy"
        text: "The last stamp. Forge deploys to production only after it."
        meta: "P14"
    tokens:
      -  "B4 · Paid assets and plugins. Asked for when Forge would spend money."
      -  "B5 · Integrations. Asked for when Forge would use a credential."
    captions:
      P11: "14 gates run on the built site before you see it."
      P12: "Defects go back to the builder. At most 3 repair loops, unless you raise the cap for that run."
      P0: "forge new creates the project folder with its state file and ledger."
      P2: "Agents read the client material and its competitors. Every source they use is listed."
      P3: "The approach decides what the site may use. This website uses APP-03 with APP-02."
      P5: "Colour, type and spacing are fixed before any page is built."
      P7: "Every image, clip, font and package is listed with its licence."
      P8: "The build is split into tasks, each with a contract for the files it may touch."
      P9: "Agents write the code. The result is a static Astro site."
      P10: "Forms, routes and interactions are tested on the built site."
      P15: "The handoff is the reports: what was tested, every defect with its evidence, and a final report written from the ledger."
    note: "B4 and B5 are not tied to a phase. Forge asks for them at the moment it would spend money or use a credential."
  - use: "APP-03/FeaturesGates"
    id: "features-gates"
    eyebrow: "Quality gates"
    headline: "What 14 gates stop before you see the site."
    subheadline: "Fourteen checks run on the built site. Three of the ways an unguarded AI build goes wrong are on the left, with the gate that stops each."
    body:
      -  "The claims gate cannot catch every invented sentence, so the operator reads the copy at B3."
    items:
      - title: "An invented fact"
        text: "A price, a time or a year lands on the page with no row in content/claims.json. The claims gate looks for it, and one unsourced claim fails it by default."
        meta: "Answered by: the claims gate"
      - title: "A 'fixed' that is not fixed"
        text: "The builder says the defect is gone. Nothing closes until the QA Verifier's next review brings fresh evidence."
        meta: "Answered by: all 14, run again"
      - title: "A key in the wrong place"
        text: "Agents never read .env. A pre-commit scan guards every project repository, and the secrets gate scans the built site."
        meta: "Answered by: the secrets scan"
    groups:
      - name: "Words"
        gates:
          - -  "Content parity"
            -  "Every locked line appears on its page, word for word."
          - -  "Claims"
            -  "Every number, superlative or year needs a source, or the gate fails."
      - name: "Rights"
        gates:
          - -  "Licences"
            -  "Every image, clip, font and model ships with a licence and its evidence."
          - -  "Dependencies"
            -  "A copyleft or unknown package licence fails unless it is recorded."
          - -  "Secrets"
            -  "The built site is scanned for anything that looks like a credential."
      - name: "Pages"
        gates:
          - -  "Routes"
            -  "Every page answers, every internal link lands, and an unknown path gets the 404 page."
          - -  "SEO"
            -  "Each page has a unique title, a description, one h1 and a canonical URL. The site has a sitemap and robots.txt."
          - -  "Forms"
            -  "Every form is filled with plausible values and checked against the browser's own rules."
          - -  "Interactions"
            -  "Toggles, tabs, dialogs and carousels are driven to prove they work, and touch targets are big enough."
      - name: "Experience"
        gates:
          - -  "Accessibility"
            -  "WCAG 2.2 AA at phone, tablet and desktop widths, and again with motion reduced."
          - -  "Responsive"
            -  "No page scrolls sideways at any width, and body text stays readable."
          - -  "Performance"
            -  "Lighthouse on a throttled phone: LCP under 2.5 s, blocking time under 200 ms, a score of 90 or more."
          - -  "Design fidelity"
            -  "The build is checked against the approved design: sections, copy, assets, fonts and motion."
          - -  "Visual review"
            -  "Screenshots of every page are reviewed against the approved direction."
  - use: "APP-03/FeaturesApproaches"
    id: "features-approaches"
    eyebrow: "Approaches"
    headline: "Eight ways a site can move. Five have a Forge build to show."
    subheadline: "Each approach decides what the site may use: pinned scroll, WebGL, canvas or a game. Choose a row to see its idea and what Forge built with it."
    legend:
      -  "Needs"
      -  "Never uses"
      -  "Allowed"
    items:
      - title: "APP-01 Full website"
        text: "Words and structure carry the site: typography, composition and real content, with no effects."
        meta: "Builds: Cold Cafe Brew · Harbor Home Renovations"
      - title: "APP-02 Cinematic scroll"
        text: "The page is a film, and scrolling moves the playhead."
        meta: "Builds: Cold Cafe Brew (cinematic) · Saltline Chocolate"
      - title: "APP-03 Interactive 3D"
        text: "The product is an object you can handle."
        meta: "Builds: Cold Cafe Brew (showroom) · this website, with APP-02"
      - title: "APP-04 Spline"
        text: "A small designed 3D moment on a clear product page."
        meta: "Build: Cold Cafe Brew (Spline)"
      - title: "APP-05 Shader"
        text: "A GPU-drawn surface is the brand's signature."
        meta: "No Forge build yet"
      - title: "APP-06 Game-like"
        text: "One small mechanic turns the message into something you do."
        meta: "No Forge build yet"
      - title: "APP-07 3D + motion"
        text: "One world, told through cinematic scroll and anchored by a real-time 3D centrepiece."
        meta: "Build: AeroCraft"
      - title: "APP-08 Frame animation"
        text: "A still image comes to life under the scroll."
        meta: "No Forge build yet"
    empty: "No Forge build yet"
    note: "The Astro static starter stays capped at 150 KB of JavaScript. Cold Cafe Brew, AeroCraft, Saltline Chocolate and Harbor Home Renovations come from Forge's sample briefs; none is client work."
  - use: "APP-03/FeaturesRepairMemory"
    id: "features-repair-memory"
    eyebrow: "Repair and memory"
    headline: "A mistake is fixed once, then remembered."
    subheadline: "Four real commands, one tab each, with the output Forge printed for this website."
    body:
      -  "reports/qa-report.md holds what was tested, every defect with evidence and how to reproduce it, and anything that could not be checked."
    items:
      - title: "Repair"
        text: "Reviews the built site with every gate, hands the defects to the builder, re-tests what was fixed and runs one full regression review before it says passed."
        meta: "forge qa <project> --repair"
        output:
          -  "| content-parity | pass | 0 |"
          -  "| claims | fail | 1 |"
          -  "| design-fidelity | fail | 1 |"
          -  "Open D-001 (claims unsourced-claim)"
          -  "Open D-002 (design-fidelity card-monotony)"
      - title: "Memory"
        text: "Shows the rules the agents learned from their past mistakes."
        meta: "forge errors"
        output:
          -  "builder (100 rules)"
          -  "content-ux (52 rules)"
          -  "creative-director (109 rules)"
          -  "  - No invented counts."
      - title: "Secrets"
        text: "Agents never read .env. A pre-commit scan guards every project repository, and the secrets gate scans the built site."
        meta: "forge design release <project>"
        output:
          -  "passed          secrets"
          -  "133 files scanned in the built site, 0 findings"
      - title: "Resume"
        text: "Requeues the tasks an interruption left hanging and frees their locks. forge status shows the phase, approvals, open tasks and blockers."
        meta: "forge status <project>"
        output:
          -  "forge-site: P12 REPAIR"
          -  "tasks: 114"
          -  "  done      build-page-features"
    note: "Every line in the terminal is output Forge printed for this website. Nothing is staged."
  - use: "APP-03/FeaturesQuestions"
    id: "features-questions"
    eyebrow: "Before you decide"
    headline: "You ask. Forge answers, one question at a time."
    subheadline: "The five questions operators ask first. Every other question has a page of its own."
    items:
      - title: "Is Forge a one-click generator?"
        text: "No. Nothing important happens until the operator approves it. Forge works phase after phase and stops where one of the seven approvals, B1 to B7, is due, and only you can record an approval."
        meta: "What Forge is not"
        source: "Getting started"
      - title: "What if the AI invents a fact on my client's site?"
        text: "The claims gate looks for specifics that have no source in content/claims.json, and one unsourced claim fails it by default. It cannot catch every invented sentence, so you read the copy at B3 and lock it word for word."
        meta: "Control and safety"
        source: "Getting started"
      - title: "Can Forge deploy to production without my approval?"
        text: "No. Forge deploys to a Vercel preview, and forge deploy <project> --production needs B7. Nobody but you can record an approval, and every one lands in an append-only ledger that decides whether it was given."
        meta: "Control and safety"
        source: "README"
      - title: "Can I try it without paying for AI?"
        text: "Yes. forge demo replays a finished sample project to a local preview, with no model and no paid API. Real runs are different: they need a signed-in Claude Code."
        meta: "Running it"
        source: "README"
      - title: "What will it cost, and when does it launch?"
        text: "Not decided yet. The client material has no price, launch date or waitlist benefit. Nothing here names one until it is decided, so that nothing is a guess."
        meta: "Not decided yet"
        source: "Project brief"
    cta:
      label: "Join the waitlist"
      href: "#features-waitlist"
    speakers:
      -  "You, the operator"
      -  "Forge"
    link:
      label: "Read every question"
      href: "/questions/"
  - use: "APP-03/FeaturesWaitlist"
    id: "features-waitlist"
    eyebrow: "The last stamp"
    headline: "Get in line before launch."
    subheadline: "One field: your email. What the list gives, and when, is not decided yet."
    items:
      - title: "What does the form ask for?"
        text: "One thing: your email address. The primary call to action on every page is Join the waitlist, with an email-only field, and the form is sent through the form plugin."
        meta: "Form"
      - title: "Can I see Forge work before it launches?"
        text: "Yes. forge demo replays a finished sample project to a local preview, with no model and no paid API, so you can watch the flow from brief to gated site without spending on AI."
        meta: "Before you join"
      - title: "What happens after I submit?"
        text: "Not decided yet. When your email is received, this page says only that it was received. What the waitlist gives, and when, are still open, so nothing more is promised here."
        meta: "Not decided yet"
      - title: "Is there a licence yet?"
        text: "No. The licence has not been chosen, and it is still to come before a release. Forge is not released under one, so this page names none and makes no promise about it."
        meta: "Not decided yet"
      - title: "Who holds my email?"
        text: "Not decided yet. The privacy notice and the data controller for waitlist emails are still to come, and the form asks for nothing but an email. The notice will be linked here once it exists."
        meta: "Not decided yet"
    note: "Details to come: the waitlist benefit, the launch date and the privacy notice."
    cta:
      label: "Join the waitlist"
      href: "#features-waitlist"
---
What Forge does

The AI builds it. You sign it.

Forge turns a client brief into a verified Astro website. Fourteen gates check the build. Seven approvals stay yours.

16

phases, P0 to P15

14

automated quality gates

7

approvals only you record

Join the waitlist

The line

Sixteen phases. Five of them end where only you can sign.

Forge moves a project from P0 to P15. It cannot leave intake, creative directions, content, the preview report or production deploy until you record the approval.

B4 and B5 are not tied to a phase. Forge asks for them at the moment it would spend money or use a credential.

B1 · Brief, plan and estimate

The project as understood. You approve it before the agents go further.

P1

B2 · Design direction

The look the agents will build from. You approve the direction.

P4

B3 · Copy, locked word for word

The written copy, with every factual claim traced to a source. You read it and lock it.

P6

B4 · Paid assets and plugins

Anything that spends money. Model calls are not covered by B4.

Off the line

B5 · Integrations

The forms endpoint and the deploy tokens.

Off the line

B6 · The preview

You have seen the site on a preview, and you accept it.

P13

B7 · Production deploy

The last stamp. Forge deploys to production only after it.

P14

Quality gates

What 14 gates stop before you see the site.

Fourteen checks run on the built site. Three of the ways an unguarded AI build goes wrong are on the left, with the gate that stops each.

The claims gate cannot catch every invented sentence, so the operator reads the copy at B3.

An invented fact

A price, a time or a year lands on the page with no row in content/claims.json. The claims gate looks for it, and one unsourced claim fails it by default.

Answered by: the claims gate

A 'fixed' that is not fixed

The builder says the defect is gone. Nothing closes until the QA Verifier's next review brings fresh evidence.

Answered by: all 14, run again

A key in the wrong place

Agents never read .env. A pre-commit scan guards every project repository, and the secrets gate scans the built site.

Answered by: the secrets scan

Approaches

Eight ways a site can move. Five have a Forge build to show.

Each approach decides what the site may use: pinned scroll, WebGL, canvas or a game. Choose a row to see its idea and what Forge built with it.

The Astro static starter stays capped at 150 KB of JavaScript. Cold Cafe Brew, AeroCraft, Saltline Chocolate and Harbor Home Renovations come from Forge's sample briefs; none is client work.

APP-01 Full website

Words and structure carry the site: typography, composition and real content, with no effects.

Builds: Cold Cafe Brew · Harbor Home Renovations

APP-02 Cinematic scroll

The page is a film, and scrolling moves the playhead.

Builds: Cold Cafe Brew (cinematic) · Saltline Chocolate

APP-03 Interactive 3D

The product is an object you can handle.

Builds: Cold Cafe Brew (showroom) · this website, with APP-02

APP-04 Spline

A small designed 3D moment on a clear product page.

Build: Cold Cafe Brew (Spline)

APP-05 Shader

A GPU-drawn surface is the brand's signature.

No Forge build yet

APP-06 Game-like

One small mechanic turns the message into something you do.

No Forge build yet

APP-07 3D + motion

One world, told through cinematic scroll and anchored by a real-time 3D centrepiece.

Build: AeroCraft

APP-08 Frame animation

A still image comes to life under the scroll.

No Forge build yet

Repair and memory

A mistake is fixed once, then remembered.

Four real commands, one tab each, with the output Forge printed for this website.

Every line in the terminal is output Forge printed for this website. Nothing is staged.

reports/qa-report.md holds what was tested, every defect with evidence and how to reproduce it, and anything that could not be checked.

Repair

Reviews the built site with every gate, hands the defects to the builder, re-tests what was fixed and runs one full regression review before it says passed.

forge qa <project> --repair

Memory

Shows the rules the agents learned from their past mistakes.

forge errors

Secrets

Agents never read .env. A pre-commit scan guards every project repository, and the secrets gate scans the built site.

forge design release <project>

Resume

Requeues the tasks an interruption left hanging and frees their locks. forge status shows the phase, approvals, open tasks and blockers.

forge status <project>

Before you decide

You ask. Forge answers, one question at a time.

The five questions operators ask first. Every other question has a page of its own.

Is Forge a one-click generator?

No. Nothing important happens until the operator approves it. Forge works phase after phase and stops where one of the seven approvals, B1 to B7, is due, and only you can record an approval.

What Forge is not

What if the AI invents a fact on my client's site?

The claims gate looks for specifics that have no source in content/claims.json, and one unsourced claim fails it by default. It cannot catch every invented sentence, so you read the copy at B3 and lock it word for word.

Control and safety

Can Forge deploy to production without my approval?

No. Forge deploys to a Vercel preview, and forge deploy <project> --production needs B7. Nobody but you can record an approval, and every one lands in an append-only ledger that decides whether it was given.

Control and safety

Can I try it without paying for AI?

Yes. forge demo replays a finished sample project to a local preview, with no model and no paid API. Real runs are different: they need a signed-in Claude Code.

Running it

What will it cost, and when does it launch?

Not decided yet. The client material has no price, launch date or waitlist benefit. Nothing here names one until it is decided, so that nothing is a guess.

Not decided yet

Join the waitlist

The last stamp

Get in line before launch.

One field: your email. What the list gives, and when, is not decided yet.

Details to come: the waitlist benefit, the launch date and the privacy notice.

What does the form ask for?

One thing: your email address. The primary call to action on every page is Join the waitlist, with an email-only field, and the form is sent through the form plugin.

Form

Can I see Forge work before it launches?

Yes. forge demo replays a finished sample project to a local preview, with no model and no paid API, so you can watch the flow from brief to gated site without spending on AI.

Before you join

What happens after I submit?

Not decided yet. When your email is received, this page says only that it was received. What the waitlist gives, and when, are still open, so nothing more is promised here.

Not decided yet

Is there a licence yet?

No. The licence has not been chosen, and it is still to come before a release. Forge is not released under one, so this page names none and makes no promise about it.

Not decided yet

Who holds my email?

Not decided yet. The privacy notice and the data controller for waitlist emails are still to come, and the form asks for nothing but an email. The notice will be linked here once it exists.

Not decided yet

Join the waitlist
