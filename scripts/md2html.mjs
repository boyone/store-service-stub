// Converts every *.md in <srcDir> to HTML in <outDir> (README.md -> index.html).
// Usage (from scripts/): npm install && npm run docs
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { join, basename } from 'node:path';
import { Marked } from 'marked';
import GithubSlugger from 'github-slugger';

const [src, out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const css = `
:root{--bg:#fff;--fg:#1f2328;--muted:#59636e;--border:#d1d9e0;--code-bg:#f6f8fa;--link:#0969da}
@media (prefers-color-scheme:dark){:root{--bg:#0d1117;--fg:#e6edf3;--muted:#9198a1;--border:#3d444d;--code-bg:#151b23;--link:#4493f8}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans Thai","Noto Sans",Helvetica,Arial,sans-serif}
main{max-width:900px;margin:0 auto;padding:24px 16px 64px}
a{color:var(--link)}
h1,h2{border-bottom:1px solid var(--border);padding-bottom:.3em}
code{background:var(--code-bg);padding:.2em .4em;border-radius:6px;font:85% ui-monospace,SFMono-Regular,Menlo,monospace}
pre{background:var(--code-bg);padding:16px;border-radius:6px;overflow:auto}
pre code{padding:0;background:none}
table{border-collapse:collapse;display:block;overflow:auto}
th,td{border:1px solid var(--border);padding:6px 13px}
hr{border:0;border-top:1px solid var(--border)}
nav{font-size:14px;margin-bottom:16px}`;

const page = (title, body, nav = true) => `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>${css}</style>
</head>
<body>
<main>
${nav ? '<nav><a href="./">← Docs</a></nav>\n' : ''}${body}
</main>
</body>
</html>
`;

const files = readdirSync(src).filter((f) => f.endsWith('.md')).sort();

for (const f of files) {
  const md = readFileSync(join(src, f), 'utf8');
  const slugger = new GithubSlugger(); // GitHub-style ids so existing #anchors keep working
  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth, text }) {
        return `<h${depth} id="${slugger.slug(text)}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
      },
    },
  });
  const html = marked.parse(md.replace(/\]\((?!https?:)([^)#]+)\.md(#[^)]*)?\)/g, ']($1.html$2)'));
  const title = (md.match(/^#\s+(.+)$/m) || [, basename(f, '.md')])[1].trim();
  const isIndex = f === 'README.md';
  const name = isIndex ? 'index.html' : basename(f, '.md') + '.html';
  writeFileSync(join(out, name), page(title, html, !isIndex));
  console.log(`${f} -> ${join(out, name)}`);
}

