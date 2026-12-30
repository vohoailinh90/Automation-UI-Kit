import * as React from "react"

import { cn } from "@/lib/utils"

export type RoadmapStep = { href: string; title: string; description: string; meta: string; icon?: React.ReactNode }

/** Bốn cặp dây của cáp mạng: màu đặc và màu kẻ trắng. Trên nền sáng có viền tối nên vẫn đọc được. */
const WIRES = [
  { color: "#f58a1f", striped: true },
  { color: "#f58a1f", striped: false },
  { color: "#27b573", striped: true },
  { color: "#3b82f6", striped: false },
  { color: "#3b82f6", striped: true },
  { color: "#27b573", striped: false },
  { color: "#b0713a", striped: true },
  { color: "#b0713a", striped: false },
] as const

const CARD = 132
const GAP = 20
const TOP = 84
const STAGGER = 76

type Geometry = { width: number; trunk: number; sides: "both" | "right"; rest: number; plugged: number }
const DESKTOP: Geometry = { width: 300, trunk: 150, sides: "both", rest: 46, plugged: -14 }
const MOBILE: Geometry = { width: 92, trunk: 22, sides: "right", rest: 26, plugged: -8 }

const rowTop = (i: number, sides: Geometry["sides"]) =>
  TOP + (sides === "both" ? Math.floor(i / 2) * (CARD + GAP) + (i % 2) * STAGGER : i * (CARD + GAP))

function Bundle({ count, active, geometry }: { count: number; active: number; geometry: Geometry }) {
  const { width, trunk, sides, rest, plugged } = geometry
  const height = rowTop(count - 1, sides) + CARD
  const pitch = sides === "both" ? 6 : 4
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true" className="overflow-visible">
      {Array.from({ length: count }, (_, i) => {
        const wire = WIRES[i % WIRES.length]
        const left = sides === "both" && i % 2 === 0
        // Dây rẽ sớm nằm ngoài cùng của bó, nên các dây không cắt nhau.
        const depth = sides === "both" ? Math.floor((count - 1 - i) / 2) + 0.5 : i - (count - 1) / 2
        const x = trunk + (sides === "both" ? (left ? -1 : 1) * depth * pitch : -depth * pitch)
        const y = rowTop(i, sides) + CARD / 2
        const inset = i === active ? plugged : rest
        const end = left ? inset + 24 : width - inset - 24
        const bend = Math.min(56, Math.abs(end - x))
        const d = `M${x} 40 V${y - 56} C${x} ${y - 14} ${x + (left ? -bend : bend) / 2} ${y} ${end} ${y}`
        return (
          <g key={i}>
            <path className="lab-cable" d={d} fill="none" stroke="#14263d" strokeWidth="5.5" style={{ d: `path("${d}")` } as React.CSSProperties} />
            <path className="lab-cable" d={d} fill="none" stroke={wire.striped ? "#f3f7ff" : wire.color} strokeWidth="4" style={{ d: `path("${d}")` } as React.CSSProperties} />
            {wire.striped && (
              <path className="lab-cable" d={d} fill="none" stroke={wire.color} strokeWidth="4" strokeDasharray="8 7" style={{ d: `path("${d}")` } as React.CSSProperties} />
            )}
            <g className="lab-plug" style={{ transform: `translate(${end}px, ${y}px) scaleX(${left ? -1 : 1})` }}>
              <path d="M-6 -5 8 -9V9L-6 5Z" fill={wire.color} />
              <rect x="7" y="-12" width="24" height="24" rx="2.5" fill="#c9d8e8" stroke="#6f8298" />
              <path d="M20 -8h9M20 -4h9M20 0h9M20 4h9M20 8h9" stroke="#b98618" strokeWidth="1.8" />
            </g>
          </g>
        )
      })}
      <rect x={trunk - 28} y="0" width="56" height="14" rx="3" fill="#33475f" />
      <rect x={trunk - 23} y="12" width="46" height="52" rx="3" fill="var(--primary)" />
    </svg>
  )
}

function Jack({ side, active }: { side: "left" | "right"; active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute top-1/2 grid h-12 w-10 -translate-y-1/2 place-items-center border border-[#52677f] bg-[#26384e]",
        side === "right" ? "-right-px rounded-l-md border-r-0" : "-left-px rounded-r-md border-l-0",
      )}
    >
      <span className="h-7 w-6 rounded-sm bg-[#07101d]" />
      <span className={cn("absolute top-1 size-1.5 rounded-full", side === "right" ? "left-1" : "right-1", active ? "bg-[#38e09a]" : "bg-[#52677f]")} />
    </span>
  )
}

/**
 * Lộ trình học hoặc quy trình 4–8 bước: mỗi bước là một thẻ có ổ cắm, dây của bước đang chú ý cắm vào thẻ.
 * `current` là bước người dùng đang học; rê chuột hoặc Tab tới thẻ nào thì dây thẻ đó cắm vào tạm thời.
 */
export function CableRoadmap({ steps, current = 0, label }: { steps: readonly RoadmapStep[]; current?: number; label: string }) {
  const [focused, setFocused] = React.useState<number | null>(null)
  const active = focused ?? current

  return (
    <div className="relative">
      <div className="pointer-events-none absolute top-0 left-0 md:hidden">
        <Bundle count={steps.length} active={active} geometry={MOBILE} />
      </div>
      <div className="pointer-events-none absolute top-0 left-1/2 z-10 hidden -translate-x-1/2 md:block">
        <Bundle count={steps.length} active={active} geometry={DESKTOP} />
      </div>
      <ol
        aria-label={label}
        className="grid gap-5 pt-[84px] pl-[92px] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-x-[300px] md:pb-[76px] md:pl-0"
      >
        {steps.map((step, i) => {
          const isActive = i === active
          const wire = WIRES[i % WIRES.length].color
          return (
            <li key={step.href} className={cn("h-[132px]", i % 2 === 1 && "md:translate-y-[76px]")}>
              <a
                href={step.href}
                aria-current={i === current ? "step" : undefined}
                onPointerEnter={() => setFocused(i)}
                onPointerLeave={() => setFocused(null)}
                onFocus={() => setFocused(i)}
                onBlur={() => setFocused(null)}
                style={isActive ? { borderColor: wire } : undefined}
                className={cn(
                  "relative flex h-full flex-col justify-center rounded-[14px] border bg-card py-3 pr-4 pl-14 text-card-foreground",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  i % 2 === 0 ? "md:pr-14 md:pl-6" : "md:pr-6",
                  isActive && "bg-accent",
                )}
              >
                <span className="flex items-center gap-2 text-sm font-semibold text-[var(--lab-signal)] [&_svg]:size-4">
                  {step.icon}
                  Chặng {i + 1}
                  <span className="ml-auto text-xs font-normal text-muted-foreground">{step.meta}</span>
                </span>
                <span className="mt-1 text-lg leading-snug font-bold tracking-tight">{step.title}</span>
                <span className="line-clamp-2 text-sm text-muted-foreground">{step.description}</span>
                <span className="md:hidden">
                  <Jack side="left" active={isActive} />
                </span>
                <span className="hidden md:block">
                  <Jack side={i % 2 === 0 ? "right" : "left"} active={isActive} />
                </span>
              </a>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
