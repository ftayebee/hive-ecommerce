import {
  BoxGeometry, BufferAttribute, BufferGeometry, CircleGeometry, Color, CylinderGeometry, Euler, Group, InstancedMesh,
  Line, LineBasicMaterial, Matrix4, Mesh, MeshBasicMaterial, QuadraticBezierCurve3, Quaternion, ShaderMaterial, Vector3,
} from 'three'

export const MARKETS = [
  { id: 'us', name: 'United States', mk: 'Amazon.com · Walmart.com · TikTok Shop', lat: 39, lon: -98 },
  { id: 'ca', name: 'Canada', mk: 'Amazon.ca', lat: 52, lon: -106 },
  { id: 'uk', name: 'United Kingdom', mk: 'Amazon.co.uk · eBay.co.uk', lat: 53, lon: -1.5 },
  { id: 'eu', name: 'European Union', mk: 'Amazon.de · Pan-EU', lat: 51, lon: 10 },
  { id: 'ae', name: 'UAE', mk: 'Amazon.ae', lat: 24, lon: 54 },
  { id: 'au', name: 'Australia', mk: 'Amazon.com.au', lat: -25, lon: 134 },
] as const

const R = 2.6
export const latLon = (lat: number, lon: number, r = R) => {
  const p = (90 - lat) * Math.PI / 180, t = (lon + 180) * Math.PI / 180
  return new Vector3(-r * Math.sin(p) * Math.cos(t), r * Math.cos(p), r * Math.sin(p) * Math.sin(t))
}

/**
 * Hexagon-dot globe (land baked to /data/land.json from a public-domain mask),
 * graticule, market pins, shader-animated expansion routes and "pollen" parcels.
 */
