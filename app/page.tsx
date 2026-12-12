'use client'
import {useEffect,useState,useRef} from 'react'
import {Compass,Cloud,Globe,Waypoints,Zap,Flame,Gem,Waves,Orbit,Hexagon,Triangle,Diamond,Aperture,Atom,Box,Infinity as Loop,ArrowDown,ArrowUpRight,ArrowUp,Menu,X,MapPin,Layers,AudioLines,Blocks,ScanSearch,BookOpen} from 'lucide-react'
import {motion,MotionConfig} from 'framer-motion'
import {portrait} from './portrait'
import Core from './Core'

const gh='https://github.com/vuvantuan1306', linked='https://www.linkedin.com/in/vuvantuan1306/'
function Brand(){return <a href="#home" className="brand flex items-center gap-2"><span className="relative block shrink-0 rounded-full bg-black p-[2px] border border-[#ff4356] shadow-[0_0_16px_#ff243633] size-10 md:size-12 max-[360px]:size-8"><span className="block overflow-hidden rounded-full size-full"><img src={portrait} alt="" width="48" height="48" style={{transform:'scale(1.55)',transformOrigin:'50% 34%'}}/></span></span>vuvantuan1306</a>}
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
 <div className="channels">{links.map(([name,url,tint,icon])=>
 <a key={name} href={url} target="_blank" rel="noopener noreferrer" style={{'--tint':tint} as React.CSSProperties}>
 <i aria-hidden="true">{icon}</i><b>{name}</b><ArrowUpRight size={16} aria-hidden="true"/>
 </a>)}</div>
 <style>{`
 #contact.wrap{display:block;padding:48px 0 58px}
 #contact.wrap h2{font-size:clamp(32px,3.2vw,44px);margin-bottom:30px}
 .channels{display:grid;grid-template-columns:repeat(5,1fr);gap:clamp(12px,1.5vw,22px)}
 #contact .channels a{position:relative;display:flex;flex-direction:column;justify-content:center;gap:17px;min-height:156px;transform:perspective(650px) rotateX(6deg);transform-style:preserve-3d;border-radius:20px;border:1px solid #ffffff21;background:radial-gradient(ellipse at 50% 28%,color-mix(in srgb,var(--tint) 14%,transparent),transparent 75%),linear-gradient(155deg,#1b1b22,#0d0d11);box-shadow:0 5px #232329,0 6px #ffffff24,0 16px 24px #0006,inset 0 1px #ffffff16}
 #contact .channels i{display:grid;place-items:center;transform:translateZ(24px);width:62px;height:62px;border-radius:18px;background:linear-gradient(145deg,color-mix(in srgb,var(--tint) 34%,#16161b),#0e0e12 90%);border:1px solid color-mix(in srgb,var(--tint) 50%,transparent);box-shadow:inset 0 2px 1px #ffffff40,0 5px 0 color-mix(in srgb,var(--tint) 24%,#08080b),0 11px 18px #0009}
 #contact .channels i svg{width:33px;height:33px;color:var(--tint);filter:drop-shadow(0 2px 2px #0008)}
 #contact .channels a>svg{position:absolute;right:13px;top:13px;color:#858590}
 #contact .channels a:is(:hover,:focus-visible){transform:perspective(650px) translateY(-7px) rotateX(-5deg) rotateY(6deg);border-color:var(--tint);color:white}
 #contact .channels a:is(:hover,:focus-visible)>svg{color:var(--tint)}
 @media(max-width:720px){
 .channels{grid-template-columns:repeat(6,1fr);row-gap:20px}
 #contact .channels a{grid-column:span 2;min-height:116px;font-size:12px;gap:13px;border-radius:15px}
 #contact .channels a:nth-child(n+4){grid-column:span 3}
 #contact .channels i{width:45px;height:45px;border-radius:13px}
 #contact .channels i svg{width:25px;height:25px}
 #contact .channels a>svg{display:none}
 }
 @media(prefers-reduced-motion:reduce){#contact .channels a:is(:hover,:focus-visible){transform:perspective(650px) rotateX(6deg)}}
 `}</style></section>
}
export default function Home(){
 const [vi,lang]=useState(false),[open,toggle]=useState(false),[active,select]=useState('home')
 const tr=(en:string,vn:string)=>vi?vn:en
 useEffect(()=>{lang(localStorage.getItem('lang')==='vi')
 const update=()=>select(['about','work','contact','home'].find(id=>document.getElementById(id)!.getBoundingClientRect().top<innerHeight*.45)||'home')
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
 <div className="actions flex items-center"><a className="primary" href="#work">{tr('Explore projects','Xem dự án')}<ArrowDown size={18}/></a></div>
 </motion.div>
 <div className="art"><div className="gridlines"/><Core/><small><Layers size={14}/> CRIMSON CORE <span>/</span> 01</small></div>
 </section>
 <Social vi={vi}/>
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
 </main>
 <footer className="wrap flex justify-between items-center"><Brand/><a href="#home">{tr('Back to top','Về đầu trang')} <ArrowUp size={16}/></a></footer></MotionConfig>
}

const logos:Record<string,string>={
 "ARC": "data:image/png;base64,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",
 "Dlicom": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iMjUiIHZpZXdCb3g9IjAgMCA0MCAyNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8bWFzayBpZD0ibG9nb19tYXNrMCIgc3R5bGU9Im1hc2stdHlwZTpsdW1pbmFuY2UiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjAiIHk9IjAiIHdpZHRoPSI0MCIgaGVpZ2h0PSIyNSI+CiAgICA8cGF0aCBkPSJNNDAgMEgwVjI0Ljk2SDQwVjBaIiBmaWxsPSJ3aGl0ZSIgLz4KICA8L21hc2s+CiAgPGcgbWFzaz0idXJsKCNsb2dvX21hc2swKSI+CiAgICA8cGF0aAogICAgICBkPSJNMzkuMzg4NCAyLjAzMTg0QzQwLjQwNDMgMS41NjM5NCA0MC4wODAyIDAgMzguOTY3IDBIMTkuOTE5OUMxNC40MTYzIDAgOS43ODY5OSAzLjg1OTY4IDguNDQ0MTIgOS4wOTM4OEg4LjQ1NjY5QzguMjk0NzQgOS43MTA3MSA4LjE3NjggMTAuMzQ1NCA4LjEwOTE5IDEwLjk5NjJDOC4wNjk4OCAxMS4zOTkzIDguMDQ5NDQgMTEuODA3MyA4LjA0OTQ0IDEyLjIyMThWMTIuNjQ0M0M4LjA4MjQ2IDEzLjg3NjQgOC4yOTAwMiAxNS4wNjMxIDguNjUwMTIgMTYuMTgwM0wxMS42NjYxIDE0Ljc5MTFMMTQuMTU5OSAxMy42NDMzTDEzLjAxNTIgMTIuNDY0NkwxOS45OTIxIDUuMjgxMTVMMjMuODAyMyA5LjIwMzk3TDI1LjUyMDkgOC40MTIyOUwzMC4zNTkzIDYuMTg0NTVMMzkuMzg2OSAyLjAyODZMMzkuMzg4NCAyLjAzMTg0WiIKICAgICAgZmlsbD0id2hpdGUiIC8+CiAgICA8cGF0aCBkPSJNMTkuOTkwMyA4LjAyNjg2TDE1LjY4MTkgMTIuNDYyOUwxNi4wMDEgMTIuNzkzMkwyMS45NTU5IDEwLjA1MjJMMTkuOTkwMyA4LjAyNjg2WiIgZmlsbD0id2hpdGUiIC8+CiAgICA8cGF0aAogICAgICBkPSJNMC42MTE5MzEgMjIuOTI4MUMtMC40MDM4NzMgMjMuMzk2MSAtMC4wNzk5NDgzIDI0Ljk2IDEuMDMzMzUgMjQuOTZIMjAuMDgwNUMyNS41ODU2IDI0Ljk2IDMwLjIxNSAyMS4xMDAzIDMxLjU1NjMgMTUuODY2MUgzMS41NDM2QzMxLjcwNTYgMTUuMjQ5MiAzMS44MjM2IDE0LjYxNDYgMzEuODkxMSAxMy45NjM4QzMxLjkzMDUgMTMuNTYwNyAzMS45NTA4IDEzLjE1MjcgMzEuOTUwOCAxMi43MzgyVjEyLjMxNTdDMzEuOTE3OCAxMS4wODM2IDMxLjcxMDQgOS44OTY5IDMxLjM1MDIgOC43Nzk3OUwyOC4zMzQyIDEwLjE2ODlMMjUuODQwNCAxMS4zMTY3TDI2Ljk4NSAxMi40OTU0TDIwLjAwODIgMTkuNjc4OEwxNi4xOTggMTUuNzU2TDE0LjQ3OTQgMTYuNTQ3N0w5LjY0MDk1IDE4Ljc3NTRMMC42MTE5MzEgMjIuOTI4MVoiCiAgICAgIGZpbGw9IndoaXRlIiAvPgogICAgPHBhdGggZD0iTTIwLjAwNjkgMTYuOTI3NEwyNC4zMTU1IDEyLjQ5MTRMMjMuOTk0NyAxMi4xNjExTDE4LjA0MTQgMTQuOTAyMUwyMC4wMDY5IDE2LjkyNzRaIiBmaWxsPSJ3aGl0ZSIgLz4KICAgIDxwYXRoIGQ9Ik0xOS45OTA0IDguMDMyNzFMMTUuNjgxOSAxMi40Njg4TDE5Ljk5MDQgMTYuOTA0OUwyNC4yOTkgMTIuNDY4OEwxOS45OTA0IDguMDMyNzFaIiBmaWxsPSJ3aGl0ZSIgLz4KICA8L2c+Cjwvc3ZnPg==",
 "AllScale": "data:image/png;base64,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",
 "Berachain": "data:image/png;base64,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",
 "Deca": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PHBhdGggZD0iTTQxLjQ5IDIuNzhMNTYuODUgMTMuOTRMNjIuNzIgMzIuMDBMNTYuODUgNTAuMDZMNDEuNDkgNjEuMjJMMjIuNTEgNjEuMjJMNy4xNSA1MC4wNkwxLjI4IDMyLjAwTDcuMTUgMTMuOTRMMjIuNTEgMi43OFoiIGZpbGw9IiMxQTNGQzAiLz48cGF0aCBkPSJNMzIuMDAgMzIuMDBMNDAuNTQgNS43MUw1NC4zNyAxNS43NVoiIGZpbGw9IiMyQTUyRDQiLz48cGF0aCBkPSJNMzIuMDAgMzIuMDBMNTQuMzcgMTUuNzVMNTkuNjUgMzIuMDBaIiBmaWxsPSIjMUEzRkMwIi8+PHBhdGggZD0iTTMyLjAwIDMyLjAwTDU5LjY1IDMyLjAwTDU0LjM3IDQ4LjI1WiIgZmlsbD0iIzJBNTJENCIvPjxwYXRoIGQ9Ik0zMi4wMCAzMi4wMEw1NC4zNyA0OC4yNUw0MC41NCA1OC4yOVoiIGZpbGw9IiMxQTNGQzAiLz48cGF0aCBkPSJNMzIuMDAgMzIuMDBMNDAuNTQgNTguMjlMMjMuNDYgNTguMjlaIiBmaWxsPSIjMkE1MkQ0Ii8+PHBhdGggZD0iTTMyLjAwIDMyLjAwTDIzLjQ2IDU4LjI5TDkuNjMgNDguMjVaIiBmaWxsPSIjMUEzRkMwIi8+PHBhdGggZD0iTTMyLjAwIDMyLjAwTDkuNjMgNDguMjVMNC4zNSAzMi4wMFoiIGZpbGw9IiMyQTUyRDQiLz48cGF0aCBkPSJNMzIuMDAgMzIuMDBMNC4zNSAzMi4wMEw5LjYzIDE1Ljc1WiIgZmlsbD0iIzFBM0ZDMCIvPjxwYXRoIGQ9Ik0zMi4wMCAzMi4wMEw5LjYzIDE1Ljc1TDIzLjQ2IDUuNzFaIiBmaWxsPSIjMkE1MkQ0Ii8+PHBhdGggZD0iTTMyLjAwIDMyLjAwTDIzLjQ2IDUuNzFMNDAuNTQgNS43MVoiIGZpbGw9IiMxQTNGQzAiLz48cGF0aCBkPSJNMjIuMjE4Mzc4Mzc4Mzc4MzggMzEuMjk5NDU5NDU5NDU5NDZRMjAuNzEzNTEzNTEzNTEzNTEgMzEuMjk5NDU5NDU5NDU5NDYgMTkuNDgxMDgxMDgxMDgxMDggMzAuNzU0NTk0NTk0NTk0NTkzUTE4LjI0ODY0ODY0ODY0ODY0NyAzMC4yMDk3Mjk3Mjk3Mjk3MyAxNy4zNTM1MTM1MTM1MTM1MTIgMjkuMjM2NzU2NzU2NzU2NzZRMTYuNDU4Mzc4Mzc4Mzc4Mzc3IDI4LjI2Mzc4Mzc4Mzc4Mzc4NiAxNS45NzgzNzgzNzgzNzgzNzcgMjYuOTQwNTQwNTQwNTQwNTQyUTE1LjQ5ODM3ODM3ODM3ODM3OCAyNS42MTcyOTcyOTcyOTczIDE1LjQ5ODM3ODM3ODM3ODM3OCAyNC4wNjA1NDA1NDA1NDA1NDNWMjMuNDM3ODM3ODM3ODM3ODRRMTUuNDk4Mzc4Mzc4Mzc4Mzc4IDIxLjg4MTA4MTA4MTA4MTA4NSAxNS45NTI0MzI0MzI0MzI0MzEgMjAuNTQ0ODY0ODY0ODY0ODdRMTYuNDA2NDg2NDg2NDg2NDg2IDE5LjIwODY0ODY0ODY0ODY1IDE3LjI2MjcwMjcwMjcwMjcwNCAxOC4yMDk3Mjk3Mjk3Mjk3M1ExOC4xMTg5MTg5MTg5MTg5MiAxNy4yMTA4MTA4MTA4MTA4MTMgMTkuMzM4Mzc4Mzc4Mzc4MzggMTYuNjUyOTcyOTcyOTcyOTc1UTIwLjU1NzgzNzgzNzgzNzgzNyAxNi4wOTUxMzUxMzUxMzUxMzggMjIuMDYyNzAyNzAyNzAyNyAxNi4wOTUxMzUxMzUxMzUxMzhRMjMuODAxMDgxMDgxMDgxMDggMTYuMDk1MTM1MTM1MTM1MTM4IDI1LjAzMzUxMzUxMzUxMzUxMiAxNi44NjA1NDA1NDA1NDA1NFEyNi4yNjU5NDU5NDU5NDU5NDQgMTcuNjI1OTQ1OTQ1OTQ1OTQ3IDI2LjkyNzU2NzU2NzU2NzU2NCAxOS4wNzg5MTg5MTg5MTg5MjNRMjcuNTg5MTg5MTg5MTg5MTg4IDIwLjUzMTg5MTg5MTg5MTg5NSAyNy42NDEwODEwODEwODEwODMgMjIuNjA3NTY3NTY3NTY3NTdMMjYuNTUxMzUxMzUxMzUxMzUgMjEuODAzMjQzMjQzMjQzMjQ0VjExLjg5MTg5MTg5MTg5MTg5NUgzMS4yNzM1MTM1MTM1MTM1MTRWMzAuODMyNDMyNDMyNDMyNDM0SDI3LjUzNzI5NzI5NzI5NzI5N1YyNS4wMjA1NDA1NDA1NDA1NDRIMjguMDU2MjE2MjE2MjE2MjE0UTI4LjAwNDMyNDMyNDMyNDMyMyAyNi45NDA1NDA1NDA1NDA1NDIgMjcuMjc3ODM3ODM3ODM3ODM2IDI4LjM1NDU5NDU5NDU5NDU5NVEyNi41NTEzNTEzNTEzNTEzNSAyOS43Njg2NDg2NDg2NDg2NSAyNS4yNjcwMjcwMjcwMjcwMjcgMzAuNTM0MDU0MDU0MDU0MDUzUTIzLjk4MjcwMjcwMjcwMjcwMyAzMS4yOTk0NTk0NTk0NTk0NiAyMi4yMTgzNzgzNzgzNzgzOCAzMS4yOTk0NTk0NTk0NTk0NlpNMjMuNDg5NzI5NzI5NzI5NzMgMjcuNDA3NTY3NTY3NTY3NTdRMjQuMzQ1OTQ1OTQ1OTQ1OTQ2IDI3LjQwNzU2NzU2NzU2NzU3IDI1LjA1OTQ1OTQ1OTQ1OTQ2IDI3LjAxODM3ODM3ODM3ODM4UTI1Ljc3Mjk3Mjk3Mjk3Mjk3MyAyNi42MjkxODkxODkxODkxOSAyNi4yMTQwNTQwNTQwNTQwNTMgMjUuODc2NzU2NzU2NzU2NzZRMjYuNjU1MTM1MTM1MTM1MTMzIDI1LjEyNDMyNDMyNDMyNDMyNyAyNi42NTUxMzUxMzUxMzUxMzMgMjQuMDYwNTQwNTQwNTQwNTQzVjIzLjE3ODM3ODM3ODM3ODM4UTI2LjY1NTEzNTEzNTEzNTEzMyAyMi4xNDA1NDA1NDA1NDA1NCAyNi4yMDEwODEwODEwODEwNzggMjEuNDRRMjUuNzQ3MDI3MDI3MDI3MDI3IDIwLjczOTQ1OTQ1OTQ1OTQ2IDI1LjAzMzUxMzUxMzUxMzUxMiAyMC4zNjMyNDMyNDMyNDMyNDdRMjQuMzIgMTkuOTg3MDI3MDI3MDI3MDMgMjMuNDg5NzI5NzI5NzI5NzMgMTkuOTg3MDI3MDI3MDI3MDNRMjIuNTU1Njc1Njc1Njc1Njc2IDE5Ljk4NzAyNzAyNzAyNzAzIDIxLjgxNjIxNjIxNjIxNjIyIDIwLjQ2NzAyNzAyNzAyNzAzUTIxLjA3Njc1Njc1Njc1Njc1OCAyMC45NDcwMjcwMjcwMjcwMjYgMjAuNjQ4NjQ4NjQ4NjQ4NjUgMjEuNzkwMjcwMjcwMjcwMjdRMjAuMjIwNTQwNTQwNTQwNTQgMjIuNjMzNTEzNTEzNTEzNTEzIDIwLjIyMDU0MDU0MDU0MDU0IDIzLjc0OTE4OTE4OTE4OTE5UTIwLjIyMDU0MDU0MDU0MDU0IDI0Ljg2NDg2NDg2NDg2NDg2NyAyMC42NDg2NDg2NDg2NDg2NSAyNS42ODIxNjIxNjIxNjIxNjVRMjEuMDc2NzU2NzU2NzU2NzU4IDI2LjQ5OTQ1OTQ1OTQ1OTQ2IDIxLjgxNjIxNjIxNjIxNjIyIDI2Ljk1MzUxMzUxMzUxMzUxNFEyMi41NTU2NzU2NzU2NzU2NzYgMjcuNDA3NTY3NTY3NTY3NTcgMjMuNDg5NzI5NzI5NzI5NzMgMjcuNDA3NTY3NTY3NTY3NTdaTTQxLjQxODM3ODM3ODM3ODM4IDMxLjM1MTM1MTM1MTM1MTM1NFEzOS42MDIxNjIxNjIxNjIxNiAzMS4zNTEzNTEzNTEzNTEzNTQgMzguMjAxMDgxMDgxMDgxMDggMzAuNzI4NjQ4NjQ4NjQ4NjVRMzYuOCAzMC4xMDU5NDU5NDU5NDU5NDggMzUuODM5OTk5OTk5OTk5OTk2IDI5LjA0MjE2MjE2MjE2MjE2NFEzNC44Nzk5OTk5OTk5OTk5OTUgMjcuOTc4Mzc4Mzc4Mzc4MzggMzQuMzc0MDU0MDU0MDU0MDUgMjYuNjU1MTM1MTM1MTM1MTM2UTMzLjg2ODEwODEwODEwODEgMjUuMzMxODkxODkxODkxODkyIDMzLjg2ODEwODEwODEwODEgMjMuOTMwODEwODEwODEwODFWMjMuNDExODkxODkxODkxODk0UTMzLjg2ODEwODEwODEwODEgMjEuOTU4OTE4OTE4OTE4OTIgMzQuMzc0MDU0MDU0MDU0MDUgMjAuNjIyNzAyNzAyNzAyNzAzUTM0Ljg3OTk5OTk5OTk5OTk5NSAxOS4yODY0ODY0ODY0ODY0OSAzNS44MjcwMjcwMjcwMjcwMiAxOC4yNDg2NDg2NDg2NDg2NVEzNi43NzQwNTQwNTQwNTQwNSAxNy4yMTA4MTA4MTA4MTA4MTMgMzguMTQ5MTg5MTg5MTg5MTkgMTYuNjAxMDgxMDgxMDgxMDg0UTM5LjUyNDMyNDMyNDMyNDMyIDE1Ljk5MTM1MTM1MTM1MTM1MyA0MS4yNjI3MDI3MDI3MDI3IDE1Ljk5MTM1MTM1MTM1MTM1M1E0My41NzE4OTE4OTE4OTE4OSAxNS45OTEzNTEzNTEzNTEzNTMgNDUuMTgwNTQwNTQwNTQwNTM0IDE3LjAyOTE4OTE4OTE4OTE5M1E0Ni43ODkxODkxODkxODkxOSAxOC4wNjcwMjcwMjcwMjcwMyA0Ny42NDU0MDU0MDU0MDU0IDE5Ljc2NjQ4NjQ4NjQ4NjQ5UTQ4LjUwMTYyMTYyMTYyMTYyIDIxLjQ2NTk0NTk0NTk0NTk0NyA0OC41MDE2MjE2MjE2MjE2MiAyMy40NjM3ODM3ODM3ODM3ODZWMjQuOTY4NjQ4NjQ4NjQ4NjVIMzUuODM5OTk5OTk5OTk5OTk2VjIyLjQyNTk0NTk0NTk0NTk0OEg0NS43NzcyOTcyOTcyOTcyOTVMNDQuMTQyNzAyNzAyNzAyNyAyMy41Njc1Njc1Njc1Njc1N1E0NC4xNDI3MDI3MDI3MDI3IDIyLjM0ODEwODEwODEwODEwNyA0My44MTgzNzgzNzgzNzgzNyAyMS41MDQ4NjQ4NjQ4NjQ4NjRRNDMuNDk0MDU0MDU0MDU0MDUgMjAuNjYxNjIxNjIxNjIxNjI0IDQyLjg1ODM3ODM3ODM3ODM3NiAyMC4yMjA1NDA1NDA1NDA1NFE0Mi4yMjI3MDI3MDI3MDI3IDE5Ljc3OTQ1OTQ1OTQ1OTQ2IDQxLjI2MjcwMjcwMjcwMjcgMTkuNzc5NDU5NDU5NDU5NDZRNDAuMzI4NjQ4NjQ4NjQ4NjQ1IDE5Ljc3OTQ1OTQ1OTQ1OTQ2IDM5LjY0MTA4MTA4MTA4MTA4IDIwLjIwNzU2NzU2NzU2NzU3UTM4Ljk1MzUxMzUxMzUxMzUxIDIwLjYzNTY3NTY3NTY3NTY3OCAzOC41OTAyNzAyNzAyNzAyNyAyMS41MDQ4NjQ4NjQ4NjQ4NjdRMzguMjI3MDI3MDI3MDI3MDIgMjIuMzc0MDU0MDU0MDU0MDU2IDM4LjIyNzAyNzAyNzAyNzAyIDIzLjY5NzI5NzI5NzI5NzI5N1EzOC4yMjcwMjcwMjcwMjcwMiAyNC44OTA4MTA4MTA4MTA4MTIgMzguNTY0MzI0MzI0MzI0MzIgMjUuNzZRMzguOTAxNjIxNjIxNjIxNjE1IDI2LjYyOTE4OTE4OTE4OTE5IDM5LjYwMjE2MjE2MjE2MjE2IDI3LjA5NjIxNjIxNjIxNjIyUTQwLjMwMjcwMjcwMjcwMjcgMjcuNTYzMjQzMjQzMjQzMjQ2IDQxLjQxODM3ODM3ODM3ODM4IDI3LjU2MzI0MzI0MzI0MzI0NlE0Mi40MDQzMjQzMjQzMjQzMiAyNy41NjMyNDMyNDMyNDMyNDYgNDMuMDM5OTk5OTk5OTk5OTkgMjcuMjI1OTQ1OTQ1OTQ1OTVRNDMuNjc1Njc1Njc1Njc1NjcgMjYuODg4NjQ4NjQ4NjQ4NjUgNDMuOTM1MTM1MTM1MTM1MTM0IDI2LjMxNzgzNzgzNzgzNzg0SDQ4LjI0MjE2MjE2MjE2MjE2UTQ3LjkzMDgxMDgxMDgxMDgxIDI3Ljc3MDgxMDgxMDgxMDgxIDQ3LjAwOTcyOTcyOTcyOTczIDI4LjkxMjQzMjQzMjQzMjQzMlE0Ni4wODg2NDg2NDg2NDg2NCAzMC4wNTQwNTQwNTQwNTQwNTYgNDQuNjc0NTk0NTk0NTk0NTk1IDMwLjcwMjcwMjcwMjcwMjcwNVE0My4yNjA1NDA1NDA1NDA1NCAzMS4zNTEzNTEzNTEzNTEzNTQgNDEuNDE4Mzc4Mzc4Mzc4MzggMzEuMzUxMzUxMzUxMzUxMzU0WiIgZmlsbD0iI0Y1RjdGRiIvPjxwYXRoIGQ9Ik0yNC44MDAwMDAwMDAwMDAwMDQgNTAuMDU4Mzc4Mzc4Mzc4MzhRMjIuOTMxODkxODkxODkxODk0IDUwLjA1ODM3ODM3ODM3ODM4IDIxLjU1Njc1Njc1Njc1Njc2IDQ5LjQ0ODY0ODY0ODY0ODY1UTIwLjE4MTYyMTYyMTYyMTYyMyA0OC44Mzg5MTg5MTg5MTg5MiAxOS4yNjA1NDA1NDA1NDA1NDMgNDcuODAxMDgxMDgxMDgxMDhRMTguMzM5NDU5NDU5NDU5NDYyIDQ2Ljc2MzI0MzI0MzI0MzI0IDE3Ljg4NTQwNTQwNTQwNTQwNyA0NS40NFExNy40MzEzNTEzNTEzNTEzNTYgNDQuMTE2NzU2NzU2NzU2NzYgMTcuNDMxMzUxMzUxMzUxMzU2IDQyLjY4OTcyOTcyOTcyOTczVjQyLjE3MDgxMDgxMDgxMDgwNlExNy40MzEzNTEzNTEzNTEzNTYgNDAuNjY1OTQ1OTQ1OTQ1OTQgMTcuOTExMzUxMzUxMzUxMzU3IDM5LjMxNjc1Njc1Njc1Njc2UTE4LjM5MTM1MTM1MTM1MTM1NCAzNy45Njc1Njc1Njc1Njc1NyAxOS4zMjU0MDU0MDU0MDU0MSAzNi45Mjk3Mjk3Mjk3Mjk3M1EyMC4yNTk0NTk0NTk0NTk0NjQgMzUuODkxODkxODkxODkxODkgMjEuNjM0NTk0NTk0NTk0NiAzNS4yOTUxMzUxMzUxMzUxM1EyMy4wMDk3Mjk3Mjk3Mjk3MzUgMzQuNjk4Mzc4Mzc4Mzc4MzggMjQuODAwMDAwMDAwMDAwMDA0IDM0LjY5ODM3ODM3ODM3ODM4UTI2Ljc3MTg5MTg5MTg5MTg5NCAzNC42OTgzNzgzNzgzNzgzOCAyOC4yNzY3NTY3NTY3NTY3NiAzNS40NzY3NTY3NTY3NTY3NlEyOS43ODE2MjE2MjE2MjE2MjUgMzYuMjU1MTM1MTM1MTM1MTM0IDMwLjY3Njc1Njc1Njc1Njc2IDM3LjYxNzI5NzI5NzI5NzNRMzEuNTcxODkxODkxODkxODk0IDM4Ljk3OTQ1OTQ1OTQ1OTQ2IDMxLjY3NTY3NTY3NTY3NTY3NyA0MC43NDM3ODM3ODM3ODM3OEgyNy4wNTcyOTcyOTcyOTczUTI2Ljk3OTQ1OTQ1OTQ1OTQ2MyAzOS44ODc1Njc1Njc1Njc1NjUgMjYuNDIxNjIxNjIxNjIxNjI1IDM5LjI5MDgxMDgxMDgxMDgxUTI1Ljg2Mzc4Mzc4Mzc4Mzc4OCAzOC42OTQwNTQwNTQwNTQwNSAyNC44MDAwMDAwMDAwMDAwMDQgMzguNjk0MDU0MDU0MDU0MDVRMjMuODkxODkxODkxODkxODk1IDM4LjY5NDA1NDA1NDA1NDA1IDIzLjMwODEwODEwODEwODExIDM5LjE2MTA4MTA4MTA4MTA4UTIyLjcyNDMyNDMyNDMyNDMzIDM5LjYyODEwODEwODEwODExIDIyLjQzODkxODkxODkxODkyMiA0MC40NTgzNzgzNzgzNzgzOFEyMi4xNTM1MTM1MTM1MTM1MTYgNDEuMjg4NjQ4NjQ4NjQ4NjQ2IDIyLjE1MzUxMzUxMzUxMzUxNiA0Mi40MzAyNzAyNzAyNzAyN1EyMi4xNTM1MTM1MTM1MTM1MTYgNDMuNDk0MDU0MDU0MDU0MDU0IDIyLjQwMDAwMDAwMDAwMDAwMiA0NC4zMjQzMjQzMjQzMjQzMlEyMi42NDY0ODY0ODY0ODY0ODggNDUuMTU0NTk0NTk0NTk0NTkgMjMuMjMwMjcwMjcwMjcwMjc1IDQ1LjYwODY0ODY0ODY0ODY0NlEyMy44MTQwNTQwNTQwNTQwNTggNDYuMDYyNzAyNzAyNzAyNyAyNC44MDAwMDAwMDAwMDAwMDQgNDYuMDYyNzAyNzAyNzAyN1EyNS41MjY0ODY0ODY0ODY0OSA0Ni4wNjI3MDI3MDI3MDI3IDI2LjAxOTQ1OTQ1OTQ1OTQ2MiA0NS44MDMyNDMyNDMyNDMyNDRRMjYuNTEyNDMyNDMyNDMyNDMzIDQ1LjU0Mzc4Mzc4Mzc4Mzc4IDI2Ljc5NzgzNzgzNzgzNzg0IDQ1LjA2Mzc4Mzc4Mzc4Mzc4UTI3LjA4MzI0MzI0MzI0MzI0NiA0NC41ODM3ODM3ODM3ODM3OCAyNy4xNjEwODEwODEwODEwODYgNDMuOTM1MTM1MTM1MTM1MTM0SDMxLjc3OTQ1OTQ1OTQ1OTQ2UTMxLjY3NTY3NTY3NTY3NTY3NyA0NS43NTEzNTEzNTEzNTEzNSAzMC43NTQ1OTQ1OTQ1OTQ1OTcgNDcuMTI2NDg2NDg2NDg2NDg1UTI5LjgzMzUxMzUxMzUxMzUxNiA0OC41MDE2MjE2MjE2MjE2MjQgMjguMzAyNzAyNzAyNzAyNzAzIDQ5LjI4UTI2Ljc3MTg5MTg5MTg5MTg5NCA1MC4wNTgzNzgzNzgzNzgzOCAyNC44MDAwMDAwMDAwMDAwMDQgNTAuMDU4Mzc4Mzc4Mzc4MzhaTTQyLjgzMjQzMjQzMjQzMjQzNCA0OS41Mzk0NTk0NTk0NTk0NlY0NS4zMzYyMTYyMTYyMTYyMTVINDIuMDU0MDU0MDU0MDU0MDU2VjQwLjg0NzU2NzU2NzU2NzU2NlE0Mi4wNTQwNTQwNTQwNTQwNTYgMzkuODYxNjIxNjIxNjIxNjIgNDEuNiAzOS4zODE2MjE2MjE2MjE2MlE0MS4xNDU5NDU5NDU5NDU5NSAzOC45MDE2MjE2MjE2MjE2MiA0MC4xMDgxMDgxMDgxMDgxMSAzOC45MDE2MjE2MjE2MjE2MlEzOS42MTUxMzUxMzUxMzUxMzQgMzguOTAxNjIxNjIxNjIxNjIgMzguNjU1MTM1MTM1MTM1MTMgMzguOTI3NTY3NTY3NTY3NTY0UTM3LjY5NTEzNTEzNTEzNTEzIDM4Ljk1MzUxMzUxMzUxMzUxIDM2LjYzMTM1MTM1MTM1MTM1IDM5LjAwNTQwNTQwNTQwNTQwNVEzNS41Njc1Njc1Njc1Njc1NjUgMzkuMDU3Mjk3Mjk3Mjk3Mjk2IDM0LjY4NTQwNTQwNTQwNTQwNSAzOS4xMDkxODkxODkxODkxOVYzNS4xNjU0MDU0MDU0MDU0MVEzNS4zMDgxMDgxMDgxMDgxMSAzNS4xMTM1MTM1MTM1MTM1MSAzNi4xNjQzMjQzMjQzMjQzMjYgMzUuMDYxNjIxNjIxNjIxNjJRMzcuMDIwNTQwNTQwNTQwNTQgMzUuMDA5NzI5NzI5NzI5NzMgMzcuOTQxNjIxNjIxNjIxNjIgMzQuOTgzNzgzNzgzNzgzNzhRMzguODYyNzAyNzAyNzAyNzA1IDM0Ljk1NzgzNzgzNzgzNzgzNiAzOS42NDEwODEwODEwODEwOCAzNC45NTc4Mzc4Mzc4Mzc4MzZRNDEuODQ2NDg2NDg2NDg2NDg0IDM0Ljk1NzgzNzgzNzgzNzgzNiA0My4zOTAyNzAyNzAyNzAyNjQgMzUuNjA2NDg2NDg2NDg2NDlRNDQuOTM0MDU0MDU0MDU0MDUgMzYuMjU1MTM1MTM1MTM1MTM0IDQ1Ljc1MTM1MTM1MTM1MTM0NiAzNy41NTI0MzI0MzI0MzI0M1E0Ni41Njg2NDg2NDg2NDg2NSAzOC44NDk3Mjk3Mjk3Mjk3MyA0Ni41Njg2NDg2NDg2NDg2NSA0MC44NDc1Njc1Njc1Njc1NjZWNDkuNTM5NDU5NDU5NDU5NDZaTTM4LjI5MTg5MTg5MTg5MTg5IDQ5LjkwMjcwMjcwMjcwMjcwNVEzNi43ODcwMjcwMjcwMjcwMyA0OS45MDI3MDI3MDI3MDI3MDUgMzUuNjE5NDU5NDU5NDU5NDYgNDkuMzU3ODM3ODM3ODM3ODM1UTM0LjQ1MTg5MTg5MTg5MTg5IDQ4LjgxMjk3Mjk3Mjk3Mjk3IDMzLjc5MDI3MDI3MDI3MDI3IDQ3Ljc4ODEwODEwODEwODEwNVEzMy4xMjg2NDg2NDg2NDg2NSA0Ni43NjMyNDMyNDMyNDMyNCAzMy4xMjg2NDg2NDg2NDg2NSA0NS4zMzYyMTYyMTYyMTYyMTVRMzMuMTI4NjQ4NjQ4NjQ4NjUgNDMuNzI3NTY3NTY3NTY3NTcgMzMuOTg0ODY0ODY0ODY0ODYgNDIuNzI4NjQ4NjQ4NjQ4NjQ0UTM0Ljg0MTA4MTA4MTA4MTA4IDQxLjcyOTcyOTcyOTcyOTcyNiAzNi4zNDU5NDU5NDU5NDU5NCA0MS4yNjI3MDI3MDI3MDI3UTM3Ljg1MDgxMDgxMDgxMDgxIDQwLjc5NTY3NTY3NTY3NTY3NSAzOS43OTY3NTY3NTY3NTY3NiA0MC43OTU2NzU2NzU2NzU2NzVINDIuNTcyOTcyOTcyOTcyOThWNDMuMjM0NTk0NTk0NTk0NkgzOS43OTY3NTY3NTY3NTY3NlEzOC44MzY3NTY3NTY3NTY3NTYgNDMuMjM0NTk0NTk0NTk0NiAzOC4zMTc4Mzc4Mzc4Mzc4NCA0My43MTQ1OTQ1OTQ1OTQ1OTRRMzcuNzk4OTE4OTE4OTE4OTIgNDQuMTk0NTk0NTk0NTk0NTkgMzcuNzk4OTE4OTE4OTE4OTIgNDQuOTk4OTE4OTE4OTE4OTJRMzcuNzk4OTE4OTE4OTE4OTIgNDUuNzc3Mjk3Mjk3Mjk3Mjk1IDM4LjMxNzgzNzgzNzgzNzg0IDQ2LjI1NzI5NzI5NzI5NzNRMzguODM2NzU2NzU2NzU2NzU2IDQ2LjczNzI5NzI5NzI5NzI5NiAzOS43OTY3NTY3NTY3NTY3NiA0Ni43MzcyOTcyOTcyOTcyOTZRNDAuNDE5NDU5NDU5NDU5NDYgNDYuNzM3Mjk3Mjk3Mjk3Mjk2IDQwLjg5OTQ1OTQ1OTQ1OTQ2NCA0Ni41MTY3NTY3NTY3NTY3NTZRNDEuMzc5NDU5NDU5NDU5NDYgNDYuMjk2MjE2MjE2MjE2MjE2IDQxLjY5MDgxMDgxMDgxMDgyIDQ1Ljc1MTM1MTM1MTM1MTM0NlE0Mi4wMDIxNjIxNjIxNjIxNjUgNDUuMjA2NDg2NDg2NDg2NDggNDIuMDU0MDU0MDU0MDU0MDU2IDQ0LjI0NjQ4NjQ4NjQ4NjQ4TDQzLjE0Mzc4Mzc4Mzc4Mzc4IDQ1LjI4NDMyNDMyNDMyNDMyNFE0My4wMTQwNTQwNTQwNTQwNiA0Ni43NjMyNDMyNDMyNDMyNCA0Mi40MzAyNzAyNzAyNzAyNyA0Ny43ODgxMDgxMDgxMDgxMDVRNDEuODQ2NDg2NDg2NDg2NDg0IDQ4LjgxMjk3Mjk3Mjk3Mjk3IDQwLjgyMTYyMTYyMTYyMTYyIDQ5LjM1NzgzNzgzNzgzNzgzNVEzOS43OTY3NTY3NTY3NTY3NiA0OS45MDI3MDI3MDI3MDI3MDUgMzguMjkxODkxODkxODkxODkgNDkuOTAyNzAyNzAyNzAyNzA1WiIgZmlsbD0iI0Y1RjdGRiIvPjwvc3ZnPg=="
}
const names=['ARK','ARC','Dlicom','Alphio','AllScale','QMS','Berachain','Deca','Bullgem','Actum']
const samples=[Orbit,Hexagon,Aperture,Triangle,Atom,Diamond,Loop,Box,Compass,Cloud,Globe,Waypoints,Zap,Flame,Gem,Waves].map((Icon,i)=>({
 Icon,logo:logos[names[i]],name:names[i],weight:[1.48,1.53,1.03,1.04,1.13,.92,1.23,1.16,1.06,1.03,.68,.79,.72,.83,.68,.76][i],
 color:['#ff455c','#65dcdf','#faab54','#93aaff','#ea76cb','#87e6ad','#ff7862','#ac96ff','#7bcfff','#62dfbd','#dd91ff','#ff9261','#ffee87','#ff5265','#96aaff','#49ceee'][i]
}))
function ProjectBubbles({vi}:{vi:boolean}){
 const field=useRef<HTMLDivElement>(null)
 const [active,choose]=useState(0)
 const stopped=useRef(false)
 const label=(i:number)=>samples[i].name||((vi?'Mẫu ':'Demo ')+(i-9))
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
  function preference(){stopped.current=media.matches;sync()}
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

  host.addEventListener('pointerdown',down)
  host.addEventListener('pointermove',move)
  host.addEventListener('lostpointercapture',release)
  return ()=>{
   cancelAnimationFrame(frame);observer.disconnect();viewport.disconnect()
   media.removeEventListener('change',preference)

   host.removeEventListener('pointerdown',down)
   host.removeEventListener('pointermove',move)
   host.removeEventListener('lostpointercapture',release)
  }
 },[])
 return <section id="work" className="wrap blockSection">
 <div className="sectionTitle"><h2>{vi?'Dự án tham gia':'Project ecosystem'}<span>.</span></h2>
</div>
 <div className="bubblePanel">
 <div className="bubbleField" ref={field}>
 {samples.map(({Icon,logo,color},i)=><button key={i} aria-pressed={active===i} aria-label={label(i)} style={{color}} onClick={()=>choose(i)}>
 {logo?<img draggable={false} alt="" src={logo}/>:<Icon size="48%" strokeWidth={1.65}/>}
 <b className={label(i).length>7?'longName':''}>{label(i)}</b>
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
 .bubbleField b.longName{font-size:min(23px,13cqi)}
 @media(max-width:540px){.bubbleField{height:530px}}
 `}</style></section>
}
