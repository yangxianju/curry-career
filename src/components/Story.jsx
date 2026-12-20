import { motion } from 'framer-motion'
import { asset, profile } from '../data/curry.js'

export default function Story() {
  return (
    <section id="story" className="section story-section">
      <div className="section-inner story-grid">
        <motion.div
          className="story-media"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="story-photo-wrap">
            <img src={asset('story-close.jpg')} alt="斯蒂芬·库里特写" loading="lazy" />
            <div className="story-photo-frame" aria-hidden="true" />
          </div>
          <span className="story-photo-cap">2017 · 金州勇士</span>
        </motion.div>

        <motion.div
          className="story-copy"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <span className="section-index">01 / 球员档案</span>
          <h2 className="section-title">他不是天选之子，<br /><span>却改写了篮球</span></h2>

          <p className="story-lead">
            1.88 米、93 公斤，在满是巨人的联盟里，这个小个子后卫没有任何身体优势。
            高中时他被所有名校无视，只能去戴维森学院；2009 年选秀，他在第 7 顺位被勇士选中。
          </p>
          <p className="story-text">
            接下来的十几年，他用投篮回答了一切：单季 402 记三分、全票 MVP、73 胜 9 负、
            四座总冠军、历史三分王、4000 记三分……他不仅赢下了比赛，还改变了整个篮球运动的打法和空间逻辑。
          </p>

          <div className="profile-grid">
            {profile.map((p) => (
              <div className="profile-item" key={p.label}>
                <span className="profile-label">{p.label}</span>
                <span className="profile-value">{p.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
