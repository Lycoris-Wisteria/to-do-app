// Trang trí mùa đông: tuyết rơi, trăng và đồi tuyết.
// Chỉ để nhìn nên được ẩn khỏi trình đọc màn hình và không chặn thao tác chuột.

// Số giả ngẫu nhiên cố định theo chỉ số, để mỗi lần render ra cùng một kết quả.
const spread = (i, k) => (((i + 1) * k) % 997) / 997

const FLAKES = Array.from({ length: 90 }, (_, i) => {
  const size = 2 + spread(i, 389) * 6
  const duration = 18 - size * 1.4 + spread(i, 151) * 6
  return {
    '--x': `${spread(i, 613) * 100}%`,
    '--size': `${size}px`,
    '--drift': `${(spread(i, 271) - 0.5) * 120}px`,
    '--opacity': 0.35 + spread(i, 433) * 0.6,
    animationDuration: `${duration}s`,
    animationDelay: `${-spread(i, 577) * duration}s`,
  }
})

function Pine({ x, y, s }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0-70 22-34H10L30-6H14L38 26H-38L-14-6H-30L-10-34H-22Z" fill="#1d4350" />
      <path d="M0-70 12-50 4-53-2-47-6-53-12-50Z" fill="#eef6ff" />
      <rect x="-5" y="26" width="10" height="12" fill="#3a2e2a" />
    </g>
  )
}

export default function Winter() {
  return (
    <div className="winter" aria-hidden="true">
      <div className="moon" />
      <svg className="hills" viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice">
        <path d="M0 150Q200 60 430 140T850 120T1200 130V260H0Z" fill="#8fadcf" />
        <Pine x={90} y={140} s={0.9} />
        <Pine x={150} y={158} s={0.65} />
        <Pine x={1040} y={135} s={1.1} />
        <Pine x={1120} y={158} s={0.7} />
        <path d="M0 200Q240 140 520 200T1200 180V260H0Z" fill="#e6f0fb" />
      </svg>
      {FLAKES.map((style, i) => (
        <span key={i} className="flake" style={style} />
      ))}
    </div>
  )
}
