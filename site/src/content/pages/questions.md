---
title: "Questions"
description: "Every question an operator asks about Forge, answered from its README, its getting-started guide and its code. Join the waitlist."
order: 2
status: "locked"
cta:
  label: "Join the waitlist"
  href: "/features/#features-waitlist"
sections:
  - use: "APP-03/QuestionsHero"
    id: "questions-hero"
    eyebrow: "Questions"
    headline: "Ask what an operator would ask."
    subheadline: "Every answer comes from Forge's README, its getting-started guide or its code, and names which. Where nothing is decided, it says so."
  - use: "APP-03/QuestionsOpen"
    id: "questions-open"
    eyebrow: "Not decided yet"
    headline: "What nobody can answer yet."
    subheadline: "These have no answer in the material. They stay open here until they are decided, so nothing on this page is a guess."
    speakers:
      -  "You, the operator"
      -  "Forge"
    items:
      - title: "What will it cost, and when does it launch?"
        text: "Not decided yet. The client material has no price, launch date or waitlist benefit. Nothing here names one until it is decided, so that nothing is a guess."
        meta: "Not decided yet"
        source: "Project brief"
      - title: "Which licence applies?"
        text: "Not decided yet. The licence has not been chosen, and it is still to come before a release. Until then none is named, and Forge is not released under one."
        meta: "Not decided yet"
        source: "README"
  - use: "APP-03/QuestionsSources"
    id: "questions-sources"
    eyebrow: "Where the answers come from"
    headline: "Every answer names its source."
    subheadline: "Four sources, and nothing else. Where none of them answers a question, the answer says it is not decided."
    items:
      - title: "README"
        text: "The commands, what each one needs, the approaches and the plugins."
        meta: "8 answers"
      - title: "Getting started"
        text: "The operator journey: approvals B1 to B7, the claims gate, the repair loop and the ledger."
        meta: "9 answers"
      - title: "Forge code"
        text: "What the README does not spell out, read from the code: the repair cap and the sample builds by approach."
        meta: "2 answers"
      - title: "Project brief"
        text: "What the client material says and does not say, including what is still undecided."
        meta: "1 answer"
  - use: "APP-03/QuestionsDesk"
    id: "questions-desk"
    speakers:
      -  "You, the operator"
      -  "Forge"
    searchLabel: "Find a question"
    empty: "No question matches that word."
    sourceLabel: "Source"
    items:
      - title: "Is Forge a one-click generator?"
        text: "No. Nothing important happens until the operator approves it. Forge works phase after phase and stops where one of the seven approvals, B1 to B7, is due, and only you can record an approval."
        meta: "What Forge is not"
        source: "Getting started"
      - title: "Is Forge a visual editor?"
        text: "No. Forge is a command-line tool that produces a static Astro site in a project folder. It is not a hosted visual editor or a drag-and-drop builder, and you run it with Claude Code or from Cursor in step mode."
        meta: "What Forge is not"
        source: "README"
      - title: "Is Forge free of model costs?"
        text: "No. Real runs need a signed-in Claude Code, and B4 does not cover model calls, so the price of model usage sits outside Forge. No typical figure is given, because none has been measured and published."
        meta: "What Forge is not"
        source: "README"
      - title: "What do I need installed?"
        text: "Node.js 22 or later, npm 10 or later and Git 2.40 or later. For real-model runs you also need Claude Code, signed in. forge doctor checks Node, npm, Git, Claude Code, the config, .env and the workspace."
        meta: "Running it"
        source: "README"
      - title: "Do I need Claude Code, or does Cursor work?"
        text: "Cursor works on its own in step mode, through forge task: next, check, submit and abandon. Claude Code, signed in, is what runs real-model sessions, one headless session per task, with a guard hook checking every write."
        meta: "Running it"
        source: "README"
      - title: "Can I try it without paying for AI?"
        text: "Yes. forge demo replays a finished sample project to a local preview, with no model and no paid API. Real runs are different: they need a signed-in Claude Code."
        meta: "Running it"
        source: "README"
      - title: "What does a run look like?"
        text: "You start it with forge run <project> --advance. Agents research, design, write and build the site phase after phase, and the run stops wherever one of your approvals is due."
        meta: "Running it"
        source: "Getting started"
      - title: "Which approaches can I choose?"
        text: "Eight, APP-01 to APP-08, from the starter website to frame animation. Each one decides what the site may use, such as pinned scroll or WebGL. Forge has sample builds for five of them."
        meta: "Running it"
        source: "README and Forge code"
      - title: "What do I get at the end?"
        text: "A static Astro site in the project folder, deployed to a Vercel preview, and reports/qa-report.md: what was tested, every defect with its evidence and how to reproduce it, and anything that could not be checked."
        meta: "Running it"
        source: "Getting started"
      - title: "What if the AI invents a fact on my client's site?"
        text: "The claims gate looks for specifics that have no source in content/claims.json, and one unsourced claim fails it by default. It cannot catch every invented sentence, so you read the copy at B3 and lock it word for word."
        meta: "Control and safety"
        source: "Getting started"
      - title: "What if the builder says a defect is fixed but it is not?"
        text: "A builder saying 'fixed' closes nothing. Only the QA Verifier's next review, with fresh evidence, does. forge qa --repair re-tests each fix and runs one full regression review before it says 'passed'."
        meta: "Control and safety"
        source: "Getting started"
      - title: "How many times does Forge try to repair a site?"
        text: "At most 3 repair loops in a run. Each loop hands the defects to the builder and re-tests the fixes; after the last one, Forge stops and writes reports/escalation.md for you. You can raise the cap for one run with forge qa --repair --max-loops N."
        meta: "Control and safety"
        source: "Forge code"
      - title: "Who can record an approval?"
        text: "Only you, the operator. No agent can record one. Every approval lands in an append-only ledger of everything that happened, and the ledger decides whether an approval was given."
        meta: "Control and safety"
        source: "Getting started"
      - title: "Could my API keys or secrets leak?"
        text: "Agents never read .env. A pre-commit scan guards every project repository, and the secrets gate scans the built site. forge scan also reports any file that looks like it holds a credential, and any .env file."
        meta: "Control and safety"
        source: "Getting started"
      - title: "What happens if a run is interrupted halfway?"
        text: "Run forge resume <project>. It requeues the tasks left hanging by the interruption and frees their locks. forge status <project> then shows the phase, the approvals, the open tasks and the blockers."
        meta: "Control and safety"
        source: "Getting started"
      - title: "Can Forge deploy to production without my approval?"
        text: "No. Forge deploys to a Vercel preview, and forge deploy <project> --production needs B7. Nobody but you can record an approval, and every one lands in an append-only ledger that decides whether it was given."
        meta: "Control and safety"
        source: "README"
      - title: "Can I cap what a run spends?"
        text: "Partly. forge design run --max-usd is checked only between tasks, so a run can go over it, and forge design qa and forge qa --repair take no limit. scripts/design-e2e.mjs enforces a hard limit, kept in a file."
        meta: "Costs"
        source: "Getting started"
    headline: "Every question, by topic."
    cta:
      label: "Join the waitlist"
      href: "/features/#features-waitlist"
