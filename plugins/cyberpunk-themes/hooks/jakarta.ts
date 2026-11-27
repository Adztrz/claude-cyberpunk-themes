// Jakarta Rain. The city just after a downpour, in sodium orange and wet teal.
// The sky is still heavy and lit orange from below. Far towers and a lone obelisk stand behind an elevated
// toll road full of headlights. Shophouses with rolling shutters, AC boxes and neon signs line the street, cables
// sag between the poles and still drip. On the wet road every light has a long reflection, and scooters stream
// past in both directions with their headlights on.
// The mascots sit at a warung tent on the right: one in a teal raincoat, one in an ojek helmet with a hot bowl.

import { HEIGHT, PAIR_LEFT, PAIR_RIGHT, WIDTH, figure, grain, hash, rain, rect, specks, sprite, square, svgRoot } from './kit'

const ORANGE = '#ff9a4a'
const SODIUM = '#ffb35c'
const TEAL = '#4fd8c8'
const HAZE = '#ff8a3d'
const DECK = 560
const CURB = 800
const ROAD = 830
const LANE_A = 896
const LANE_B = 972

/** Low rain clouds: stacked pixel bands, lit orange along their bellies by the city, drifting slowly. */
function clouds(): string {
  let dark = ''
  let lit = ''
  for (let band = 0; band < 3; band += 1) {
    const top = 40 + band * 70
    let x = -100
    let i = 0
    while (x < WIDTH + 100) {
      const w = 80 + Math.floor(hash(band + 40, i) * 180)
      const h = 24 + Math.floor(hash(band + 41, i) * 40)
      const y = top + Math.floor(hash(band + 42, i) * 30)
      dark += rect(x, y, w, h)
      if (hash(band + 43, i) < 0.6) lit += rect(x + 8, y + h, w - 16, 3)
      x += w - 20
      i += 1
    }
  }
  return `<g class="drift"><path d="${dark}" fill="#0b1a20" fill-opacity="0.8"/><path d="${lit}" fill="${HAZE}" fill-opacity="0.22"/></g>`
}

/** A hazy moon breaking through, low and orange-tinged. */
function moon(cx: number, cy: number, r: number): string {
  let d = ''
  for (let y = -r; y < r; y += 4) {
    const half = Math.round(Math.sqrt(r * r - (y + 2) * (y + 2)))
    d += rect(cx - half, cy + y, half * 2, 4)
  }
  return `<circle class="glow" cx="${cx}" cy="${cy}" r="${r * 3}" fill="url(#moonglow)"/><path d="${d}" fill="#f4dcc0" fill-opacity="0.85"/>` +
    `<path d="${rect(cx - r - 20, cy + 6, r * 2 + 50, 8)}${rect(cx - r + 10, cy + 18, r * 2 - 10, 6)}" fill="#0b1a20" fill-opacity="0.85"/>`
}

/** The far skyline: towers with sparse lit windows, a needle with a red beacon, and an obelisk with a gold flame. */
function skyline(): string {
  let towers = ''
  let teal = ''
  let warm = ''
  let x = 0
  let i = 0
  while (x < WIDTH) {
    const w = 36 + Math.floor(hash(i, 71) * 60)
    const edge = x < 360 || x > 1180
    const h = Math.round((edge ? 150 : 90) + hash(i, 72) * (edge ? 190 : 110))
    towers += rect(x, DECK - h, w - 4, h)
    for (let wy = DECK - h + 10; wy < DECK - 6; wy += 12) {
      for (let wx = x + 5; wx < x + w - 10; wx += 9) {
        const roll = hash(wx, wy)
        if (roll < 0.06) teal += square(wx, wy, 3)
        else if (roll < 0.11) warm += square(wx, wy, 3)
      }
    }
    x += w
    i += 1
  }
  // A thin needle tower on the right.
  const needle = rect(1376, 210, 6, DECK - 210) + rect(1366, 300, 26, 10) + rect(1360, 330, 38, 8)
  // An obelisk with a cup at its foot and a gold flame on top, far off on the left.
  const ox = 196
  const obelisk = `M${ox - 9} ${DECK}L${ox - 5} 330L${ox + 5} 330L${ox + 9} ${DECK}Z` + `M${ox - 46} 520h92l-14 14h-64z` + rect(ox - 6, 322, 12, 8)
  return `<path d="${towers}${needle}" fill="#0c1c23"/><path d="${obelisk}" fill="#0f232b"/>` +
    `<path d="${teal}" fill="${TEAL}" fill-opacity="0.45"/><path d="${warm}" fill="${SODIUM}" fill-opacity="0.45"/>` +
    `<circle class="glow" cx="${ox}" cy="312" r="26" fill="url(#flameglow)"/><path class="tip" d="${rect(ox - 5, 304, 10, 14)}${rect(ox - 2, 298, 4, 6)}" fill="#ffc65c"/>` +
    `<path class="beacon" d="${square(1376, 202, 6)}" fill="#ff4d5e"/>`
}

