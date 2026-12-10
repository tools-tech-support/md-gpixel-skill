import {
  Activity,
  AlertTriangle,
  Bell,
  Clock,
  Download,
  GitCommitHorizontal,
  Globe,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react'
import { Avatar, Stage } from '../../kit'
import './dashboard-dark.css'

// MD-GPixel Dashboard specimen: Dark Cloud Telemetry Dashboard.
// Flat dark surface ladder (#0f1215 -> #14181d -> #181d23 -> #20262e) plus 1px
// hairlines — zero shadow, zero blur, zero glow, zero gradients. One teal
// accent (#2dd4bf); status tones appear strictly on status indicators.

const NAV_TELEMETRY = [
  { label: 'Edge latency', icon: Activity, active: true },
  { label: 'Traffic & POPs', icon: Globe },
  { label: 'Error budgets', icon: ShieldCheck },
  { label: 'Trace explorer', icon: Layers },
]

const NAV_OPS = [
  { label: 'Active incidents', icon: AlertTriangle, count: '2' },
  { label: 'Deployments', icon: GitCommitHorizontal },
  { label: 'SLO policies', icon: SlidersHorizontal },
]

const TIMES = ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30']
const P99 = [56, 54, 58, 57, 55, 59, 64, 62, 57, 55, 54, 53]
const P95 = [41, 40, 44, 43, 42, 46, 51, 48, 44, 43, 43, 42.8]
const P50 = [19, 18, 20, 20, 19, 21, 23, 22, 20, 19, 19, 18.6]
const SLO_MS = 60

const POPS = [
  { code: 'iad1', city: 'Ashburn', ms: 34, share: '28% req', over: false },
  { code: 'fra1', city: 'Frankfurt', ms: 39, share: '24% req', over: false },
  { code: 'lhr1', city: 'London', ms: 41, share: '19% req', over: false },
  { code: 'sin1', city: 'Singapore', ms: 48, share: '16% req', over: false },
  { code: 'gru1', city: 'Sao Paulo', ms: 62, share: '13% req', over: true },
]

const INCIDENTS = [
  { id: 'INC-2041', title: 'TLS handshake spike', detail: 'Edge ingress · edge-proxy v2.19.4', region: 'gru1', severity: 'Sev-2', tone: 'warn' as const, duration: '18m', impact: '2.4% req' },
  { id: 'INC-2039', title: 'Origin pool saturation', detail: 'Upstream gateway · pool-ap-2', region: 'sin1', severity: 'Sev-3', tone: 'warn' as const, duration: '34m', impact: '0.6% req' },
  { id: 'INC-2036', title: 'DNS cache stale TTL', detail: 'Resolver tier · anycast-eu', region: 'fra1', severity: 'Resolved', tone: 'good' as const, duration: '11m', impact: '0.1% req' },
  { id: 'INC-2031', title: 'Worker cold-start drift', detail: 'Isolate runtime · us-east', region: 'iad1', severity: 'Resolved', tone: 'good' as const, duration: '22m', impact: '0.3% req' },
]

const DEPLOYS = [
  { name: 'edge-proxy v2.19.4', meta: '25% canary · sha 8f4c1a', time: '12m ago', status: 'Canary', tone: 'accent' as const },
  { name: 'waf-rules #884', meta: 'Global edge · sha 3d92b0', time: '1h ago', status: 'Live', tone: 'good' as const },
  { name: 'tls-rotator v1.8.2', meta: 'All 24 POPs · sha 9a10e7', time: '3h ago', status: 'Live', tone: 'good' as const },
  { name: 'cache-tier v3.4.0', meta: 'Reverted · sha 1c66f2', time: '5h ago', status: 'Reverted', tone: 'bad' as const },
]

function LatencyChart() {
  const w = 592
  const h = 156
  const padL = 44
  const padR = 76
  const padT = 16
  const padB = 24
  const plotW = w - padL - padR
  const plotH = h - padT - padB
  const maxY = 80
  const yTicks = [0, 20, 40, 60, 80]

  const xOf = (i: number) => padL + (i / (TIMES.length - 1)) * plotW
  const yOf = (v: number) => padT + plotH - (v / maxY) * plotH
  const linePath = (vals: number[]) =>
    vals.map((v, i) => `${i === 0 ? 'M' : 'L'}${xOf(i).toFixed(1)} ${yOf(v).toFixed(1)}`).join(' ')

  const sloY = yOf(SLO_MS)
  const lastX = xOf(P95.length - 1)
  const lastP95Y = yOf(P95[P95.length - 1])
  const peakX = xOf(6)
  const peakY = yOf(P99[6])

  return (
    <svg className="gdd-svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h} role="img" aria-label="Edge latency percentiles compared against the 60 ms SLO">
      {yTicks.map((t) => {
        const y = yOf(t)
        return (
          <g key={t}>
            <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="#232a33" strokeWidth="1" />
            <text x={padL - 8} y={y + 4} textAnchor="end" className="gdd-axis">
              {t}ms
            </text>
          </g>
        )
      })}

      {/* 60 ms SLO reference line */}
      <line x1={padL} y1={sloY} x2={w - padR} y2={sloY} stroke="#d99b26" strokeWidth="1" strokeDasharray="4 4" />
      <text x={w - padR + 8} y={sloY + 4} className="gdd-axis-warn">
        60 ms SLO
      </text>

      {/* p50 quiet baseline */}
      <path d={linePath(P50)} fill="none" stroke="#485564" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* p99 secondary upper envelope */}
      <path d={linePath(P99)} fill="none" stroke="#7d8c9d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* p99 breach marker */}
      <circle cx={peakX} cy={peakY} r="3.5" fill="#f59e0b" stroke="#181d23" strokeWidth="1.5" />
      <text x={peakX} y={peakY - 8} textAnchor="middle" className="gdd-axis-warn">
        64 ms
      </text>

      {/* p95 primary teal series */}
      <path d={linePath(P95)} fill="none" stroke="#2dd4bf" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={lastX} cy={lastP95Y} r="4.5" fill="#2dd4bf" stroke="#181d23" strokeWidth="2" />
      <text x={w - padR + 8} y={lastP95Y + 4} className="gdd-axis-accent">
        42.8 ms
      </text>

      {/* X axis */}
      {TIMES.map((t, i) =>
        i % 2 === 0 ? (
          <text key={t} x={xOf(i)} y={h - 6} textAnchor="middle" className="gdd-axis">
            {t}
          </text>
        ) : null,
      )}
    </svg>
  )
}

