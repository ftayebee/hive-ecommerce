import { CylinderGeometry, Group, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, ShaderMaterial, Vector2, Vector3, Vector4 } from 'three'
import { NOISE } from './glsl'

/**
 * The hive: an instanced honeycomb field (one draw call). Every cell is a
 * hexagonal prism whose height is computed on the GPU from layered noise, a
 * growth wave travelling out from the centre, a lift around the pointer and a
 * click "shockwave". Per pixel, cells inside a dark panel (screen rects in
 * `uPanelA/B`) render as glowing ink cells; elsewhere as a clean light field, so
 * a panel sliding over the hive changes the material of the cells it covers.
 */
export function createHive(opts: { cols: number; rows: number }) {
  const SIZE = 0.5 // hex circumradius used for the layout
  const dx = Math.sqrt(3) * SIZE, dz = 1.5 * SIZE
  const W = (opts.cols * dx) / 2, D = (opts.rows * dz) / 2
  const cells: number[] = []
  for (let r = 0; r < opts.rows; r++) {
    for (let q = 0; q < opts.cols; q++) {
      const x = (q - opts.cols / 2 + (r % 2 ? 0.5 : 0)) * dx
      const z = (r - opts.rows / 2) * dz
      const e = Math.hypot(x / W, z / D) // elliptical distance 0 (centre) … 1 (edge)
      if (e > 1.02) continue
      cells.push(x, z, e, Math.random())
    }
  }
  const count = cells.length / 4

  const base = new CylinderGeometry(SIZE * 0.9, SIZE * 0.9, 1, 6, 1, false)
  base.translate(0, 0.5, 0)
  const geo = new InstancedBufferGeometry()
  geo.index = base.index
  geo.setAttribute('position', base.getAttribute('position'))
  geo.setAttribute('normal', base.getAttribute('normal'))
  geo.setAttribute('aCell', new InstancedBufferAttribute(new Float32Array(cells), 4))
  geo.instanceCount = count

  const uniforms = {
    uTime: { value: 0 }, uAmp: { value: 1 }, uIntro: { value: 0 }, uAlpha: { value: 1 },
    uPanelA: { value: new Vector4(0, 0, 0, 0) }, uPanelB: { value: new Vector4(0, 0, 0, 0) }, uPanelR: { value: new Vector2(0, 0) },
    uDpr: { value: 1 }, uViewH: { value: 1 }, uDeep: { value: D },
    uPointer: { value: new Vector2(99, 99) }, uPush: { value: 0 },
    uShock: { value: new Vector3(99, 99, -99) }, // x, z, start time
  }

  const material = new ShaderMaterial({
    transparent: true,
    uniforms,
    vertexShader: NOISE + /* glsl */ `
      attribute vec4 aCell; // x, z, edge distance, random
      uniform float uTime, uAmp, uIntro, uPush, uDeep;
      uniform vec2 uPointer;
      uniform vec3 uShock;
      varying vec3 vN; varying float vTop; varying float vGlow; varying float vFade; varying float vDepth; varying vec2 vLocal; varying float vH;
      void main(){
        vec2 c = aCell.xy;
        float n1 = snoise(vec3(c * .085, uTime * .11)) * .5 + .5;
        float n2 = snoise(vec3(c * .23 + 9., uTime * .19)) * .5 + .5;
        float h = .12 + (n1 * n1 * .9 + n2 * .22) * uAmp;
        // growth wave travelling out from the centre
        float wave = pow(sin(length(c) * .42 - uTime * 1.15) * .5 + .5, 10.);
        h += wave * .38 * uAmp;
        // a few "best-seller" cells that grow tall and settle again
        float star = step(.972, aCell.w) * pow(sin(uTime * .55 + aCell.w * 61.) * .5 + .5, 3.);
        h += star * 2.1 * uAmp;
        // pointer lift
        float d = distance(c, uPointer);
        float lift = exp(-d * d * .085) * uPush;
        h += lift * 1.5;
        // click shockwave
        float st = uTime - uShock.z;
        float ring = st > 0. && st < 4. ? exp(-pow(distance(c, uShock.xy) - st * 5.5, 2.) * .55) * exp(-st * .9) : 0.;
        h += ring * 1.6;
        // intro: cells grow out from the centre
        float g = clamp(uIntro * 2.2 - aCell.z * 1.2, 0., 1.);
        g = g * g * (3. - 2. * g);
        h = mix(.015, h, g);

        vec3 p = position;
        p.y *= h;
        p.xz += c;
        vTop = step(.5, normal.y);
        vH = h;
        vGlow = clamp(lift * 1.4 + star * .9 + wave * .55 + ring * 1.2, 0., 1.);
        vLocal = position.xz;
        // fade the edge of the field, and the far rows sooner (they sit behind headlines)
        vFade = (1. - smoothstep(.62, 1., aCell.z)) * smoothstep(-uDeep * .92, -uDeep * .3, c.y) * g;
        vN = normalize(mat3(modelMatrix) * normal);
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        vDepth = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uAlpha, uDpr, uViewH;
      uniform vec4 uPanelA, uPanelB;
      uniform vec2 uPanelR;
      float panel(vec2 p, vec4 r, float rad){
        if (r.z <= 0.) return 0.;
        vec2 q = abs(p - (r.xy + r.zw * .5)) - r.zw * .5 + rad;
        float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - rad;
        return 1. - smoothstep(-.75, .75, d);
      }
      varying vec3 vN; varying float vTop; varying float vGlow; varying float vFade; varying float vDepth; varying vec2 vLocal; varying float vH;
      void main(){
        vec3 L = normalize(vec3(-.35, 1., .55));
        float diff = max(dot(normalize(vN), L), 0.) * .5 + .5;
        // hexagon edge distance on the top face (pointy along z)
        vec2 q = abs(vLocal);
        float hd = max(q.x, dot(q, vec2(.5, .8660254))) / (.45 * .8660254);
        float rim = smoothstep(.8, .97, hd) * vTop;
        vec3 chloro = vec3(.38, .81, .44);

        // light field: white tops, sage sides, green where the hive is active
        vec3 topL = mix(vec3(1.), vec3(.55, .86, .6), vGlow * .9);
        topL = mix(topL, vec3(.075, .145, .227), rim * .1);
        vec3 sideL = mix(vec3(.84, .88, .84), vec3(.56, .8, .6), vGlow * .55) * diff;
        vec3 colL = mix(sideL, topL, vTop);

        // ink field: dark cells, glowing rims and active cells
        vec3 topD = mix(vec3(.06, .085, .072), chloro * .55, vGlow * .8);
        topD += chloro * rim * (.28 + vGlow * 1.1);
        vec3 sideD = mix(vec3(.035, .05, .042), chloro * .22, vGlow * .6) * (diff + .2);
        vec3 colD = mix(sideD, topD, vTop);

        vec2 px = vec2(gl_FragCoord.x, uViewH * uDpr - gl_FragCoord.y) / uDpr;
        float ink = max(panel(px, uPanelA, uPanelR.x), panel(px, uPanelB, uPanelR.y));
        vec3 col = mix(colL, colD, ink);
        float fog = smoothstep(7.5, 13.5, vDepth);
        float a = uAlpha * vFade * (1. - fog * .92);
        if (a < .01) discard;
        gl_FragColor = vec4(col, a);
      }`,
  })

  const mesh = new Mesh(geo, material)
  mesh.frustumCulled = false
  const group = new Group()
  group.rotation.order = 'XYZ'
  group.add(mesh)
  group.visible = false
  return { group, mesh, uniforms, count, extent: { w: W, d: D } }
}