---
Questions

Ask what an operator would ask.

Every answer comes from Forge's README, its getting-started guide or its code, and names which. Where nothing is decided, it says so.

Not decided yet

What nobody can answer yet.

These have no answer in the material. They stay open here until they are decided, so nothing on this page is a guess.

What will it cost, and when does it launch?

Not decided yet. The client material has no price, launch date or waitlist benefit. Nothing here names one until it is decided, so that nothing is a guess.

Not decided yet

Which licence applies?

Not decided yet. The licence has not been chosen, and it is still to come before a release. Until then none is named, and Forge is not released under one.

Not decided yet

Where the answers come from

Every answer names its source.

Four sources, and nothing else. Where none of them answers a question, the answer says it is not decided.

README

The commands, what each one needs, the approaches and the plugins.

8 answers

Getting started

The operator journey: approvals B1 to B7, the claims gate, the repair loop and the ledger.

9 answers

Forge code

What the README does not spell out, read from the code: the repair cap and the sample builds by approach.

2 answers

Project brief

What the client material says and does not say, including what is still undecided.

1 answer

Every question, by topic.

Is Forge a one-click generator?

No. Nothing important happens until the operator approves it. Forge works phase after phase and stops where one of the seven approvals, B1 to B7, is due, and only you can record an approval.

