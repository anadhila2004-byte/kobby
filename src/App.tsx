import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import './App.css'
import Navbar, { type PageName } from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Experience from './pages/Experience'
import Publications from './pages/Publications'
import Contact from './pages/Contact'

function App() {
  const getPageFromHash = (): PageName => {
    const hash = window.location.hash.replace('#', '') as PageName
    return ['home', 'about', 'experience', 'publications', 'contact'].includes(hash) ? hash : 'home'
  }

  const [activePage, setActivePage] = useState<PageName>(getPageFromHash)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    localStorage.getItem('kb-theme') === 'dark' ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('kb-theme', theme)
  }, [theme])

  useEffect(() => {
    const handleHashChange = () => setActivePage(getPageFromHash())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    const updateScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0)
    }
    window.addEventListener('scroll', updateScroll, { passive: true })
    updateScroll()
    return () => window.removeEventListener('scroll', updateScroll)
  }, [activePage])

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(
      'main section, main article, main .page-header, main h1, main h2',
    )

    elements.forEach((element) => element.classList.add('reveal-pending'))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px' },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [activePage])

  const navigate = (page: PageName) => {
    window.location.hash = page
    setActivePage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div
      className="site"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`)
        event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`)
      }}
    >
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <div className="cursor-glow" />
      <Navbar
        activePage={activePage}
        onNavigate={navigate}
        theme={theme}
        onThemeToggle={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={activePage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          {activePage === 'home' && <Home onNavigate={navigate} />}
          {activePage === 'about' && <About />}
          {activePage === 'experience' && <Experience />}
          {activePage === 'publications' && <Publications />}
          {activePage === 'contact' && <Contact />}
        </motion.div>
      </AnimatePresence>
      <Footer />
    </div>
  )
}

export default App
