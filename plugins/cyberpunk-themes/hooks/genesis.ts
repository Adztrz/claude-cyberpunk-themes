// Genesis. Two hands reaching for each other across the dark, drawn in halftone dots.
// The hands are a dot map sampled from a reference picture (the old fresco pose): each digit is how big that dot is.
// A wave of light keeps running out of the gap between the fingertips through both hands, the hands ease closer
// and apart, and a small spark ticks in the gap. A thin circle frames them. Below, quiet instrument panels:
// a terminal log, a timestamped list and a dot plot of a slow signal, all in grey on black.

import { HEIGHT, WIDTH, grain, hash, rect, specks, square, svgRoot } from './kit'

/** Dot pitch of the hand map, in scene pixels. */
const PITCH = 8
/** The map's first row sits this many rows down the scene. */
const ROW0 = 19
/** Columns left of this belong to the left hand. */
const SPLIT = 104
/** The gap between the fingertips, where the light comes from. */
const SPARK_X = 834
const SPARK_Y = 404
/** Dot diameter for each level in the map. */
const SIZES = [0, 1.7, 2.6, 3.5, 4.4, 5.4, 6.6]
const INK = '#eceef0'
const DIM = '#8d9196'
const BANDS = 9

const HANDS = `
........................111111
.....................112334434444..21111
..................12223445555555554443333321
................1134444455555555555555555553211
...............123444455555555555555666666554431
...........1112344444555555555555556656666666654322232111
.......1111223444444455555555555555666666666666656666543322211111
...112222223344444444555555555555556666666666666666666555555444432
11223333333444444444455555555555555566666666666666666666666666665431
223333333444444444444555555555555555656666666666666666666666666666642
2333333334444444444444555555555555556566666666666666666666666666666531
2333333334444444333333333..4455555566666666666666666666666666666666641
2333333334444433222223222....455555666666666666666666666666666666666531
2333333334443322222334443.....455555656666666666666666666666666666666421
33333333444332223344445544....24555555666666666666666666666666666666664331111
33333333444322224444444444....23555565666666666666666666666666666666666653332221.................................................................................................................1112222
3333333344322223444333334544.22245566656666666666666666666666666666666666555444311.............................................................................................................123333333
3333333343322334433222344554.222455566666666666666665445566666666666666666666665421.................................................................................................12222222222344444444
333333333322444322222345444..1113556656666666666666532335666656666666666666666665431......................................................................................111111111134444444444444444444
3333333332234322223444544....11124566666666666666665422456664456666666666666666666531...................................................................................12344444444445555555444444444444
33333333222332222344444......111135666666666666666654323444432344555445666666666666531..........................................................................122.....34555555555555555555444444444444
33333322122221223444322..........24566666666666666665422222222222232223455566666666642.......................................................................1234555555555555555555555555555444444444444
33333321122212222222221..........135666666666666666665321211222111111112222344566666531....................................................................124556666666665555555555555555555444444444444
33333221222222221111111..........1245666666666666666664211111111111111111122334666666421...............................................................1222346666666666666555555555555555555444444444444
33322211222222211111111..........1124556666666666666665322111111221111112222223566666642.......................................1122332222221111122222223556666666666666666555555555555555555444444444444
3332222122222111111111.............113566666666666666665431112222221111222222223566666531................................111.124556555666655555555555555666666666666666666665555555555555555444444444444
332222222222111111111................13444555566666666665421122222111222222222223566666421..............................13333346666666666666666666666666666666666666666666665555555544555555444444444444
22222221111111111111.1.................112444445666666666643222222211222222232222356666641...........................11246666666666666666666666666666666666666666666666666665555544434455555544444444444
211111111111111111..11...................11111124666666666665422222112343222332222356666521.........................255666666666666666666666666666666666666666666666666666665555432223455555544444444444
11111111111111111...1..........................12344566666666544322111333223443222234666631........................1466666666666665555666666666666666666554456666666666666665554311113455555544444444444
1111111111111111..................................113456666666654321111222235543211125666531.......................1356666666665543233455666666666666665322356666666666666665554211112345555444444444444
111111111111111.....................................12356666666665311..1122355432111135666421......................1235666544332221111122344334666666665223566666666666665555554211111234555444444444444
11111111111111.......................................1235666666666421...122245531111124566541.......................113443221111111111..1122113566665565444566666666666665555543211111234544444444444443
111111111111...........................................135566666665321..122235531111..1355542.................................................1455554455566666666665566655555542222222234444444444444443
11111111111.............................................12356666666531...12235542221...11111...................................................123332344566666666654456655554422222222224444434332333333
1111111111...............................................1245666666642...12234554222...........................................................113433344566666666533.55655543322222222223333333222223333
1111111...................................................124665666653....12335653331...........................................................25554456666666555322.45555432222222222222222222222122333
1111......................................................125665566663....24434653442.........................................................1246665566666665433222.....3322222222222222212222222222333
..........................................................135665456652....24423554452........................................................2345666666666544322111......2222222222222222111111112223333
...........................................................25664345531....133235655531....................................................1224566666666554322332211......2222222222222221111111111223333
...........................................................1465312221.....123234654321...................................................24556666666665332223454321......2222222222233311.........111122
...........................................................12321..11.......1111233321...................................................146666666666643212345565432.....1222112222234321..............1
............................................................................111111211...................................................25666666666653222345566654344...222212222233321
........................................................................................................................................256666666665423443345666555555444322222233221
........................................................................................................................................1456666666533456532245666655555554443333321
.........................................................................................................................................24566655433356653223565555555555555444321
.........................................................................................................................................124665322345665421124544555555555543221
..........................................................................................................................................136653224666542111345433.....3333211
..........................................................................................................................................136664235666422112456542.....1111
..........................................................................................................................................256664336665321113555532
..........................................................................................................................................25666434666532112454432
..........................................................................................................................................256654356666421.2453322
..........................................................................................................................................25654335666641..2553322
..........................................................................................................................................25654346655421..255443
..........................................................................................................................................2566545665421...256654
..........................................................................................................................................146665566552....256654
..........................................................................................................................................136666666652....256665
`