What Forge is not

Is Forge a visual editor?

No. Forge is a command-line tool that produces a static Astro site in a project folder. It is not a hosted visual editor or a drag-and-drop builder, and you run it with Claude Code or from Cursor in step mode.

What Forge is not

Is Forge free of model costs?

No. Real runs need a signed-in Claude Code, and B4 does not cover model calls, so the price of model usage sits outside Forge. No typical figure is given, because none has been measured and published.

What Forge is not

What do I need installed?

Node.js 22 or later, npm 10 or later and Git 2.40 or later. For real-model runs you also need Claude Code, signed in. forge doctor checks Node, npm, Git, Claude Code, the config, .env and the workspace.

Running it

Do I need Claude Code, or does Cursor work?

Cursor works on its own in step mode, through forge task: next, check, submit and abandon. Claude Code, signed in, is what runs real-model sessions, one headless session per task, with a guard hook checking every write.

Running it

Can I try it without paying for AI?

Yes. forge demo replays a finished sample project to a local preview, with no model and no paid API. Real runs are different: they need a signed-in Claude Code.

Running it

What does a run look like?

You start it with forge run <project> --advance. Agents research, design, write and build the site phase after phase, and the run stops wherever one of your approvals is due.

Running it

Which approaches can I choose?

Eight, APP-01 to APP-08, from the starter website to frame animation. Each one decides what the site may use, such as pinned scroll or WebGL. Forge has sample builds for five of them.

Running it

What do I get at the end?

A static Astro site in the project folder, deployed to a Vercel preview, and reports/qa-report.md: what was tested, every defect with its evidence and how to reproduce it, and anything that could not be checked.

Running it

What if the AI invents a fact on my client's site?

The claims gate looks for specifics that have no source in content/claims.json, and one unsourced claim fails it by default. It cannot catch every invented sentence, so you read the copy at B3 and lock it word for word.

Control and safety

What if the builder says a defect is fixed but it is not?

A builder saying 'fixed' closes nothing. Only the QA Verifier's next review, with fresh evidence, does. forge qa --repair re-tests each fix and runs one full regression review before it says 'passed'.

Control and safety

How many times does Forge try to repair a site?

At most 3 repair loops in a run. Each loop hands the defects to the builder and re-tests the fixes; after the last one, Forge stops and writes reports/escalation.md for you. You can raise the cap for one run with forge qa --repair --max-loops N.

Control and safety

Who can record an approval?

Only you, the operator. No agent can record one. Every approval lands in an append-only ledger of everything that happened, and the ledger decides whether an approval was given.

Control and safety

Could my API keys or secrets leak?

Agents never read .env. A pre-commit scan guards every project repository, and the secrets gate scans the built site. forge scan also reports any file that looks like it holds a credential, and any .env file.

Control and safety

What happens if a run is interrupted halfway?

Run forge resume <project>. It requeues the tasks left hanging by the interruption and frees their locks. forge status <project> then shows the phase, the approvals, the open tasks and the blockers.

Control and safety

Can Forge deploy to production without my approval?

No. Forge deploys to a Vercel preview, and forge deploy <project> --production needs B7. Nobody but you can record an approval, and every one lands in an append-only ledger that decides whether it was given.

Control and safety

Can I cap what a run spends?

Partly. forge design run --max-usd is checked only between tasks, so a run can go over it, and forge design qa and forge qa --repair take no limit. scripts/design-e2e.mjs enforces a hard limit, kept in a file.

Costs

Join the waitlist
