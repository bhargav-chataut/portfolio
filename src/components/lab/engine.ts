export const WIDTH = 480,
  HEIGHT = 320,
  GAP = 136,
  PLAYER_X = 100
export type Pipe = { x: number; center: number; passed: boolean }
export type World = {
  y: number
  velocity: number
  pipes: Pipe[]
  score: number
  dead: boolean
  ticks: number
}
function nextCenter(previous: number, random: () => number) {
  return Math.max(82, Math.min(HEIGHT - 82, previous + (random() - 0.5) * 120))
}
export function newWorld(random = Math.random): World {
  let center = HEIGHT / 2
  return {
    y: HEIGHT / 2,
    velocity: 0,
    pipes: [0, 1, 2].map((i) => {
      center = i === 0 ? HEIGHT / 2 + (random() - 0.5) * 48 : nextCenter(center, random)
      return { x: 265 + i * 200, center, passed: false }
    }),
    score: 0,
    dead: false,
    ticks: 0,
  }
}
export function step(world: World, flap: boolean, random = Math.random) {
  if (world.dead) return 0
  if (flap) world.velocity = -4.1
  world.velocity = Math.min(7, world.velocity + 0.23)
  world.y += world.velocity
  world.ticks++
  let reward = 0.1
  for (const pipe of world.pipes) {
    pipe.x -= 2.1
    if (!pipe.passed && pipe.x + 34 < PLAYER_X - 5) {
      pipe.passed = true
      world.score++
      reward += 12
    }
    if (
      pipe.x < PLAYER_X + 6 &&
      pipe.x + 34 > PLAYER_X - 6 &&
      (world.y - 6 < pipe.center - GAP / 2 ||
        world.y + 6 > pipe.center + GAP / 2)
    )
      world.dead = true
  }
  if (world.y < 6 || world.y > HEIGHT - 6) world.dead = true
  if (world.pipes[0].x < -40) {
    world.pipes.shift()
    world.pipes.push({
      x: world.pipes[world.pipes.length - 1].x + 200,
      center: nextCenter(world.pipes[world.pipes.length - 1].center, random),
      passed: false,
    })
  }
  return world.dead ? -50 : reward
}
export function stateKey(world: World) {
  const pipe =
    world.pipes.find((p) => p.x + 34 >= PLAYER_X - 6) || world.pipes[0]
  const bin = (n: number, size: number, min: number, max: number) =>
    Math.max(min, Math.min(max, Math.floor(n / size)))
  return `${bin(pipe.x - PLAYER_X, 25, -2, 12)},${bin(world.y - pipe.center, 12, -25, 25)},${bin(world.velocity, 1.5, -4, 5)}`
}
export class Learner {
  table = new Map<string, [number, number]>()
  episodes = 0
  epsilon = 0.5
  history: number[] = []
  best = 0
  values(key: string) {
    if (!this.table.has(key)) this.table.set(key, [0, 0])
    return this.table.get(key)!
  }
  action(world: World, explore: boolean, random = Math.random): 0 | 1 {
    const values = this.values(stateKey(world))
    if (explore && random() < this.epsilon) return random() < 0.5 ? 0 : 1
    return values[1] > values[0] ? 1 : 0
  }
  learn(before: string, action: 0 | 1, reward: number, after: World) {
    const values = this.values(before)
    const future = after.dead ? 0 : Math.max(...this.values(stateKey(after)))
    values[action] += 0.18 * (reward + 0.97 * future - values[action])
    if (after.dead) {
      this.episodes++
      this.best = Math.max(this.best, after.score)
      this.history.push(after.score)
      if (this.history.length > 500) this.history.shift()
      this.epsilon = Math.max(0.025, this.epsilon * 0.998)
    }
  }
}
