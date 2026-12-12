'use client'
import {Vector3} from 'three'
import {useState,useRef,useEffect} from 'react'

export default function Core(){
 const [angle,set]=useState(0)
 const ref=useRef<SVGSVGElement>(null)
 const drag=useRef<number|null>(null)
 useEffect(()=>{
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
   let frame=0,last=0
   function animate(t:number){
     if(t-last>40 && drag.current===null && (ref.current?.getBoundingClientRect().bottom??0)>0){
       set(Math.sin(t/3200)*.115);last=t
     }
     frame=requestAnimationFrame(animate)
   }
   frame=requestAnimationFrame(animate)
   return ()=>cancelAnimationFrame(frame)
 },[])
 const project=(x:number,z:number,y:number)=>{
   const q=new Vector3(x,y,z).applyAxisAngle(new Vector3(0,1,0),angle-.68)
   return [+(300+q.x).toFixed(2),+(186+q.z*.49+y).toFixed(2)].join(',')
 }
 function plane(y:number,d=167,r=22){
   let path=''
   for(let i=0;i<4;i++){
    const x=i===0||i===3?-1:1,z=i<2?-1:1
    const pt=(a:number,b:number)=>project(x*(d-a),z*(d-b),y)
    path+=(i?' L':'M')+(i%2?pt(r,0):pt(0,r))+' Q'+pt(0,0)+' '+(i%2?pt(0,r):pt(r,0))
   }
   return path+'Z'
 }
 return <svg ref={ref} className="core" viewBox="0 0 600 530" aria-hidden="true"
 onPointerDown={e=>{drag.current=e.clientX-angle*350;e.currentTarget.setPointerCapture(e.pointerId)}}
 onPointerMove={e=>{if(drag.current!==null)set(Math.max(-.56,Math.min(.56,(e.clientX-drag.current)/350)))}}
 onLostPointerCapture={()=>{drag.current=null;set(0)}}>
 <defs>
  <linearGradient id="surface" x2="0.8" y2="1">
   {['#ff6468','#ee182e','#bd001b','#740010','#ff203c'].map((c,i)=><stop key={c} offset={i/4} stopColor={c}/>)}
  </linearGradient>
  <linearGradient id="rim">
   {['#ff8584','#e3001b','#60000d','#a80012','#ff4e60','#66000b','#240006','#d40024','#ff7379'].map((c,i)=><stop key={i} offset={i===4?.55:i/8} stopColor={c}/>)}
  </linearGradient>
  <radialGradient id="heat"><stop stopColor="#fff"/><stop offset=".47" stopColor="#ff4e4d"/><stop offset="1" stopColor="#ed001d" stopOpacity="0"/></radialGradient>
  <pattern id="mesh" width="12" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".75" fill="white" opacity=".36"/></pattern>
 </defs>
 <ellipse cx="300" cy="414" rx="242" ry="78" fill="url(#heat)" opacity=".34"/>
 {[168,112,56,0].map((y,i)=><g key={i}>
  <path d={plane(y+22)} fill="#42000b" stroke="#ff384b" strokeWidth="2"/>
  {Array.from({length:22},(_,k)=><path key={k} d={plane(y+21-k)} fill="url(#rim)"/>)}
  <path d={plane(y)} fill="url(#surface)" stroke="#ff8e92" strokeWidth="2"/>
  <path d={plane(y,161)} fill="url(#mesh)" stroke="#ff8592" strokeOpacity=".65"/>
  {y>0?<><path d={plane(y-6,159)} fill="#400008" opacity=".7"/>
   <path d={plane(y-10,144)} fill="url(#heat)" stroke="#ff4559" strokeWidth="3"/>
   <path d={plane(y-6,149)} fill="none" stroke="#ffc3bb" strokeWidth="1.5"/></>:
   <path d={'M'+[[-87,-63],[-46,-63],[0,21],[46,-63],[87,-63],[0,91]].map(([x,z])=>project(x,z,-1)).join(' L')+'Z'} fill="#fff4ec"/>}
 </g>)}
 </svg>
}
