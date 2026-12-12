<script setup lang="ts">
import { stageRef } from '~/composables/useStage'
import { resolveState, mixState, type StageState } from '~/webgl/states'

/**
 * Fixed WebGL stage + animated backdrop (bone ↔ ink) behind all content.
 * Loads three.js after first paint; reads `[data-stage]` sections to pick and
 * blend chapter states with scroll. Without WebGL (or with reduced motion) the
 * backdrop still switches tone and a static poster stands in for the organism.
 */
const canvas = ref<HTMLCanvasElement | null>(null)
const backdrop = ref<HTMLElement | null>(null)
const ready = ref(false)
const failed = ref(false)
const ctx = useState('stage-ctx', () => ({ form: 0, seed: 0 }))
const route = useRoute()
let stage: import('~/webgl/stage').Stage | null = null
let sections: HTMLElement[] = []
let mobile = false
let raf = 0


function collect() {
  sections = Array.from(document.querySelectorAll<HTMLElement>('[data-stage]'))
}

/** Pick active + next section around the viewport centre and blend. */
function computeState(): StageState | null {
  if (!sections.length) return null
  const c = innerHeight * 0.5
  let i = 0
  for (let k = 0; k < sections.length; k++) if (sections[k]!.getBoundingClientRect().top <= c) i = k
  const a = sections[i]!, b = sections[i + 1]
  const ra = a.getBoundingClientRect()
  const p = (c - ra.top) / Math.max(1, ra.height)
  const blend = b ? Math.min(1, Math.max(0, (p - 0.62) / 0.38)) : 0
  const sb = blend * blend * (3 - 2 * blend)
  const sa = resolveState(a.dataset.stage!, ctx.value, mobile)
  if (!b || sb <= 0) return sa
  return mixState(sa, resolveState(b.dataset.stage!, ctx.value, mobile), sb)
}

/** The (up to two) dark panels currently on screen, for the hive's per-pixel ink. */
function panels() {
  const out: { x: number; y: number; w: number; h: number; r: number }[] = []
  for (const el of document.querySelectorAll<HTMLElement>('.hx-panel, .chapter-ink')) {
    const r = el.getBoundingClientRect()
    if (r.bottom < 0 || r.top > innerHeight || r.height < 1) continue
    out.push({ x: r.left, y: r.top, w: r.width, h: r.height, r: parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0 })
    if (out.length === 2) break
  }
  return out
}

function update() {
  const s = computeState()
  if (!s) return
  stage?.setTarget(s)
  document.documentElement.classList.toggle('tone-ink', s.ink > 0.5)
}
const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }

onMounted(async () => {
  mobile = innerWidth < 1024
  collect()
  update()
  addEventListener('scroll', onScroll, { passive: true })
  addEventListener('resize', () => { mobile = innerWidth < 1024; collect(); update() })

  const boot = async () => {
    try {
      // Skip WebGL entirely when it is unavailable or software-rendered (SwiftShader /
      // llvmpipe): those devices keep the static poster and solid ink chapters.
      const probe = document.createElement('canvas')
      const gl = (probe.getContext('webgl2') || probe.getContext('webgl')) as WebGLRenderingContext | null
      if (!gl) throw new Error('no-webgl')
      const dbg = gl.getExtension('WEBGL_debug_renderer_info')
      const renderer = String(dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER))
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      if (/swiftshader|llvmpipe|software|basic render/i.test(renderer) && !(window as any).__hiveForceGL) throw new Error('software-gl')
      const { Stage, detectTier } = await import('~/webgl/stage')
      stage = new Stage(canvas.value!, detectTier())
      stage.panelSource = panels
      await stage.renderer.compileAsync(stage.scene, stage.camera) // non-blocking shader compile
      stageRef.set(stage)
      ;(window as any).__hiveStage = stage
      update()
      stage.start()
      if (stage.reduced) stage.renderOnce()
      ready.value = true
      document.documentElement.classList.add('has-stage')
    } catch {
      failed.value = true
    }
  }
  // Boot WebGL after first paint: on the first interaction, or once the page is
  // loaded and idle. The baked poster covers the hero until then.
  let booted = false
  const evts = ['pointermove', 'pointerdown', 'scroll', 'keydown', 'touchstart'] as const
  const go = () => { if (booted) return; booted = true; evts.forEach(e => removeEventListener(e, go)); boot() }
  evts.forEach(e => addEventListener(e, go, { passive: true, once: true }))
  const idle = (cb: () => void) => ('requestIdleCallback' in window ? (window as any).requestIdleCallback(cb, { timeout: 2000 }) : setTimeout(cb, 600))
  const later = () => setTimeout(() => idle(go), 2500)
  document.readyState === 'complete' ? later() : addEventListener('load', later, { once: true })
})

// Re-read sections after every route change (page transition finished)
const nuxtApp = useNuxtApp()
nuxtApp.hook('page:finish', () => { requestAnimationFrame(() => { collect(); update() }) })
watch(() => route.fullPath, () => requestAnimationFrame(() => { collect(); update() }))
watch(ctx, () => update(), { deep: true })

onBeforeUnmount(() => {
  removeEventListener('scroll', onScroll)
  stage?.dispose(); stageRef.set(null)
})
</script>

<template>
  <div aria-hidden="true">
    <div ref="backdrop" class="stage-backdrop fixed inset-0 -z-20 bg-bone transition-[background-color] duration-700" />
    <canvas ref="canvas" class="pointer-events-none fixed inset-0 -z-10 h-[100lvh] w-screen transition-opacity duration-[1.4s]" :class="ready ? 'opacity-100' : 'opacity-0'" />
  </div>
</template>

