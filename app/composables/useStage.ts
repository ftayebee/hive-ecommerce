import type { Stage } from '~/webgl/stage'
import { FORMS } from '~/webgl/forms'

/**
 * Page-level stage context: which organism form (service line) and seed the
 * page uses. Sections then pick chapter presets with `data-stage="..."`.
 */
export function useStageContext(ctx: { form?: keyof typeof FORMS | number; seed?: number; scene?: 'organism' | 'hive' } = {}) {
  const state = useState<{ form: number; seed: number; scene?: 'organism' | 'hive' }>('stage-ctx', () => ({ form: 0, seed: 0 }))
  const form = typeof ctx.form === 'string' ? FORMS[ctx.form] ?? 0 : ctx.form ?? 0
  state.value = { form, seed: ctx.seed ?? 0, scene: ctx.scene ?? 'organism' }
  return state
}

/** Deterministic 0..1 seed from a string (per-service uniqueness). */
export function seedFrom(str: string) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) }
  return ((h >>> 0) % 1000) / 1000
}

let instance: Stage | null = null
export const stageRef = {
  get: () => instance,
  set: (s: Stage | null) => { instance = s },
}
