import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, X, Clock, ExternalLink } from 'lucide-react'
import { videos } from '../data/curry.js'

export default function Moments() {
  const [active, setActive] = useState(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = active ? 'hidden' : ''
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [active])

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
              onClick={() => setActive(v)}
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

      <AnimatePresence>
        {active && (
          <motion.div
            className="video-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="video-modal"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="video-modal-head">
                <div>
                  <span className="video-event">{active.event}</span>
                  <h3>{active.title}</h3>
                </div>
                <button className="video-modal-close" onClick={() => setActive(null)} aria-label="关闭">
                  <X size={22} />
                </button>
              </div>
              <div className="video-frame">
                <iframe
                  title={active.title}
                  src={`https://player.bilibili.com/player.html?bvid=${active.bvid}&page=1&high_quality=1&danmaku=0&autoplay=1`}
                  loading="lazy"
                  scrolling="no"
                  allowFullScreen
                  allow="autoplay; fullscreen"
                />
              </div>
              <div className="video-modal-foot">
                <span className="video-author">UP · {active.author}</span>
                <a
                  className="video-outlink"
                  href={`https://www.bilibili.com/video/${active.bvid}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  在 B 站打开 <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
