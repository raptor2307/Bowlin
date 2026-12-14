import {useLayoutEffect,useRef,type CSSProperties} from 'react'
import {useLocation} from 'react-router-dom'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
gsap.registerPlugin(ScrollTrigger)
const scatter=[
 [0,49,20,24,-32],[1,5,74,21,23],[2,32,8,11,28],[3,92,73,19,32],
 [1,94,26,19,-23],[0,22,83,21,42],[2,3,39,12,20],[3,58,9,16,-78],
 [2,52,57,10,-24],[3,39,69,15,12],[2,89,9,8,15],[1,70,82,16,28],
 [2,82,84,10,44],[3,5,10,14,-105],[0,97,49,17,10],[2,32,76,9,22]]
const mobile=[[10,47],[92,35],[16,12],[90,61],[8,82],[91,81],[5,23],[85,12],
 [14,68],[7,36],[93,22],[9,60],[90,70],[14,5],[91,47],[84,5]]
const spots=[[0,74],[-14,71],[12,74],[22,60],[11,58],[-25,57],[-7,61],[-17,45],[32,47],[3,42],[22,42],[-8,46],[-32,43],[28,38],[12,38],[-21,37]]
export function Scene(){
 const {pathname}=useLocation()
 const ref=useRef<HTMLDivElement>(null)
 useLayoutEffect(()=>{
 const media=gsap.matchMedia()
 media.add({reduce:'(prefers-reduced-motion: reduce)',all:'all'},ctx=>{
 const el=ref.current!
 const reduced=ctx.conditions?.reduce
 const lenis=reduced?null:new Lenis({autoRaf:true})
 lenis?.on('scroll',ScrollTrigger.update)
 const timeline=gsap.timeline(reduced?{paused:true}:{scrollTrigger:{trigger:'main',start:'top top',end:()=>'+='+Math.max(1,document.querySelector('main')!.offsetHeight-innerHeight),scrub:0.45,invalidateOnRefresh:true}})
 const glass=el.querySelector('.glass')!
 const width=()=>glass.clientWidth
 Array.from(el.querySelectorAll('.fruit')).forEach((fruit,i)=>{
 const size=scatter[i][3]
 const [dx,dy]=spots[i]
 gsap.set(fruit,{xPercent:-50,yPercent:-50,rotation:scatter[i][4]})
 const t=i*.045
 timeline.to(fruit,{x:()=>el.clientWidth*.5-(fruit as HTMLElement).offsetLeft+width()*dx/100,rotation:100-i*13,scale:Math.max(1,17/size),ease:'power1.inOut',duration:.32},t)
 .to(fruit,{y:()=>el.clientHeight*.96-(fruit as HTMLElement).offsetTop-width()*.458*(1.14-dy/100),ease:'power1.in',duration:.32},t)
 })
 // Enlarge the whole composition as the last few ingredients land.
 timeline.to(el,{scale:1.32,transformOrigin:'50% 96%',duration:.25,ease:'power1.inOut'},.745)
 if(reduced)timeline.progress(1)
 const observer=new ResizeObserver(()=>ScrollTrigger.refresh())
 observer.observe(document.querySelector('main')!)
 return ()=>{observer.disconnect();lenis?.destroy()}
 })
 return ()=>media.revert()
 },[pathname])
 return <div ref={ref} className="scene" aria-hidden="true">
 <img src="/glass.png" className="glass" alt=""/>
 {scatter.map(([type,x,y,size,r],i)=><img key={i} className="fruit" alt="" src={'/'+['berry','cube','blue','leaf'][type]+'.png'} style={{'--mobile-x':mobile[i][0]+'%','--mobile-y':mobile[i][1]+'%',left:x+'%',top:y+'%',width:'calc(var(--size) * '+size/100+')',transform:'rotate('+r+'deg)'} as CSSProperties}/>)}
 <div className="glass front"/>
 </div>
}