/**
 * The hands as halftone: runs of equal dots on each row become one dashed line with round caps, so a whole run of
 * dots costs one short path command. Dots are grouped by hand, by level and by distance band from the gap,
 * so each band can light up in turn.
 */
function hands(): string {
  const rows = HANDS.split('\n').slice(1, -1)
  const paths = new Map<string, string>()
  rows.forEach((line, r) => {
    const y = (ROW0 + r) * PITCH + PITCH / 2
    let c = 0
    while (c < line.length) {
      const level = Number(line[c])
      if (!(level > 0)) {
        c += 1
        continue
      }
      let end = c
      while (end + 1 < line.length && line[end + 1] === line[c] && (end + 1 < SPLIT) === (c < SPLIT)) end += 1
      // Break long runs at band edges so each piece joins the right band.
      let start = c
      while (start <= end) {
        const x0 = start * PITCH + PITCH / 2
        const band = Math.min(BANDS - 1, Math.floor(Math.hypot(x0 - SPARK_X, (y - SPARK_Y) * 1.6) / 95))
        let stop = start
        while (stop + 1 <= end && Math.min(BANDS - 1, Math.floor(Math.hypot((stop + 1) * PITCH + PITCH / 2 - SPARK_X, (y - SPARK_Y) * 1.6) / 95)) === band) stop += 1
        const side = start < SPLIT ? 'L' : 'R'
        const key = `${side}${level}${band}`
        paths.set(key, (paths.get(key) ?? '') + `M${x0} ${y}h${(stop - start) * PITCH + 0.01}`)
        start = stop + 1
      }
      c = end + 1
    }
  })
  const side = (s: string) => {
    let out = ''
    for (let band = 0; band < BANDS; band += 1) {
      let dots = ''
      for (let level = 1; level < SIZES.length; level += 1) {
        const d = paths.get(`${s}${level}${band}`)
        if (d !== undefined) dots += `<path d="${d}" stroke-width="${SIZES[level]}" stroke-opacity="${(0.45 + level * 0.09).toFixed(2)}"/>`
      }
      if (dots !== '') out += `<g class="wave" style="animation-delay:-${((BANDS - band) * 0.42).toFixed(2)}s">${dots}</g>`
    }
    return out
  }
  const attrs = `fill="none" stroke="${INK}" stroke-linecap="round" stroke-dasharray="0 ${PITCH}"`
  return `<g class="reachL"><g ${attrs}>${side('L')}</g></g><g class="reachR"><g ${attrs}>${side('R')}</g></g>`
}

