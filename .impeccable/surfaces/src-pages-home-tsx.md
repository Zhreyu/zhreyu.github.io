---
version: 1
slug: "src-pages-home-tsx"
primary_target: "src/pages/Home.tsx"
related_targets: ["src/pages/Company.tsx","src/pages/Task.tsx","src/pages/Post.tsx"]
---

# Surface brief: personal site (index, company, case study, post)

Scope: whole site except `/quid`. Mode: Experience on the index, Read on case studies and posts. Audience and constraints live in PRODUCT.md. Direction pinned by the owner on 2026-12-10 ("Paper light + mono", refine in place), so no roll was run. Build path this session: code-first, not stored.

## Direction contract

THESIS: A typeset paper, not a portfolio template. The site reads like a well set technical paper that someone has gone over with a highlighter. Refuses the card grid, the pill row, the glow and the hero-with-buttons.

OWN-WORLD: Warm paper ground, near-black ink, one accent: a green highlighter mark. One serif family, STIX Two Text, for every human sentence, the same lineage as the math in the posts. Monospace only for data: years, dates, email, hashes, code. Tables are ruled like a paper's: heavy rule above, hairlines between rows, no boxes.

STORY: In one screen the visitor learns the name, the voice, and where he works now. One scroll gives the full record and the writing. Each row opens a case study that reads as a short paper.

FIRST VIEWPORT: Name at display size, top left of a 42rem column. "S." in italic is the casual-mode switch. Intro paragraph under it, then four text links. There is no separate "now" line: PRODUCT.md limits Cambrian to one line, so the Cambrian row at the top of the work table is the "now" signal and carries the one highlighter mark that shows at rest. The work table starts above the fold on a laptop.

FORM: Scholarly paper apparatus (title block, ruled tables, colophon). Pinned by the owner, who chose "Paper light + mono (Recommended)" when asked which visual world the site should move to. No roll was run, so there is no seed.

Signature interaction: the highlighter. It swipes across "Shrey" when casual mode turns on and draws behind links on hover.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
