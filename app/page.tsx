'use client'
import {useEffect,useState} from 'react'
import {ArrowDown,ArrowUpRight,ArrowUp,Menu,X,MapPin,Layers,AudioLines,Blocks,ScanSearch,BookOpen} from 'lucide-react'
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
 <section id="work" className="wrap blockSection">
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
