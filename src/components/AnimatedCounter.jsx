import { useState, useEffect, useRef, useCallback } from 'react'
import { useInView } from 'react-intersection-observer'

export default function AnimatedCounter({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 })
  const hasAnimated = useRef(false)

  const animate = useCallback(() => {
    if (hasAnimated.current) return
    hasAnimated.current = true

    const start = performance.now()
    const step = (now) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration])

  useEffect(() => {
    if (inView) animate()
  }, [inView, animate])

  return (
    <div ref={ref} className="text-center">
      <div className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-cat-yellow mb-2">
        {count}{suffix}
      </div>
    </div>
  )
}
