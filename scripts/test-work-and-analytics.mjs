import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';

const files = new Map([['src/utils/workList.ts', '.work-check-list.mjs'], ['src/analytics.ts', '.work-check-analytics.mjs']]);
try {
  for (const [source, output] of files) {
    const code = ts.transpileModule(fs.readFileSync(source, 'utf8'), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2023 } }).outputText;
    fs.writeFileSync(output, code.replaceAll('import.meta.env.VITE_AMPLITUDE_API_KEY', 'undefined'));
  }
  const { listProjects, parseWorkType, parseWorkSort } = await import('../.work-check-list.mjs');
  const items = [
    { id: 'a', kind: 'app', year: '2026', displayOrder: 1, detail: { endDate: '2026-03' } },
    { id: 'b', kind: 'web', year: '2025', displayOrder: 2, detail: {} },
    { id: 'c', kind: 'app', year: '2026', displayOrder: 3, detail: { endDate: '2026-04' } },
  ];
  const ids = (type, sort) => listProjects(items, type, sort).map(item => item.id).join('');
  assert.equal(ids('all', 'newest'), 'cab');
  assert.equal(ids('all', 'oldest'), 'bac');
  assert.equal(ids('app', 'newest'), 'ca');
  assert.equal(ids('web', 'newest'), 'b');
  const undated = [{ id: 'n', kind: 'web', displayOrder: 0, detail: {} }, ...items];
  for (const sort of ['newest', 'oldest']) assert.equal(listProjects(undated, 'all', sort).at(-1).id, 'n');
  const sameMonth = ['detail', 'web', 'app'].map((kind, index) => ({ id: kind[0], kind, displayOrder: index, detail: { endDate: '2026-11' } }));
  for (const sort of ['newest', 'oldest']) assert.equal(listProjects(sameMonth, 'all', sort).map(item => item.id).join(''), 'awd');
  assert.equal(parseWorkType('bad'), 'all');
  assert.equal(parseWorkType(null), 'all');
  assert.equal(parseWorkSort('bad'), 'newest');
  assert.equal(parseWorkSort('recommended'), 'newest');
  assert.equal(items.map(item => item.id).join(''), 'abc');

  const { createAnalytics } = await import('../.work-check-analytics.mjs');
  const calls = [];
  const sdk = { init: (key, options) => calls.push(['init', key, options]), track: (name, properties) => calls.push(['track', name, properties]) };
  const load = async () => sdk;
  await createAnalytics({ key: undefined, hostname: 'example.github.io', load }).track('x', {});
  await createAnalytics({ key: 'test-key', hostname: 'localhost', load }).track('x', {});
  assert.equal(calls.length, 0);
  const live = createAnalytics({ key: 'test-key', hostname: 'example.github.io', load });
  await live.track('first', { language: 'ko' });
  await live.track('second', { language: 'en' });
  assert.deepEqual(calls.map(call => call[0]), ['init', 'track', 'track']);
  assert.equal(calls[0][2].autocapture.elementInteractions, false);
  assert.equal(calls[0][2].trackingOptions.ipAddress, false);
  await createAnalytics({ key: 'test-key', hostname: 'example.github.io', load: async () => { throw new Error('blocked'); } }).track('x', {});
  console.log('Work filter/sort and analytics guards passed.');
} finally {
  for (const output of files.values()) if (fs.existsSync(output)) fs.unlinkSync(output);
}
