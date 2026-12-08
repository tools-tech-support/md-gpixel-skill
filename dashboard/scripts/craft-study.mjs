// Study pages with Craft Anything in clean room: open -> capture (tokens, layout, noise pass) ->
// open menus, tabs and dialogs -> close. Use it when the craft-anything MCP tools are not loaded
// in the session; with the tools loaded, call them directly in the same order.
//
// usage: node craft-study.mjs <outRoot> <sites.json> [only-id]
// sites.json: [{ "id": "name", "pages": [{ "name": "dashboard", "url": "https://…", "states": 8, "settle": 3500 }] }]
//   states: most controls to open (0 skips the step, default 8). settle: ms to wait after load.
import fs from 'node:fs'; import path from 'node:path';
import { connect } from './craft-rpc.mjs';
const [outRoot, sitesFile, only] = process.argv.slice(2);
if (!outRoot || !sitesFile) { console.error('usage: node craft-study.mjs <outRoot> <sites.json> [only-id]'); process.exit(2); }
const sites = JSON.parse(fs.readFileSync(sitesFile, 'utf8')).filter(s => !only || s.id === only);
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
let blocked = 0;
for (const site of sites) {
  const dir = path.resolve(outRoot, site.id); fs.mkdirSync(dir, { recursive: true });
  const c = await connect(path.resolve(outRoot, '_evidence.cany'));
  await c.call('enable_toolset', { toolset: 'browser' });
  for (const pg of site.pages) {
    const cap = path.join(dir, pg.name + '-capture'), st = path.join(dir, pg.name + '-states');
    if (fs.existsSync(cap)) { log(site.id, pg.name, 'already captured'); continue; }
    const o = await c.call('web_site_open', { url: pg.url, width: 1440, height: 900, settle_ms: pg.settle || 3500 }, 120000);
    if (!o.ok) { log(site.id, pg.name, 'OPEN FAILED', o.error); continue; }
    const title = o.json?.result?.title || '';
    // A bot check is a stop sign, not something to get past: skip the page and report it.
    if (/just a moment|security verification|verify you are human|attention required|captcha/i.test(title)) {
      log(site.id, pg.name, `BOT CHECK ("${title}") - skipped. Study a local copy of the open-source repo, or ask the user.`);
      blocked++; await c.call('web_site_close', {}, 30000); continue;
    }
    log(site.id, pg.name, 'opened', JSON.stringify(o.json?.result?.facts || {}).slice(0, 160));
    const r = await c.call('web_site_capture', { output_directory: cap, widths: [1440, 390], noise_pass: true, max_height: 12000 }, 240000);
    log(site.id, pg.name, 'capture', r.ok ? 'ok' : 'FAILED ' + r.error);
    if (pg.states !== 0) {
      const s = await c.call('web_page_states_capture', { output_directory: st, max_states: pg.states || 8, width: 1440 }, 240000);
      log(site.id, pg.name, 'states', s.ok ? String(s.json?.summary || 'ok').slice(0, 160) : 'FAILED ' + s.error);
    }
    await c.call('web_site_close', {}, 30000);
  }
  c.close(); await new Promise(r => setTimeout(r, 1500));
}
log('done' + (blocked ? ` - ${blocked} page(s) skipped at a bot check` : '')); process.exit(0);
