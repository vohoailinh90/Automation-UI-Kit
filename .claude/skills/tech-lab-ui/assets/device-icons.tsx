import * as React from "react"

/**
 * Hình thiết bị tự vẽ: ba mặt phẳng (đỉnh sáng, trước vừa, cạnh tối), khung 64×48, không gradient
 * nên không đụng id khi lặp nhiều lần. Màu lấy từ --device-* trong tech-lab.css.
 *
 * Thêm hình mới: giữ khung 64×48, đáy ở y≈42, hướng nhìn từ trên xuống, tối đa ~10 phần tử.
 */
const top = "var(--device-top)"
const front = "var(--device-front)"
const side = "var(--device-side)"
const ink = "var(--device-ink)"

function Box({ y, h, children }: { y: number; h: number; children?: React.ReactNode }) {
  return (
    <>
      <path d={`M14 ${y - 9}H58L50 ${y}H6Z`} fill={top} />
      <path d={`M6 ${y}H50V${y + h}H6Z`} fill={front} />
      <path d={`M50 ${y}L58 ${y - 9}V${y + h - 9}L50 ${y + h}Z`} fill={side} />
      {children}
    </>
  )
}

function Ports({ y, count = 6 }: { y: number; count?: number }) {
  return Array.from({ length: count }, (_, i) => (
    <rect key={i} x={11 + i * 6} y={y} width="4" height="4" rx=".6" fill={side} />
  ))
}

function Screen() {
  return (
    <>
      <rect x="13" y="6" width="38" height="26" rx="3" fill={front} />
      <rect x="16" y="9" width="32" height="20" rx="1.5" fill="#08213d" />
      <path d="M21 15l4 4-4 4M28 23h7" fill="none" stroke={top} strokeWidth="2" strokeLinecap="round" />
    </>
  )
}

const shapes = {
  router: (
    <>
      <path d="M8 18v14c0 6 11 10 24 10s24-4 24-10V18Z" fill={front} />
      <path d="M44 27.2V40c7-1.7 12-4.6 12-8V18c0 4-5 7.4-12 9.200Z" fill={side} />
      <ellipse cx="32" cy="18" rx="24" ry="10" fill={top} />
      <path
        d="M27 16l-9-3m0 0 4.5-.8M18 13l2 3M37 20l9 3m0 0-4.5.8M46 23l-2-3M46 13l-9 3m0 0 2-3M37 16l4.5.6M18 23l9-3m0 0-2 3M27 20l-4.5-.6"
        fill="none"
        stroke={ink}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  switch: (
    <Box y={25} h={14}>
      <path d="M22 19h17m0 0-3-2m3 2-3 2" fill="none" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
      <Ports y={30} />
    </Box>
  ),
  firewall: (
    <>
      <path d="M14 10H58L50 16H6Z" fill="#ff9d8a" />
      <path d="M6 16H50V42H6Z" fill="#dc4a3d" />
      <path d="M50 16L58 10V36L50 42Z" fill="#a32c25" />
      <path
        d="M6 22.500H50M6 29H50M6 35.500H50M20 16v6.500M36 16v6.500M13 22.500V29M28 22.500V29M43 22.500V29M20 29v6.500M36 29v6.500M13 35.500V42M28 35.500V42M43 35.500V42"
        stroke="#ffd9d2"
        strokeWidth="1.2"
      />
    </>
  ),
  server: (
    <Box y={14} h={28}>
      {[18, 26, 34].map((y) => (
        <g key={y}>
          <rect x="10" y={y} width="36" height="5" rx="1" fill={side} />
          <circle cx="42" cy={y + 2.5} r="1.3" fill="#6eebc2" />
          <path d={`M13 ${y + 2.5}h14`} stroke={top} strokeWidth="1.3" />
        </g>
      ))}
    </Box>
  ),
  pc: (
    <>
      <Screen />
      <path d="M28 32h8l2 6H26Z" fill={side} />
      <rect x="20" y="38" width="24" height="4" rx="2" fill={top} />
    </>
  ),
  laptop: (
    <>
      <Screen />
      <path d="M13 32H51L58 41H6Z" fill={top} />
      <path d="M17 34.500H47M15 37H49" stroke={front} strokeWidth="1.3" />
    </>
  ),
  ap: (
    <>
      <path
        d="M20 15a17 17 0 0 1 24 0M25 20a10 10 0 0 1 14 0"
        fill="none"
        stroke={top}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="32" cy="25" r="2.2" fill={top} />
      <path d="M12 33v4c0 3 9 5 20 5s20-2 20-5v-4Z" fill={front} />
      <ellipse cx="32" cy="33" rx="20" ry="5" fill={top} />
    </>
  ),
} satisfies Record<string, React.ReactNode>

export type DeviceKind = keyof typeof shapes

/** Trang trí: tên thiết bị phải nằm ở chữ bên cạnh hoặc `aria-label` của nút bọc ngoài. */
export function DeviceIcon({ kind, className }: { kind: DeviceKind; className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden="true" focusable="false">
      {shapes[kind]}
    </svg>
  )
}
