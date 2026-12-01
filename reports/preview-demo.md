# Team review: Forge Harness

Preview: https://forge-site-7ttixz23f-suhani-a982.vercel.app

Share this page and the link with the team. Walk through every page on a phone and on a laptop, then record the decision:

- Accept the preview: `forge approve forge-site B6 --note "<who reviewed it>"`
- Turn it down: `forge reject forge-site B6 --note "<what must change>"` (the reason becomes a rule for the agent whose work it was)

## Pages to walk through

| Page | Link | What it is for | Its call to action |
| --- | --- | --- | --- |
| Home | https://forge-site-7ttixz23f-suhani-a982.vercel.app/ | Tell the launch story | Join the waitlist |
| Features | https://forge-site-7ttixz23f-suhani-a982.vercel.app/features | Show what the product does | Join the waitlist |
| Questions | https://forge-site-7ttixz23f-suhani-a982.vercel.app/questions | Answer every question an operator asks, each answer with its source | Join the waitlist |

## Check under the five parameters

### Usability

Automated: routes pass, forms pass, interactions pass, performance pass.

- [ ] Every link, button and menu works, on a phone too
- [ ] Each form sends, and shows its error state when something is missing
- [ ] The pages open quickly on a phone connection

### Design

Automated: accessibility pass, design-fidelity pass.

- [ ] It looks like the direction chosen at B2: colours, type, the navigation bar and the buttons
- [ ] Text is easy to read, and keyboard focus is visible

### Creativity

Automated: visual-review fail.

- [ ] The first screen has a hook you would remember, not a template
- [ ] The signature move is there and nothing is decoration for its own sake

### Content

Automated: content-parity pass, claims pass, seo fail.

- [ ] Every word matches the copy approved at B3, with no placeholder text
- [ ] Every fact is true; anything unknown is left out, not guessed

### Responsiveness

Automated: responsive pass.

- [ ] On a phone, a tablet and a laptop nothing is cut off or overlapping
- [ ] Buttons and links are easy to tap

## Open defects

- D-016 (open, performance): / scores 80 (minimum 90)
- D-017 (open, performance): / Total Blocking Time is 942 ms (budget 200)
- D-018 (open, performance): /features scores 73 (minimum 90)
- D-019 (open, performance): /features Total Blocking Time is 609 ms (budget 200)
- D-029 (open, performance): / Largest Contentful Paint is 5346 ms (budget 2500)
- D-047 (open, seo): / has no canonical URL (set site.url in src/site.json)
- D-048 (open, seo): /features has no canonical URL (set site.url in src/site.json)
