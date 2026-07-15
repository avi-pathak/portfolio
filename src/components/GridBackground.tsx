import { useEffect, useRef } from 'react'

/**
 * Interactive dot grid that lights up around the cursor.
 * Pure canvas, pointer-driven, respects reduced motion.
 */
export default function GridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return
    const ctx: CanvasRenderingContext2D = context
    const cv: HTMLCanvasElement = canvas

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const GAP = 30
    const RADIUS = 130

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    const mouse = { x: -9999, y: -9999 }
    let raf = 0

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = cv.clientWidth
      height = cv.clientHeight
      cv.width = width * dpr
      cv.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function draw() {
      const dotBase =
        getComputedStyle(document.documentElement).getPropertyValue('--dot-base').trim() ||
        '148, 163, 184'
      ctx.clearRect(0, 0, width, height)

      // soft radial glow that follows the cursor
      if (mouse.x > -9000) {
        const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, RADIUS)
        glow.addColorStop(0, 'rgba(74, 222, 128, 0.10)')
        glow.addColorStop(1, 'rgba(74, 222, 128, 0)')
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, RADIUS, 0, Math.PI * 2)
        ctx.fill()
      }

      for (let x = 0; x < width; x += GAP) {
        for (let y = 0; y < height; y += GAP) {
          const dx = x - mouse.x
          const dy = y - mouse.y
          const dist = Math.hypot(dx, dy)
          const t = Math.max(0, 1 - dist / RADIUS)
          const eased = t * t
          // thinner base dots, subtle green lift near the cursor
          const base = 0.035
          const alpha = base + eased * 0.7
          const size = 0.7 + eased * 1.1
          if (t > 0.02) {
            ctx.fillStyle = `rgba(74, 222, 128, ${alpha})`
          } else {
            ctx.fillStyle = `rgba(${dotBase}, ${base})`
          }
          ctx.beginPath()
          ctx.arc(x, y, size, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      raf = requestAnimationFrame(draw)
    }

    function onMove(e: PointerEvent) {
      const rect = cv.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    function onLeave() {
      mouse.x = -9999
      mouse.y = -9999
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerleave', onLeave)

    if (reduce) {
      draw()
      cancelAnimationFrame(raf)
    } else {
      draw()
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
      aria-hidden
    />
  )
}
