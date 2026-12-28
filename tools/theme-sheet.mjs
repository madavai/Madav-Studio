// The House theme for a page in a browser: its values, as a style sheet of names, and its fonts.
// Nothing here is a value: every one is read from the project's copy of the theme, design/house-theme/.
import fs from 'node:fs';
import path from 'node:path';
import { PLACE } from './theme.mjs';

// The sheet, from the theme's tokens.json. Dark is the theme's first face; light is data-theme="light" on the page's root.
// A value named "canvas" there is var(--canvas) here, a family "title" is --font-title, and "{line}" is the value of --line.
export function themeSheet(tokens) {
  const faces = { dark: ['color-scheme: dark'], light: ['color-scheme: light'] };
  const names = new Set();
  const named = [];
  const put = (name, value) => {
    if (names.has(name)) throw new Error(`The House theme names "${name}" twice.`);
    names.add(name);
    const line = (v) => `--${name}: ${String(v).replace(/\{([^}]+)\}/g, (_, other) => { named.push([name, other]); return `var(--${other})`; })}`;
    if (value === null || typeof value !== 'object') { faces.dark.push(line(value)); return; }
    for (const face of ['dark', 'light']) {
      if (value[face] === undefined) throw new Error(`The House theme gives "${name}" no value for the ${face} face.`);
      faces[face].push(line(value[face]));
    }
  };

  for (const group of Object.values(tokens)) for (const t of group?.tokens ?? []) put(t.name, t.value);
  for (const [name, family] of Object.entries(tokens.type.families)) put(`font-${name}`, family);
  // The four text sizes and the phone's title stand with the fonts. The other styles there only show them in use.
  for (const s of tokens.type.groups.flatMap((g) => g.styles)) if (s.name.startsWith('size-')) put(s.name, s.fontSize);
  for (const [name, other] of named) if (!names.has(other)) throw new Error(`The House theme's "${name}" names "${other}", which it does not hold.`);

  const fonts = tokens.type.fonts.map((f) => `@font-face { font-family: "${f.family}"; src: url("${f.file}") format("woff2"); font-weight: ${f.weight}; font-style: ${f.style}; font-display: swap; }`);
  const face = (where, values) => `${where} {\n${values.map((v) => `  ${v};\n`).join('')}}`;
  return `${[...fonts, face(':root', faces.dark), face(':root[data-theme="light"]', faces.light)].join('\n')}\n`;
}

// What a page that loads "theme.css" gets beside it: the sheet, and the fonts with their licences. Name → bytes.
export function themeFiles(root) {
  const place = path.join(root, PLACE);
  const files = new Map([['theme.css', Buffer.from(themeSheet(JSON.parse(fs.readFileSync(path.join(place, 'tokens.json'), 'utf8'))))]]);
  for (const name of fs.readdirSync(path.join(place, 'fonts')).sort()) files.set(`fonts/${name}`, fs.readFileSync(path.join(place, 'fonts', name)));
  return files;
}
