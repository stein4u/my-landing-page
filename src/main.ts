import './style.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import { createScene } from './scene'
import { initCursor, initMagnetic, initTilt, initClock, Scramble } from './ui'

gsap.registerPlugin(ScrollTrigger, SplitText)

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!
const $$ = <T extends HTMLElement = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)]

const scene = createScene($<HTMLCanvasElement>('#gl'))

// ---------- smooth scroll ----------
const lenis = new Lenis({ lerp: 0.09, smoothWheel: !reduced })
lenis.stop()
lenis.on('scroll', (l: Lenis) => {
  ScrollTrigger.update()
  scene.setScrollVelocity(l.velocity)
  $('.progress span').style.transform = `scaleY(${l.progress})`
  document.body.classList.toggle('is-scrolled', l.scroll > 40)
})
gsap.ticker.add((t) => lenis.raf(t * 1000))
gsap.ticker.lagSmoothing(0)

$$<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
  a.addEventListener('click', (e) => {
    e.preventDefault()
    const id = a.getAttribute('href')!
    lenis.scrollTo(id === '#top' ? 0 : id, { duration: 1.6 })
  }),
)

// ---------- boot loader ----------
const BOOT_LOG = [
  'POWER-ON RESET .................................. OK',
  'BL1  : loading bootloader from UFS 4.0 ........... OK',
  'DRAM : training LPDDR @ 8533 MT/s ................ OK',
  'FTL  : mount — wear-level map restored ........... OK',
  'DVFS : table loaded, 14 OPPs per cluster ......... OK',
  'CP   : slim modem link up ........................ OK',
  'TIER-1 : APPLE · META · GOOGLE · SAMSUNG ......... OK',
  'V&V  : silicon validation suite .................. PASS',
  'LAUNCH stein.park',
]

