import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Hero from './components/Hero.jsx'
import StatsSection from './components/StatsSection.jsx'
import Timeline from './components/Timeline.jsx'
import Records from './components/Records.jsx'
import Charts from './components/Charts.jsx'
import Honors from './components/Honors.jsx'
import Footer from './components/Footer.jsx'
import { Menu, X } from 'lucide-react'

const navItems = [
  { id: 'hero', label: '首页' },
  { id: 'stats', label: '生涯数据' },
  { id: 'timeline', label: '生涯轨迹' },
  { id: 'records', label: '纪录' },
  { id: 'charts', label: '走势' },
  { id: 'honors', label: '荣誉' },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setMenuOpen(false)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className="app">
      <motion.div className="scroll-progress" style={{ scaleX }} />

      <nav className="navbar">
        <button className="nav-brand" onClick={() => scrollTo('hero')} aria-label="回到顶部">
          <span className="brand-num">30</span>
          <span className="brand-text">CURRY<span className="brand-dot">.</span></span>
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <button key={item.id} onClick={() => scrollTo(item.id)}>{item.label}</button>
          ))}
        </div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="菜单">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <main>
        <Hero />
        <StatsSection />
        <Timeline />
        <Records />
        <Charts />
        <Honors />
      </main>
      <Footer />
    </div>
  )
}