/** The elevated toll road: a deck on pillars, sodium lamps along it and two streams of car lights. */
function flyover(): string {
  let pillars = ''
  for (let x = 90; x < WIDTH; x += 260) pillars += rect(x, DECK + 16, 18, CURB - DECK - 16)
  let lamps = ''
  let heads = ''
  for (let x = 40; x < WIDTH; x += 150) {
    lamps += rect(x, DECK - 26, 2, 26) + rect(x, DECK - 28, 10, 3)
    heads += rect(x + 5, DECK - 26, 5, 3)
  }
  let white = ''
  let red = ''
  for (let copy = 0; copy < 2; copy += 1) {
    for (let k = 0; k < 34; k += 1) {
      const wx = Math.round(copy * WIDTH + hash(k, 81) * WIDTH)
      const rx = Math.round(copy * WIDTH + hash(k, 82) * WIDTH)
      white += rect(wx, DECK - 7, 4, 3) + rect(wx + 10, DECK - 7, 4, 3)
      red += rect(rx, DECK - 4, 3, 2) + rect(rx + 9, DECK - 4, 3, 2)
    }
  }
  return `<path d="${pillars}" fill="#0b181d"/>` +
    `<path d="${rect(0, DECK, WIDTH, 16)}" fill="#122329"/><path d="${rect(0, DECK - 10, WIDTH, 3)}" fill="#18303a"/>` +
    `<rect y="${DECK + 16}" width="${WIDTH}" height="40" fill="url(#underglow)"/>` +
    `<path d="${lamps}" fill="#18303a"/><path class="glow" d="${heads}" fill="${SODIUM}"/>` +
    `<g class="streamL"><path d="${white}" fill="#fff1d0" fill-opacity="0.85"/></g><g class="streamR"><path d="${red}" fill="#ff4d4d" fill-opacity="0.8"/></g>`
}

/** Trees between the shophouses, dark against the road glow: a few round crowns and a couple of palms. */
function trees(): string {
  let d = ''
  const crown = (cx: number, top: number, r: number) => {
    for (let y = 0; y < r * 2; y += 6) {
      const half = Math.round(Math.sqrt(r * r - (y - r) * (y - r)) + hash(cx, y) * 10)
      d += rect(cx - half, top + y, half * 2, 6)
    }
    d += rect(cx - 4, top + r * 2 - 4, 8, CURB - top - r * 2 + 4)
  }
  crown(470, 650, 50)
  crown(600, 676, 38)
  crown(880, 660, 46)
  crown(1000, 684, 34)
  const palm = (x: number, top: number) => {
    d += rect(x, top, 6, CURB - top)
    for (let k = 0; k < 5; k += 1) d += rect(x - 30 + k * 4, top - 4 + Math.abs(k - 2) * 3, 10, 4) + rect(x + 6 + k * 4, top - 4 + k * 3, 10, 4)
  }
  palm(730, 600)
  palm(1130, 630)
  return `<path d="${d}" fill="#081419"/>`
}

