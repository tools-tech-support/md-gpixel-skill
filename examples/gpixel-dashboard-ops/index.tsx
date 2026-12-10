import {
  Activity,
  AlertTriangle,
  Check,
  Clock,
  FileText,
  GitCommitHorizontal,
  LayoutGrid,
  Server,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react'
import { Avatar, Stage } from '../../kit'
import './dashboard-ops.css'

// MD-GPixel Dashboard specimen: Light Material Operations & Release Readiness.
// Cool-neutral surface ladder + indigo seed; primary-container emphasizes only
// the leading KPI card. Follows DASHBOARD.md, patterns.md and finish.md:
// 4px spacing grid, 6 type sizes on scale, weights <= 600, tabular figures,
// zero gradients, zero coloured shadows, zero decorative KPI icon tiles.

const NAV_OPS = [
  { label: 'Release readiness', icon: LayoutGrid, active: true },
  { label: 'Service health', icon: Activity },
  { label: 'Incident queue', icon: AlertTriangle, count: '2' },
  { label: 'Deployment log', icon: GitCommitHorizontal },
]

const NAV_GOV = [
  { label: 'Approval gates', icon: ShieldCheck },
  { label: 'Audit trail', icon: FileText },
  { label: 'Environments', icon: Server },
]

const BURNUP_V48 = [410, 590, 780, 940, 1120, 1290, 1435, 1560, 1650, 1730, 1796, 1842]
const BURNUP_PREV = [340, 480, 620, 770, 910, 1050, 1185, 1310, 1420, 1530, 1640, 1720]
const DAYS = ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'D10', 'D11', 'D12']
const TARGET = 1853

const SQUADS = [
  { name: 'Core Checkout', passed: '412 / 412', pct: 100, tone: 'accent' as const },
  { name: 'Identity & SSO', passed: '286 / 286', pct: 100, tone: 'accent' as const },
  { name: 'Billing Ledger', passed: '430 / 448', pct: 96, tone: 'accent' as const },
  { name: 'Search Index', passed: '382 / 420', pct: 91, tone: 'accent' as const },
  { name: 'Mobile Sync', passed: '235 / 287', pct: 82, tone: 'warn' as const },
]

const SERVICES = [
  { name: 'checkout-api', detail: 'us-east · v4.8.2', owner: 'Payments', status: 'Ready', tone: 'good' as const, canary: '0.02%', coverage: 98 },
  { name: 'ledger-worker', detail: 'eu-west · v4.8.1', owner: 'Billing', status: 'Pending', tone: 'warn' as const, canary: '0.11%', coverage: 92 },
  { name: 'sync-gateway', detail: 'ap-south · v4.8.0', owner: 'Mobile', status: 'Blocked', tone: 'bad' as const, canary: '1.40%', coverage: 78 },
  { name: 'auth-tokens', detail: 'global · v4.8.2', owner: 'Identity', status: 'Ready', tone: 'good' as const, canary: '0.00%', coverage: 100 },
]

const TIMELINE = [
  { time: '14:20', title: 'Canary promoted on checkout-api', meta: '0.02% error rate across 120k req', tone: 'good' as const },
  { time: '13:05', title: 'Blocker #418 assigned to Mobile', meta: 'Offline queue retry timeout in ap-south', tone: 'bad' as const },
  { time: '11:42', title: 'Schema migration dry-run passed', meta: 'Zero lock contention on billing shards', tone: 'good' as const },
  { time: '09:15', title: 'RC-4 artifact signed and verified', meta: 'Checksum verified by release pipeline', tone: 'neutral' as const },
]

