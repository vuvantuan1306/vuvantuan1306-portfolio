'use client'
import {useEffect,useState,useRef} from 'react'
import {projects as existingProjects,groups,writing,xProfile} from './portfolio'
import {Compass,Globe2,PenLine,FlaskConical,Code2,Rocket,Copy,ArrowDown,ArrowUpRight,ArrowUp,Menu,X,Layers,Blocks,ScanSearch,BookOpen} from 'lucide-react'
import {motion,MotionConfig} from 'framer-motion'
import {portrait} from './portrait'
import Core from './Core'

const projects:typeof existingProjects=[...existingProjects,{
 name:'De1',group:'AI',weight:0.92,color:'#bac8ef',url:'https://de1.ai/',
 note:['De1 is building a financial world model for AI agents.','De1 đang phát triển mô hình thế giới tài chính cho các tác nhân AI.']
},{
 name:'Base',group:'Infrastructure',weight:1,color:'#487aff',url:'https://base.org/',
 note:['Base is an Ethereum Layer 2 network.','Base là mạng Layer 2 trên Ethereum.']
}]
const gh='https://github.com/vuvantuan1306', linked='https://www.linkedin.com/in/vuvantuan1306/'
function goHome(e:React.MouseEvent<HTMLAnchorElement>){
 if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.defaultPrevented)return
 e.preventDefault()
 if(location.hash||location.search)window.history.pushState(null,'','/')
 window.scrollTo({top:0,left:0})
}
function Brand(){return <a href="/" onClick={goHome} className="brand flex items-center gap-2"><span className="relative block shrink-0 rounded-full bg-black p-[2px] border border-[#ff4356] shadow-[0_0_16px_#ff243633] size-10 md:size-12 max-[360px]:size-8"><span className="block overflow-hidden rounded-full size-full"><img src={portrait} alt="" width="48" height="48" style={{transform:'scale(1.55)',transformOrigin:'50% 34%'}}/></span></span>vuvantuan1306</a>}
function EmailCard({vi}:{vi:boolean}){
 const email='vuvantuan1306@gmail.com'
 const dialog=useRef<HTMLDialogElement>(null)
 const timer=useRef<number|undefined>(undefined)
 const [status,setStatus]=useState<'idle'|'copied'|'manual'>('idle')
 useEffect(()=>()=>window.clearTimeout(timer.current),[])
 async function copy(){
  window.clearTimeout(timer.current)
  try{
   await navigator.clipboard.writeText(email)
   setStatus('copied')
   timer.current=window.setTimeout(()=>setStatus('idle'),2000)
  }catch{setStatus('manual')}
 }
 return <>
 <button type="button" className="emailCard" aria-haspopup="dialog" onClick={()=>{setStatus('idle');dialog.current?.showModal()}}>
 <i aria-hidden="true"><svg viewBox="0 0 32 32" fill="currentColor">
 <rect x="2" y="7" width="28" height="20" rx="4" fill="#95192f"/>
 <path d="M2 9L16 20 30 9V24Q30 27 26 27H6Q2 27 2 24Z"/>
 <path className="flap" d="M2 9Q2 6 6 6H26Q30 6 30 9L16 20Z" fill="#ff8996" stroke="#8b1327" strokeWidth="1.5"/>
 </svg></i><b>Email</b><ArrowUpRight size={16} aria-hidden="true"/>
 </button>
 <dialog className="detail emailBox" ref={dialog} aria-labelledby="emailTitle" onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
 <div><button className="closeDetail" aria-label={vi?'Đóng':'Close'} onClick={()=>dialog.current?.close()}><X size={20}/></button>
 <h3 id="emailTitle">Email</h3><p>{email}</p>
 <div className="mailActions">
 <button type="button" onClick={copy} aria-live="polite">{status==='copied'?<><span style={{color:'#48dfab'}}>✓</span>{vi?'Đã sao chép':'Copied'}</>:<><Copy size={16}/>{vi?'Sao chép email':'Copy email'}</>}</button>
 <a href={'mailto:'+email}>{vi?'Gửi email':'Send email'}<ArrowUpRight size={16}/></a>
 </div>
 {status==='manual'&&<p role="status">{vi?'Chọn địa chỉ phía trên để sao chép thủ công.':'Select the address above to copy it manually.'}</p>}
 </div></dialog>
 </>
}
function Social({vi}:{vi:boolean}){
 const links=[
 ['X','https://x.com/vuvantuan1306/','#dfe2ea',<svg key="x" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.3 8.4L23.3 22h-6.7l-5.3-7-6.1 7H2l7.8-8.9L1.6 2h6.9l4.8 6.4L18.9 2zm-1.2 18h1.8L7.5 3.9H5.6z"/></svg>],
 ['Telegram','https://t.me/vuvantuan1306','#27aff5',<svg key="tg" viewBox="0 0 24 24" fill="currentColor"><path d="M2 10.5 20.6 3c1.4-.5 2.1.2 1.9 1.5l-3 15c-.3 1.6-1.2 1.8-2.5 1l-6.5-4.8c-.9-.6-.7-1.2 0-1.9l7.2-6.7c.4-.4.1-.6-.4-.3L8 12.7c-.9.6-1.7.7-2.7.4L2 12.1c-1.5-.5-1.4-1.1 0-1.6Z"/></svg>],
 ['Discord','https://discord.com/users/871903427649753119','#7984ff',<svg key="dc" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M20 4.6a19 19 0 0 0-4.8-1.5l-.6 1.3a17 17 0 0 0-5.2 0l-.6-1.3A19 19 0 0 0 4 4.6C1 9 .2 13 .6 17.4a19 19 0 0 0 5.9 3l1.2-1.9-1.9-.9.5-.4a14 14 0 0 0 11.4 0l.5.4-1.9.9 1.2 1.9a19 19 0 0 0 5.9-3C23.8 13 23 9 20 4.6ZM8.2 10a2 2.4 0 1 0 0 4.8 2 2.4 0 1 0 0-4.8Zm7.6 0a2 2.4 0 1 0 0 4.8 2 2.4 0 1 0 0-4.8Z"/></svg>],
 ['LinkedIn',linked,'#409bff',<svg key="li" width="20" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M2 1h20q1 0 1 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 1-2M5 9h3v10H5zm1.5-5a1.8 1.8 0 100 3.6 1.8 1.8 0 000-3.6M10 9v10h3v-5c0-3 3.7-3.4 3.7 0v5H20v-6q0-6-7-3V9Z"/></svg>],
 ['GitHub',gh,'#e5dfff',<svg key="gh" viewBox="0 0 24 24" width="21" fill="currentColor"><path d="M12 1a11 11 0 00-3.48 21.44c.55.1.75-.24.75-.53v-2.05c-3.06.66-3.71-1.3-3.71-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.69.08-.67.08-.67 1.1.08 1.68 1.14 1.68 1.14.99 1.69 2.58 1.2 3.21.92.1-.71.38-1.2.7-1.48-2.44-.28-5.01-1.22-5.01-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.02 1.13a10.5 10.5 0 015.5 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.51.22 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.23-2.58 5.16-5.03 5.43.4.34.75 1.01.75 2.04v3.02c0 .29.2.64.76.53A11 11 0 0012 1Z"/></svg>]
 ] as const
 return <section id="contact" className="wrap blockSection">
 <h2>{vi?'Kết nối với tôi':'Connect with me'}<span>.</span></h2>
 <CopyProfile vi={vi}/><div className="channels">{links.map(([name,url,tint,icon])=>
 <a key={name} data-handle={name==='Discord'?'871903427649753119':'@vuvantuan1306'} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--px',(e.clientX-r.left)+'px');e.currentTarget.style.setProperty('--py',(e.clientY-r.top)+'px')}} href={url} target="_blank" rel="noopener noreferrer" style={{'--tint':tint} as React.CSSProperties}>
 <i aria-hidden="true">{icon}</i><b>{name}</b><ArrowUpRight size={16} aria-hidden="true"/>
 </a>)}<EmailCard vi={vi}/></div>
 <style>{`
 #contact.wrap{display:block;padding:48px 0 58px}
 #contact.wrap h2{font-size:clamp(32px,3.2vw,44px);margin-bottom:30px}
 .channels{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:clamp(12px,1.5vw,22px)}
 #contact .channels>:is(a,.emailCard){position:relative;display:flex;flex-direction:column;justify-content:center;gap:17px;min-height:156px;transform:perspective(650px) rotateX(6deg);transform-style:preserve-3d;border-radius:20px;border:1px solid #ffffff21;background:radial-gradient(ellipse at 50% 28%,color-mix(in srgb,var(--tint) 14%,transparent),transparent 75%),linear-gradient(155deg,#1b1b22,#0d0d11);box-shadow:0 5px #232329,0 6px #ffffff24,0 16px 24px #0006,inset 0 1px #ffffff16}
 #contact .channels i{display:grid;place-items:center;transform:translateZ(24px);width:62px;height:62px;border-radius:18px;background:linear-gradient(145deg,color-mix(in srgb,var(--tint) 34%,#16161b),#0e0e12 90%);border:1px solid color-mix(in srgb,var(--tint) 50%,transparent);box-shadow:inset 0 2px 1px #ffffff40,0 5px 0 color-mix(in srgb,var(--tint) 24%,#08080b),0 11px 18px #0009}
 #contact .channels i svg{width:33px;height:33px;color:var(--tint);filter:drop-shadow(0 2px 2px #0008)}
 #contact .channels>:is(a,.emailCard)>svg{position:absolute;right:13px;top:13px;color:#858590}
 #contact .channels>:is(a,.emailCard):is(:hover,:focus-visible){transform:perspective(650px) translateY(-7px) rotateX(-5deg) rotateY(6deg);border-color:var(--tint);color:white}
 #contact .channels>:is(a,.emailCard):is(:hover,:focus-visible)>svg{color:var(--tint)}
 @media(max-width:880px){
 .channels{grid-template-columns:repeat(6,1fr);row-gap:20px}
 #contact .channels>:is(a,.emailCard){grid-column:span 2;min-height:116px;font-size:12px;gap:13px;border-radius:15px}

 #contact .channels i{width:45px;height:45px;border-radius:13px}
 #contact .channels i svg{width:25px;height:25px}
 #contact .channels>:is(a,.emailCard)>svg{display:none}
 }
 @media(prefers-reduced-motion:reduce){#contact .channels>:is(a,.emailCard):is(:hover,:focus-visible){transform:perspective(650px) rotateX(6deg)}}
 
 #contact .emailCard{--tint:#ff4059;align-items:center;font-size:14px;font-weight:700;transition:transform .3s,border-color .3s}
 #contact .emailCard .flap{transform-origin:16px 7px;transition:transform .35s}
 #contact .emailCard:is(:hover,:focus-visible) .flap{transform:perspective(50px) rotateX(119deg)}
 #contact .emailCard:is(:hover,:focus-visible) i{box-shadow:0 0 24px #ff244756,inset 0 2px 2px #ffffff40}
 #contact .emailBox>div{margin:0}
 #contact .emailBox p{user-select:all;overflow-wrap:anywhere;font-size:clamp(15px,4vw,20px);color:white}
 #contact .emailBox .mailActions{display:flex;gap:12px;flex-wrap:wrap;margin-top:22px}
 #contact .mailActions>*{display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:700;border:1px solid #ffffff30;border-radius:12px;padding:12px 15px}
 #contact .mailActions a:before,#contact .mailActions a:after{display:none}#contact .mailActions a{background:var(--red);color:white}
 #contact .mailActions a svg{color:white}
 @media(max-width:880px){#contact .emailCard{font-size:12px}#contact .channels{grid-template-columns:repeat(6,minmax(0,1fr))}}
 @media(prefers-reduced-motion:reduce){#contact .emailCard .flap{transition:none}}
 `}</style></section>
}
export default function Home(){
 const [vi,lang]=useState(false),[open,toggle]=useState(false),[active,select]=useState('home')
 const tr=(en:string,vn:string)=>vi?vn:en
 useEffect(()=>{lang(localStorage.getItem('lang')==='vi')
 const normalizeHome=()=>{
  if(location.hash==='#home')window.history.replaceState(null,'','/')
 }
 normalizeHome()
 window.addEventListener('hashchange',normalizeHome)
 const update=()=>select(['about','work','contact','home'].find(id=>document.getElementById(id)!.getBoundingClientRect().top<innerHeight*.45)||'home')
 update();window.addEventListener('scroll',update);return()=>{window.removeEventListener('scroll',update);window.removeEventListener('hashchange',normalizeHome)}},[])
 useEffect(()=>{document.documentElement.lang=vi?'vi':'en'},[vi])
 const nav=[tr('Home','Trang chủ'),tr('Projects','Dự án'),tr('About','Giới thiệu'),tr('Contact','Liên hệ')]
 return <MotionConfig reducedMotion="user"><header><div className="wrap flex items-center justify-between"><Brand/>
 <nav className={open?'show':''}>{['home','work','about','contact'].map((id,i)=><a key={id} href={id==='home'?'/':'#'+id} className={active===id?'current':''} onClick={e=>{toggle(false);if(id==='home')goHome(e)}}>{nav[i]}</a>)}</nav>
 <div className="flex items-center gap-5"><button className="language" aria-label={tr('Chuyển sang tiếng Việt','Switch to English')} onClick={()=>{localStorage.setItem('lang',vi?'en':'vi');lang(!vi)}}><b className={!vi?'bright':''}>EN</b> / <b className={vi?'bright':''}>VI</b></button>
 <a href="#contact" className="outlineBtn" onClick={()=>toggle(false)}>{tr("Let's talk","Liên hệ")} <ArrowUpRight size={17}/></a>
 <button className="mobile" aria-label="Menu" aria-expanded={open} onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button></div></div></header>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Person',name:'vuvantuan1306',url:'https://vuvantuan1306.vercel.app/',jobTitle:'Web3 Content Creator & Community Builder',knowsLanguage:['en','vi'],sameAs:[xProfile,linked,gh,'https://t.me/vuvantuan1306','https://discord.com/users/871903427649753119']})}}/>
 <main id="home"><section className="hero wrap">
 <motion.div initial={{y:12}} animate={{y:0}} transition={{duration:.7}} className="intro">
 <div className="status"><i/>{tr('Open to collaboration','Sẵn sàng hợp tác')}</div>
 <h1 className="text-[min(11.8vw,76px)]! min-[801px]:text-[min(5.9vw,79px)]!">vuvantuan1306</h1>
 <h2 style={{textWrap:'balance'}}>{tr('Web3 Content Creator','Nhà sáng tạo nội dung')} <em>&amp;</em> {tr('Community Builder','Xây dựng cộng đồng Web3')}</h2>
 <p>{tr('I create educational content, build engaged communities, and explore emerging opportunities across Web3, AI, and blockchain ecosystems.','Mình sáng tạo nội dung chia sẻ kiến thức, xây dựng cộng đồng gắn kết và khám phá những cơ hội mới trong lĩnh vực Web3, AI và blockchain.')}</p>
 <div className="actions flex items-center"><a className="primary" href="#work">{tr('Explore projects','Xem dự án')}<ArrowDown size={18}/></a></div>
 </motion.div>
 <div className="art"><div className="gridlines"/><Core/></div>
 </section>
 {/* <Stats vi={vi}/> */}
 <Social vi={vi}/>
 <ProjectBubbles vi={vi}/>
 <Contributions vi={vi}/>
 <section id="built" className="wrap blockSection">
 <div className="sectionTitle"><h2>{tr('Selected work','Dự án nổi bật')}<span>.</span></h2></div>
 <article><a href="https://pianopal.xyz/" style={{display:'grid',alignItems:'center',background:'#f6efff'}}><img src={pianoCover} width={1475} height={711} className="w-full h-auto" loading="lazy" alt={tr('PianoPal homepage with a bear playing a purple keyboard','Trang chủ PianoPal với chú gấu chơi đàn piano tím')}/></a>
 <div className="info"><div className="tag">01 &nbsp; / &nbsp; DAPP</div><h3>PianoPal</h3><small>{vi?"Người tạo & phát triển":"Creator & Developer"} · {vi?"Đang hoạt động":"Live"}</small><div className="chips">{["Arc","NFT","Web3",vi?"Âm nhạc":"Music",vi?"Giáo dục":"Education"].map(x=><b key={x}>{x}</b>)}</div>
 <p>{tr('I built PianoPal so anyone can practice piano in a browser, earn points as they learn, and collect NFT certificates on Arc.','Mình xây dựng PianoPal để mọi người có thể luyện piano ngay trên trình duyệt, tích điểm khi học và nhận chứng chỉ NFT trên Arc.')}</p>
 <a href="https://pianopal.xyz/">{tr('Visit PianoPal','Mở PianoPal')} <ArrowUpRight size={18}/></a></div></article>
 </section>
 <Highlights vi={vi}/>
 <section id="about" className="wrap blockSection">
 <div className="sectionTitle"><h2>{tr('About me','Về mình')}<span>.</span></h2></div>
 <div className="areas">{[
 [Blocks,tr('Building','Xây dựng'),tr('I build Web3 communities, develop dApps, and explore practical applications of AI and blockchain technology.','Mình xây dựng cộng đồng Web3, phát triển dApp và khám phá các ứng dụng thực tiễn của AI và công nghệ blockchain.')],
 [ScanSearch,tr('Testing','Thử nghiệm'),tr('I actively test emerging protocols and decentralized applications, identify issues, and provide actionable feedback to improve product quality and user experience.','Mình tích cực thử nghiệm các giao thức mới và ứng dụng phi tập trung, phát hiện lỗi và đóng góp phản hồi thiết thực nhằm nâng cao chất lượng sản phẩm và trải nghiệm người dùng.')],
 [BookOpen,tr('Writing','Sáng tạo nội dung'),tr('I create educational and analytical content in English and Vietnamese, making complex Web3 and AI concepts accessible to broader audiences.','Mình sáng tạo nội dung giáo dục và phân tích bằng tiếng Anh và tiếng Việt, giúp những kiến thức phức tạp về Web3 và AI trở nên dễ tiếp cận hơn.')]
 ].map(([Icon,title,body])=>{const Symbol=Icon as typeof Blocks;return <div key={String(title)}><Symbol/><h3>{String(title)}</h3><p>{String(body)}</p></div>})}</div>
 <div className="chips skills">{(vi?['Xây dựng cộng đồng','Sáng tạo nội dung','Nghiên cứu blockchain','Công cụ AI','Phát triển dApp','Phản hồi sản phẩm','Thử nghiệm testnet','Truyền thông xã hội','Giáo dục Web3']:['Community building','Content creation','Blockchain research','AI tools','dApp development','Product feedback','Testnet testing','Social media','Web3 education']).map(skill=><b key={skill}>{skill}</b>)}</div>
 </section>
 </main>
 <footer className="wrap flex justify-between items-center"><Brand/><div className="footLinks"><small>© {new Date().getFullYear()}</small><a href="#contributions">{vi?"Hoạt động":"Activity"}</a>{showFeaturedWriting && <a href="#writing">{vi?"Bài viết":"Writing"}</a>}<a href="#journey">{vi?"Hành trình":"Journey"}</a></div><a href="/" onClick={goHome}>{tr('Back to top','Về đầu trang')} <ArrowUp size={16}/></a></footer></MotionConfig>
}

function Stats({vi}:{vi:boolean}){
 const ref=useRef<HTMLDivElement>(null)
 const [ratio,setRatio]=useState(1)
 useEffect(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  let id=0
  const obs=new IntersectionObserver(([e])=>{
   if(!e.isIntersecting)return
   obs.disconnect()
   const start=performance.now()
   function run(t:number){
    const k=Math.min(1,Math.max(0,(t-start)/850))
    setRatio(1-(1-k)**3)
    if(k<1)id=requestAnimationFrame(run)
   }
   id=requestAnimationFrame(run)
  })
  obs.observe(ref.current!)
  return ()=>{obs.disconnect();cancelAnimationFrame(id)}
 },[])
 return <div ref={ref} className="metrics wrap">{[projects.length,1,2].map((n,i)=>
 <a key={i} href={['#work','#built','#writing'][i]}><strong>{Math.round(ratio*n)}</strong>{(vi?['Dự án Web3','dApp đã xây dựng','Ngôn ngữ viết']:['Web3 projects','dApp built','Writing languages'])[i]}</a>)}</div>
}
function CopyProfile({vi}:{vi:boolean}){
 const [copied,change]=useState(false)
 const [manual,show]=useState(false)
 return <div className="copyLine"><button onClick={async()=>{
  try{await navigator.clipboard.writeText('https://vuvantuan1306.vercel.app/');change(true);setTimeout(()=>change(false),2000)}
  catch{show(true)}
 }}><Copy size={15}/><span aria-live="polite">{copied?(vi?'Đã sao chép':'Copied'):(vi?'Sao chép link hồ sơ':'Copy profile link')}</span></button>
 {manual&&<input aria-label="URL" readOnly value="https://vuvantuan1306.vercel.app/" onFocus={e=>e.target.select()}/>}</div>
}
const activity=[
 {name:'Discord',value:45,color:'#8585ff',en:'Community engagement, events & discussions',vi:'Giao lưu cộng đồng, tham gia sự kiện và thảo luận',icon:<svg key="dc" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M20 4.6a19 19 0 0 0-4.8-1.5l-.6 1.3a17 17 0 0 0-5.2 0l-.6-1.3A19 19 0 0 0 4 4.6C1 9 .2 13 .6 17.4a19 19 0 0 0 5.9 3l1.2-1.9-1.9-.9.5-.4a14 14 0 0 0 11.4 0l.5.4-1.9.9 1.2 1.9a19 19 0 0 0 5.9-3C23.8 13 23 9 20 4.6ZM8.2 10a2 2.4 0 1 0 0 4.8 2 2.4 0 1 0 0-4.8Zm7.6 0a2 2.4 0 1 0 0 4.8 2 2.4 0 1 0 0-4.8Z"/></svg>},
 {name:'X',value:30,color:'#ebedf6',en:'Content creation, research & sharing insights',vi:'Sáng tạo nội dung, nghiên cứu và chia sẻ góc nhìn',icon:<svg key="x" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.3 8.4L23.3 22h-6.7l-5.3-7-6.1 7H2l7.8-8.9L1.6 2h6.9l4.8 6.4L18.9 2zm-1.2 18h1.8L7.5 3.9H5.6z"/></svg>},
 {name:'Telegram',value:10,color:'#39baff',en:'Networking & community updates',vi:'Kết nối và cập nhật tin tức cộng đồng',icon:<svg key="tg" viewBox="0 0 24 24" fill="currentColor"><path d="M2 10.5 20.6 3c1.4-.5 2.1.2 1.9 1.5l-3 15c-.3 1.6-1.2 1.8-2.5 1l-6.5-4.8c-.9-.6-.7-1.2 0-1.9l7.2-6.7c.4-.4.1-.6-.4-.3L8 12.7c-.9.6-1.7.7-2.7.4L2 12.1c-1.5-.5-1.4-1.1 0-1.6Z"/></svg>},
 {name:'Others',value:15,color:'#ff4059',en:'dApp testing, development & exploration',vi:'Thử nghiệm, phát triển và khám phá dApp',icon:<Blocks/>}
]
function activityArc(index:number){
 const start=activity.slice(0,index).reduce((sum,item)=>sum+item.value,0)
 const a=start+.36,b=start+activity[index].value-.36
 const point=(r:number,t:number)=>[r*Math.sin(t*Math.PI/50),-r*Math.cos(t*Math.PI/50)].map(n=>n.toFixed(3)).join(' ')
 return `M${point(144,a)} A144 144 0 0 1 ${point(144,b)} L${point(82,b)} A82 82 0 0 0 ${point(82,a)} Z`
}
function Contributions({vi}:{vi:boolean}){
 const [selected,select]=useState(-1)
 const [hover,setHover]=useState(-1)
 const [count,setCount]=useState(100)
 const root=useRef<HTMLElement>(null)
 useEffect(()=>{
  const node=root.current
  if(!node||matchMedia('(prefers-reduced-motion: reduce)').matches||!window.IntersectionObserver)return
  let frame=0
  const observer=new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting)return
   observer.disconnect()
   const start=performance.now()
   function tick(now:number){
    const t=Math.min(1,Math.max(0,(now-start)/850))
    setCount(Math.round(100*(1-(1-t)**3)))
    if(t<1)frame=requestAnimationFrame(tick)
   }
   frame=requestAnimationFrame(tick)
  })
  observer.observe(node)
  return ()=>{observer.disconnect();cancelAnimationFrame(frame)}
 },[])
 const active=hover>=0?hover:selected
 const label=(i:number)=>vi&&i===3?'Khác':activity[i].name
 const toggle=(i:number)=>{setHover(-1);select(selected===i?-1:i)}
 return <section id="contributions" ref={root} className="wrap blockSection" onKeyDown={e=>{if(e.key==='Escape'){select(-1);setHover(-1)}}}>
 <div className="sectionTitle"><h2>{vi?'Hoạt động cộng đồng':'Community Activity'}<span>.</span></h2></div>
 <p className="caIntro">{vi?'Cách mình phân bổ thời gian trên các nền tảng và cộng đồng Web3.':'How I spend my time across Web3 communities and social platforms.'}</p>
 <div className="caGrid">
 <div className="caRing" aria-hidden="true">
 <svg viewBox="-170 -170 340 340">
 <defs>
 <radialGradient id="caGlass" gradientUnits="userSpaceOnUse" r="145" cx="0" cy="0">
 {['#0000','#fff9','#fff1','#0002','#fff2','#fff9','#0002','#fffb'].map((c,i)=><stop key={i} offset={[0,.565,.59,.65,.925,.96,.98,1][i]} stopColor={c}/>)}
 </radialGradient>
 {activity.map(({color},i)=><linearGradient id={'caTone'+i} key={i} x2=".85" y2="1">
 <stop stopColor={color}/><stop offset=".26" stopColor="#ffffff" stopOpacity=".38"/><stop offset=".55" stopColor={color}/><stop offset="1" stopColor="#000" stopOpacity=".45"/>
 </linearGradient>)}
 </defs>
 <g transform="scale(1 .86)">
 {activity.map(({color},i)=><g key={i} className="caSlice" data-lit={active===i} fill={color} onPointerEnter={e=>{if(e.pointerType==='mouse')setHover(i)}} onPointerLeave={()=>setHover(-1)} onClick={()=>toggle(i)}>
 <path d={activityArc(i)} transform="translate(0 16)" stroke={color}/>
 <path d={activityArc(i)} transform="translate(0 9)" stroke={color} strokeWidth="13" strokeLinejoin="round" style={{filter:'brightness(.52)'}}/>
 <path d={activityArc(i)}/><path d={activityArc(i)} fill={'url(#caTone'+i+')'}/>
 <path d={activityArc(i)} fill="url(#caGlass)" stroke="#ffffff88"/>
 </g>)}
 </g></svg>
 <div>{active<0?count:activity[active].value}%{active>=0&&<em>{label(active)}</em>}</div>
 </div>
 <div>{activity.map(({color,value,icon,en,vi:desc},i)=>
 <button key={i} type="button" className="caItem" style={{'--tone':color} as React.CSSProperties} aria-pressed={selected===i} data-lit={active===i} onPointerEnter={e=>{if(e.pointerType==='mouse')setHover(i)}} onPointerLeave={()=>setHover(-1)} onClick={()=>toggle(i)}>
 <i>{icon}</i><b>{label(i)}</b><strong>{value}%</strong><span>{vi?desc:en}</span>
 </button>)}
 <p className="caNote">{vi?'Tỷ lệ thời gian hoạt động ước tính':'Estimated activity distribution'}</p></div>
 </div>
 <style>{`
 #contributions .sectionTitle{margin-bottom:12px}
 .caIntro,.caNote,.caItem span{color:#b3b2bc;line-height:1.5}
 .caIntro{font-size:clamp(15px,1.55vw,20px)}
 .caGrid{display:grid;grid-template-columns:42% 1fr;gap:5%;align-items:center;margin-top:24px}
 .caRing{position:relative;display:grid;place-items:center;isolation:isolate;container-type:inline-size}
 .caRing:before{content:'';position:absolute;bottom:3%;width:76%;height:8%;border-radius:100%;border:1px solid #8b78ff66;box-shadow:0 0 26px #716aff26,inset 0 0 24px #ff364b22}
 .caRing svg{width:100%;overflow:visible;animation:caFloat 6s ease-in-out infinite}
 .caRing>div{position:absolute;text-align:center;font:700 10cqw/1 var(--display);letter-spacing:-.05em;pointer-events:none}
 .caRing em{display:block;font:600 4cqw/1.5 var(--display);letter-spacing:0}
 .caSlice{cursor:pointer;transition:transform .3s,filter .3s}
 .caSlice[data-lit=true]{transform:translateY(-10px);filter:brightness(1.18) drop-shadow(0 4px 6px #ffffff38)}
 .caRing:hover svg{animation-play-state:paused}
 @keyframes caFloat{50%{transform:translateY(-1.6% ) rotate(5deg)}}
 .caItem{display:grid;width:100%;grid-template-columns:auto 1fr auto;column-gap:clamp(12px,1.45vw,22px);align-items:center;text-align:left;padding:clamp(14px,1.5vw,22px) 0;border-bottom:1px solid var(--line)}
 .caItem i,.caItem strong{grid-row:1/3;color:var(--tone)}
 .caItem i{display:grid;place-items:center;width:clamp(46px,5vw,68px);aspect-ratio:1;border-radius:24%;background:linear-gradient(145deg,#29292f,#0b0b0d);border:1px solid #ffffff27;box-shadow:inset 0 2px 4px #ffffff12,0 4px 10px #0006;transition:.3s}
 .caItem svg{width:54%;height:auto}
 .caItem strong{grid-column:3;font:700 clamp(28px,3.3vw,46px) var(--display);letter-spacing:-.05em}
 .caItem b{font:700 clamp(20px,2vw,27px) var(--display)}
 .caItem span{font-size:clamp(14px,1.15vw,16px)}
 .caItem[data-lit=true] i{transform:translateY(-3px);box-shadow:0 0 18px color-mix(in srgb,var(--tone) 26%,transparent)}
 .caItem[data-lit=true]{color:var(--tone);border-color:var(--tone)}
 .caNote{margin-top:16px;font-size:13px}
 @media(max-width:900px){.caGrid{grid-template-columns:37% 1fr;gap:4%}}
 @media(max-width:760px){.caGrid{grid-template-columns:100%;gap:6px;margin-top:10px}.caRing{width:min(90%,340px);margin:auto}.caItem strong{grid-row:1}.caItem span{grid-column:2/-1}}
 @media(prefers-reduced-motion:reduce){.caRing svg{animation:none}.caSlice,.caItem,.caItem i{transition:none}}
 `}</style>
 </section>
}

const stages=[
 [Compass,'Discovery','Khám phá','My journey began with curiosity about blockchain, decentralization, and the possibilities of a more open digital world.','Mình đến với Web3 vì tò mò về blockchain, cách các mạng phi tập trung vận hành và những gì một thế giới số cởi mở hơn có thể mang lại.'],
 [Globe2,'Community Engagement','Kết nối cộng đồng','I joined Web3 communities around the world, took part in events, and met people who shared my curiosity.','Mình tham gia các cộng đồng Web3 trên thế giới, dự các buổi giao lưu và làm quen với những người cùng sở thích.'],
 [PenLine,'Content Creation','Sáng tạo nội dung','I started writing in English and Vietnamese to share my research and make complex Web3 concepts easier to understand.','Mình bắt đầu viết bằng tiếng Anh và tiếng Việt để chia sẻ những gì mình tìm hiểu và giải thích các khái niệm Web3 phức tạp bằng ngôn ngữ gần gũi.'],
 [FlaskConical,'Testing & Contribution','Thử nghiệm và đóng góp','I explore new protocols, test dApps, and show teams how to reproduce the issues I find.','Mình trải nghiệm các giao thức mới, thử nghiệm dApp và ghi lại từng bước để đội ngũ phát triển có thể tái hiện lỗi.'],
 [Code2,'Building & Innovation','Xây dựng và đổi mới','I turn ideas into working dApps and explore how AI and blockchain can work together.','Mình biến ý tưởng thành những dApp có thể sử dụng được và thử nghiệm cách kết hợp AI với blockchain.'],
 [Rocket,'Continuous Evolution','Tiếp tục phát triển','I keep learning from the people I meet and looking for new ways to build useful tools with Web3 communities.','Mình tiếp tục học hỏi từ những người mình gặp và tìm cách cùng cộng đồng Web3 xây dựng những công cụ hữu ích.']
] as const
function Journey({vi}:{vi:boolean}){
 const root=useRef<HTMLElement>(null)
 useEffect(()=>{
  const el=root.current!,list=el.querySelector('ol')!
  let frame=0
  function update(){
   frame=0
   const box=list.getBoundingClientRect()
   list.style.setProperty('--progress',String(Math.min(1,Math.max(0,(innerHeight*.67-box.top)/box.height))))
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update)}
  const observer=new ResizeObserver(schedule)
  observer.observe(el);observer.observe(document.body)
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',schedule)
  update()
  return ()=>{observer.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);cancelAnimationFrame(frame)}
 },[])
 return <section ref={root} id="journey" className="wrap blockSection journey">
 <style>{`
 #journey{display:block}
 #journey>div{margin-bottom:32px}
 #journey>div p{margin-top:12px;max-width:60ch;font-size:17px;line-height:1.75}
 #journey ol{position:relative;isolation:isolate;mask-image:none}
 #journey ol:before,#journey ol:after{content:'';position:absolute;left:26px;top:24px;bottom:-18px;width:2px;background:linear-gradient(#692331,#65202c 88%,transparent);z-index:-1}
 #journey ol:after{background:linear-gradient(#b51d3a,#ff3956 88%,#ff8996 96%,transparent);box-shadow:0 0 12px #ff224744;transform:scaleY(var(--progress,0));transform-origin:top;mask-image:linear-gradient(black 88%,transparent)}
 #journey li{position:relative;padding:0 0 28px 72px}
 #journey li p{line-height:1.65}
 #journey li:last-child{padding-bottom:22px}
 #journey h3{display:inline;font-size:22px;line-height:1.25;margin:0}
 #journey li p{margin-top:7px}
 #journey li>small:first-of-type{display:inline;margin-right:10px;vertical-align:3px}
 #journey small{font:600 12px/1.3 monospace;letter-spacing:.12em;margin-bottom:7px}
 #journey .jIcon{position:absolute;left:0;top:1px;width:54px;height:54px;border-radius:17px;display:grid;place-items:center;background:linear-gradient(145deg,#92223a,#390916 56%,#661428);border:1px solid #ff607977;box-shadow:inset 1px 2px 3px #ffffff40,inset -2px -3px 6px #26000d,0 4px #270b11,0 6px 20px #f6224222;transition:.35s}
 #journey .jIcon svg{color:#ffdce2;filter:drop-shadow(0 2px 3px #ff3258)}
 #journey li:hover .jIcon{transform:perspective(180px) translateY(-4px) rotateY(-14deg);box-shadow:inset 1px 2px 4px #fff5,0 4px #661327,0 0 26px #ff224766}
 #journey .jStatus{display:flex;align-items:center;gap:10px;margin:22px 0 0;font-size:11px}
 #journey .jStatus:before{content:'';width:7px;height:7px;border-radius:50%;background:#ff3854;animation:jBeat 2.6s ease-out infinite}
 @keyframes jBeat{0%,42%,100%{box-shadow:0 0 7px #ff2447}18%,55%{box-shadow:0 0 0 5px #ff244729,0 0 15px #ff2447}}
 @media(min-width:960px){
 #journey{padding-block:50px 52px}
 #journey>div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5%;align-items:center;margin-bottom:38px}
 #journey>div p{margin:0;font-size:16px;line-height:1.65}
 #journey ol{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:5%;grid-template-rows:repeat(3,auto);grid-auto-flow:column}
 #journey ol:before,#journey ol:after{mask-image:linear-gradient(black 79%,transparent);box-shadow:none;overflow:visible}
 #journey ol:before,#journey ol:after{background:linear-gradient(#702034,#702034) left/2px 100% no-repeat,linear-gradient(#702034,#702034) right/2px 100% no-repeat;width:calc(52.5% + 2px)}
 #journey ol:after{background:linear-gradient(#b51d3a,#ff526c) left/2px 100% no-repeat,linear-gradient(#b51d3a,#ff526c) right/2px 100% no-repeat;filter:drop-shadow(0 0 5px #ff224780)}
 #journey li:nth-child(3),#journey li:last-child{padding-bottom:0}
 #journey .jStatus{margin-top:14px}
 }
 @media(max-width:560px){#journey .jIcon{width:42px;height:42px;border-radius:13px}#journey ol:before,#journey ol:after{left:20px}#journey li{padding:0 0 24px 56px}#journey h3{font-size:19px}#journey li>small:first-of-type{vertical-align:2px;margin-right:7px}#journey .jStatus{letter-spacing:.06em}}
 @media(prefers-reduced-motion:reduce){#journey li,#journey .jIcon,#journey>div{opacity:1!important;transform:none!important;transition:none}#journey .jStatus:before{animation:none}#journey ol:after{transform:none}}
 `}</style>
 <div><h2>{vi?'Hành trình Web3 của mình':'My Web3 Journey'}<span>.</span></h2>
 <p>{vi?'Từ tò mò đến đóng góp. Mình học hỏi, xây dựng và chia sẻ những điều hữu ích cùng cộng đồng Web3.':'From curiosity to contribution. A continuous journey of learning, building, and creating value in Web3.'}</p></div>
 <ol>{stages.map(([Icon,en,vn,body,translation],i)=>
 <motion.li key={en} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.48,ease:'easeOut'}}>
 <span className="jIcon" aria-hidden="true"><Icon size={23} strokeWidth={1.7}/></span>
 <small>0{i+1}</small><h3>{vi?vn:en}</h3><p>{vi?translation:body}</p>
 {i===5&&<small className="jStatus">{vi?'HÀNH TRÌNH VẪN TIẾP DIỄN':'JOURNEY IN PROGRESS'}</small>}
 </motion.li>)}</ol></section>
}
const showFeaturedWriting = false
function Highlights({vi}:{vi:boolean}){
 const idx=vi?1:0
 return <>
 {showFeaturedWriting && <section id="writing" className="wrap blockSection">
 <div className="sectionTitle"><h2>{vi?'Bài viết nổi bật':'Featured writing'}<span>.</span></h2><a href={xProfile} target="_blank" rel="noopener noreferrer">{vi?'Xem trên X':'More on X'}<ArrowUpRight size={16}/></a></div>
 <div className="storyGrid">{writing.map((p,i)=><a className="story" key={p.url} href={p.url} target="_blank" rel="noopener noreferrer">
 <svg aria-hidden="true" viewBox="0 0 360 140" width="100%" fill="none">
 {Array.from({length:29},(_,j)=>i===0?
 <rect key={j} x={75+j*3.4} y={-43+j*3} width="115" height="100" rx="12" transform="rotate(-25 180 70)" stroke={j%5?'#ff456899':'#ffc8ba'}/>:
 i===1?<path key={j} d={'M-5 '+(130-j*3)+' C100 '+(135-j*8)+' 199 '+(j*10)+' 370 '+(100-j*4)} stroke={j%7?'#ff687966':'#ffe2c6'}/>:
 <circle key={j} cx={60+8.7*j} cy={70+Math.sin(j*.25)*25} r={11+j*.97} stroke={j%5?'#ff4b69aa':'#ffd0bb'}/>)}
 </svg>
 <div><small>{p.topic} · {p.date}</small><h3>{p.title[idx]}</h3><p>{p.body[idx]}</p></div><ArrowUpRight className="storyArrow" size={17}/></a>)}</div></section>}
 <Journey vi={vi}/>
 </>
}
const projectHandles:Record<string,string|undefined>={
 "ARK": "arkadianworld",
 "ARC": "arc",
 "Dlicom": "DlicomApp",
 "Alphio": "AlphioAI",
 "AllScale": "allscaleio",
 "QMS": "QMSnetwork",
 "Berachain": "berachain",
 "Deca": "deca_labs",
 "Monad": "monad",
 "DogeOS": "DogeOS",
 "Elyon Chain": "elyon_chain",
 "Optimum": "get_optimum",
 "Concrete": "ConcreteXYZ",
 "Rayls": "RaylsLabs",
 "OptimAi Network": "OptimaiNetwork",
 "IOPn Network": "iopn_io",
 "Base": "base",
 "De1": "De1_ai",
 "RocX": "RocX_official",
 "Bullgem": "Bullshot911",
 "Actum": "Actum_AI"
}
const arkBadges=[
 ["I'm Onboard","#ffc600"],["antisloppers","#ff1616"],["W","#c8ed4d"],["Lumens","#159aff"],
 ["Architects","#00bfa6"],["Lumi","#ff79e7"],["Game master","#ad5069"],["good game, good game","#ff00dc"],
 ["arkadian","#cacbd0"],["Arkian","#393732"],["Server Booster","#cacbd0"],["Embarked","#cacbd0"]
]
const discordRoles:Record<string,{badges:string[][]}>={
 "Base": {badges:[
  ["Based Advocate Recruit","rgb(196, 201, 206)"],
  ["Based and Onchain","rgb(59, 145, 229)"],
  ["Based Influencer","rgb(42, 158, 245)"],
  ["Based","rgb(84, 179, 240)"],
  ["Onchain","rgb(129, 212, 250)"],
  ["Coinbase Onchain Verified","rgb(154, 203, 242)"],
  ["Connected","rgb(168, 223, 247)"],
  ["cbBTC Maxi","rgb(247, 147, 26)"],
  ["Based: 10 transactions","rgb(118, 197, 161)"],
  ["Based: 50 transactions","rgb(76, 175, 80)"],
  ["Based: 100 transactions","rgb(56, 142, 60)"],
  ["Based: 1,000 transactions","rgb(27, 94, 32)"],
  ["Transaction in last 1d (DAU)","rgb(168, 230, 161)"],
  ["Transaction in last 7d (WAU)","rgb(118, 197, 161)"],
  ["Based Caster","rgb(70, 42, 145)"],
  ["Based Tweeter","rgb(29, 155, 240)"],
  ["Based Initiate","rgb(216, 180, 155)"],
  ["Based Builder","rgb(166, 120, 83)"],
  ["Base Learn Newcomer","rgb(244, 225, 193)"],
  ["Base Learn Acolyte","rgb(209, 197, 161)"],
  ["Base Learn Consul","rgb(168, 159, 145)"],
  ["Base Learn Prefect","rgb(179, 141, 109)"],
  ["Base Learn Supreme","rgb(140, 106, 75)"],
  ["OᑎᑕᕼᗩIᑎ ᔑᑌᗰᗰEᖇ","rgb(243, 176, 78)"],
  ["Creator","rgb(169, 169, 169)"],
  ["Announcements","rgb(169, 169, 169)"],
  ["Instagram Updates","rgb(169, 169, 169)"],
  ["YouTube Updates","rgb(169, 169, 169)"],
  ["GitHub","rgb(36, 41, 46)"],
  ["Captcha Verified","rgb(46, 204, 113)"],
  ["Based in Brasil","rgb(196, 201, 206)"],
  ["Based in East Africa","rgb(196, 201, 206)"],
  ["Based in France","rgb(196, 201, 206)"],
  ["Based in Germany","rgb(196, 201, 206)"],
  ["Based in Hungary","rgb(196, 201, 206)"],
  ["Based in India","rgb(196, 201, 206)"],
  ["Based in Indonesia","rgb(196, 201, 206)"],
  ["Based in Ireland","rgb(196, 201, 206)"],
  ["Based in Italy","rgb(196, 201, 206)"],
  ["Based in Japan","rgb(196, 201, 206)"],
  ["Based in Korea","rgb(196, 201, 206)"],
  ["Based in Latin America","rgb(196, 201, 206)"],
  ["Based in Netherlands","rgb(196, 201, 206)"],
  ["Based in Poland","rgb(196, 201, 206)"],
  ["Based in Singapore","rgb(196, 201, 206)"],
  ["Based in South Africa","rgb(196, 201, 206)"],
  ["Based in Turkiye","rgb(196, 201, 206)"],
  ["Based in United Arab Emirates","rgb(196, 201, 206)"],
  ["Based in United Kingdom","rgb(196, 201, 206)"],
  ["Based in Vietnam","rgb(196, 201, 206)"],
  ["Based in West Africa","rgb(196, 201, 206)"],
  ["Based in Malaysia","rgb(196, 201, 206)"],
  ["Based in Phillipines","rgb(196, 201, 206)"],
  ["Based Redditor","rgb(196, 201, 206)"],
  ["Based Developer","rgb(196, 201, 206)"]
 ]},
 "De1": {badges:[
  ["Voyager","rgb(230, 126, 34)"],
  ["Cadet","rgb(241, 196, 15)"],
  ["Verified","rgb(46, 204, 113)"]
 ]},
 "ARC": {
  "badges": [
   [
    "Arc House Resident",
    "rgb(196, 201, 206)"
   ],
   [
    "Verified",
    "#a3e5bd"
   ],
   [
    "News Alert",
    "rgb(196, 201, 206)"
   ],
   [
    "Dev Updates",
    "rgb(196, 201, 206)"
   ],
   [
    "Event Alerts",
    "rgb(196, 201, 206)"
   ]
  ]
 },
 "Dlicom": {
  "badges": [
   [
    "DCO",
    "#626aff"
   ],
   [
    "Dlicom App User",
    "#09d4db"
   ],
   [
    "Vietnamese",
    "rgb(196, 201, 206)"
   ],
   [
    "Bangladesh",
    "rgb(196, 201, 206)"
   ],
   [
    "Server Booster",
    "#d1c9ff"
   ],
   [
    "Events",
    "rgb(196, 201, 206)"
   ],
   [
    "Raids",
    "rgb(196, 201, 206)"
   ],
   [
    "Verified",
    "rgb(63, 233, 134)"
   ]
  ]
 },
 "Deca": {
  "badges": [
   [
    "Field Agent",
    "rgb(145, 142, 244)"
   ],
   [
    "Member",
    "rgb(152, 185, 242)"
   ],
   [
    "Vietnamese",
    "rgb(196, 201, 206)"
   ]
  ]
 },
 "Alphio": {
  "badges": [
   [
    "Alphio OG",
    "rgb(158, 107, 255)"
   ],
   [
    "Alphio Warrior",
    "rgb(255, 107, 157)"
   ],
   [
    "Diamond",
    "rgb(128, 222, 234)"
   ],
   [
    "Early Access",
    "rgb(173, 20, 87)"
   ],
   [
    "Content Creator",
    "rgb(46, 204, 113)"
   ],
   [
    "verified",
    "rgb(96, 125, 139)"
   ],
   [
    "Vietnamese",
    "rgb(96, 125, 139)"
   ]
  ]
 },
 "RocX": {
  "badges": [
   [
    "Hatchling",
    "rgb(31, 139, 76)"
   ],
   [
    "Pioneer",
    "rgb(155, 89, 182)"
   ],
   [
    "X Verified",
    "rgb(52, 152, 219)"
   ],
   [
    "Verified",
    "rgb(196, 201, 206)"
   ]
  ]
 },
 "AllScale": {
  "badges": [
   [
    "Verified",
    "rgb(31, 139, 76)"
   ],
   [
    "🇻🇳-vietnam",
    "rgb(196, 201, 206)"
   ]
  ]
 },
 "QMS": {
  "badges": [
   [
    "Quantum Pioneer",
    "rgb(155, 89, 182)"
   ],
   [
    "Qubits",
    "rgb(46, 204, 113)"
   ],
   [
    "Waiting Room",
    "rgb(241, 196, 15)"
   ]
  ]
 },
 "DogeOS": {
  "badges": [
   [
    "Pack",
    "rgb(241, 196, 15)"
   ],
   [
    "Wooflist",
    "rgb(46, 204, 113)"
   ]
  ]
 },
 "Elyon Chain": {
  "badges": [
   [
    "Verified",
    "rgb(46, 204, 113)"
   ]
  ]
 },
 "Actum": {
  "badges": [
   [
    "🥉 Bronze Operator",
    "rgb(255, 119, 0)"
   ],
   [
    "Beacon",
    "rgb(52, 152, 219)"
   ],
   [
    "Signal",
    "rgb(46, 204, 113)"
   ],
   [
    "Early Bird",
    "#c4c9ce"
   ],
   [
    "Member Verified",
    "rgb(84, 110, 122)"
   ],
   [
    "Vietnamese",
    "rgb(96, 125, 138)"
   ]
  ]
 },
 "IOPn Network": {
  "badges": [
   [
    "Sovereign",
    "rgb(52, 152, 219)"
   ],
   [
    "Builder",
    "rgb(255, 0, 0)"
   ],
   [
    "Vietnamese",
    "rgb(196, 201, 206)"
   ],
   [
    "IOPn",
    "rgb(196, 201, 206)"
   ],
   [
    "X posts",
    "rgb(196, 201, 206)"
   ],
   [
    "Swap Challenge 1",
    "rgb(196, 201, 206)"
   ],
   [
    "Swap Challenge 2",
    "rgb(196, 201, 206)"
   ],
   [
    "Swap Challenge 3",
    "rgb(196, 201, 206)"
   ],
   [
    "Decode IOPn 1",
    "rgb(196, 201, 206)"
   ],
   [
    "Decode IOPn 2",
    "rgb(196, 201, 206)"
   ],
   [
    "Decode IOPn 3",
    "rgb(196, 201, 206)"
   ],
   [
    "IOPn Newsroom",
    "rgb(196, 201, 206)"
   ],
   [
    "Nexus Clipping",
    "rgb(196, 201, 206)"
   ],
   [
    "March 12th Broadcast",
    "rgb(196, 201, 206)"
   ],
   [
    "Sovereign Staking",
    "rgb(196, 201, 206)"
   ],
   [
    "IOPn Knowledge Quiz",
    "rgb(196, 201, 206)"
   ],
   [
    "IOPn Froggy Quiz",
    "rgb(196, 201, 206)"
   ],
   [
    "IOPn x Siada",
    "rgb(196, 201, 206)"
   ],
   [
    "The Merge",
    "rgb(196, 201, 206)"
   ]
  ]
 },
 "Optimum": {
  "badges": [
   [
    "Observer",
    "#aa91da"
   ],
   [
    "verified",
    "rgb(109, 225, 148)"
   ],
   [
    "Tech Head",
    "rgb(241, 196, 15)"
   ],
   [
    "Optimum Newbie",
    "rgb(26, 188, 156)"
   ],
   [
    "Vietnam",
    "rgb(196, 201, 206)"
   ]
  ]
 },
 "Concrete": {
  "badges": [
   [
    "Access",
    "rgb(198, 199, 197)"
   ],
   [
    "Grindooor",
    "rgb(198, 199, 197)"
   ],
   [
    "Lucky 17",
    "rgb(198, 199, 197)"
   ],
   [
    "Vault Navigator",
    "rgb(198, 199, 197)"
   ],
   [
    "Newbie",
    "rgb(198, 199, 197)"
   ],
   [
    "gmcrete",
    "rgb(198, 199, 197)"
   ]
  ]
 },
 "Rayls": {
  "badges": [
   [
    "Conductor",
    "rgb(52, 152, 219)"
   ],
   [
    "Rayls Contributor",
    "rgb(201, 162, 77)"
   ],
   [
    "Thread Conductor",
    "rgb(52, 152, 219)"
   ],
   [
    "Rayls Core",
    "rgb(155, 89, 182)"
   ],
   [
    "Rayls OG",
    "rgb(231, 76, 60)"
   ],
   [
    "Verified",
    "rgb(46, 204, 113)"
   ],
   [
    "Rayls Ticket Holder",
    "rgb(155, 89, 182)"
   ],
   [
    "Rayls Visitor",
    "rgb(46, 204, 113)"
   ],
   [
    "Early",
    "rgb(233, 30, 99)"
   ],
   [
    "Raylser",
    "rgb(181, 255, 104)"
   ],
   [
    "Dev",
    "rgb(196, 201, 206)"
   ],
   [
    "Builder",
    "rgb(196, 201, 206)"
   ],
   [
    "Player",
    "rgb(196, 201, 206)"
   ],
   [
    "Events",
    "rgb(196, 201, 206)"
   ],
   [
    "💬VN",
    "rgb(46, 204, 113)"
   ],
   [
    "Spain",
    "rgb(196, 201, 206)"
   ],
   [
    "Vietnam",
    "rgb(196, 201, 206)"
   ],
   [
    "Brazil onchain",
    "rgb(31, 139, 76)"
   ],
   [
    "Engineer",
    "rgb(233, 30, 99)"
   ],
   [
    "Commuter",
    "rgb(230, 126, 34)"
   ],
   [
    "Choo Choo",
    "rgb(52, 152, 219)"
   ],
   [
    "Chugga Chugga",
    "rgb(241, 196, 15)"
   ],
   [
    "TG Raffler",
    "rgb(233, 30, 99)"
   ],
   [
    "RP W1",
    "rgb(52, 152, 219)"
   ],
   [
    "RP W2",
    "rgb(52, 152, 219)"
   ],
   [
    "RAYLS ECS",
    "rgb(52, 152, 219)"
   ],
   [
    "RP W3",
    "rgb(52, 152, 219)"
   ],
   [
    "RP W4",
    "rgb(52, 152, 219)"
   ],
   [
    "Rayls Apprentice",
    "rgb(1, 151, 134)"
   ],
   [
    "RP W5",
    "rgb(52, 152, 219)"
   ],
   [
    "AE",
    "rgb(196, 201, 206)"
   ],
   [
    "Cohort 6",
    "rgb(196, 201, 206)"
   ],
   [
    "Rayls Passport",
    "rgb(194, 124, 14)"
   ]
  ]
 },
 "OptimAi Network": {
  "badges": [
   [
    "Basic Verified",
    "rgb(84, 110, 122)"
   ]
  ]
 },
 "Berachain": {
  "badges": [
   [
    "Beratarded",
    "#bd8831"
   ],
   [
    "BeraToner HOLDER",
    "#f1b674"
   ],
   [
    "GIGA-BASED",
    "#ff5959"
   ],
   [
    "I Will DIE For Berachain",
    "#ffc130"
   ],
   [
    "SUPER Cub",
    "rgb(219, 177, 114)"
   ],
   [
    "Bera Cub",
    "rgb(190, 159, 133)"
   ],
   [
    "100% REAL USER",
    "rgb(129, 106, 78)"
   ],
   [
    "Event Pings",
    "rgb(255, 158, 85)"
   ],
   [
    "Update Pings",
    "rgb(128, 255, 183)"
   ],
   [
    "Dev Update Pings",
    "rgb(26, 188, 156)"
   ]
  ]
 },
 "Monad": {
  "badges": [
   [
    "vietnads-🇻🇳",
    "rgb(196, 201, 206)"
   ],
   [
    "full access",
    "rgb(221, 215, 254)"
   ]
  ]
 }
}
function ProjectRoles({vi,name}:{vi:boolean,name:string}){
 const info=discordRoles[name]
 if(!info&&name!=="ARK")return null
 return <details className="arkRoles" open>
 <style>{`
 .arkRoles{margin-top:22px;border-top:1px solid #ffffff1c;padding-top:14px}
 .arkRoles summary{cursor:pointer;display:flex;align-items:center;justify-content:space-between;font-size:15px;font-weight:700;min-height:40px}
 .arkRoles summary:after{content:'+';color:var(--red);font-size:22px}
 .arkRoles[open] summary:after{content:'−'}
 .arkRoles ul{display:flex;flex-wrap:wrap;gap:9px 6px;padding:12px 0 20px}
 .arkRoles li{display:flex;align-items:center;gap:7px;padding:6px 10px;border:1px solid #ffffff25;border-radius:22px;font-size:13px;font-weight:600;background:linear-gradient(#ffffff16,transparent),#1b1b20;box-shadow:inset 0 1px 1px #ffffff25,0 3px 0 #09090b}
 .arkRoles i{width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 32% 24%,white,transparent 35%),currentColor;box-shadow:inset 0 -2px 2px #0005,0 0 9px currentColor;outline:1px solid #ffffff40}
 `}</style>
 <summary>{vi?'Vai trò':'Roles'}</summary>
 <ul>{(info?.badges||arkBadges).map(([name,color])=><li key={name}><i style={{color}}/>{name}</li>)}</ul>

 </details>
}
const joinLinks:Record<string,string|undefined>={
  "AllScale": "https://app.allscale.io/s/fWWupo8",
  "ARK": "https://arkadian.world/?ref=vuvantuan1306-774",
  "RocX": "https://rocx-testnet.com/app/my-page/referral?ref=3877C6J4",
  "Deca": "https://app.decalabs.ai/join?next=/rewards&ref=rwxVzZF2gWcAFncR4_9izOJA",
  "Elyon Chain": "https://airdrop.elyon.network/r/AWNYJ7U",
  "Bullgem": "https://gem.bullshot.io/r/0x81a1918d",
  "Alphio": "https://alphio.ai/?ref=L8ZHERMW&channelId=42"
}
function ProjectDetails({item,vi,onDismiss}:{item:typeof projects[number],vi:boolean,onDismiss:()=>void}){
 const referral=joinLinks[item.name]
 const join=referral ?? item.url
 const handle=projectHandles[item.name]
 const mentionFirst=item.name==='Berachain'||item.name==='Alphio'
 const searchTerms=mentionFirst?'@'+handle+' from:vuvantuan1306':'from:vuvantuan1306 @'+handle
 const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{
  const d=ref.current!,old=document.body.style.overflow
  d.showModal();document.body.style.overflow='hidden'
  return ()=>{document.body.style.overflow=old;d.close()}
 },[])
 return <dialog className="detail" ref={ref} aria-labelledby="projectTitle" onCancel={e=>{if(e.target===e.currentTarget)onDismiss()}} onClick={e=>{if(e.target===e.currentTarget)onDismiss()}}>
 <div><button className="closeDetail" aria-label={vi?'Đóng':'Close'} onClick={onDismiss}><X size={20}/></button>
 <img alt="" width="72" height="72" src={logos[item.name]}/>
 <h3 id="projectTitle">{item.name}</h3><small>{vi?groups[item.group]:item.group}{item.role?' · '+item.role:''}</small>
 {item.note&&<p>{item.note[vi?1:0]}</p>}
 <div className={join?'detailLinks withJoin':'detailLinks'}>
 {handle&&<a title={'@'+handle} href={'https://x.com/search?q='+encodeURIComponent(searchTerms+' -filter:replies -filter:retweets')+'&src=typed_query&f=live'} target="_blank" rel="noopener noreferrer">{vi?'Tìm bài trên X':'Search my X posts'}<ArrowUpRight size={16}/></a>}
 {join&&<>
 <a className="joinProject" href={join} target="_blank" rel={referral?"noopener noreferrer sponsored":"noopener noreferrer"}>{vi?'Tham gia':'Join'}<ArrowUpRight size={16}/></a>
 <style>{`
 .detailLinks.withJoin{gap:10px 14px}
 .detailLinks.withJoin a{gap:5px;white-space:nowrap}
 .detailLinks a.joinProject{background:#d91937;color:white;padding:10px 15px;border-radius:10px;transition:box-shadow .2s,background .2s}
 .detailLinks .joinProject svg{color:inherit}
 .detailLinks .joinProject:is(:hover,:focus-visible){background:#ed2341;box-shadow:0 0 18px #ff304d60}
 @media(max-width:500px){.detailLinks.withJoin{gap:10px 12px}.detailLinks.withJoin a{font-size:13px}.detailLinks a.joinProject{padding:10px 13px}}
 `}</style></>}
 </div><ProjectRoles vi={vi} name={item.name}/></div></dialog>
}

