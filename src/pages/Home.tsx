import { ArrowRight, Download, Scale, ShieldCheck, Landmark } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState, type PointerEvent } from 'react'
import type { PageName } from '../components/Navbar'

interface HomeProps {
  onNavigate: (page: PageName) => void
}

export default function Home({ onNavigate }: HomeProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handlePortraitMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: y * -5, y: x * 7 })
  }

  return (
    <main>
      <section className="hero-section">
        <div className="hero-rail"><span>GHA</span><b />2026</div>
        <div className="hero-copy">
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.12, duration: 0.6 }}
          ><span /> Ghanaian Bar • Legal Practice</motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >Law with clarity.<br /><em>Impact with purpose.</em></motion.h1>
          <motion.p
            className="hero-intro"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.65 }}
          >
            Kobena Boakye is a Ghanaian lawyer advancing sound counsel across
            commercial, technology, land, corporate and labour law.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.65 }}
          >
            <button className="primary-button" type="button" onClick={() => onNavigate('contact')}>
              Discuss a matter <ArrowRight size={18} />
            </button>
            <a className="text-link" href="mailto:boakyekobena@gmail.com?subject=Professional%20enquiry">
              <Download size={18} /> Request CV
            </a>
          </motion.div>
        </div>

        <motion.div
          className="portrait-panel"
          aria-label="Portrait placeholder for Kobena Boakye"
          initial={{ opacity: 0, x: 40, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          onPointerMove={handlePortraitMove}
          onPointerLeave={() => setTilt({ x: 0, y: 0 })}
          style={{ transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
        >
          <div className="portrait-grid" />
          <div className="portrait-orbit orbit-one" />
          <div className="portrait-orbit orbit-two" />
          <div className="monogram">KB</div>
          <div className="portrait-caption">
            <span>01</span>
            <strong>KOBENA BOAKYE</strong>
            <small>Legal Practitioner</small>
          </div>
        </motion.div>
      </section>

      <div className="legal-ticker" aria-label="Professional focus">
        <div>
          <span>COMMERCIAL LAW</span><i>◆</i>
          <span>DATA PROTECTION</span><i>◆</i>
          <span>CORPORATE ADVISORY</span><i>◆</i>
          <span>LAND & RESOURCES</span><i>◆</i>
          <span>LEGAL RESEARCH</span><i>◆</i>
          <span>COMMERCIAL LAW</span><i>◆</i>
          <span>DATA PROTECTION</span><i>◆</i>
        </div>
      </div>

      <section className="practice-strip" aria-label="Areas of practice">
        <article>
          <Scale size={22} />
          <div><strong>Corporate & Commercial</strong><span>Contracts, due diligence and compliance</span></div>
        </article>
        <article>
          <ShieldCheck size={22} />
          <div><strong>Technology & Data</strong><span>Privacy, regulation and digital rights</span></div>
        </article>
        <article>
          <Landmark size={22} />
          <div><strong>Land & Natural Resources</strong><span>Property and resource advisory</span></div>
        </article>
      </section>

      <section className="home-about">
        <div className="section-index">01 / Perspective</div>
        <div>
          <h2>Where legal precision meets institutional transformation.</h2>
          <p>
            Hands-on experience across leading law firms and a financial services
            institution has shaped a grounded, commercially aware approach to law.
          </p>
          <button className="text-link dark" type="button" onClick={() => onNavigate('about')}>
            Learn more <ArrowRight size={17} />
          </button>
        </div>
      </section>
    </main>
  )
}
