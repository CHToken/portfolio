import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve('dist');
const indexPath = path.join(distDir, 'index.html');
const serverDir = path.resolve('dist-server');

// Find whatever Vite emitted for the SSR bundle.
const findEntry = (dir) => {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const found = findEntry(full);
      if (found) return found;
    } else if (entry.name.endsWith('.js')) {
      return full;
    }
  }
  return null;
};

const entryPath = findEntry(serverDir);
if (!entryPath) throw new Error('SSR bundle not found in dist-server');

const { render } = await import(pathToFileURL(entryPath).href);
// Vite writes the client bundle to dist/assets; resolve whatever it emitted.
const assets = fs.readdirSync(path.join(distDir, 'assets'));
const jsFile = assets.find((f) => f.endsWith('.js') && f.startsWith('index'));

const html = render();

// Icon markup (lucide / react-icons) is decorative and dominates the byte
// count. Crawlers need the text, not 130KB of path data, so drop empty-content
// SVGs from the prerendered shell; React re-renders them on hydration.
const slimmed = html.replace(/<svg\b[\s\S]*?<\/svg>/g, '');

let template = fs.readFileSync(indexPath, 'utf8');
template = template.replace(
  '<div id="root"></div>',
  `<div id="root">${slimmed}</div>`
);

// Inject the project/skill graph built by scripts/seo.mjs. It is generated
// from the content data, so it cannot drift from what the page shows.
const generatedSchemaPath = path.resolve('seo.generated.json');
if (fs.existsSync(generatedSchemaPath)) {
  const generated = fs.readFileSync(generatedSchemaPath, 'utf8');
  JSON.parse(generated); // fail the build rather than ship invalid JSON-LD
  template = template.replace(
    '</head>',
    `  <script type="application/ld+json">${generated}</script>\n</head>`
  );
}

fs.writeFileSync(indexPath, template);

const bytes = Buffer.byteLength(template);
console.log(
  `prerendered ${html.length.toLocaleString()} chars of markup into dist/index.html (${(bytes / 1024).toFixed(1)}KB)`
);
if (jsFile) console.log(`client bundle: assets/${jsFile}`);
