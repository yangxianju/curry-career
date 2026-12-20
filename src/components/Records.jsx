import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Trophy } from 'lucide-react'
import { records } from '../data/curry.js'

function RecordCard({ record, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      className="record-card"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, type: 'spring', stiffness: 120 }}
    >
      <Trophy className="record-icon" size={22} />
      <div className="record-big">{record.big}</div>
      <div className="record-label">{record.label}</div>
      <div className="record-desc">{record.desc}</div>
    </motion.div>
  )
}

export default function Records() {
  return (
    <section id="records" className="section records-section">
      <div className="section-inner">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-index">05 / 纪录簿</span>
          <h2 className="section-title">写进<span>历史</span>的数字</h2>
        </motion.div>
        <div className="record-grid">
          {records.map((r, i) => <RecordCard key={r.label} record={r} index={i} />)}
        </div>
      </div>
    </section>
  )
}
