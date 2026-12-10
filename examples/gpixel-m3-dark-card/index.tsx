import { Bar, Phone, Stage } from '../../kit'
import './dark-card.css'

// MD-GPixel combined mode, dark still: Material 3 Expressive Media Player on
// an Android Pixel with a warm terracotta tonal seed.
//
// Expressive levers:
// - 12-lobed scalloped "cookie" artwork badge
// - Material 3 Expressive wavy SVG progress track + vertical playhead pill
// - Active squircle Pause button (20px radius in terracotta primary)
// - Spatial Audio satellite card straddling the phone's left edge without
//   obscuring text, progress track, or playback controls.

const COOKIE_92 = (() => {
  const n = 12
  const cx = 46
  const cy = 46
  const pts: string[] = []
  for (let i = 0; i <= 360; i += 3) {
    const t = (i * Math.PI) / 180
    const r = 40 + 3.2 * Math.cos(n * t)
    pts.push(`${(cx + r * Math.cos(t)).toFixed(2)},${(cy + r * Math.sin(t)).toFixed(2)}`)
  }
  return `M${pts.join('L')}Z`
})()

function buildWavePath(width: number, yMid: number, amp: number, period: number) {
  const step = 2
  const pts: string[] = []
  for (let x = 2; x <= width; x += step) {
    const y = yMid + Math.sin((x / period) * Math.PI * 2) * amp
    pts.push(`${x === 2 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(2)}`)
  }
  return pts.join(' ')
}

export default function GPixelM3DarkCard() {
  const waveWide = buildWavePath(184, 10, 3.2, 22)
  const waveCompact = buildWavePath(150, 10, 3.2, 22)

  return (
    <Stage
      width={460}
      height={320}
      compact={{ below: 440, width: 358, height: 320 }}
      theme="dark"
      className="gmd"
    >
      {(_s, _rect, layout) => {
        const compact = layout === 'compact'
        const trackW = compact ? 248 : 300
        const splitX = compact ? 156 : 190
        return (
          <>
            <div className="gmd-wash" />
            <Phone width={340} frame="android" dark time="9:41" className="gmd-phone">
              <div className="gmd-screen">
                <header className="gmd-top">
                  <span className="gmd-kicker">Now playing</span>
                </header>

                <section className="gmd-hero">
                  <div className="gmd-art" aria-hidden>
                    <svg viewBox="0 0 92 92" width={compact ? 78 : 90} height={compact ? 78 : 90}>
                      <path d={COOKIE_92} fill="#71361e" />
                      <circle cx="46" cy="46" r="28" fill="none" stroke="#9e5435" strokeWidth="1.5" />
                      <circle cx="46" cy="46" r="20" fill="none" stroke="#c97b59" strokeWidth="1.5" />
                      <circle cx="46" cy="46" r="12" fill="#ffb599" />
                      <circle cx="46" cy="46" r="4" fill="#3a1608" />
                    </svg>
                  </div>
                  <div className="gmd-meta">
                    <span className="gmd-track">Amber Drift</span>
                    <span className="gmd-artist">{compact ? 'Sora T.' : 'Sora Takahashi'}</span>
                    <Bar w={compact ? 68 : 92} h={7} r={4} tone={2} />
                  </div>
                </section>

                <section className="gmd-progress-area">
                  <svg
                    className="gmd-wave"
                    viewBox={`0 0 ${trackW} 20`}
                    width={trackW}
                    height="20"
                    role="img"
                    aria-label="Track progress 62 percent"
                  >
                    <line
                      x1={splitX + 8}
                      y1="10"
                      x2={trackW - 2}
                      y2="10"
                      stroke="#53433d"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <path
                      d={compact ? waveCompact : waveWide}
                      fill="none"
                      stroke="#ffb599"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <rect x={splitX - 2} y="3" width="4" height="14" rx="2" fill="#ffdbcd" />
                  </svg>
                  <div className="gmd-times" style={{ width: trackW }}>
                    <span>2:14</span>
                    <span>3:48</span>
                  </div>
                </section>

                <section className="gmd-controls" aria-label="Playback controls">
                  <span className="gmd-ctrl-btn" aria-hidden>
                    <svg viewBox="0 0 24 24" width="20" height="20">
                      <rect x="5" y="6" width="2.4" height="12" rx="1.2" fill="currentColor" />
                      <path d="M18.2 6.8v10.4a1 1 0 0 1-1.56.83L9.3 12.83a1 1 0 0 1 0-1.66l7.34-5.2a1 1 0 0 1 1.56.83Z" fill="currentColor" />
                    </svg>
                  </span>
                  <span className="gmd-pause-btn" aria-hidden>
                    <svg viewBox="0 0 24 24" width="24" height="24">
                      <rect x="6.5" y="5" width="4" height="14" rx="1.6" fill="currentColor" />
                      <rect x="13.5" y="5" width="4" height="14" rx="1.6" fill="currentColor" />
                    </svg>
                  </span>
                  <span className="gmd-ctrl-btn" aria-hidden>
                    <svg viewBox="0 0 24 24" width="20" height="20">
                      <rect x="16.6" y="6" width="2.4" height="12" rx="1.2" fill="currentColor" />
                      <path d="M5.8 6.8v10.4a1 1 0 0 0 1.56.83l7.34-5.2a1 1 0 0 0 0-1.66L7.36 5.97a1 1 0 0 0-1.56.83Z" fill="currentColor" />
                    </svg>
                  </span>
                </section>

                <div className="gmd-queue" aria-hidden>
                  <div className="gmd-queue-row">
                    <Bar w={32} h={32} r={10} tone={2} />
                    <div className="gmd-queue-lines">
                      <Bar w={132} h={8} r={4} tone={3} />
                      <Bar w={84} h={7} r={4} tone={2} />
                    </div>
                  </div>
                </div>
              </div>
            </Phone>

            <div className="gmd-sat">
              <span className="gmd-sat-badge" aria-hidden>
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path
                    d="M5 12v-1a7 7 0 0 1 14 0v1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <rect x="3.5" y="11.5" width="3.5" height="6.5" rx="1.75" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  <rect x="17" y="11.5" width="3.5" height="6.5" rx="1.75" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </span>
              <span className="gmd-sat-copy">
                <span className="gmd-sat-title">Spatial Audio</span>
                <span className="gmd-sat-sub">Head tracking</span>
              </span>
            </div>
          </>
        )
      }}
    </Stage>
  )
}
