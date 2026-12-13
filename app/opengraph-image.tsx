import { ImageResponse } from 'next/og'
import { portrait } from './portrait'
import sharp from 'sharp'
export const size={width:1200,height:630}
export const alt="vuvantuan1306 — Web3 Content Creator & Community Builder"
export default async function image(){
 const png=await sharp(Buffer.from(portrait.split(',')[1],'base64')).resize(560).png().toBuffer()
 return new ImageResponse(<div style={{display:'flex',alignItems:'center',justifyContent:'space-between',width:'100%',height:'100%',background:'linear-gradient(115deg,#09090b 40%,#480816)',color:'white',padding:68}}>
 <div style={{display:'flex',flexDirection:'column'}}>
 <div style={{display:'flex',fontSize:24,letterSpacing:4,color:'#ff8594'}}>HANOI  /  VIETNAM</div>
 <div style={{display:'flex',fontSize:78,fontWeight:700,letterSpacing:-4,marginTop:42}}>vuvantuan1306</div>
 <div style={{display:'flex',fontSize:39,color:'#ff455a',marginTop:20}}>Web3 Content Creator</div>
 <div style={{display:'flex',fontSize:39,color:'#ff455a'}}>&amp; Community Builder</div>
 </div>
 <div style={{display:'flex',width:408,height:408,borderRadius:204,border:'4px solid #ff455a',overflow:'hidden',background:'#34101b'}}><img width={400} height={400} src={'data:image/png;base64,'+png.toString('base64')}/></div>
 </div>,size)
}
