import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Play } from 'lucide-react'
import { timeline } from '../data/curry.js'

function TimelineItem({ event, index, onPlay }) {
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
        <div className="card-photo">
          <img src={event.img} alt={event.caption || event.title} loading="lazy" />
          <span className="card-photo-year">{event.year}</span>
          {event.video && (
            <button
              className="card-video-btn"
              onClick={() => onPlay(event.video)}
              aria-label={`观看现场视频：${event.title}`}
            >
              <Play size={14} fill="currentColor" /> 看现场
            </button>
          )}
        </div>
        <div className="card-body">
          <div className="card-top">
            <span className="card-date">{event.date}</span>
            <span className="card-tag">{event.tag}</span>
          </div>
          <h3 className="card-title">{event.title}</h3>
          <p className="card-desc">{event.desc}</p>
          {event.caption && <div className="card-caption">📷 {event.caption}</div>}
        </div>
      </div>
    </motion.div>
  )
}

export default function Timeline({ onPlay }) {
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
          <span className="section-index">03 / 生涯轨迹</span>
          <h2 className="section-title">从 2009 到<span>现在</span></h2>
          <p className="section-sub">一条改变篮球运动的时间线，每个节点都有影像记录。</p>
        </motion.div>

        <div className="timeline-track">
          <div className="timeline-spine" />
          {timeline.map((event, i) => <TimelineItem key={event.year + event.title} event={event} index={i} onPlay={onPlay} />)}
        </div>
      </div>
    </section>
  )
}
