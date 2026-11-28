import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { vertexShader, fragmentShader } from './shaders'

type SceneState = { shape: number; x: number; y: number; scale: number; opacity: number }

// One entry per data-scene index used in index.html.
const SCENES: SceneState[] = [
  { shape: 0, x: 0, y: 0.1, scale: 1, opacity: 0.55 }, // wafer / planet
  { shape: 1, x: 0, y: 0, scale: 1.15, opacity: 0.35 }, // chip die
  { shape: 2, x: 0, y: -0.2, scale: 1, opacity: 0.55 }, // double helix
  { shape: 3, x: 0, y: 0, scale: 1.1, opacity: 0.4 }, // neural net
  { shape: 4, x: 0, y: -0.4, scale: 1.15, opacity: 0.65 }, // galaxy
]

const rand = (a = -1, b = 1) => a + Math.random() * (b - a)
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5

function sphere(n: number) {
  const out = new Float32Array(n * 3)
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    let x: number, y: number, z: number
    if (i % 5 === 0) {
      const a = Math.random() * Math.PI * 2
      const r = 2.9 + gauss() * 0.18
      x = Math.cos(a) * r
      z = Math.sin(a) * r
      y = gauss() * 0.04
      const tilt = 0.45
      const yy = y * Math.cos(tilt) - z * Math.sin(tilt)
      z = y * Math.sin(tilt) + z * Math.cos(tilt)
      y = yy
    } else {
      const yN = 1 - (i / (n - 1)) * 2
      const r = Math.sqrt(1 - yN * yN)
      const th = golden * i
      const R = 1.85 + gauss() * 0.03
      x = Math.cos(th) * r * R
      y = yN * R
      z = Math.sin(th) * r * R
    }
    out.set([x, y, z], i * 3)
  }
  return out
}

function chip(n: number) {
  const out = new Float32Array(n * 3)
  const S = 1.25
  const pins = 18
  const rx = -0.55
  const ry = 0.55
  for (let i = 0; i < n; i++) {
    let x: number, y: number, z = 0
    const r = Math.random()
    if (r < 0.45) {
      // die surface quantised into functional blocks
      const g = 24
      x = (Math.floor(Math.random() * g) / (g - 1)) * 2 * S - S + gauss() * 0.012
      y = (Math.floor(Math.random() * g) / (g - 1)) * 2 * S - S + gauss() * 0.012
      z = 0.05
    } else if (r < 0.62) {
      // die outline & inner core
      const edge = Math.floor(Math.random() * 8)
      const s = edge < 4 ? S : S * 0.45
      const t = rand(-s, s)
      ;[x, y] = [[t, s], [t, -s], [s, t], [-s, t]][edge % 4]
      z = 0.1
    } else {
      // traces leaving the die with a right-angle bend
      const side = Math.floor(Math.random() * 4)
      const k = Math.floor(Math.random() * pins)
      const off = ((k + 0.5) / pins) * 2 * S - S
      const len = 0.5 + ((k * 37) % 7) * 0.12
      const t = Math.random()
      let a = S + t * len
      let b = off
      if (t > 0.6) b = off + (off > 0 ? 1 : -1) * (t - 0.6) * 0.8
      a += gauss() * 0.006
      ;[x, y] = [[a, b], [-a, b], [b, a], [b, -a]][side]
      z = 0
    }
    const y1 = y * Math.cos(rx) - z * Math.sin(rx)
    const z1 = y * Math.sin(rx) + z * Math.cos(rx)
    const x2 = x * Math.cos(ry) + z1 * Math.sin(ry)
    const z2 = -x * Math.sin(ry) + z1 * Math.cos(ry)
    out.set([x2, y1, z2], i * 3)
  }
  return out
}

