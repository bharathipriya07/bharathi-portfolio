import { useEffect, useRef } from 'react'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  layer: number
  pulse: number
  pulseSpeed: number
}

interface NeuralCanvasProps {
  className?: string
  density?: number
}

/**
 * Renders an abstract neural-network / data-particle animation:
 * nodes drift slowly, nearby nodes connect with a faint gradient line,
 * and each node pulses on its own cycle to suggest activation —
 * a visual metaphor for "data becoming intelligence".
 */
export default function NeuralCanvas({ className, density = 0.00009 }: NeuralCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let nodes: Node[] = []
    let animationFrame: number
    let mouseX = -9999
    let mouseY = -9999

    const CYAN = [34, 211, 238]
    const VIOLET = [139, 92, 246]

    function resize() {
      const parent = canvas!.parentElement
      width = parent ? parent.clientWidth : window.innerWidth
      height = parent ? parent.clientHeight : window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas!.width = width * dpr
      canvas!.height = height * dpr
      canvas!.style.width = `${width}px`
      canvas!.style.height = `${height}px`
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.max(24, Math.min(90, Math.floor(width * height * density)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        layer: Math.random(),
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.006 + Math.random() * 0.01,
      }))
    }

    function step() {
      ctx!.clearRect(0, 0, width, height)

      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        n.pulse += n.pulseSpeed

        if (n.x < -20) n.x = width + 20
        if (n.x > width + 20) n.x = -20
        if (n.y < -20) n.y = height + 20
        if (n.y > height + 20) n.y = -20
      }

      const maxDist = Math.min(width, height) * 0.18

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < maxDist) {
            const opacity = (1 - dist / maxDist) * 0.22
            const mix = (a.layer + b.layer) / 2
            const color = CYAN.map((c, idx) => c + (VIOLET[idx] - c) * mix)
            ctx!.strokeStyle = `rgba(${color[0]},${color[1]},${color[2]},${opacity})`
            ctx!.lineWidth = 0.6
            ctx!.beginPath()
            ctx!.moveTo(a.x, a.y)
            ctx!.lineTo(b.x, b.y)
            ctx!.stroke()
          }
        }
      }

      for (const n of nodes) {
        const dxm = n.x - mouseX
        const dym = n.y - mouseY
        const distToMouse = Math.sqrt(dxm * dxm + dym * dym)
        const proximity = Math.max(0, 1 - distToMouse / 160)

        const glow = (Math.sin(n.pulse) + 1) / 2
        const radius = 1.4 + glow * 1.4 + proximity * 2
        const color = CYAN.map((c, idx) => c + (VIOLET[idx] - c) * n.layer)
        const alpha = 0.45 + glow * 0.4 + proximity * 0.4

        ctx!.beginPath()
        ctx!.fillStyle = `rgba(${color[0]},${color[1]},${color[2]},${Math.min(alpha, 1)})`
        ctx!.arc(n.x, n.y, radius, 0, Math.PI * 2)
        ctx!.fill()
      }

      animationFrame = requestAnimationFrame(step)
    }

    function handleMouseMove(e: MouseEvent) {
      const rect = canvas!.getBoundingClientRect()
      mouseX = e.clientX - rect.left
      mouseY = e.clientY - rect.top
    }

    resize()
    window.addEventListener('resize', resize)
    canvas.addEventListener('mousemove', handleMouseMove)

    if (prefersReducedMotion) {
      step()
    } else {
      animationFrame = requestAnimationFrame(step)
    }

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', handleMouseMove)
    }
  }, [density])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
