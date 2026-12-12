'use client'
import {useEffect,useState,useRef} from 'react'
import {Pause,Play,Compass,Cloud,Globe,Waypoints,Zap,Flame,Gem,Waves,Orbit,Hexagon,Triangle,Diamond,Aperture,Atom,Box,Infinity as Loop,ArrowDown,ArrowUpRight,ArrowUp,Menu,X,MapPin,Layers,AudioLines,Blocks,ScanSearch,BookOpen} from 'lucide-react'
import {motion,MotionConfig} from 'framer-motion'
import {portrait} from './portrait'
import Core from './Core'

const gh='https://github.com/vuvantuan1306', linked='https://www.linkedin.com/in/vuvantuan1306/'
function Brand(){return <a href="#home" className="brand flex items-center gap-2"><span className="relative block shrink-0 rounded-full bg-black p-[2px] border border-[#ff4356] shadow-[0_0_16px_#ff243633] size-10 md:size-12 max-[360px]:size-8"><span className="block overflow-hidden rounded-full size-full"><img src={portrait} alt="" width="48" height="48" style={{transform:'scale(1.55)',transformOrigin:'50% 34%'}}/></span></span>vuvantuan1306</a>}
function Social(){return <>
<a aria-label="GitHub" href={gh}><svg viewBox="0 0 24 24" width="21" fill="currentColor"><path d="M12 1a11 11 0 00-3.48 21.44c.55.1.75-.24.75-.53v-2.05c-3.06.66-3.71-1.3-3.71-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.69.08-.67.08-.67 1.1.08 1.68 1.14 1.68 1.14.99 1.69 2.58 1.2 3.21.92.1-.71.38-1.2.7-1.48-2.44-.28-5.01-1.22-5.01-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.02 1.13a10.5 10.5 0 015.5 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.51.22 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.23-2.58 5.16-5.03 5.43.4.34.75 1.01.75 2.04v3.02c0 .29.2.64.76.53A11 11 0 0012 1Z"/></svg></a>
<a href={linked} aria-label="LinkedIn"><svg width="20" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M2 1h20q1 0 1 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 1-2M5 9h3v10H5zm1.5-5a1.8 1.8 0 100 3.6 1.8 1.8 0 000-3.6M10 9v10h3v-5c0-3 3.7-3.4 3.7 0v5H20v-6q0-6-7-3V9Z"/></svg></a></>}
export default function Home(){
 const [vi,lang]=useState(false),[open,toggle]=useState(false),[active,select]=useState('home')
 const tr=(en:string,vn:string)=>vi?vn:en
 useEffect(()=>{lang(localStorage.getItem('lang')==='vi')
 const update=()=>select(['about','work','home'].find(id=>document.getElementById(id)!.getBoundingClientRect().top<innerHeight*.45)||'home')
 update();window.addEventListener('scroll',update);return()=>window.removeEventListener('scroll',update)},[])
 useEffect(()=>{document.documentElement.lang=vi?'vi':'en'},[vi])
 const nav=[tr('Home','Trang chủ'),tr('Projects','Dự án'),tr('About','Giới thiệu'),tr('Contact','Liên hệ')]
 return <MotionConfig reducedMotion="user"><header><div className="wrap flex items-center justify-between"><Brand/>
 <nav className={open?'show':''}>{['home','work','about','contact'].map((id,i)=><a key={id} href={'#'+id} className={active===id?'current':''} onClick={()=>toggle(false)}>{nav[i]}</a>)}</nav>
 <div className="flex items-center gap-5"><button className="language" aria-label={tr('Chuyển sang tiếng Việt','Switch to English')} onClick={()=>{localStorage.setItem('lang',vi?'en':'vi');lang(!vi)}}><b className={!vi?'bright':''}>EN</b> / <b className={vi?'bright':''}>VI</b></button>
 <a href="#contact" className="outlineBtn" onClick={()=>toggle(false)}>{tr("Let's talk","Liên hệ")} <ArrowUpRight size={17}/></a>
 <button className="mobile" aria-label="Menu" aria-expanded={open} onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button></div></div></header>
 <main id="home"><section className="hero wrap">
 <motion.div initial={{y:12}} animate={{y:0}} transition={{duration:.7}} className="intro">
 <div className="status"><i/>{tr('Open to collaboration','Sẵn sàng hợp tác')}</div>
 <h1 className="text-[min(11.8vw,76px)]! min-[801px]:text-[min(5.9vw,79px)]!">vuvantuan1306</h1>
 <h2 style={{textWrap:'balance'}}>{tr('Web3 Content Creator','Nhà sáng tạo nội dung')} <em>&amp;</em> {tr('Community Builder','Xây dựng cộng đồng Web3')}</h2>
 <p>{tr('I create educational content, build engaged communities, and explore emerging opportunities across Web3, AI, and blockchain ecosystems.','Mình sáng tạo nội dung chia sẻ kiến thức, xây dựng cộng đồng gắn kết và khám phá những cơ hội mới trong lĩnh vực Web3, AI và blockchain.')}</p>
 <div className="actions flex items-center"><a className="primary" href="#work">{tr('Explore projects','Xem dự án')}<ArrowDown size={18}/></a><Social/></div>
 </motion.div>
 <div className="art"><div className="gridlines"/><Core/><small><Layers size={14}/> CRIMSON CORE <span>/</span> 01</small></div>
 </section>
 <ProjectBubbles vi={vi}/>
 <section className="wrap blockSection">
 <div className="sectionTitle"><h2>{tr('Selected work','Dự án nổi bật')}<span>.</span></h2><a href={gh}>GitHub <ArrowUpRight size={16}/></a></div>
 <article><div className="piano"><div className="wordmark"><AudioLines size={36}/>PianoPal</div><div className="keys">{Array.from({length:16},(_,i)=><i key={i}/>)}</div></div>
 <div className="info"><div className="tag">01 &nbsp; / &nbsp; DAPP</div><h3>PianoPal</h3>
 <p>{tr('I built PianoPal so anyone can practice piano in a browser, earn points as they learn, and collect NFT certificates on Arc.','Mình xây dựng PianoPal để mọi người có thể luyện piano ngay trên trình duyệt, tích điểm khi học và nhận chứng chỉ NFT trên Arc.')}</p>
 <a href="https://pianopal.xyz/">{tr('Visit PianoPal','Mở PianoPal')} <ArrowUpRight size={18}/></a></div></article>
 </section>
 <section id="about" className="wrap blockSection">
 <div className="sectionTitle"><h2>{tr('About me','Về mình')}<span>.</span></h2><small><MapPin size={15}/>{tr('Hanoi, Vietnam','Hà Nội, Việt Nam')}</small></div>
 <div className="areas">{[
 [Blocks,tr('Building','Xây dựng'),tr('I prototype dApps and explore how AI agents could use USDC for payments on Arc.','Mình phát triển nguyên mẫu dApp và tìm hiểu cách tác nhân AI có thể thanh toán bằng USDC trên Arc.')],
 [ScanSearch,tr('Testing','Thử nghiệm'),tr('I test flows like swaps on RocX testnet and share screen recordings of bugs with teams like DECA Labs.','Mình thử các luồng giao dịch như swap trên RocX testnet và gửi video tái hiện lỗi cho các đội ngũ như DECA Labs.')],
 [BookOpen,tr('Writing','Chia sẻ'),tr('I write in English and Vietnamese about liquidity, cross-chain fees and the experience of using Web3 apps.','Mình viết bằng tiếng Anh và tiếng Việt về thanh khoản, phí liên chuỗi và trải nghiệm sử dụng ứng dụng Web3.')]
 ].map(([Icon,title,body])=>{const Symbol=Icon as typeof Blocks;return <div key={String(title)}><Symbol/><h3>{String(title)}</h3><p>{String(body)}</p></div>})}</div>
 </section>
 <section id="contact" className="wrap blockSection"><h2>{tr("Let’s connect","Cùng kết nối")}<span>.</span></h2><div className="flex gap-6"><a href={linked}>LinkedIn <ArrowUpRight/></a><a href={gh}>GitHub <ArrowUpRight/></a></div></section></main>
 <footer className="wrap flex justify-between items-center"><Brand/><a href="#home">{tr('Back to top','Về đầu trang')} <ArrowUp size={16}/></a></footer></MotionConfig>
}

const samples=[Orbit,Hexagon,Aperture,Triangle,Atom,Diamond,Loop,Box,Compass,Cloud,Globe,Waypoints,Zap,Flame,Gem,Waves].map((Icon,i)=>({
 Icon,logo:'',name:'',weight:[1.55,.86,1.1,.69,1.45,.95,.76,1.06,.88,1.22,.75,1.3,.82,1.08,.68,.96][i],
 color:['#ff455c','#65dcdf','#faab54','#93aaff','#ea76cb','#87e6ad','#ff7862','#ac96ff','#7bcfff','#62dfbd','#dd91ff','#ff9261','#ffee87','#ff5265','#96aaff','#49ceee'][i]
}))
function ProjectBubbles({vi}:{vi:boolean}){
 const field=useRef<HTMLDivElement>(null)
 const [active,choose]=useState(0)
 const [paused,pause]=useState(false)
 const stopped=useRef(false)
 const label=(i:number)=>samples[i].name||((vi?'Dự án mẫu ':'Sample project ')+String(i+1).padStart(2,'0'))
 useEffect(()=>{
  const host=field.current!
  const nodes=Array.from(host.querySelectorAll('button')).map((el,i)=>({
   el,x:0,y:0,r:0,vx:0,vy:0,angle:Math.random()*Math.PI*2,speed:18+Math.random()*23,
   weight:samples[i].weight
  }))
  let width=0,height=0,frame=0,last=0,visible=true
  let held:null|{node:typeof nodes[number],id:number,dx:number,dy:number}=null
  function resolve(){
   for(let i=0;i<nodes.length;i++){
    const a=nodes[i]
    for(let j=0;j<i;j++){
     const b=nodes[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)
     const overlap=a.r+b.r+4-d
     if(overlap<=0)continue
     const nx=d?dx/d:1,ny=d?dy/d:0
     const share=held?.node===a?0:held?.node===b?1:b.r*b.r/(a.r*a.r+b.r*b.r)
     a.x-=nx*overlap*share;a.y-=ny*overlap*share
     b.x+=nx*overlap*(1-share);b.y+=ny*overlap*(1-share)
     const impulse=Math.max(0,(a.vx-b.vx)*nx+(a.vy-b.vy)*ny)*1.86
     a.vx-=nx*impulse*share;a.vy-=ny*impulse*share
     b.vx+=nx*impulse*(1-share);b.vy+=ny*impulse*(1-share)
    }
   }
   for(const n of nodes){
    const r=n.r+5
    if(n.x<r||n.x>width-r)n.vx=n.x<r?Math.abs(n.vx):-Math.abs(n.vx)
    if(n.y<r||n.y>height-r)n.vy=n.y<r?Math.abs(n.vy):-Math.abs(n.vy)
    n.x=Math.max(r,Math.min(width-r,n.x));n.y=Math.max(r,Math.min(height-r,n.y))
   }
  }
  function paint(steps=4){
   for(let k=0;k<steps;k++)resolve()
   for(const n of nodes)n.el.style.transform='translate3d('+(n.x-n.r)+'px,'+(n.y-n.r)+'px,0)'
  }
  function resize(){
   const w=host.clientWidth,h=host.clientHeight
   if(!w||!h)return
   const unit=Math.min(w*.24,Math.sqrt(w*h*.48/(Math.PI*nodes.reduce((sum,n)=>sum+n.weight**2,0))))
   for(const n of nodes){
    n.r=unit*n.weight
    n.x=width?n.x*w/width:Math.random()*w
    n.y=height?n.y*h/height:Math.random()*h
    n.el.style.width=n.el.style.height=n.r*2+'px'
   }
   width=w;height=h;paint(120)
  }
  function tick(now:number){
   const dt=Math.max(0,Math.min(.04,(now-last)/1000))
   last=now
   for(const n of nodes){
    if(held?.node===n)continue
    const speed=Math.hypot(n.vx,n.vy)
    if(speed>1)n.angle=Math.atan2(n.vy,n.vx)
    n.angle+=(Math.random()-.5)*Math.sqrt(dt)*.84
    const v=Math.min(70,speed+(n.speed-speed)*Math.min(1,dt*1.6))
    n.vx=Math.cos(n.angle)*v;n.vy=Math.sin(n.angle)*v
    n.x+=n.vx*dt;n.y+=n.vy*dt
   }
   paint();frame=requestAnimationFrame(tick)
  }
  function sync(){
   cancelAnimationFrame(frame)
   if(visible&&!stopped.current){last=performance.now();frame=requestAnimationFrame(tick)}
  }
  const media=matchMedia('(prefers-reduced-motion: reduce)')
  function preference(){stopped.current=media.matches;pause(media.matches);sync()}
  const observer=new ResizeObserver(resize)
  const viewport=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()})
  function down(e:PointerEvent){
   if(held||e.button!==0)return
   const node=nodes.find(n=>n.el.contains(e.target as Node))
   if(!node)return
   node.el.setPointerCapture(e.pointerId)
   node.vx=node.vy=0
   held={node,id:e.pointerId,dx:node.x-e.clientX,dy:node.y-e.clientY}
  }
  function move(e:PointerEvent){
   if(!held||held.id!==e.pointerId)return
   held.node.x=e.clientX+held.dx;held.node.y=e.clientY+held.dy
   paint(12)
  }
  function release(e:PointerEvent){if(held?.id===e.pointerId)held=null}
  resize();observer.observe(host);viewport.observe(host);preference()
  media.addEventListener('change',preference)
  host.addEventListener('motionchange',sync)
  host.addEventListener('pointerdown',down)
  host.addEventListener('pointermove',move)
  host.addEventListener('lostpointercapture',release)
  return ()=>{
   cancelAnimationFrame(frame);observer.disconnect();viewport.disconnect()
   media.removeEventListener('change',preference)
   host.removeEventListener('motionchange',sync)
   host.removeEventListener('pointerdown',down)
   host.removeEventListener('pointermove',move)
   host.removeEventListener('lostpointercapture',release)
  }
 },[])
 return <section id="work" className="wrap blockSection">
 <div className="sectionTitle"><h2>{vi?'Dự án tham gia':'Project ecosystem'}<span>.</span></h2>
 <small style={{color:'#ff7986'}}>{vi?'BẢN MẪU':'PREVIEW'}</small></div>
 <div className="bubblePanel">
 <div className="bubbleField" ref={field}>
 {samples.map(({Icon,logo,color},i)=><button key={i} aria-pressed={active===i} aria-label={label(i)} style={{color}} onClick={()=>choose(i)}>
 {logo?<img draggable={false} alt="" src={logo}/>:<Icon size="48%" strokeWidth={1.65}/>}
 </button>)}
 </div>
 <div className="bubbleInfo">
 <div aria-live="polite"><strong>{label(active)}</strong><p>{samples[active].weight>=1.2?(vi?'Hoạt động nhiều':'High activity'):(vi?'Tham gia':'Participating')}</p></div>
 <button onClick={()=>{stopped.current=!stopped.current;pause(stopped.current);field.current?.dispatchEvent(new Event('motionchange'))}}>
 {paused?<Play size={16}/>:<Pause size={16}/>}{paused?(vi?'Tiếp tục':'Resume'):(vi?'Tạm dừng':'Pause')}</button>
 </div></div>
 <p className="bubbleHint">{vi?'Kéo để di chuyển, chạm để chọn. Bong bóng càng lớn, mức độ hoạt động càng cao.':'Drag to move or tap to select. Larger bubbles indicate more activity.'}</p>
 <style>{`
 .bubblePanel{border:1px solid #29292d;border-radius:20px;background:#0e0e11;overflow:hidden}
 .bubbleField{height:clamp(450px,43vw,540px);position:relative;overflow:hidden;background:radial-gradient(ellipse at 46% 60%,#200d15,transparent 70%),#09090c;isolation:isolate}
 .bubbleField button{position:absolute;top:0;left:0;width:0;height:0;overflow:hidden;will-change:transform;display:grid;place-items:center;border-radius:50%;cursor:grab;touch-action:none;user-select:none;transition:box-shadow .25s;box-shadow:inset 0 0 5px currentColor,inset 0 0 24px color-mix(in srgb,currentColor 50%,transparent),0 3px 10px #0009;background:radial-gradient(ellipse at 33% 12%,#ffffff38,transparent 19%),radial-gradient(circle at 50% 45%,#0a0a10 7%,color-mix(in srgb,currentColor 17%,#08080b) 55%,currentColor 82%)}
 .bubbleField button:is(:hover,:focus-visible,[aria-pressed=true]){outline:1px solid currentColor;outline-offset:3px;box-shadow:inset 0 0 18px currentColor,0 0 24px color-mix(in srgb,currentColor 35%,transparent)}
 .bubbleField button:active{cursor:grabbing;z-index:2}
 .bubbleField svg,.bubbleField img{width:46%;height:46%;pointer-events:none;filter:drop-shadow(0 0 8px currentColor)}
 .bubbleInfo{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:18px 5%;border-top:1px solid #29292d}
 .bubbleInfo strong{font:650 clamp(16px,2vw,22px) var(--display)}
 .bubbleInfo p,.bubbleHint{font-size:13px}
 .bubbleInfo button{display:flex;align-items:center;gap:6px;border:1px solid #414146;border-radius:10px;font-size:13px;padding:10px 12px;white-space:nowrap}
 .bubbleHint{text-align:center;margin-top:18px}
 `}</style></section>
}
