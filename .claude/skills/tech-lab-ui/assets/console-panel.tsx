import * as React from "react"

import { DeviceIcon, type DeviceKind } from "./device-icons"
import { useReducedMotion } from "./use-reduced-motion"

export type ConsoleLine = { prompt?: string; text: string; tone?: "ok" }

/**
 * Panel hero: sơ đồ nhỏ ở trên, console tự gõ ở dưới. Gõ một lượt rồi dừng, không lặp.
 *
 * Nội dung phải là lệnh thật chạy ra đúng kết quả đó trong sản phẩm. Trình đọc màn hình nhận
 * toàn bộ nội dung một lần; phần đang gõ bị ẩn với nó. Chỗ trống được giữ sẵn nên trang không giật.
 */
export function ConsolePanel({
  title,
  devices,
  lines,
}: {
  title: string
  devices: readonly { kind: DeviceKind; name: string; detail: string }[]
  lines: readonly ConsoleLine[]
}) {
  const total = React.useMemo(() => lines.reduce((sum, line) => sum + line.text.length + 1, 0), [lines])
  const reduced = useReducedMotion()
  const [typed, setTyped] = React.useState(0)
  const shown = reduced ? total : Math.min(typed, total)

  React.useEffect(() => {
    if (reduced) return
    const timer = window.setInterval(() => {
      setTyped((count) => {
        if (count >= total) window.clearInterval(timer)
        return count >= total ? count : count + 1
      })
    }, 28)
    return () => window.clearInterval(timer)
  }, [reduced, total])

  const starts = lines.map((_, i) => lines.slice(0, i).reduce((sum, line) => sum + line.text.length + 1, 0))

  return (
    <section
      aria-label={title}
      className="overflow-hidden rounded-[18px] border border-[var(--lab-stage-line)] bg-[var(--lab-stage)] font-mono text-[13px] text-[var(--lab-stage-text)] shadow-2xl"
    >
      <p className="border-b border-[var(--lab-stage-line)] bg-[var(--lab-stage-raised)] px-5 py-3">{title}</p>
      <ul className="relative flex justify-between gap-2 border-b border-[var(--lab-stage-line)] bg-[radial-gradient(ellipse_at_center,#0d3a63,transparent_75%)] px-5 py-6">
        <li aria-hidden="true" className="absolute inset-x-16 top-[3.6rem] h-0.5 bg-[var(--lab-stage-signal)]" />
        {devices.map((device) => (
          <li key={device.name} className="relative grid justify-items-center gap-1 text-center">
            <DeviceIcon kind={device.kind} className="h-16 w-auto" />
            <span className="font-semibold">{device.name}</span>
            <span className="text-xs text-[var(--lab-stage-muted)]">{device.detail}</span>
          </li>
        ))}
      </ul>
      <p className="sr-only">{lines.map((line) => `${line.prompt ?? ""} ${line.text}`).join(". ")}</p>
      <div aria-hidden="true" className="px-5 py-4 leading-6">
        {lines.map((line, i) => {
          const visible = Math.max(0, Math.min(line.text.length, shown - starts[i]))
          const started = shown > starts[i] || i === 0
          const isLast = i === lines.length - 1
          const typing = started && (isLast || shown < starts[i] + line.text.length + 1)
          return (
            <div key={i} className={started ? "min-h-6 break-words" : "invisible min-h-6 break-words"}>
              {line.prompt && <span className="text-[var(--lab-stage-signal)]">{line.prompt} </span>}
              <span className={line.tone === "ok" ? "text-[var(--lab-stage-ok)]" : undefined}>
                {line.text.slice(0, visible)}
                {typing && <span className="lab-caret -mr-2 inline-block h-4 w-2 translate-y-0.5 bg-[var(--lab-stage-signal)]" />}
                <span className="invisible">{line.text.slice(visible)}</span>
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