function BurnupChart() {
  const w = 592
  const h = 156
  const padL = 44
  const padR = 52
  const padT = 16
  const padB = 24
  const plotW = w - padL - padR
  const plotH = h - padT - padB
  const maxY = 2000
  const yTicks = [0, 500, 1000, 1500, 2000]

  const xOf = (i: number) => padL + (i / (BURNUP_V48.length - 1)) * plotW
  const yOf = (v: number) => padT + plotH - (v / maxY) * plotH
  const linePath = (vals: number[]) =>
    vals.map((v, i) => `${i === 0 ? 'M' : 'L'}${xOf(i).toFixed(1)} ${yOf(v).toFixed(1)}`).join(' ')

  const lastX = xOf(BURNUP_V48.length - 1)
  const lastY = yOf(BURNUP_V48[BURNUP_V48.length - 1])
  const targetY = yOf(TARGET)

  return (
    <svg className="gdo-svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h} role="img" aria-label="UAT burn-up chart showing 1,842 passed checks against 1,853 target">
      {yTicks.map((t) => {
        const y = yOf(t)
        return (
          <g key={t}>
            <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="#e3e7f0" strokeWidth="1" />
            <text x={padL - 8} y={y + 4} textAnchor="end" className="gdo-axis">
              {t === 0 ? '0' : `${(t / 1000).toFixed(1)}k`}
            </text>
          </g>
        )
      })}

      {/* Release gate target line */}
      <line x1={padL} y1={targetY} x2={w - padR} y2={targetY} stroke="#7c879c" strokeWidth="1" strokeDasharray="4 4" />
      <text x={w - padR + 6} y={targetY + 4} className="gdo-axis-strong">
        1,853
      </text>

      {/* Previous RC reference series */}
      <path d={linePath(BURNUP_PREV)} fill="none" stroke="#b5bfd1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Primary v4.8 burn-up series */}
      <path d={linePath(BURNUP_V48)} fill="none" stroke="#3d50b5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Direct callout on final point */}
      <circle cx={lastX} cy={lastY} r="4.5" fill="#3d50b5" stroke="#ffffff" strokeWidth="2" />
      <text x={lastX - 8} y={lastY + 20} textAnchor="end" className="gdo-axis-accent">
        1,842
      </text>

      {/* X axis labels */}
      {DAYS.map((d, i) =>
        i % 2 === 0 || i === DAYS.length - 1 ? (
          <text key={d} x={xOf(i)} y={h - 6} textAnchor="middle" className="gdo-axis">
            {d}
          </text>
        ) : null,
      )}
    </svg>
  )
}

