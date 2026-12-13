import {portrait} from './portrait'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/manrope'
import './style.css'

export const metadata = {
 metadataBase:new URL('https://vuvantuan1306.vercel.app'),alternates:{canonical:'/'},twitter:{card:'summary_large_image',creator:'@vuvantuan1306'},
 title: 'vuvantuan1306 — Web3 Content Creator & Community Builder',
 description: 'I create educational content, build engaged communities, and explore emerging opportunities across Web3, AI, and blockchain ecosystems.',
 icons: { icon: portrait },
 openGraph: {type:'website',siteName:'vuvantuan1306'}
}
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en"><body>{children}</body></html>
}
