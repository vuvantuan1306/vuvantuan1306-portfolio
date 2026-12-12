'use client'
import {useEffect,useState,useRef} from 'react'
import {ChevronLeft,ChevronRight,Orbit,Hexagon,Triangle,Diamond,Aperture,Atom,Box,Infinity as Loop,ArrowDown,ArrowUpRight,ArrowUp,Menu,X,MapPin,Layers,AudioLines,Blocks,ScanSearch,BookOpen} from 'lucide-react'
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
 <ProjectRing vi={vi}/>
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

const samples=[Orbit,Hexagon,Aperture,Triangle,Atom,Diamond,Loop,Box].map((Icon,i)=>({
 Icon,logo:'',name:'',weight:[1.34,.92,1.12,.85,1.28,.98,.85,1.08][i],
 color:['#ff455c','#65dcdf','#faab54','#93aaff','#ea76cb','#87e6ad','#ff7862','#ac96ff'][i]
}))
function ProjectRing({vi}:{vi:boolean}){
 const total=samples.length
 const [position,move]=useState(0)
 const target=useRef(0),current=useRef(0),frame=useRef(0)
 const drag=useRef<{x:number,start:number}|null>(null)
 const skip=useRef(false)
 const index=(n:number)=>(n%total+total)%total
 const active=index(Math.round(position))
 const label=(i:number)=>samples[i].name||((vi?'Dự án mẫu ':'Sample project ')+String(i+1).padStart(2,'0'))
 useEffect(()=>()=>cancelAnimationFrame(frame.current),[])
 function set(n:number){current.current=n;move(n)}
 function rotate(n:number){
  cancelAnimationFrame(frame.current)
  target.current=n
  const from=current.current,begin=performance.now()
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){set(n);return}
  function tick(now:number){
   const t=Math.min(1,(now-begin)/520)
   set(from+(n-from)*(1-(1-t)**3))
   if(t<1)frame.current=requestAnimationFrame(tick)
  }
  frame.current=requestAnimationFrame(tick)
 }
 function choose(i:number){
  const d=index(i-current.current)
  rotate(Math.round(current.current+(d>total/2?d-total:d)))
 }
 function release(){
  const g=drag.current
  if(!g)return
  drag.current=null
  if(skip.current)rotate(Math.round(current.current))
 }
 return <section id="work" className="wrap blockSection" aria-label={vi?'Dự án tham gia':'Project ecosystem'}
 onKeyDown={e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();rotate(target.current+(e.key==='ArrowLeft'?-1:1))}}}>
 <div className="sectionTitle"><h2>{vi?'Dự án tham gia':'Project ecosystem'}<span>.</span></h2>
 <small style={{color:'#ff7986'}}>{vi?'BẢN MẪU':'PREVIEW'}</small></div>
 <div className="galaxy">
 <div className="wheel" onPointerDown={e=>{
  if(!e.isPrimary||e.button!==0)return
  skip.current=false
  drag.current={x:e.clientX,start:current.current}
 }} onPointerMove={e=>{
  const g=drag.current
  if(!g||!e.isPrimary)return
  const delta=e.clientX-g.x
  if(!skip.current&&Math.abs(delta)<6)return
  skip.current=true
  e.currentTarget.setPointerCapture(e.pointerId)
  cancelAnimationFrame(frame.current)
  set(g.start-delta/(e.currentTarget.clientWidth*.225))
 }} onPointerUp={release} onPointerCancel={release} onPointerLeave={release} onLostPointerCapture={e=>{if(e.target===e.currentTarget)release()}}>
 <div className="track"/>
 <div className="readout"><strong>{label(active)}</strong>
 <div>{samples[active].weight>=1.2?(vi?'Hoạt động nhiều':'High activity'):(vi?'Tham gia':'Participating')}</div></div>
 {samples.map(({Icon,logo,weight,color},i)=>{
  const a=(i-position)*2*Math.PI/total,z=Math.cos(a),scale=.82+.18*z
  const x=50+40*Math.sin(a),y=50+32*z
  return <button key={i} type="button" className="orb" aria-label={label(i)} aria-pressed={active===i}
   style={{left:x+'%',top:y+'%',zIndex:Math.round(20+z*10),color,transform:'translate(-50%,-50%) scale('+scale*weight+')',opacity:.82+.18*z}}
   onClick={e=>{if(!e.detail||!skip.current)choose(i)}}>
    {logo?<img src={logo} alt="" draggable={false}/>:<Icon size="48%" strokeWidth={1.75}/>}
  </button>
 })}
 </div>
 <div className="ringControls">
 <button aria-label={vi?'Dự án trước':'Previous project'} onClick={()=>rotate(target.current-1)}><ChevronLeft size={20}/></button>
 <span aria-live="polite" aria-atomic="true"><span className="sr-only">{label(active)}</span>{String(active+1).padStart(2,'0')} / {String(total).padStart(2,'0')}</span>
 <button aria-label={vi?'Dự án sau':'Next project'} onClick={()=>rotate(target.current+1)}><ChevronRight size={20}/></button>
 </div>
 <p className="ringHint">{vi?'Kéo để xoay hoặc chạm để chọn. Vòng tròn lớn hơn thể hiện mức độ hoạt động cao hơn.':'Drag to rotate or tap to select. Larger circles indicate more activity.'}</p>
 </div>
 <style>{`
 .galaxy{background:radial-gradient(ellipse at 50% 54%,#370e18,transparent 65%),#0e0d11;border:1px solid #29242a;border-radius:22px;overflow:hidden;text-align:center}
 .wheel{position:relative;width:min(100%,1020px);height:clamp(335px,39vw,460px);margin:auto;touch-action:pan-y;user-select:none;cursor:grab;isolation:isolate}
 .wheel:active{cursor:grabbing}
 .track,.track:after,.track:before{position:absolute;border:1px solid #ff57664d;border-radius:50%;inset:18% 10%;box-shadow:0 0 25px #ff153015}
 .track:before,.track:after{content:'';inset:7%;border-style:dashed;border-color:#ff869028}
 .track:after{inset:-7%;border-style:solid}
 .readout{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:48%;pointer-events:none}
 .readout strong{font:650 clamp(17px,2.4vw,32px) var(--display);letter-spacing:-.04em}
 .readout div{color:#ffa0aa;font-size:clamp(11px,1.3vw,14px);margin-top:6px}
 .orb,.ringControls button{border-radius:50%;display:grid;place-items:center;border:1px solid #ffffff38}
 .orb{position:absolute;width:clamp(46px,9vw,106px);aspect-ratio:1;transition:box-shadow .25s,border-color .25s;background:radial-gradient(circle at 30% 12%,#ffffff4d,transparent 23%),linear-gradient(145deg,color-mix(in srgb,currentColor 32%,#19151d),#101015 65%);box-shadow:inset 0 0 14px color-mix(in srgb,currentColor 38%,transparent),inset 0 2px 2px #ffffff75,0 8px 18px #0009}
 .orb svg,.orb img{pointer-events:none;filter:drop-shadow(0 0 7px currentColor)}
 .orb img{width:60%;height:60%;object-fit:contain}
 .orb[aria-pressed=true],.orb:hover{border-color:currentColor;box-shadow:inset 0 0 18px color-mix(in srgb,currentColor 40%,transparent),0 0 0 5px #ffffff0b,0 0 32px color-mix(in srgb,currentColor 32%,transparent)}
 .ringControls{display:flex;gap:22px;justify-content:center;align-items:center;margin:14px auto}
 .ringControls button{width:42px;height:42px;background:#16151b}
 .ringControls span{font:14px monospace;color:white}
 .ringHint{max-width:90%;margin:0 auto 26px;font-size:13px}
 @media(max-width:560px){.orb{width:14%}.track{inset:18% 10%}.ringControls{margin-top:0}.readout{width:46%}.ringHint{font-size:12px}}
 `}</style>
 </section>
}
