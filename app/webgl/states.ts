/**
 * Stage states ("chapters"). Every content section declares one with
 * `data-stage="<preset>"`; the stage blends between consecutive presets as the
 * section boundary passes the middle of the viewport.
 *
 * Coordinates: x/y are fractions of the half-viewport (−1 … 1). `s` scales the
 * organism relative to the viewport height. `m` holds mobile overrides.
 */
export interface StageState {
  o: { x: number; y: number; s: number; amp: number; freq: number; twist: number; cell: number; glow: number; a: number; form: number; seed: number }
  p: { spread: number; cluster: number; a: number }
  g: { a: number; x: number; y: number; s: number; rotY: number; rotX: number }
  /** the hive: honeycomb field (home) */
  h: { a: number; x: number; y: number; s: number; tilt: number; spin: number; amp: number }
  ink: number
}
type Partial2<T> = { [K in keyof T]?: T[K] extends object ? Partial<T[K]> : T[K] }
type Preset = Partial2<StageState> & { m?: Partial2<StageState> }

export interface StageContext { form: number; seed: number; scene?: 'organism' | 'hive' }

const BASE: StageState = {
  o: { x: 0, y: 0, s: 1, amp: 0.32, freq: 0.85, twist: 0, cell: 2.3, glow: 0.55, a: 1, form: 0, seed: 0 },
  p: { spread: 1, cluster: 0, a: 1 },
  g: { a: 0, x: 0.4, y: 0, s: 1, rotY: 1.2, rotX: 0.45 },
  h: { a: 0, x: 0, y: -0.7, s: 1, tilt: 0.95, spin: 0, amp: 1 },
  ink: 0,
}

// The home page runs on the hive; the organism stays hidden there.
const OFF = { o: { a: 0, s: 0.2, y: 1.2 } }

const PRESETS: Record<string, (c: StageContext) => Preset> = {
  // Home
  hero: () => ({ o: { x: 0.7, y: 0.04, s: 0.8, amp: 0.32 }, m: { o: { x: 0.18, y: 0.6, s: 0.82 } } }),
  essay: () => ({ o: { x: 0.86, y: -0.12, s: 0.6, amp: 0.55, freq: 1.25, twist: 0.9, cell: 3.4, glow: 0.8 }, p: { spread: 1.3 }, m: { o: { x: 0.78, y: 0.9, s: 0.2 } } }),
  globe: () => ({ o: { x: -0.9, y: 0.9, s: 0.2, a: 0 }, p: { a: 0 }, g: { a: 1, x: 0.42, y: -0.02, s: 1, rotY: 1.25, rotX: 0.5 }, m: { g: { x: 0, y: 0.5, s: 0.95 } } }),
  services: (c) => ({ o: { x: 0.72, y: 0.12, s: 0.6, amp: 0.28, glow: 0.9, form: c.form }, p: { spread: 0.7, a: 0.6 }, ink: 1, m: { o: { x: 0.72, y: 0.86, s: 0.22 } } }),
  process: () => ({ o: { x: 0.8, y: -0.62, s: 0.4, amp: 0.85, freq: 0.55, twist: 2.2, cell: 1.6, glow: 0.7 }, p: { spread: 1.8 }, m: { o: { x: -0.55, y: 0.8, s: 0.3 } } }),
  habitat: () => ({ o: { x: 0.45, y: 0.05, s: 0.5, amp: 0.25, freq: 0.7, cell: 2, glow: 1 }, p: { spread: 0.6, cluster: 1 }, m: { o: { x: 0, y: -0.55, s: 0.34 } } }),
  work: () => ({ o: { x: 0.92, y: -0.82, s: 0.26, amp: 0.4, glow: 0.6 }, p: { a: 0.35, spread: 2 }, m: { o: { x: 0.7, y: 0.85, s: 0.22 } } }),
  proof: () => ({ o: { x: 0.72, y: -0.45, s: 0.55, amp: 0.2, freq: 0.6, cell: 1.8, glow: 0.4, form: 7 }, p: { a: 0.4 }, m: { o: { x: 0.6, y: 0.82, s: 0.26 } } }),
  manifesto: () => ({ o: { x: 0.9, y: -0.82, s: 0.3, amp: 0.45, twist: 0.6, glow: 0.7 }, p: { spread: 1.4 }, m: { o: { x: -0.6, y: 0.82, s: 0.28 } } }),
  cta: () => ({ o: { x: 0, y: 0.05, s: 1.3, amp: 0.4, freq: 1, twist: 0.3, cell: 2.6, glow: 1.25 }, p: { spread: 2.4 }, ink: 1, m: { o: { y: 0.5, s: 1.1 } } }),
  footer: (c) => c.scene === 'hive'
    ? ({ ...OFF, p: { a: 0 }, h: { a: 0.7, y: -1.35, s: 1.2, tilt: 1.15, spin: 0.9, amp: 0.8 }, ink: 1 })
    : ({ o: { x: 0, y: -1.4, s: 1.2, amp: 0.4, glow: 1, a: 1 }, p: { spread: 2.4, a: 0.6 }, ink: 1 }),
  // Home (hive scene)
  hxHero: () => ({ ...OFF, p: { a: 0.4, spread: 2.2 }, h: { a: 1, y: -0.95, s: 1.08, tilt: 1.04, amp: 1 }, m: { h: { y: -0.74, s: 0.95, tilt: 1.08 } } }),
  hxIdea: () => ({ ...OFF, p: { a: 0 }, h: { a: 1, y: -1.32, s: 1.2, tilt: 1.14, spin: 0.35, amp: 0.8 }, ink: 1, m: { h: { y: -1.1, s: 1 } } }),
  hxLight: () => ({ ...OFF, p: { a: 0 }, h: { a: 0, y: -1.6, s: 1.1, tilt: 1.2 } }),
  hxGlobe: () => ({ ...OFF, p: { a: 0 }, g: { a: 1, x: 0.44, y: -0.02, s: 1.02, rotY: 1.25, rotX: 0.5 }, m: { g: { x: 0, y: 0.5, s: 0.95 } } }),
  hxPanel: () => ({ ...OFF, p: { a: 0 }, h: { a: 0.85, y: -1.25, s: 1.25, tilt: 1.2, spin: -0.3, amp: 0.7 }, ink: 1 }),
  hxPageHero: () => ({ ...OFF, p: { a: 0.3, spread: 2.2 }, h: { a: 0.9, y: -1.12, s: 1.08, tilt: 1.08, amp: 0.85 }, m: { h: { y: -0.9, s: 0.95, tilt: 1.1 } } }),
  hxCta: () => ({ ...OFF, p: { a: 0 }, h: { a: 1, y: -0.98, s: 1.15, tilt: 1.08, spin: 0.6, amp: 1.25 }, ink: 1, m: { h: { y: -0.8, s: 0.95 } } }),
  // Inner pages
  pageHero: (c) => ({ o: { x: 0.76, y: 0.1, s: 0.74, form: c.form, seed: c.seed, amp: 0.3 }, m: { o: { x: 0.58, y: 0.74, s: 0.44 } } }),
  pageHeroInk: (c) => ({ o: { x: 0.76, y: 0.1, s: 0.74, form: c.form, seed: c.seed, amp: 0.3, glow: 1 }, ink: 1, m: { o: { x: 0.58, y: 0.74, s: 0.44 } } }),
  problem: (c) => ({ o: { x: -0.62, y: 0.1, s: 0.66, form: c.form, seed: c.seed, amp: 0.9, freq: 1.6, twist: 1.4, cell: 3.6, glow: 0.35 }, p: { spread: 1.9 }, m: { o: { x: 0.62, y: 0.82, s: 0.28 } } }),
  solution: (c) => ({ o: { x: 0.64, y: 0, s: 0.74, form: c.form, seed: c.seed, amp: 0.18, freq: 0.7, twist: 0, cell: 2.2, glow: 1.1 }, p: { spread: 0.8, a: 0.7 }, ink: 1, m: { o: { x: 0.58, y: 0.8, s: 0.3 } } }),
  deliver: (c) => ({ o: { x: -0.66, y: -0.2, s: 0.6, form: c.form, seed: c.seed, amp: 0.22, glow: 0.8, cell: 3 }, m: { o: { x: -0.6, y: 0.84, s: 0.26 } } }),
  steps: (c) => ({ o: { x: 0.7, y: 0.6, s: 0.42, form: c.form, seed: c.seed, amp: 0.5, twist: 1.2 }, p: { spread: 1.6 }, m: { o: { x: 0.65, y: 0.86, s: 0.22 } } }),
  quiet: (c) => ({ o: { x: 0.85, y: 0.8, s: 0.3, form: c.form, seed: c.seed, amp: 0.3, glow: 0.5 }, p: { a: 0.3 }, m: { o: { x: 0.78, y: -0.84, s: 0.2 } } }),
  quietInk: (c) => ({ o: { x: 0.85, y: 0.8, s: 0.3, form: c.form, seed: c.seed, amp: 0.3, glow: 0.9 }, p: { a: 0.35 }, ink: 1, m: { o: { x: 0.78, y: -0.84, s: 0.2 } } }),
  hidden: () => ({ o: { a: 0, s: 0.2, y: 1.2 }, p: { a: 0 } }),
}