const logos:Record<string,string>={
 "Base":"data:image/webp;base64,UklGRloFAABXRUJQVlA4WAoAAAAgAAAAjwEAjwEASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggbAMAAHA1AJ0BKpABkAE+bTaXSSQjIiEjERgwgA2JZ27hdgEQncne3aujcB7v0ysNY+mqXVT4oWbDtNUuqnxQs2HaapdVPihZsO01S6qfFCzYdpql1U+KFmw7TVLqp8Tfz7hDpxCuz3zDp2tOIV2e+YdO1pxCpyA2HaUvAedX9oA8bx4vHrC4rC6v4LC6v4LC6Ys2H8XD8K0ulQNh/Sgwsc0xIobwXEf14nBCzYd1LtNA2HaaphYcELNh3Uu00DYdpqmFhwQs2HdS7TQNh2mqYWHBCzYd1LtNA2HaaphYcELNh3Uu00DYdpqmFhwQs2HdS7TQNh2mqYWHBCzYd1LtNA2HaaphYcELNh3Uu00DYdpqmFhwQs2HdS7TQNh2mqYWHBCzYd1LtNA2HaaphYcELNh3Uu00DYdpqmFhwQs2HdS7TQNh2mqYWHBCzYcnjwI1kkV7nJLqfsTifYnE+xOJ9icT7E4n2Jv6KI4rlUCN1az+xAbDjbuBZxZhc9DvqoYXV8esKV2rL6j2mqXVT4oWbDtNUuqnxQs2HaapdVPihZsO01S6qfFCzYdpql1U+KFmw7TVLqp8TMAA/v/LEAAAAAASVgSQiEkb1QAqgBVACqAFUAA7+yINn2YToz/0Ic24wm2OMRGCxnHf/CvFw8lwqot9KDqFEBi9jctb7QD0a0m3//zRf/LnsHey//jK7T/7+M2ts3/3bWkN8f+JC/ymUrIk/P/itZYAP0hBf9Vk61ZOtWTr6mSSzxBbkS23kY2T+EIZUeYqnyInYfLpGks90y2Ik393n/pCdnxPMGr9/47/xb8uY//poggJOEAG4GaM2NT9vkokcnV3ZjKTe9bAPUMRApXgpzv+p5+m/moMp6lAbDi+UlJU4kYJm9Ah2VqoEeZwV440GBKtkmgv/bVQFWBYjjyEfCLv6uEPdJF4TMQfIz+lHd8Ngg2a/cWv/vmfQyT4eipe/fJWDbkQNledJ6F14VA/++y7Cf1B+Q4S5ife8+A42iAZeesMSBeRRIwOwsqozd1X7853U5zupzndTnO6nOd1cAnCMyF8iSJ20VLf3prtEeAAg9LB2J8UAqOMGF4jvxREe4lwH6opcTxzo7uAETq2A4nxPZPcQ+/1z1/gsInZoQy0GheqnvXqdtPevU7abf/Wx0AAAAAAAAAAAA==",
 "De1":"data:image/webp;base64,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",
 "RocX":"data:image/webp;base64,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",
"IOPn Network": "data:image/webp;base64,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",
"Monad": "data:image/webp;base64,UklGRl4NAABXRUJQVlA4WAoAAAAgAAAAjwEAjwEASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggcAsAAPBUAJ0BKpABkAE+nU6jTKWkoyIk2YgYsBOJZW78fJkXwiM2ojL8v7N+Yf816XfePxJ/OcrG8G/SPzn1FfMA/Sf9Z+tJ5gPPE9FP+v9GTqYOfn9nT93Mo09S/6juQ8jdaiWg7Bdq/+2b0UTNkofk7BYeU7xP7tvkhKGXw5DTAWAsBYCwFgLAWAsBYCwFgLAWAsBYCwFgLAWAsBYCwFgLAWAsBYCwFgLAWAsBYB5Cdp5vQzITmDQcaYCwFgLAWAq7NEyqVEJ3ZksNpfqms8XeZPMfIKnNrXDSu0WLDtcY0CZFPY2WzkDnDSXFzPCL5BUkd8xr+tjzM2XGNIliCM4x8gqc2tVK7c9hJxMeZc/65NOyMV/NHOtNl9lyxpEvGLnYPkFTm1f6vvvVbNmI9Q8TojzMSO2CDXwaYGP13Icq+AC4aMnvLi05Ci+AG2XX6O4ofe4yo5kg2WvdbxmEA3S3eYqlIQw+QVOEM1tdXtNMB0VnIBcKvMAHgqahbMpf8evJta3V3JNHHTHqhagQVKSYLHzTqnqIF3o4gqSlBdI+CWb1I5x22yNL8AWHte967XYCnJ2GJlxaU3FZDQma6/LGTZMyhAWL4rAG6NG6ArbUQ5hAGk+RSObhF9nLc+1/EeugAwhHbV5kB8KvWybLq/atxaQA8wsRaoKnNpsAfya32FvJCWlGU7Y/YU8TYX3/ng77+r0bosX/FhuReX2SoKnNpdsXh2M9siosvKnUCevSCiO6/SJSxMS+QVObOlKZw+oS0sG2YOhvGBv2z2G8IvkFTm1iiW96UzR+LSFBWAFvw4S3y0FxiP4tOQ0wFgK/RuiOg/12UTq0vTKywdYTjyZuEXyCpza1xrXg82XymAsBYCwFgLAWAsBYCwFgLAWAsBYCwFgLAWAsBYCwFgLAWAsBX2AA/sEl//0FX4FX4FURTSfArOSooDw8NAD33TANrz2gFSLQJkBNcQ7LS51rrmjAL56AjkSWU3+y8/8Q7S6F8fplv/k+mw1Fw5BRyJKQJalHGerx2f+ebxwl1MKNDuBiW5v2lxM/PxDhSzwv6mS4rf3tNbHfA6hDYrafW28XN6SWzXKTwPBgOdZSJlCuw4da0sXUhQ4Mlh5ELO0GszSA39NGMlOtjG6ip6REePyvAIxnuDborXobEKzft/OSODgOzjNkeB08t9er+PR0/O0oDsmCy5X9xMboBbcEwWl72QIpAGTsge5AAL6qG3IyELvFuBLn3ETD5R6knfCFIEMAve6hvP3VLQWtK0m2j/XS/YpsWe3jiOtZdhOinaDHMRUqM804l4ouFU12glUprQeDXK29U2jGp1cvoebDM1NzgA7/O3eUgkO3xQ27bQjl++du1IwNZaBC9OMtbk9kCliWR4nAX3O1BuEBwNSxFFBcFAAEXdxxNJLJ1QbCzvhd4bi+RkJJXwKTsYImDiAtInXnEuy3CNd5GWI9zDh4gbeQtyh0kG0198Zii4iYfefW0a6Z/ICLssQhuzRHSFJDEBpuCox5NT7maB4wIcsP+PGPSQUxPAfpnhD8kDt9wbngH1fWYlsgm3h1ScHMTO59+l+tpqvprH3r3+v8+CPlUMTfzF8CPo43nxuqQo+PVWkK2C54haq+z1GXlseUSzub3kfcVgF7/NAzDUnyY2WlA2GQZAoXWSJQx8iSMvCbjkeuSle1GqboXGQ+wXQ1XCAk97e5CghKV8sEbhYUjK+yFlVTg7Q0pIX7Vi0ln0w+qNdBxmRcGuCezG+xA/qIT6R0SnJ2BxfMVJfQ0fty/ebEkpPiQWtoXoJnyaYhEhER17OEtDIMiWSEBPu8IeT+oQAHnuK0ZRqb0rmlnXOfEWtxK+pL7iLlZ/ml03q7+XCpt8k7RGzsiHsOOadB5/iGXEoSPrYwfWBIUhX26auM6l86DYvxtb/nJMkbdciBwYb8Tcgdgz3OC3dYbbQqD5wYQI9EogOJL4eMvosHr61x99e8HdE5hxI294Dc+vCthwHY3BA/VSebEcC1a+VQrO/mUhAQKltKfb1svGQjobmXYvqL+JmPeD5vnBhCoAwlW0nyE+9i98LZLmv0/nVIBC7JZx75HWp98hwH3CTwdJC/anMnjyYfpzDDwOHV2+J3BAZ0idPzQP58YeGcu4jrjzRQ2dhEG8RwDvgjZ7HjElgaEHf4yUpzsGJOC6ld/X95s2aAQD7M6VfFXRCFoY9Zff0TSe1Mrttl98gNWpV6H6a6p/0tiiBbmneitEphpJkianAH9gRBpBbQZPWJvng4iqswobaw8W+Zgxl11bugD9VrDoKmtpW6PIKH7jXm/OJRV9m4v0CkbJPBR0ZKI3g1pNk2fGIoxUaOJwNba9WqRF8ymxSpWB75XhitxesY0f46tUNjshFenEDCUjfB3fULL2ePpz2UcImeXCig8Rbt6CePSEOidyGda0uoCWTyjimh/TjGmASysrBucalGL8M3UxRdyY/m+XnFey7x63zz2vNnabTjjNBzdOseMTJcVAfIbygh5AJBZm4R7Boe2bX6VFqUZOFgjMFqpyCW88fQ8Mt8chDlMXDhRIk5bhoH405YgmVIDBdPyDbWMvB5cinjbmaDpiP4uMJsu0kF6bYYnxlH5rdDe7Q8fLGqwwURMrejc9B2/sqi5Y1kmMqBpYyBqiB7ijAqBb7Vc2hRP9SjQ6jLnOmss2vKSDK9nzKUprWcEFYbOmCG/5zsR4jzCLNUyFFXr4zVARwah2it/RAggsKoZ+Hnl5Nax9ax/1xq6HTej+6ZMofAgvOGxzBNZLrr/tchLDTewH8wEJLfiNzyry24Q9qTEJeN9Gi1K7JyukFC0oX26kK3yCh0qM/HkUo9GqCoP4qpZdYj25xDEIokVAhrjJxuV+dR9IczNYiQM0TVIDSp4M+1AL4jCgDz+XquSHrYF9zX1ywjPOfOa6zyN6AmDBxIXmCT2JHTBif+Novj30QIxmoGKuuiqpgNgf85LmoeBL/Lhlzr4TAJCO1NCa+C5qM7j/6y/N31BSoR9pgQSj1+MRp1K0x58hpi1zAKxsDD/+R0kcSNUW0O0mljnjg5hzs+keohhWIdeRWPO0EmkQBgf3igGlv2l/HVyXc5dToD3JMX/x5JJuQShBMk6auRUE6HjUGYVyxBFSK9haioWQWpWjpBT6fOC6ld6PH/xufi/5vwrStsTGFrwffminNEW9vPJWdMZ0NJs5SZeXc91LdqyaWPBP/svU/6jugVDYNSj91uWaocI1+eVowx+FTcCezXy81Xz3gyprdBSda2zUCDyvbk+4fB7fXldLNZOxXvOwn8W+Z5nJz336Qs1tYPmP8KqcIQ6N/pPWAddBtcqdcgAK4RgLFZhSAiGt2jo2xo/176QCOnNkOBJku3ropTSxin+bLVztv05N9nSVkctOk39sHpd8DLa9ugmBAwZBOwWO3UzKkcLOPoyZJf+HidGDAJS6JEQw/7RijcWgBH43T9c92FE6OWEKJWyUgqeFevHC5xYxg4n4tLrdySty0KeKdQHM68ELTEJrN+45ByFIR1nUMgr0krmfx6CgZTspcZ7sPAcrsB+u1emU6d4ZRivFZUb9CaRK3jpkWC34K6B7NvACnv25XfeW1Ov3ZMGv5y4XZhoyopykSi0FKjbM6qTSyMToig+zbuZ8FHZIAxFBEgCHwjl6BoKGT0ytZXDPQNn7u94s8alRhfnyM9yEKluHI3JsEu5Iss+K1E6esAfT3VTKTZaffxtJKofKrVJsr5C53FdlFuTqF5+Gspa79RAAuAQLMMUvHKnD2eIRCxpHOsqv5e/+P25dQ7SwBYhKomAqq7jrmBmLk2d/D1u38X46jDK5XtyQIBqZYrH5NU9YcuwdUQ38d9DeryoQ0Uv/S8p3cngUHWgATcdUqDNL3zDwAAAAAAAAAAAA==",
"DogeOS": "data:image/webp;base64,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",
"Optimum": "data:image/webp;base64,UklGRiwLAABXRUJQVlA4WAoAAAAgAAAAjwEAjwEASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggPgkAAFBbAJ0BKpABkAE+nU6gTKWkoyIllsggsBOJaW78fJmO5+/rTzpqfbj9Ltfm+BPeLHR8sznhfL0jktctLRbe+5aWi299y0tFt77lpaLb33LS0W3vuWlotvfctLRbe+5aWi299y0tFt77lpaLb33LS0W3vuWlotvfctLRbe+5aWi299y0tFt77lpaLb32MveXM7B29Sg+43Z/3D5ty0rDNIZf1qfjpiP/u9WHOb4LZ4pBgY7LjSFncN5vRMv/dJhSn7ze8kUKh+Do1R0j+PMz4RXyif5JtS65T50q6ZCHJwK4hqWmcL2tEyHUL3yPlSBkLp2OgXqpH///4IhV2QZ3NnkLGJ3YrWYDrVmtAmQ9dgjj6CB0XGWCZcfo1v9w+PZE0hnKWrd7uaiOhjRpfoH1kiIWVNV8yOj9G471Slzd2rFUpDbbhZ2GuFkbs7K9nDNfxb8qSzpsRXIajctl50ssRCCD136fyRcqGEzfKrThlSHlmb2NE1jXVJWuV1LORHkfQYVOYge5aWi0zNnTssM2kj1G4gISvlEwYAiXcx6BLwtCqckiFulpaLb0cYSVIPGJmDu3YZakNXvxjhDvsKrRsc4tpH8KnptsK+Jt5rakwMNCf5E+DwVmyOsVN1uUF1VRwJZuEIKCrINmrxlcIU+omr9wrS0Wo+OHJNuoPNF0EIgKmZ9BLx2F+2EbUrlhS5BuP/vvziMNb/JZkdnqNVOV+hmcyuF9vLsIBP7UPj2/T/cWzuVDynZ/MeFaY2zn+XHfRn6C0tF9W3SAurXDOBw8wX69usDLG23HVzQ31j7jJFG1pavjrxOmXFcMd7XjWod7dotAch/5qEM7e+5aWpr7bWUpMqfS0UK8BQxFX6cmB4T/cPm3LS0W3vuWlotvfctLRbe+5aWi299y0tFt77lpaLb33LS0W3vuWlotvfctLRbe+5aWi299y0tFt77lpaLb33LS0W3vuWlotvfctLRbe+5aWcAA/v7tYT7aXI2fOe7BN2X3+IMDJquFsQZiZOUDSBWIPHwwCj0EAAACl2luX7xfWw+YWAN7aq8mPAAVfLuNPAJJfuBl4ZxlI7OZ/hxDLrCJPh/nWXXSfiJ4VkQgsbz2gV7xAP0uF9X5+0mO9DoCp4x9WqaM+MdF0lOfonzoOgDBARaD+zQ8T95BcU7XJdE0LwhZaGYiFjyGoYDCJzTrEya4MF5ZZIdEFe4kw8FdSSJ6U++cqgNPIQBW1c7yT9WIQPYB5oz0KY1NIqfk7qqw5BrJr8xMWSX3awLsFLB+M2zpf+adq2uZtpb5fCbONPV9PNnGtzlvJpjw+gRBNu31x4HIovaSFAst6IwCDar4ho2Rh1iuIhs+ostKmmtjB4GtEuOVHuR5nUQYlkwCpoo9s5tjThkZX2/rQfgOyNAyHYuxGwewzGP+J8GppT9j598GH5LwMnC9STOvjLuoEmF+sHZIbtOu0vWhrLCbBoGdq3hvw4kU7INCG5kMdrVr7UB8Fano9QBRS10BKCfMyrTgdp7ahxiMyOOWqXs98ryD8kC2i6zt782LqwQIm0ANu88IR57enbXq1zrg/M7TW+qIFOlkeePnOUt9H7UlKi7cWXOFkkm/dY0DZKJletIyM2uW4EWYjX0BvIEtSedA7W14Y2yTp49tDZk5HqVYUn1ei1TMEpiwGojCd16tBqMfVhOzHWwaRTCKEXE6A/4qGY1iIZ1kD/kPE/3ynNf1ZABDIZSJDFpS+MzC1xe0eFxt4lAstXccbmSmARHNJd/t4p78QYIgEcpx0aVSehuZBcFOSrJklfAVJUYg0Y1JmW5gLitWkbscT/QjycEsBoV+2XDBo4ls8pJXyEO2DraRwLTL+HrSsfjv/HWqyGW77hgFoQWgly3cfmE3jGStFaWMJg8OnSmXdT0zAl13q8akETH8I8LEU+B3rh4vh2cqjhTGomisGhiECiTsjs3o9p/wrXe8QC/L2gsVwW39yCs1LzlXE5ib0ZJrmpwmh+ecKRZd52pyzhF/GVpIEFu0EUEf3U1WNLqr8RLHtJksAuKb8akQEq0725ufawxrbjarNFE7m73fnQ6R1FmV6GEYkIPmjLRfMf/bUsSCRIqWZiQQ4aIu5HlWp0KDjOQe4FQIl0GWpM8ZEDkv9o7jDF+AlWkjLJWZpSXECGOdDfIU/TGNYtbLLzYTjmycoslY+x247nktLGWH/abPhMHcSQoL1ZP9cvMRhJpRAE1UXu769+JLNBcVQyS+Vas+Z8iOFyaOxEz09IgZZYPNKNooPqK0wWu2tA7fZY7XjkNF/53wkd9XqhFB5FxfabQQ48cP3QIcGYQE9Q1g+PUbIfAWezsj0WUiuCiVzhbql1FXSkmCwywJaUQo4pujSi6wcZ2MmSlOmo3Kr3zOlBvj5SnArgwm4nXbNAImYnWw6dFsi50Fk8elIqTgEqy0GlQqqGIE7044mw4W7iF7J9QEpxiBvgzof8gDA6mhg+EUW300c5eB9hY/IYoLnGa1BfsUSjkjF2ZylFi02SS8DO/dfqNC0sp9vvKChI3q57OtitqPfznHCmggcFYkcYv9f+Zd3xNyBud3Nh/4MtizcPeUkwwfg2H9kdVDOi+G4I1lZ+QRblIkZgvpU083TGF4F6TBqEp3ctY6g6rkcVGXmh7rwWf8MfmtbotWEPPWroECsJsXtauNP15hYophwr5V5jvgXH1Vc3jCjLO9bqPueCA51hExz6RFQKvSOCtzOrHyN7QkUS9VrS5M0Rnpb0mntVJAZ9X12z8PLPSJ35l7CFqfGdRXKGT+ZYWHgNCK+w84Qj1G0LjItL8PI6e+L89AhG6r/lj+mh/Q0foeVQcEJrKVYg/aAkwpCQOz+a9e15KyGWavSWSDNjqbVhymRAJ2VNmURukmK/hDkUbNTN0I0xblwcdxHX2Bm/3fXW6Q9tD3CPxrdeHBza0X8e4dJ9U1jLMR8lPQSFaY5IGror7HEDrf9naqvTLe0hBR77JaRDQXxboVFGGlxHvpc/2KVHVWjiaQp3RKySMYLbYxgSZeNh+6ZJITg9Q0ZMUUBhD0ccwE+ZqpT2dFWk1S86W5IHJQpz1us7/0dkDkda6CQkhx12FSfWamvwE2pSADnaC/feNJVutmklbMGeiqqkf2fAAAAAAAAAAAAAAAAAAA",
"Concrete": "data:image/webp;base64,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",
"Rayls": "data:image/webp;base64,UklGRtQNAABXRUJQVlA4WAoAAAAwAAAAZQEAZQEASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBIOgAAAAEfIBRAYz+jGKIpImIJiiJJjYoXOeyBfyUhBuY/Ef2fgGrsmI99H1fqP/2n//Sf/tN/gkD/Ddetxg5WUDggpAsAABBSAJ0BKmYBZgE+nU6jTKWkoyIkcmhosBOJZ278fJlx5zM8Lg/QctXy9NReM/Q29a8wH6+fsh76PpO/2G+l7zv+4P7FZh35x/0vav/r/7f6T9WeW7cV/Jfyxjj5CPHzUC/Ef5L/m97513zCPYn6/6xkyb8k0c+nfeUmNtAj1l04Hsh/cz2gBR7eWlO3lpTt5aU7eWlO3lpTt5aU7eWlO3lpTt5aU7eWlO3lpTt5aU7eWlO3lpPIMmn3F6kPW9NaPLGVwYId59o6seozGRMzJWkq0qyF5RB/D+F2Q2OQ5MN/vN8S/JDwH4kGxgl0wXKDyHefaOrVw9OYlRJX+CuL8YTvjnjTTT6znXG0vu59Zordcb4l38h3n2jq1EIbZiKUx9bWJ6DXyTqeiHZcl1leHBgh3n2jq1GOUhSZIjDD1rmMdHksk3+02x/sfLY492bVZk+y/rUcCNhHcr+mBqPvxQSbtVcy6VkFWqwH/+I/ogmzt7LDDERz7R1A5Y3486oK86TsnV2KzcoK+gjEobL2GVvLScKXq7oc4UF+mw/vMCh3efL5cFiCNe1BoIvWyhsHeWnDCiU958LB7DgDDdUqFw7SfiWm5NQQHRyZco+Kc5fwr+ARzExxkW6Fo3YbSnby0p3PusnVyhw+me5GRx7amKA5gIFcGCHS4KxPXq/af4LlXjA987npPf1F6+Zqwe3PIVeeWnPtHVqt/NdNllgbq/UpH6HvJrws7MTgedV8MEO8+Dir3IOxLvOuTQZ/HJQZt5BWq46zauAXu+V7oR1PklcqnPVxYRoCnkZ8t/Uv3n2jq1XHaN0foTjq1XHWbVx1m1cdZtXHWbVx1m1cdZtXHWbVx1m1cdZtXHWbVx1m1cdZtXHWbVx1m0IAAP7/W8gAAAAAAAFP4gMbNOr6iP6c5s0ppDH/LBe394Xe0nAuS56hVEd4R2jnJ0y1iNvy7UurqC60joL9HFqfA2NVRCVVKWGcn7wQaEK5twAIneQL5e4bTB4qBB0jCoBLaSCHJv0RJzDZz1+0dF0Zik5KJxSxKwZ3/8Xd8yuL49J3D0q1Ppu2EI8ZG6HSvlZ7n0nJKfTKm6eOEWkRONOS4TFNID7DoXfS4yR/i+lWBF+fQh6Pxhl+FapDzoZ5fg8HJHQyadALPGteEov0oBlTc1WlAM5Dvp78T10kiBkb5aZDP+ZJsmWWQmQJH6cMCns2U7NrAD5/zr8eC7qzHuj3mq3Y3RHtq9VJylygCUcNvKJ3Jb9iiMgF67ly5A7Pj8FEsJ6NbjnmFaX9Je0mzwysHNM5V2bodjl6alRjoL5Q9L913/0xCEIEw+I1MeOFoPgOl7M4F+5WTYApIyuoOJ3hYDPiXvCitWXTPRpi0yR4lkJkpGTZqCd1mhyJmt4CgXAnS7m+3/RflJxKQ9Fml2S1136M8r/PYdTElWJO1vVjEwJynvpkMhF2KtIewwm6UflTZPwq98iiOfnxMC0aqqi2esgewXuiI+p9Tyfr9o//FPExdsJ7RvUMjd0mSIOlX7BsAy8exKY83vYKNloF8bsmJzJuNk3CIWRaX79UqlEvbfj5LXUfuIGAlHrDMv6NtYWcTebQ+b9jnqv0bMt+oNsc9PPpZrKLNtLOmeP3sDZSJgXFlsceEEXR05SWWUF67ZJWdlA8CmQaTjD2PN7eeoL3otAYynK+y/fo2CmAIdBnOtairgdI5VFTN91LpOPYxTUrk9Dk1Cg7qJ5V3C9Rl+1bnsR1zNzvMJ/akyKY1kTl2GtTWpRM235dhAUT2UBDUF5z59CScxmR/99nF0thdzaSBWAbe0QxGwsOnCKdCJDyVPI4oJCdari6WHI/HzQK080CZssGSokGY4xuvv5awNB5TZ2hUlIcUiqkAET70tEc+lfCTcO23crexDD4aB5FqEb4kCmLrd2MaPz4cgUkIXcMViiRiPPKKXw0TeIFvdNFsNbOTjtIHLpX8A33/yux6gxWB8RF1ziguzKgJpGtef9eusn4cJWPW5ShV993dJykpWLX72KhHzkN08p09G8vj6tPWCg+2CX7/976GxkKF/et04+w1wTrK9fGdmLOr8hNCPTpXXijEK6cm0pJBjCtXkzEGYLKxlBsaRNO10pIj/NxFGkSNVRYWtyCCyt8C9nTo6QGNjYFln+8hiC2u4wAMDjBnMARP20DPN+QVAOcw7fUtHmw4dO6sj9K1xT2OaPGHpyOjY4eCUA2+p5s+rerEuF/7JTcBQ04NSJFD4id6ArilyZxaSa6vK8j2HO6+iOropyzm5fBmdiaTNJS6EXekUKm/H5A+TKN4AqA2AS0s3KsLL9lxejc/WF4a4dFACxG1jjkyoDqLq1zVk24vHiRQY42YR3bYKZE2NvyvcLtxKVEyRX/4OsUR/mMO+XBAhzCsaBQKTXsON4M5S6Y4OMDDtgDDn/iR9tcE3r9ALGO8yHaxZ/TId8xd71kL7Xr6t760i7k+VqehrNuEcmmtl739a6SlRTSCDjefkVc76DKPP5t+LvSe/FDanXWY/Q26PJxzKnX6+O8/tEt86AnrHi+41mwj6T1/GkefA7n/8dYyvemK/Yh6+9xeOAdrr/lewjcGMaAAspYGsUrJ6Gh/voXIy52gokw1E9YIUuStW5N7WphTQE2tMEOTQXvSNunr6aBNyv2jnwjp/hU6MOjRjgMywMst+pc5+CyB/nM7WL2QPjqtM+21w4UDVFmXhqOpdubYhdvb9gRp/N9BiDUZ9SCG/Fp2mdfnYElopYhAKdWlQFlQvE75BVdD7lNOcyAk3nwScZTEEDwIVRWPyEPw1mdbrH77wdarlG1lUsEtZZ3DczvQlXeRPsCopA/aTGxzR/rtmDfpXwTFpStmVSy/eNbl/bwddjAfniyd24Uho642X7DMQihXOoJR/1i3FMN7aU5ZzYrUgbbHYZW2fb5OH2fyO/6FWTsfN18BI6qapvcGf8iYP0ktJUrRBXXAT1aZ/PWEBB1fcfNoBm1ZTkCAfwrFoN2FpwDczgznS1O8N5y+rucQlwDci1GWotu9PbFxuztzlr6fU0THCcdg8p0rQZsV22ZPOdDSfhU5At43MmFdTPTl/jasioF/tz4CmeJbpiW8WrHAmxgLtEN6DHDWFZVMbuSUhHjntIvBdZpMQA6uBl9b4Xt6WWgjS/ISYRye5SQeBuK/pAazn1DeqYCr9wK/kcKvlZFMlYRpK4hvRuGSQ31O96XUQxKZMyi4a6t1G5uHtd5wmY4nqWceXW1Icj5CjIm75t+tqUdCwx3qkTKLWuLS84T5E9cm+tfT+shZ3oSdzaYI3s/boEMvltrFNY/X4WSB2AO4ry6rSOPobQMgr+moDyjWZamJjTVv1RI05Jm1xWw+uvXp30EzqD6JdQMdhRLV3hEhLMyGwqt2zOHgMv1JPtnExd0WoalN1a/7jmLrB8yc7ApE6b8QLAxdcge2q96HIGz6Eg2HAaYbbM9MuLcIDGzEjV6HPdttaO1l+4j39yRPGiVm2fS1kNS3dFusxVDKlNbwFwnjQcBQ3okw+kbw3AsAml3jYpBgMHY75OrSpUca61OgENDD6jjH7GMWqNrKx8fUzlJ+YLub7dBjO+LFz25TidRVcv+ExnjJkqpc+cJ0yUKw/7fxbg1YlqJP8pnQa0+Ra7XiTUOp6aDoYVXmCCLAQ3588C/GDnI8+ApvzHQbi6HvI4Lb5r19FzT7us6X4YZx2s+VVF3myyNmMo/WR3X2qCk5rEMA/EVMybSun0pUR9FBbu98RFgdfIUIAfw8llXkJ07eAgdEINYdGEaWULYRAozlB89bMNd57mi7oX850c2jWBHOgfOqElFEwlJcnoo4MsB3CNLhDIqaNi8AU7trG7dune73znKyJzIjkrx4e2TsCh0WwtM4pnzbE6YRpYGLGK2TF5V0lzaDHCrgvaGXNCNwSWxjFaToH+7nDfAIqxqfD2zIYQE0/ePD0YwAAAAAAAAAAAAAAA=",
"Elyon Chain": "data:image/webp;base64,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",
"OptimAi Network": "data:image/webp;base64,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",

"ARK": "data:image/webp;base64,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",
 "Alphio": "data:image/webp;base64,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",
 "Bullgem": "data:image/webp;base64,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",
 "QMS": "data:image/webp;base64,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",
 "Actum": "data:image/webp;base64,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",
 "ARC": "data:image/png;base64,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",
 "Dlicom": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iMjUiIHZpZXdCb3g9IjAgMCA0MCAyNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8bWFzayBpZD0ibG9nb19tYXNrMCIgc3R5bGU9Im1hc2stdHlwZTpsdW1pbmFuY2UiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjAiIHk9IjAiIHdpZHRoPSI0MCIgaGVpZ2h0PSIyNSI+CiAgICA8cGF0aCBkPSJNNDAgMEgwVjI0Ljk2SDQwVjBaIiBmaWxsPSJ3aGl0ZSIgLz4KICA8L21hc2s+CiAgPGcgbWFzaz0idXJsKCNsb2dvX21hc2swKSI+CiAgICA8cGF0aAogICAgICBkPSJNMzkuMzg4NCAyLjAzMTg0QzQwLjQwNDMgMS41NjM5NCA0MC4wODAyIDAgMzguOTY3IDBIMTkuOTE5OUMxNC40MTYzIDAgOS43ODY5OSAzLjg1OTY4IDguNDQ0MTIgOS4wOTM4OEg4LjQ1NjY5QzguMjk0NzQgOS43MTA3MSA4LjE3NjggMTAuMzQ1NCA4LjEwOTE5IDEwLjk5NjJDOC4wNjk4OCAxMS4zOTkzIDguMDQ5NDQgMTEuODA3MyA4LjA0OTQ0IDEyLjIyMThWMTIuNjQ0M0M4LjA4MjQ2IDEzLjg3NjQgOC4yOTAwMiAxNS4wNjMxIDguNjUwMTIgMTYuMTgwM0wxMS42NjYxIDE0Ljc5MTFMMTQuMTU5OSAxMy42NDMzTDEzLjAxNTIgMTIuNDY0NkwxOS45OTIxIDUuMjgxMTVMMjMuODAyMyA5LjIwMzk3TDI1LjUyMDkgOC40MTIyOUwzMC4zNTkzIDYuMTg0NTVMMzkuMzg2OSAyLjAyODZMMzkuMzg4NCAyLjAzMTg0WiIKICAgICAgZmlsbD0id2hpdGUiIC8+CiAgICA8cGF0aCBkPSJNMTkuOTkwMyA4LjAyNjg2TDE1LjY4MTkgMTIuNDYyOUwxNi4wMDEgMTIuNzkzMkwyMS45NTU5IDEwLjA1MjJMMTkuOTkwMyA4LjAyNjg2WiIgZmlsbD0id2hpdGUiIC8+CiAgICA8cGF0aAogICAgICBkPSJNMC42MTE5MzEgMjIuOTI4MUMtMC40MDM4NzMgMjMuMzk2MSAtMC4wNzk5NDgzIDI0Ljk2IDEuMDMzMzUgMjQuOTZIMjAuMDgwNUMyNS41ODU2IDI0Ljk2IDMwLjIxNSAyMS4xMDAzIDMxLjU1NjMgMTUuODY2MUgzMS41NDM2QzMxLjcwNTYgMTUuMjQ5MiAzMS44MjM2IDE0LjYxNDYgMzEuODkxMSAxMy45NjM4QzMxLjkzMDUgMTMuNTYwNyAzMS45NTA4IDEzLjE1MjcgMzEuOTUwOCAxMi43MzgyVjEyLjMxNTdDMzEuOTE3OCAxMS4wODM2IDMxLjcxMDQgOS44OTY5IDMxLjM1MDIgOC43Nzk3OUwyOC4zMzQyIDEwLjE2ODlMMjUuODQwNCAxMS4zMTY3TDI2Ljk4NSAxMi40OTU0TDIwLjAwODIgMTkuNjc4OEwxNi4xOTggMTUuNzU2TDE0LjQ3OTQgMTYuNTQ3N0w5LjY0MDk1IDE4Ljc3NTRMMC42MTE5MzEgMjIuOTI4MVoiCiAgICAgIGZpbGw9IndoaXRlIiAvPgogICAgPHBhdGggZD0iTTIwLjAwNjkgMTYuOTI3NEwyNC4zMTU1IDEyLjQ5MTRMMjMuOTk0NyAxMi4xNjExTDE4LjA0MTQgMTQuOTAyMUwyMC4wMDY5IDE2LjkyNzRaIiBmaWxsPSJ3aGl0ZSIgLz4KICAgIDxwYXRoIGQ9Ik0xOS45OTA0IDguMDMyNzFMMTUuNjgxOSAxMi40Njg4TDE5Ljk5MDQgMTYuOTA0OUwyNC4yOTkgMTIuNDY4OEwxOS45OTA0IDguMDMyNzFaIiBmaWxsPSJ3aGl0ZSIgLz4KICA8L2c+Cjwvc3ZnPg==",
 "AllScale": "data:image/png;base64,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",
 "Berachain": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAMAAABlApw1AAABaFBMVEVHcExEHQdEIQBHAABEHAdFHAZFHQZEHAVFHAdFHAdlAABEHAZFHQREHAdEHAdFHAdEHAZFHAdFHAVFGwZEHQZFGwVEHQdEGQpEGwhEHAdEHAdEGwZEHgdEHAdEHAdLLABGHgdFHAdEHQdFHAdEHARKFABFHAZEHAZEHAZEHAZEHAZFHAdEHAZFHQZFGQhHHgVEHQbetppFHQfauaPfvKTft5zguJ3guqDdu6XJq5ffu6LXt6JHHwnfuZ/WtqHTs5+ig3BZMx/guZ5nQy6EY09TLBZJIgzZuKPbuqSdfWq7nInLrJjOr5uAXkrPsZxjPSiUdGCrjHixk3++n4yQb1xuSjbMrpqHZlKObVnUtaDfu6HGqJRPJxKniXVULxqXdmNfOiXZuaNwTTm3moafgG19XEhMJBCvkH61l4OJZ1Tgu6LBo4+YeGaRcV7Ssp16V0R4V0OzlYJbNiFkQCt1Uj6tj3tsRzN0UTz/eJtYAAAAMXRSTlMA/g8D+dzsxtH3AU4z7pCqzoJYYktb/BQ588pIQ6jUBSBlXoo1DKDfwlOa1+m/HTK+1AlpGQAAB0VJREFUeJzdnedf2zgYgJWQBaRACqFtIGza0qO9k8jeXAa77D3Kpr3u67h//34ppDHEiSVHryzxfE7k94kt6ZWsSAhRYR/z+zrdHucDBwHG8cDpcXf6/GN2xIvx/tGAjYjH+WKCg4R9+HkvsYze58NNObT1BFuJxbQGe9rMht/eRaRgYGTQRPiDw04iDc5uZgVvgEiF5zFT+I86rGh2GmJ7+og+/nYXkRBXO2X4g6PS/fzX2DqoasKQZE+/lsCQcfzeSSIxLsO63P+ESM2TvsbxT4Ana83ieNgo/oeSVl8ttgYG/dL//mUcdZ+iMcmf/wpP6tTkISm7Lz0mdVvTQTdRhoBej9ZBFKKjNv4eBRqgKraavOiRMhXgGtfd3PQpUYwXt+N/rNQDVMZ2qy0d9BDl8GhbomGiIN3V+FskGr/T46zeAj9RkoeV+NsGiJIMVGa8eoii9N0IdBJFCV7Hb7d8/tMsrXZ121BtS/qcKMvLX0+QhfP/zdJbfobaicL0mB/IfFnfjUWj0cTs1uqyyatfbrzPhKLRaOgknps2V8QoQshMHnd0FsNVwrGvJq6/k01ryohkl0zEQboQsrMn0qm1qObS19dfyDMVUToM3S0C77IV8QvbOBpj/lJ+tubaGOP0PsNdmAvpFnHIHAvxohHWr+z8o3dxjHEiR1nCz2SdEvBWiTUaP/IxfuM8Uu/qGGePaErIaZ/9OyQPGMPxsSZCc2HcgETBsICDeKMCcJLxHgQR23TWuwa/f5nIlUEBm7pPv4Y4m4AbMY0FlvewEfupm88Wv28cXr2dP7vKrZxeVgpYShgWsMYk4EHPWD5et/Zp+FQipZ31zK1fOpzIrK8UCfn4t/H3Iz9ZInqGWCa0zinix3gmo19LIyfv01TfJwy4EMMrgZLR88uJDwwCDsTw4UMx8eMphpgIi4A2/wHlM4zApqj48T6MwFdhAiEYgU/CBPA3EAFBbVCZOQiBIyyOMwgBcXUY4wUIgYJAgV0IgRWBAhnVBZIQAtuq34EvAgW2IASOBQq8hxAgNZNBcKyCCAhLRjEugAi8FhZ/uAgisKp6NnoqTCAOI0DqzSlamYwSFoEFQfFHjoAENuRLJAiTQElQT3AIJUAaz8vyIloEE/gu3ZwEYRMguu9meHMKKPBGQPwzBFBARD70BlQgBx5/LAUqkAKfHPpIQAXIHHD8swRYgJyAxh8ugAtcNHxN2SyvCbgAbHf8ToAA6LjmrQCBRUiBrACBkCyDSZMCwNNDx+ACa7ACP8AFgLOhGLTAR9j4Md6BFUjFFE/mVqHjx4yrVRgF8gKG9ek8nEBKyJDyJAUmcCYifsyWT7AILBmsN+NF5AJGoCjsVX2oqPpaiS0IAejB5C3O+QscCZtcL7M3zV1A1Nw66zsOWoEC6FC4lvAXzgKwkxFNzDBSCrzDwilwFciKF8jyFFgW1AdrifzLUeAKW8AaR4EZKwSS/AQOLHiCME4fcBMQudaJtR2iEniLsbSVANF8aMsagS1uApbUYUzXGSPJFh0zT5RSCRj/cweEPW4CVH994U+Um4DgVLpCRHWBsOqPUJqbgPKVOKR6MzpljcAUNwHQF5P1WeQmMI8tYZ2bgIh1Tmb/U0klMG1NR3DMTcCaZihE+AkInldkqMOUAjvYAt5wFEhZ0BenLzkKCFqza2btE6XApvh26IKrAMmIjn+K8BVYEn0LNjgLCPwLENt/CKgFvlHsacGP8H/cBcgP6fI41vfEAl9yzJYgBKaFZUTRPMxaiU1B/XF6G2q1yoWQ6YnICtyCp88CXtdHPkAuOcuD14PEEuyqxWngtmgqD770OAe4bi4yz7hmkRCWDZJuWF6Eyosy1P3vbxxMW1RV+JyEUJhl//NAeYsqpk3CfnO6z/lBiuyyNP5VnrFt06aheJ7l5pDOrNKtK6jFw7hR3i0ud+YzxhvPGbA3s77Cuj+hBnfTezYvF3JnC4u7yakq9e9MrPqh5O7iwnxu2+xmqxWCzJtFUrBRb2VCnLmRNMTHvl0nBXO6BuF5gEv5TWyYSsG2Tt6aoB3lMuE1s2UtBdN3XymE4ya3BW6MbdzcpsEULGU1nV06vglzlS7I82eOc4uxUDodmo2XN7qEYfQ+bJxtV33rcqTw5vF/3Y/t++2qH6CAgkTtIyyQ8oeItKl+jAtS/SAdpOhRRi3Vw5i6iYKMaE7DapHkMGsWujQ3AKExxQ9UQ8ofaYeUP1QQqX6sI1LrYM3R+3i0KRqS+nBrLZOv9OJHyKvK8b5/3tcDlpHyR1wjNNGq9iHjSPlj3hHySt0WTXqN4kfolcT9QUD3cO67DPokrcq2Dt3+S4d2KTM7l07+Uw97h3Q3wfa0Jv9siDdApKLrzvjFmJZuiUb6f4zcGj9S0tYuyUh5YIS28tYo9AUt75lbg32/56/MYO9+aeH7g96X3Tfzt80w3j8asKJRcr6Y4BB9RcLr9wXdHqcLPOF2uJwed9Dn947TRfY/+GWQYBf9WicAAAAASUVORK5CYII=",
 "Deca": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PHBhdGggZD0iTTQxLjQ5IDIuNzhMNTYuODUgMTMuOTRMNjIuNzIgMzIuMDBMNTYuODUgNTAuMDZMNDEuNDkgNjEuMjJMMjIuNTEgNjEuMjJMNy4xNSA1MC4wNkwxLjI4IDMyLjAwTDcuMTUgMTMuOTRMMjIuNTEgMi43OFoiIGZpbGw9IiMxQTNGQzAiLz48cGF0aCBkPSJNMzIuMDAgMzIuMDBMNDAuNTQgNS43MUw1NC4zNyAxNS43NVoiIGZpbGw9IiMyQTUyRDQiLz48cGF0aCBkPSJNMzIuMDAgMzIuMDBMNTQuMzcgMTUuNzVMNTkuNjUgMzIuMDBaIiBmaWxsPSIjMUEzRkMwIi8+PHBhdGggZD0iTTMyLjAwIDMyLjAwTDU5LjY1IDMyLjAwTDU0LjM3IDQ4LjI1WiIgZmlsbD0iIzJBNTJENCIvPjxwYXRoIGQ9Ik0zMi4wMCAzMi4wMEw1NC4zNyA0OC4yNUw0MC41NCA1OC4yOVoiIGZpbGw9IiMxQTNGQzAiLz48cGF0aCBkPSJNMzIuMDAgMzIuMDBMNDAuNTQgNTguMjlMMjMuNDYgNTguMjlaIiBmaWxsPSIjMkE1MkQ0Ii8+PHBhdGggZD0iTTMyLjAwIDMyLjAwTDIzLjQ2IDU4LjI5TDkuNjMgNDguMjVaIiBmaWxsPSIjMUEzRkMwIi8+PHBhdGggZD0iTTMyLjAwIDMyLjAwTDkuNjMgNDguMjVMNC4zNSAzMi4wMFoiIGZpbGw9IiMyQTUyRDQiLz48cGF0aCBkPSJNMzIuMDAgMzIuMDBMNC4zNSAzMi4wMEw5LjYzIDE1Ljc1WiIgZmlsbD0iIzFBM0ZDMCIvPjxwYXRoIGQ9Ik0zMi4wMCAzMi4wMEw5LjYzIDE1Ljc1TDIzLjQ2IDUuNzFaIiBmaWxsPSIjMkE1MkQ0Ii8+PHBhdGggZD0iTTMyLjAwIDMyLjAwTDIzLjQ2IDUuNzFMNDAuNTQgNS43MVoiIGZpbGw9IiMxQTNGQzAiLz48cGF0aCBkPSJNMjIuMjE4Mzc4Mzc4Mzc4MzggMzEuMjk5NDU5NDU5NDU5NDZRMjAuNzEzNTEzNTEzNTEzNTEgMzEuMjk5NDU5NDU5NDU5NDYgMTkuNDgxMDgxMDgxMDgxMDggMzAuNzU0NTk0NTk0NTk0NTkzUTE4LjI0ODY0ODY0ODY0ODY0NyAzMC4yMDk3Mjk3Mjk3Mjk3MyAxNy4zNTM1MTM1MTM1MTM1MTIgMjkuMjM2NzU2NzU2NzU2NzZRMTYuNDU4Mzc4Mzc4Mzc4Mzc3IDI4LjI2Mzc4Mzc4Mzc4Mzc4NiAxNS45NzgzNzgzNzgzNzgzNzcgMjYuOTQwNTQwNTQwNTQwNTQyUTE1LjQ5ODM3ODM3ODM3ODM3OCAyNS42MTcyOTcyOTcyOTczIDE1LjQ5ODM3ODM3ODM3ODM3OCAyNC4wNjA1NDA1NDA1NDA1NDNWMjMuNDM3ODM3ODM3ODM3ODRRMTUuNDk4Mzc4Mzc4Mzc4Mzc4IDIxLjg4MTA4MTA4MTA4MTA4NSAxNS45NTI0MzI0MzI0MzI0MzEgMjAuNTQ0ODY0ODY0ODY0ODdRMTYuNDA2NDg2NDg2NDg2NDg2IDE5LjIwODY0ODY0ODY0ODY1IDE3LjI2MjcwMjcwMjcwMjcwNCAxOC4yMDk3Mjk3Mjk3Mjk3M1ExOC4xMTg5MTg5MTg5MTg5MiAxNy4yMTA4MTA4MTA4MTA4MTMgMTkuMzM4Mzc4Mzc4Mzc4MzggMTYuNjUyOTcyOTcyOTcyOTc1UTIwLjU1NzgzNzgzNzgzNzgzNyAxNi4wOTUxMzUxMzUxMzUxMzggMjIuMDYyNzAyNzAyNzAyNyAxNi4wOTUxMzUxMzUxMzUxMzhRMjMuODAxMDgxMDgxMDgxMDggMTYuMDk1MTM1MTM1MTM1MTM4IDI1LjAzMzUxMzUxMzUxMzUxMiAxNi44NjA1NDA1NDA1NDA1NFEyNi4yNjU5NDU5NDU5NDU5NDQgMTcuNjI1OTQ1OTQ1OTQ1OTQ3IDI2LjkyNzU2NzU2NzU2NzU2NCAxOS4wNzg5MTg5MTg5MTg5MjNRMjcuNTg5MTg5MTg5MTg5MTg4IDIwLjUzMTg5MTg5MTg5MTg5NSAyNy42NDEwODEwODEwODEwODMgMjIuNjA3NTY3NTY3NTY3NTdMMjYuNTUxMzUxMzUxMzUxMzUgMjEuODAzMjQzMjQzMjQzMjQ0VjExLjg5MTg5MTg5MTg5MTg5NUgzMS4yNzM1MTM1MTM1MTM1MTRWMzAuODMyNDMyNDMyNDMyNDM0SDI3LjUzNzI5NzI5NzI5NzI5N1YyNS4wMjA1NDA1NDA1NDA1NDRIMjguMDU2MjE2MjE2MjE2MjE0UTI4LjAwNDMyNDMyNDMyNDMyMyAyNi45NDA1NDA1NDA1NDA1NDIgMjcuMjc3ODM3ODM3ODM3ODM2IDI4LjM1NDU5NDU5NDU5NDU5NVEyNi41NTEzNTEzNTEzNTEzNSAyOS43Njg2NDg2NDg2NDg2NSAyNS4yNjcwMjcwMjcwMjcwMjcgMzAuNTM0MDU0MDU0MDU0MDUzUTIzLjk4MjcwMjcwMjcwMjcwMyAzMS4yOTk0NTk0NTk0NTk0NiAyMi4yMTgzNzgzNzgzNzgzOCAzMS4yOTk0NTk0NTk0NTk0NlpNMjMuNDg5NzI5NzI5NzI5NzMgMjcuNDA3NTY3NTY3NTY3NTdRMjQuMzQ1OTQ1OTQ1OTQ1OTQ2IDI3LjQwNzU2NzU2NzU2NzU3IDI1LjA1OTQ1OTQ1OTQ1OTQ2IDI3LjAxODM3ODM3ODM3ODM4UTI1Ljc3Mjk3Mjk3Mjk3Mjk3MyAyNi42MjkxODkxODkxODkxOSAyNi4yMTQwNTQwNTQwNTQwNTMgMjUuODc2NzU2NzU2NzU2NzZRMjYuNjU1MTM1MTM1MTM1MTMzIDI1LjEyNDMyNDMyNDMyNDMyNyAyNi42NTUxMzUxMzUxMzUxMzMgMjQuMDYwNTQwNTQwNTQwNTQzVjIzLjE3ODM3ODM3ODM3ODM4UTI2LjY1NTEzNTEzNTEzNTEzMyAyMi4xNDA1NDA1NDA1NDA1NCAyNi4yMDEwODEwODEwODEwNzggMjEuNDRRMjUuNzQ3MDI3MDI3MDI3MDI3IDIwLjczOTQ1OTQ1OTQ1OTQ2IDI1LjAzMzUxMzUxMzUxMzUxMiAyMC4zNjMyNDMyNDMyNDMyNDdRMjQuMzIgMTkuOTg3MDI3MDI3MDI3MDMgMjMuNDg5NzI5NzI5NzI5NzMgMTkuOTg3MDI3MDI3MDI3MDNRMjIuNTU1Njc1Njc1Njc1Njc2IDE5Ljk4NzAyNzAyNzAyNzAzIDIxLjgxNjIxNjIxNjIxNjIyIDIwLjQ2NzAyNzAyNzAyNzAzUTIxLjA3Njc1Njc1Njc1Njc1OCAyMC45NDcwMjcwMjcwMjcwMjYgMjAuNjQ4NjQ4NjQ4NjQ4NjUgMjEuNzkwMjcwMjcwMjcwMjdRMjAuMjIwNTQwNTQwNTQwNTQgMjIuNjMzNTEzNTEzNTEzNTEzIDIwLjIyMDU0MDU0MDU0MDU0IDIzLjc0OTE4OTE4OTE4OTE5UTIwLjIyMDU0MDU0MDU0MDU0IDI0Ljg2NDg2NDg2NDg2NDg2NyAyMC42NDg2NDg2NDg2NDg2NSAyNS42ODIxNjIxNjIxNjIxNjVRMjEuMDc2NzU2NzU2NzU2NzU4IDI2LjQ5OTQ1OTQ1OTQ1OTQ2IDIxLjgxNjIxNjIxNjIxNjIyIDI2Ljk1MzUxMzUxMzUxMzUxNFEyMi41NTU2NzU2NzU2NzU2NzYgMjcuNDA3NTY3NTY3NTY3NTcgMjMuNDg5NzI5NzI5NzI5NzMgMjcuNDA3NTY3NTY3NTY3NTdaTTQxLjQxODM3ODM3ODM3ODM4IDMxLjM1MTM1MTM1MTM1MTM1NFEzOS42MDIxNjIxNjIxNjIxNiAzMS4zNTEzNTEzNTEzNTEzNTQgMzguMjAxMDgxMDgxMDgxMDggMzAuNzI4NjQ4NjQ4NjQ4NjVRMzYuOCAzMC4xMDU5NDU5NDU5NDU5NDggMzUuODM5OTk5OTk5OTk5OTk2IDI5LjA0MjE2MjE2MjE2MjE2NFEzNC44Nzk5OTk5OTk5OTk5OTUgMjcuOTc4Mzc4Mzc4Mzc4MzggMzQuMzc0MDU0MDU0MDU0MDUgMjYuNjU1MTM1MTM1MTM1MTM2UTMzLjg2ODEwODEwODEwODEgMjUuMzMxODkxODkxODkxODkyIDMzLjg2ODEwODEwODEwODEgMjMuOTMwODEwODEwODEwODFWMjMuNDExODkxODkxODkxODk0UTMzLjg2ODEwODEwODEwODEgMjEuOTU4OTE4OTE4OTE4OTIgMzQuMzc0MDU0MDU0MDU0MDUgMjAuNjIyNzAyNzAyNzAyNzAzUTM0Ljg3OTk5OTk5OTk5OTk5NSAxOS4yODY0ODY0ODY0ODY0OSAzNS44MjcwMjcwMjcwMjcwMiAxOC4yNDg2NDg2NDg2NDg2NVEzNi43NzQwNTQwNTQwNTQwNSAxNy4yMTA4MTA4MTA4MTA4MTMgMzguMTQ5MTg5MTg5MTg5MTkgMTYuNjAxMDgxMDgxMDgxMDg0UTM5LjUyNDMyNDMyNDMyNDMyIDE1Ljk5MTM1MTM1MTM1MTM1MyA0MS4yNjI3MDI3MDI3MDI3IDE1Ljk5MTM1MTM1MTM1MTM1M1E0My41NzE4OTE4OTE4OTE4OSAxNS45OTEzNTEzNTEzNTEzNTMgNDUuMTgwNTQwNTQwNTQwNTM0IDE3LjAyOTE4OTE4OTE4OTE5M1E0Ni43ODkxODkxODkxODkxOSAxOC4wNjcwMjcwMjcwMjcwMyA0Ny42NDU0MDU0MDU0MDU0IDE5Ljc2NjQ4NjQ4NjQ4NjQ5UTQ4LjUwMTYyMTYyMTYyMTYyIDIxLjQ2NTk0NTk0NTk0NTk0NyA0OC41MDE2MjE2MjE2MjE2MiAyMy40NjM3ODM3ODM3ODM3ODZWMjQuOTY4NjQ4NjQ4NjQ4NjVIMzUuODM5OTk5OTk5OTk5OTk2VjIyLjQyNTk0NTk0NTk0NTk0OEg0NS43NzcyOTcyOTcyOTcyOTVMNDQuMTQyNzAyNzAyNzAyNyAyMy41Njc1Njc1Njc1Njc1N1E0NC4xNDI3MDI3MDI3MDI3IDIyLjM0ODEwODEwODEwODEwNyA0My44MTgzNzgzNzgzNzgzNyAyMS41MDQ4NjQ4NjQ4NjQ4NjRRNDMuNDk0MDU0MDU0MDU0MDUgMjAuNjYxNjIxNjIxNjIxNjI0IDQyLjg1ODM3ODM3ODM3ODM3NiAyMC4yMjA1NDA1NDA1NDA1NFE0Mi4yMjI3MDI3MDI3MDI3IDE5Ljc3OTQ1OTQ1OTQ1OTQ2IDQxLjI2MjcwMjcwMjcwMjcgMTkuNzc5NDU5NDU5NDU5NDZRNDAuMzI4NjQ4NjQ4NjQ4NjQ1IDE5Ljc3OTQ1OTQ1OTQ1OTQ2IDM5LjY0MTA4MTA4MTA4MTA4IDIwLjIwNzU2NzU2NzU2NzU3UTM4Ljk1MzUxMzUxMzUxMzUxIDIwLjYzNTY3NTY3NTY3NTY3OCAzOC41OTAyNzAyNzAyNzAyNyAyMS41MDQ4NjQ4NjQ4NjQ4NjdRMzguMjI3MDI3MDI3MDI3MDIgMjIuMzc0MDU0MDU0MDU0MDU2IDM4LjIyNzAyNzAyNzAyNzAyIDIzLjY5NzI5NzI5NzI5NzI5N1EzOC4yMjcwMjcwMjcwMjcwMiAyNC44OTA4MTA4MTA4MTA4MTIgMzguNTY0MzI0MzI0MzI0MzIgMjUuNzZRMzguOTAxNjIxNjIxNjIxNjE1IDI2LjYyOTE4OTE4OTE4OTE5IDM5LjYwMjE2MjE2MjE2MjE2IDI3LjA5NjIxNjIxNjIxNjIyUTQwLjMwMjcwMjcwMjcwMjcgMjcuNTYzMjQzMjQzMjQzMjQ2IDQxLjQxODM3ODM3ODM3ODM4IDI3LjU2MzI0MzI0MzI0MzI0NlE0Mi40MDQzMjQzMjQzMjQzMiAyNy41NjMyNDMyNDMyNDMyNDYgNDMuMDM5OTk5OTk5OTk5OTkgMjcuMjI1OTQ1OTQ1OTQ1OTVRNDMuNjc1Njc1Njc1Njc1NjcgMjYuODg4NjQ4NjQ4NjQ4NjUgNDMuOTM1MTM1MTM1MTM1MTM0IDI2LjMxNzgzNzgzNzgzNzg0SDQ4LjI0MjE2MjE2MjE2MjE2UTQ3LjkzMDgxMDgxMDgxMDgxIDI3Ljc3MDgxMDgxMDgxMDgxIDQ3LjAwOTcyOTcyOTcyOTczIDI4LjkxMjQzMjQzMjQzMjQzMlE0Ni4wODg2NDg2NDg2NDg2NCAzMC4wNTQwNTQwNTQwNTQwNTYgNDQuNjc0NTk0NTk0NTk0NTk1IDMwLjcwMjcwMjcwMjcwMjcwNVE0My4yNjA1NDA1NDA1NDA1NCAzMS4zNTEzNTEzNTEzNTEzNTQgNDEuNDE4Mzc4Mzc4Mzc4MzggMzEuMzUxMzUxMzUxMzUxMzU0WiIgZmlsbD0iI0Y1RjdGRiIvPjxwYXRoIGQ9Ik0yNC44MDAwMDAwMDAwMDAwMDQgNTAuMDU4Mzc4Mzc4Mzc4MzhRMjIuOTMxODkxODkxODkxODk0IDUwLjA1ODM3ODM3ODM3ODM4IDIxLjU1Njc1Njc1Njc1Njc2IDQ5LjQ0ODY0ODY0ODY0ODY1UTIwLjE4MTYyMTYyMTYyMTYyMyA0OC44Mzg5MTg5MTg5MTg5MiAxOS4yNjA1NDA1NDA1NDA1NDMgNDcuODAxMDgxMDgxMDgxMDhRMTguMzM5NDU5NDU5NDU5NDYyIDQ2Ljc2MzI0MzI0MzI0MzI0IDE3Ljg4NTQwNTQwNTQwNTQwNyA0NS40NFExNy40MzEzNTEzNTEzNTEzNTYgNDQuMTE2NzU2NzU2NzU2NzYgMTcuNDMxMzUxMzUxMzUxMzU2IDQyLjY4OTcyOTcyOTcyOTczVjQyLjE3MDgxMDgxMDgxMDgwNlExNy40MzEzNTEzNTEzNTEzNTYgNDAuNjY1OTQ1OTQ1OTQ1OTQgMTcuOTExMzUxMzUxMzUxMzU3IDM5LjMxNjc1Njc1Njc1Njc2UTE4LjM5MTM1MTM1MTM1MTM1NCAzNy45Njc1Njc1Njc1Njc1NyAxOS4zMjU0MDU0MDU0MDU0MSAzNi45Mjk3Mjk3Mjk3Mjk3M1EyMC4yNTk0NTk0NTk0NTk0NjQgMzUuODkxODkxODkxODkxODkgMjEuNjM0NTk0NTk0NTk0NiAzNS4yOTUxMzUxMzUxMzUxM1EyMy4wMDk3Mjk3Mjk3Mjk3MzUgMzQuNjk4Mzc4Mzc4Mzc4MzggMjQuODAwMDAwMDAwMDAwMDA0IDM0LjY5ODM3ODM3ODM3ODM4UTI2Ljc3MTg5MTg5MTg5MTg5NCAzNC42OTgzNzgzNzgzNzgzOCAyOC4yNzY3NTY3NTY3NTY3NiAzNS40NzY3NTY3NTY3NTY3NlEyOS43ODE2MjE2MjE2MjE2MjUgMzYuMjU1MTM1MTM1MTM1MTM0IDMwLjY3Njc1Njc1Njc1Njc2IDM3LjYxNzI5NzI5NzI5NzNRMzEuNTcxODkxODkxODkxODk0IDM4Ljk3OTQ1OTQ1OTQ1OTQ2IDMxLjY3NTY3NTY3NTY3NTY3NyA0MC43NDM3ODM3ODM3ODM3OEgyNy4wNTcyOTcyOTcyOTczUTI2Ljk3OTQ1OTQ1OTQ1OTQ2MyAzOS44ODc1Njc1Njc1Njc1NjUgMjYuNDIxNjIxNjIxNjIxNjI1IDM5LjI5MDgxMDgxMDgxMDgxUTI1Ljg2Mzc4Mzc4Mzc4Mzc4OCAzOC42OTQwNTQwNTQwNTQwNSAyNC44MDAwMDAwMDAwMDAwMDQgMzguNjk0MDU0MDU0MDU0MDVRMjMuODkxODkxODkxODkxODk1IDM4LjY5NDA1NDA1NDA1NDA1IDIzLjMwODEwODEwODEwODExIDM5LjE2MTA4MTA4MTA4MTA4UTIyLjcyNDMyNDMyNDMyNDMzIDM5LjYyODEwODEwODEwODExIDIyLjQzODkxODkxODkxODkyMiA0MC40NTgzNzgzNzgzNzgzOFEyMi4xNTM1MTM1MTM1MTM1MTYgNDEuMjg4NjQ4NjQ4NjQ4NjQ2IDIyLjE1MzUxMzUxMzUxMzUxNiA0Mi40MzAyNzAyNzAyNzAyN1EyMi4xNTM1MTM1MTM1MTM1MTYgNDMuNDk0MDU0MDU0MDU0MDU0IDIyLjQwMDAwMDAwMDAwMDAwMiA0NC4zMjQzMjQzMjQzMjQzMlEyMi42NDY0ODY0ODY0ODY0ODggNDUuMTU0NTk0NTk0NTk0NTkgMjMuMjMwMjcwMjcwMjcwMjc1IDQ1LjYwODY0ODY0ODY0ODY0NlEyMy44MTQwNTQwNTQwNTQwNTggNDYuMDYyNzAyNzAyNzAyNyAyNC44MDAwMDAwMDAwMDAwMDQgNDYuMDYyNzAyNzAyNzAyN1EyNS41MjY0ODY0ODY0ODY0OSA0Ni4wNjI3MDI3MDI3MDI3IDI2LjAxOTQ1OTQ1OTQ1OTQ2MiA0NS44MDMyNDMyNDMyNDMyNDRRMjYuNTEyNDMyNDMyNDMyNDMzIDQ1LjU0Mzc4Mzc4Mzc4Mzc4IDI2Ljc5NzgzNzgzNzgzNzg0IDQ1LjA2Mzc4Mzc4Mzc4Mzc4UTI3LjA4MzI0MzI0MzI0MzI0NiA0NC41ODM3ODM3ODM3ODM3OCAyNy4xNjEwODEwODEwODEwODYgNDMuOTM1MTM1MTM1MTM1MTM0SDMxLjc3OTQ1OTQ1OTQ1OTQ2UTMxLjY3NTY3NTY3NTY3NTY3NyA0NS43NTEzNTEzNTEzNTEzNSAzMC43NTQ1OTQ1OTQ1OTQ1OTcgNDcuMTI2NDg2NDg2NDg2NDg1UTI5LjgzMzUxMzUxMzUxMzUxNiA0OC41MDE2MjE2MjE2MjE2MjQgMjguMzAyNzAyNzAyNzAyNzAzIDQ5LjI4UTI2Ljc3MTg5MTg5MTg5MTg5NCA1MC4wNTgzNzgzNzgzNzgzOCAyNC44MDAwMDAwMDAwMDAwMDQgNTAuMDU4Mzc4Mzc4Mzc4MzhaTTQyLjgzMjQzMjQzMjQzMjQzNCA0OS41Mzk0NTk0NTk0NTk0NlY0NS4zMzYyMTYyMTYyMTYyMTVINDIuMDU0MDU0MDU0MDU0MDU2VjQwLjg0NzU2NzU2NzU2NzU2NlE0Mi4wNTQwNTQwNTQwNTQwNTYgMzkuODYxNjIxNjIxNjIxNjIgNDEuNiAzOS4zODE2MjE2MjE2MjE2MlE0MS4xNDU5NDU5NDU5NDU5NSAzOC45MDE2MjE2MjE2MjE2MiA0MC4xMDgxMDgxMDgxMDgxMSAzOC45MDE2MjE2MjE2MjE2MlEzOS42MTUxMzUxMzUxMzUxMzQgMzguOTAxNjIxNjIxNjIxNjIgMzguNjU1MTM1MTM1MTM1MTMgMzguOTI3NTY3NTY3NTY3NTY0UTM3LjY5NTEzNTEzNTEzNTEzIDM4Ljk1MzUxMzUxMzUxMzUxIDM2LjYzMTM1MTM1MTM1MTM1IDM5LjAwNTQwNTQwNTQwNTQwNVEzNS41Njc1Njc1Njc1Njc1NjUgMzkuMDU3Mjk3Mjk3Mjk3Mjk2IDM0LjY4NTQwNTQwNTQwNTQwNSAzOS4xMDkxODkxODkxODkxOVYzNS4xNjU0MDU0MDU0MDU0MVEzNS4zMDgxMDgxMDgxMDgxMSAzNS4xMTM1MTM1MTM1MTM1MSAzNi4xNjQzMjQzMjQzMjQzMjYgMzUuMDYxNjIxNjIxNjIxNjJRMzcuMDIwNTQwNTQwNTQwNTQgMzUuMDA5NzI5NzI5NzI5NzMgMzcuOTQxNjIxNjIxNjIxNjIgMzQuOTgzNzgzNzgzNzgzNzhRMzguODYyNzAyNzAyNzAyNzA1IDM0Ljk1NzgzNzgzNzgzNzgzNiAzOS42NDEwODEwODEwODEwOCAzNC45NTc4Mzc4Mzc4Mzc4MzZRNDEuODQ2NDg2NDg2NDg2NDg0IDM0Ljk1NzgzNzgzNzgzNzgzNiA0My4zOTAyNzAyNzAyNzAyNjQgMzUuNjA2NDg2NDg2NDg2NDlRNDQuOTM0MDU0MDU0MDU0MDUgMzYuMjU1MTM1MTM1MTM1MTM0IDQ1Ljc1MTM1MTM1MTM1MTM0NiAzNy41NTI0MzI0MzI0MzI0M1E0Ni41Njg2NDg2NDg2NDg2NSAzOC44NDk3Mjk3Mjk3Mjk3MyA0Ni41Njg2NDg2NDg2NDg2NSA0MC44NDc1Njc1Njc1Njc1NjZWNDkuNTM5NDU5NDU5NDU5NDZaTTM4LjI5MTg5MTg5MTg5MTg5IDQ5LjkwMjcwMjcwMjcwMjcwNVEzNi43ODcwMjcwMjcwMjcwMyA0OS45MDI3MDI3MDI3MDI3MDUgMzUuNjE5NDU5NDU5NDU5NDYgNDkuMzU3ODM3ODM3ODM3ODM1UTM0LjQ1MTg5MTg5MTg5MTg5IDQ4LjgxMjk3Mjk3Mjk3Mjk3IDMzLjc5MDI3MDI3MDI3MDI3IDQ3Ljc4ODEwODEwODEwODEwNVEzMy4xMjg2NDg2NDg2NDg2NSA0Ni43NjMyNDMyNDMyNDMyNCAzMy4xMjg2NDg2NDg2NDg2NSA0NS4zMzYyMTYyMTYyMTYyMTVRMzMuMTI4NjQ4NjQ4NjQ4NjUgNDMuNzI3NTY3NTY3NTY3NTcgMzMuOTg0ODY0ODY0ODY0ODYgNDIuNzI4NjQ4NjQ4NjQ4NjQ0UTM0Ljg0MTA4MTA4MTA4MTA4IDQxLjcyOTcyOTcyOTcyOTcyNiAzNi4zNDU5NDU5NDU5NDU5NCA0MS4yNjI3MDI3MDI3MDI3UTM3Ljg1MDgxMDgxMDgxMDgxIDQwLjc5NTY3NTY3NTY3NTY3NSAzOS43OTY3NTY3NTY3NTY3NiA0MC43OTU2NzU2NzU2NzU2NzVINDIuNTcyOTcyOTcyOTcyOThWNDMuMjM0NTk0NTk0NTk0NkgzOS43OTY3NTY3NTY3NTY3NlEzOC44MzY3NTY3NTY3NTY3NTYgNDMuMjM0NTk0NTk0NTk0NiAzOC4zMTc4Mzc4Mzc4Mzc4NCA0My43MTQ1OTQ1OTQ1OTQ1OTRRMzcuNzk4OTE4OTE4OTE4OTIgNDQuMTk0NTk0NTk0NTk0NTkgMzcuNzk4OTE4OTE4OTE4OTIgNDQuOTk4OTE4OTE4OTE4OTJRMzcuNzk4OTE4OTE4OTE4OTIgNDUuNzc3Mjk3Mjk3Mjk3Mjk1IDM4LjMxNzgzNzgzNzgzNzg0IDQ2LjI1NzI5NzI5NzI5NzNRMzguODM2NzU2NzU2NzU2NzU2IDQ2LjczNzI5NzI5NzI5NzI5NiAzOS43OTY3NTY3NTY3NTY3NiA0Ni43MzcyOTcyOTcyOTcyOTZRNDAuNDE5NDU5NDU5NDU5NDYgNDYuNzM3Mjk3Mjk3Mjk3Mjk2IDQwLjg5OTQ1OTQ1OTQ1OTQ2NCA0Ni41MTY3NTY3NTY3NTY3NTZRNDEuMzc5NDU5NDU5NDU5NDYgNDYuMjk2MjE2MjE2MjE2MjE2IDQxLjY5MDgxMDgxMDgxMDgyIDQ1Ljc1MTM1MTM1MTM1MTM0NlE0Mi4wMDIxNjIxNjIxNjIxNjUgNDUuMjA2NDg2NDg2NDg2NDggNDIuMDU0MDU0MDU0MDU0MDU2IDQ0LjI0NjQ4NjQ4NjQ4NjQ4TDQzLjE0Mzc4Mzc4Mzc4Mzc4IDQ1LjI4NDMyNDMyNDMyNDMyNFE0My4wMTQwNTQwNTQwNTQwNiA0Ni43NjMyNDMyNDMyNDMyNCA0Mi40MzAyNzAyNzAyNzAyNyA0Ny43ODgxMDgxMDgxMDgxMDVRNDEuODQ2NDg2NDg2NDg2NDg0IDQ4LjgxMjk3Mjk3Mjk3Mjk3IDQwLjgyMTYyMTYyMTYyMTYyIDQ5LjM1NzgzNzgzNzgzNzgzNVEzOS43OTY3NTY3NTY3NTY3NiA0OS45MDI3MDI3MDI3MDI3MDUgMzguMjkxODkxODkxODkxODkgNDkuOTAyNzAyNzAyNzAyNzA1WiIgZmlsbD0iI0Y1RjdGRiIvPjwvc3ZnPg=="
}
function ProjectBubbles({vi}:{vi:boolean}){
 const field=useRef<HTMLDivElement>(null)
 const [group,filter]=useState('All')
 const [active,choose]=useState<number|null>(null)
 const samples=group==='All'?projects:projects.filter(p=>p.group===group)
 const drag=useRef(false)
 const label=(i:number)=>samples[i].name
 useEffect(()=>{
  const host=field.current!
  const nodes=Array.from(host.querySelectorAll('button')).map((el,i)=>({
   el,x:0,y:0,r:0,vx:0,vy:0,angle:Math.random()*Math.PI*2,speed:14+Math.random()*9,phase:Math.random()*6.28,
   weight:samples[i].weight
  }))
  let width=0,height=0,frame=0,last=0,time=0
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
     const impulse=Math.max(0,(a.vx-b.vx)*nx+(a.vy-b.vy)*ny)*1.75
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
   const unit=Math.min(88,w*.24,Math.sqrt(w*h*.48/(Math.PI*nodes.reduce((sum,n)=>sum+n.weight**2,0))))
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
   time+=dt
   const rate=(media.matches ? .22 : 1)*Math.min(1,.55+width/2000)
   for(const n of nodes){
    if(held?.node===n)continue
    const speed=Math.hypot(n.vx,n.vy)
    if(speed>.01)n.angle=Math.atan2(n.vy,n.vx)
    n.angle+=dt*rate*(.48*Math.sin(time*.71+n.phase)+.27*Math.cos(time*1.23+n.phase*3))
    const v=Math.min(27,Math.max(7,speed+(n.speed-speed)*Math.min(1,dt*2)))
    n.vx=Math.cos(n.angle)*v;n.vy=Math.sin(n.angle)*v
    n.x+=n.vx*dt*rate;n.y+=n.vy*dt*rate
   }
   paint();frame=requestAnimationFrame(tick)
  }
  function sync(){
   cancelAnimationFrame(frame)
   if(!document.hidden){last=performance.now();frame=requestAnimationFrame(tick)}
  }
  const media=matchMedia('(prefers-reduced-motion: reduce)')
  const observer=new ResizeObserver(resize)
  function down(e:PointerEvent){
   if(held||e.button!==0)return
   const node=nodes.find(n=>n.el.contains(e.target as Node))
   if(!node)return
   drag.current=false;node.el.setPointerCapture(e.pointerId)
   node.vx=node.vy=0
   held={node,id:e.pointerId,dx:node.x-e.clientX,dy:node.y-e.clientY}
  }
  function move(e:PointerEvent){
   if(!held||held.id!==e.pointerId)return
   if(Math.hypot(held.node.x-e.clientX-held.dx,held.node.y-e.clientY-held.dy)>4)drag.current=true
   held.node.x=e.clientX+held.dx;held.node.y=e.clientY+held.dy
   paint(12)
  }
  function release(e:PointerEvent){if(held?.id===e.pointerId)held=null}
  resize();observer.observe(host);sync()
  document.addEventListener('visibilitychange',sync)
  window.addEventListener('pageshow',sync)

  host.addEventListener('pointerdown',down)
  host.addEventListener('pointermove',move)
  host.addEventListener('lostpointercapture',release)
  host.addEventListener('pointerup',release)
  host.addEventListener('pointercancel',release)
  return ()=>{
   cancelAnimationFrame(frame);observer.disconnect()
   document.removeEventListener('visibilitychange',sync)
   window.removeEventListener('pageshow',sync)

   host.removeEventListener('pointerdown',down)
   host.removeEventListener('pointermove',move)
   host.removeEventListener('lostpointercapture',release)
   host.removeEventListener('pointerup',release)
   host.removeEventListener('pointercancel',release)
  }
 },[group])
 return <section id="work" className="wrap blockSection">
 <div className="sectionTitle"><h2>{vi?'Dự án tham gia':'Project ecosystem'}<span>.</span></h2>
