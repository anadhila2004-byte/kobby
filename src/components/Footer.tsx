import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react'
import logoMark from '../images/logo-mark.png'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <img className="brand-mark small" src={logoMark} alt="Kobena Boakye logo" />
        <span>Legal insight. Purposeful impact.</span>
      </div>
      <div className="footer-meta">
        <span><MapPin size={15} /> Accra, Ghana</span>
        <a href="mailto:boakyekobena@gmail.com"><Mail size={15} /> Email me</a>
        <a href="https://wa.me/233241360096?text=Hello%20Kobena%2C%20I%27d%20like%20to%20discuss%20a%20professional%20matter." target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp</a>
        <a href="#publications">Selected work <ArrowUpRight size={15} /></a>
      </div>
    </footer>
  )
}