function helix(n: number) {
  const out = new Float32Array(n * 3)
  const L = 9
  for (let i = 0; i < n; i++) {
    const t = Math.random()
    const x = (t - 0.5) * L
    const ang = t * Math.PI * 7
    const R = 0.9
    let y: number, z: number
    const r = Math.random()
    if (r < 0.75) {
      const ph = r < 0.375 ? 0 : Math.PI
      y = Math.cos(ang + ph) * R + gauss() * 0.04
      z = Math.sin(ang + ph) * R + gauss() * 0.04
    } else {
      // rungs between strands
      const steps = 70
      const tq = Math.round(t * steps) / steps
      const a2 = tq * Math.PI * 7
      const u = rand(-1, 1)
      y = Math.cos(a2) * R * u
      z = Math.sin(a2) * R * u
      out.set([(tq - 0.5) * L, y, z], i * 3)
      continue
    }
    out.set([x, y, z], i * 3)
  }
  return out
}

function neural(n: number) {
  const out = new Float32Array(n * 3)
  const nodes: THREE.Vector3[] = []
  for (let i = 0; i < 46; i++) {
    const v = new THREE.Vector3(rand(), rand(), rand()).normalize().multiplyScalar(rand(0.6, 2.6))
    v.x *= 1.5
    nodes.push(v)
  }
  const edges: [number, number][] = []
  nodes.forEach((a, i) => {
    nodes
      .map((b, j) => ({ j, d: a.distanceTo(b) }))
      .filter((e) => e.j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, 3)
      .forEach((e) => edges.push([i, e.j]))
  })
  const tmp = new THREE.Vector3()
  for (let i = 0; i < n; i++) {
    if (Math.random() < 0.35) {
      const c = nodes[Math.floor(Math.random() * nodes.length)]
      tmp.set(c.x + gauss() * 0.09, c.y + gauss() * 0.09, c.z + gauss() * 0.09)
    } else {
      const [a, b] = edges[Math.floor(Math.random() * edges.length)]
      tmp.lerpVectors(nodes[a], nodes[b], Math.random())
      tmp.x += gauss() * 0.012
      tmp.y += gauss() * 0.012
    }
    out.set([tmp.x, tmp.y, tmp.z], i * 3)
  }
  return out
}

function galaxy(n: number) {
  const out = new Float32Array(n * 3)
  const arms = 4
  const tilt = 1.05
  for (let i = 0; i < n; i++) {
    const r = Math.pow(Math.random(), 1.6) * 4.2
    const arm = (i % arms) / arms * Math.PI * 2
    const spin = r * 1.15
    const sp = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.5 * (1 + r * 0.3)
    const x = Math.cos(arm + spin) * r + sp
    const z = Math.sin(arm + spin) * r + Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.5
    const y = gauss() * 0.12 * (1.2 - r / 4.2)
    const y1 = y * Math.cos(tilt) - z * Math.sin(tilt)
    const z1 = y * Math.sin(tilt) + z * Math.cos(tilt)
    out.set([x, y1, z1], i * 3)
  }
  return out
}