export default function GPixelDashboardOps() {
  return (
    <Stage specimen width={1280} height={872} greys="cool" className="gdo">
      {() => (
        <div className="gdo-shell">
          <aside className="gdo-side" aria-label="Primary navigation">
            <div className="gdo-brand">
              <span className="gdo-brand-mark" aria-hidden>
                <svg viewBox="0 0 20 20" width="16" height="16">
                  <rect x="2" y="2" width="7" height="7" rx="2" fill="#3d50b5" />
                  <rect x="11" y="2" width="7" height="7" rx="2" fill="#9aa7e6" />
                  <rect x="2" y="11" width="7" height="7" rx="2" fill="#9aa7e6" />
                  <rect x="11" y="11" width="7" height="7" rx="2" fill="#3d50b5" />
                </svg>
              </span>
              <span className="gdo-brand-name">Meridian Ops</span>
            </div>

            <div className="gdo-nav-group">
              <span className="gdo-nav-label">Operations</span>
              {NAV_OPS.map((item) => {
                const IconComp = item.icon
                return (
                  <div key={item.label} className="gdo-nav-item" data-active={item.active || undefined}>
                    <IconComp size={16} strokeWidth={1.5} aria-hidden />
                    <span className="gdo-nav-text">{item.label}</span>
                    {item.count && <span className="gdo-nav-count">{item.count}</span>}
                  </div>
                )
              })}
            </div>

            <div className="gdo-nav-group">
              <span className="gdo-nav-label">Governance</span>
              {NAV_GOV.map((item) => {
                const IconComp = item.icon
                return (
                  <div key={item.label} className="gdo-nav-item">
                    <IconComp size={16} strokeWidth={1.5} aria-hidden />
                    <span className="gdo-nav-text">{item.label}</span>
                  </div>
                )
              })}
            </div>

            <div className="gdo-spacer" />

            <div className="gdo-freeze">
              <div className="gdo-freeze-row">
                <Clock size={16} strokeWidth={1.5} aria-hidden />
                <span className="gdo-freeze-title">Code freeze in 18h</span>
              </div>
              <span className="gdo-freeze-meta">Release v4.8 · RC-4 window</span>
            </div>

            <div className="gdo-user">
              <Avatar name="Nadia" size={28} tone="accent" />
              <div className="gdo-user-meta">
                <span className="gdo-user-name">Nadia Chen</span>
                <span className="gdo-user-role">Release lead</span>
              </div>
            </div>
          </aside>

          <main className="gdo-main">
            <header className="gdo-header">
              <div className="gdo-title-col">
                <h1 className="gdo-title">Release readiness</h1>
                <p className="gdo-subtitle">v4.8 cutover · 34 production services · Refreshed 4 min ago</p>
              </div>
              <div className="gdo-spacer" />
              <div className="gdo-actions">
                <span className="gdo-btn-secondary">
                  <SlidersHorizontal size={16} strokeWidth={1.5} aria-hidden />
                  <span>Window: 14 days</span>
                </span>
                <span className="gdo-btn-primary">
                  <Check size={16} strokeWidth={1.5} aria-hidden />
                  <span>Approve cutover</span>
                </span>
              </div>
            </header>

            <section className="gdo-kpis" aria-label="Key readiness metrics">
              <article className="gdo-kpi gdo-kpi--primary">
                <div className="gdo-kpi-head">
                  <span className="gdo-kpi-label">Readiness score</span>
                  <span className="gdo-status gdo-status--good">
                    <span className="gdo-dot gdo-dot--good" />
                    <span>On track</span>
                  </span>
                </div>
                <div className="gdo-kpi-val">94.2%</div>
                <div className="gdo-kpi-sub">+6.4 pts vs RC-3 baseline</div>
                <div className="gdo-bar-track gdo-bar-track--on-primary">
                  <div className="gdo-bar-fill gdo-bar-fill--primary" style={{ width: '94.2%' }} />
                </div>
              </article>

              <article className="gdo-kpi">
                <div className="gdo-kpi-head">
                  <span className="gdo-kpi-label">Services verified</span>
                </div>
                <div className="gdo-kpi-val">31 / 34</div>
                <div className="gdo-kpi-sub">3 pending canary sign-off</div>
                <div className="gdo-bar-track">
                  <div className="gdo-bar-fill gdo-bar-fill--primary" style={{ width: '91.2%' }} />
                </div>
              </article>

              <article className="gdo-kpi">
                <div className="gdo-kpi-head">
                  <span className="gdo-kpi-label">Open blockers</span>
                  <span className="gdo-status gdo-status--bad">
                    <span className="gdo-dot gdo-dot--bad" />
                    <span>2 critical</span>
                  </span>
                </div>
                <div className="gdo-kpi-val">2</div>
                <div className="gdo-kpi-sub">Down from 7 open on Monday</div>
              </article>

              <article className="gdo-kpi">
                <div className="gdo-kpi-head">
                  <span className="gdo-kpi-label">Test pass rate</span>
                </div>
                <div className="gdo-kpi-val">99.4%</div>
                <div className="gdo-kpi-sub">1,842 of 1,853 suite checks</div>
              </article>
            </section>

            <section className="gdo-row-mid">
              <article className="gdo-card">
                <div className="gdo-card-head">
                  <div className="gdo-card-titles">
                    <h2 className="gdo-card-title">UAT burn-up by day</h2>
                    <p className="gdo-card-sub">Verified test cases against the 1,853 cutover gate</p>
                  </div>
                  <div className="gdo-spacer" />
                  <div className="gdo-seg">
                    <span className="gdo-seg-opt" data-active="">Chart</span>
                    <span className="gdo-seg-opt">Table</span>
                  </div>
                </div>
                <div className="gdo-chart-wrap">
                  <BurnupChart />
                </div>
                <div className="gdo-legend">
                  <span className="gdo-legend-item">
                    <span className="gdo-swatch gdo-swatch--primary" />
                    <span>v4.8 passed (1,842)</span>
                  </span>
                  <span className="gdo-legend-item">
                    <span className="gdo-swatch gdo-swatch--muted" />
                    <span>RC-3 baseline (1,720)</span>
                  </span>
                  <span className="gdo-legend-item">
                    <span className="gdo-swatch gdo-swatch--dash" />
                    <span>Gate target (1,853)</span>
                  </span>
                </div>
              </article>

              <article className="gdo-card">
                <div className="gdo-card-head">
                  <div className="gdo-card-titles">
                    <h2 className="gdo-card-title">Squad breakdown</h2>
                    <p className="gdo-card-sub">Gate completion across 5 engineering squads</p>
                  </div>
                </div>
                <div className="gdo-squads">
                  {SQUADS.map((s) => (
                    <div key={s.name} className="gdo-squad">
                      <div className="gdo-squad-top">
                        <span className="gdo-squad-name">{s.name}</span>
                        <div className="gdo-spacer" />
                        <span className="gdo-squad-frac">{s.passed}</span>
                        <span className="gdo-squad-pct" data-tone={s.tone}>{s.pct}%</span>
                      </div>
                      <div className="gdo-bar-track">
                        <div
                          className={`gdo-bar-fill ${s.tone === 'warn' ? 'gdo-bar-fill--warn' : 'gdo-bar-fill--primary'}`}
                          style={{ width: `${s.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </section>

            <section className="gdo-row-bot">
              <article className="gdo-card">
                <div className="gdo-card-head">
                  <div className="gdo-card-titles">
                    <h2 className="gdo-card-title">Service readiness</h2>
                    <p className="gdo-card-sub">Canary error rate and verification coverage</p>
                  </div>
                  <div className="gdo-spacer" />
                  <div className="gdo-filters">
                    <span className="gdo-chip" data-active="">All 34</span>
                    <span className="gdo-chip">Pending 3</span>
                    <span className="gdo-chip">Blocked 2</span>
                  </div>
                </div>
                <table className="gdo-table">
                  <thead>
                    <tr>
                      <th scope="col">Service</th>
                      <th scope="col">Owner</th>
                      <th scope="col">Status</th>
                      <th scope="col" className="gdo-num">Canary err</th>
                      <th scope="col" className="gdo-num">Coverage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SERVICES.map((svc) => (
                      <tr key={svc.name}>
                        <td>
                          <div className="gdo-cell-main">{svc.name}</div>
                          <div className="gdo-cell-sub">{svc.detail}</div>
                        </td>
                        <td className="gdo-cell-muted">{svc.owner}</td>
                        <td>
                          <span className={`gdo-status gdo-status--${svc.tone}`}>
                            <span className={`gdo-dot gdo-dot--${svc.tone}`} />
                            <span>{svc.status}</span>
                          </span>
                        </td>
                        <td className="gdo-num">{svc.canary}</td>
                        <td className="gdo-num">
                          <div className="gdo-cov">
                            <span className="gdo-cov-pct">{svc.coverage}%</span>
                            <div className="gdo-cov-bar">
                              <div
                                className={`gdo-bar-fill ${svc.tone === 'bad' ? 'gdo-bar-fill--bad' : svc.tone === 'warn' ? 'gdo-bar-fill--warn' : 'gdo-bar-fill--primary'}`}
                                style={{ width: `${svc.coverage}%` }}
                              />
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </article>

              <article className="gdo-card">
                <div className="gdo-card-head">
                  <div className="gdo-card-titles">
                    <h2 className="gdo-card-title">Release timeline</h2>
                    <p className="gdo-card-sub">Latest automated gate events</p>
                  </div>
                </div>
                <div className="gdo-timeline">
                  {TIMELINE.map((ev) => (
                    <div key={ev.time} className="gdo-tl-item">
                      <span className="gdo-tl-time">{ev.time}</span>
                      <span className={`gdo-tl-dot gdo-dot--${ev.tone}`} />
                      <div className="gdo-tl-body">
                        <div className="gdo-tl-title">{ev.title}</div>
                        <div className="gdo-tl-meta">{ev.meta}</div>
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
