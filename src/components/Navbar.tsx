import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import logoMark from '../images/logo-mark.png'

export type PageName = 'home' | 'about' | 'experience' | 'publications' | 'contact'

interface NavbarProps {
  activePage: PageName
  onNavigate: (page: PageName) => void
  theme: 'light' | 'dark'
  onThemeToggle: () => void
}

const links: { label: string; page: PageName }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About', page: 'about' },
  { label: 'Experience', page: 'experience' },
  { label: 'Publications', page: 'publications' },
  { label: 'Contact', page: 'contact' },
]

export default function Navbar({ activePage, onNavigate, theme, onThemeToggle }: NavbarProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [activePage])

  const navigate = (page: PageName) => {
    onNavigate(page)
    setOpen(false)
  }

  return (
    <header className="navbar">
      <button className="brand" type="button" onClick={() => navigate('home')} aria-label="Go to home">
        <img className="brand-mark" src={logoMark} alt="Kobena Boakye logo" />
        <span className="brand-name">Kobena Boakye</span>
      </button>
      <button
        className="menu-button"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label="Toggle navigation"
        aria-expanded={open}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {links.map((link) => (
          <button
            key={link.page}
            type="button"
            className={activePage === link.page ? 'nav-link active' : 'nav-link'}
            onClick={() => navigate(link.page)}
          >
            {link.label}
          </button>
        ))}
        <button className="nav-cta" type="button" onClick={() => navigate('contact')}>
          Let's talk
        </button>
      </nav>
      <button
        className="theme-toggle"
        type="button"
        onClick={onThemeToggle}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      >
        {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
      </button>
    </header>
  )
}
