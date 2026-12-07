import { useEffect, useMemo, useRef, useState } from 'react'
import { X, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Circle, RotateCcw, Play, Database } from 'lucide-react'
import { trapDialogFocus } from '../dialogFocus'
import { initialState, transition, fit, rollout, explore, rng, evaluate, positionError, type Action, type State, type Transition, type Model } from './world-model.mjs'
import { WorldScene } from './WorldScene'
import './laboratory.css'

const controls = [
  {action:'up',Icon:ArrowUp},{action:'left',Icon:ArrowLeft},{action:'coast',Icon:Circle},{action:'right',Icon:ArrowRight},{action:'down',Icon:ArrowDown}
] as const
const validation = explore(256,rng(90210))
const baseline = evaluate(null,validation)
export default function Laboratory({onClose}:{onClose:()=>void}) {
  const dialog=useRef<HTMLDialogElement>(null)
  const [state,setState]=useState(initialState)
  const [samples,setSamples]=useState<Transition[]>([])
  const [model,setModel]=useState<Model|null>(null)
  const [action,setAction]=useState<Action>('right')
  const [horizon,setHorizon]=useState(16)
  const [history,setHistory]=useState<State[]>([])
  const [playing,setPlaying]=useState(false)
  const [frame,setFrame]=useState(0)
  const [round,setRound]=useState(0)
  const [branches,setBranches]=useState(true)
  const prediction=useMemo(()=>rollout(state,action,horizon,model),[state,action,horizon,model])
  const futures=useMemo(()=>controls.map(({action:a})=>({action:a,...rollout(state,a,horizon,model)})),[state,horizon,model])
  const error=useMemo(()=>evaluate(model,validation),[model])
  const errors=prediction.actual.map((s,i)=>positionError(s,prediction.predicted[i]))
  const peak=Math.max(.00001,...errors)
  const endpoint=positionError(prediction.actual[horizon],prediction.predicted[horizon])
  useEffect(()=>{
    const el=dialog.current!,previous=document.activeElement as HTMLElement|null,overflow=document.body.style.overflow
    el.showModal();document.body.style.overflow='hidden'
    return()=>{el.close();document.body.style.overflow=overflow;previous?.focus({preventScroll:true})}
  },[])
  useEffect(()=>{
    if(!playing)return
    const timer=window.setInterval(()=>setFrame(n=>Math.min(horizon,n+1)),75)
    return()=>window.clearInterval(timer)
  },[playing,horizon])
  useEffect(()=>{if(frame>=horizon)setPlaying(false)},[frame,horizon])
  function stop(){setPlaying(false);setFrame(0)}
  function observe(a:Action=action){
    stop();setAction(a)
    const sample=transition(state,a)
    setSamples(old=>[...old,sample].slice(-4000))
    setHistory(old=>[...old,state].slice(-80))
    setState(sample.next)
  }
  function execute(){
    stop()
    const batch:Transition[]=[]
    let next=state
    for(let i=0;i<horizon;i++){const sample=transition(next,action);batch.push(sample);next=sample.next}
    setSamples(old=>[...old,...batch].slice(-4000))
    setHistory(old=>[...old,...batch.map(s=>s.state)].slice(-80))
    setState(next)
  }
  function recenter(){stop();setState(initialState());setHistory([])}
  function train(auto:boolean){
    stop()
    const next=auto?[...samples,...explore(256,rng(42+round))].slice(-4000):samples
    if(auto){setSamples(next);setRound(n=>n+1)}
    setModel(fit(next))
  }
  function reset(){
    stop();setState(initialState());setSamples([]);setModel(null);setHistory([]);setRound(0);setAction('right');setHorizon(16)
  }
  return (
    <dialog ref={dialog} className="lab-dialog world-lab" aria-labelledby="lab-title"
      onCancel={e=>{e.preventDefault();onClose()}}
      onKeyDown={e=>{
        trapDialogFocus(e)
        const keys:Record<string,Action>={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',a:'left',s:'down',d:'right'}
        if(e.target instanceof HTMLInputElement||e.altKey||e.ctrlKey||e.metaKey)return
        const next=keys[e.key];if(next){e.preventDefault();observe(next)}
      }}>
      <header className="lab-header">
        <div><div className="world-kicker">Quick Lab / 01</div><h2 id="lab-title">Imagine before acting.</h2><p className="lab-intro">A tiny world model that learns the motion of an agent from experience.</p></div>
        <button className="theme-toggle" onClick={onClose} aria-label="Close Quick Lab"><X size={20}/></button>
      </header>
      <div className="world-layout">
        <div className="world-left">
          <div className="wm-top"><h3>One action, two worlds.</h3><label><input type="checkbox" checked={branches} onChange={e=>setBranches(e.target.checked)}/> Alternate futures</label></div>
          <div className="wm-scenes">
            <WorldScene real states={prediction.actual} history={history} branches={branches?futures.map(f=>({action:f.action,states:f.actual})):[]} action={action} frame={frame} trained={!!model}/>
            <WorldScene real={false} states={prediction.predicted} history={[]} branches={branches&&model?futures.map(f=>({action:f.action,states:f.predicted})):[]} action={action} frame={frame} trained={!!model}/>
          </div>
          <div className="wm-legend">Warm terrain = higher friction · Faint trails = other actions</div>
          <div className="wm-timeline">
            <div className="wm-top"><span>Forecast timeline · t + {frame} / {horizon}</span><button className="world-btn" onClick={()=>{setFrame(0);setPlaying(true)}} disabled={playing}><Play size={14}/> {playing?'Playing':'Play comparison'}</button></div>
            <input type="range" min="0" max={horizon} value={frame} aria-label="Scrub forecast" onChange={e=>{setPlaying(false);setFrame(Number(e.target.value))}}/>
            <div className="wm-error-strip" aria-label="Position error at each forecast step">{errors.map((err,i)=><span key={i} title={'Step '+i+': '+(err*100).toFixed(4)+'% error'} style={{height:Math.max(3,err/peak*100)+'%',opacity:i===frame?1:.45}}/>)}</div>
            <div className="wm-legend">Relative prediction error by step · current {(errors[frame]*100).toFixed(4)}%</div>
          </div>
          <div className="world-controls">
            <div><div className="world-label">Action</div><div className="world-pad">{controls.map(({action:a,Icon})=><button key={a} type="button" aria-label={a} aria-pressed={action===a} title={a} onClick={()=>{stop();setAction(a)}}><Icon size={19}/></button>)}</div></div>
            <div className="world-control-actions"><button className="world-btn" onClick={()=>observe()}>Step</button><button className="primary-btn wm-execute" onClick={execute}>Execute {horizon} steps</button><button className="world-btn" onClick={recenter}>Recenter</button></div>
          </div>
          <label className="world-horizon"><span>Forecast horizon <strong>{horizon} steps</strong></span><input type="range" min="4" max="32" value={horizon} onChange={e=>{stop();setHorizon(Number(e.target.value))}}/></label>
          <p className="world-hint">Arrow keys / WASD move one step. Select an action to preview its future, then execute it to gather observations. Recenter keeps your learned model.</p>
        </div>
        <aside className="world-side">
          <div className="world-step"><span>01 / Observe</span><strong>{samples.length.toLocaleString()} transitions</strong><p>Every move records position, velocity, action and the next state.</p><button className="world-btn" onClick={()=>{stop();setSamples(old=>[...old,...explore(256,rng(1000+round))].slice(-4000));setRound(n=>n+1)}}><Database size={15}/> Collect 256 samples</button></div>
          <div className="world-step"><span>02 / Learn</span><strong>{model?'Model fitted':'Untrained baseline'}</strong><p>{model?`${model.used.toLocaleString()} usable training transitions. Refit after collecting more data.`:'Start with constant velocity; fit a dynamics model to discover the effect of actions and friction.'}</p><div className="world-train-actions"><button className="world-btn" disabled={!samples.length} onClick={()=>train(false)}>Fit model</button><button className="primary-btn" onClick={()=>train(true)}>Explore + train</button></div></div>
          <div className="world-step world-results"><span>03 / Predict</span><div className="world-metrics"><div><small>Held-out error</small><strong>{(error*100).toFixed(4)}%</strong></div><div><small>Endpoint error</small><strong>{(endpoint*100).toFixed(4)}%</strong></div></div><p>One-step mean position error on 256 fixed held-out transitions; endpoint error after {horizon} repeated actions. Errors use normalized world coordinates.</p><div className="world-error-row"><span>Baseline</span><i><b style={{width:'100%'}}/></i><span>{(baseline*100).toFixed(2)}%</span></div><div className="world-error-row"><span>Current</span><i><b style={{width:`${Math.min(100,error/Math.max(baseline,1e-9)*100)}%`}}/></i><span>{(error*100).toFixed(4)}%</span></div></div>
          <button className="world-reset" onClick={reset}><RotateCcw size={15}/> Reset experiment</button>
        </aside>
      </div>
      <footer className="world-note">A teaching demo, not the full Ha &amp; Schmidhuber architecture. The model uses ridge regression on observed state/action features, including surface friction. Position integration and wall constraints are known; velocity dynamics are learned. No server or pretrained weights.</footer>
    </dialog>
  )
}
