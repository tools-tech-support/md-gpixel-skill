// Films the gallery into an MP4 preview (needs ffmpeg and a Chrome; CHROME_PATH as for scripts/browser.mjs).
//   node motion/micro/record.mjs out.mp4 [seconds=14]
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { launch } from '../../scripts/browser.mjs'

const [out, secS = '14'] = process.argv.slice(2)
const here = dirname(fileURLToPath(import.meta.url)), dir = mkdtempSync(join(tmpdir(), 'micro-'))
const browser = await launch()
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, recordVideo: { dir, size: { width: 1920, height: 1080 } } })
const page = await ctx.newPage()
await page.goto(pathToFileURL(join(here, 'index.html')).href)
await page.waitForTimeout(Number(secS) * 1000 + 800)
await ctx.close(); await browser.close()
const webm = join(dir, readdirSync(dir).find(f => f.endsWith('.webm')))
const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', '0.8', '-i', webm, '-t', secS, '-r', '30', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-movflags', '+faststart', out], { stdio: 'inherit' })
process.exit(r.status ?? 1)
