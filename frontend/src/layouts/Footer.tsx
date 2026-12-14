import {Link} from 'react-router-dom'
import {brand} from '../data/catalog'
import {contact} from '../data/contact'
import {usePanel} from '../store/panel'
import './footer.css'

export function Footer(){
  const open = usePanel(s=>s.open)
  const {phone,email,address,hours,instagram,whatsapp} = contact
  return <footer className="siteFooter" id="contact">
    <div className="footerGrid">
      <div>
        <Link to="/" className="footerLogo"><img src="/logo.png" width="180" alt={brand}/></Link>
        <p>Fresh smoothie bowls,<br/>blended to order.</p>
      </div>
      <div>
        <h2>Get in touch</h2>
        <address>
          {phone && <a href={'tel:'+phone.replace(/[^+0-9]/g,'')}>{phone}</a>}
          {email && <a href={'mailto:'+email}>{email}</a>}
          {whatsapp && <a href={whatsapp}>WhatsApp ↗</a>}
          {instagram && <a href={instagram}>Instagram ↗</a>}
          {!phone && !email && !instagram && !whatsapp && <p>Contact details coming soon.</p>}
        </address>
      </div>
      <div>
        <h2>Visit us</h2>
        <address>
          <p>{address || 'Location coming soon.'}</p>
          {address && <a className="directions" href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(address)} target="_blank" rel="noreferrer">Get directions ↗</a>}
          <p>{hours || 'Hours to be announced.'}</p>
        </address>
      </div>
      <div>
        <h2>Explore</h2>
        <Link to="/#menu">Our menu</Link>
        <Link to="/#story">Our story</Link>
        <button onClick={()=>open('track')}>Track order</button>
        <button onClick={()=>open('cart')}>View cart</button>
      </div>
    </div>
    <div className="footerBase">
      <span>© {new Date().getFullYear()} {brand}</span>
      <button onClick={()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>Back to top <span aria-hidden="true">↑</span></button>
    </div>
  </footer>
}
