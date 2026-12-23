import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'

export default function Contact() {
  return (
    <main className="contact-page">
      <section className="contact-intro">
        <div className="section-index">05 / Contact</div>
        <h1>Let's start a<br /><em>conversation.</em></h1>
        <p>
          Whether you are exploring legal counsel, research collaboration or
          professional opportunity, I would be pleased to connect.
        </p>
      </section>

      <section className="contact-card">
        <a href="https://wa.me/233241360096?text=Hello%20Kobena%2C%20I%27d%20like%20to%20discuss%20a%20professional%20matter." target="_blank" rel="noreferrer">
          <div className="contact-icon"><MessageCircle size={21} /></div>
          <div><span>WhatsApp</span><strong>Chat with Kobena</strong></div>
          <ArrowUpRight size={20} />
        </a>
        <a href="mailto:boakyekobena@gmail.com">
          <div className="contact-icon"><Mail size={21} /></div>
          <div><span>Email</span><strong>boakyekobena@gmail.com</strong></div>
          <ArrowUpRight size={20} />
        </a>
        <a href="tel:+233241360096">
          <div className="contact-icon"><Phone size={21} /></div>
          <div><span>Telephone</span><strong>+233 24 136 0096</strong></div>
          <ArrowUpRight size={20} />
        </a>
        <div className="contact-location">
          <div className="contact-icon"><MapPin size={21} /></div>
          <div><span>Location</span><strong>CX 028 0407, Accra, Ghana</strong></div>
        </div>
      </section>

      <section className="availability">
        <span className="availability-dot" />
        Available for professional opportunities
      </section>
    </main>
  )
}
