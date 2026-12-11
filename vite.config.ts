import react from '@vitejs/plugin-react';
import { execSync } from 'node:child_process';
import { marked } from 'marked';
import markedKatex from 'marked-katex-extension';
import { defineConfig, type Plugin } from 'vite';
import { frontmatter } from './scripts/md';

// Math is rendered to MathML at build time, so the browser needs no KaTeX script, CSS or fonts.
// ponytail: MathML only. Switch `output` to 'html' and ship katex.css if the math ever needs finer typesetting.
marked.use(markedKatex({ output: 'mathml', throwOnError: false }));

// content/writing/x.md       -> the post body as an HTML string (fetched only on that post's page)
// content/writing/x.md?meta  -> its frontmatter, for the index
const markdown = (): Plugin => ({
  name: 'markdown',
  transform(src, id) {
    const [file, query] = id.split('?');
    if (!file.endsWith('.md')) return;
    const { meta, body } = frontmatter(src);
    return { code: `export default ${JSON.stringify(query === 'meta' ? meta : marked.parse(body))}`, map: null };
  },
});

const git = (args: string) => {
  try {
    return execSync(`git ${args}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return 'dev';
  }
};

export default defineConfig({
  plugins: [react(), markdown()],
  define: {
    __BUILD__: JSON.stringify({ hash: git('rev-parse --short HEAD'), date: new Date().toISOString().slice(0, 10) }),
  },
});
