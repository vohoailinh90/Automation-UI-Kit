import * as React from "react"

import { cn } from "@/lib/utils"

/** Khung nội dung chuẩn: rộng tối đa 1240px, lề co theo màn hình. */
export function LabContainer({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[1240px] px-4 sm:px-8", className)} {...props} />
}

/** Banner đầu trang: luôn tối ở cả hai theme. `visual` là ảnh hoặc hình minh họa, chỉ để trang trí. */
export function LabBanner({
  title,
  description,
  action,
  visual,
}: {
  title: string
  description: string
  action?: React.ReactNode
  visual?: React.ReactNode
}) {
  return (
    <header className="relative isolate overflow-hidden rounded-[18px] border border-[var(--lab-stage-line)] bg-[var(--lab-stage-raised)] p-6 text-[var(--lab-stage-text)] sm:p-10">
      {visual && (
        <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-1/2 items-center justify-center md:flex">
          {visual}
        </div>
      )}
      <h1 className="text-[clamp(1.75rem,1.2rem+1.9vw,2.5rem)] leading-tight font-bold tracking-[-0.035em]">{title}</h1>
      <p className="mt-2 max-w-md text-[15px] text-[var(--lab-stage-muted)]">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </header>
  )
}

/** Panel là một bước hoặc một nhóm việc. Chỉ truyền `step` khi thứ tự có nghĩa. */
export function LabPanel({
  title,
  step,
  className,
  children,
}: {
  title: string
  step?: number
  className?: string
  children: React.ReactNode
}) {
  const id = React.useId()
  return (
    <section aria-labelledby={id} className={cn("rounded-2xl border bg-card p-4 text-card-foreground sm:p-5", className)}>
      <h2 id={id} className="mb-4 flex items-center gap-3 text-lg font-bold tracking-tight">
        {step !== undefined && (
          <span className="border-r pr-3 font-mono text-sm font-medium text-[var(--lab-signal)]">
            {String(step).padStart(2, "0")}
          </span>
        )}
        {title}
      </h2>
      {children}
    </section>
  )
}

export type Choice<T extends string> = {
  value: T
  title: string
  description?: string
  meta?: string
  icon?: React.ReactNode
}

/**
 * Nhóm lựa chọn "một trong nhiều". Dùng radio thật nên phím mũi tên và trình đọc màn hình chạy sẵn.
 * `layout="list"` cho thẻ có mô tả; `layout="segments"` cho giá trị ngắn (10 / 20 / 30).
 */
export function LabChoiceGroup<T extends string>({
  legend,
  hideLegend,
  options,
  value,
  onValueChange,
  layout = "list",
}: {
  legend: string
  hideLegend?: boolean
  options: readonly Choice<T>[]
  value: T
  onValueChange: (value: T) => void
  layout?: "list" | "segments"
}) {
  const name = React.useId()
  return (
    <fieldset>
      <legend className={hideLegend ? "sr-only" : "mb-2 text-sm font-semibold"}>{legend}</legend>
      <div className={layout === "list" ? "grid gap-2.5" : "grid grid-cols-[repeat(auto-fit,minmax(4.5rem,1fr))] gap-2"}>
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              "flex cursor-pointer items-center gap-3 rounded-[10px] border bg-background text-sm transition-colors duration-150",
              "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
              "hover:border-[var(--lab-signal)]",
              "has-checked:border-[var(--lab-signal)] has-checked:bg-accent has-checked:inset-ring has-checked:inset-ring-[var(--lab-signal)]",
              layout === "list" ? "p-3" : "min-h-11 justify-center px-2 font-medium has-checked:text-[var(--lab-signal)]",
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onValueChange(option.value)}
              className="sr-only"
            />
            {option.icon && (
              <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-[var(--lab-signal)] [&_svg]:size-5">
                {option.icon}
              </span>
            )}
            {layout === "list" ? (
              <>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{option.title}</span>
                  {option.description && <span className="block text-[13px] text-muted-foreground">{option.description}</span>}
                </span>
                {option.meta && <span className="shrink-0 text-[13px] font-semibold text-muted-foreground tabular-nums">{option.meta}</span>}
              </>
            ) : (
              option.title
            )}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/** Danh mục dạng tủ rack: mỗi nhóm là một khay, khay đang mở trượt ra. Hợp với 3–7 nhóm. */
export function RackNav<T extends string>({
  label,
  items,
  value,
  onValueChange,
}: {
  label: string
  items: readonly { value: T; title: string; meta: string; ports?: number }[]
  value: T
  onValueChange: (value: T) => void
}) {
  return (
    <nav
      aria-label={label}
      className="rounded-lg border border-[var(--lab-stage-line)] bg-[var(--lab-stage)] px-3 py-3 text-[var(--lab-stage-text)]"
    >
      <ul className="grid gap-1 border-x-4 border-dotted border-[var(--lab-stage-line)] px-1.5">
        {items.map((item) => {
          const active = item.value === value
          return (
            <li key={item.value}>
              <button
                type="button"
                aria-current={active ? "true" : undefined}
                onClick={() => onValueChange(item.value)}
                className={cn(
                  "flex min-h-14 w-full items-center gap-3 rounded border px-3 text-left transition-[transform,background-color] duration-200 ease-[var(--lab-ease)] motion-reduce:transition-none",
                  "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--lab-stage-signal)]",
                  active
                    ? "translate-x-3 border-[var(--lab-stage-signal)] bg-[#1d3f7c]"
                    : "border-[var(--lab-stage-line)] bg-[#17263c] hover:bg-[#1d3150]",
                )}
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">{item.title}</span>
                  <span className="block text-xs text-[var(--lab-stage-muted)]">{item.meta}</span>
                </span>
                <span aria-hidden="true" className="grid grid-flow-col grid-rows-2 gap-1">
                  {Array.from({ length: item.ports ?? 12 }, (_, i) => (
                    <span key={i} className={cn("h-1.5 w-2 rounded-[1px]", active ? "bg-[var(--lab-stage-ok)]" : "bg-[#35506f]")} />
                  ))}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
