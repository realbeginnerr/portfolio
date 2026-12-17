import fs from 'node:fs';
import ts from 'typescript';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
const files = new Map([
  ['src/utils/project.ts', '.project-check-utils.mjs'],
  ['src/data/projects.ts', '.project-check-data.mjs'],
  ['src/data/temporaryProjectBlocks.ts', '.project-check-temporary.mjs'],
  ['src/components/ProjectContent.tsx', '.project-check-content.mjs'],
  ['src/hooks/useProjectMetadata.ts', '.project-check-meta.mjs'],
  ['src/pages/ProjectDetail.tsx', '.project-check-page.mjs'],
  ['src/components/SiteLink.tsx', '.project-check-sitelink.mjs'],
  ['src/components/StatusIcon.tsx', '.project-check-statusicon.mjs'],
]);
try {
  fs.writeFileSync('.project-check-inquiry.mjs', 'export default () => null');
  fs.writeFileSync('.project-check-cta.mjs', 'export default () => null');
  fs.writeFileSync('.project-check-scrolltop.mjs', 'export default () => null');
  for (const [source, output] of files) {
    let code = ts.transpileModule(fs.readFileSync(source, 'utf8'), { compilerOptions: { module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2023 } }).outputText;
    for (const [original, replacement] of [['../utils/project', './.project-check-utils.mjs'], ['../data/projects', './.project-check-data.mjs'], ['../components/ProjectContent', './.project-check-content.mjs'], ['../hooks/useProjectMetadata', './.project-check-meta.mjs'], ['../components/InquiryLink', './.project-check-inquiry.mjs'], ['../components/CtaBand', './.project-check-cta.mjs'], ['../components/ScrollTopButton', './.project-check-scrolltop.mjs'],['../components/SiteLink', './.project-check-sitelink.mjs'], ['./StatusIcon', './.project-check-statusicon.mjs']]) code = code.replaceAll(original, replacement);
    code = code.replaceAll('./temporaryProjectBlocks', './.project-check-temporary.mjs');
    code = code.replace("'./portfolio.json'", "'./src/data/portfolio.json' with { type: 'json' }").replace("'../data/portfolio.json'", "'./src/data/portfolio.json' with { type: 'json' }").replaceAll('import.meta.env.BASE_URL', "'/portfolio/'");
    fs.writeFileSync(output, code);
  }
  const { durationMonths, assetUrl, safeHref } = await import('../.project-check-utils.mjs');
  assert.equal(durationMonths('2026-01', '2026-01'), 1);
  assert.equal(durationMonths('2026-01', '2026-03'), 3);
  assert.equal(durationMonths('2025-11', '2026-02'), 4);
  for (const [a,b] of [['2026-03','2026-01'],['2026-13','2026-03'],['2026-01-01','2026-02']]) assert.equal(durationMonths(a,b), null);
  assert.equal(assetUrl('/images/a.webp'), '/portfolio/images/a.webp');
  assert.equal(safeHref('javascript:alert(1)'), undefined);
  const { default: Content } = await import('../.project-check-content.mjs');
  const blocks = [
    { id: 'text', type: 'text', order: 2, body: { ko: [{ type: 'paragraph', parts: [{ type: 'strong', text: { ko: '설명' } }] }, { type: 'list', items: [{ ko: '목록' }] }] } },
    { id: 'image', type: 'image', order: 1, imageUrl: '/images/a.webp', altText: { ko: '세로 화면' }, originalWidth: 400, originalHeight: 1600 },
    { id: 'group', type: 'imageGroup', order: 3, columns: 3, images: [{ imageUrl: '/images/b.webp', altText: { ko: '가로 화면' }, originalWidth: 1200, originalHeight: 400 }] },
  ];
  const html = renderToStaticMarkup(React.createElement(Content, { blocks, language: 'ko' }));
  assert(html.indexOf('세로 화면') < html.indexOf('<strong>설명</strong>'));
  assert(html.includes('width="400" height="1600"'));
  assert(html.includes('<li>목록</li>'));
  assert(html.includes('/portfolio/images/b.webp'));
  const { default: Detail } = await import('../.project-check-page.mjs');
  const render = (slug, language = 'ko') => renderToStaticMarkup(React.createElement(MemoryRouter, { initialEntries: [`/work/${slug}`] }, React.createElement(Routes, null, React.createElement(Route, { path: '/work/:slug', element: React.createElement(Detail, { language }) }))));
  assert(!render('moisturizing-cream-detail-page').includes('이전 작업물:'));
  assert(!render('beauty-of-joseon-brand-analysis').includes('다음 작업물:'));
  assert(render('beauty-of-joseon-brand-analysis').includes('이전 작업물:'));
  assert(render('marketing-agency-website', 'en').includes('Previous Project:'));
  assert(render('missing').includes('404'));
  assert(render('recipe-website').includes('href="https://realbeginnerr.github.io/recipes/"'));
  assert(!render('airbnb-experience-conversion').includes('class="site-link"'));
  const { projects } = await import('../.project-check-data.mjs');
  projects[0].isPublished = false;
  assert(render('tower-heater-detail-page').includes('404'));
  console.log('Project dates, ordered content, bilingual navigation, unpublished access and base paths passed.');
} finally {
  for (const output of [...files.values(), '.project-check-inquiry.mjs', '.project-check-cta.mjs', '.project-check-scrolltop.mjs']) if (fs.existsSync(output)) fs.unlinkSync(output);
}
