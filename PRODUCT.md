# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Engineers, founders and hiring managers sizing up Shreyas's work. (Inferred from this repo's earlier planning notes, which name hiring managers. Not re-confirmed by the owner.)
- AI assistants and crawlers, served by `llms.txt`.

## Product Purpose

Personal site for Shreyas S. It says who he is, where he has worked, shows case studies of that work, and hosts his writing.

Success, in the owner's words (2026-12-10): tasteful minimalism, a designer's site with a strong systems software engineer presence. On 2026-12-11, after trying louder directions, the owner asked to go back to this first version: "simple and clean".

## Positioning

One person who works from CUDA kernels to frontends and ships. The site should prove that with specifics (numbers, case studies, writing) rather than claim it.

## Operating Context

Static site on GitHub Pages at zhreyu.github.io. No backend. Visitors arrive from a resume, LinkedIn or a shared link, mostly on a laptop, sometimes on a phone.

## Capabilities and Constraints

- Routes: index, company pages, case study pages, writing posts, plus the QUID capstone microsite under `/quid` (separate design, left as is).
- Cambrian (current employer) appears as one line only: "Writing agents that do the work. AI-native services (AINs) for the US market." No role, dates beyond the year, or detail.
- Anything written about Cambrian or AI-native services stays generic: no customer names, nothing from internal documents.
- No em dashes in site copy. (Inferred from the owner removing them from the QUID microsite.)

Open decisions:

- Whether "Open to opportunities" should come back. Removed in the Dec 2026 refresh because the owner now works at Cambrian.
- Whether "STUDENT" and "21" in casual mode are still true.
- Cambrian start date and role, if the owner wants them shown.

## Brand Commitments

- The name is set as "Shreyas S." and the "S." is a control that switches to casual mode.
- Casual mode highlights "Shrey" (the short name) and swaps the intro for fun facts.
- Voice: first person, blunt, short sentences.
- `Cmd/Ctrl + .` opens the `llms.txt` viewer.

## Evidence on Hand

- `src/data/work.ts`: 7 employers, 23 case studies, with the owner's own metrics.
- `content/writing/`: 4 earlier posts plus one on AI-native services.
- `src/data/github-stats.json`: language line counts, refreshed by `scripts/fetch-github-stats.sh`.
- `public/apex-stats.webp`: screenshot behind one fun fact.

Not on hand, do not fabricate: testimonials, Cambrian specifics, any metric not already in the data.

## Product Principles

1. Everything on the page is true and current. Stale or decorative facts go.
2. Fast is part of the design: little JavaScript, content visible at once, motion only where it explains something.
3. Depth over breadth: a few real case studies beat many thin ones.
4. One quiet surprise (casual mode), not many effects.
