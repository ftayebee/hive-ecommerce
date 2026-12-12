import { Clock, Matrix4, PerspectiveCamera, Plane, Ray, Raycaster, Scene, Sphere, Vector2, Vector3, WebGLRenderer } from 'three'
import { createOrganism } from './organism'
import { createPollen } from './pollen'
import { createGlobe, MARKETS } from './globe'
import { createHive } from './hive'
import type { StageState } from './states'

export type Tier = 'high' | 'mid' | 'low'

export function detectTier(): Tier {
  const nav = navigator as Navigator & { deviceMemory?: number }
  const coarse = matchMedia('(pointer: coarse)').matches
  if (innerWidth < 768 || coarse) return 'mid'
  if ((nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4) return 'low'
  return 'high'
}

/**
 * One WebGL stage for the whole site (fixed behind the DOM content).
 * Chapters: organism (+ pollen) and globe. Content never lives in the canvas.
 */
export class Stage {
  renderer: WebGLRenderer
  scene = new Scene()
  camera = new PerspectiveCamera(35, 1, 0.1, 100)
  organism: ReturnType<typeof createOrganism>
  pollen: ReturnType<typeof createPollen>
  globe: ReturnType<typeof createGlobe>
  hive: ReturnType<typeof createHive>
  cur: StageState | null = null
  target: StageState | null = null
  mobile: boolean
  reduced: boolean
  private clock = new Clock()
  private raf = 0
  private running = false
  private pointer = new Vector2(9, 9)
  private push = 0
  private ray = new Raycaster()
  private hitSphere = new Sphere()
  private hit = new Vector3()
  private inv = new Matrix4()
  private formFrom = 0
  private formTo = 0
  private formMix = 1
  private frameHooks = new Set<(s: Stage) => void>()
  private dirty = true
  private hivePush = 0
  private hiveIntro = 0
  private hiveRay = new Ray()
  private floor = new Plane(new Vector3(0, 1, 0), 0)
  private hiveHit = new Vector3()

  constructor(public canvas: HTMLCanvasElement, public tier: Tier) {
    this.mobile = tier === 'mid'
    this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    this.renderer = new WebGLRenderer({ canvas, antialias: tier === 'high', alpha: true, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, tier === 'high' ? 1.75 : 1.3))
    this.renderer.setClearColor(0x000000, 0)
    this.camera.position.set(0, 0, 9)
    this.organism = createOrganism(tier === 'high' ? 64 : tier === 'low' ? 40 : 32)
    this.pollen = createPollen(tier === 'high' ? 320 : tier === 'low' ? 200 : 120)
    this.pollen.uniforms.uSize.value = this.mobile ? 22 : 28
    this.globe = createGlobe({ mobile: this.mobile })
    this.hive = createHive(tier === 'high' ? { cols: 56, rows: 34 } : tier === 'low' ? { cols: 44, rows: 28 } : { cols: 34, rows: 30 })
    this.scene.add(this.organism.mesh, this.pollen.points, this.globe.group, this.hive.group)
    this.resize()
    addEventListener('resize', this.resize)
    addEventListener('pointermove', this.onPointer, { passive: true })
    addEventListener('pointerdown', this.onPointerDown, { passive: true })
    document.addEventListener('visibilitychange', this.onVisibility)
  }

  /** half extents of the view at z = 0 */
  get half() {
    const h = Math.tan((this.camera.fov * Math.PI) / 360) * this.camera.position.z
    return { w: h * this.camera.aspect, h }
  }

  resize = () => {
    const w = innerWidth, h = innerHeight
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.hive.uniforms.uDpr.value = this.renderer.getPixelRatio()
    this.hive.uniforms.uViewH.value = h
    this.dirty = true
  }

  onPointer = (e: PointerEvent) => {
    this.pointer.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1)
  }

  /** Click on empty page space sends a growth shockwave through the hive. */
  onPointerDown = (e: PointerEvent) => {
    if (!this.hive.group.visible || (this.cur?.h.a ?? 0) < 0.5) return
    if ((e.target as HTMLElement | null)?.closest?.('a,button,input,select,textarea,label,[role="button"],[data-no-shock]')) return
    const ptr = new Vector2((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1)
    if (!this.hiveLocalHit(ptr)) return
    this.hive.uniforms.uShock.value.set(this.hiveHit.x, this.hiveHit.z, this.clock.elapsedTime)
  }

  /** Intersect the pointer ray with the hive floor, in the hive's local space. */
  private hiveLocalHit(ptr: Vector2) {
    this.ray.setFromCamera(ptr, this.camera)
    this.hive.group.updateMatrixWorld()
    this.inv.copy(this.hive.group.matrixWorld).invert()
    this.hiveRay.copy(this.ray.ray).applyMatrix4(this.inv)
    const ok = !!this.hiveRay.intersectPlane(this.floor, this.hiveHit)
    return ok && Math.abs(this.hiveHit.x) < this.hive.extent.w && Math.abs(this.hiveHit.z) < this.hive.extent.d
  }

  onVisibility = () => { document.hidden ? this.stop() : this.start() }

  setTarget(s: StageState) {
    this.target = s
    if (!this.cur) this.cur = JSON.parse(JSON.stringify(s))
    if (s.g.a > 0.01) this.globe.load()
    this.dirty = true
    if (this.reduced) this.renderOnce()
  }

  /** Screen rects (CSS px) of up to two dark panels: the hive renders as ink inside them. */
  /** Read every frame (before rendering) so the ink mask never lags the scrolled DOM. */
  panelSource: (() => { x: number; y: number; w: number; h: number; r: number }[]) | null = null

  setPanels(rects: { x: number; y: number; w: number; h: number; r: number }[]) {
    const u = this.hive.uniforms
    const [a, b] = rects
    u.uPanelA.value.set(a?.x ?? 0, a?.y ?? 0, a?.w ?? 0, a?.h ?? 0)
    u.uPanelB.value.set(b?.x ?? 0, b?.y ?? 0, b?.w ?? 0, b?.h ?? 0)
    u.uPanelR.value.set(a?.r ?? 0, b?.r ?? 0)
  }

  onFrame(fn: (s: Stage) => void) { this.frameHooks.add(fn); return () => this.frameHooks.delete(fn) }

  /** Screen-space position of a globe market pin (for HTML cards). */
  projectMarket(i: number) {
    const cap = this.globe.pinTops[i]
    if (!cap || !this.globe.group.visible) return null
    const world = new Vector3().setFromMatrixPosition(cap.matrixWorld)
    const center = new Vector3().setFromMatrixPosition(this.globe.group.matrixWorld)
    const facing = world.clone().sub(center).normalize().dot(this.camera.position.clone().sub(world).normalize())
    const p = world.project(this.camera)
    return { x: (p.x * 0.5 + 0.5) * innerWidth, y: (-p.y * 0.5 + 0.5) * innerHeight, facing, name: MARKETS[i]!.name, mk: MARKETS[i]!.mk }
  }

  start() {
    if (this.running || this.reduced || document.hidden) return
    this.running = true
    this.clock.getDelta()
    const loop = () => {
      if (!this.running) return
      this.tick()
      this.raf = requestAnimationFrame(loop)
    }
    this.raf = requestAnimationFrame(loop)
  }

  stop() { this.running = false; cancelAnimationFrame(this.raf) }

  renderOnce() { this.tick(true) }

  private tick(snap = false) {
    if (!this.cur || !this.target) return
    const dt = Math.min(this.clock.getDelta(), 0.05)
    const t = this.clock.elapsedTime
    const c = this.cur, g = this.target
    const k = snap ? 1 : 1 - Math.pow(0.0025, dt) // frame-rate independent damping
    const L = (a: number, b: number) => a + (b - a) * k
    for (const grp of ['o', 'p', 'g', 'h'] as const) {
      for (const key in g[grp]) {
        if (key === 'form' || key === 'seed') continue
        ;(c[grp] as any)[key] = L((c[grp] as any)[key], (g[grp] as any)[key])
      }
    }
    c.ink = L(c.ink, g.ink)
    c.o.seed = L(c.o.seed, g.o.seed)

    // form morph
    if (g.o.form !== this.formTo) {
      this.formFrom = this.formMix > 0.5 ? this.formTo : this.formFrom
      this.formTo = g.o.form
      this.formMix = 0
    }
    this.formMix = snap ? 1 : Math.min(1, this.formMix + dt * 0.9)
    const fm = this.formMix * this.formMix * (3 - 2 * this.formMix)

    const { w, h } = this.half
    const ou = this.organism.uniforms, o = c.o
    const unit = Math.min(w, h) / 2.84 // size by the smaller viewport dimension (portrait phones)
    const scale = o.s * unit
    this.organism.mesh.position.set(o.x * w, o.y * h, 0)
    this.organism.mesh.scale.setScalar(scale)
    this.organism.mesh.rotation.y = t * 0.08
    this.organism.mesh.rotation.z = Math.sin(t * 0.15) * 0.1
    this.organism.mesh.visible = o.a > 0.01
    ou.uTime.value = t; ou.uAmp.value = o.amp; ou.uFreq.value = o.freq; ou.uTwist.value = o.twist
    ou.uCell.value = o.cell; ou.uGlow.value = o.glow; ou.uInk.value = c.ink; ou.uAlpha.value = o.a
    ou.uFormA.value = this.formFrom; ou.uFormB.value = this.formTo; ou.uFormMix.value = fm; ou.uSeed.value = o.seed

    // pointer push (organism)
    this.ray.setFromCamera(this.pointer, this.camera)
    this.hitSphere.center.copy(this.organism.mesh.position); this.hitSphere.radius = 2.1 * scale
    const got = this.organism.mesh.visible && !!this.ray.ray.intersectSphere(this.hitSphere, this.hit)
    if (got) { this.organism.mesh.updateMatrixWorld(); this.inv.copy(this.organism.mesh.matrixWorld).invert(); ou.uPointer.value.copy(this.hit).applyMatrix4(this.inv) }
    this.push += ((got ? 1 : 0) - this.push) * (snap ? 1 : 0.06)
    ou.uPush.value = this.push

    // pollen follows the organism loosely
    const pu = this.pollen.uniforms, p = c.p
    this.pollen.points.position.set(o.x * w * 0.6, o.y * h * 0.6, 0)
    this.pollen.points.scale.setScalar(unit * (this.mobile ? 0.9 : 1))
    pu.uTime.value = t; pu.uSpread.value = p.spread; pu.uCluster.value = p.cluster; pu.uInk.value = c.ink; pu.uAlpha.value = p.a
    this.pollen.points.visible = p.a > 0.01

    // globe
    const gg = c.g
    this.globe.group.visible = gg.a > 0.01
    if (this.globe.group.visible) {
      this.globe.group.position.set(gg.x * w, gg.y * h, 0)
      this.globe.group.scale.setScalar(gg.s * unit * 0.92)
      this.globe.group.rotation.set(gg.rotX + this.pointer.y * 0.08, gg.rotY + t * 0.04 + this.pointer.x * 0.15, 0)
      this.globe.setAlpha(gg.a)
      this.globe.update(t, dt, c.ink)
    }

    // hive
    const hh = c.h, hu = this.hive.uniforms
    this.hive.group.visible = hh.a > 0.01
    if (this.hive.group.visible) {
      if (this.panelSource) this.setPanels(this.panelSource())
      this.hiveIntro = snap ? 1 : Math.min(1, this.hiveIntro + dt * 0.42)
      this.hive.group.position.set(hh.x * w, hh.y * h, 0)
      this.hive.group.scale.setScalar(hh.s * unit * 0.27)
      this.hive.group.rotation.set(hh.tilt + this.pointer.y * 0.03, hh.spin + Math.sin(t * 0.05) * 0.06 + this.pointer.x * 0.05, 0)
      const got = this.hiveLocalHit(this.pointer)
      if (got) hu.uPointer.value.set(this.hiveHit.x, this.hiveHit.z)
      this.hivePush += ((got ? 1 : 0) - this.hivePush) * (snap ? 1 : 0.05)
      hu.uPush.value = this.hivePush
      hu.uTime.value = t; hu.uAmp.value = hh.amp; hu.uAlpha.value = hh.a
      hu.uIntro.value = this.reduced ? 1 : this.hiveIntro
    }

    // subtle camera parallax
    this.camera.position.x += (this.pointer.x * 0.22 - this.camera.position.x) * 0.05
    this.camera.position.y += (this.pointer.y * 0.14 - this.camera.position.y) * 0.05
    this.camera.lookAt(0, 0, 0)

    this.renderer.render(this.scene, this.camera)
    this.frameHooks.forEach(fn => fn(this))
  }

  dispose() {
    this.stop()
    removeEventListener('resize', this.resize)
    removeEventListener('pointermove', this.onPointer)
    removeEventListener('pointerdown', this.onPointerDown)
    document.removeEventListener('visibilitychange', this.onVisibility)
    this.scene.traverse((obj: any) => { obj.geometry?.dispose?.(); obj.material?.dispose?.() })
    this.renderer.dispose()
  }
}
