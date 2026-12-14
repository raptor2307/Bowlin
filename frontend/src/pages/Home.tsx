import {useState,useEffect,useRef} from 'react'
import {Link} from 'react-router-dom'

import {products} from '../data/catalog'
import {Menu} from './Shop'
import {usePanel} from '../store/panel'

function Hero(){
 const [slide,setSlide]=useState({index:1,previous:-1,direction:1})
 const [paused,setPaused]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
 const [visible,setVisible]=useState(false)
 const [hover,setHover]=useState(false)
 const panel=usePanel(s=>s.panel)
 const hero=useRef<HTMLDivElement>(null)
 const {index,previous,direction}=slide
 const p=products[index]
 function turn(direction:number){
   setSlide(({index})=>({index:(index+direction+products.length)%products.length,previous:index,direction}))
 }
 useEffect(()=>{
   const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting))
   observer.observe(hero.current!)
   return ()=>observer.disconnect()
 },[])
 useEffect(()=>{
   if(paused||hover||!visible||panel)return
   const timer=setTimeout(()=>turn(1),5000)
   return ()=>clearTimeout(timer)
 },[slide,paused,visible,hover,panel])
 return <div className="hero" ref={hero}>
 <div className="intro">
 <small>✳ &nbsp; Fresh smoothie bowls</small>
 <h1>Real fruit.<br/><em>Full joy.</em></h1>
 <p>Thick, creamy blends piled high with fresh fruit and crunchy toppings. Made to order, spoon by spoon.</p>
 <Link className="cta" to="/#menu">Explore the menu <span>↓</span></Link>
 </div>
 <div className="showcase" role="region" aria-label="Featured bowls" onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}>
 <div className={'still '+(direction<0?'reverse':'forward')}>
 <Link to={'/smoothies/'+p.slug} onFocus={()=>setPaused(true)} aria-label={'View '+p.name}>
 {products.map((bowl,i)=><span key={bowl.slug} className={'orbit '+(index===i?'current':previous===i?'leaving':'')}>
 <img className="dish" alt="" src={'/'+bowl.slug+'.png'}/></span>)}
 </Link>
 <svg className="stamp" viewBox="0 0 120 120" aria-hidden="true">
 <circle r="59" cx="60" cy="60" fill="var(--lime)"/>
 <path id="ring" fill="none" d="M60 60m-41 0a41 41 0 1 1 82 0a41 41 0 1 1 -82 0"/>
 <text><textPath href="#ring" textLength="255">FRESHLY BLENDED • BOWLIN • </textPath></text>
 <path d="M39 80Q26 39 87 35Q86 88 44 83L73 49Z"/></svg>
 </div>
 <div className="switch"><button aria-label="Previous bowl" onClick={()=>turn(-1)}>←</button>
 <Link aria-live={paused?"polite":"off"} onFocus={()=>setPaused(true)} to={'/smoothies/'+p.slug}>{p.name} · ₹{p.price}</Link>
 <button aria-label="Next bowl" onClick={()=>turn(1)}>→</button>
 <button className="pause" aria-label={paused?'Play carousel':'Pause carousel'} onClick={()=>setPaused(!paused)}>{paused?'▶':'Ⅱ'}</button></div>
 </div></div>
}

export function Home(){

 return <main>
 <Hero/>
 <div className="ribbon" aria-hidden="true">{[0,1].map(i=><div key={i}>{Array.from({length:3},(_,j)=><span key={j}>Fresh fruit ✳ Blended to order ✳ Crunchy toppings ✳ </span>)}</div>)}</div>
 <div id="menu"><small>01 &nbsp; / &nbsp; The menu</small><h2>Pick your <em>bowl.</em></h2><Menu/></div>
 <div className="story" id="story">
 <section><small>02 &nbsp; / &nbsp; Our story</small><h2>Fruit first.</h2><p>We blend ripe fruit into a thick base, then layer fresh slices on top so every spoonful has a little bite.</p></section>
 <section><small>The finishing touch</small><h2>A little<br/>crunch.</h2><p>Granola, chia or coconut on top of a silky fruit blend.</p></section>
 <section><small>Ready when you are</small><h2>Dig in.</h2><Link className="cta" to="/#menu">Choose a bowl ↑</Link></section>
 </div></main>
}

