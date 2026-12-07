import { Avatar, Bar, Check, Count, Phone, Stage, type Act } from '../../kit'
import './m3-look.css'
import './demo.css'

// MD-GPixel combined mode: a Material 3 Expressive task app on a Pixel,
// filmed as a landing-page demo. Material decides the look (tonal surface
// containers, a display headline, a segmented list with larger outer corners,
// an extended FAB); Stage decides the frame and the beats.
//
// Story in three beats: a tap completes "Call the studio" (action), the hero
// count rolls 3 to 4 and its progress grows (result), a snackbar arrives and
// the FAB lifts out of its way, as Material does. The loop resets with a
// visible cause: Undo is tapped, and everything walks back.
//
// The one expressive lever is the checkbox: on tap the round toggle squashes
// into a rounded square and fills with primary (a shape morph that says
// "done"), and springs back to a circle on undo.
//
// Real strings: Today, the count, "of 5 done", the two named tasks, the
// snackbar and its action, New task. Everything else is a line.

type S = { done: boolean; snack: boolean }

const initial: S = { done: false, snack: false }
const poster: S = { done: true, snack: true }
const REST = { x: 330, y: 470 }

async function script(a: Act<S>) {
  await a.wait(1000)
  a.mark('tap')
  await a.click('task')
  a.put({ done: true })
  await a.wait(650)
  a.mark('snack')
  a.put({ snack: true })
  await a.wait(2300)
  a.mark('undo')
  await a.click('undo')
  a.put({ done: false, snack: false })
  await a.wait(900)
  await a.move(REST)
  await a.wait(500)
}

const ROWS = [
  { name: 'Water the plants', done: true },
  { name: 'Call the studio', target: true },
  { bar: 118 },
]

export default function GPixelM3Demo() {
  return (
    <Stage<S>
      width={400}
      height={490}
      compact={{ below: 400, width: 358, height: 500 }}
      initial={initial}
      poster={poster}
      script={script}
      cursor={{ at: REST, style: 'touch' }}
      className="gp gpd"
    >
      {(s, _rect, layout) => {
        const count = 3 + (s.done ? 1 : 0)
        return (
          <>
            <div className="gp-wash" />
            <Phone width={layout === 'compact' ? 326 : 300} frame="android" className="gpd-phone">
              <div className="gp-screen">
                <header className="gp-top">
                  <span className="gp-display">Today</span>
                  <Avatar name="Rin" size={40} tone="accent" />
                </header>

                <section className="gp-hero" data-done={s.done || undefined}>
                  <span className="gp-hero__count">
                    <Count value={count} format={(n) => String(Math.round(n))} />
                    <span className="gp-hero__of">of 5 done</span>
                  </span>
                  <span className="gp-progress">
                    <span className="gp-progress__fill" style={{ width: `${(count / 5) * 100}%` }} />
                    <span className="gp-progress__stop" />
                  </span>
                </section>

                <ul className="gp-list">
                  {ROWS.map((row, i) => {
                    const on = row.done || (row.target && s.done)
                    return (
                      <li key={i} className="gp-row" data-on={on || undefined}>
                        <span className="gp-toggle" data-on={on || undefined} data-target={row.target ? 'task' : undefined} data-cursor={row.target ? 'pointer' : undefined}>
                          <Check on={!!on} size={16} />
                        </span>
                        {row.name ? <span className="gp-row__name">{row.name}</span> : <Bar w={row.bar!} h={9} r={5} tone={3} />}
                        <span className="gp-row__trail" aria-hidden>
                          <i />
                          <i />
                          <i />
                        </span>
                      </li>
                    )
                  })}
                </ul>

                <span className="gp-fab" data-lift={s.snack || undefined}>
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
                    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                  New task
                </span>

                <div className="gp-snack" data-show={s.snack || undefined} role="status">
                  <span>Task completed</span>
                  <span className="gp-snack__action" data-target="undo" data-cursor="pointer">
                    Undo
                  </span>
                </div>
              </div>
            </Phone>
          </>
        )
      }}
    </Stage>
  )
}
