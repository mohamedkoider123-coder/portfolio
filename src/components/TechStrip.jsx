import { useEffect, useRef, useState } from 'react'
import { marquee } from '../data/content'

const SPEED = 55 // px per second, the idle auto-scroll

// Horizontal tech strip at the end of the page. It scrolls on its own in a
// seamless loop; grab it with a mouse or a finger and it follows, then carries
// on when you let go. Arrow keys work when it has focus.
export default function TechStrip() {
  const ref = useRef(null)
  const drag = useRef({ active: false, startX: 0, startLeft: 0 })
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const track = el.querySelector('.strip-track')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let last = performance.now()
    let loop = 0

    const measure = () => { loop = track ? track.scrollWidth / 2 : 0 }
    measure()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    if (ro && track) ro.observe(track)
    window.addEventListener('resize', measure)

    const wrap = () => {
      if (!loop) return
      if (el.scrollLeft >= loop) el.scrollLeft -= loop
      else if (el.scrollLeft < 0) el.scrollLeft += loop
    }

    const tick = (now) => {
      const dt = Math.min(now - last, 80)
      last = now
      if (!reduce && !drag.current.active) {
        el.scrollLeft += (SPEED * dt) / 1000
        wrap()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const onKey = (e) => {
      if (e.key === 'ArrowRight') { el.scrollLeft += 240; wrap(); e.preventDefault() }
      if (e.key === 'ArrowLeft') { el.scrollLeft -= 240; wrap(); e.preventDefault() }
    }
    el.addEventListener('keydown', onKey)

    return () => {
      cancelAnimationFrame(raf)
      ro?.disconnect()
      window.removeEventListener('resize', measure)
      el.removeEventListener('keydown', onKey)
    }
  }, [])

  const onPointerDown = (e) => {
    const el = ref.current
    drag.current = { active: true, startX: e.clientX, startLeft: el.scrollLeft }
    setDragging(true)
    try { el.setPointerCapture(e.pointerId) } catch { /* pointer capture is best-effort */ }
  }

  const onPointerMove = (e) => {
    if (!drag.current.active) return
    const el = ref.current
    const dx = e.clientX - drag.current.startX
    const loop = el.querySelector('.strip-track')?.scrollWidth / 2 || 0
    let target = drag.current.startLeft - dx
    // scrollLeft cannot go negative, so wrap the target into the loop by hand:
    // the track is rendered twice, so the seam is invisible.
    if (loop) target = ((target % loop) + loop) % loop
    el.scrollLeft = target
    drag.current.startLeft = target + dx
  }

  const endDrag = (e) => {
    if (!drag.current.active) return
    drag.current.active = false
    setDragging(false)
    try { ref.current?.releasePointerCapture?.(e.pointerId) } catch { /* ignore */ }
  }

  const items = (copy) => (
    <ul className="strip-list" aria-hidden={copy ? 'true' : undefined}>
      {marquee.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )

  return (
    <section className="strip-band" aria-label="Tools and technologies">
      <div
        ref={ref}
        className={`strip${dragging ? ' is-dragging' : ''}`}
        tabIndex={0}
        role="group"
        aria-label="Technology strip, drag or use the arrow keys to explore"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="strip-track">
          {items(false)}
          {items(true)}
        </div>
      </div>
      <p className="strip-hint" aria-hidden="true">drag or swipe to explore</p>
    </section>
  )
}
