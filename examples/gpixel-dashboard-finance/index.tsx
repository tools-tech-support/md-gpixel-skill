import {
  Building2,
  Calendar,
  Download,
  FileText,
  Landmark,
  PieChart,
  Receipt,
  TrendingUp,
  Wallet,
} from 'lucide-react'
import { Avatar, Stage } from '../../kit'
import './dashboard-finance.css'

// MD-GPixel Dashboard specimen: Warm Editorial Finance & Treasury Dashboard.
// Warm stone/paper neutral ladder + forest emerald seed + editorial serif
// headlines. Zero gradients, zero coloured shadows, 4px spacing grid,
// weights <= 600, tabular figures throughout.

const NAV_TREASURY = [
  { label: 'Cash position', icon: Landmark, active: true },
  { label: 'Bank accounts', icon: Wallet },
  { label: 'Yield & reserves', icon: TrendingUp },
  { label: 'Cash forecast', icon: PieChart },
]

const NAV_CONTROLS = [
  { label: 'Department budgets', icon: Building2 },
  { label: 'Vendor renewals', icon: Receipt, count: '4' },
  { label: 'Board pack', icon: FileText },
]

const MONTHS = [
  { m: 'Jul', inflow: 1180, burn: 720 },
  { m: 'Aug', inflow: 1260, burn: 735 },
  { m: 'Sep', inflow: 1310, burn: 745 },
  { m: 'Oct', inflow: 1390, burn: 730 },
  { m: 'Nov', inflow: 1440, burn: 712 },
  { m: 'Dec', inflow: 1520, burn: 698 },
]

const ALLOCATION = [
  { name: 'US T-Bills (3-mo)', amount: '$9.80M', share: 53, swatch: 'emerald' as const },
  { name: 'Money market fund', amount: '$4.60M', share: 25, swatch: 'sage' as const },
  { name: 'Operating checking', amount: '$2.82M', share: 15, swatch: 'stone' as const },
  { name: 'Payroll reserve', amount: '$1.20M', share: 7, swatch: 'sand' as const },
]

const BUDGETS = [
  { dept: 'Engineering', sub: '38 FTE · Product & Platform', budget: '$1,240k', actual: '$1,196k', variance: '-3.5%', tone: 'good' as const, util: 96 },
  { dept: 'Cloud & Infra', sub: 'Compute, storage & CDN', budget: '$410k', actual: '$438k', variance: '+6.8%', tone: 'bad' as const, util: 100 },
  { dept: 'Go-to-Market', sub: 'Enterprise sales & events', budget: '$680k', actual: '$642k', variance: '-5.6%', tone: 'good' as const, util: 94 },
  { dept: 'General & Admin', sub: 'Legal, audit & workplace', budget: '$290k', actual: '$274k', variance: '-5.5%', tone: 'good' as const, util: 94 },
]

const RENEWALS = [
  { vendor: 'Snowflake Enterprise', detail: 'Dec 18 · Annual', amount: '$144k', status: 'Review', tone: 'warn' as const },
  { vendor: 'Datadog Observability', detail: 'Dec 24 · Annual', amount: '$86k', status: 'Approved', tone: 'good' as const },
  { vendor: 'Cloudflare Enterprise', detail: 'Jan 04 · Annual', amount: '$62k', status: 'Review', tone: 'warn' as const },
  { vendor: 'Linear Workspace', detail: 'Jan 12 · Annual', amount: '$28k', status: 'Auto-renew', tone: 'neutral' as const },
]