/** The spark in the gap: a few dots that flare in turn, and a faint halo. */
function spark(): string {
  let d = ''
  for (let i = 0; i < 14; i += 1) {
    const a = hash(i, 301) * Math.PI * 2
    const r = 4 + hash(i, 302) * 22
    d += square(Math.round(SPARK_X + Math.cos(a) * r), Math.round(SPARK_Y + Math.sin(a) * r * 0.6), hash(i, 303) < 0.3 ? 3 : 2)
  }
  return `<circle class="halo" cx="${SPARK_X}" cy="${SPARK_Y}" r="70" fill="url(#halo)"/><path class="flare" d="${d}" fill="${INK}"/>` +
    `<path class="flare2" d="${square(SPARK_X - 2, SPARK_Y - 2, 4)}" fill="#ffffff"/>`
}

/** The big thin circle behind the hands, with one tick riding around it. */
function ring(): string {
  const cx = 765
  const cy = 411
  const r = 566
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-opacity="0.38" stroke-width="1.2"/>` +
    `<g class="orbit" style="transform-origin:${cx}px ${cy}px"><path d="${rect(cx - 1, cy - r - 6, 2, 12)}" fill="${INK}" fill-opacity="0.8"/></g>`
}

/** Corner brackets of a scanner reticle, with a blinking centre dot. */
function reticle(x: number, y: number, size: number): string {
  const arm = 9
  const c = (cx: number, cy: number, dx: number, dy: number) => `M${cx} ${cy}h${dx * arm}v1.4h${-dx * arm}zM${cx} ${cy}v${dy * arm}h1.4v${-dy * arm}z`
  return `<path d="${c(x, y, 1, 1)}${c(x + size, y, -1, 1)}${c(x, y + size, 1, -1)}${c(x + size, y + size, -1, -1)}" fill="${INK}" fill-opacity="0.75"/>` +
    `<path class="beacon" d="${square(x + size / 2 - 1.5, y + size / 2 - 1.5, 3)}" fill="${INK}"/>`
}

const hex = (seed: number, n: number) => Array.from({ length: n }, (_, i) => '0123456789ABCDEF'[Math.floor(hash(seed, i) * 16)]).join('')

/** A terminal log: header lines, then rows of hex that scroll up inside a clip. */
function terminal(x: number, y: number, w: number, h: number): string {
  let lines = ''
  for (let k = 0; k < 40; k += 1) {
    const ly = y + 34 + k * 11
    const n = k % 20
    const text = n % 9 === 0 ? `0x${hex(n, 4)}  sync ${String(Math.floor(hash(n, 3) * 90) + 10)}.${Math.floor(hash(n, 4) * 9)} ok` : `${hex(n, 2)} ${hex(n + 50, 2)} ${hex(n + 90, 2)} ${hex(n + 130, 2)}  ${hex(n + 170, 2)} ${hex(n + 210, 2)} ${hex(n + 250, 2)} ${hex(n + 290, 2)}`
    lines += `<text x="${x}" y="${ly}">${text}</text>`
  }
  return `<defs><clipPath id="termclip"><rect x="${x - 4}" y="${y + 24}" width="${w}" height="${h - 24}"/></clipPath></defs>` +
    `<g fill="${DIM}" style="font-size:9px">` +
    `<text x="${x}" y="${y + 8}" fill="${INK}" fill-opacity="0.8">SESSION / link.genesis.local</text><text x="${x}" y="${y + 19}">BUILD 2026.11.28   NODE 07</text>` +
    `<g clip-path="url(#termclip)"><g class="scroll">${lines}</g></g></g>`
}

/** A timestamped list of events, one line lighting up at a time. */
function eventLog(x: number, y: number): string {
  const words = ['handshake', 'signal found', 'phase lock', 'sync', 'packet in', 'echo', 'contact', 'packet out', 'listen', 'carrier up', 'drift ok', 'hold']
  let rows = ''
  for (let k = 0; k < 12; k += 1) {
    const ly = y + k * 13
    const time = `01:${String(10 + k * 3).padStart(2, '0')}:${String(Math.floor(hash(k, 77) * 60)).padStart(2, '0')}.${hex(k + 300, 3)}`
    rows += `<g class="tick" style="animation-delay:-${(k * 0.75).toFixed(2)}s"><text x="${x}" y="${ly}">28/11/2026  ${time}</text><text x="${x + 168}" y="${ly}">${String(k + 4).padStart(2, '0')}  ${words[k]}</text></g>`
  }
  let dots = ''
  for (let k = 0; k < 18; k += 1) dots += square(x + 120 + (k % 6) * 6, y + 166 + Math.floor(k / 6) * 6, 3)
  return `<g fill="${DIM}" style="font-size:9px">${rows}<text x="${x}" y="${y + 172}" fill="${INK}" fill-opacity="0.7">LINK STABLE</text></g><path class="beacon" d="${dots}" fill="${DIM}"/>`
}

/** A dot plot of a slow signal: a grid, and three noisy waves of dots sliding left forever. */
function plot(x: number, y: number, w: number, h: number): string {
  let grid = ''
  for (let gx = x; gx <= x + w; gx += 24) grid += rect(gx, y, 1, h)
  for (let gy = y; gy <= y + h; gy += 24) grid += rect(x, gy, w, 1)
  const period = 240
  let dots = ''
  for (let layer = 0; layer < 3; layer += 1) {
    for (let px = 0; px < period * 2 + w; px += 4) {
      const t = (px / period) * Math.PI * 2
      const base = y + h * 0.55 + Math.sin(t + layer * 0.9) * h * (0.16 - layer * 0.03) + Math.sin(t * 2 + layer) * h * 0.06
      for (let k = 0; k < 2; k += 1) {
        const jitter = (hash(px * 3 + k, 400 + layer) - 0.5) * (18 + layer * 10)
        dots += square(x + px, Math.round(base + jitter), 1.4)
      }
    }
  }
  return `<defs><clipPath id="plotclip"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs>` +
    `<path d="${grid}" fill="${INK}" fill-opacity="0.08"/>` +
    `<g clip-path="url(#plotclip)"><g class="slide"><path d="${dots}" fill="${INK}" fill-opacity="0.55"/></g></g>` +
    `<path d="${rect(x, y, w, 1)}${rect(x, y + h, w, 1)}" fill="${INK}" fill-opacity="0.3"/>`
}

export function genesisSvg(): string {
  const style = `
text{font-weight:400}
.reachL{animation:reachL 14s ease-in-out infinite alternate}
.reachR{animation:reachR 14s ease-in-out infinite alternate}
.wave{animation:wave 3.8s ease-in-out infinite}
.halo{animation:halo 3.8s ease-in-out infinite}
.flare{animation:flare 3.8s steps(1) infinite}
.flare2{animation:halo 1.9s ease-in-out infinite}
.orbit{animation:orbit 80s linear infinite}
.scroll{animation:scroll 40s linear infinite}
.tick{opacity:.55;animation:tick 9s steps(1) infinite}
.slide{animation:slide 12s linear infinite}
@keyframes reachL{from{transform:translateX(-10px)}to{transform:translateX(8px)}}
@keyframes reachR{from{transform:translateX(10px)}to{transform:translateX(-8px)}}
@keyframes wave{0%,100%{opacity:.62}18%{opacity:1}40%{opacity:.62}}
@keyframes halo{0%,100%{opacity:.35}50%{opacity:1}}
@keyframes flare{0%{opacity:1}35%{opacity:.25}70%{opacity:.7}}
@keyframes orbit{to{transform:rotate(360deg)}}
@keyframes scroll{from{transform:translateY(0)}to{transform:translateY(-${20 * 11}px)}}
@keyframes tick{0%{opacity:1}9%,100%{opacity:.55}}
@keyframes slide{from{transform:translateX(0)}to{transform:translateX(-480px)}}`

  const defs = `
<radialGradient id="vignette" cx="0.5" cy="0.42" r="0.75"><stop offset="0" stop-color="#0c0d0f"/><stop offset="1" stop-color="#000000"/></radialGradient>
<radialGradient id="halo" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffffff" stop-opacity="0.32"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
${grain('#ffffff', 0.03, 0.12)}`

  const body = `
<rect width="${WIDTH}" height="${HEIGHT}" fill="url(#vignette)"/>
${specks(800, 420, 780, 380, 70, 31, '#cfd3d8')}
${ring()}
${hands()}
${spark()}
${reticle(282, 612, 40)}
${terminal(44, 600, 230, 250)}
${eventLog(1040, 640)}
${plot(1344, 664, 228, 150)}
<rect width="${WIDTH}" height="${HEIGHT}" fill="url(#grain)"/>`

  return svgRoot(style, defs, body)
}