/** A row of shophouses: two floors, rolling shutters below, windows and AC boxes above, one shop still open. */
function ruko(left: number, count: number, seed: number, open: number): string {
  let walls = ''
  let shutters = ''
  let lines = ''
  let lit = ''
  let ac = ''
  let warm = ''
  for (let i = 0; i < count; i += 1) {
    const x = left + i * 92
    const top = 610 + Math.floor(hash(seed, i) * 3) * 12
    walls += rect(x, top, 88, CURB - top)
    walls += rect(x - 2, top - 6, 92, 6)
    if (i === open) {
      warm += rect(x + 8, CURB - 74, 72, 74)
    } else {
      shutters += rect(x + 8, CURB - 74, 72, 74)
      for (let y = CURB - 70; y < CURB; y += 5) lines += rect(x + 8, y, 72, 1)
    }
    for (let k = 0; k < 2; k += 1) {
      const wx = x + 10 + k * 40
      const wy = top + 24
      if (hash(seed + 1, i * 2 + k) < 0.45) lit += rect(wx, wy, 28, 34)
      else shutters += rect(wx, wy, 28, 34)
      if (hash(seed + 2, i * 2 + k) < 0.6) ac += rect(wx + 4, wy + 40, 20, 12)
    }
  }
  return `<path d="${walls}" fill="#0e1d23"/><path d="${shutters}" fill="#14262d"/><path d="${lines}" fill="#0a161b"/>` +
    `<path d="${ac}" fill="#1c3038"/><path d="${lit}" fill="${SODIUM}" fill-opacity="0.32"/><path class="glow" d="${warm}" fill="${SODIUM}" fill-opacity="0.5"/>`
}

/** A neon sign: a dark plate, tube lettering, a soft glow and a reflection streak on the wet road below. */
function sign(x: number, y: number, word: string, colour: string, flicker: string, size = 15): string {
  const w = Math.round(word.length * size * 0.66 + 18)
  const h = size + 14
  return `<ellipse class="glow" cx="${x + w / 2}" cy="${y + h / 2}" rx="${w}" ry="${h * 1.6}" fill="${colour}" fill-opacity="0.07"/>` +
    `<g class="${flicker}"><path d="${rect(x, y, w, h)}" fill="#081217" stroke="${colour}" stroke-width="2" stroke-opacity="0.85"/>` +
    `<text x="${x + w / 2}" y="${y + h / 2 + size * 0.36}" text-anchor="middle" fill="${colour}" style="font-size:${size}px;letter-spacing:1px">${word}</text></g>` +
    reflection(x + w / 2, w * 0.6, colour, 0.22)
}

/** A long broken reflection on the wet asphalt under a light, shimmering. */
function reflection(cx: number, width: number, colour: string, strength: number): string {
  let d = ''
  for (let y = ROAD + 4; y < HEIGHT; y += 7) {
    const spread = width * (0.5 + ((y - ROAD) / (HEIGHT - ROAD)) * 0.7)
    const w = Math.round(spread * (0.4 + hash(Math.round(cx), y) * 0.6))
    d += rect(Math.round(cx - w / 2 + (hash(y, Math.round(cx)) - 0.5) * 12), y, w, 3)
  }
  return `<path class="ripple" style="animation-delay:-${(hash(Math.round(cx), 5) * 6).toFixed(1)}s" d="${d}" fill="${colour}" fill-opacity="${strength}"/>`
}

/** A tall sodium street lamp with a curved arm, a cone of orange light and its reflection. */
function streetLamp(x: number, facing: 1 | -1): string {
  const head = x + facing * 46
  const pole = rect(x - 3, 470, 6, CURB - 470) + (facing === 1 ? rect(x, 470, 48, 5) : rect(x - 48, 470, 48, 5))
  return `<path d="M${head - 10} 478L${head - 120} ${CURB + 20}L${head + 120} ${CURB + 20}L${head + 10} 478Z" fill="url(#cone)"/>` +
    `<path d="${pole}" fill="#14262d"/><path d="${rect(head - 10, 474, 20, 6)}" fill="${SODIUM}"/>` +
    `<circle class="glow" cx="${head}" cy="480" r="40" fill="url(#lampglow)"/>` + reflection(head, 70, SODIUM, 0.28)
}

