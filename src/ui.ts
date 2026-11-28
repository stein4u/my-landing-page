import gsap from 'gsap'

export const isTouch = matchMedia('(hover: none), (pointer: coarse)').matches

export function initCursor() {
  if (isTouch) return
  const root = document.querySelector<HTMLElement>('.cursor')!
  const dot = root.querySelector<HTMLElement>('.cursor__dot')!
  const ring = root.querySelector<HTMLElement>('.cursor__ring')!
  const label = root.querySelector<HTMLElement>('.cursor__label')!
  const dx = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3' })
  const dy = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3' })
  const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' })
  const ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' })

  addEventListener('pointermove', (e) => {
    dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY)
    root.classList.add('is-visible')
  })
  document.addEventListener('pointerleave', () => root.classList.remove('is-visible'))
  addEventListener('pointerdown', () => root.classList.add('is-down'))
  addEventListener('pointerup', () => root.classList.remove('is-down'))

  document.addEventListener('pointerover', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], [data-hover], a, button')
    if (!t) { root.classList.remove('is-hover', 'is-label'); return }
    const text = t.dataset.cursor
    root.classList.toggle('is-label', !!text)
    root.classList.toggle('is-hover', !text)
    if (text) label.textContent = text
  })
}

export function initMagnetic() {
  if (isTouch) return
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect()
      xTo((e.clientX - (r.left + r.width / 2)) * 0.35)
      yTo((e.clientY - (r.top + r.height / 2)) * 0.35)
    })
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0) })
  })
}

export function initTilt() {
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      el.style.setProperty('--mx', `${px * 100}%`)
      el.style.setProperty('--my', `${py * 100}%`)
      if (!isTouch) {
        gsap.to(el, { rotateY: (px - 0.5) * 12, rotateX: (0.5 - py) * 12, duration: 0.5, ease: 'power2.out' })
      }
    })
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' })
    })
  })
}

const GLYPHS = '!<>-_\\/[]{}—=+*^?#01ABCDEF'

export class Scramble {
  private frame = 0
  private queue: { from: string; to: string; start: number; end: number; char?: string }[] = []
  private raf = 0
  private resolve?: () => void

  constructor(private el: HTMLElement) {}

  set(text: string) {
    const old = this.el.textContent ?? ''
    const len = Math.max(old.length, text.length)
    this.queue = []
    for (let i = 0; i < len; i++) {
      const start = Math.floor(Math.random() * 30)
      this.queue.push({ from: old[i] ?? '', to: text[i] ?? '', start, end: start + Math.floor(Math.random() * 30) + 10 })
    }
    cancelAnimationFrame(this.raf)
    this.frame = 0
    return new Promise<void>((res) => { this.resolve = res; this.update() })
  }

  private update = () => {
    let out = ''
    let done = 0
    for (const q of this.queue) {
      if (this.frame >= q.end) { done++; out += q.to }
      else if (this.frame >= q.start) {
        if (!q.char || Math.random() < 0.28) q.char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        out += `<span class="glyph">${q.char}</span>`
      } else out += q.from
    }
    this.el.innerHTML = out
    if (done === this.queue.length) this.resolve?.()
    else { this.frame++; this.raf = requestAnimationFrame(this.update) }
  }
}

export function initClock() {
  const el = document.getElementById('clock')!
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
  const tick = () => (el.textContent = fmt.format(new Date()))
  tick()
  setInterval(tick, 1000)
}
