import { useState, useRef, useMemo } from 'react'
import { motion, useInView } from 'framer-motion'
import { scoringTrend, threeTrend } from '../data/curry.js'

const W = 900
const H = 360
const PAD = { top: 30, right: 24, bottom: 46, left: 52 }

function LineChart({ data, dataKey, color, unit, max }) {
  const [hover, setHover] = useState(null)
  const innerW = W - PAD.left - PAD.right
  const innerH = H - PAD.top - PAD.bottom
  const yMax = max || Math.ceil(Math.max(...data.map(d => d[dataKey])) / 5) * 5 + 2

  const points = useMemo(() => data.map((d, i) => ({
    ...d,
    x: PAD.left + (i / (data.length - 1)) * innerW,
    y: PAD.top + innerH - (d[dataKey] / yMax) * innerH,
  })), [data, dataKey, innerW, innerH, yMax])

  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  const areaPath = `${path} L ${points[points.length - 1].x} ${PAD.top + innerH} L ${points[0].x} ${PAD.top + innerH} Z`
  const gridLines = [0, 1, 2, 3, 4].map(i => Math.round((yMax / 4) * i))

  return (
    <div className="chart-wrap">
      <svg viewBox={`0 0 ${W} ${H}`} className="chart-svg" role="img" aria-label={`生涯${dataKey === 'ppg' ? '场均得分' : '三分命中'}走势图`}>
        <defs>
          <linearGradient id={`area-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.28" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>

        {gridLines.map((g, i) => {
          const y = PAD.top + innerH - (g / yMax) * innerH
          return (
            <g key={i}>
              <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} className="chart-grid" />
              <text x={PAD.left - 10} y={y + 4} textAnchor="end" className="chart-axis">{g}</text>
            </g>
          )
        })}

        <path d={areaPath} fill={`url(#area-${dataKey})`} />
        <motion.path
          d={path}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        />

        {points.map((p, i) => (
          <g key={i}>
            <circle
              cx={p.x} cy={p.y} r={hover === i ? 6 : 3.5}
              fill={color}
              stroke="var(--chart-bg)"
              strokeWidth="2"
              className="chart-point"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            />
            {(i % 2 === 0 || i === data.length - 1) && (
              <text x={p.x} y={H - 14} textAnchor="middle" className="chart-axis">{p.season}</text>
            )}
            {hover === i && (
              <g className="chart-tooltip">
                <rect x={p.x - 38} y={p.y - 46} width="76" height="32" rx="6" />
                <text x={p.x} y={p.y - 25} textAnchor="middle">{p[dataKey]} {unit}</text>
                <text x={p.x} y={p.y - 18 + 16} textAnchor="middle" className="tt-season">{p.season} 赛季</text>
              </g>
            )}
          </g>
        ))}
      </svg>
    </div>
  )
}

export default function Charts() {
  const [tab, setTab] = useState('ppg')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const cumulative = useMemo(() => {
    let sum = 0
    return threeTrend.map((d) => ({ season: d.season, total: (sum += d.threes) }))
  }, [])

  const legendText = {
    ppg: '常规赛场均得分（分）',
    threes: '常规赛单季三分命中（记）',
    total: '生涯常规赛三分累计命中（记）',
  }[tab]

  return (
    <section id="charts" className="section charts-section">
      <div className="section-inner">
        <motion.div
          className="section-head center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-index">06 / 数据走势</span>
          <h2 className="section-title">十七年，一条<span>曲线</span></h2>
          <p className="section-sub">从新秀到 MVP，每一个赛季的起伏都清晰可见。</p>
        </motion.div>

        <motion.div
          ref={ref}
          className="chart-card"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="chart-tabs">
            <button className={tab === 'ppg' ? 'active' : ''} onClick={() => setTab('ppg')}>场均得分</button>
            <button className={tab === 'threes' ? 'active' : ''} onClick={() => setTab('threes')}>单季三分</button>
            <button className={tab === 'total' ? 'active' : ''} onClick={() => setTab('total')}>累计三分</button>
          </div>
          {tab === 'ppg' && (
            <LineChart data={scoringTrend} dataKey="ppg" color="var(--chart-c1)" unit="分" max={35} />
          )}
          {tab === 'threes' && (
            <LineChart data={threeTrend} dataKey="threes" color="var(--chart-c2)" unit="记" max={450} />
          )}
          {tab === 'total' && (
            <LineChart data={cumulative} dataKey="total" color="var(--chart-c3)" unit="记" max={4500} />
          )}
          <div className="chart-legend">
            <span className="legend-dot" style={{ background: tab === 'ppg' ? 'var(--chart-c1)' : tab === 'threes' ? 'var(--chart-c2)' : 'var(--chart-c3)' }} />
            {legendText} · 数据截至 2025-26 赛季
          </div>
        </motion.div>
      </div>
    </section>
  )
}
