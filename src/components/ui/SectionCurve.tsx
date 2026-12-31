import React from 'react'

type SectionCurveProps = {
  // 'rise' lifts the next section's color toward the right edge, 'fall' lifts it toward the left.
  shape: 'rise' | 'fall'
  color: string
}

const PATHS = {
  rise: 'M0,100 C45,96 75,55 100,0 L100,100 Z',
  fall: 'M0,0 C25,60 60,96 100,100 L0,100 Z',
} as const

const SectionCurve: React.FC<SectionCurveProps> = ({ shape, color }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    className="pointer-events-none absolute inset-x-0 -bottom-px h-[45px] w-full md:h-[100px]"
  >
    <path d={PATHS[shape]} fill={color} />
  </svg>
)

export default SectionCurve
