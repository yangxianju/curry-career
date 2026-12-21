import { useState, useEffect, useCallback } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Hero from './components/Hero.jsx'
import Ticker from './components/Ticker.jsx'
import Story from './components/Story.jsx'
import StatsSection from './components/StatsSection.jsx'
import Timeline from './components/Timeline.jsx'
import Moments from './components/Moments.jsx'
import Records from './components/Records.jsx'
import Charts from './components/Charts.jsx'
import Playstyle from './components/Playstyle.jsx'
import Games from './components/Games.jsx'
import Honors from './components/Honors.jsx'
import Footer from './components/Footer.jsx'
import { Menu, X } from 'lucide-react'
import VideoModal from './components/VideoModal.jsx'
import { videos } from './data/curry.js'

const navItems = [
  { id: 'hero', label: '首页' },
  { id: 'story', label: '档案' },
  { id: 'stats', label: '数据' },
  { id: 'timeline', label: '轨迹' },
  { id: 'moments', label: '影像' },
  { id: 'honors', label: '荣誉' },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('hero')
  const [activeVideo, setActiveVideo] = useState(null)
  const openVideo = useCallback((bvid) => {
    setActiveVideo(videos.find((v) => v.bvid === bvid) || null)
  }, [])
  const closeVideo = useCallback(() => setActiveVideo(null), [])
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setMenuOpen(false)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navItems.map((n) => document.getElementById(n.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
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
            <button
              key={item.id}
              className={active === item.id ? 'active' : ''}
              onClick={() => scrollTo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="菜单">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <main>
        <Hero />
        <Ticker />
        <Story />
        <StatsSection />
        <Timeline onPlay={openVideo} />
        <Moments onPlay={openVideo} />
        <Records />
        <Charts />
        <Playstyle />
        <Games onPlay={openVideo} />
        <Honors onPlay={openVideo} />
      </main>
      <Footer />
      <VideoModal video={activeVideo} onClose={closeVideo} />
    </div>
  )
}
