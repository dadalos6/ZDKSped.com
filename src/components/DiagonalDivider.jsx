export default function DiagonalDivider({ from = '#202020', to = '#202020', flip = false }) {
  return (
    <div className="relative w-full h-0 -mt-1" style={{ backgroundColor: to }}>
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className={`w-full h-16 md:h-20 block ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <polygon points="0,0 1440,80 1440,0" fill={from} />
      </svg>
    </div>
  )
}
