import { trapDialogFocus } from '../dialogFocus'
import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { ChessAvatar } from './ChessAvatar'
import { ChessRoom } from './ChessRoom'
import {
  GAP,
  HEIGHT,
  Learner,
  newWorld,
  PLAYER_X,
  stateKey,
  step,
  WIDTH,
} from './engine'
import './laboratory.css'
function savedBest() {
  try {
    return Number(localStorage.getItem('particle-high-score')) || 0
  } catch {
    return 0
  }
}
export default function Laboratory({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const engine = useRef({
    world: newWorld(),
    learner: new Learner(),
    flap: false,
    running: false,
    best: savedBest(),
  })
  const [labView, setLabView] = useState<'chess' | 'learning'>('chess')
  const [mode, setMode] = useState<'human' | 'train' | 'agent'>('human')
  const [speed, setSpeed] = useState(20)
  const [running, setRunning] = useState(false)
  const [stats, setStats] = useState({
    score: 0,
    episodes: 0,
    best: savedBest(),
    agentBest: 0,
    epsilon: 0.5,
    history: [] as number[],
    dead: false,
  })
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const element = dialog.current!
    element.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = overflow
      previous?.focus({ preventScroll: true })
    }
  }, [])
  useEffect(() => {
    const state = engine.current
    state.world = newWorld()
    state.running = false
    state.flap = false
    setRunning(false)
  }, [mode])
  useEffect(() => {
    const state = engine.current
    let frame = 0,
      last = 0,
      accumulator = 0,
      lastUI = 0
    const draw = (time: number) => {
      const elapsed = last ? Math.min(50, time - last) : 0
      last = time
      if (state.running && !document.hidden) {
        accumulator += elapsed
        const count =
          mode === 'train'
            ? speed * 5
            : Math.min(3, Math.floor(accumulator / (1000 / 60)))
        if (mode !== 'train') accumulator -= count * (1000 / 60)
        for (let i = 0; i < count; i++) {
          const before = stateKey(state.world)
          const action =
            mode === 'human'
              ? state.flap
                ? 1
                : 0
              : state.learner.action(state.world, mode === 'train')
          state.flap = false
          const reward = step(state.world, action === 1)
          if (mode === 'train')
            state.learner.learn(before, action, reward, state.world)
          if (state.world.dead) {
            if (mode === 'human') {
              state.best = Math.max(state.best, state.world.score)
              try {
                localStorage.setItem('particle-high-score', String(state.best))
              } catch {
                /* Optional persistence. */
              }
              state.running = false
              setRunning(false)
              break
            } else state.world = newWorld()
          }
        }
      }
      const c = canvas.current!
      const ctx = c.getContext('2d')!
      const scale = Math.min(devicePixelRatio, 2)
      if (c.width !== WIDTH * scale) {
        c.width = WIDTH * scale
        c.height = HEIGHT * scale
      }
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      const light = document.documentElement.dataset.theme === 'light'
      ctx.fillStyle = light ? '#eae8e3' : '#101114'
      ctx.fillRect(0, 0, WIDTH, HEIGHT)
      ctx.strokeStyle = light ? '#d4d2cd' : '#242730'
      ctx.lineWidth = 0.5
      for (let y = 20; y < HEIGHT; y += 25) {
        ctx.beginPath()
        for (let x = 0; x <= WIDTH; x += 8) {
          const py = y + Math.sin(x * 0.015 + y) * 5
          if (x === 0) ctx.moveTo(x, py)
          else ctx.lineTo(x, py)
        }
        ctx.stroke()
      }
      for (const pipe of state.world.pipes) {
        ctx.fillStyle = light ? '#c8cce0' : '#252b42'
        ctx.strokeStyle = light ? '#6976a5' : '#626e9b'
        ctx.lineWidth = 1
        ctx.fillRect(pipe.x, 0, 34, pipe.center - GAP / 2)
        ctx.strokeRect(pipe.x, -1, 34, pipe.center - GAP / 2)
        ctx.fillRect(pipe.x, pipe.center + GAP / 2, 34, HEIGHT)
        ctx.strokeRect(pipe.x, pipe.center + GAP / 2, 34, HEIGHT)
      }
      ctx.fillStyle = light ? '#3c4d8a' : '#d9e0ff'
      ctx.shadowColor = '#a5b4fc'
      ctx.shadowBlur = 16
      ctx.beginPath()
      ctx.arc(PLAYER_X, state.world.y, 5, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0
      if (time - lastUI > 100) {
        setStats({
          score: state.world.score,
          episodes: state.learner.episodes,
          best: state.best,
          agentBest: state.learner.best,
          epsilon: state.learner.epsilon,
          history: [...state.learner.history],
          dead: state.world.dead,
        })
        lastUI = time
      }
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [mode, speed])
  const start = () => {
    const state = engine.current
    if (state.world.dead) state.world = newWorld()
    state.running = true
    state.flap = mode === 'human'
    setRunning(true)
    if (mode === 'human') canvas.current?.focus({ preventScroll: true })
  }
  const flap = () => {
    if (mode !== 'human') return
    if (!engine.current.running) start()
    else engine.current.flap = true
  }
  const averages = stats.history.reduce<number[]>((all, _, i, history) => {
    if (i % 10 === 0) {
      const group = history.slice(i, i + 10)
      all.push(group.reduce((a, b) => a + b, 0) / group.length)
    }
    return all
  }, [])
  const max = Math.max(1, ...averages)
  const points = averages
    .map(
      (n, i) =>
        `${20 + (i / Math.max(1, averages.length - 1)) * 440},${108 - (n / max) * 82}`,
    )
    .join(' ')
  return (
    <dialog
      className="lab-dialog"
      ref={dialog}
      onKeyDown={trapDialogFocus}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      aria-labelledby="lab-title"
    >
      <div className="lab-header">
        <div className="lab-identity">
          <div className="lab-avatar"><ChessAvatar /></div>
          <div>
            <p className="eyebrow">You found the laboratory</p>
            <h2 id="lab-title">The other side.</h2>
          </div>
        </div>
        <button
          className="theme-toggle"
          onClick={onClose}
          aria-label="Close laboratory"
        >
          <X size={19} />
        </button>
      </div>
      <p className="lab-intro">Less résumé, more play. Take a seat, make a move, or train a little agent.</p>
      <div className="lab-switch" aria-label="Laboratory experiments">
        <button aria-pressed={labView === 'chess'} onClick={() => { engine.current.running = false; setRunning(false); setLabView('chess') }}>♞ Chess room</button>
        <button aria-pressed={labView === 'learning'} onClick={() => setLabView('learning')}>✳ Learning arcade</button>
      </div>
      {labView === 'chess' && <ChessRoom />}
      <div className="lab-layout" hidden={labView !== 'learning'}>
        <div>
          <div className="lab-tabs" aria-label="Play mode">
            {(['human', 'train', 'agent'] as const).map((item) => (
              <button
                key={item}
                aria-pressed={mode === item}
                onClick={() => setMode(item)}
              >
                {item === 'human'
                  ? 'Human'
                  : item === 'train'
                    ? 'Train agent'
                    : 'Watch agent'}
              </button>
            ))}
          </div>
          <div className="game-surface">
            <canvas
              ref={canvas}
              tabIndex={0}
              role="button"
              aria-label={
                mode === 'human'
                  ? 'Particle game. Press Space or tap to flap.'
                  : 'Live agent simulation'
              }
              onPointerDown={flap}
              onKeyDown={(e) => {
                if (e.code === 'Space' || e.code === 'Enter') {
                  e.preventDefault()
                  flap()
                }
              }}
            />
            {!running && (
              <div className="game-overlay">
                <span>
                  {stats.dead && mode === 'human'
                    ? `Run complete · ${stats.score} gates`
                    : mode === 'human'
                      ? 'Find your way through.'
                      : 'Learning starts with trying.'}
                </span>
                <button className="primary-btn" onClick={start}>
                  {mode === 'human'
                    ? 'Play · Space or tap'
                    : mode === 'train'
                      ? 'Start training'
                      : 'Watch learned policy'}
                </button>
              </div>
            )}
          </div>
          <div className="game-controls">
            <span>
              {mode === 'human'
                ? 'Space / tap to rise · avoid the contours'
                : mode === 'train'
                  ? 'Exploration on · Q-table updates live'
                  : 'Exploration off · current learned policy'}
            </span>
            <button
              onClick={() => {
                if (!engine.current.running) start()
                else {
                  engine.current.running = false
                  setRunning(false)
                }
              }}
            >
              {running ? 'Pause' : 'Resume'}
            </button>
          </div>
          {mode === 'train' && (
            <label className="speed-control">
              Training speed{' '}
              <input
                type="range"
                min="1"
                max="200"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
              />
              <span>{speed * 5} steps/frame</span>
            </label>
          )}
        </div>
        <aside className="lab-stats">
          <div className="lab-metrics">
            <div>
              <span>Current score</span>
              <strong>{stats.score}</strong>
            </div>
            <div>
              <span>Episodes</span>
              <strong>{stats.episodes.toLocaleString()}</strong>
            </div>
            <div>
              <span>Your best</span>
              <strong>{stats.best}</strong>
            </div>
            <div>
              <span>Agent training best</span>
              <strong>{stats.agentBest}</strong>
            </div>
          </div>
          <p className="mini-label">
            Learning curve / mean gates per 10 episodes
          </p>
          <svg
            className="learning-chart"
            viewBox="0 0 480 135"
            role="img"
            aria-label={`Learning curve over the last ${stats.history.length} episodes; maximum mean score ${max.toFixed(1)}`}
          >
            <path
              d="M20 15V110H460"
              fill="none"
              stroke="currentColor"
              opacity=".25"
            />
            {points && (
              <polyline
                points={points}
                fill="none"
                stroke="var(--blue)"
                strokeWidth="2"
              />
            )}
            <text x="24" y="130">
              earlier
            </text>
            <text x="415" y="130">
              latest
            </text>
            <text x="25" y="20">
              {max.toFixed(1)}
            </text>
          </svg>
          <p className="lab-explanation">
            Tabular Q-learning observes distance to the next gate, vertical
            offset, and velocity. It chooses between coasting and flapping.
            Passing gates earns a reward; collisions incur a penalty.
          </p>
          <p className="lab-explanation">
            Exploration: {(stats.epsilon * 100).toFixed(1)}% · α 0.18 · γ 0.97.
            Training starts from scratch each visit. Your personal best stays on
            this browser. Both players use the same physics; training scores
            include exploration.
          </p>
        </aside>
      </div>
    </dialog>
  )
}
