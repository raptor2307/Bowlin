import {useCallback,useState,useEffect} from 'react'
import {Link,useParams} from 'react-router-dom'
import {usePanel} from '../store/panel'
import type {Line} from '../types'
import {useLoad} from '../hooks/useLoad'
import {useCart,total} from '../store/cart'
import {createOrder,getProducts,getProduct,getOrder} from '../services/api'

export function Empty({message='Page not found'}){return <><h2>{message}</h2><Link className="cta" to="/#menu" onClick={()=>usePanel.getState().open(null)}>Browse menu ↗</Link></>}
export function Menu(){
 const list=useLoad(getProducts)
 const change=useCart(s=>s.change)
 const open=usePanel(s=>s.open)
 if(list===undefined)return <>Loading…</>
 if(!list)return <p>Menu unavailable. Please refresh.</p>
 return <div className="bowls">{list.map(p=><article key={p.slug} style={{background:p.color}}>
 <Link to={'/smoothies/'+p.slug}>
 <img loading="lazy" alt="" src={'/'+p.slug+'.png'}/>
 <h3>{p.name} <span>↗</span></h3>
 <p>{p.description}</p></Link>
 <button className="cta" onClick={()=>{change(p,1);open('cart')}}>Add to cart <span>₹{p.price} ＋</span></button>
 </article>)}</div>
}
function Quantity({qty,change}:{qty:number,change:(n:number)=>void}){
 return <div className="qty"><button aria-label="Decrease" disabled={qty===1} onClick={()=>change(-1)}>−</button>{qty}<button aria-label="Increase" onClick={()=>change(1)}>+</button></div>
}
export function Details(){
 const {slug}=useParams()
 const p=useLoad(useCallback(()=>getProduct(slug!),[slug]))
 const [qty,set]=useState(1)
 const change=useCart(s=>s.change)
 const open=usePanel(s=>s.open)
 if(p===undefined)return <>Loading…</>
 if(!p)return <Empty message="Bowl unavailable"/>
 function add(panel:"cart"|"checkout"){change(p!,qty);open(panel)}
 return <div className="detail"><div style={{background:p.color}}><img src={'/'+p.slug+'.png'} alt={p.name}/></div>
 <div><Link to="/#menu">← Menu</Link><h2>{p.name}</h2><p>{p.description}</p><h3>Ingredients</h3>{p.ingredients}
 <p>Per bowl · Approximately {p.kcal} kcal · {p.protein} g protein</p>
 <Quantity qty={qty} change={n=>set(qty+n)}/>
 <div className="flex flex-wrap gap-4 items-center mt-6"><button className="cta" onClick={()=>add('cart')}>Add to cart · ₹{p.price*qty}</button><button onClick={()=>add('checkout')}>Order now ↗</button></div></div></div>
}
function Summary({items,edit=false}:{items:Line[],edit?:boolean}){
 const change=useCart(s=>s.change)
 return <>{items.map(({product:p,qty})=><div key={p.slug} className="row">
 <img width="64" alt="" src={'/'+p.slug+'.png'}/><div className="mr-auto">{p.name}<br/>{edit?<button className="underline text-sm" onClick={()=>change(p,-qty)}>Remove</button>:'× '+qty}</div>
 {edit&&<Quantity qty={qty} change={n=>change(p,n)}/>}₹{p.price*qty}</div>)}
 <p>Subtotal ₹{total(items)} · Free delivery</p><h3>Total ₹{total(items)}</h3></>
}
export function Cart(){
 const items=useCart(s=>s.items)
 return items.length?<><h2>Your cart</h2><Summary items={items} edit/><button className="cta" onClick={()=>usePanel.getState().open('checkout')}>Checkout →</button></>:<Empty message="Your cart is empty"/>
}
export function Checkout(){
 const {items,clear}=useCart()
 const open=usePanel(s=>s.open)
 const [status,set]=useState('')
 if(!items.length)return <Empty message="Your cart is empty"/>
 return <><h2>Checkout</h2><Summary items={items}/><form onSubmit={async e=>{
 e.preventDefault()
 const data=new FormData(e.currentTarget)
 const field=(key:string)=>String(data.get(key)).trim()
 if(!field('name')||field('address').length<6)return set('Enter your name and full address.')
 set('Saving…')
 try{
 const order=await createOrder({items,name:field('name'),phone:field('phone'),address:field('address')})
 clear();open('track',order.id)
 }catch{set('Cannot save your order. Check browser storage and try again.')}
 }}>
 <label>Name<input required name="name" autoComplete="name"/></label>
 <label>Phone number (10 digits)<input type="tel" required pattern="[0-9]{10}" name="phone"/></label>
 <label>Delivery address<textarea required name="address" autoComplete="street-address"/></label>
 <strong>Cash on delivery</strong><div>Demo only. No payment or delivery will take place.</div>
 <button className="cta" disabled={status==='Saving…'}>Place order</button><div role="status">{status}</div></form></>
}
const steps=['Order placed','Confirmed','Preparing','Out for delivery','Delivered']
function Result({id}:{id:string}){
 const order=useLoad(useCallback(()=>getOrder(id),[id]))
 const [now,set]=useState(Date.now)
 useEffect(()=>{const timer=setInterval(()=>set(Date.now()),1000);return ()=>clearInterval(timer)},[])
 if(order===undefined)return <>Looking up order…</>
 if(!order)return <p role="alert">Order not found. Check the ID and use the browser where you ordered.</p>
 const stage=Math.min(4,Math.floor((now-order.time)/15000))
 return <><h3>{order.id}</h3>Demo tracking · Updates every 15 seconds
 <ol>{steps.map((step,i)=><li key={step} aria-current={i===stage?'step':undefined} className={i<=stage?'done':''}>{step}</li>)}</ol>
 <Summary items={order.items}/></>
}
export function Track(){
 const orderId=usePanel(s=>s.id)
 const open=usePanel(s=>s.open)
 return <><h2>Track order</h2><form onSubmit={e=>{e.preventDefault();open('track',String(new FormData(e.currentTarget).get('id')).trim())}}>
 <label>Order ID<input required pattern="[A-Za-z0-9\-]+" name="id" defaultValue={orderId} placeholder="BW-…"/></label><button className="cta">Track order</button></form>
 {orderId?<Result key={orderId} id={orderId}/>:<p>Enter the ID from your order confirmation.</p>}</>
}
