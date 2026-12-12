'use client'
import {useEffect,useRef} from 'react'
import {Vector3,Euler} from 'three'
import {portrait} from './portrait'

const rings=[
 {radius:249,tilt:.29,yaw:.24,speed:.27,count:4},
 {radius:231,tilt:.35,yaw:-.42,speed:-.21,count:3},
 {radius:216,tilt:.57,yaw:-.93,speed:.16,count:2}
]
const corners=Array.from({length:8},(_,i)=>new Vector3(i&1?1:-1,i&2?1:-1,i&4?1:-1))
const faces=[[0,1,3,2],[4,5,7,6],[0,4,6,2],[1,5,7,3],[0,1,5,4],[2,3,7,6]]
const tau=2*Math.PI
export default function Core(){
 const root=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const host=root.current!
  const layers=Array.from(host.querySelectorAll('canvas'),canvas=>{
   const scale=Math.min(2,window.devicePixelRatio||1)
   canvas.width=600*scale;canvas.height=530*scale
   const c=canvas.getContext('2d')!
   c.scale(scale,scale);c.translate(300,260)
   return c
  })
  const [sky,back,front]=layers
  function dot(c:CanvasRenderingContext2D,x:number,y:number,r:number,color:string){
   c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
  }
  let seed=73
  const random=()=> (seed=seed*16807%2147483647)/2147483647
  for(let i=0;i<560;i++){
   const a=random()*tau,r=105+random()*204
   sky.globalAlpha=random()*.76
   dot(sky,r*Math.cos(a),r*Math.sin(a)*.87,random()**3*1.3+.25,i%3?'#ff6472':'#ffe8dc')
  }
  sky.globalAlpha=1
  for(let i=0;i<72;i++){
   const a=i*tau/72
   sky.beginPath();sky.arc(0,0,187,a,a+.008)
   sky.strokeStyle='#ff607660';sky.lineWidth=i%6?2:7;sky.stroke()
  }
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  let frame=0,clock=0,last=0,shift=0,drag:number|null=null,visible=true
  function draw(){
   for(const c of [front,back]) c.clearRect(-300,-260,600,530)
   const blocks:{v:Vector3,angle:number}[]=[]
   rings.forEach(({radius,tilt,yaw,speed,count},idx)=>{
    const rotation=new Euler(Math.acos(tilt),0,yaw,'ZXY')
    const point=(a:number)=>new Vector3(radius*Math.cos(a),radius*Math.sin(a),0).applyEuler(rotation)
    const phase=clock*speed+shift+idx*1.7+.3
    for(let side=0;side<2;side++){
     const c=side?back:front
     c.beginPath()
     for(let i=0;i<=100;i++){
      const v=point((side+i/100)*Math.PI)
      c.lineTo(v.x,v.y)
     }
     c.strokeStyle=side?'#ee536b62':'#ff768685';c.lineWidth=1.15;c.stroke()
    }
    for(let k=0;k<count;k++){
     const a=phase+k*tau/count
     blocks.push({v:point(a),angle:a})
     for(let i=1;i<=4;i++){
      const v=point(a+i*.27),c=v.z>0?front:back
      dot(c,v.x,v.y,i===2?3:1.4,i===2?'#ff596b':'#ffd4d8')
     }
    }
   })
   blocks.sort((a,b)=>a.v.z-b.v.z).forEach(({v,angle})=>{
    const c=v.z>0?front:back
    const size=10+v.z*.017
    const rotation=new Euler(.53,angle*1.4,.25)
    const vertices=corners.map(p=>p.clone().multiplyScalar(size).applyEuler(rotation).add(v))
    c.save()
    c.globalAlpha=v.z<0?.7:1
    c.shadowColor='#ff173f';c.shadowBlur=20
    dot(c,v.x,v.y,size,'#ff1637')
    c.shadowBlur=0
    faces.forEach((ids,i)=>{
     const pts=ids.map(j=>vertices[j])
     if(pts.reduce((n,p)=>n+p.z-v.z,0)<0)return
     c.beginPath();pts.forEach(p=>c.lineTo(p.x,p.y));c.closePath()
     c.fillStyle=['#980822','#ed1836','#ff6672'][i>>1]
     c.fill();c.strokeStyle='#ffbec5';c.lineWidth=1;c.stroke()
    })
    c.restore()
   })
  }
  const tick=(time:number)=>{
   if(time>last){
    if(drag===null)clock+=Math.min(50,time-last)/1000*(reduce.matches ? .22 : .52)
    last=time;draw()
   }
   frame=requestAnimationFrame(tick)
  }
  function sync(){
   cancelAnimationFrame(frame);draw()
   last=performance.now()
   if(visible&&!document.hidden)frame=requestAnimationFrame(tick)
  }
  const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()})
  observer.observe(host)
  const start=(e:PointerEvent)=>{host.setPointerCapture(e.pointerId);drag=e.clientX}
  const move=(e:PointerEvent)=>{
   if(drag===null)return
   shift+=(e.clientX-drag)*.012;drag=e.clientX;draw()
  }
  const end=()=>{drag=null}
  host.addEventListener('pointerdown',start)
  host.addEventListener('pointermove',move)
  host.addEventListener('lostpointercapture',end)
  host.addEventListener('pointerup',end)
  host.addEventListener('pointercancel',end)
  document.addEventListener('visibilitychange',sync)
  reduce.addEventListener('change',sync);sync()
  return ()=>{
   cancelAnimationFrame(frame);observer.disconnect()
   host.removeEventListener('pointerup',end)
   host.removeEventListener('pointercancel',end)
   document.removeEventListener('visibilitychange',sync)
   reduce.removeEventListener('change',sync)
   host.removeEventListener('pointerdown',start)
   host.removeEventListener('pointermove',move)
   host.removeEventListener('lostpointercapture',end)
  }
 },[])
 return <div ref={root} className="core relative select-none" style={{aspectRatio:'600/530'}}>
  <canvas aria-hidden className="absolute inset-0 size-full"/>
  <canvas aria-hidden className="absolute inset-0 size-full"/>
  <div className="absolute rounded-full" style={{width:'54%',aspectRatio:1,left:'23%',top:'49.0566%',transform:'translateY(-50%)',background:'conic-gradient(#ff5267,transparent 15%,#ff2746 30%,#ffb0a4 42%,transparent 57%,#ff304d 78%,transparent 94%)',boxShadow:'0 0 50px #ff09283d'}}>
   <div className="absolute overflow-hidden rounded-full" style={{inset:'1%',background:'radial-gradient(circle at 36% 23%,#791c30,#230911 64%,#09090b)'}}>
    <img alt="vuvantuan1306" src={portrait} draggable={false} className="size-full" style={{transform:'scale(1.23)',transformOrigin:'50% 31%'}}/>
   </div>
  </div>
  <canvas aria-hidden className="absolute inset-0 size-full"/>
 </div>
}
