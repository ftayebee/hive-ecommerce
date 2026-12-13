<script setup lang="ts">
/**
 * Decorative WebGL hive behind the auth screens. Never blocks the UI: three.js is loaded after
 * mount, the canvas ignores pointer events, and any failure falls back to the static poster.
 * - prefers-reduced-motion: reduce → static /hive-poster.svg (also if it changes while open)
 * - WebGL unavailable / context lost → poster
 * - tab hidden → requestAnimationFrame stops; resumes when visible
 */
const host = ref<HTMLDivElement | null>(null)
const mode = ref<'pending' | 'webgl' | 'poster'>('pending')
let teardown: (() => void) | null = null
let reducedQuery: MediaQueryList | null = null
let unmounted = false

function webglAvailable() {
  try {
    const c = document.createElement('canvas')
    const gl = c.getContext('webgl2') || c.getContext('webgl')
    gl?.getExtension('WEBGL_lose_context')?.loseContext() // release the probe context
    return !!gl
  } catch {
    return false
  }
}

function toPoster() {
  teardown?.()
  teardown = null
  mode.value = 'poster'
}

function onReducedChange(e: MediaQueryListEvent) {
  if (e.matches) toPoster()
}

async function start(el: HTMLDivElement) {
  const [{ PerspectiveCamera, Plane, Raycaster, Scene, Vector2, Vector3, WebGLRenderer }, { createHive }] = await Promise.all([
    import('three'),
    import('./hive'),
  ])
  if (!host.value || mode.value === 'poster' || unmounted) return () => {}

  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
  renderer.setClearColor(0x000000, 0)
  const canvas = renderer.domElement
  canvas.setAttribute('aria-hidden', 'true')
  canvas.className = 'absolute inset-0 size-full'
  el.appendChild(canvas)

  const scene = new Scene()
  const camera = new PerspectiveCamera(38, 1, 0.1, 100)
  camera.position.set(0, 8.6, 9.6)
  camera.lookAt(0, 0, 0.6)
  const hive = createHive({ cols: 36, rows: 30 })
  hive.uniforms.uAlpha.value = 0.8 // a backdrop, not the hero: keep the form the brightest thing on screen
  scene.add(hive.mesh)

  const resize = () => {
    const w = el.clientWidth || window.innerWidth
    const h = el.clientHeight || window.innerHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(el)

  // Pointer lift: project the pointer onto the y=0 plane of the field.
  const ray = new Raycaster()
  const ground = new Plane(new Vector3(0, 1, 0), 0)
  const ndc = new Vector2()
  const hit = new Vector3()
  let pushTarget = 0
  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect()
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
    ray.setFromCamera(ndc, camera)
    if (ray.ray.intersectPlane(ground, hit)) {
      hive.uniforms.uPointer.value.set(hit.x, hit.z)
      pushTarget = 1
    }
  }
  const onLeave = () => { pushTarget = 0 }
  window.addEventListener('pointermove', onMove, { passive: true })
  document.addEventListener('pointerleave', onLeave)

  let raf = 0
  let last = performance.now()
  let time = 0
  const frame = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05) // clamp so a resumed tab does not jump
    last = now
    time += dt
    const u = hive.uniforms
    u.uTime.value = time
    u.uIntro.value = Math.min(u.uIntro.value + dt / 2.4, 1)
    u.uPush.value += (pushTarget - u.uPush.value) * Math.min(dt * 3, 1)
    renderer.render(scene, camera)
    raf = requestAnimationFrame(frame)
  }
  const play = () => {
    if (raf) return
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
  const pause = () => {
    cancelAnimationFrame(raf)
    raf = 0
  }
  const onVisibility = () => (document.visibilityState === 'hidden' ? pause() : play())
  document.addEventListener('visibilitychange', onVisibility)

  const onLost = (e: Event) => {
    e.preventDefault()
    toPoster()
  }
  canvas.addEventListener('webglcontextlost', onLost)

  if (document.visibilityState !== 'hidden') play()

  return () => {
    pause()
    ro.disconnect()
    window.removeEventListener('pointermove', onMove)
    document.removeEventListener('pointerleave', onLeave)
    document.removeEventListener('visibilitychange', onVisibility)
    canvas.removeEventListener('webglcontextlost', onLost)
    hive.dispose()
    // Release the GPU context now rather than whenever GC gets to it (browsers cap live contexts).
    renderer.forceContextLoss()
    renderer.dispose()
    canvas.remove()
  }
}

onMounted(async () => {
  // Nuxt's .client wrapper renders a placeholder first, so the template ref exists one tick later.
  await nextTick()
  if (unmounted) return
  reducedQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)') ?? null
  reducedQuery?.addEventListener?.('change', onReducedChange)
  if (reducedQuery?.matches || !webglAvailable() || !host.value) {
    mode.value = 'poster'
    return
  }
  try {
    const stop = await start(host.value)
    if (mode.value === 'poster' || unmounted) stop()
    else {
      teardown = stop
      mode.value = 'webgl'
    }
  } catch {
    toPoster()
  }
})

onBeforeUnmount(() => {
  unmounted = true
  reducedQuery?.removeEventListener?.('change', onReducedChange)
  teardown?.()
  teardown = null
})
</script>

<template>
  <div class="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
    <div ref="host" class="absolute inset-0 transition-opacity duration-1000" :class="mode === 'webgl' ? 'opacity-100' : 'opacity-0'" />
    <img
      v-if="mode === 'poster'"
      src="/hive-poster.svg"
      alt=""
      class="absolute inset-0 size-full object-cover"
      decoding="async"
    >
  </div>
</template>
