import { IcosahedronGeometry, Mesh, ShaderMaterial, Vector3 } from 'three'
import { NOISE } from './glsl'

/**
 * The Hive organism: an icosphere whose surface is displaced on the GPU.
 * Eight procedural "forms" (one per solution line) are morph targets computed
 * in the vertex shader, so switching service pages morphs one living object
 * instead of loading new assets.
 *
 * Forms: 0 organism · 1 amazon (cluster of lobes) · 2 walmart (six-point spark)
 * 3 sourcing (seed pod) · 4 creative (crystal facets) · 5 expansion (ringed lens)
 * 6 operations (flowing capsule) · 7 technology (rounded block)
 */
export { FORMS } from './forms'

const SHAPE = /* glsl */ `
uniform float uFormA, uFormB, uFormMix, uSeed;
vec3 formShape(vec3 d, float id){
  // d = unit direction
  if (id < .5) return d;
  if (id < 1.5) { // amazon: cluster of 5 lobes
    float k = 0.;
    k += pow(max(dot(d, normalize(vec3( .8,.5,.2))),0.), 6.);
    k += pow(max(dot(d, normalize(vec3(-.7,.6,-.2))),0.), 6.);
    k += pow(max(dot(d, normalize(vec3( .1,-.8,.6))),0.), 6.);
    k += pow(max(dot(d, normalize(vec3(-.3,-.2,-.9))),0.), 6.);
    k += pow(max(dot(d, normalize(vec3( .2,.9,.6))),0.), 8.);
    return d * (0.82 + k*.42);
  }
  if (id < 2.5) { // walmart: six-point spark in the xy plane, flattened z
    float a = atan(d.y, d.x);
    float r = .78 + .32*pow(abs(cos(a*3.)), 6.);
    return vec3(d.x*r, d.y*r, d.z*.62);
  }
  if (id < 3.5) { // sourcing: seed pod with grooves
    float a = atan(d.z, d.x);
    float groove = 1. - .07*pow(abs(sin(a*4.)), .6);
    return vec3(d.x*.72*groove, d.y*1.32, d.z*.72*groove);
  }
  if (id < 4.5) { // creative: crystal (quantized directions → facets)
    vec3 q = normalize(floor(d*2.2+.5));
    return normalize(mix(d, q, .72)) * (0.9 + .12*abs(q.x+q.y-q.z));
  }
  if (id < 5.5) { // expansion: lens with an equatorial ring
    float ring = smoothstep(.22,.0,abs(d.y)) * .38;
    return vec3(d.x*(1.+ring), d.y*.58, d.z*(1.+ring));
  }
  if (id < 6.5) { // operations: flowing capsule with travelling waves
    return vec3(d.x*.62, d.y*1.38, d.z*.62) + d*.05*sin(d.y*9. + uSeed*6.);
  }
  // technology: superellipsoid (rounded block)
  vec3 a = abs(d); float n = 5.;
  float r = pow(pow(a.x,n)+pow(a.y,n)+pow(a.z,n), -1./n);
  return d * r * .78;
}
vec3 shapeMix(vec3 d){ return mix(formShape(d, uFormA), formShape(d, uFormB), uFormMix); }
`

export function createOrganism(detail: number) {
  const uniforms = {
    uTime: { value: 0 },
    uAmp: { value: 0.3 },
    uFreq: { value: 0.85 },
    uTwist: { value: 0 },
    uPointer: { value: new Vector3(9, 9, 9) },
    uPush: { value: 0 },
    uCell: { value: 2.4 },
    uGlow: { value: 0.6 },
    uInk: { value: 0 }, // 0 = on bone, 1 = on ink backdrop
    uFormA: { value: 0 },
    uFormB: { value: 0 },
    uFormMix: { value: 0 },
    uSeed: { value: 0 },
    uAlpha: { value: 1 },
  }
  const material = new ShaderMaterial({
    uniforms,
    transparent: true,
    vertexShader: NOISE + SHAPE + /* glsl */ `
      uniform float uTime, uAmp, uFreq, uTwist, uPush;
      uniform vec3 uPointer;
      varying vec3 vP; varying vec3 vN; varying float vD;
      vec3 disp(vec3 p){
        vec3 d = normalize(p);
        vec3 base = shapeMix(d) * 1.8;
        float a = uTwist * base.y * .5; base.xz = mat2(cos(a),-sin(a),sin(a),cos(a))*base.xz;
        vec3 q = base*uFreq + vec3(uSeed*3.1, uTime*.18, uTime*.08 + uSeed);
        float n = snoise(q) + snoise(q*2.3 - uTime*.12)*.35;
        float near = exp(-pow(distance(base, uPointer),2.)*1.4) * uPush;
        return base + d*n*uAmp + d*near*.5;
      }
      void main(){
        vec3 p = disp(position);
        vec3 t = normalize(cross(normal, vec3(0.,1.,.0001))); vec3 b = cross(normal, t);
        vec3 pt = disp(position + t*.012), pb = disp(position + b*.012);
        vN = normalize(normalMatrix * cross(pt - p, pb - p));
        vP = p; vD = length(p) - 1.8;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
      }`,
    fragmentShader: NOISE + /* glsl */ `
      uniform float uTime, uCell, uGlow, uInk, uSeed, uAlpha;
      varying vec3 vP; varying vec3 vN; varying float vD;
      void main(){
        vec3 N = normalize(vN); vec3 V = vec3(0.,0.,1.);
        vec2 c = cells(vP*uCell + vec3(uSeed*5., uTime*.05, 0.));
        float edge = 1. - smoothstep(.0,.085, c.y - c.x);
        float fres = pow(1. - max(dot(N,V),0.), 2.2);
        vec3 L = normalize(vec3(-.5,.7,.6));
        float light = max(dot(N, L),0.);
        // light palette: pale sage body, green cell walls, soft green rim
        vec3 shade = vec3(.52,.62,.54), lit = vec3(.87,.91,.85);
        vec3 deep = vec3(.16,.47,.25), chloro = vec3(.38,.81,.44);
        vec3 body = mix(shade, lit, smoothstep(0.,1., light*.85 + .2));
        vec3 wall = mix(deep, chloro, clamp(uGlow*.45 + uInk*.6, 0., 1.));
        vec3 col = mix(body, wall, clamp(edge * (.5 + uGlow*.3) * (.5 + .5*smoothstep(-.2,.4,vD)), 0., 1.));
        col = mix(col, mix(vec3(.34,.6,.4), chloro, uInk), fres*.5);
        col += vec3(1.) * pow(max(dot(reflect(-L,N),V),0.),24.) * .3;
        col = min(col, vec3(1.));
        gl_FragColor = vec4(col, uAlpha);
      }`,
  })
  const mesh = new Mesh(new IcosahedronGeometry(1, detail), material)
  mesh.frustumCulled = false
  return { mesh, uniforms }
}
