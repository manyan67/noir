import { useEffect, useRef, useState } from 'react'

export function ScrollReveal({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeElements, setActiveElements] = useState<Set<Element>>(new Set())

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveElements((prev) => {
              const next = new Set(prev)
              next.add(entry.target)
              return next
            })
          }
        })
      },
      { threshold: 0.1, rootMargin: '-10% 0px -10% 0px' },
    )

    if (containerRef.current) {
      const elements = containerRef.current.querySelectorAll('.reveal')
      elements.forEach((el) => observer.observe(el))
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="min-h-screen">
      {children}
    </div>
  )
}