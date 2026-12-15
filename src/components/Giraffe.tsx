type GhostProps = {
  x: number
  scale: number
  fill: string
  stroke: string
  opacity: number
}

function GhostGiraffe({ x, scale, fill, stroke, opacity }: GhostProps) {
  return (
    <g
      transform={`translate(${x} 514) scale(${scale})`}
      opacity={opacity}
      aria-hidden="true"
    >
      <path
        d="M-96 0 V-58 Q-96 -108 -46 -118 L-2 -126 Q28 -132 34 -164
           L42 -286 Q44 -322 78 -328 L128 -334 Q160 -336 162 -316
           Q163 -298 134 -292 L94 -286 Q72 -282 70 -254 L64 -132
           Q96 -118 94 -72 L88 0 H58 L52 -54 H-62 L-68 0 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="4"
        strokeDasharray="9 9"
        strokeLinejoin="round"
      />
      <path
        d="M58 -326 L48 -356 M88 -330 L92 -360"
        fill="none"
        stroke={stroke}
        strokeWidth="5"
        strokeDasharray="7 8"
        strokeLinecap="round"
      />
      <ellipse
        cx="42"
        cy="-306"
        rx="24"
        ry="12"
        fill={fill}
        stroke={stroke}
        strokeWidth="4"
        strokeDasharray="7 8"
        transform="rotate(-24 42 -306)"
      />
    </g>
  )
}

