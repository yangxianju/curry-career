import { motion } from 'framer-motion'
import { playstyle } from '../data/curry.js'

export default function Playstyle() {
  return (
    <section id="playstyle" className="section playstyle-section">
      <div className="section-inner">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-index">07 / 三分革命</span>
          <h2 className="section-title">他用四种<span>武器</span>改变了篮球</h2>
          <p className="section-sub">得分方式、进攻空间、乃至整个联盟的战术逻辑，都因他而改写。</p>
        </motion.div>

        <div className="play-grid">
          {playstyle.map((p, i) => (
            <motion.div
              className="play-card"
              key={p.no}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
            >
              <span className="play-no">{p.no}</span>
              <h3 className="play-title">{p.title}</h3>
              <p className="play-desc">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="play-quote"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <p>“他从三分线外两步就开始出手，于是整个联盟的防守，都被迫往外多走了一步。”</p>
          <span>—— 关于“库里效应”的一句流行总结</span>
        </motion.div>
      </div>
    </section>
  )
}
