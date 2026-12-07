import { useId } from 'react'
import { terrain, type State, type Action } from './world-model.mjs'
const x=(s:State)=>s.x*480
const y=(s:State)=>s.y*340
const path=(states:State[])=>states.map((s,i)=>(i?'L':'M')+x(s)+','+y(s)).join(' ')
const tiles=Array.from({length:280},(_,i)=>({x:i%20,y:Math.floor(i/20),t:terrain((i%20+.5)/20,(Math.floor(i/20)+.5)/14)}))
const angles:Record<Action,number>={up:-90,down:90,left:180,right:0,coast:0}
export function WorldScene({real,states,history,branches,action,frame,trained}:{real:boolean;states:State[];history:State[];branches:{action:Action;states:State[]}[];action:Action;frame:number;trained:boolean}){
 const id=useId().replace(/[^a-zA-Z0-9_-]/g,'')
 const current=states[Math.min(frame,states.length-1)],end=states[states.length-1]
 const color=real?'#58e1c1':'#b6a2ff'
 const angle=Math.hypot(current.vx,current.vy)>.0001?Math.atan2(current.vy*340,current.vx*480)*180/Math.PI:angles[action]
 return <div className="wm-scene">
 <header><span><i style={{background:color}}/>{real?'Real world':'Imagined world'}</span><small>{real?'SIMULATOR':trained?'LEARNED MODEL':'UNTRAINED'}</small></header>
 <svg viewBox="0 0 480 340" role="img" aria-label={real?'Actual rover trajectory':'Predicted rover trajectory'}>
 <defs><radialGradient id={id+'halo'}><stop stopColor={color} stopOpacity=".4"/><stop offset="1" stopColor={color} stopOpacity="0"/></radialGradient><pattern id={id+'grid'} width="24" height="24.2857" patternUnits="userSpaceOnUse"><path d="M24 0H0V24.2857" stroke="#a6bed8" strokeOpacity=".12" fill="none"/></pattern></defs>
 <rect width="480" height="340" fill="#101b2a"/>
 {tiles.map(t=><rect key={t.x+20*t.y} x={t.x*24} y={t.y*340/14} width="24" height={340/14} fill={t.t>.5?'#e4b96f':'#58b7b9'} opacity={.03+Math.abs(t.t-.5)*.35}/>)}
 <rect width="480" height="340" fill={'url(#'+id+'grid)'}/>
 <rect x="19.2" y="13.6" width="441.6" height="312.8" rx="3" fill="none" stroke="#b3c9df" strokeOpacity=".4" strokeDasharray="3 5"/>
 {real&&history.length>0&&<path d={path([...history,states[0]])} stroke="#a4b5c9" strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="2 5" fill="none"/>}
 {branches.filter(f=>f.action!==action).map(f=>{const last=f.states[f.states.length-1];return <g key={f.action} opacity=".65"><path d={path(f.states)} stroke={color} strokeOpacity=".55" strokeDasharray="3 5" strokeWidth="1.6" fill="none"/><circle cx={x(last)} cy={y(last)} r="3" fill="#122033" stroke={color}/></g>})}
 <path d={path(states)} fill="none" stroke={color} strokeOpacity=".24" strokeWidth="8" strokeLinecap="round"/>
 <path d={path(states)} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeDasharray={real?undefined:'5 4'}/>
 <path d={path(states.slice(0,frame+1))} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round"/>
 {states.filter((_,i)=>i>0&&i%4===0).map((s,i)=><circle key={i} cx={x(s)} cy={y(s)} r="2.5" fill={color} opacity=".75"/>)}
 <circle cx={x(end)} cy={y(end)} r="10" stroke={color} strokeOpacity=".65" fill="none" strokeDasharray="2 3"/><circle cx={x(end)} cy={y(end)} r="3" fill={color}/>
 <g className="wm-rover" style={{transform:'translate('+x(current)+'px,'+y(current)+'px)'}}>
 <circle r="36" fill={'url(#'+id+'halo)'}/><circle r="18" stroke={color} strokeOpacity=".5" strokeDasharray="2 4" fill="none"/>
 <g transform={'rotate('+angle+')'}><rect x="-10" y="-12" width="16" height="4" rx="2" fill="#52647b"/><rect x="-10" y="8" width="16" height="4" rx="2" fill="#52647b"/><path d="M-10 -8H5L13 0L5 8H-10Z" fill="#16283b" stroke={color} strokeWidth="1.8"/><rect x="-5" y="-4" width="9" height="8" rx="2" fill={color}/></g></g>
 </svg><footer><span>POS {current.x.toFixed(2)}, {current.y.toFixed(2)}</span><span>STEP {String(frame).padStart(2,'0')}</span></footer></div>
}