</div>
 <div className="filters">{Object.keys(groups).map(key=><button key={key} aria-pressed={group===key} onClick={()=>{choose(null);filter(key)}}>{vi?groups[key]:key}</button>)}</div>
 {active!==null&&<ProjectDetails item={samples[active]} vi={vi} onDismiss={()=>choose(null)}/>}
 <div className="bubblePanel">
 <div className="bubbleField" ref={field}>
 {samples.map(({name,color},i)=><button key={name} aria-haspopup="dialog" aria-pressed={active===i} aria-label={label(i)} style={{color}} onClick={e=>{if(!e.detail||!drag.current)choose(i)}}>
 <img draggable={false} alt="" src={logos[name]}/>
 <b className={label(i).includes(' ')?'twoLines':label(i).length>7?'longName':''}>{label(i).replace(' ','\n')}</b>
 </button>)}
 </div>
 </div>
 <style>{`
 .bubblePanel{border:1px solid #29292d;border-radius:20px;background:#0e0e11;overflow:hidden}
 .bubbleField{height:clamp(450px,43vw,540px);position:relative;overflow:hidden;background:radial-gradient(ellipse at 46% 60%,#200d15,transparent 70%),#09090c;isolation:isolate}
 .bubbleField button{position:absolute;top:0;left:0;width:0;height:0;overflow:hidden;will-change:transform;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:0;container-type:inline-size;border-radius:50%;cursor:grab;touch-action:none;user-select:none;transition:box-shadow .25s;box-shadow:inset 0 0 5px currentColor,inset 0 0 24px color-mix(in srgb,currentColor 50%,transparent),0 3px 10px #0009;background:radial-gradient(ellipse at 33% 12%,#ffffff38,transparent 19%),radial-gradient(circle at 50% 45%,#0a0a10 7%,color-mix(in srgb,currentColor 17%,#08080b) 55%,currentColor 82%)}
 .bubbleField button:is(:hover,:focus-visible,[aria-pressed=true]){outline:1px solid currentColor;outline-offset:3px;box-shadow:inset 0 0 18px currentColor,0 0 24px color-mix(in srgb,currentColor 35%,transparent)}
 .bubbleField button:active{cursor:grabbing;z-index:2}
 .bubbleField svg,.bubbleField img{width:39%;height:39%;object-fit:contain;border-radius:22%;pointer-events:none;margin-bottom:5cqi}
 .bubbleField b{font:700 min(25px,15cqi) var(--display);line-height:1.1;color:#fff;letter-spacing:-.025em;pointer-events:none}
 .bubbleField b.twoLines{font-size:min(21px,14cqi);white-space:pre-line;text-align:center;line-height:1.04}
 .bubbleField button:has(.twoLines) :is(svg,img){width:32%;height:32%;margin-bottom:3cqi}
 .bubbleField button[aria-label="RocX"] img{border-radius:50%}
 .bubbleField b.longName{font-size:min(23px,13cqi)}
 @media(max-width:540px){.bubbleField{height:530px}}
 `}</style></section>
}

const pianoCover = "data:image/webp;base64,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"
