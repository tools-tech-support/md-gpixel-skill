// Renders the neutral sample screens the example deck shows: a made-up back-office app ("Daybook")
// in the Pixel-green Material 3 Expressive look the skill's samples use. No real product, brand or data.
// Usage (repo root, after npm ci): CHROME_PATH=<chrome> node deck/examples/ripple-showcase/shots.mjs [outDir] [green|blue]
//   green (default) = this example's img/; blue = the same screens in an M3 blue (seed 0061A4) for dial-showcase
import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { launch } from '../../../scripts/browser.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
const OUT = process.argv[2] || join(HERE, 'img')
const TONE = process.argv[3] || 'green'
mkdirSync(OUT, { recursive: true })

const LIGHT = {
  primary: '#386a20', onPrimary: '#ffffff', pc: '#b8f397', onPc: '#072100', tc: '#bcebec', onTc: '#002021',
  surface: '#f8faf0', low: '#f2f5ea', cont: '#eceee4', high: '#e6e9de', card: '#ffffff',
  on: '#191d16', onVar: '#43483e', outline: '#73796d', outVar: '#c3c8bb', hero: '#1d3b10', onHero: '#ffffff',
  done: '#6f776a', amber: '#ffcf5c', onAmber: '#2b1d00',
}
const BLUE = TONE !== 'blue' ? {} : {
  light: { primary: '#0061a4', pc: '#d1e4ff', onPc: '#001d36', tc: '#c4ecf6', onTc: '#001f25', surface: '#f8f9ff', low: '#f2f3fa',
    cont: '#eceef4', high: '#e6e8ee', on: '#191c20', onVar: '#42474e', outline: '#73777f', outVar: '#c2c7cf', hero: '#003258', done: '#6f7479' },
  dark: { primary: '#9ecaff', onPrimary: '#003258', pc: '#00497d', onPc: '#d1e4ff', tc: '#004f58', onTc: '#c4ecf6', surface: '#111418',
    low: '#191c20', cont: '#1d2024', high: '#282a2f', card: '#1d2024', on: '#e2e2e9', onVar: '#c2c7cf', outline: '#8c9199', outVar: '#42474e',
    hero: '#d1e4ff', onHero: '#001d36', done: '#5b6066' },
}
Object.assign(LIGHT, BLUE.light || {})
const DARK = {
  ...LIGHT, primary: '#9dd67d', onPrimary: '#0f3900', pc: '#20501b', onPc: '#b8f397', tc: '#1e4e4f', onTc: '#bcebec',
  surface: '#11140f', low: '#191d16', cont: '#1d211a', high: '#282b24', card: '#1d211a',
  on: '#e1e4d9', onVar: '#c3c8bb', outline: '#8d9387', outVar: '#43483e', hero: '#b8f397', onHero: '#072100', done: '#5a6155',
  ...(BLUE.dark || {}),
}

