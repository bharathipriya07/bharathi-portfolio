import { useEffect, useRef, useState } from 'react'
import { useIsTouchDevice } from '@/hooks/useIsTouchDevice'

export default function CustomCursor() {
  const isTouch = useIsTouchDevice()
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [isPointer, setIsPointer] = useState(false)

  useEffect(() => {
    if (isTouch) {
      document.documentElement.classList.remove('has-custom-cursor')
      return
    }
    document.documentElement.classList.add('has-custom-cursor')

    let ringX = 0
    let ringY = 0
    let targetX = 0
    let targetY = 0
    let frame: number

    function handleMove(e: MouseEvent) {
      targetX = e.clientX
      targetY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${targetX}px, ${targetY}px)`
      }

      const el = document.elementFromPoint(e.clientX, e.clientY)
      const interactive = !!el?.closest('a, button, input, textarea, [role="button"]')
      setIsPointer(interactive)
    }

    function animateRing() {
      ringX += (targetX - ringX) * 0.18
      ringY += (targetY - ringY) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px)`
      }
      frame = requestAnimationFrame(animateRing)
    }

    window.addEventListener('mousemove', handleMove)
    frame = requestAnimationFrame(animateRing)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      cancelAnimationFrame(frame)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [isTouch])

  if (isTouch) return null

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-glow"
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className={`pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,border-color] duration-200 ease-out ${
          isPointer
            ? 'h-10 w-10 border-cyan-glow/70 bg-cyan-glow/5'
            : 'h-7 w-7 border-white/25'
        }`}
        aria-hidden="true"
      />
    </>
  )
}
