import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { games } from '../data/curry.js'

export default function Games({ onPlay }) {
  return (
    <section id="games" className="section games-section">
      <div className="section-inner">
        <motion.div
          className="section-head center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-index">08 / 封神之战</span>
          <h2 className="section-title">改变历史的<span>六场球</span></h2>
          <p className="section-sub">从绝杀雷霆到晚安巴黎，每一场都刻着一个里程碑。</p>
        </motion.div>

        <div className="games-list">
          {games.map((g, i) => (
            <motion.div
              className="game-row"
              key={g.date}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <div className="game-date">{g.date}</div>
              <div className="game-main">
                <div className="game-vs">{g.vs}</div>
                <p className="game-desc">{g.desc}</p>
              </div>
              <div className="game-stat">
                {g.stat}
                {g.video && (
                  <button
                    className="game-play"
                    onClick={() => onPlay(g.video)}
                    aria-label={`观看现场视频：${g.vs}`}
                  >
                    <Play size={13} fill="currentColor" /> 看现场
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