export default function GPixelDashboardDark() {
  return (
    <Stage specimen width={1280} height={872} theme="dark" className="gdd">
      {() => (
        <div className="gdd-shell">
          <aside className="gdd-side" aria-label="Primary navigation">
            <div className="gdd-brand">
              <span className="gdd-brand-mark" aria-hidden>
                <svg viewBox="0 0 20 20" width="16" height="16">
                  <circle cx="10" cy="4" r="2.5" fill="#2dd4bf" />
                  <circle cx="4" cy="15" r="2.5" fill="#7d8c9d" />
                  <circle cx="16" cy="15" r="2.5" fill="#7d8c9d" />
                  <path d="M10 6.5 5.2 13M10 6.5 14.8 13M6.5 15h7" stroke="#2dd4bf" strokeWidth="1.4" fill="none" />
                </svg>
              </span>
              <span className="gdd-brand-name">Strata Edge</span>
            </div>

            <div className="gdd-nav-group">
              <span className="gdd-nav-label">Telemetry</span>
              {NAV_TELEMETRY.map((item) => {
                const IconComp = item.icon
                return (
                  <div key={item.label} className="gdd-nav-item" data-active={item.active || undefined}>
                    <IconComp size={16} strokeWidth={1.5} aria-hidden />
                    <span className="gdd-nav-text">{item.label}</span>
                  </div>
                )
              })}
            </div>

            <div className="gdd-nav-group">
              <span className="gdd-nav-label">Operations</span>
              {NAV_OPS.map((item) => {
                const IconComp = item.icon
                return (
                  <div key={item.label} className="gdd-nav-item">
                    <IconComp size={16} strokeWidth={1.5} aria-hidden />
                    <span className="gdd-nav-text">{item.label}</span>
                    {item.count && <span className="gdd-nav-count">{item.count}</span>}
                  </div>
                )
              })}
            </div>

            <div className="gdd-spacer" />

            <div className="gdd-pop-box">
              <div className="gdd-pop-box-row">
                <span className="gdd-dot gdd-dot--good" />
                <span className="gdd-pop-box-title">24 / 24 POPs online</span>
              </div>
              <span className="gdd-pop-box-meta">Ingest 140 ms · 99.98% up</span>
            </div>

            <div className="gdd-user">
              <Avatar name="Kai" size={28} tone="accent" />
              <div className="gdd-user-meta">
                <span className="gdd-user-name">Kai Sato</span>
                <span className="gdd-user-role">Staff SRE</span>
              </div>
            </div>
          </aside>

          <main className="gdd-main">
            <header className="gdd-header">
              <div className="gdd-title-col">
                <h1 className="gdd-title">Edge telemetry</h1>
                <p className="gdd-subtitle">Global network · 24 POPs · Last 6 hours (1 min rollup)</p>
              </div>
              <div className="gdd-spacer" />
              <div className="gdd-actions">
                <span className="gdd-btn-secondary">
                  <Clock size={16} strokeWidth={1.5} aria-hidden />
                  <span>Last 6h</span>
                </span>
                <span className="gdd-btn-secondary">
                  <Download size={16} strokeWidth={1.5} aria-hidden />
                  <span>Export CSV</span>
                </span>
                <span className="gdd-btn-primary">
                  <Bell size={16} strokeWidth={1.5} aria-hidden />
                  <span>Acknowledge</span>
                </span>
              </div>
            </header>

            <section className="gdd-kpis" aria-label="Telemetry metrics">
              <article className="gdd-kpi gdd-kpi--primary">
                <div className="gdd-kpi-head">
                  <span className="gdd-kpi-label">Global p95</span>
                  <span className="gdd-status gdd-status--good">
                    <span className="gdd-dot gdd-dot--good" />
                    <span>Within SLO</span>
                  </span>
                </div>
                <div className="gdd-kpi-val">42.8 ms</div>
                <div className="gdd-kpi-sub">17.2 ms headroom vs 60 ms SLO</div>
                <div className="gdd-bar-track gdd-bar-track--on-primary">
                  <div className="gdd-bar-fill gdd-bar-fill--accent" style={{ width: '71.3%' }} />
                </div>
              </article>

              <article className="gdd-kpi">
                <div className="gdd-kpi-head">
                  <span className="gdd-kpi-label">Requests / sec</span>
                </div>
                <div className="gdd-kpi-val">184.6k</div>
                <div className="gdd-kpi-sub">+9.1% vs same window yesterday</div>
              </article>

              <article className="gdd-kpi">
                <div className="gdd-kpi-head">
                  <span className="gdd-kpi-label">Error rate (5xx)</span>
                </div>
                <div className="gdd-kpi-val">0.018%</div>
                <div className="gdd-kpi-sub">0.36x of 0.050% error budget</div>
              </article>

              <article className="gdd-kpi">
                <div className="gdd-kpi-head">
                  <span className="gdd-kpi-label">Active incidents</span>
                  <span className="gdd-status gdd-status--warn">
                    <span className="gdd-dot gdd-dot--warn" />
                    <span>1 Sev-2</span>
                  </span>
                </div>
                <div className="gdd-kpi-val">2</div>
                <div className="gdd-kpi-sub">1 mitigating · 1 monitoring</div>
              </article>
            </section>

            <section className="gdd-row-mid">
              <article className="gdd-card">
                <div className="gdd-card-head">
                  <div className="gdd-card-titles">
                    <h2 className="gdd-card-title">Latency percentiles vs 60 ms SLO</h2>
                    <p className="gdd-card-sub">Global edge response time across all 24 POPs (1 min buckets)</p>
                  </div>
                  <div className="gdd-spacer" />
                  <div className="gdd-seg">
                    <span className="gdd-seg-opt" data-active="">1m</span>
                    <span className="gdd-seg-opt">5m</span>
                    <span className="gdd-seg-opt">15m</span>
                  </div>
                </div>
                <div className="gdd-chart-wrap">
                  <LatencyChart />
                </div>
                <div className="gdd-legend">
                  <span className="gdd-legend-item">
                    <span className="gdd-swatch gdd-swatch--accent" />
                    <span>p95 (42.8 ms)</span>
                  </span>
                  <span className="gdd-legend-item">
                    <span className="gdd-swatch gdd-swatch--p99" />
                    <span>p99 (53.0 ms)</span>
                  </span>
                  <span className="gdd-legend-item">
                    <span className="gdd-swatch gdd-swatch--p50" />
                    <span>p50 (18.6 ms)</span>
                  </span>
                  <span className="gdd-legend-item">
                    <span className="gdd-swatch gdd-swatch--dash" />
                    <span>60 ms SLO</span>
                  </span>
                </div>
              </article>

              <article className="gdd-card">
                <div className="gdd-card-head">
                  <div className="gdd-card-titles">
                    <h2 className="gdd-card-title">POP regions</h2>
                    <p className="gdd-card-sub">Top 5 regions by traffic vs 60 ms budget</p>
                  </div>
                </div>
                <div className="gdd-pops">
                  {POPS.map((pop) => (
                    <div key={pop.code} className="gdd-pop">
                      <div className="gdd-pop-top">
                        <span className="gdd-pop-code">{pop.code}</span>
                        <span className="gdd-pop-city">{pop.city}</span>
                        <div className="gdd-spacer" />
                        <span className="gdd-pop-share">{pop.share}</span>
                        <span className="gdd-pop-ms" data-over={pop.over || undefined}>{pop.ms} ms</span>
                      </div>
                      <div className="gdd-bar-track">
                        <div
                          className={`gdd-bar-fill ${pop.over ? 'gdd-bar-fill--warn' : 'gdd-bar-fill--accent'}`}
                          style={{ width: `${Math.min(100, Math.round((pop.ms / 70) * 100))}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </section>

            <section className="gdd-row-bot">
              <article className="gdd-card">
                <div className="gdd-card-head">
                  <div className="gdd-card-titles">
                    <h2 className="gdd-card-title">Active &amp; recent incidents</h2>
                    <p className="gdd-card-sub">Edge and origin alerts over the last 24 hours</p>
                  </div>
                  <div className="gdd-spacer" />
                  <div className="gdd-filters">
                    <span className="gdd-chip" data-active="">All 4</span>
                    <span className="gdd-chip">Open 2</span>
                    <span className="gdd-chip">Resolved 2</span>
                  </div>
                </div>
                <table className="gdd-table">
                  <thead>
                    <tr>
                      <th scope="col">Incident</th>
                      <th scope="col">Region</th>
                      <th scope="col">Severity</th>
                      <th scope="col" className="gdd-num">Duration</th>
                      <th scope="col" className="gdd-num">Traffic impact</th>
                    </tr>
                  </thead>
                  <tbody>
                    {INCIDENTS.map((inc) => (
                      <tr key={inc.id}>
                        <td>
                          <div className="gdd-cell-main">{inc.id} · {inc.title}</div>
                          <div className="gdd-cell-sub">{inc.detail}</div>
                        </td>
                        <td className="gdd-mono">{inc.region}</td>
                        <td>
                          <span className={`gdd-status gdd-status--${inc.tone}`}>
                            <span className={`gdd-dot gdd-dot--${inc.tone}`} />
                            <span>{inc.severity}</span>
                          </span>
                        </td>
                        <td className="gdd-num">{inc.duration}</td>
                        <td className="gdd-num">{inc.impact}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </article>

              <article className="gdd-card">
                <div className="gdd-card-head">
                  <div className="gdd-card-titles">
                    <h2 className="gdd-card-title">Recent deployments</h2>
                    <p className="gdd-card-sub">Edge workers and routing config rollouts</p>
                  </div>
                </div>
                <div className="gdd-deploys">
                  {DEPLOYS.map((dep) => (
                    <div key={dep.name} className="gdd-dep">
                      <div className="gdd-dep-top">
                        <span className="gdd-dep-name">{dep.name}</span>
                        <div className="gdd-spacer" />
                        <span className={`gdd-status gdd-status--${dep.tone}`}>
                          <span className={`gdd-dot gdd-dot--${dep.tone}`} />
                          <span>{dep.status}</span>
                        </span>
                      </div>
                      <div className="gdd-dep-bot">
                        <span className="gdd-dep-meta">{dep.meta}</span>
                        <div className="gdd-spacer" />
                        <span className="gdd-dep-time">{dep.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </section>
          </main>
        </div>
      )}
    </Stage>
  )
}