/**
 * Inner pages share the home look: on the hive scene their editorial presets map to
 * the home ones. Page heads get the hive floor, ink chapters glow like the home
 * panels, light chapters stay calm cream.
 */
const HIVE_ALIAS: Record<string, string> = {
  hero: 'hxHero', pageHero: 'hxPageHero', pageHeroInk: 'hxPanel',
  essay: 'hxLight', process: 'hxLight', habitat: 'hxLight', work: 'hxLight', proof: 'hxLight', manifesto: 'hxLight',
  problem: 'hxLight', deliver: 'hxLight', steps: 'hxLight', quiet: 'hxLight', stage: 'hxLight', hidden: 'hxLight',
  services: 'hxPanel', solution: 'hxPanel', quietInk: 'hxPanel', cta: 'hxCta',
}

function merge(target: any, src: any) {
  for (const k in src) {
    if (k === 'm') continue
    if (typeof src[k] === 'object') Object.assign(target[k], src[k])
    else target[k] = src[k]
  }
}

export function resolveState(name: string, ctx: StageContext, mobile: boolean): StageState {
  const s: StageState = JSON.parse(JSON.stringify(BASE))

  const key = ctx.scene === 'hive' ? HIVE_ALIAS[name] ?? name : name
  const p = (PRESETS[key] ?? PRESETS[ctx.scene === 'hive' ? 'hxLight' : 'quiet']!)(ctx)
  merge(s, p)
  if (mobile && p.m) merge(s, p.m)
  return s
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export function mixState(a: StageState, b: StageState, t: number): StageState {
  const out: any = { o: {}, p: {}, g: {}, h: {}, ink: lerp(a.ink, b.ink, t) }
  for (const grp of ['o', 'p', 'g', 'h'] as const) {
    for (const k in a[grp]) out[grp][k] = lerp((a[grp] as any)[k], (b[grp] as any)[k], t)
  }
  // discrete: form switches at the midpoint (the shader morph smooths it)
  out.o.form = t < 0.5 ? a.o.form : b.o.form
  out.o.seed = t < 0.5 ? a.o.seed : b.o.seed
  return out as StageState
}