function CashflowChart() {
  const w = 592
  const h = 156
  const padL = 52
  const padR = 16
  const padT = 16
  const padB = 24
  const plotW = w - padL - padR
  const plotH = h - padT - padB
  const maxY = 1800
  const yTicks = [0, 600, 1200, 1800]

  const groupW = plotW / MONTHS.length
  const barW = 24
  const barGap = 8
  const yOf = (v: number) => padT + plotH - (v / maxY) * plotH
  const hOf = (v: number) => (v / maxY) * plotH

  return (
    <svg className="gdf-svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h} role="img" aria-label="Paired bar chart comparing monthly cash inflow against operating burn from July to December">
      {yTicks.map((t) => {
        const y = yOf(t)
        return (
          <g key={t}>
            <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="#e3ddd1" strokeWidth="1" />
            <text x={padL - 8} y={y + 4} textAnchor="end" className="gdf-axis">
              {t === 0 ? '$0' : `$${t}k`}
            </text>
          </g>
        )
      })}

      {MONTHS.map((d, i) => {
        const cx = padL + i * groupW + groupW / 2
        const x1 = cx - barW - barGap / 2
        const x2 = cx + barGap / 2
        const y1 = yOf(d.inflow)
        const y2 = yOf(d.burn)
        const isLast = i === MONTHS.length - 1
        return (
          <g key={d.m}>
            <rect x={x1} y={y1} width={barW} height={hOf(d.inflow)} rx="4" fill="#1b5e3f" />
            <rect x={x2} y={y2} width={barW} height={hOf(d.burn)} rx="4" fill="#c7bfb0" />
            {isLast && (
              <>
                <text x={x1 + barW / 2} y={y1 - 6} textAnchor="middle" className="gdf-axis-accent">
                  $1,520k
                </text>
                <text x={x2 + barW / 2} y={y2 - 6} textAnchor="middle" className="gdf-axis">
                  $698k
                </text>
              </>
            )}
            <text x={cx} y={h - 6} textAnchor="middle" className="gdf-axis">
              {d.m}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export default function GPixelDashboardFinance() {
  return (
    <Stage specimen width={1280} height={872} className="gdf">
      {() => (
        <div className="gdf-shell">
          <aside className="gdf-side" aria-label="Primary navigation">
            <div className="gdf-brand">
              <span className="gdf-brand-mark" aria-hidden>
                <svg viewBox="0 0 20 20" width="16" height="16">
                  <path d="M4 16V6l6-3 6 3v10" fill="none" stroke="#1b5e3f" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8 16v-5h4v5" fill="none" stroke="#1b5e3f" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="gdf-brand-name">Alder Treasury</span>
            </div>

            <div className="gdf-nav-group">
              <span className="gdf-nav-label">Treasury</span>
              {NAV_TREASURY.map((item) => {
                const IconComp = item.icon
                return (
                  <div key={item.label} className="gdf-nav-item" data-active={item.active || undefined}>
                    <IconComp size={16} strokeWidth={1.5} aria-hidden />
                    <span className="gdf-nav-text">{item.label}</span>
                  </div>
                )
              })}
            </div>

            <div className="gdf-nav-group">
              <span className="gdf-nav-label">Controls</span>
              {NAV_CONTROLS.map((item) => {
                const IconComp = item.icon
                return (
                  <div key={item.label} className="gdf-nav-item">
                    <IconComp size={16} strokeWidth={1.5} aria-hidden />
                    <span className="gdf-nav-text">{item.label}</span>
                    {item.count && <span className="gdf-nav-count">{item.count}</span>}
                  </div>
                )
              })}
            </div>

            <div className="gdf-spacer" />

            <div className="gdf-ledger-note">
              <span className="gdf-ledger-title">FY2026 · Q4 Close</span>
              <span className="gdf-ledger-meta">4 accounts reconciled · 08:30 EST</span>
            </div>

            <div className="gdf-user">
              <Avatar name="Elena" size={28} tone="accent" />
              <div className="gdf-user-meta">
                <span className="gdf-user-name">Elena Novak</span>
                <span className="gdf-user-role">VP Finance</span>
              </div>
            </div>
          </aside>

          <main className="gdf-main">
            <header className="gdf-header">
              <div className="gdf-title-col">
                <h1 className="gdf-title">Treasury &amp; cash position</h1>
                <p className="gdf-subtitle">FY2026 Q4 · Consolidated USD · Reconciled with custodian feeds</p>
              </div>
              <div className="gdf-spacer" />
              <div className="gdf-actions">
                <span className="gdf-btn-secondary">
                  <Calendar size={16} strokeWidth={1.5} aria-hidden />
                  <span>Q4 2026</span>
                </span>
                <span className="gdf-btn-primary">
                  <Download size={16} strokeWidth={1.5} aria-hidden />
                  <span>Export board pack</span>
                </span>
              </div>
            </header>

            <section className="gdf-kpis" aria-label="Treasury summary metrics">
              <article className="gdf-kpi gdf-kpi--primary">
                <div className="gdf-kpi-head">
                  <span className="gdf-kpi-label">Cash &amp; reserves</span>
                  <span className="gdf-status gdf-status--good">
                    <span className="gdf-dot gdf-dot--good" />
                    <span>26.4 mo</span>
                  </span>
                </div>
                <div className="gdf-kpi-val">$18.42M</div>
                <div className="gdf-kpi-sub">+$1.14M vs Q3 closing balance</div>
              </article>

              <article className="gdf-kpi">
                <div className="gdf-kpi-head">
                  <span className="gdf-kpi-label">Net monthly burn</span>
                </div>
                <div className="gdf-kpi-val">$698k</div>
                <div className="gdf-kpi-sub">-8.2% under $760k Q4 plan</div>
              </article>

              <article className="gdf-kpi">
                <div className="gdf-kpi-head">
                  <span className="gdf-kpi-label">Q4 operating inflow</span>
                </div>
                <div className="gdf-kpi-val">$4.35M</div>
                <div className="gdf-kpi-sub">+11.6% vs Q3 collections</div>
              </article>

              <article className="gdf-kpi">
                <div className="gdf-kpi-head">
                  <span className="gdf-kpi-label">Blended yield (APY)</span>
                </div>
                <div className="gdf-kpi-val">4.85%</div>
                <div className="gdf-kpi-sub">$74.2k interest earned in Dec</div>
              </article>
            </section>

            <section className="gdf-row-mid">
              <article className="gdf-card">
                <div className="gdf-card-head">
                  <div className="gdf-card-titles">
                    <h2 className="gdf-card-title">Monthly inflow vs operating burn</h2>
                    <p className="gdf-card-sub">Cash collected against gross operating outflow (USD thousands)</p>
                  </div>
                  <div className="gdf-spacer" />
                  <div className="gdf-seg">
                    <span className="gdf-seg-opt" data-active="">6M</span>
                    <span className="gdf-seg-opt">12M</span>
                  </div>
                </div>
                <div className="gdf-chart-wrap">
                  <CashflowChart />
                </div>
                <div className="gdf-legend">
                  <span className="gdf-legend-item">
                    <span className="gdf-swatch gdf-swatch--emerald" />
                    <span>Operating inflow ($1,520k Dec)</span>
                  </span>
                  <span className="gdf-legend-item">
                    <span className="gdf-swatch gdf-swatch--stone" />
                    <span>Operating burn ($698k Dec)</span>
                  </span>
                </div>
              </article>

              <article className="gdf-card">
                <div className="gdf-card-head">
                  <div className="gdf-card-titles">
                    <h2 className="gdf-card-title">Treasury allocation</h2>
                    <p className="gdf-card-sub">$18.42M distributed across 4 accounts</p>
                  </div>
                </div>

                <div className="gdf-alloc-bar" role="img" aria-label="Treasury allocation bar: 53% T-Bills, 25% Money market, 15% Checking, 7% Payroll">
                  <div className="gdf-alloc-seg gdf-alloc--emerald" />
                  <div className="gdf-alloc-seg gdf-alloc--sage" />
                  <div className="gdf-alloc-seg gdf-alloc--stone" />
                  <div className="gdf-alloc-seg gdf-alloc--sand" />
                </div>

                <div className="gdf-alloc-list">
                  {ALLOCATION.map((row) => (
                    <div key={row.name} className="gdf-alloc-row">
                      <span className={`gdf-alloc-dot gdf-alloc--${row.swatch}`} />
                      <span className="gdf-alloc-name">{row.name}</span>
                      <div className="gdf-spacer" />
                      <span className="gdf-alloc-amt">{row.amount}</span>
                      <span className="gdf-alloc-pct">{row.share}%</span>
                    </div>
                  ))}
                </div>

                <div className="gdf-alloc-foot">
                  <span>Yield-bearing 78% ($14.40M)</span>
                  <div className="gdf-spacer" />
                  <span>Liquid 22%</span>
                </div>
              </article>
            </section>

            <section className="gdf-row-bot">
              <article className="gdf-card">
                <div className="gdf-card-head">
                  <div className="gdf-card-titles">
                    <h2 className="gdf-card-title">Department budget variance</h2>
                    <p className="gdf-card-sub">Q4 actual spend compared with board-approved plan</p>
                  </div>
                  <div className="gdf-spacer" />
                  <div className="gdf-filters">
                    <span className="gdf-chip" data-active="">All 4</span>
                    <span className="gdf-chip">Over plan 1</span>
                  </div>
                </div>
                <table className="gdf-table">
                  <thead>
                    <tr>
                      <th scope="col">Department</th>
                      <th scope="col" className="gdf-num">Budget</th>
                      <th scope="col" className="gdf-num">Actual</th>
                      <th scope="col" className="gdf-num">Variance</th>
                      <th scope="col" className="gdf-num">Utilization</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BUDGETS.map((row) => (
                      <tr key={row.dept}>
                        <td>
                          <div className="gdf-cell-main">{row.dept}</div>
                          <div className="gdf-cell-sub">{row.sub}</div>
                        </td>
                        <td className="gdf-num gdf-cell-muted">{row.budget}</td>
                        <td className="gdf-num">{row.actual}</td>
                        <td className="gdf-num">
                          <span className={`gdf-status gdf-status--${row.tone}`}>
                            <span className={`gdf-dot gdf-dot--${row.tone}`} />
                            <span>{row.variance}</span>
                          </span>
                        </td>
                        <td className="gdf-num">
                          <div className="gdf-util">
                            <span className="gdf-util-pct">{row.tone === 'bad' ? '107%' : `${row.util}%`}</span>
                            <div className="gdf-util-bar">
                              <div
                                className={`gdf-bar-fill ${row.tone === 'bad' ? 'gdf-bar-fill--bad' : 'gdf-bar-fill--primary'}`}
                                style={{ width: `${row.util}%` }}
                              />
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </article>

              <article className="gdf-card">
                <div className="gdf-card-head">
                  <div className="gdf-card-titles">
                    <h2 className="gdf-card-title">Upcoming renewals</h2>
                    <p className="gdf-card-sub">Annual contracts due within 30 days</p>
                  </div>
                </div>
                <div className="gdf-renewals">
                  {RENEWALS.map((ren) => (
                    <div key={ren.vendor} className="gdf-ren">
                      <div className="gdf-ren-top">
                        <span className="gdf-ren-name">{ren.vendor}</span>
                        <div className="gdf-spacer" />
                        <span className="gdf-ren-amt">{ren.amount}</span>
                      </div>
                      <div className="gdf-ren-bot">
                        <span className="gdf-ren-detail">{ren.detail}</span>
                        <div className="gdf-spacer" />
                        <span className={`gdf-status gdf-status--${ren.tone}`}>
                          <span className={`gdf-dot gdf-dot--${ren.tone}`} />
                          <span>{ren.status}</span>
                        </span>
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
