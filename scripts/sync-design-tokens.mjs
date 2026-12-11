import fs from 'node:fs';
const markdown = fs.readFileSync('design-system.md', 'utf8').replace(/\r\n/g, '\n');
const yaml = markdown.match(/```yaml\s*([\s\S]*?)```/)?.[1];
if (!yaml) throw new Error('Design token YAML is missing.');
function section(name) {
  const match = yaml.match(new RegExp(`^${name}:\\n([\\s\\S]*?)(?=^[a-z][\\w-]*:|$(?![\\s\\S]))`, 'm'));
  if (!match) throw new Error(`Missing section: ${name}`);
  return match[1];
}
function scalar(value) { return value.replace(/^"|"$/g, ''); }
function flat(name) {
  return [...section(name).matchAll(/^  ([\w-]+): (.+)$/gm)].map(([, key, value]) => `  --${name}-${key}: ${scalar(value)};`).join('\n');
}
let css = '/* Generated from design-system.md. Run node scripts/sync-design-tokens.mjs after token edits. */\n:root {\n';
for (const name of ['colors', 'rounded', 'spacing', 'layout']) css += flat(name) + '\n';
css += '  --focus-ring: 0 0 0 3px color-mix(in srgb, var(--colors-primary) 15%, transparent);\n}\n';
for (const [name, lang] of [['typography', 'en'], ['typography-kr', 'ko']]) {
  const roles = {};
  for (const [, role, block] of section(name).matchAll(/^  ([\w-]+):\n([\s\S]*?)(?=^  [\w-]+:|$(?![\s\S]))/gm)) {
    const values = {};
    for (const [, key, value] of block.matchAll(/^    ([\w-]+): (.+)$/gm)) values[key] = scalar(value);
    roles[role] = values;
  }
  css += `\n:root:lang(${lang}), [lang="${lang}"] {\n`;
  for (const [role, values] of Object.entries(roles)) {
    const parent = values.extends?.match(/\.([\w-]+)\}/)?.[1];
    const resolved = { ...(parent ? roles[parent] : {}), ...values };
    for (const [key, value] of Object.entries(resolved)) {
      if (key !== 'extends') css += `  --type-${role}-${key.replace(/[A-Z]/g, c => '-' + c.toLowerCase())}: ${value};\n`;
    }
  }
  css += '}\n';
}
fs.writeFileSync('src/design-tokens.css', css);
console.log('Design tokens synchronized.');
