#!/usr/bin/env node
/* The site's colours, from the logo: gold #FFDA88 on black #000000.

     node tools/palette.mjs           check every pair and print the table
     node tools/palette.mjs --write   check, then write src/app/(site)/styles/tokens.css

   A room is the colour a section sits in, worn by class (.rm-<name>): its
   ground (two stops where the ground is a gradient), its ink, a quieter
   ink, the solid button and its label, and a glow for eyebrows and the
   drawings' highlights. Each has a light-theme and a dark-theme value; the
   dark rooms are the same in both. The UI set is for the surfaces that sit
   on a room (cards, the contact form), and the header and phone menu are
   black in both themes, like the logo.

   Every text pair must clear 4.5:1 and every ink 7:1; buttons and glows
   must stand 3:1 off their ground. The script refuses to write otherwise. */
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const GOLD = '#FFDA88'
const BLACK = '#000000'

/* A dark room: gold on a near-black ground. */
const dark = (bg, ink2, bg2 = bg) => ({ bg, bg2, ink: GOLD, ink2, pill: GOLD, pillInk: BLACK, glow: GOLD })
/* A light room: warm black on a light ground, the button black with gold. */
const light = (bg, ink2, glow, bg2 = bg) => ({ bg, bg2, ink: '#15120D', ink2, pill: '#15120D', pillInk: GOLD, glow })

const ROOMS = {
  /* The logo's own black: the opener, how we work, engagement models, the
     footer, the 404 and the opening. */
  onyx: { light: dark(BLACK, '#A3967C'), dark: dark(BLACK, '#A3967C') },
  /* The page's ground: about, why us, research, team, careers, the legal pages. */
  ivory: { light: light('#FAF6EC', '#5E5749', '#83600F'), dark: dark('#0B0A08', '#A3967C') },
  /* Services. */
  graphite: { light: dark('#1B1915', '#ABA087'), dark: dark('#141210', '#A69A80') },
  /* Our work. */
  umber: { light: dark('#211B10', '#ADA085'), dark: dark('#17130C', '#A69A80') },
  /* Industries: a band of gold, like the logo turned over. */
  gilt: { light: light(GOLD, '#4D4027', '#5E4108'), dark: dark('#1E180C', '#ABA085') },
  /* The careers card: gold into pale gold. */
  aurum: { light: light(GOLD, '#4F4229', '#5E4108', '#FFF0CF'), dark: dark('#2A210E', '#B5A88B', '#0F0C07') },
  /* The research card. */
  parchment: { light: light('#F1E7CF', '#574F40', '#765609'), dark: dark('#18150F', '#A69A80') },
  /* Contact. */
  ebony: { light: dark('#0D0B08', '#A3967C'), dark: dark('#080706', '#A3967C') },
}

const UI = {
  light: { ui: '#FFFDF7', ui2: '#F7F1E3', uiInk: '#15120D', uiInk2: '#615949', good: '#2B7440', bad: '#A04037', gold: '#83600F' },
  dark: { ui: '#16140F', ui2: '#0E0D0A', uiInk: GOLD, uiInk2: '#A99C82', good: '#82CB92', bad: '#FF9689', gold: GOLD },
}
/* The header and phone menu, the same in both themes. */
const HDR = { hdr: '#000000', hdrInk: GOLD, hdrInk2: '#A3967C' }

/* ---- contrast ----------------------------------------------------------- */
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => lin(parseInt(hex.slice(i, i + 2), 16) / 255))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}

const rows = []
const need = (what, a, b, min) => rows.push({ what, a, b, r: ratio(a, b), min })
for (const [name, themes] of Object.entries(ROOMS)) {
  for (const [theme, k] of Object.entries(themes)) {
    for (const g of new Set([k.bg, k.bg2])) {
      const at = `${name} ${theme}${g === k.bg ? '' : ' (2nd stop)'}`
      need(`${at}: ink`, k.ink, g, 7)
      need(`${at}: quieter ink`, k.ink2, g, 4.5)
      need(`${at}: glow (eyebrows)`, k.glow, g, 4.5)
      need(`${at}: button`, k.pill, g, 3)
    }
    need(`${name} ${theme}: button label`, k.pillInk, k.pill, 4.5)
  }
}
for (const [theme, u] of Object.entries(UI)) {
  for (const s of [u.ui, u.ui2]) {
    const at = `ui ${theme}${s === u.ui ? '' : ' (field)'}`
    need(`${at}: ink`, u.uiInk, s, 7)
    need(`${at}: quieter ink`, u.uiInk2, s, 4.5)
    need(`${at}: sent message`, u.good, s, 4.5)
    need(`${at}: error message`, u.bad, s, 4.5)
    need(`${at}: gold in drawings`, u.gold, s, 3)
  }
}
need('header: ink', HDR.hdrInk, HDR.hdr, 7)
need('header: quieter ink', HDR.hdrInk2, HDR.hdr, 4.5)
need('header: button label', HDR.hdr, HDR.hdrInk, 4.5)

