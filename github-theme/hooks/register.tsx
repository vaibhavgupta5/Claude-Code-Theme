import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub Primer palette: Light and Dark.
const { theme, problems } = makeColors({
  label: 'GitHub',
  roles: { accent: '#0969da', danger: '#cf222e', success: '#1a7f37', warning: '#9a6700', pro: '#8250df' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#eaeef2',
        'surface-1': '#eaeef2',
        'surface-2': '#eaeef2',
        'surface-3': '#eaeef2',
        'text-primary': '#1f2328',
        'text-secondary': '#424a53',
        'text-muted': '#59636e',
      },
    },
    git: { added: '#1a7f37', removed: '#cf222e', modified: '#9a6700', merged: '#8250df', closed: '#cf222e', conflicting: '#bc4c00', draft: '#59636e' },
  },
  dark: {
    roles: { accent: '#58a6ff', danger: '#f85149', success: '#3fb950', warning: '#d29922', pro: '#ab7df8' },
    gray: {
      anchors: {
        'surface-0': '#000000',
        'surface-1': '#000000',
        'surface-2': '#000000',
        'surface-3': '#1c2128',
        'text-primary': '#e6edf3',
        'text-secondary': '#c3ccd5',
        'text-muted': '#9aa4af',
      },
    },
    git: { added: '#3fb950', removed: '#f85149', modified: '#d29922', merged: '#c297ff', closed: '#ff7b72', conflicting: '#f0883e', draft: '#a0a8b2' },
  },
})

// A faint 16-pt grid with light pulses that travel along a few of its lines, like a
// trace shining. Transparent, so the page color shows through in both modes.
const HOR = [
  [80, 13, 0], [192, 17, 6], [304, 11, 3], [400, 15, 9], [512, 12, 1], [592, 18, 12],
] as const
const VER = [
  [96, 14, 4], [256, 10, 8], [416, 16, 2], [576, 12, 10], [736, 15, 5], [880, 11, 7],
] as const

const pulse = (axis: 'x' | 'y', pos: number, dur: number, delay: number): string => {
  const to = axis === 'x' ? '1140 0' : '0 820'
  const from = axis === 'x' ? '-180 0' : '0 -180'
  const [x1, x2, y1, y2] = axis === 'x' ? [0, 160, pos + 0.5, pos + 0.5] : [pos + 0.5, pos + 0.5, 0, 160]
  const stroke = axis === 'x' ? 'url(#hg)' : 'url(#vg)'

  return `<line x1="${x1}" x2="${x2}" y1="${y1}" y2="${y2}" stroke="${stroke}" stroke-width="1.5" opacity="0">` +
    `<animateTransform attributeName="transform" type="translate" from="${from}" to="${to}" dur="${dur}s" begin="-${delay}s" repeatCount="indefinite"/>` +
    `<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.08;0.92;1" dur="${dur}s" begin="-${delay}s" repeatCount="indefinite"/>` +
    `</line>`
}

const pulses =
  HOR.map(([y, dur, delay]) => pulse('x', y, dur, delay)).join('') +
  VER.map(([x, dur, delay]) => pulse('y', x, dur, delay)).join('')

const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" viewBox="0 0 960 640">
<defs>
<pattern id="g" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 .5H16M.5 0V16" fill="none" stroke="rgb(128,138,150)" stroke-width="1"/></pattern>
<linearGradient id="hg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="160" y2="0"><stop offset="0" stop-color="rgb(88,166,255)" stop-opacity="0"/><stop offset=".6" stop-color="rgb(88,166,255)" stop-opacity=".7"/><stop offset="1" stop-color="rgb(160,205,255)" stop-opacity=".95"/></linearGradient>
<linearGradient id="vg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="160"><stop offset="0" stop-color="rgb(88,166,255)" stop-opacity="0"/><stop offset=".6" stop-color="rgb(88,166,255)" stop-opacity=".7"/><stop offset="1" stop-color="rgb(160,205,255)" stop-opacity=".95"/></linearGradient>
<radialGradient id="ab"><stop offset="0" stop-color="rgb(14,22,38)" stop-opacity=".85"/><stop offset="1" stop-color="rgb(14,22,38)" stop-opacity="0"/></radialGradient>
<radialGradient id="at"><stop offset="0" stop-color="rgb(10,20,28)" stop-opacity=".75"/><stop offset="1" stop-color="rgb(10,20,28)" stop-opacity="0"/></radialGradient>
<radialGradient id="ad"><stop offset="0" stop-color="rgb(1,2,5)" stop-opacity=".8"/><stop offset="1" stop-color="rgb(2,4,10)" stop-opacity="0"/></radialGradient>
</defs>
<circle cx="260" cy="170" r="380" fill="url(#ab)"><animateTransform attributeName="transform" type="translate" values="0 0;260 90;90 230;0 0" dur="60s" repeatCount="indefinite"/></circle>
<circle cx="760" cy="440" r="340" fill="url(#at)"><animateTransform attributeName="transform" type="translate" values="0 0;-240 -110;-90 -230;0 0" dur="72s" repeatCount="indefinite"/></circle>
<circle cx="520" cy="320" r="420" fill="url(#ad)"><animateTransform attributeName="transform" type="translate" values="0 0;-200 120;160 -100;0 0" dur="84s" repeatCount="indefinite"/></circle>
<rect width="960" height="640" fill="url(#g)" opacity=".018"/>
${pulses}
</svg>`

const LOOK: ThemeSetArgs = { colors: theme, backdrop: { scene: 'grid', glass: false } }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="A faint grid over a slow aurora, with light pulses travelling along its lines" isInteractive />
  })
}
