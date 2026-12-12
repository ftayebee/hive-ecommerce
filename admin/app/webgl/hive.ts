import { CylinderGeometry, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, ShaderMaterial, Vector2 } from 'three'

/**
 * Reduced copy of the site's `app/webgl/hive.ts`: the same instanced honeycomb (one draw call)
 * with noise-driven heights, a centre-out growth wave and a pointer lift, rendered only in the
 * dark "ink" material (no panel-mask uniforms, no click shockwave).
 */

// 3D simplex noise (Ashima/Ian McEwan, MIT), as in the site's webgl/glsl.ts.
const SNOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`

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

  const base = new CylinderGeometry(SIZE * 0.9, SIZE * 0.9, 1, 6, 1, false)
  base.translate(0, 0.5, 0)
  const geo = new InstancedBufferGeometry()
  geo.index = base.index
  geo.setAttribute('position', base.getAttribute('position'))
  geo.setAttribute('normal', base.getAttribute('normal'))
  geo.setAttribute('aCell', new InstancedBufferAttribute(new Float32Array(cells), 4))
  geo.instanceCount = cells.length / 4

  const uniforms = {
    uTime: { value: 0 }, uAmp: { value: 1 }, uIntro: { value: 0 }, uAlpha: { value: 1 }, uDeep: { value: D },
    uPointer: { value: new Vector2(99, 99) }, uPush: { value: 0 },
  }

  const material = new ShaderMaterial({
    transparent: true,
    uniforms,
    vertexShader: SNOISE + /* glsl */ `
      attribute vec4 aCell; // x, z, edge distance, random
      uniform float uTime, uAmp, uIntro, uPush, uDeep;
      uniform vec2 uPointer;
      varying vec3 vN; varying float vTop; varying float vGlow; varying float vFade; varying float vDepth; varying vec2 vLocal;
      void main(){
        vec2 c = aCell.xy;
        float n1 = snoise(vec3(c * .085, uTime * .11)) * .5 + .5;
        float n2 = snoise(vec3(c * .23 + 9., uTime * .19)) * .5 + .5;
        float h = .12 + (n1 * n1 * .9 + n2 * .22) * uAmp;
        float wave = pow(sin(length(c) * .42 - uTime * 1.15) * .5 + .5, 10.);
        h += wave * .38 * uAmp;
        float star = step(.972, aCell.w) * pow(sin(uTime * .55 + aCell.w * 61.) * .5 + .5, 3.);
        h += star * 2.1 * uAmp;
        float d = distance(c, uPointer);
        float lift = exp(-d * d * .085) * uPush;
        h += lift * 1.5;
        float g = clamp(uIntro * 2.2 - aCell.z * 1.2, 0., 1.);
        g = g * g * (3. - 2. * g);
        h = mix(.015, h, g);

        vec3 p = position;
        p.y *= h;
        p.xz += c;
        vTop = step(.5, normal.y);
        vGlow = clamp(lift * 1.4 + star * .9 + wave * .55, 0., 1.);
        vLocal = position.xz;
        vFade = (1. - smoothstep(.62, 1., aCell.z)) * smoothstep(-uDeep * .92, -uDeep * .3, c.y) * g;
        vN = normalize(mat3(modelMatrix) * normal);
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        vDepth = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uAlpha;
      varying vec3 vN; varying float vTop; varying float vGlow; varying float vFade; varying float vDepth; varying vec2 vLocal;
      void main(){
        vec3 L = normalize(vec3(-.35, 1., .55));
        float diff = max(dot(normalize(vN), L), 0.) * .5 + .5;
        vec2 q = abs(vLocal);
        float hd = max(q.x, dot(q, vec2(.5, .8660254))) / (.45 * .8660254);
        float rim = smoothstep(.8, .97, hd) * vTop;
        vec3 chloro = vec3(.38, .81, .44);
        vec3 top = mix(vec3(.06, .085, .072), chloro * .55, vGlow * .8);
        top += chloro * rim * (.28 + vGlow * 1.1);
        vec3 side = mix(vec3(.035, .05, .042), chloro * .22, vGlow * .6) * (diff + .2);
        vec3 col = mix(side, top, vTop);
        float fog = smoothstep(7.5, 13.5, vDepth);
        float a = uAlpha * vFade * (1. - fog * .92);
        if (a < .01) discard;
        gl_FragColor = vec4(col, a);
      }`,
  })

  const mesh = new Mesh(geo, material)
  mesh.frustumCulled = false

  function dispose() {
    base.dispose()
    geo.dispose()
    material.dispose()
  }

  return { mesh, uniforms, extent: { w: W, d: D }, dispose }
}