/** Sagging cables between two poles, a tangle on the left pole, and drops still falling off them. */
function cables(): string {
  const sag = (x1: number, y1: number, x2: number, y2: number, dip: number) => `M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.max(y1, y2) + dip} ${x2} ${y2}`
  let d = ''
  for (let k = 0; k < 4; k += 1) d += sag(58, 380 + k * 9, 1554, 400 + k * 7, 90 + k * 16)
  for (let k = 0; k < 6; k += 1) d += sag(58, 380 + k * 6, 0, 330 + k * 20, 20 + k * 6)
  const poles = rect(54, 360, 8, CURB - 360) + rect(40, 378, 36, 4) + rect(1550, 380, 8, CURB - 380) + rect(1536, 398, 36, 4)
  let drops = ''
  for (let i = 0; i < 9; i += 1) {
    const t = 0.1 + i * 0.1
    const x = Math.round(58 + t * (1554 - 58))
    const y = Math.round(395 + 4 * t * (1 - t) * 105)
    drops += `<path class="drip" style="animation-duration:${(3.6 + hash(i, 91) * 2.4).toFixed(1)}s;animation-delay:-${(hash(i, 92) * 5).toFixed(1)}s" d="${rect(x, y, 2, 5)}" fill="#bfeee8"/>`
  }
  return `<path d="${poles}" fill="#11222a"/><path d="${d}" fill="none" stroke="#0a161b" stroke-width="2"/>${drops}`
}

/** A street-food cart with a lit glass case, a sign, and steam rising off the pot. */
function gerobak(x: number): string {
  const ground = CURB + 14
  const cart = rect(x, ground - 64, 110, 44) + rect(x - 30, ground - 30, 30, 4)
  const legs = rect(x + 6, ground - 20, 6, 20) + rect(x + 98, ground - 20, 6, 20)
  const wheel = `<circle cx="${x + 30}" cy="${ground - 10}" r="12" fill="#0a1418" stroke="#22383f" stroke-width="3"/>`
  const glass = rect(x + 8, ground - 100, 94, 34)
  let steam = ''
  for (let k = 0; k < 3; k += 1) {
    steam += `<path class="steam" style="animation-delay:-${k * 1.3}s" d="${rect(x + 74 + k * 8, ground - 120, 4, 10)}${rect(x + 70 + k * 8, ground - 132, 4, 8)}" fill="#e6f2f0" fill-opacity="0.35"/>`
  }
  return `<path d="${cart}${legs}" fill="#1a3a3a"/><path d="${glass}" fill="${SODIUM}" fill-opacity="0.35" stroke="#2a4a4a" stroke-width="2"/>` +
    `<text x="${x + 55}" y="${ground - 36}" text-anchor="middle" fill="${ORANGE}" style="font-size:14px">BAKSO</text>${wheel}${steam}` +
    `<circle class="glow" cx="${x + 55}" cy="${ground - 84}" r="60" fill="url(#lampglow)"/>`
}

/** The warung tent on the right: a teal tarp roof, a banner, a hanging bulb, a bench and a table. */
function warung(left: number, right: number): string {
  const roof = 636
  const tarp = `M${left - 20} ${roof + 14}L${left + 20} ${roof - 10}L${right - 20} ${roof - 10}L${right + 20} ${roof + 14}Z`
  let stripes = ''
  for (let x = left; x < right; x += 28) stripes += rect(x, roof - 8, 14, 20)
  const posts = rect(left - 10, roof + 14, 5, CURB - roof - 14) + rect(right + 5, roof + 14, 5, CURB - roof - 14)
  const banner = rect(left + 10, roof + 16, right - left - 20, 26)
  const table = rect(left + 20, CURB - 36, right - left - 40, 6) + rect(left + 30, CURB - 30, 4, 30) + rect(right - 34, CURB - 30, 4, 30)
  const bulbX = Math.round((left + right) / 2)
  return `<path d="${tarp}" fill="#1f6f6a"/><path d="${stripes}" fill="#2a8c84" fill-opacity="0.6"/><path d="${posts}" fill="#1a2c32"/>` +
    `<path d="${banner}" fill="#f0e4cc"/><text x="${bulbX}" y="${roof + 35}" text-anchor="middle" fill="#c2412a" style="font-size:16px">NASI GORENG</text>` +
    `<path d="${rect(bulbX - 1, roof + 42, 2, 16)}" fill="#1a2c32"/><path class="beacon2" d="${rect(bulbX - 5, roof + 58, 10, 10)}" fill="#ffd38a"/>` +
    `<circle class="glow" cx="${bulbX}" cy="${roof + 64}" r="120" fill="url(#lampglow)"/>` +
    `<path d="${table}" fill="#3a2a20"/>` + reflection(bulbX, 150, SODIUM, 0.2)
}

