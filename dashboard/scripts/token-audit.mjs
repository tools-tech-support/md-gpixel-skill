// Read a Craft Anything capture.json and list what is off the scale.
// usage: node token-audit.mjs <capture-folder>
import fs from 'node:fs'; import path from 'node:path';
if (!process.argv[2]) { console.error('usage: node token-audit.mjs <capture-folder>'); process.exit(2); }
const j = JSON.parse(fs.readFileSync(path.join(process.argv[2], 'capture.json'), 'utf8')); const d = j.design || {};
const px = v => parseFloat(v), vals = k => (d[k] || []).map(x => ({ v: x.value, n: x.count }));
const SIZES = [12, 13, 14, 16, 20, 24, 32, 40];
const offGrid = vals('spacing').filter(x => /^-?\d+(\.\d+)?px$/.test(x.v) && Math.abs(px(x.v)) > 2 && px(x.v) % 4 !== 0);
const sizes = vals('font_sizes'), offSize = sizes.filter(x => !SIZES.includes(px(x.v)));
const heavy = vals('font_weights').filter(x => +x.v >= 700);
const radii = vals('radii').filter(x => /^\d+(\.\d+)?px$/.test(x.v) && px(x.v) > 2 && ![4, 6, 8, 10, 12, 14, 16, 20, 999, 9999].includes(px(x.v)));
const coloured = vals('shadows').filter(x => { return [...String(x.v).matchAll(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/g)].some(m => Math.max(+m[1], +m[2], +m[3]) - Math.min(+m[1], +m[2], +m[3]) > 40); });
const line = (t, a) => console.log(`${a.length ? 'FIX ' : 'ok  '} ${t}: ${a.length ? a.map(x => `${x.v} ×${x.n}`).join(', ') : 'none'}`);
console.log(`${j.url}\n`);
line('spacing off the 4px grid', offGrid);
line(`text sizes off the scale (${SIZES.join('/')})`, offSize);
console.log(`${sizes.length > 7 ? 'FIX ' : 'ok  '} distinct text sizes: ${sizes.length}`);
line('weights 700 and up', heavy);
line('radii off the scale', radii);
line('coloured shadows', coloured);
