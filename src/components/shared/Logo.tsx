interface Props {
  size?: number
}

export default function Logo({ size = 32 }: Props) {
  return (
    <div
      className="relative grid place-items-center rounded-xl bg-gradient-to-br from-volt-300 to-volt-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_24px_-12px_rgba(191,255,63,0.7)]"
      style={{ width: size, height: size }}
    >
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none">
        <path
          d="M5 4l5 7-5 9h4l5-9-5-7H5z"
          fill="#08090B"
          stroke="#08090B"
          strokeWidth="0.5"
          strokeLinejoin="round"
        />
        <path d="M14 4l5 7-5 9" stroke="#08090B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}
