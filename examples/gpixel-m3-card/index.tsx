import { Avatar, Bar, Check, Phone, Stage } from '../../kit'
import '../gpixel-m3-demo/m3-look.css'
import '../gpixel-m3-demo/demo.css'
import './card.css'

// MD-GPixel combined mode, still: a 400 x 300 feature card for the same
// Material 3 Expressive task app. The Pixel is drawn at text size and hung
// a gutter from the top, running off the right and bottom; a streak card, the
// satellite, straddles the phone's left edge from the wider left column.
//
// The expressive lever is the streak badge: Material's scalloped "cookie"
// shape, used once, for the one thing to celebrate. Everything else stays in
// quiet surface containers.
//
// Real strings: Today, 4 of 5 done, two task names, 12-day streak.

const ROWS = [
  { name: 'Water the plants', on: true },
  { name: 'Call the studio', on: true },
  { bar: 118 },
]

// A 9-lobed scallop, Material 3 Expressive's "cookie" shape
const COOKIE = (() => {
  const n = 9
  const pts: string[] = []
  for (let i = 0; i <= 360; i += 4) {
    const t = (i * Math.PI) / 180
    const r = 20 + 2.6 * Math.cos(n * t)
    pts.push(`${(24 + r * Math.cos(t)).toFixed(2)},${(24 + r * Math.sin(t)).toFixed(2)}`)
  }
  return `M${pts.join('L')}Z`
})()

export default function GPixelM3Card() {
  return (
    <Stage width={400} height={300} compact={{ below: 400, width: 358, height: 300 }} className="gp gpc">
      {() => (
        <>
          <div className="gp-wash" />
          <Phone width={340} frame="android" className="gpc-phone">
            <div className="gp-screen">
              <header className="gp-top">
                <span className="gp-display">Today</span>
                <Avatar name="Rin" size={40} tone="accent" />
              </header>
              <section className="gp-hero">
                <span className="gp-hero__count">
                  4<span className="gp-hero__of">of 5 done</span>
                </span>
                <span className="gp-progress">
                  <span className="gp-progress__fill" style={{ width: '80%' }} />
                  <span className="gp-progress__stop" />
                </span>
              </section>
              <ul className="gp-list">
                {ROWS.map((row, i) => (
                  <li key={i} className="gp-row" data-on={row.on || undefined}>
                    <span className="gp-toggle" data-on={row.on || undefined}>
                      <Check on={!!row.on} size={16} />
                    </span>
                    {row.name ? <span className="gp-row__name">{row.name}</span> : <Bar w={row.bar!} h={9} r={5} tone={3} />}
                    <span className="gp-row__trail" aria-hidden>
                      <i />
                      <i />
                      <i />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Phone>

          <div className="gpc-streak">
            <svg className="gpc-cookie" viewBox="0 0 48 48" width="40" height="40" aria-hidden>
              <path d={COOKIE} />
              <path className="gpc-flame" d="M24 13c2.6 3.4 6.8 6.5 6.8 12a6.8 6.8 0 0 1-13.6 0c0-3 1.4-5 3-6.6.3 2.3 1.4 3.6 2.8 3.9-.6-3.6.2-6.6 1-9.3Z" />
            </svg>
            <span className="gpc-streak__text">
              <span className="gpc-streak__num">12-day streak</span>
              <Bar w={84} h={7} r={4} tone={2} />
            </span>
          </div>
        </>
      )}
    </Stage>
  )
}
