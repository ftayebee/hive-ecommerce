import { BufferAttribute, BufferGeometry, Points, ShaderMaterial } from 'three'
import { NOISE } from './glsl'

/**
 * Pollen: GPU-animated points around the organism. `uCluster` gathers them into
 * six colonies (the six marketplaces); `uSpread` widens the cloud. All motion is
 * computed in the vertex shader; the CPU only updates uniforms.
 */
export function createPollen(count: number) {
  const seeds = new Float32Array(count * 4)
  for (let i = 0; i < count; i++) seeds.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4)
  const geo = new BufferGeometry()
  geo.setAttribute('position', new BufferAttribute(new Float32Array(count * 3), 3))
  geo.setAttribute('aSeed', new BufferAttribute(seeds, 4))
  const uniforms = {
    uTime: { value: 0 }, uSpread: { value: 1 }, uCluster: { value: 0 }, uSize: { value: 32 },
    uInk: { value: 0 }, uAlpha: { value: 1 },
  }
  const material = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms,
    vertexShader: NOISE + /* glsl */ `
      attribute vec4 aSeed;
      uniform float uTime, uSpread, uCluster, uSize;
      varying float vA; varying float vG;
      void main(){
        float th = aSeed.x*6.2831 + uTime*.05*(aSeed.w-.5);
        float ph = acos(2.*aSeed.y-1.);
        float r = 2.3 + aSeed.z*2.6*uSpread;
        vec3 p = vec3(sin(ph)*cos(th), cos(ph), sin(ph)*sin(th))*r;
        p += vec3(snoise(p*.4+uTime*.1), snoise(p*.4+7.+uTime*.1), snoise(p*.4+13.+uTime*.1))*.45;
        float k = floor(aSeed.w*6.); float a = k/6.*6.2831 + .4;
        vec3 hub = vec3(cos(a)*4.6, sin(k*1.7)*1.5, sin(a)*2.3);
        vec3 q = hub + (aSeed.xyz-.5)*.95 + vec3(snoise(vec3(aSeed.xy*9.,uTime*.2)))*.12;
        p = mix(p, q, uCluster);
        vec4 mv = modelViewMatrix*vec4(p,1.);
        gl_PointSize = uSize * (.3+aSeed.z*.7) / -mv.z;
        vA = .35 + aSeed.w*.65; vG = step(.8, aSeed.y);
        gl_Position = projectionMatrix*mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uInk, uAlpha;
      varying float vA; varying float vG;
      void main(){
        float d = length(gl_PointCoord-.5); if(d>.5) discard;
        vec3 dark = mix(vec3(.06,.075,.065), vec3(.12,.42,.2), vG);
        vec3 light = mix(vec3(.66,.69,.65), vec3(.38,.81,.44), vG);
        gl_FragColor = vec4(mix(dark, light, uInk), (1.-smoothstep(.3,.5,d))*vA*uAlpha);
      }`,
  })
  const points = new Points(geo, material)
  points.frustumCulled = false
  return { points, uniforms }
}
