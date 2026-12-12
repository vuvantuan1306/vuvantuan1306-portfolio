import {portrait} from './portrait'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/manrope'
import './style.css'

export const metadata = {
 title: 'vuvantuan1306 — Web3 Builder & Creator',
 description: 'Explore PianoPal, onchain experiments and community contributions by vuvantuan1306, a Web3 builder and creator in Hanoi, Vietnam.',
 icons: { icon: portrait },
 openGraph: {type:'website',siteName:'vuvantuan1306'}
}
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en"><body>{children}</body></html>
}
