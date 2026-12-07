// State-space world model: learn velocity dynamics from observations with ridge regression.
export const ACTIONS={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0],coast:[0,0]}
export const initialState=()=>({x:.28,y:.52,vx:0,vy:0})
export const terrain=(x,y)=>.5+.5*Math.sin(2*Math.PI*(x+.12))*Math.cos(Math.PI*(y-.5))
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const SCALE=.06
function integrate(s,vx,vy){
  const x=clamp(s.x+vx,.04,.96),y=clamp(s.y+vy,.04,.96)
  return {x,y,vx:x===s.x+vx?vx:0,vy:y===s.y+vy?vy:0}
}
export function actualStep(s,action){
  const t=terrain(s.x,s.y),[ax,ay]=ACTIONS[action]
  return integrate(s,(.80-.32*t)*s.vx+(.012-.004*t)*ax,(.80-.32*t)*s.vy+(.012-.004*t)*ay)
}
function features(s,action){
  const [ax,ay]=ACTIONS[action],t=terrain(s.x,s.y),vx=s.vx/SCALE,vy=s.vy/SCALE
  return [1,vx,vy,ax,ay,t*vx,t*vy,t*ax,t*ay]
}
export function transition(state,action){return {state,action,next:actualStep(state,action)}}
function solve(matrix,target){
  const n=target.length,a=matrix.map((r,i)=>[...r,target[i]])
  for(let i=0;i<n;i++){
    let best=i
    for(let j=i+1;j<n;j++)if(Math.abs(a[j][i])>Math.abs(a[best][i]))best=j
    ;[a[i],a[best]]=[a[best],a[i]]
    const pivot=a[i][i]
    for(let k=i;k<=n;k++)a[i][k]/=pivot
    for(let j=0;j<n;j++)if(j!==i){const m=a[j][i];for(let k=i;k<=n;k++)a[j][k]-=m*a[i][k]}
  }
  return a.map(r=>r[n])
}
export function fit(samples){
  const n=9,matrix=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?.015:0))
  const targets=[Array(n).fill(0),Array(n).fill(0)]
  let used=0
  for(const sample of samples){
    const s=sample.next
    if(s.x<=.04||s.x>=.96||s.y<=.04||s.y>=.96)continue
    used++
    const f=features(sample.state,sample.action)
    for(let i=0;i<n;i++){
      for(let j=0;j<n;j++)matrix[i][j]+=f[i]*f[j]
      targets[0][i]+=f[i]*s.vx/SCALE
      targets[1][i]+=f[i]*s.vy/SCALE
    }
  }
  return used?{weights:targets.map(t=>solve(matrix,t)),used}:null
}
export function predictedStep(s,action,model){
  if(!model)return integrate(s,s.vx,s.vy)
  const f=features(s,action),v=model.weights.map(row=>clamp(row.reduce((a,w,i)=>a+w*f[i],0)*SCALE,-.08,.08))
  return integrate(s,v[0],v[1])
}
export function rollout(s,action,horizon,model){
  const actual=[s],predicted=[s]
  for(let i=0;i<horizon;i++){
    actual.push(actualStep(actual.at(-1),action))
    predicted.push(predictedStep(predicted.at(-1),action,model))
  }
  return {actual,predicted}
}
export function rng(seed=42){let n=seed>>>0;return()=>{n=(1664525*n+1013904223)>>>0;return n/4294967296}}
export function explore(count,random=Math.random){
  const actions=Object.keys(ACTIONS),out=[]
  let state=initialState(),action='coast'
  for(let i=0;i<count;i++){
    if(i%32===0)state={x:.12+.76*random(),y:.12+.76*random(),vx:0,vy:0}
    if(i%4===0)action=actions[Math.floor(random()*actions.length)]
    const sample=transition(state,action)
    out.push(sample);state=sample.next
  }
  return out
}
export const positionError=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
export function evaluate(model,samples){
  return samples.reduce((sum,s)=>sum+positionError(predictedStep(s.state,s.action,model),s.next),0)/Math.max(1,samples.length)
}
