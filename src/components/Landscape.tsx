import { useEffect, useRef } from 'react'

export function Landscape() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0,
      tick = 0,
      visible = true
    const cursor = { x: 0, y: 0 }
    const draw = () => {
      const w = canvas.clientWidth,
        h = canvas.clientHeight
      const dpr = Math.min(devicePixelRatio, 2)
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr
        canvas.height = h * dpr
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const light = document.documentElement.dataset.theme === 'light'
      const project = (x: number, z: number) => {
        const elevation =
          Math.exp(-((x - 0.2) ** 2 * 7 + (z + 0.15) ** 2 * 5)) * 0.7 +
          Math.exp(-((x + 0.65) ** 2 * 12 + (z - 0.35) ** 2 * 10)) * 0.35 +
          Math.sin(x * 4 + z * 3) * 0.035
        return [
          w * 0.51 + (x - z * 0.46) * w * 0.34 + cursor.x * (z + 1) * 7,
          h * 0.61 +
            (z * 0.42 + x * 0.17 - elevation) * h * 0.67 +
            cursor.y * 6,
        ]
      }
      for (let z = -1; z <= 1; z += 0.065) {
        ctx.beginPath()
        for (let x = -1; x <= 1.001; x += 0.025) {
          const [px, py] = project(x, z)
          if (x === -1) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        }
        ctx.strokeStyle = light
          ? 'rgba(73,85,151,.30)'
          : 'rgba(165,180,252,.32)'
        ctx.lineWidth = 0.65
        ctx.stroke()
      }
      for (let x = -1; x <= 1; x += 0.09)
        for (let z = -1; z <= 1; z += 0.1) {
          const [px, py] = project(x, z)
          ctx.fillStyle = light
            ? 'rgba(73,85,151,.35)'
            : 'rgba(201,210,255,.42)'
          ctx.fillRect(px, py, 1, 1)
        }
      for (let i = 0; i < 8; i++) {
        ctx.beginPath()
        for (let j = 22; j >= 0; j--) {
          const t = tick * 0.003 + i * 0.81 - j * 0.008
          const [px, py] = project(
            Math.sin(t) * 0.85,
            Math.cos(t * 0.7 + i) * 0.8,
          )
          if (j === 22) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        }
        ctx.strokeStyle = light ? '#6173bc' : '#a5b4fc'
        ctx.lineWidth = 1.3
        ctx.stroke()
        const [px, py] = project(
          Math.sin(tick * 0.003 + i * 0.81) * 0.85,
          Math.cos((tick * 0.003 + i * 0.81) * 0.7 + i) * 0.8,
        )
        ctx.beginPath()
        ctx.arc(px, py, 2.4, 0, Math.PI * 2)
        ctx.shadowColor = '#a5b4fc'
        ctx.shadowBlur = 12
        ctx.fillStyle = light ? '#495997' : '#f2f0eb'
        ctx.fill()
        ctx.shadowBlur = 0
      }
      if (!reduced.matches && visible && !document.hidden) tick++
      frame =
        visible && !reduced.matches && !document.hidden
          ? requestAnimationFrame(draw)
          : 0
    }
    const refresh = () => {
      cancelAnimationFrame(frame)
      draw()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) refresh()
      else {
        cancelAnimationFrame(frame)
        frame = 0
      }
    })
    const resize = new ResizeObserver(refresh)
    resize.observe(canvas)
    const theme = new MutationObserver(refresh)
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    reduced.addEventListener('change', refresh)
    document.addEventListener('visibilitychange', refresh)
    observer.observe(canvas)
    const move = (event: PointerEvent) => {
      if (reduced.matches) return
      const r = canvas.getBoundingClientRect()
      cursor.x = (event.clientX - r.left) / r.width - 0.5
      cursor.y = (event.clientY - r.top) / r.height - 0.5
    }
    canvas.addEventListener('pointermove', move)
    draw()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize.disconnect()
      theme.disconnect()
      reduced.removeEventListener('change', refresh)
      document.removeEventListener('visibilitychange', refresh)
      canvas.removeEventListener('pointermove', move)
    }
  }, [])
  return (
    <div className="landscape">
      <canvas
        ref={ref}
        role="img"
        aria-label="A contour landscape with luminous agents navigating its learned terrain"
      />
    </div>
  )
}
