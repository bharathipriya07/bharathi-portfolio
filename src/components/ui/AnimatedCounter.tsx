import { useEffect, useState } from 'react'
import { useInView } from '@/hooks/useInView'

interface AnimatedCounterProps {
  value: string
  suffix?: string
  duration?: number
}

export default function AnimatedCounter({ value, suffix = '', duration = 1200 }: AnimatedCounterProps) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.5)
  const [display, setDisplay] = useState('0')

  const numeric = parseFloat(value)
  const isNumeric = !Number.isNaN(numeric)

  useEffect(() => {
    if (!inView || !isNumeric) {
      if (!isNumeric) setDisplay(value)
      return
    }

    const start = performance.now()
    const decimals = value.includes('.') ? value.split('.')[1].length : 0

    let frame: number
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = numeric * eased
      setDisplay(current.toFixed(decimals))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, isNumeric, numeric, duration, value])

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  )
}
