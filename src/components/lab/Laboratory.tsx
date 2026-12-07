import { trapDialogFocus } from '../dialogFocus'
import { useEffect, useRef, useState } from 'react'
import { X, RotateCcw, Pause, Play } from 'lucide-react'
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
    clockReset: true,
  })
  const [mode, setMode] = useState<'human' | 'train' | 'agent'>('human')
  const [speed, setSpeed] = useState(20)
  const [running, setRunning] = useState(false)
  const [started, setStarted] = useState(false)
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
    state.clockReset = true
    setStarted(false)
    setRunning(false)
    setStats(s => ({ ...s, score: 0, dead: false }))
  }, [mode])
  useEffect(() => {
    const state = engine.current
    let frame = 0,
      last = 0,
      accumulator = 0,
      lastUI = 0
    let previousY = state.world.y
    let previousPipes = state.world.pipes.map(p => p.x)
    const tick = 1000 / 60
    const snapshot = () => {
      setStats({
        score: state.world.score, episodes: state.learner.episodes,
        best: state.best, agentBest: state.learner.best,
        epsilon: state.learner.epsilon, history: [...state.learner.history],
        dead: state.world.dead,
      })
    }
    const onVisibility = () => {
      state.clockReset = true
      if (document.hidden && state.running) {
        state.running = false
        state.flap = false
        setRunning(false)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    const draw = (time: number) => {
      const reset = state.clockReset
      const elapsed = last && !reset ? Math.min(50, time - last) : 0
      last = time
      if (reset || !state.running || document.hidden) {
        accumulator = 0
        previousY = state.world.y
        previousPipes = state.world.pipes.map(p => p.x)
        state.clockReset = false
      }
      if (state.running && !document.hidden) {
        accumulator += elapsed
        const ticks = Math.min(3, Math.floor((accumulator + 1e-6) / tick))
        accumulator = Math.max(0, accumulator - ticks * tick)
        const count = mode === 'train' ? ticks * speed * 5 : ticks
        const deadline = performance.now() + 8
        for (let i = 0; i < count; i++) {
          if (mode === 'train' && i > 0 && performance.now() >= deadline) break
          const world = state.world
          if (mode !== 'train') {
            previousY = world.y
            previousPipes = world.pipes.map(p => p.x)
          }
          const before = mode === 'train' ? stateKey(world) : ''
          const action = mode === 'human' ? (state.flap ? 1 : 0) : state.learner.action(world, mode === 'train')
          state.flap = false
          const reward = step(world, action === 1)
          if (mode === 'train') state.learner.learn(before, action, reward, world)
          if (world.dead) {
            if (mode === 'human') {
              state.best = Math.max(state.best, world.score)
              try { localStorage.setItem('particle-high-score', String(state.best)) } catch { /* Optional persistence. */ }
              state.running = false
              state.clockReset = true
              setRunning(false)
              snapshot()
              break
            }
            state.world = newWorld()
            previousY = state.world.y
            previousPipes = state.world.pipes.map(p => p.x)
          }
        }
      }
      const c = canvas.current
      if (!c) return
      const ctx = c.getContext('2d')
      if (!ctx) return
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      const pixelsWide = Math.round(WIDTH * scale), pixelsHigh = Math.round(HEIGHT * scale)
      if (c.width !== pixelsWide || c.height !== pixelsHigh) {
        c.width = pixelsWide
        c.height = pixelsHigh
      }
      ctx.setTransform(pixelsWide / WIDTH, 0, 0, pixelsHigh / HEIGHT, 0, 0)
      const blend = state.running && mode !== 'train' ? Math.min(1, accumulator / tick) : 1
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
      for (const [i, pipe] of state.world.pipes.entries()) {
        const prior = previousPipes[i] ?? pipe.x
        const x = Math.abs(prior - pipe.x) > 10 ? pipe.x : prior + (pipe.x - prior) * blend
        ctx.fillStyle = light ? '#c8cce0' : '#252b42'
        ctx.strokeStyle = light ? '#6976a5' : '#626e9b'
        ctx.lineWidth = 1
        ctx.fillRect(x, 0, 34, pipe.center - GAP / 2)
        ctx.strokeRect(x, -1, 34, pipe.center - GAP / 2)
        ctx.fillRect(x, pipe.center + GAP / 2, 34, HEIGHT)
        ctx.strokeRect(x, pipe.center + GAP / 2, 34, HEIGHT)
      }
      ctx.fillStyle = light ? '#3c4d8a' : '#d9e0ff'
      ctx.shadowColor = '#a5b4fc'
      ctx.shadowBlur = 16
      ctx.beginPath()
      const y = previousY + (state.world.y - previousY) * blend
      ctx.arc(PLAYER_X, y, 5, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0
      if (state.running && time - lastUI > 120) {
        snapshot()
        lastUI = time
      }
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [mode, speed])
  const start = (jump = mode === 'human') => {
    const state = engine.current
    if (state.world.dead) {
      state.world = newWorld()
      setStats(s => ({ ...s, score: 0, dead: false }))
    }
    state.running = true
    state.clockReset = true
    state.flap = jump && mode === 'human'
    setStarted(true)
    setRunning(true)
    if (mode === 'human') canvas.current?.focus({ preventScroll: true })
  }
  const flap = () => {
    if (mode !== 'human') return
    if (!engine.current.running) start(true)
    else engine.current.flap = true
  }
  const pause = () => {
    engine.current.running = false
    engine.current.flap = false
    engine.current.clockReset = true
    setRunning(false)
  }
  const restart = () => {
    pause()
    engine.current.world = newWorld()
    setStarted(false)
    setStats(s => ({ ...s, score: 0, dead: false }))
    if (mode === 'human') canvas.current?.focus({ preventScroll: true })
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
      onKeyDown={(event) => {
        trapDialogFocus(event)
        if (mode !== 'human' || event.repeat || !['Space', 'ArrowUp', 'Enter'].includes(event.code)) return
        const target = event.target as HTMLElement
        if (target !== canvas.current && (target.closest('button, a, input, select, textarea') || event.code === 'Enter')) return
        event.preventDefault()
        flap()
      }}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      aria-labelledby="lab-title"
    >
      <div className="lab-header">
        <div>
          <h2 id="lab-title">Quick Lab</h2>
          <p className="lab-intro">Learning arcade · Play, train an agent, or watch its learned policy.</p>
        </div>
        <button
          className="theme-toggle"
          onClick={onClose}
          aria-label="Close laboratory"
        >
          <X size={19} />
        </button>
      </div>
      <div className="lab-layout">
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
          <div className="game-surface" onPointerDown={(event) => {
            if ((event.target as HTMLElement).closest('button')) return
            if (mode === 'human') { event.preventDefault(); canvas.current?.focus({ preventScroll: true }); flap() }
          }}>
            <div className="game-hud" aria-hidden="true"><span>Score <strong>{stats.score}</strong></span><span>Best <strong>{stats.best}</strong></span></div>
            <canvas
              ref={canvas}
              tabIndex={0}
              role="button"
              aria-label={
                mode === 'human'
                  ? 'Particle game. Press Space or tap to flap.'
                  : 'Live agent simulation'
              }
            />
            {!running && (
              <div className="game-overlay">
                <span>
                  {stats.dead && mode === 'human'
                    ? `Run complete · ${stats.score} gates`
                    : started ? 'Paused' : mode === 'human'
                      ? 'Tap or press Space to fly.'
                      : 'Ready when you are.'}
                </span>
                <button className="primary-btn" onClick={() => start()}>
                  <Play size={16} /> {stats.dead && mode === 'human' ? 'Try again'
                    : started ? 'Resume'
                    : mode === 'human' ? 'Play' : mode === 'train' ? 'Start training' : 'Watch agent'}
                </button>
              </div>
            )}
          </div>
          <div className="game-controls">
            <span>
              {mode === 'human'
                ? 'Space / ↑ / tap to rise · avoid the gates'
                : mode === 'train'
                  ? 'Exploration on · Q-table updates live'
                  : 'Exploration off · current learned policy'}
            </span>
            <div className="game-buttons">
              <button onClick={() => running ? pause() : start()}>{running ? <Pause size={14} /> : <Play size={14} />}{running ? 'Pause' : started && !stats.dead ? 'Resume' : 'Start'}</button>
              <button onClick={restart} title="Restart current run" aria-label="Restart current run"><RotateCcw size={15} /></button>
            </div>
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
              <span>Up to {(speed * 5 * 60).toLocaleString()} steps/sec</span>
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
              <span>Human best</span>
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
