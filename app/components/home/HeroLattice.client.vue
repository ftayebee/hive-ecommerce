<script setup lang="ts">
/**
 * "Hive Lattice" — WebGL hero scene.
 * Instanced hexagonal cells rise and fall like a live sales chart; marketplace
 * "nodes" glow and exchange light pulses along arcs; the pointer creates a growth ripple.
 *
 * Performance: lazy-loaded (client only, dynamic three import), DPR capped, adaptive
 * cell count for low-power / small screens, paused when off-screen or tab hidden,
 * fully disposed on unmount. Reduced motion: renders a single static frame.
 */
const emit = defineEmits<{ ready: [] }>()
const canvas = ref<HTMLCanvasElement | null>(null)
let cleanup: (() => void) | null = null

onMounted(async () => {
  const el = canvas.value
  if (!el) return
  const THREE = await import('~/utils/three-lite')

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const small = innerWidth < 768
  const nav = navigator as Navigator & { deviceMemory?: number }
  const lowPower = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4

  let renderer: InstanceType<typeof THREE.WebGLRenderer>
  try {
    renderer = new THREE.WebGLRenderer({ canvas: el, antialias: !lowPower, alpha: true, powerPreference: 'low-power' })
  } catch {
    return // WebGL unavailable → static poster remains
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, small || lowPower ? 1.25 : 1.75))
  renderer.setClearColor(0x000000, 0)

  const scene = new THREE.Scene()
  scene.fog = new THREE.Fog(0x111713, 30, 62)
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 200)
  const lookAt = new THREE.Vector3(small ? 0 : 5, 0, 0)

  // ── Hex cells ────────────────────────────────────────────────
  const R = 0.62
  const cols = small ? 16 : lowPower ? 26 : 36
  const rows = small ? 18 : lowPower ? 18 : 24
  const count = cols * rows
  const geo = new THREE.CylinderGeometry(R * 0.93, R * 0.93, 1, 6)
  geo.translate(0, 0.5, 0)
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.48, metalness: 0.22 })
  const mesh = new THREE.InstancedMesh(geo, mat, count)
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3)
  scene.add(mesh)

  type Cell = { x: number; z: number; h: number; ph: number; node: number }
  const cells: Cell[] = []
  for (let r = 0; r < rows; r++) {
    for (let q = 0; q < cols; q++) {
      const x = (q + (r % 2) * 0.5) * R * 1.732 - cols * R * 0.86
      const z = r * R * 1.5 - rows * R * 0.75
      cells.push({ x, z, h: 0.2, ph: Math.random() * Math.PI * 2, node: -1 })
    }
  }

  // Marketplace nodes = taller glowing cells
  const nodeCount = small ? 5 : 7
  const nodes: Cell[] = []
  const pickArea = (i: number) => {
    const ang = (i / nodeCount) * Math.PI * 2 + 0.4
    const rad = small ? 3.6 : 6.5
    const tx = Math.cos(ang) * rad + (small ? 0 : 5)
    const tz = Math.sin(ang) * rad * 0.7
    let best = cells[0]!, bd = Infinity
    for (const c of cells) {
      const d = (c.x - tx) ** 2 + (c.z - tz) ** 2
      if (d < bd && c.node < 0) { bd = d; best = c }
    }
    best.node = i
    nodes.push(best)
  }
  for (let i = 0; i < nodeCount; i++) pickArea(i)

  // ── Light pulses travelling between nodes ───────────────────
  const pulseCount = small ? 6 : 12
  const pulseGeo = new THREE.SphereGeometry(0.09, 10, 10)
  const pulseMat = new THREE.MeshBasicMaterial({ color: 0x8fe09a })
  const pulses = Array.from({ length: pulseCount }, (_, i) => {
    const m = new THREE.Mesh(pulseGeo, pulseMat)
    scene.add(m)
    return { m, a: i % nodeCount, b: (i * 3 + 1) % nodeCount, t: Math.random(), speed: 0.12 + Math.random() * 0.12 }
  })
  // Static arc lines
  const arcMat = new THREE.LineBasicMaterial({ color: 0x61ce70, transparent: true, opacity: 0.18 })
  const arcs: InstanceType<typeof THREE.Line>[] = []
  const arcPoint = (a: Cell, b: Cell, t: number, out: InstanceType<typeof THREE.Vector3>) => {
    const lift = 3.2 + Math.hypot(a.x - b.x, a.z - b.z) * 0.18
    out.set(a.x + (b.x - a.x) * t, (a.h + 0.15) * (1 - t) + (b.h + 0.15) * t + Math.sin(Math.PI * t) * lift, a.z + (b.z - a.z) * t)
    return out
  }
  for (let i = 0; i < nodeCount; i++) {
    const a = nodes[i]!, b = nodes[(i + 2) % nodeCount]!
    const pts = Array.from({ length: 40 }, (_, k) => arcPoint({ ...a, h: 3 }, { ...b, h: 3 }, k / 39, new THREE.Vector3()))
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), arcMat)
    scene.add(line)
    arcs.push(line)
  }

  // ── Lights ──────────────────────────────────────────────────
  scene.add(new THREE.AmbientLight(0xc9e6cf, 0.5))
  const key = new THREE.DirectionalLight(0xffffff, 1.7)
  key.position.set(-10, 22, 12)
  scene.add(key)
  const glow = new THREE.PointLight(0x61ce70, 55, 26, 1.7)
  glow.position.set(lookAt.x, 5, 0)
  scene.add(glow)

  // ── Interaction ─────────────────────────────────────────────
  const mouse = new THREE.Vector2(0, 0)
  const ray = new THREE.Raycaster()
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)
  const hit = new THREE.Vector3(99, 0, 99)
  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect()
    mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
    ray.setFromCamera(mouse, cam)
    ray.ray.intersectPlane(plane, hit)
  }
  addEventListener('pointermove', onMove, { passive: true })

  const resize = () => {
    const w = el.clientWidth, h = el.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    cam.aspect = w / h
    cam.position.set(small ? 0 : 13, small ? 30 : 21, small ? 22 : 25)
    cam.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(el)
  resize()

  // ── Loop ────────────────────────────────────────────────────
  const m4 = new THREE.Matrix4()
  const col = new THREE.Color()
  const base = new THREE.Color(0x26332c)
  const lit = new THREE.Color(0x3b4c42)
  const green = new THREE.Color(0x61ce70)
  const tmp = new THREE.Vector3()
  let visible = true, raf = 0, start = performance.now(), firstFrame = true

  const frame = (now: number) => {
    const t = (now - start) * 0.001
    for (let k = 0; k < count; k++) {
      const p = cells[k]!
      const wave = Math.sin(p.x * 0.33 + t * 0.8) * 0.5 + Math.cos(p.z * 0.4 - t * 0.6) * 0.5
      const d = Math.hypot(p.x - hit.x, p.z - hit.z)
      const ripple = Math.max(0, 2 - d * 0.42) * (1 + 0.35 * Math.sin(t * 4 - d))
      const nodeLift = p.node >= 0 ? 2.6 + Math.sin(t * 1.1 + p.ph) * 0.7 : 0
      const target = 0.22 + Math.max(0, wave) * 1.25 + nodeLift + ripple * 1.3
      p.h += (target - p.h) * (reduced ? 1 : 0.07)
      m4.makeScale(1, p.h, 1)
      m4.setPosition(p.x, 0, p.z)
      mesh.setMatrixAt(k, m4)
      const heat = Math.min(1, (p.node >= 0 ? 0.92 : 0) + ripple * 0.32 + Math.max(0, p.h - 1.5) * 0.22)
      col.copy(base).lerp(lit, Math.max(0, wave) * 0.6).lerp(green, heat)
      mesh.setColorAt(k, col)
    }
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true

    for (const p of pulses) {
      p.t += p.speed * 0.016
      if (p.t > 1) { p.t = 0; p.a = p.b; p.b = (p.b + 2) % nodeCount }
      arcPoint(nodes[p.a]!, nodes[p.b]!, p.t, tmp)
      p.m.position.copy(tmp)
    }

    cam.position.x += ((small ? 0 : 13) + mouse.x * 1.4 - cam.position.x) * 0.04
    cam.position.y += ((small ? 30 : 21) + mouse.y * 0.8 - cam.position.y) * 0.04
    cam.lookAt(lookAt)
    renderer.render(scene, cam)

    if (firstFrame) { firstFrame = false; emit('ready') }
    if (!reduced && visible && !document.hidden) raf = requestAnimationFrame(frame)
  }

  const io = new IntersectionObserver(([e]) => {
    const was = visible
    visible = !!e?.isIntersecting
    if (visible && !was && !reduced) raf = requestAnimationFrame(frame)
  })
  io.observe(el)
  const onVis = () => { if (!document.hidden && visible && !reduced) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame) } }
  document.addEventListener('visibilitychange', onVis)

  raf = requestAnimationFrame(frame)

  cleanup = () => {
    cancelAnimationFrame(raf)
    io.disconnect(); ro.disconnect()
    removeEventListener('pointermove', onMove)
    document.removeEventListener('visibilitychange', onVis)
    geo.dispose(); mat.dispose(); pulseGeo.dispose(); pulseMat.dispose(); arcMat.dispose()
    arcs.forEach(a => a.geometry.dispose())
    mesh.dispose()
    renderer.dispose()
  }
})

onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <canvas ref="canvas" class="size-full" aria-hidden="true" />
</template>
