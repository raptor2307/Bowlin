import {Footer} from './layouts/Footer'
import {Scene} from './components/animations/Scene'
import {useLayoutEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter,Routes,Route,useLocation} from 'react-router-dom'
import {Header} from './layouts/Header'
import {Home} from './pages/Home'
import {Details,Cart,Checkout,Track,Empty} from './pages/Shop'
import {usePanel} from './store/panel'
import '@fontsource-variable/nunito'
import 'lenis/dist/lenis.css'
import './style.css'
import './landing.css'

function Drawer(){
 const ref=useRef<HTMLDialogElement>(null)
 const {panel,open}=usePanel()
 useLayoutEffect(()=>{
   const dialog=ref.current!
   if(panel){
     dialog.showModal()
     dialog.scrollTop=0
     dialog.querySelector('button')?.focus()
   }else dialog.close()
 },[panel])
 return <dialog ref={ref} data-lenis-prevent aria-label={panel??'Order'} onCancel={()=>open(null)}
 onClick={e=>{if(e.target===ref.current)open(null)}}>
 <div className="page">
 <button className="close" aria-label="Close" onClick={()=>open(null)}>×</button>
 {panel==='cart'?<Cart/>:panel==='checkout'?<><button onClick={()=>open('cart')}>← Cart</button><Checkout/></>:panel==='track'?<Track/>:null}
 </div></dialog>
}
function App(){
 const {pathname,hash,key}=useLocation()
 const lastPath=useRef('')
 useLayoutEffect(()=>{
   const {open}=usePanel.getState()
   open(null)
   const [,route,id]=pathname.split('/')
   if(route==='track'||route==='cart'||route==='checkout')open(route,id)
   const target=document.getElementById(route==='menu'?'menu':hash.slice(1))
   const entering=lastPath.current!==pathname
   lastPath.current=pathname
   if(target)target.scrollIntoView({behavior:entering||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
   else window.scrollTo(0,0)
 },[pathname,hash,key])
 return <><Header/><div className="stage"><Scene/></div><Routes>
 {['/','/menu','/cart','/track/:orderId?','/checkout'].map(path=><Route key={path} path={path} element={<Home/>}/>)}
 <Route path="/smoothies/:slug" element={<main key={pathname} className="page wide"><Details/></main>}/>
 <Route path="*" element={<main className="page"><Empty/></main>}/>
 </Routes><Footer/><Drawer/></>
}
createRoot(document.getElementById('root')!).render(<BrowserRouter><App/></BrowserRouter>)