export function createGlobe(opts: { mobile: boolean }) {
  const group = new Group()
  group.visible = false
  const ink = new Color(0x0f1210), chloro = new Color(0x61ce70)
  const dotMat = new MeshBasicMaterial({ color: ink, transparent: true })
  const lineMat = new LineBasicMaterial({ color: ink, transparent: true, opacity: 0.14 })
  let dots: InstancedMesh | null = null
  let loaded = false

  async function load() {
    if (loaded) return
    loaded = true
    const res = await fetch('/data/land.json')
    const { step, pts } = (await res.json()) as { step: number; pts: number[] }
    const stride = opts.mobile ? 2 : 1
    const n = Math.floor(pts.length / 2 / stride)
    dots = new InstancedMesh(new CircleGeometry(1, 6), dotMat, n)
    const m = new Matrix4(), q = new Quaternion(), z = new Vector3(0, 0, 1)
    const s = new Vector3().setScalar(step * 0.0135 * (opts.mobile ? 1.35 : 1))
    for (let i = 0; i < n; i++) {
      const j = i * stride * 2
      const p = latLon(pts[j]! / 10, pts[j + 1]! / 10, R + 0.004)
      q.setFromUnitVectors(z, p.clone().normalize())
      m.compose(p, q, s)
      dots.setMatrixAt(i, m)
    }
    group.add(dots)
  }

  // graticule
  for (let lat = -60; lat <= 60; lat += 30) {
    const pts: Vector3[] = []; for (let lo = -180; lo <= 180; lo += 4) pts.push(latLon(lat, lo, R + 0.01))
    group.add(new Line(new BufferGeometry().setFromPoints(pts), lineMat))
  }
  for (let lo = -180; lo < 180; lo += 30) {
    const pts: Vector3[] = []; for (let la = -90; la <= 90; la += 4) pts.push(latLon(la, lo, R + 0.01))
    group.add(new Line(new BufferGeometry().setFromPoints(pts), lineMat))
  }

  // pins
  const pinMat = new MeshBasicMaterial({ color: ink })
  const pinTops = MARKETS.map((mk) => {
    const pin = new Mesh(new CylinderGeometry(0.016, 0.016, 0.3, 6), pinMat)
    pin.position.copy(latLon(mk.lat, mk.lon, R + 0.15)); pin.lookAt(0, 0, 0); pin.rotateX(Math.PI / 2)
    const cap = new Mesh(new CircleGeometry(0.07, 6), new MeshBasicMaterial({ color: chloro }))
    cap.position.copy(latLon(mk.lat, mk.lon, R + 0.31)); cap.lookAt(latLon(mk.lat, mk.lon, R + 3))
    group.add(pin, cap)
    return cap
  })

  // routes
  const routeMat = new ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uTime: { value: 0 }, uAlpha: { value: 1 }, uCol: { value: new Color(0x1e6b33) } },
    vertexShader: 'attribute float aT; varying float vT; void main(){ vT=aT; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform float uTime,uAlpha; uniform vec3 uCol; varying float vT; void main(){ float d=fract(vT*3.-uTime*.35); float head=smoothstep(.0,.04,d)*smoothstep(.22,.04,d); gl_FragColor=vec4(uCol,(.35+head*.65)*uAlpha); }',
  })
  const pairs: [number, number][] = [[0, 1], [0, 2], [2, 3], [3, 4], [4, 5], [0, 5], [2, 4]]
  const routes = pairs.map(([a, b]) => {
    const A = latLon(MARKETS[a]!.lat, MARKETS[a]!.lon, R + 0.02), B = latLon(MARKETS[b]!.lat, MARKETS[b]!.lon, R + 0.02)
    const mid = A.clone().add(B).multiplyScalar(0.5).normalize().multiplyScalar(R + 0.35 + A.distanceTo(B) * 0.32)
    const curve = new QuadraticBezierCurve3(A, mid, B), pts = curve.getPoints(90)
    const g = new BufferGeometry().setFromPoints(pts)
    g.setAttribute('aT', new BufferAttribute(new Float32Array(pts.map((_, i) => i / 90)), 1))
    group.add(new Line(g, routeMat))
    return curve
  })

  // pollen parcels travelling the routes (hexagonal "pollen grains")
  const PC = opts.mobile ? 10 : 24
  const parcelMat = new MeshBasicMaterial({ color: chloro })
  const parcels = new InstancedMesh(new BoxGeometry(0.08, 0.08, 0.08), parcelMat, PC)
  const state = Array.from({ length: PC }, (_, i) => ({ r: i % routes.length, t: Math.random(), s: 0.05 + Math.random() * 0.06 }))
  group.add(parcels)

  const tmp = new Vector3(), m4 = new Matrix4(), q4 = new Quaternion(), e = new Euler(), sc = new Vector3()
  function update(t: number, dt: number, inkMix: number) {
    routeMat.uniforms.uTime!.value = t
    dotMat.color.copy(ink).lerp(new Color(0x8bde96), inkMix)
    lineMat.color.copy(ink).lerp(chloro, inkMix)
    pinMat.color.copy(ink).lerp(new Color(0xecebe3), inkMix)
    routeMat.uniforms.uCol!.value.set(0x1e6b33).lerp(chloro, inkMix)
    state.forEach((p, k) => {
      p.t += p.s * dt
      if (p.t > 1) { p.t = 0; p.r = (p.r + 1) % routes.length }
      routes[p.r]!.getPoint(p.t, tmp)
      m4.compose(tmp, q4.setFromEuler(e.set(t + k, t * 0.6, 0)), sc.setScalar(Math.sin(p.t * Math.PI)))
      parcels.setMatrixAt(k, m4)
    })
    parcels.instanceMatrix.needsUpdate = true
  }
  function setAlpha(a: number) {
    dotMat.opacity = a; lineMat.opacity = 0.14 * a; routeMat.uniforms.uAlpha!.value = a
    pinMat.transparent = parcelMat.transparent = true; pinMat.opacity = parcelMat.opacity = a
  }

  return { group, load, update, setAlpha, pinTops }
}
