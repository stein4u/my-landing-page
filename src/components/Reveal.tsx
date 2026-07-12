import { useEffect, useRef, type ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  className?: string
  as?: 'div' | 'li'
}

export function Reveal({ children, className = '', as = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const classes = `reveal ${className}`.trim()
  const setRef = (el: HTMLElement | null) => {
    ref.current = el
  }

  if (as === 'li') {
    return (
      <li ref={setRef} className={classes}>
        {children}
      </li>
    )
  }

  return (
    <div ref={setRef} className={classes}>
      {children}
    </div>
  )
}
