import { useId } from 'react'

/** Original vector illustration: a playful, chess-carrying counterpart to the real portrait. */
export function ChessAvatar() {
  const clip = useId()
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label="Illustrated avatar holding a chess knight" className="chess-avatar">
      <defs><clipPath id={clip}><circle cx="150" cy="150" r="150" /></clipPath></defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="300" height="300" fill="#efd77c" />
        {Array.from({length: 36}, (_, i) => <rect key={i} x={i%6*50} y={Math.floor(i/6)*50} width="50" height="50" fill={(i%6+Math.floor(i/6))%2 ? '#c8ab58' : '#efd77c'} opacity=".45" />)}
        <circle cx="149" cy="127" r="108" fill="#ffd98c" stroke="#212323" strokeWidth="2" />
        <path d="M31 300Q36 210 97 198L122 190H178L204 198Q268 212 274 300" fill="#31394b" stroke="#171d29" strokeWidth="4" />
        <path d="M115 185L150 228 185 185 177 169H123Z" fill="#bc7653" stroke="#242022" strokeWidth="3" />
        <path d="M112 200L150 230 187 201 166 290H135Z" fill="#f9f2dc" />
        <path d="M150 229L160 241 155 277 145 277 140 241Z" fill="#d67558" />
        <path d="M112 200L90 216 117 289 135 282M187 200L210 216 183 289 165 282" fill="#455166" stroke="#232a38" strokeWidth="3" />
        <path d="M95 109Q86 61 121 46Q174 25 200 70L204 122Q222 125 211 146L197 149Q192 185 151 195Q113 186 103 150Q87 150 88 132Z" fill="#b97b56" stroke="#292021" strokeWidth="3" />
        <path d="M97 119Q76 80 105 52Q137 20 185 48Q211 60 209 106L193 102 187 75Q151 97 111 81L107 120Z" fill="#252323" />
        <path d="M105 145Q114 177 150 186Q185 178 195 147L183 161 169 155Q150 169 132 155L119 161Z" fill="#3c2928" />
        <path d="M130 160Q151 174 171 160" fill="none" stroke="#f9e0c9" strokeWidth="3" strokeLinecap="round" />
        <path d="M119 111L137 109M166 109L184 112" stroke="#2e2221" strokeWidth="4" strokeLinecap="round" />
        <circle cx="129" cy="121" r="4" fill="#242022" /><circle cx="176" cy="121" r="4" fill="#242022" />
        <path d="M153 120L147 144 157 144" fill="none" stroke="#81513d" strokeWidth="3" strokeLinecap="round" />
        <path d="M201 251Q222 230 237 249L259 278 235 297 202 278Z" fill="#b97b56" stroke="#292021" strokeWidth="3" />
        <g transform="translate(190 164) rotate(9 41 53)" stroke="#222323" strokeWidth="3" strokeLinejoin="round">
          <path d="M7 100H75L70 86H13Z" fill="#f8f3e4" />
          <path d="M19 85Q20 62 44 48L24 55 6 44 27 24 33 6 46 17Q69 20 73 47L62 85Z" fill="#fff9e8" />
          <path d="M34 28L53 31M17 43L24 45" fill="none" /><circle cx="38" cy="30" r="2.5" fill="#222323" />
        </g>
        <path d="M207 271L235 264 243 276 224 288" fill="#c99169" stroke="#292021" strokeWidth="3" />
        <path d="M45 69L50 58 55 69 66 74 55 79 50 90 45 79 34 74Z" fill="#fff8df" stroke="#292021" strokeWidth="2" />
      </g>
    </svg>
  )
}
