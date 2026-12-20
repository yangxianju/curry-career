const items = [
  '4× NBA 总冠军',
  '2× 常规赛 MVP',
  '2016 全票 MVP · 历史唯一',
  '4,248 记三分 · 历史第一',
  '73 胜 9 负 · 历史最佳战绩',
  '402 记三分 · 单季纪录',
  '2022 总决赛 MVP',
  '2024 巴黎奥运金牌',
]

export default function Ticker() {
  const loop = [...items, ...items]
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {loop.map((t, i) => (
          <span className="ticker-item" key={i}>
            {t}
            <i className="ticker-star">★</i>
          </span>
        ))}
      </div>
    </div>
  )
}
