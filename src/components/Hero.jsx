import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import CountUp from 'react-countup'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}
const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-glow" />
      <div className="hero-lines" aria-hidden="true">
        <span /><span /><span />
      </div>
      <div className="hero-watermark" aria-hidden="true">30</div>

      <motion.div className="hero-content" variants={container} initial="hidden" animate="show">
        <motion.div className="hero-eyebrow" variants={item}>
          <span className="eyebrow-line" />
          GOLDEN STATE WARRIORS · POINT GUARD
        </motion.div>

        <motion.h1 className="hero-title" variants={item}>
          <span className="title-first">STEPHEN</span>
          <span className="title-last">CURRY<span className="title-dot">.</span></span>
        </motion.h1>

        <motion.p className="hero-cn" variants={item}>斯蒂芬·库里 · 历史最伟大的射手</motion.p>

        <motion.p className="hero-tagline" variants={item}>
          他重新定义了篮球。<br />
          从戴维森学院的瘦弱新星，到 NBA 历史三分王，<br />
          用一记记三分球，改变了整个联盟的打法。
        </motion.p>

        <motion.div className="hero-quick" variants={item}>
          <div className="quick-item"><span className="quick-num"><CountUp end={4} duration={2} /></span><span className="quick-label">总冠军</span></div>
          <div className="quick-divider" />
          <div className="quick-item"><span className="quick-num"><CountUp end={2} duration={2} /></span><span className="quick-label">MVP</span></div>
          <div className="quick-divider" />
          <div className="quick-item"><span className="quick-num"><CountUp end={4248} duration={2.5} separator="," /></span><span className="quick-label">三分命中</span></div>
        </motion.div>

        <motion.button
          className="hero-cta"
          variants={item}
          onClick={() => document.getElementById('stats')?.scrollIntoView({ behavior: 'smooth' })}
        >
          探索生涯 <ArrowDown size={18} />
        </motion.button>
      </motion.div>

      <motion.div
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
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
