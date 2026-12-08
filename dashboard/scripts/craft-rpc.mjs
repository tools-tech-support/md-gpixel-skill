// Minimal stdio client for `craft-anything-cli mcp`.
import { spawn } from 'node:child_process'; import fs from 'node:fs';
// CRAFT_ANYTHING_CLI wins; on Windows the default install path is used when it exists; otherwise PATH.
const winDefault = `${process.env.LOCALAPPDATA || ''}/Programs/craft-anything/craft-anything-cli.exe`;
export const CLI = process.env.CRAFT_ANYTHING_CLI || (process.platform === 'win32' && fs.existsSync(winDefault) ? winDefault : 'craft-anything-cli');
export async function connect(project, extra = []) {
  const p = spawn(CLI, ['--project', project, '--allow-run', ...extra, 'mcp'], { stdio: ['pipe', 'pipe', 'ignore'] });
  let buf = '', id = 0, dead = null; const waiting = new Map();
  // If the CLI is missing or exits, answer every pending call at once instead of waiting for a timeout.
  const fail = (message) => { dead = dead || message; for (const done of waiting.values()) done({ error: { message: dead } }); waiting.clear(); };
  p.on('error', e => fail(`cannot start ${CLI}: ${e.message}`));
  p.on('exit', code => fail(`craft-anything-cli exited (code ${code})`));
  p.stdin.on('error', e => fail(`craft-anything-cli stdin: ${e.message}`));
  p.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const line = buf.slice(0, i); buf = buf.slice(i + 1); if (!line.trim()) continue; let m; try { m = JSON.parse(line); } catch { continue; } if (m.id && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); } } });
  const rpc = (method, params, ms = 180000) => new Promise((res) => {
    if (dead) return res({ error: { message: dead } });
    const n = ++id; const t = setTimeout(() => { waiting.delete(n); res({ error: { message: 'timeout ' + method } }); }, ms);
    waiting.set(n, m => { clearTimeout(t); res(m); });
    p.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: n, method, params }) + '\n');
  });
  const init = await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'design-study', version: '1' } }, 30000);
  if (init.error) { try { p.kill(); } catch {} throw new Error(`Craft Anything did not start: ${init.error.message || JSON.stringify(init.error)}. Install it or set CRAFT_ANYTHING_CLI to the CLI's path.`); }
  p.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');
  const call = async (name, args = {}, ms) => {
    const m = await rpc('tools/call', { name, arguments: args }, ms);
    if (m.error) return { ok: false, error: m.error.message || JSON.stringify(m.error) };
    const text = (m.result?.content || []).map(c => c.text || '').join('\n');
    let json = null; try { json = JSON.parse(text); } catch {}
    if (m.result?.isError || json?.error) return { ok: false, error: (json?.error?.message || text).slice(0, 400), json };
    return { ok: true, text, json };
  };
  return { rpc, call, close: () => { if (dead) return; p.stdin.end(); setTimeout(() => p.kill(), 800).unref(); } };
}
