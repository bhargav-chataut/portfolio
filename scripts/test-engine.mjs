import ts from 'typescript'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const source = fs.readFileSync(
  new URL('../src/components/lab/engine.ts', import.meta.url),
  'utf8',
)
const js = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext },
}).outputText
const { Learner, newWorld, step, stateKey } = await import(
  `data:text/javascript;base64,${Buffer.from(js).toString('base64')}`
)
let seed = 42
const random = () => {
  seed = (1664525 * seed + 1013904223) >>> 0
  return seed / 4294967296
}
const learner = new Learner()
for (let episode = 0; episode < 5000; episode++) {
  const w = newWorld(random)
  for (let i = 0; i < 20000 && !w.dead; i++) {
    const key = stateKey(w),
      a = learner.action(w, true, random)
    learner.learn(key, a, step(w, a === 1, random), w)
  }
}
let scores = []
for (let ep = 0; ep < 50; ep++) {
  const w = newWorld(random)
  for (let i = 0; i < 20000 && !w.dead; i++)
    step(w, learner.action(w, false, random) === 1, random)
  scores.push(w.score)
}
assert(learner.table.size > 0)
assert(learner.best > 0)
assert(
  scores.reduce((a, b) => a + b, 0) / scores.length > 5,
  'The trained greedy policy should outperform a no-flap baseline',
)
const w = newWorld(() => 0.5)
for (let i = 0; i < 100 && !w.dead; i++) step(w, false)
assert(w.dead)
console.log(
  JSON.stringify({
    episodes: learner.episodes,
    states: learner.table.size,
    trainingBest: learner.best,
    greedyMean: scores.reduce((a, b) => a + b, 0) / scores.length,
  }),
)

const gentle = newWorld(() => 0)
assert(Math.abs(gentle.pipes[0].center - 160) <= 24, 'First gate must be close to the center')
assert(gentle.pipes.every((p, i, all) => i === 0 || Math.abs(p.center - all[i-1].center) <= 60), 'Gates must have bounded vertical changes')
const human = newWorld(() => 0.5)
const initial = human.y
step(human, true, () => 0.5)
assert(human.y < initial, 'A flap must immediately move the player upward')
for (let i = 0; i < 500 && !human.dead; i++) {
  const next = human.pipes.find(p => p.x + 34 >= 94)
  step(human, human.y > (next?.center ?? 160) + 8 && human.velocity > 0, () => 0.5)
}
assert(human.score >= 2, 'A simple timed flap policy should pass multiple gates')
console.log('Arcade responsiveness and gate checks passed')
