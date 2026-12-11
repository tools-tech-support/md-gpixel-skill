// Films a player page frame by frame into an MP4 (used by morph_video.py).
//   node capture_frames.mjs player.html out.mp4 fps seconds width height
import { spawn } from 'node:child_process'
import { pathToFileURL } from 'node:url'
import { launch } from '../../scripts/browser.mjs'

const [html, out, fpsS, secS, wS, hS] = process.argv.slice(2)
const fps = Number(fpsS), total = Number(secS), w = Number(wS), h = Number(hS)
const browser = await launch()
const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })
await page.goto(pathToFileURL(html).href)
await page.evaluate(() => document.fonts.ready)
const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '20', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] })
const frames = Math.ceil(total * fps)
for (let f = 0; f < frames; f++) {
  await page.evaluate((t) => window.render(t), f / fps)
  const buf = await page.screenshot({ type: 'jpeg', quality: 92 })
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r))
  if (f % 300 === 0) process.stderr.write(`frame ${f}/${frames}\n`)
}
ff.stdin.end()
await new Promise((r, j) => ff.on('close', (c) => (c === 0 ? r() : j(new Error('ffmpeg ' + c)))))
await browser.close()
