import { Github, ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <span className="brand-num">30</span>
            <div>
              <div className="footer-name">STEPHEN CURRY</div>
              <div className="footer-role">历史最伟大的射手 · 金州勇士</div>
            </div>
          </div>
          <button
            className="footer-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="回到顶部"
          >
            <ArrowUp size={18} /> 回到顶部
          </button>
        </div>

        <div className="footer-bottom">
          <p>数据来源：NBA 官方球员页 · 金州勇士官方战报 · 维基百科。统计截至 2025-26 赛季结束，三分等滚动数据以后续官方更新为准。</p>
          <p className="footer-credit">
            照片来源：Wikimedia Commons（CC BY / CC BY-SA 授权，作者包括 Keith Allison、Erik Drost 等），已按许可要求署名；
            视频来源：Bilibili，版权归原作者所有，本站仅作嵌入展示。
          </p>
          <p className="footer-note">这是一个粉丝致敬作品，非 NBA 官方网站。仅供学习展示使用。</p>
          <a
            className="footer-github"
            href="https://www.bilibili.com"
            target="_blank"
            rel="noreferrer"
            style={{ display: 'none' }}
          >
            bilibili
          </a>
          <a
            className="footer-github"
            href="https://github.com/yangxianju/curry-career"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} /> Source on GitHub · Deployed with GitHub Pages
          </a>
        </div>
      </div>
    </footer>
  )
}
