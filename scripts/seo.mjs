// Emits JSON-LD for the projects and skills a crawler should be able to
// surface individually. Kept in the build (not the app) so the shape follows
// the content data without shipping schema logic to the client.
//
// Usage: node scripts/seo.mjs <outfile>

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const outFile = process.argv[2] || path.resolve('seo.generated.json');
const SITE = 'https://soledayo.vercel.app';

const toImport = (rel) => pathToFileURL(path.resolve(rel)).href;

const personalProjects = (await import(toImport('src/data/personalProjects.js'))).default;
const clientProjects = (await import(toImport('src/data/clientProjects.js'))).default;
const skills = (await import(toImport('src/data/skills.js'))).default;

const projectNode = (project, creator) => {
  const node = {
    '@type': 'SoftwareApplication',
    name: project.name,
    applicationCategory: project.id === 'coding-llm' ? 'DeveloperApplication' : 'BusinessApplication',
    description: project.tagline,
    operatingSystem: 'Web',
    author: { '@id': `${SITE}/#person` },
    creator: { '@id': `${SITE}/#${creator}` },
    keywords: project.stack.join(', '),
  };

  if (project.url) node.url = project.url;

  // Real, verifiable properties only. No invented ratings, review counts, or
  // licences, and no datePublished unless the source date is ISO 8601.
  const features = [];
  if (project.stack?.length) features.push(`Built with ${project.stack.join(', ')}`);
  if (project.hackathon) features.push('Colosseum Solana Hackathon 2026 entry');
  if (project.openSource) features.push('Open source');
  if (features.length) node.featureList = features;

  return node;
};

const graph = [
  ...personalProjects.map((p) => projectNode(p, 'person')),
  ...clientProjects.map((p) => projectNode(p, 'organization')),
  {
    '@type': 'ItemList',
    name: 'AI and backend engineering skills',
    itemListElement: skills.map((group, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: group.category,
      description: group.description,
      item: group.skills.map((s) => s.name),
    })),
  },
];

const payload = { '@context': 'https://schema.org', '@graph': graph };
fs.writeFileSync(outFile, JSON.stringify(payload));
console.log(
  `seo: ${personalProjects.length} personal + ${clientProjects.length} client projects, ${skills.length} skill groups`
);