/** The road: wet asphalt, a curb, lane marks and two puddles holding the sky. */
function road(): string {
  let dashes = ''
  for (let x = 20; x < WIDTH; x += 120) dashes += rect(x, 934, 56, 3)
  return `<path d="${rect(0, CURB, WIDTH, ROAD - CURB)}" fill="#13252c"/><path d="${rect(0, ROAD - 4, WIDTH, 4)}" fill="#1d343c"/>` +
    `<rect y="${ROAD}" width="${WIDTH}" height="${HEIGHT - ROAD}" fill="url(#asphalt)"/><path d="${dashes}" fill="#cfe3df" fill-opacity="0.18"/>` +
    `<ellipse cx="300" cy="960" rx="150" ry="14" fill="#1e3c44" fill-opacity="0.55"/><ellipse cx="1330" cy="880" rx="110" ry="10" fill="#1e3c44" fill-opacity="0.55"/>`
}

/** A scooter and its rider, facing right. Mirrored for the other lane. */
const SCOOTER = `
...........HHH......
..........HHHHV.....
..........HHHH......
...........SS.......
..........JJJJ......
.........JJJJJJ.....
.........JJJJJJJh...
.........JJJJ..hh...
........kkkkkk.ff...
..rbbbbbbbbbbbbffL..
...bbbbbbbbbbbbbf...
...bbb.......bbbf...
..www.........www...
.wwtw........wwtw...
..www.........www...
`

const mirror = (map: string) => map.split('\n').map(line => line.padEnd(20, '.').split('').reverse().join('')).join('\n')
const SCOOTER_LEFT = mirror(SCOOTER)

const RIDERS = [
  { H: '#e8eef0', J: '#24414a', b: '#1d2d33', f: '#c9d3d6' },
  { H: ORANGE, J: '#1b2b30', b: '#3a1f1a', f: '#5a2e24' },
  { H: TEAL, J: '#2b2b33', b: '#16333a', f: '#2a5a60' },
  { H: '#d94a3a', J: '#3a3a44', b: '#e6e6e6', f: '#f2f2f2' },
  { H: '#1c1c22', J: '#2f4a3a', b: '#20262a', f: '#3c464c' },
]

/** One scooter crossing a lane with its headlight beam and two reflections on the wet road. */
function scooter(lane: number, rightward: boolean, cell: number, seconds: number, delay: number, rider: number): string {
  const r = RIDERS[rider % RIDERS.length]!
  const paint = { ...r, V: TEAL, S: '#c98a64', h: '#101418', k: '#0a0c0e', w: '#05090b', t: '#6b7a80', L: '#fff4d0', r: '#ff3b3b' }
  const w = 20 * cell
  const top = lane - 15 * cell
  const lampY = top + 9 * cell + cell / 2
  const lampX = rightward ? 17 * cell : 3 * cell
  const tailX = rightward ? 2 * cell : 18 * cell
  const beam = rightward
    ? `M${lampX + cell} ${lampY - 2}L${lampX + 190} ${lampY - 30}L${lampX + 190} ${lane + 4}Z`
    : `M${lampX} ${lampY - 2}L${lampX - 190} ${lampY - 30}L${lampX - 190} ${lane + 4}Z`
  const glare = (x: number, colour: string, size: number) => `<path d="${rect(x - size / 2, lane + 2, size, 3)}${rect(x - size / 3, lane + 9, (size * 2) / 3, 3)}${rect(x - size / 4, lane + 16, size / 2, 2)}" fill="${colour}" fill-opacity="0.45"/>`
  return `<g class="${rightward ? 'bikeR' : 'bikeL'}" style="animation-duration:${seconds}s;animation-delay:-${delay}s">` +
    `<path d="${beam}" fill="url(#${rightward ? 'beamR' : 'beamL'})"/>` +
    sprite(rightward ? SCOOTER : SCOOTER_LEFT, 0, top, cell, paint) +
    glare(lampX + (rightward ? 40 : -40), '#fff1c8', 60) + glare(tailX, '#ff3b3b', 16) + `<path d="${rect(0, lane, w, 3)}" fill="#000" fill-opacity="0.35"/></g>`
}

