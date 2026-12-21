import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink } from 'lucide-react'

export default function VideoModal({ video, onClose }) {
  useEffect(() => {
    if (!video) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [video, onClose])

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          className="video-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            className="video-modal"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={video.title}
          >
            <div className="video-modal-head">
              <div>
                <span className="video-event">{video.event}</span>
                <h3>{video.title}</h3>
              </div>
              <button className="video-modal-close" onClick={onClose} aria-label="关闭视频">
                <X size={22} />
              </button>
            </div>
            <div
              className="video-frame"
              style={{ backgroundImage: `url(${video.poster})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
              <iframe
                key={video.bvid}
                title={video.title}
                src={`https://player.bilibili.com/player.html?bvid=${video.bvid}&page=1&high_quality=1&danmaku=0&autoplay=1`}
                scrolling="no"
                allowFullScreen
                allow="autoplay; fullscreen"
              />
            </div>
            <div className="video-modal-foot">
              <span className="video-author">UP · {video.author}</span>
              <a
                className="video-outlink"
                href={`https://www.bilibili.com/video/${video.bvid}`}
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
  )
}
