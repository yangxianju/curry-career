import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowDown, Play } from 'lucide-react'
import CountUp from 'react-countup'
import { asset } from '../data/curry.js'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yPhoto = useTransform(scrollYProgress, [0, 1], [0, 70])

  return (
    <section id="hero" className="hero" ref={ref}>
      <div className="hero-glow" />
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-watermark" aria-hidden="true">30</div>

      <div className="hero-inner">
        <motion.div className="hero-content" variants={container} initial="hidden" animate="show">
          <motion.div className="hero-eyebrow" variants={item}>
            <span className="eyebrow-line" />
            GOLDEN STATE WARRIORS · GUARD · NO.30
          </motion.div>

          <motion.h1 className="hero-title" variants={item}>
            <span className="title-first">STEPHEN</span>
            <span className="title-last">CURRY<span className="title-dot">.</span></span>
          </motion.h1>

          <motion.p className="hero-cn" variants={item}>斯蒂芬·库里 · 历史最伟大的射手</motion.p>

          <motion.p className="hero-tagline" variants={item}>
            他重新定义了篮球。<br />
            从戴维森学院的瘦弱后卫，到 NBA 历史三分王——<br />
            用一记记三分球，把整个联盟拉出了三分线。
          </motion.p>

          <motion.div className="hero-quick" variants={item}>
            <div className="quick-item"><span className="quick-num"><CountUp end={4} duration={2} /></span><span className="quick-label">总冠军</span></div>
            <div className="quick-divider" />
            <div className="quick-item"><span className="quick-num"><CountUp end={2} duration={2} /></span><span className="quick-label">MVP</span></div>
            <div className="quick-divider" />
            <div className="quick-item"><span className="quick-num"><CountUp end={4248} duration={2.5} separator="," /></span><span className="quick-label">三分命中</span></div>
          </motion.div>

          <motion.div className="hero-actions" variants={item}>
            <button
              className="hero-cta"
              onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}
            >
              探索生涯 <ArrowDown size={18} />
            </button>
            <button
              className="hero-cta-ghost"
              onClick={() => document.getElementById('moments')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Play size={16} fill="currentColor" /> 观看经典时刻
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          style={{ y: yPhoto }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <div className="hero-photo-frame">
            <img
              className="hero-photo-main"
              src={asset('hero-point.jpg')}
              alt="斯蒂芬·库里竖起手指庆祝"
              width="592" height="732"
            />
            <span className="hero-photo-tag">2016 · MVP</span>
          </div>
          <img
            className="hero-photo-sub"
            src={asset('hero-dribble.jpg')}
            alt="库里运球推进"
          />
          <div className="hero-badge">30</div>
          <div className="hero-ring" aria-hidden="true" />
        </motion.div>
      </div>

      <motion.div
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <span>SCROLL</span>
        <motion.div
          className="scroll-line"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
