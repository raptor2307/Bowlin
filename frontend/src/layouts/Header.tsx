import {Link} from 'react-router-dom'
import {brand} from '../data/catalog'
import {useCart} from '../store/cart'
import {usePanel} from '../store/panel'
export function Header(){
 const count=useCart(s=>s.items.reduce((a,b)=>a+b.qty,0))
 const open=usePanel(s=>s.open)
 return <header><nav>
 <Link to="/" className="mr-auto" onClick={()=>window.scrollTo(0,0)}><img width="144" src="/logo.png" alt={brand}/></Link>
 <Link to="/#menu">Menu</Link><Link className="storyLink" to="/#story">Our story</Link>
 <button onClick={()=>open('track')}>Track Order</button>
 <button className="bag" onClick={()=>open('cart')}><svg width="20" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 7h16l1 14H3zM8 10V6a4 4 0 0 1 8 0v4"/></svg>Cart <b>{count}</b></button>
 </nav></header>
}
