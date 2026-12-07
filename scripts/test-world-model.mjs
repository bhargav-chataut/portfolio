import assert from 'node:assert/strict'
import {initialState,actualStep,fit,explore,rng,rollout,evaluate,positionError} from '../src/components/lab/world-model.mjs'
const samples=explore(512,rng(42)),held=explore(256,rng(90210)),model=fit(samples)
assert(model && model.used>200)
const baseline=evaluate(null,held),learned=evaluate(model,held)
assert(learned<baseline*.25)
for(const a of ['up','down','left','right','coast']){
 const r=rollout(initialState(),a,16,model)
 assert.equal(r.actual.length,17)
 assert.equal(r.predicted.length,17)
 assert(positionError(r.actual.at(-1),r.predicted.at(-1))<.03)
}
assert(actualStep(initialState(),'right').x>initialState().x)
assert.equal(fit([]),null)
console.log({baseline,learned,trainingTransitions:model.used})
