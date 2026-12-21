import { motion } from 'framer-motion'
import { Play, Clock } from 'lucide-react'
import { videos } from '../data/curry.js'

export default function Moments({ onPlay }) {
  return (
    <section id="moments" className="section moments-section">
      <div className="section-inner">
        <motion.div
          className="section-head center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-index">04 / 经典时刻</span>
          <h2 className="section-title">那些<span>封神</span>的瞬间</h2>
          <p className="section-sub">点击卡片即可在弹窗内观看现场视频（B 站播放源）。</p>
        </motion.div>

        <div className="video-grid">
          {videos.map((v, i) => (
            <motion.button
              className={`video-card ${v.featured ? 'featured' : ''}`}
              key={v.bvid}
              onClick={() => onPlay(v.bvid)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              aria-label={`播放视频：${v.title}`}
            >
              <div className="video-poster">
                <img src={v.poster} alt={v.title} loading="lazy" />
                <span className="video-duration"><Clock size={12} /> {v.duration}</span>
                <span className="video-play"><Play size={22} fill="currentColor" /></span>
              </div>
              <div className="video-info">
                <span className="video-event">{v.event}</span>
                <h3 className="video-title">{v.title}</h3>
                <p className="video-desc">{v.desc}</p>
                <span className="video-author">UP · {v.author}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
