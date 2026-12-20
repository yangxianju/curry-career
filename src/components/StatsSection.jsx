import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { careerFacts } from '../data/curry.js'

function StatCard({ fact, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const isNumeric = /^[\d,]+$/.test(fact.value)

  return (
    <motion.div
      ref={ref}
      className="stat-card"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
    >
      <div className="stat-value">
        {isNumeric ? (
          <CountUp
            end={Number(fact.value.replace(/,/g, ''))}
            duration={2}
            separator=","
            decimals={0}
            start={inView ? 0 : 0}
            enableScrollSpy={false}
          />
        ) : fact.value}
        <span className="stat-unit">{fact.unit}</span>
      </div>
      <div className="stat-label">{fact.label}</div>
      {fact.note && <div className="stat-note">{fact.note}</div>}
    </motion.div>
  )
}

export default function StatsSection() {
  return (
    <section id="stats" className="section stats-section">
      <div className="section-inner">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-index">02 / 生涯数据</span>
          <h2 className="section-title">数字背后的<span>传奇</span></h2>
          <p className="section-sub">17 个赛季，1069 场比赛，数据不会说谎——他就是历史最佳射手。</p>
        </motion.div>

        <div className="stat-grid">
          {careerFacts.map((fact, i) => <StatCard key={fact.label} fact={fact} index={i} />)}
        </div>
      </div>
    </section>
  )
}
