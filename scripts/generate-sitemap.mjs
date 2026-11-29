import fs from 'node:fs';
// HashRouter routes are fragments of one document; search-engine sitemaps do not index fragments.
const url = 'https://realbeginnerr.github.io/portfolio/';
fs.writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}</loc></url></urlset>\n`);