const fails = rows.filter((x) => x.r < x.min)
const pad = Math.max(...rows.map((x) => x.what.length))
for (const x of rows) console.log(`${x.r >= x.min ? ' ' : '✗'} ${x.what.padEnd(pad)}  ${x.a} on ${x.b}  ${x.r.toFixed(2)} (≥ ${x.min})`)
console.log(`\n${rows.length - fails.length} of ${rows.length} pairs pass.`)
if (fails.length) process.exit(1)

/* ---- tokens.css --------------------------------------------------------- */
if (process.argv.includes('--write')) {
  /* One theme's values, each line indented by \`ind\`. */
  const block = (theme, ind) => {
    const u = UI[theme]
    const rooms = Object.entries(ROOMS).map(([n, t]) => {
      const k = t[theme]
      return `--k-${n}-bg: ${k.bg}; --k-${n}-bg2: ${k.bg2}; --k-${n}-ink: ${k.ink}; --k-${n}-ink2: ${k.ink2}; --k-${n}-pill: ${k.pill}; --k-${n}-pill-ink: ${k.pillInk}; --k-${n}-glow: ${k.glow};`
    })
    const ui = `--ui: ${u.ui}; --ui2: ${u.ui2}; --ui-ink: ${u.uiInk}; --ui-ink-2: ${u.uiInk2}; --good: ${u.good}; --bad: ${u.bad}; --gold: ${u.gold};`
    return [...rooms, ui].map((l) => ind + l).join('\n')
  }
  const css = `/* ===========================================================================
   PIBYTE — tokens
   ---------------------------------------------------------------------------
   GENERATED by tools/palette.mjs --write. Edit the script, not this file.

   The logo's colours, gold ${GOLD} on black ${BLACK}. Rooms are worn by
   class (.rm-<name>): a ground (two stops on a gradient room), its ink, a
   quieter ink, the button and its label, and a glow for eyebrows and the
   drawings' highlights. Cards and the contact form share one set (--ui…);
   the header and phone menu are black in both themes (--hdr…).

   Every text pair clears 4.5:1 (ink 7:1), buttons and glows 3:1. Run the
   script without --write for the full table.
   ========================================================================= */

:root {
${block('light', '  ')}
  --hdr: ${HDR.hdr}; --hdr-ink: ${HDR.hdrInk}; --hdr-ink-2: ${HDR.hdrInk2};

  color-scheme: light;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
${block('dark', '    ')}

    color-scheme: dark;
  }
}

:root[data-theme="dark"] {
${block('dark', '  ')}

  color-scheme: dark;
}

${Object.keys(ROOMS)
  .map(
    (n) => `${n === 'ivory' ? ':root, ' : ''}.rm-${n} {
  --bg: var(--k-${n}-bg); --bg-2: var(--k-${n}-bg2); --ink: var(--k-${n}-ink); --ink-2: var(--k-${n}-ink2);
  --pill: var(--k-${n}-pill); --pill-ink: var(--k-${n}-pill-ink); --glow: var(--k-${n}-glow);
}`,
  )
  .join('\n')}

/* Derived where the room is worn, so a section computes them from its own
   ground. */
:root, [class*="rm-"] {
  --line: color-mix(in srgb, var(--ink) 16%, transparent);
  --line-strong: color-mix(in srgb, var(--ink) 34%, transparent);
  --veil: color-mix(in srgb, var(--ink) 7%, transparent);
}
:root {
  --ui-line: color-mix(in srgb, var(--ui-ink) 12%, transparent);
  --ui-veil: color-mix(in srgb, var(--ui-ink) 5%, transparent);
}
`
  const out = join(dirname(fileURLToPath(import.meta.url)), '../src/app/(site)/styles/tokens.css')
  writeFileSync(out, css)
  console.log(`Wrote ${out}`)
}
