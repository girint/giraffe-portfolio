export function Giraffe({ growth }: { growth: number }) {
  const neckLength = 95 + growth * 38
  const headY = 310 - neckLength

  // 단계별 풍경이 서서히 나타나는 값
  const reveal = (stage: number) =>
    Math.min(1, Math.max(0, growth - stage + 1))

  const skyOpacity = Math.min(1, growth / 4)
  const cameraScale = 1 - growth * 0.035
  const cameraOffsetY = 450 * (1 - cameraScale)

  return (
    <svg
      className="giraffe"
      viewBox="0 0 500 500"
      role="img"
      aria-label="경험에 따라 목이 자라고 주변 풍경이 넓어지는 기린"
    >
      {/* 성장할수록 드러나는 하늘 */}
      <rect
        x="0"
        y="0"
        width="500"
        height="465"
        rx="36"
        fill="#dcecf0"
        opacity={skyOpacity * 0.65}
      />

      {/* 먼 산과 언덕 */}
      <g opacity={reveal(3)}>
        <path
          d="M0 325 L95 210 L175 290 L290 160 L420 295 L500 230 L500 465 L0 465 Z"
          fill="#c8d7ca"
        />
        <path
          d="M0 365 Q125 265 250 350 Q375 275 500 345 L500 465 L0 465 Z"
          fill="#b7cbb1"
        />
      </g>

      {/* 주변 나무 */}
      <g opacity={reveal(2)}>
        <path
          d="M70 385 L70 265 M430 390 L430 255"
          stroke="#a7865e"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <ellipse cx="70" cy="260" rx="38" ry="49" fill="#98b88c" />
        <ellipse cx="430" cy="248" rx="42" ry="55" fill="#a5bf91" />
      </g>

      {/* 최종 단계의 구름 */}
      <g fill="#fffdf7" opacity={reveal(4)}>
        <ellipse cx="110" cy="100" rx="38" ry="13" />
        <ellipse cx="135" cy="91" rx="26" ry="18" />
        <ellipse cx="370" cy="78" rx="45" ry="14" />
        <ellipse cx="343" cy="69" rx="25" ry="18" />
      </g>

      {/* 같은 세계 안에서 점차 드러나는 지면과 길 */}
      <path d="M0 420 Q250 375 500 420 L500 480 L0 480 Z" fill="#e5e4cc" />

      <path
        d="M275 395 Q305 420 365 480"
        fill="none"
        stroke="#d4bc91"
        strokeWidth="27"
        opacity={reveal(1)}
      />

      {/* 장면이 조금 넓어져도 UI 크기는 유지 */}
      <g
        transform={`translate(
          ${250 * (1 - cameraScale)}
          ${cameraOffsetY}
        ) scale(${cameraScale})`}
      >
        <ellipse
          cx="260"
          cy="451"
          rx="132"
          ry="15"
          fill="#c9c4af"
          opacity="0.6"
        />

        <path
          d="M190 355 L190 445 M230 365 L230 445
             M305 365 L305 445 M340 355 L340 445"
          stroke="#bc873c"
          strokeWidth="17"
          strokeLinecap="round"
        />

        <ellipse cx="266" cy="345" rx="92" ry="48" fill="#dbad5b" />

        {/* 목 길이와 머리 위치를 함께 변경 */}
        <rect
          x="190"
          y={headY + 25}
          width="46"
          height={335 - headY}
          rx="22"
          fill="#dbad5b"
        />

        {/* 무늬를 늘려 찌그러뜨리지 않고 간격을 조정 */}
        {Array.from({ length: 6 }, (_, index) => {
          const position = (index + 1) / 7
          const visible = Math.min(
            1,
            Math.max(0, (growth + 2 - index) * 0.8),
          )

          return (
            <ellipse
              key={index}
              cx={index % 2 === 0 ? 204 : 222}
              cy={headY + 55 + position * (260 - headY)}
              rx="8"
              ry="11"
              fill="#986435"
              opacity={visible}
            />
          )
        })}

        <g transform={`translate(0 ${headY})`}>
          <path
            d="M202 8 L197 -14 M225 8 L230 -14"
            stroke="#986435"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <ellipse cx="182" cy="15" rx="17" ry="9" fill="#dbad5b" />
          <ellipse cx="240" cy="15" rx="17" ry="9" fill="#dbad5b" />
          <rect x="187" y="3" width="56" height="58" rx="25" fill="#dbad5b" />
          <ellipse cx="221" cy="48" rx="28" ry="17" fill="#e9c580" />
          <circle cx="222" cy="24" r="4" fill="#342c25" />
          <path
            d="M229 49 Q235 54 241 49"
            fill="none"
            stroke="#765333"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>

        <ellipse cx="280" cy="332" rx="15" ry="12" fill="#986435" />
        <ellipse cx="313" cy="354" rx="13" ry="10" fill="#986435" />
        <ellipse cx="245" cy="358" rx="12" ry="9" fill="#986435" />
      </g>

      {/* 가까운 풀 */}
      <g stroke="#8fa079" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M40 460 L35 443 M40 460 L47 440" />
        <path d="M115 470 L108 452 M115 470 L122 449" />
        <path d="M455 462 L449 443 M455 462 L464 445" />
      </g>
    </svg>
  )
}