export function Giraffe({ growth }: { growth: number }) {
  const clampedGrowth = Math.min(4, Math.max(0, growth))
  const headLift = 42 + clampedGrowth * 22
  const neckTop = 218 - headLift
  const neckPath = `M458 362 Q466 292 474 ${neckTop + 42}
    L534 ${neckTop + 42} Q530 292 538 366 Q500 392 458 362 Z`
  const bodyPath =
    'M296 408 Q296 338 386 328 L468 328 Q538 332 542 400 Q544 466 468 472 L374 472 Q296 470 296 408 Z'

  const maneTriangles = Array.from({ length: 7 }, (_, index) => {
    const y = neckTop + 52 + index * 34
    const x = 474 - index * 1.5
    return { x, y }
  }).filter(({ y }) => y < 352)

  const neckSpots = [
    { cx: 506, cy: neckTop + 92, r: 22 },
    { cx: 532, cy: neckTop + 166, r: 24 },
    { cx: 496, cy: neckTop + 226, r: 21 },
  ]

  return (
    <svg
      className="giraffe"
      viewBox="0 0 680 570"
      role="img"
      aria-label="경험을 먹을수록 목이 길어져 아카시아 잎에 가까워지는 기린"
    >
      <defs>
        <clipPath id="giraffe-neck-clip">
          <path d={neckPath} />
        </clipPath>
        <clipPath id="giraffe-body-clip">
          <path d={bodyPath} />
        </clipPath>
      </defs>

      {/* 아치형 사바나 장면 */}
      <path
        d="M54 536 V288 C54 132 184 28 356 28 C526 28 626 142 626 288 V536"
        fill="#fff1da"
        fillOpacity="0.58"
        stroke="#0b4a36"
        strokeWidth="3"
      />

      {/* 태양 */}
      <g fill="#f59a3c" aria-hidden="true">
        <circle cx="424" cy="92" r="26" />
        <path d="M424 46 L434 66 H414 Z" />
        <path d="M470 92 L450 102 V82 Z" />
        <path d="M378 92 L398 82 V102 Z" />
        <path d="M457 59 L444 76 L432 64 Z" />
        <path d="M391 59 L404 76 L416 64 Z" />
      </g>

      {/* 성장 단계의 옅은 그림자 */}
      <GhostGiraffe
        x={170}
        scale={0.58}
        fill="#f7c489"
        stroke="#e59a54"
        opacity={0.55}
      />
      <GhostGiraffe
        x={252}
        scale={0.8}
        fill="#e7dfc2"
        stroke="#9aa27d"
        opacity={0.7}
      />
      <GhostGiraffe
        x={338}
        scale={1}
        fill="#ddd8b8"
        stroke="#71806a"
        opacity={0.82}
      />

      {/* 지면 */}
      <path
        d="M54 536 V508 Q340 488 626 508 V536 Z"
        fill="#07543f"
      />
      <ellipse cx="452" cy="520" rx="154" ry="14" fill="#063f31" opacity="0.28" />

      {/* 꼬리 */}
      <path
        d="M304 382 Q272 408 282 452"
        fill="none"
        stroke="#e8893d"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <ellipse cx="284" cy="462" rx="13" ry="20" fill="#8a4b24" transform="rotate(12 284 462)" />

      {/* 먼쪽 다리 */}
      <g fill="#e8893d">
        <path d="M354 438 L346 514 Q346 526 360 526 H378 L386 442 Z" />
        <path d="M492 440 L488 514 Q488 526 502 526 H520 L526 442 Z" />
      </g>

      {/* 목과 갈기 */}
      <path d={neckPath} fill="#f7a24f" />
      <g clipPath="url(#giraffe-neck-clip)" fill="#e56f24">
        {neckSpots.map((spot) => (
          <circle key={`${spot.cx}-${spot.cy}`} {...spot} />
        ))}
      </g>
      <g fill="#07543f" aria-hidden="true">
        {maneTriangles.map(({ x, y }) => (
          <path key={y} d={`M${x} ${y} L${x - 27} ${y + 17} L${x} ${y + 34} Z`} />
        ))}
      </g>

      {/* 몸통 */}
      <path d={bodyPath} fill="#f7a24f" />
      <g clipPath="url(#giraffe-body-clip)" fill="#e56f24">
        <circle cx="356" cy="386" r="35" />
        <circle cx="438" cy="414" r="34" />
        <circle cx="508" cy="366" r="31" />
        <circle cx="330" cy="448" r="27" />
      </g>

      {/* 가까운 다리 */}
      <g fill="#f7a24f">
        <path d="M318 440 L308 514 Q308 528 324 528 H344 L354 444 Z" />
        <path d="M468 442 L464 514 Q464 528 480 528 H500 L508 444 Z" />
      </g>
      <g fill="#8a4b24">
        <path d="M308 512 H348 L346 528 H324 Q308 528 308 512 Z" />
        <path d="M464 512 H504 L502 528 H480 Q464 528 464 512 Z" />
        <path d="M346 514 H382 L380 526 H360 Q346 526 346 514 Z" opacity="0.82" />
        <path d="M488 514 H524 L522 526 H502 Q488 526 488 514 Z" opacity="0.82" />
      </g>

      {/* 머리: growth 값만큼 위로 이동 */}
      <g transform={`translate(0 ${-headLift})`}>
        <path
          d="M494 196 L484 160 M524 194 L528 156"
          stroke="#e8893d"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <circle cx="482" cy="154" r="12" fill="#e56f24" />
        <circle cx="530" cy="150" r="12" fill="#e56f24" />
        <ellipse
          cx="466"
          cy="210"
          rx="28"
          ry="15"
          fill="#f7a24f"
          transform="rotate(-24 466 210)"
        />
        <ellipse
          cx="466"
          cy="210"
          rx="16"
          ry="8"
          fill="#e8893d"
          transform="rotate(-24 466 210)"
        />
        <path
          d="M476 194 Q506 170 552 180 Q602 190 610 218 Q614 246 580 258
             Q534 272 500 256 Q470 242 470 218 Q470 204 476 194 Z"
          fill="#f7a24f"
        />
        <ellipse cx="578" cy="234" rx="34" ry="24" fill="#f9b26b" />
        <path
          d="M532 216 Q544 205 556 216"
          fill="none"
          stroke="#17352b"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M586 224 Q594 220 600 226"
          fill="none"
          stroke="#8a4b24"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M566 246 Q580 256 596 244"
          fill="none"
          stroke="#8a4b24"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>

      {/* 아카시아 가지와 잎 */}
      <g aria-hidden="true">
        <path
          d="M674 132 Q610 104 548 112 Q500 118 468 92
             M648 132 Q618 158 578 164 M650 118 Q626 82 584 66"
          fill="none"
          stroke="#6f452b"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <g fill="#07543f">
          <ellipse cx="560" cy="62" rx="66" ry="22" />
          <ellipse cx="630" cy="52" rx="72" ry="25" />
          <ellipse cx="662" cy="88" rx="52" ry="22" />
          <ellipse cx="646" cy="154" rx="50" ry="19" />
          <ellipse cx="668" cy="144" rx="42" ry="19" />
          <circle cx="500" cy="76" r="18" />
          <circle cx="572" cy="50" r="20" />
          <circle cx="644" cy="46" r="19" />
          <circle cx="612" cy="148" r="15" />
          <circle cx="652" cy="168" r="15" />
        </g>
        <g stroke="#07543f" strokeWidth="4" strokeLinecap="round">
          <path d="M536 112 L522 142 M522 142 L506 132 M522 142 L538 134" />
          <path d="M612 190 L598 218 M598 218 L582 208 M598 218 L614 210" />
        </g>
        <g fill="#f7b731">
          <circle cx="624" cy="42" r="7" />
          <circle cx="646" cy="52" r="6" />
          <circle cx="666" cy="72" r="7" />
          <circle cx="654" cy="126" r="6" />
        </g>
      </g>

      {/* 풀 */}
      <g
        fill="none"
        stroke="#0b6b4f"
        strokeWidth="6"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M96 524 Q88 500 76 492 M100 524 Q104 498 118 488 M106 524 Q116 506 132 502" />
        <path d="M574 526 Q566 504 554 496 M580 526 Q586 502 600 494" />
        <path d="M238 528 Q232 510 222 504 M244 528 Q250 510 262 504" />
      </g>
    </svg>
  )
}
