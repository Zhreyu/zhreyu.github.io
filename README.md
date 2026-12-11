# zhreyu.github.io

Personal site. Vite + React, plain CSS, Markdown posts.

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # dist/, plus one index.html per route (scripts/shells.ts)
npm run stats    # refresh src/data/github-stats.json (needs the gh CLI)
```

- Work and case studies: `src/data/work.ts`
- Posts: `content/writing/*.md` (frontmatter: `title`, `date`, `description`)
- QUID microsite: `public/quid/`, copied to the build as is

GitHub Pages serves the `gh-pages` branch, which holds the contents of `dist/`.
