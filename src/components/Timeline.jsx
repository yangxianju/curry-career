import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { timeline } from '../data/curry.js'

function TimelineItem({ event, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const isLeft = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      className={`timeline-item ${isLeft ? 'left' : 'right'}`}
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="timeline-node">
        <span className={`node-dot ${event.highlight ? 'highlight' : ''}`} />
      </div>
      <div className={`timeline-card ${event.highlight ? 'highlight' : ''}`}>
        <div className="card-top">
          <span className="card-year">{event.year}</span>
          <span className="card-tag">{event.tag}</span>
        </div>
        <div className="card-date">{event.date}</div>
        <h3 className="card-title">{event.title}</h3>
        <p className="card-desc">{event.desc}</p>
      </div>
    </motion.div>
  )
}

export default function Timeline() {
  return (
    <section id="timeline" className="section timeline-section">
      <div className="section-inner">
        <motion.div
          className="section-head center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-index">02 / 生涯轨迹</span>
          <h2 className="section-title">从 2009 到<span>现在</span></h2>
          <p className="section-sub">一条改变篮球运动的时间线，滚动查看每个关键节点。</p>
        </motion.div>

        <div className="timeline-track">
          <div className="timeline-spine" />
          {timeline.map((event, i) => <TimelineItem key={i} event={event} index={i} />)}
        </div>
      </div>
    </section>
  )
}
