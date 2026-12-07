import { useEffect, useRef, useState } from 'react'
import { Repeat2 } from 'lucide-react'
import { ChessAvatar } from './lab/ChessAvatar'

export function PortraitPortal({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  const [flipped, setFlipped] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => {
    if (!open) setFlipped(false)
  }, [open])
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const enter = () => {
    if (flipped || open) return
    setFlipped(true)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    timer.current = window.setTimeout(onOpen, reduce ? 0 : 850)
  }
  return (
    <div className="hero-visual portrait-stage">
      <button className={`portrait-portal${flipped ? ' is-flipped' : ''}`} type="button"
        onClick={enter} aria-label="Flip portrait and enter the hidden laboratory" aria-haspopup="dialog">
        <span className="portrait-spin">
          <span className="portrait-face portrait-front">
            <img className="hero-portrait" src={`${import.meta.env.BASE_URL}portrait/bhargav-chataut.jpg`}
              alt="Bhargav Chataut" fetchPriority="high" decoding="async" />
          </span>
          <span className="portrait-face portrait-back" aria-hidden="true"><ChessAvatar /></span>
        </span>
        <span className="portrait-spark" aria-hidden="true"><Repeat2 size={21} strokeWidth={1.7} /></span>
      </button>
    </div>
  )
}
