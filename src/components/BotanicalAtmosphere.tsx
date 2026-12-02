import { useEffect, useRef } from 'react'

interface PollenMote {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  alpha: number
  phase: number
  warm: boolean
}

export default function BotanicalAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let disposed = false
    let rafId = 0
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const motes: PollenMote[] = Array.from({ length: 46 }, (_, i) => ({
      x: (i * 0.173) % 1,
      y: (i * 0.317) % 1,
      r: 0.9 + (i % 4) * 0.55,
      vx: 0.00014 + (i % 5) * 0.00005,
      vy: -0.00018 - (i % 4) * 0.00005,
      alpha: 0.22 + (i % 5) * 0.11,
      phase: i * 0.65,
      warm: i % 3 !== 0,
    }))

    function resize() {
      const parent = canvas!.parentElement
      const w = parent ? parent.clientWidth : window.innerWidth
      const h = parent ? parent.clientHeight : window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas!.width = Math.round(w * dpr)
      canvas!.height = Math.round(h * dpr)
      canvas!.style.width = `${w}px`
      canvas!.style.height = `${h}px`
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function drawFrame(nowMs: number) {
      if (disposed) return
      const w = canvas!.clientWidth
      const h = canvas!.clientHeight
      if (w === 0 || h === 0) return

      const t = nowMs * 0.001
      ctx!.clearRect(0, 0, w, h)

      // Diagonal volumetric sunlight god-rays piercing the mossy canopy
      ctx!.save()
      ctx!.globalCompositeOperation = 'screen'
      const rays = [
        { x0: w * 0.12, wTop: w * 0.18, wBot: w * 0.38, shift: 16, alpha: 0.09 },
        { x0: w * 0.42, wTop: w * 0.14, wBot: w * 0.32, shift: 24, alpha: 0.12 },
        { x0: w * 0.68, wTop: w * 0.12, wBot: w * 0.28, shift: 12, alpha: 0.07 },
      ]

      rays.forEach((ray, idx) => {
        const sway = prefersReduced ? 0 : Math.sin(t * 0.28 + idx * 1.3) * ray.shift
        const breath = prefersReduced ? 1 : 0.84 + 0.16 * Math.sin(t * 0.45 + idx)
        const grad = ctx!.createLinearGradient(ray.x0, 0, ray.x0 + w * 0.24, h)
        grad.addColorStop(0, `rgba(248, 240, 218, ${ray.alpha * breath})`)
        grad.addColorStop(0.55, `rgba(224, 236, 206, ${ray.alpha * 0.48 * breath})`)
        grad.addColorStop(1, 'rgba(200, 224, 192, 0)')

        ctx!.fillStyle = grad
        ctx!.beginPath()
        ctx!.moveTo(ray.x0 + sway, 0)
        ctx!.lineTo(ray.x0 + ray.wTop + sway, 0)
        ctx!.lineTo(ray.x0 + w * 0.26 + ray.wBot + sway * 1.4, h)
        ctx!.lineTo(ray.x0 + w * 0.14 + sway * 1.4, h)
        ctx!.closePath()
        ctx!.fill()
      })

      // Soft botanical canopy bloom center
      const centerBreath = prefersReduced ? 1 : 0.88 + 0.12 * Math.sin(t * 0.5)
      const radial = ctx!.createRadialGradient(w * 0.5, h * 0.36, 10, w * 0.5, h * 0.36, Math.max(w, h) * 0.46)
      radial.addColorStop(0, `rgba(246, 233, 238, ${0.09 * centerBreath})`)
      radial.addColorStop(0.5, `rgba(146, 186, 148, ${0.05 * centerBreath})`)
      radial.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx!.fillStyle = radial
      ctx!.fillRect(0, 0, w, h)
      ctx!.restore()

      // Backlit floating pollen & botanical dust motes
      ctx!.save()
      for (const m of motes) {
        const px = prefersReduced ? m.x * w : ((m.x + t * m.vx * 18) % 1) * w
        const py = prefersReduced ? m.y * h : ((m.y + t * m.vy * 18 + 1) % 1) * h
        const shimmer = prefersReduced ? 0.75 : 0.45 + 0.55 * Math.sin(t * 1.3 + m.phase)
        ctx!.fillStyle = m.warm
          ? `rgba(255, 244, 224, ${m.alpha * shimmer})`
          : `rgba(240, 180, 196, ${m.alpha * 0.85 * shimmer})`
        ctx!.beginPath()
        ctx!.arc(px, py, m.r, 0, Math.PI * 2)
        ctx!.fill()
      }
      ctx!.restore()

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame)
      }
    }

    resize()
    if (prefersReduced) {
      drawFrame(0)
    } else {
      rafId = requestAnimationFrame(drawFrame)
    }

    window.addEventListener('resize', resize)
    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-0"
    />
  )
}