const RAINCOAT = `
..rrrrrrrr..
.rrrrrrrrrr.
.rBBBBBBBBr.
.rBEBBBBEBr.
.rBEBBBBEBr.
.rBBBBBBBBr.
rrrBBBBBBrrr
..rrrrrrrr..
..rrrrrrrr..
`
const RAINCOAT_LEGS = [
  `
...kk..kk...
...kk..kk...
`,
  `
...kk..kk...
..kk....kk..
`,
]
const RAINCOAT_PAINT = { r: '#2fb3a6', B: '#d97757', E: '#0b0a16', k: '#14232a' }

const OJEK = `
..HHHHHHHH....
.HHHHHHHHHH...
.HvvvvvvvvH...
..BBBBBBBB....
..BEBBBBEB....
..BEBBBBEB..s.
..BBBBBBBB.s..
jjjBBBBBBjjws.
.jjjjjjjjjwww.
..jjjjjjjj.w..
`
const OJEK_LEGS = [
  `
...kk..kk.....
...kk..kk.....
`,
  `
...kk..kk.....
..kk....kk....
`,
]
const OJEK_PAINT = { H: ORANGE, v: TEAL, B: '#d97757', E: '#0b0a16', j: '#2a3a40', w: '#f2eee6', s: '#e6f2f0', k: '#14232a' }

