const noise = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`

export const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uShape;
uniform float uSize;
uniform float uPixelRatio;
uniform float uAspect;
uniform vec2 uMouse;
uniform float uMouseStrength;
uniform float uScrollVel;

attribute vec3 aP0;
attribute vec3 aP1;
attribute vec3 aP2;
attribute vec3 aP3;
attribute vec3 aP4;
attribute float aRand;

varying float vRand;
varying float vAlpha;
varying float vGlow;

${noise}

vec3 shapeAt(float i){
  if(i < 0.5) return aP0;
  if(i < 1.5) return aP1;
  if(i < 2.5) return aP2;
  if(i < 3.5) return aP3;
  return aP4;
}

void main(){
  float base = floor(uShape);
  float t = uShape - base;
  float tt = clamp((t - aRand * 0.35) / 0.65, 0.0, 1.0);
  tt = tt * tt * (3.0 - 2.0 * tt);

  vec3 p = mix(shapeAt(base), shapeAt(min(base + 1.0, 4.0)), tt);

  float n = snoise(p * 0.7 + uTime * 0.12);
  p += normalize(p + 0.0001) * n * 0.08;

  float tr = sin(tt * 3.14159265);
  vec3 swirl = vec3(
    snoise(p * 0.8 + vec3(uTime * 0.3, 0.0, 0.0)),
    snoise(p * 0.8 + vec3(13.1, uTime * 0.3, 0.0)),
    snoise(p * 0.8 + vec3(0.0, 27.7, uTime * 0.3))
  );
  p += swirl * (tr * 0.9 + abs(uScrollVel) * 0.15);

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mv;
  vec2 ndc = clip.xy / clip.w;
  vec2 d = ndc - uMouse;
  d.x *= uAspect;
  float dist = length(d);
  float force = smoothstep(0.32, 0.0, dist) * uMouseStrength;
  mv.xy += normalize(d + 0.0001) * force * 0.55;
  mv.z += force * 0.4;

  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPixelRatio * (0.35 + aRand * 0.95) * (1.0 + force * 1.8) / -mv.z;

  vRand = aRand;
  vGlow = force + tr * 0.4;
  vAlpha = 0.35 + 0.65 * fract(aRand * 7.31);
}
`

export const fragmentShader = /* glsl */ `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform float uOpacity;

varying float vRand;
varying float vAlpha;
varying float vGlow;

void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  a = pow(a, 1.8);
  vec3 c = mix(uColorA, uColorB, smoothstep(0.15, 0.85, vRand));
  if (vRand > 0.94) c = uColorC;
  c *= 1.0 + vGlow * 0.6;
  gl_FragColor = vec4(c, a * vAlpha * uOpacity);
}
`
