# Research summary: Forge Harness launch site

Read on 2026-11-12. Source ids in square brackets refer to `research/sources.json`.

## The business

Forge Harness is an AI website production harness that turns client briefs into verified Astro websites, with human approval gates, anti-AI slop checks, TAYA growth content and error memory [brief] [prompt]. It is run from the command line as `forge`, with Claude Code doing the work through headless workers limited to their task contract, or from Cursor in step mode [readme]. Agents write the plan, the copy, the design and the code; automated gates verify the claims; and nothing important happens without the operator, the person running the commands for the client, approving it [getting-started].

The client named four things only Forge can claim [brief]: a 16-phase pipeline (P0 to P15) with 7 human approval gates (B1 to B7); 14 automated quality gates checking accessibility, SEO, speed, CSS states and content parity; an Astro static starter capped at 150 KB of JavaScript with 8 selectable approaches (APP-01 to APP-08); and built-in Anti-AI Slop checks, a 6-step page hierarchy and Remember My Error agent memory. The site should rest on the first one, the approval gates, because it is the clearest difference from every competitor we looked at, and use the others as proof (assumption). Supporting facts from the client material: every factual claim needs a source, a builder saying "fixed" closes nothing until QA re-tests it with fresh evidence, every approval lands in an append-only ledger, and production deploys only after B7 [getting-started]. A finished sample project can be replayed with `forge demo` with no model or paid API [readme].

There are honest limits the site must not hide. Real runs need a signed-in Claude Code, and B4 does not cover model calls [readme] [getting-started]. The claims gate cannot catch every invented sentence, so the operator still reads the copy at B3 [getting-started]. The spending limit on `forge design run` is only checked between tasks [getting-started]. The licence has not been chosen yet [readme].

## The audience

The brief's single audience is early adopters who need to understand the product quickly and sign up [brief]. That segment, the goal and the page list were accepted as recommendations and are recorded as assumptions [facts]. Because Forge needs Node.js 22, Git and Claude Code or Cursor [readme], early adopters are in practice people comfortable at a terminal: developers, studios and agencies who build client sites (assumption). The intake also recorded Google search and Instagram as visitor sources and "phone-mostly" devices, but the stated reason was "a local business", which does not fit a developer tool [facts]; these should be confirmed with the client before design leans on them (assumption).

## The market

Two real competitors were studied. Relume sells itself as the "Fastest AI website builder for simple marketing sites", moving from a prompt to a sitemap to wireframes, exported to Figma, Webflow or React, with large social-proof numbers and an FAQ [relume] [relume-docs]. Durable calls itself "The complete AI business builder" and promises to get a small business online in 30 seconds, with a price comparison and volume claims, some of them inconsistent on its own page [durable]. Both lead on speed and scale. Neither leads on human sign-off or verified claims, which is where Forge's truths sit [brief] (assumption that this gap holds across the wider market; only two competitors were checked).

Three well-designed references were studied for craft, through search results and third-party analyses because their sites could not be fetched from this machine: Linear, for a calm, near-achromatic page with bold, tightly tracked type and product UI as the proof [linear-analysis]; Astro, for a one-line category statement followed by a performance proof [astro]; and Stripe, for one specific, live proof element instead of a wall of vague claims [stripe-analysis].

## Goals, and what the site must do

The goal is to build a waitlist before launch day, through a single email field sent via the form plugin [brief]. The site has two pages, Home ("tell the launch story") and Features ("show what the product does"), each ending in "Join the waitlist" [brief]. The tone is clear and trustworthy, the target is WCAG 2.2 AA, on a mid-range device floor with subtle motion [brief], all recorded as assumptions [facts].

To do that, the site must explain Forge in one line, then show the B1 to B7 approval path as the hero proof, the way Linear shows its product (assumption). It must put the sourced counts (16 phases, 7 approvals, 14 quality gates, 150 KB JavaScript) where competitors put user numbers, since Forge has no users, logos or testimonials in its material [brief] [relume]. It must answer the buyer's questions openly, including the ones whose answers are not known yet: price, model costs, licence and launch date are all gaps for the client (see `research/crux.json`). And it must practise what Forge preaches: no claim on the page that is not in the brief or client material, because a launch site for a claims-checking tool that invents a number would undercut its own promise (assumption).

## Open questions for the client

- Pricing, licence, launch date and what a waitlist sign-up receives.
- The 14 quality gates by name (the getting-started guide names 13 checks in its QA step) [brief] [getting-started].
- Who is behind Forge, and any real users, sites or results that may be shown.
- Whether to name competitors on the site, and the real visitor sources for a developer audience.
