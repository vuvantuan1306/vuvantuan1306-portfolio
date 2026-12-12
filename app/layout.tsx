import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/manrope'
import './style.css'

export const metadata = {
 title: 'Vũ Văn Tuấn — Web3 Builder & Creator | vuvantuan1306',
 description: 'Explore PianoPal, onchain experiments and community contributions by Vũ Văn Tuấn, a Web3 builder and creator in Hanoi, Vietnam.',
 icons: { icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath fill='%23ff3443' d='M0 5h10l10 18L30 5h10L20 40Z'/%3E%3C/svg%3E" },
 openGraph: {type:'website',siteName:'vuvantuan1306'}
}
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en"><body>{children}</body></html>
}