export function jakartaRainSvg(): string {
  const style = `
.drift{animation:drift 90s ease-in-out infinite alternate}
.streamL{animation:streamL 26s linear infinite}
.streamR{animation:streamR 34s linear infinite}
.ripple{animation:ripple 5s ease-in-out infinite}
.drip{opacity:0;animation:drip 4s linear infinite}
.steam{animation:steam 3.9s ease-out infinite}
.beacon2{animation:beacon2 6s ease-in-out infinite}
.bikeR{transform:translateX(-260px);animation:bikeR 16s linear infinite}
.bikeL{transform:translateX(1700px);animation:bikeL 13s linear infinite}
@keyframes drift{from{transform:translateX(0)}to{transform:translateX(80px)}}
@keyframes streamL{from{transform:translateX(0)}to{transform:translateX(-${WIDTH}px)}}
@keyframes streamR{from{transform:translateX(-${WIDTH}px)}to{transform:translateX(0)}}
@keyframes ripple{0%,100%{opacity:.65}50%{opacity:1}}
@keyframes drip{0%{opacity:.9;transform:translateY(0)}60%{opacity:.6;transform:translateY(360px)}61%,100%{opacity:0;transform:translateY(360px)}}
@keyframes steam{0%{opacity:0;transform:translateY(0)}30%{opacity:1}100%{opacity:0;transform:translateY(-30px)}}
@keyframes beacon2{0%,100%{opacity:.8}50%{opacity:1}}
@keyframes bikeR{from{transform:translateX(-260px)}to{transform:translateX(1860px)}}
@keyframes bikeL{from{transform:translateX(1700px)}to{transform:translateX(-360px)}}`

  const defs = `
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050f14"/><stop offset="0.28" stop-color="#0a1c23"/><stop offset="0.42" stop-color="#16262a"/><stop offset="0.54" stop-color="#3e2a20"/><stop offset="0.6" stop-color="#3a2418"/><stop offset="0.8" stop-color="#22160f"/><stop offset="1" stop-color="#22160f"/></linearGradient>
<radialGradient id="haze" cx="0.5" cy="1" r="0.8"><stop offset="0" stop-color="${HAZE}" stop-opacity="0.3"/><stop offset="0.6" stop-color="${HAZE}" stop-opacity="0.05"/><stop offset="1" stop-color="${HAZE}" stop-opacity="0"/></radialGradient>
<radialGradient id="moonglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffd9b0" stop-opacity="0.22"/><stop offset="1" stop-color="#ffd9b0" stop-opacity="0"/></radialGradient>
<radialGradient id="flameglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffc65c" stop-opacity="0.5"/><stop offset="1" stop-color="#ffc65c" stop-opacity="0"/></radialGradient>
<radialGradient id="lampglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${SODIUM}" stop-opacity="0.32"/><stop offset="1" stop-color="${SODIUM}" stop-opacity="0"/></radialGradient>
<linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SODIUM}" stop-opacity="0.2"/><stop offset="1" stop-color="${SODIUM}" stop-opacity="0.02"/></linearGradient>
<linearGradient id="underglow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SODIUM}" stop-opacity="0.12"/><stop offset="1" stop-color="${SODIUM}" stop-opacity="0"/></linearGradient>
<linearGradient id="asphalt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1b20"/><stop offset="1" stop-color="#070f12"/></linearGradient>
<linearGradient id="beamR" x1="0" x2="1"><stop offset="0" stop-color="#fff1c8" stop-opacity="0.28"/><stop offset="1" stop-color="#fff1c8" stop-opacity="0"/></linearGradient>
<linearGradient id="beamL" x1="0" x2="1"><stop offset="0" stop-color="#fff1c8" stop-opacity="0"/><stop offset="1" stop-color="#fff1c8" stop-opacity="0.28"/></linearGradient>
${grain('#ffe0c0')}`

  const benchY = CURB - 22
  const body = `
<rect width="${WIDTH}" height="${HEIGHT}" fill="url(#sky)"/>
${specks(1100, 110, 420, 80, 18, 7, '#d8ece8')}
${moon(1290, 150, 34)}
${clouds()}
<rect y="300" width="${WIDTH}" height="400" fill="url(#haze)"/>
${skyline()}
${flyover()}
${trees()}
${ruko(0, 4, 3, 2)}
${ruko(1290, 4, 9, 1)}
${sign(84, 646, '24 JAM', TEAL, 'hum')}
${sign(198, 662, 'PULSA', ORANGE, 'tip', 13)}
${sign(1384, 640, 'KOPI', TEAL, 'tip')}
${sign(1470, 656, 'APOTEK', '#7fe0a8', 'hum', 13)}
${streetLamp(400, 1)}
${streetLamp(1020, -1)}
${cables()}
${road()}
${gerobak(250)}
${warung(PAIR_LEFT - 30, PAIR_RIGHT + 120)}
<path d="${rect(PAIR_LEFT - 14, benchY, PAIR_RIGHT - PAIR_LEFT + 150, 6)}${rect(PAIR_LEFT - 6, benchY + 6, 4, 22)}${rect(PAIR_RIGHT + 128, benchY + 6, 4, 22)}" fill="#3a2a20"/>
${figure(RAINCOAT, RAINCOAT_LEGS, PAIR_LEFT, benchY, RAINCOAT_PAINT, { cell: 8 })}
${figure(OJEK, OJEK_LEGS, PAIR_RIGHT, benchY, OJEK_PAINT, { cell: 8, delay: 2.1, glow: 'vs' })}
${scooter(LANE_A, true, 4, 16, 0, 0)}
${scooter(LANE_A, true, 4, 16, 3.2, 1)}
${scooter(LANE_A, true, 4, 16, 4.4, 2)}
${scooter(LANE_A, true, 4, 16, 10.5, 3)}
${scooter(LANE_B, false, 5, 13, 1.5, 4)}
${scooter(LANE_B, false, 5, 13, 6.8, 1)}
${scooter(LANE_B, false, 5, 13, 8.2, 2)}
${rain(23, 110, 16, '#a8e6de', 0.22, 6)}
<rect width="${WIDTH}" height="${HEIGHT}" fill="url(#grain)"/>`

  return svgRoot(style, defs, body)
}