const css = (c) => `
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,system-ui,sans-serif;background:${c.low};color:${c.on};-webkit-font-smoothing:antialiased}
.frame{margin:16px;background:${c.surface};border:1px solid ${c.outVar};border-radius:28px;padding:22px 24px;min-height:calc(100vh - 32px)}
.top{display:flex;gap:12px;align-items:center}
.pill{display:flex;align-items:center;gap:10px;background:${c.card};border:1px solid ${c.outVar};border-radius:999px;padding:8px 18px;height:50px}
.brand b{font-size:15px}.brand small{display:block;font-size:11.5px;color:${c.onVar}}
.mark{width:30px;height:30px;border-radius:50%;background:${c.pc};display:grid;place-items:center}
.mark i{width:12px;height:12px;border-radius:4px;background:${c.primary}}
.tabs{flex:1;display:flex;gap:4px;padding:5px}
.tab{padding:9px 20px;border-radius:999px;font-size:14.5px;color:${c.onVar};white-space:nowrap}
.tab.on{background:${c.primary};color:${c.onPrimary};font-weight:600}
.dot{width:12px;height:12px;border-radius:50%;background:#2e9e44}
.ic{width:18px;height:18px;border:2px solid ${c.onVar};border-radius:6px}
.ic.c{border-radius:50%}
.av{width:30px;height:30px;border-radius:50%;background:${c.pc};color:${c.onPc};display:grid;place-items:center;font-size:12px;font-weight:700}
.user b{font-size:13.5px;color:${c.primary}}.user small{display:block;font-size:11px;color:${c.onVar}}
.body{display:flex;gap:22px;margin-top:22px}
.rail{display:flex;flex-direction:column;gap:14px;background:${c.card};border:1px solid ${c.outVar};border-radius:999px;padding:12px 8px;height:max-content}
.rail span{width:36px;height:36px;border-radius:50%;display:grid;place-items:center}
.rail span.on{background:${c.pc}}
.main{flex:1}
h1{font-size:28px;font-weight:600;margin:4px 0 16px}
.strip{display:flex;gap:26px;align-items:center;background:${c === DARK ? '#2c2a12' : '#fff3c9'};border:1px solid ${c === DARK ? '#5a5323' : '#f2dc8b'};border-radius:999px;padding:12px 22px;font-size:14px;color:${c.onVar}}
.strip b{color:${c.on};font-size:15px}
.bar{flex:1;height:7px;border-radius:9px;background:${c.high};position:relative}.bar i{position:absolute;inset:0 50% 0 0;border-radius:9px;background:${c.primary}}
.grid{display:grid;grid-template-columns:1.7fr 1fr 1fr 1fr 1fr;grid-auto-rows:126px;gap:12px;margin-top:14px}
.t{border-radius:22px;padding:16px 18px;position:relative;background:${c.card};border:2px solid ${c.primary}}
.t small{font-size:12.5px;color:inherit;opacity:.85}.t b{display:block;font-size:17px;margin-top:18px}.t em{font-style:normal;font-size:12.5px;opacity:.8}
.t .n{position:absolute;top:10px;right:16px;font-size:34px;font-weight:700}
.hero{grid-row:span 2;background:${c.hero};color:${c.onHero};border:0}
.hero .big{font-size:64px;font-weight:800;color:${c.amber};line-height:1;margin-top:14px}
.hero b{font-size:22px;margin-top:8px}.hero .go{display:inline-block;margin-top:16px;background:${c.amber};color:${c.onAmber};padding:10px 20px;border-radius:999px;font-weight:700;font-size:14px}
.done{background:${c.done};color:#fff;border:0}.next{background:${c.amber};color:${c.onAmber};border:0}
.stat{border-color:${c.outVar};border-width:1.5px}.stat .v{font-size:32px;font-weight:700;color:${c.primary};margin-top:10px}
.stat.tc{background:${c.tc};color:${c.onTc};border:0}.stat.tc .v{color:${c.onTc}}
.wide{grid-column:span 2}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.chips span{background:${c.cont};border-radius:999px;padding:6px 12px;font-size:12.5px}
.menu{position:absolute;right:30px;top:96px;width:300px;background:${c.card};border:1px solid ${c.outVar};border-radius:22px;padding:16px 18px;box-shadow:0 8px 24px rgba(0,0,0,.12);font-size:13.5px}
.menu div{display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid ${c.cont}}.menu div:last-child{border:0;color:#b3261e}
.list{background:${c.card};border-radius:22px;padding:10px 14px;border:1px solid ${c.outVar}}
.row{display:flex;justify-content:space-between;padding:12px 10px;border-radius:12px;font-size:14px}.row:nth-child(odd){background:${c.low}}.row a{color:${c.primary};font-weight:600}
.hub{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.hub .t{height:150px;text-align:center;padding-top:28px}.hub .t .ico{width:52px;height:52px;border-radius:16px;background:${c.pc};margin:0 auto}
`
const icons = '<span class="on"><i class="ic"></i></span><span><i class="ic c"></i></span><span><i class="ic"></i></span><span><i class="ic c"></i></span><span><i class="ic"></i></span>'
const top = (tab) => `<div class="top"><div class="pill brand"><div class="mark"><i></i></div><div><b>Daybook</b><small>Branch 12 · Riverside</small></div></div>
<div class="pill tabs">${['Home', 'Store', 'Stock', 'People', 'Settings', 'Reports'].map((t) => `<span class="tab${t === tab ? ' on' : ''}">${t}</span>`).join('')}</div>
<div class="pill"><span class="dot"></span><span style="font-size:13.5px">Open</span><i class="ic c"></i><i class="ic"></i></div>
<div class="pill user"><span class="av">AL</span><div><b>Alex Lee</b><small>Day 14 Mar</small></div></div></div>`
const page = (c, tab, inner, extra = '') => `<html><head><style>${css(c)}</style></head><body><div class="frame">${top(tab)}<div class="body"><div class="rail">${icons}</div><div class="main">${inner}</div></div></div>${extra}</body></html>`