function runLoader() {
  return new Promise<void>((resolve) => {
    const log = $('#loaderLog')
    const count = $('#loaderCount')
    const bar = $('#loaderBar')
    const state = { p: 0 }
    let shown = 0
    gsap.to(state, {
      p: 100,
      duration: reduced ? 0.4 : 2.4,
      ease: 'power2.inOut',
      onUpdate() {
        const p = Math.round(state.p)
        count.textContent = String(p).padStart(3, '0')
        bar.style.transform = `scaleX(${state.p / 100})`
        const target = Math.floor((state.p / 100) * BOOT_LOG.length)
        while (shown < target) {
          const line = document.createElement('p')
          line.innerHTML = `<span>[${(shown * 0.0517).toFixed(4)}]</span> ${BOOT_LOG[shown]}`
          log.appendChild(line)
          shown++
        }
      },
      onComplete() {
        gsap.timeline()
          .to('#loader', { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut', delay: 0.15 })
          .call(resolve, [], 0.6)
          .set('#loader', { display: 'none' })
      },
    })
  })
}

// ---------- hero ----------
function heroIntro() {
  scene.reveal()
  const words = $$('[data-split]').map((el) => new SplitText(el, { type: 'chars' }))
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
  words.forEach((s, i) =>
    tl.from(s.chars, { yPercent: 120, rotate: 8, duration: 1.4, stagger: 0.05 }, i * 0.15),
  )
  tl.from('.hero__top > *', { y: -20, opacity: 0, duration: 1, stagger: 0.08 }, 0.2)
    .from('.reveal-up', { y: 30, opacity: 0, duration: 1.2, stagger: 0.12 }, 0.5)
    .from('.hero__role', { opacity: 0, duration: 0.6 }, 0.8)
    .from('.hero__scroll', { opacity: 0, duration: 1 }, 1)
    .from('.hero__brands > .mono, .hero__brands-row', { y: 20, opacity: 0, duration: 1, stagger: 0.1 }, 0.9)
    .from('.hero__brands-row .brand', { y: 16, scale: 0.4, opacity: 0, duration: 1, stagger: 0.1, ease: 'back.out(2.2)' }, 1.1)
    .from('.nav > *', { y: -30, opacity: 0, duration: 1, stagger: 0.06 }, 0.3)

  const roles = [
    'Silicon-validated systems thinker',
    'Tier-1 AP verification & validation',
    'CP / Slim Modem silicon V&V',
    'FTL & NAND firmware architect',
    'Exploring agentic AI',
  ]
  const scr = new Scramble($('#roleScramble'))
  let i = 0
  const next = () => scr.set(roles[i++ % roles.length]).then(() => gsap.delayedCall(2.6, next))
  gsap.delayedCall(1.2, next)

  gsap.to('.hero__center', {
    yPercent: -25, opacity: 0, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  })
}

// ---------- scroll choreography ----------
function scrollScenes() {
  const sections = $$('[data-scene]')
  const pickScene = () => {
    const line = innerHeight * 0.55
    const sec = sections.find((s) => {
      const r = s.getBoundingClientRect()
      return r.top <= line && r.bottom > line
    })
    if (sec) scene.setScene(Number(sec.dataset.scene))
  }
  lenis.on('scroll', pickScene)
  ScrollTrigger.addEventListener('refresh', pickScene)

  $$('[data-split-title]').forEach((el) => {
    const s = new SplitText(el, { type: 'lines', mask: 'lines' })
    gsap.from(s.lines, {
      yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 85%' },
    })
  })

  $$('.section__label').forEach((el) =>
    gsap.from(el, { x: -30, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }),
  )

  // about
  const words = new SplitText('[data-words]', { type: 'words' })
  gsap.fromTo(words.words, { opacity: 0.12 }, {
    opacity: 1, stagger: 0.05, ease: 'none',
    scrollTrigger: { trigger: '.about__statement', start: 'top 80%', end: 'bottom 45%', scrub: true },
  })
  gsap.fromTo('.about__portrait-inner', { clipPath: 'inset(100% 0 0 0)' }, {
    clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: 'expo.inOut',
    scrollTrigger: { trigger: '.about__portrait', start: 'top 75%' },
  })
  gsap.fromTo('.about__portrait img', { scale: 1.35 }, {
    scale: 1, ease: 'none',
    scrollTrigger: { trigger: '.about__portrait', start: 'top bottom', end: 'bottom top', scrub: true },
  })
  gsap.from('.about__body, .stat', {
    y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out',
    scrollTrigger: { trigger: '.about__body', start: 'top 85%' },
  })
  gsap.from('.stat__logos .brand', {
    scale: 0, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'back.out(2.5)',
    scrollTrigger: { trigger: '.stats', start: 'top 85%' },
  })
  $$('[data-count]').forEach((el) => {
    const v = { n: 0 }
    gsap.to(v, {
      n: Number(el.dataset.count), duration: 2, ease: 'power3.out',
      onUpdate: () => (el.textContent = String(Math.round(v.n))),
      scrollTrigger: { trigger: el, start: 'top 90%' },
    })
  })

  // journey — horizontal pinned track
  const track = $('.journey__track')
  const dist = () => track.scrollWidth - innerWidth
  const horiz = gsap.to(track, {
    x: () => -dist(), ease: 'none',
    scrollTrigger: {
      trigger: '.journey__pin', pin: true, scrub: 1, start: 'top top',
      end: () => `+=${dist()}`, invalidateOnRefresh: true,
    },
  })
  $$('.era').forEach((era) => {
    const visibleBeforePin = era.offsetLeft < innerWidth * 0.8
    gsap.from(era.querySelectorAll('.era__logos, .era__body, .era--end > p'), {
      y: 60, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: visibleBeforePin
        ? { trigger: '.journey__pin', start: 'top 75%' }
        : { trigger: era, containerAnimation: horiz, start: 'left 80%' },
    })
    const year = era.querySelector('.era__year, .era__end-big')
    if (year) {
      gsap.fromTo(year, { xPercent: 30 }, {
        xPercent: -30, ease: 'none',
        scrollTrigger: { trigger: era, containerAnimation: horiz, start: 'left right', end: 'right left', scrub: true },
      })
    }
  })

  // work
  gsap.from('.card', {
    y: 100, opacity: 0, rotateX: -15, duration: 1.2, ease: 'expo.out', stagger: { each: 0.08, grid: 'auto', from: 'start' },
    scrollTrigger: { trigger: '.cards', start: 'top 80%' },
  })
  $$<HTMLElement>('.roots__circuit path').forEach((p) => {
    const len = (p as unknown as SVGPathElement).getTotalLength()
    gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, {
      strokeDashoffset: 0, ease: 'none',
      scrollTrigger: { trigger: '.roots', start: 'top 80%', end: 'center 50%', scrub: true },
    })
  })
  gsap.from('.root', {
    y: 50, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out',
    scrollTrigger: { trigger: '.roots__grid', start: 'top 85%' },
  })

  // now
  gsap.from('.interest', {
    y: 120, opacity: 0, duration: 1.4, stagger: 0.15, ease: 'expo.out',
    scrollTrigger: { trigger: '.interests', start: 'top 80%' },
  })

  // evidence
  gsap.from('.panel.is-active li', {
    x: -40, opacity: 0, duration: 1, stagger: 0.08, ease: 'power3.out',
    scrollTrigger: { trigger: '.panels', start: 'top 85%' },
  })

  // contact
  gsap.from('.contact__sub, .contact__actions > *', {
    y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: 'power3.out',
    scrollTrigger: { trigger: '.contact__sub', start: 'top 90%' },
  })

  // velocity-reactive marquees
  const skew = gsap.quickTo('.skills__track, .partners__track', 'skewX', { duration: 0.4, ease: 'power3' })
  lenis.on('scroll', (l: Lenis) => skew(gsap.utils.clamp(-12, 12, l.velocity * -0.6)))
}

// ---------- tabs ----------
function initTabs() {
  const tabs = $$<HTMLButtonElement>('.tab')
  const indicator = $('.tabs__indicator')
  const place = (t: HTMLElement) =>
    gsap.to(indicator, { x: t.offsetLeft, width: t.offsetWidth, duration: 0.6, ease: 'expo.out' })
  tabs.forEach((t) =>
    t.addEventListener('click', () => {
      tabs.forEach((x) => x.classList.toggle('is-active', x === t))
      place(t)
      $$('.panel').forEach((p) => {
        const on = p.dataset.panel === t.dataset.tab
        p.classList.toggle('is-active', on)
        if (on) gsap.fromTo(p.children, { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, stagger: 0.07, ease: 'power3.out' })
      })
    }),
  )
  requestAnimationFrame(() => place(tabs[0]))
  addEventListener('resize', () => place(tabs.find((t) => t.classList.contains('is-active'))!))
}

function initCopy() {
  const toast = $('#toast')
  $('#copyEmail').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('csteinpark@gmail.com') } catch { /* clipboard blocked */ }
    gsap.timeline()
      .fromTo(toast, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(2)' })
      .to(toast, { y: 30, opacity: 0, duration: 0.4, delay: 1.8 })
  })
}

// ---------- boot ----------
initCursor()
initMagnetic()
initTilt()
initClock()
initTabs()
initCopy()

history.scrollRestoration = 'manual'
scrollTo(0, 0)

Promise.all([document.fonts.ready, runLoader()]).then(() => {
  heroIntro()
  scrollScenes()
  lenis.start()
  ScrollTrigger.refresh()
})