export function createScene(canvas: HTMLCanvasElement) {
  const isMobile = matchMedia('(max-width: 768px)').matches
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const COUNT = isMobile ? 9000 : 22000

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
  // Clear writes output-space values into the linear composer target, so pre-linearize once more.
  const lin = (c: number) => Math.pow((c / 255 + 0.055) / 1.055, 2.4)
  renderer.setClearColor(new THREE.Color().setRGB(lin(5), lin(6), lin(10), THREE.SRGBColorSpace), 1)
  const pr = Math.min(window.devicePixelRatio, 2)
  renderer.setPixelRatio(pr)
  renderer.setSize(innerWidth, innerHeight)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 100)
  camera.position.set(0, 0, 7.5)

  const geo = new THREE.BufferGeometry()
  const shapes = [sphere, chip, helix, neural, galaxy].map((f) => f(COUNT))
  geo.setAttribute('position', new THREE.BufferAttribute(shapes[0].slice(), 3))
  shapes.forEach((s, i) => geo.setAttribute(`aP${i}`, new THREE.BufferAttribute(s, 3)))
  const rnd = new Float32Array(COUNT)
  for (let i = 0; i < COUNT; i++) rnd[i] = Math.random()
  geo.setAttribute('aRand', new THREE.BufferAttribute(rnd, 1))
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20)

  const uniforms = {
    uTime: { value: 0 },
    uShape: { value: 0 },
    uSize: { value: isMobile ? 26 : 22 },
    uPixelRatio: { value: pr },
    uAspect: { value: innerWidth / innerHeight },
    uMouse: { value: new THREE.Vector2(9, 9) },
    uMouseStrength: { value: 0 },
    uScrollVel: { value: 0 },
    uOpacity: { value: 0 },
    uColorA: { value: new THREE.Color('#4cf2ff') },
    uColorB: { value: new THREE.Color('#8b5cff') },
    uColorC: { value: new THREE.Color('#ffb84c') },
  }

  const mat = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  const points = new THREE.Points(geo, mat)
  const group = new THREE.Group()
  group.add(points)
  scene.add(group)

  const composer = new EffectComposer(renderer)
  composer.addPass(new RenderPass(scene, camera))
  const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.7, 0.45, 0.32)
  composer.addPass(bloom)
  composer.addPass(new OutputPass())
  const target: SceneState = { ...SCENES[0] }
  const current: SceneState = { ...SCENES[0], opacity: 0 }
  const mouse = new THREE.Vector2(9, 9)
  const parallax = new THREE.Vector2()
  let mouseActive = 0
  let scrollVel = 0
  let intro = 0

  addEventListener('pointermove', (e) => {
    mouse.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1)
    parallax.set(mouse.x, mouse.y)
    mouseActive = 1
  })
  document.addEventListener('pointerleave', () => (mouseActive = 0))

  addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight
    camera.position.z = innerWidth < 768 ? 10 : 7.5
    camera.updateProjectionMatrix()
    renderer.setSize(innerWidth, innerHeight)
    composer.setSize(innerWidth, innerHeight)
    uniforms.uAspect.value = camera.aspect
  })
  dispatchEvent(new Event('resize'))

  const timer = new THREE.Timer()
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t

  function tick(now: number) {
    timer.update(now)
    const dt = Math.min(timer.getDelta(), 0.05)
    const k = 1 - Math.pow(0.0015, dt)
    uniforms.uTime.value += reduced ? dt * 0.2 : dt

    current.shape = lerp(current.shape, target.shape, k * 0.9)
    current.x = lerp(current.x, isMobile ? 0 : target.x, k)
    current.y = lerp(current.y, target.y, k)
    current.scale = lerp(current.scale, target.scale, k)
    current.opacity = lerp(current.opacity, target.opacity * intro, k)

    uniforms.uShape.value = Math.abs(current.shape - target.shape) < 0.001 ? target.shape : current.shape
    uniforms.uOpacity.value = current.opacity
    uniforms.uMouse.value.lerp(mouse, 0.15)
    uniforms.uMouseStrength.value = lerp(uniforms.uMouseStrength.value, mouseActive, 0.08)
    uniforms.uScrollVel.value = lerp(uniforms.uScrollVel.value, scrollVel, 0.1)

    group.position.set(current.x, current.y, 0)
    group.scale.setScalar(current.scale)
    const t = uniforms.uTime.value
    const TAU = Math.PI * 2
    if (target.shape === 2) {
      points.rotation.y = lerp(points.rotation.y, Math.round(points.rotation.y / Math.PI) * Math.PI, k)
      points.rotation.x += dt * 0.5
    } else {
      points.rotation.y += dt * 0.08
      points.rotation.x = lerp(points.rotation.x, Math.round(points.rotation.x / TAU) * TAU, k)
    }
    group.rotation.x = lerp(group.rotation.x, -parallax.y * 0.18 + Math.sin(t * 0.2) * 0.05, 0.05)
    group.rotation.z = lerp(group.rotation.z, parallax.x * 0.08, 0.05)

    composer.render()
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)

  return {
    setScene(i: number) {
      Object.assign(target, SCENES[Math.max(0, Math.min(SCENES.length - 1, i))])
    },
    setScrollVelocity(v: number) {
      scrollVel = Math.max(-3, Math.min(3, v / 40))
    },
    reveal() {
      intro = 1
    },
  }
}