const home = `<h1>Home</h1><div class="strip"><span>Branch <b>12</b> Riverside</span><span>Day <b>14 Mar</b></span><span>Steps <b>2 / 4</b></span><div class="bar"><i></i></div></div>
<div class="grid">
<div class="t hero"><small>Next step</small><div class="big">3</div><b>Close shift</b><em>Check the counts, then confirm</em><br><span class="go">Start step →</span></div>
<div class="t done"><small>Receive stock</small><span class="n">1</span><b>Received</b><em>done</em></div>
<div class="t done"><small>Open shift</small><span class="n">2</span><b>Opened</b><em>done</em></div>
<div class="t next"><small>Close shift</small><span class="n">3</span><b>Close</b><em>next</em></div>
<div class="t"><small>Send sales</small><span class="n">4</span><b>Send</b><em>not yet</em></div>
<div class="t stat tc"><small>Items</small><div class="v">1,482</div><em>in this branch</em></div>
<div class="t stat"><small>Orders</small><div class="v">356</div><em>today</em></div>
<div class="t stat wide"><small>Quick reports</small><div class="chips"><span>Shift totals</span><span>Voids</span><span>Hourly sales</span><span>Stock gaps</span><span>Cash count</span></div></div>
<div class="t stat"><small>Devices</small><div class="v">4</div><em>tills online</em></div>
<div class="t stat wide"><small>Tills</small><div class="chips"><span>Till 1 · open</span><span>Till 2 · open</span><span>Till 3 · open</span><span>Self checkout · open</span></div></div>
<div class="t stat"><small>People</small><div class="v">9</div><em>on shift</em></div>
<div class="t stat"><small>Stock gaps</small><div class="v">12</div><em>to recount</em></div>
</div>`
const before = `<html><head><style>body{font-family:Tahoma,DejaVu Sans,sans-serif;background:#d4d0c8;margin:0;font-size:13px}
.h{background:#0a246a;color:#fff;padding:6px 10px;font-weight:bold}.m{background:#ece9d8;padding:4px 8px;border-bottom:1px solid #999}
.m span{margin-right:18px}.w{display:flex}.l{width:220px;background:#fff;border-right:1px solid #999;min-height:700px;padding:8px}
.l div{padding:4px 0;color:#00c;text-decoration:underline}.c{padding:14px}table{border-collapse:collapse;background:#fff}td,th{border:1px solid #999;padding:5px 9px}
th{background:#ece9d8}</style></head><body><div class="h">Daybook - Back Office</div><div class="m"><span>File</span><span>Store</span><span>Stock</span><span>People</span><span>Settings</span><span>Reports</span><span>Help</span></div>
<div class="w"><div class="l">${['Receive stock', 'Open shift', 'Close shift', 'Send sales', 'Items', 'Orders', 'Devices', 'Shift totals', 'Voids', 'Hourly sales', 'Stock gaps', 'Cash count'].map((x) => `<div>${x}</div>`).join('')}</div>
<div class="c"><b>Daily status</b><br><br><table><tr><th>Step</th><th>Status</th><th>Time</th></tr>${[['Receive stock', 'Done', '07:10'], ['Open shift', 'Done', '08:00'], ['Close shift', 'Pending', ''], ['Send sales', 'Pending', '']].map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>
<br><table><tr><th>Branch</th><th>Day</th><th>Items</th><th>Orders</th></tr><tr><td>12</td><td>14/03</td><td>1482</td><td>356</td></tr></table></div></div></body></html>`
const reports = `<h1>Reports</h1><div class="list">${['Shift totals', 'Voided orders', 'Hourly sales', 'Stock gaps', 'Cash count', 'Department sales', 'Item sales', 'Device status', 'Price changes'].map((r) => `<div class="row"><span>${r.toLowerCase().replace(/ /g, '_')}</span><a>${r}</a></div>`).join('')}</div>`
const hub = `<h1>Store</h1><div class="hub">${[['Receive stock', 'done'], ['Open shift', 'done'], ['Device status', ''], ['Send sales', ''], ['Journal viewer', ''], ['Close shift', 'next']].map(([n, k]) => `<div class="t ${k}"><div class="ico"></div><b>${n}</b></div>`).join('')}</div>`
const signin = (c) => `<html><head><style>${css(c)} .s{display:flex;gap:14px;justify-content:center;align-items:center;height:100vh}
.a{width:330px;height:300px;border-radius:28px;background:${c.hero};color:#fff;padding:28px;display:flex;flex-direction:column;justify-content:space-between}.a b{font-size:30px}
.f{width:470px;height:300px;border-radius:28px;background:${c.card};border:1px solid ${c.outVar};padding:28px}.in{height:44px;border:1.5px solid ${c.outline};border-radius:12px;margin:8px 0 16px}
.btn{float:right;background:${c.primary};color:#fff;border-radius:999px;padding:10px 24px;font-weight:600}</style></head><body><div class="s"><div class="a"><div class="mark"><i></i></div><div><b>Daybook</b><br><small>Branch 12 · Riverside</small></div></div>
<div class="f"><b style="font-size:20px">Sign in</b><br><br><small>User</small><div class="in"></div><small>Password</small><div class="in"></div><span class="btn">Sign in</span></div></div></body></html>`
const mobile = (c) => `<html><head><style>${css(c)} .frame{margin:0;border-radius:0;border:0;padding:14px}.top{flex-wrap:wrap}.tabs{display:none}.grid{grid-template-columns:1fr 1fr;grid-auto-rows:112px}.wide{grid-column:span 2}.rail{display:none}</style></head>
<body><div class="frame"><div class="top"><div class="pill brand" style="flex:1"><div class="mark"><i></i></div><div><b>Daybook</b><small>Branch 12</small></div></div><span class="av">AL</span></div><div class="main" style="margin-top:14px">${home.replace('<div class="bar"><i></i></div>', '').replace(/<span>Branch <b>12<\/b> Riverside<\/span>/, '')}</div></div></body></html>`
// a second app for the "new platform" section: a till (checkout) screen
const till = (menu) => `<html><head><style>${css(LIGHT)} .w{display:grid;grid-template-columns:1.25fr 1fr;gap:14px;height:100vh;padding:16px}
.p{background:${LIGHT.card};border:1px solid ${LIGHT.outVar};border-radius:24px;padding:18px}.k{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.k span{height:74px;border-radius:18px;background:${LIGHT.cont};display:grid;place-items:center;font-size:14px;font-weight:600}.k span.p1{background:${LIGHT.pc};color:${LIGHT.onPc}}.pay{margin-top:12px;height:84px;border-radius:22px;background:${LIGHT.primary};color:#fff;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700}
.it{display:flex;justify-content:space-between;padding:12px 6px;border-bottom:1px solid ${LIGHT.cont};font-size:15px}.tot{font-size:40px;font-weight:800;text-align:right;margin-top:24px}
.ov{position:fixed;inset:0;background:rgba(25,29,22,.45);display:grid;place-items:center}.dlg{width:560px;background:${LIGHT.card};border-radius:28px;padding:24px}.dlg .k span{height:84px}</style></head>
<body><div class="w"><div class="p"><b style="font-size:18px">Till 3 · Order 2041</b>${[['Oat milk 1 L', '2.40'], ['Sourdough loaf', '4.10'], ['Apples 1 kg', '3.25'], ['Coffee beans', '9.80']].map(([a, b]) => `<div class="it"><span>${a}</span><b>${b}</b></div>`).join('')}<div class="tot">19.55</div></div>
<div class="p"><div class="k">${['Price check', 'Discount', 'Find item', 'Hold', 'Return', 'Member', 'Void line', 'Qty', 'Notes'].map((x, i) => `<span class="${i < 3 ? 'p1' : ''}">${x}</span>`).join('')}</div><div class="pay">Pay · 19.55</div></div></div>
${menu ? `<div class="ov"><div class="dlg"><b style="font-size:20px">Main menu</b><br><br><div class="k">${['Open till', 'Close till', 'Print totals', 'Reprint', 'Training', 'Sign out'].map((x, i) => `<span class="${i === 0 ? 'p1' : ''}">${x}</span>`).join('')}</div></div></div>` : ''}</body></html>`

const SHOTS = [
  ['before.png', 1440, 735, before],
  ['home.png', 1440, 735, page(LIGHT, 'Home', home)],
  ['home-dark.png', 1440, 735, page(DARK, 'Home', home)],
  ['menu.png', 1280, 520, page(LIGHT, 'Home', home, `<div class="menu"><b>Alex Lee</b><br><small>Supervisor</small><br><br><div><span>Branch</span><b>12 Riverside</b></div><div><span>Day</span><b>14 Mar</b></div><div><span>Night theme</span><b>Off</b></div><div><span>Sign out</span></div></div>`)],
  ['reports.png', 1440, 735, page(LIGHT, 'Reports', reports)],
  ['store.png', 1440, 735, page(LIGHT, 'Store', hub)],
  ['signin.png', 1440, 735, signin(LIGHT)],
  ['mobile.png', 390, 800, mobile(LIGHT)],
  ['till-menu.png', 1024, 768, till(true)],
  ['till.png', 1024, 768, till(false)],
]
const browser = await launch()
for (const [file, w, h, html] of SHOTS) {
  const p = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })
  await p.setContent(html)
  await p.screenshot({ path: join(OUT, file) })
  await p.close()
  console.log('shot', file)
}
await browser.close()
