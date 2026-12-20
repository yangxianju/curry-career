import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { honors } from '../data/curry.js'
import { Award, Check } from 'lucide-react'

function HonorCard({ group, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      className="honor-card"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className="honor-head">
        <div className="honor-icon"><Award size={20} /></div>
        <h3>{group.category}</h3>
      </div>
      <ul className="honor-list">
        {group.items.map((item, i) => (
          <li key={i}><Check size={15} /><span>{item}</span></li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function Honors() {
  return (
    <section id="honors" className="section honors-section">
      <div className="section-inner">
        <motion.div
          className="section-head center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-index">05 / 荣誉陈列室</span>
          <h2 className="section-title">满墙的<span>荣耀</span></h2>
          <p className="section-sub">个人荣誉、团队冠军与纪录——一份写不完的清单。</p>
        </motion.div>
        <div className="honor-grid">
          {honors.map((g, i) => <HonorCard key={g.category} group={g} index={i} />)}
        </div>
      </div>
    </section>
  )
}
