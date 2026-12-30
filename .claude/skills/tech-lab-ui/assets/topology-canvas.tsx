import "@xyflow/react/style.css"

import {
  addEdge,
  Background,
  BaseEdge,
  type Connection,
  ConnectionMode,
  Controls,
  type Edge,
  EdgeLabelRenderer,
  type EdgeProps,
  getBezierPath,
  Handle,
  type Node,
  type NodeProps,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useEdgesState,
  useNodesState,
  useReactFlow,
} from "@xyflow/react"
import * as React from "react"

import { cn } from "@/lib/utils"

import { DeviceIcon, type DeviceKind } from "./device-icons"
import { useReducedMotion } from "./use-reduced-motion"

/** Viết cho @xyflow/react 13. Bản 12 khác API (xem references/topology.md). */

type Side = "top" | "right" | "bottom" | "left"

export type DeviceNode = Node<
  {
    kind: DeviceKind
    name: string
    address?: string
    /** Số cổng mỗi cạnh, mặc định 1. Id cổng là `<cạnh>-<thứ tự>`, ví dụ `bottom-2`. */
    ports?: Partial<Record<Side, number>>
  },
  "device"
>
export type ZoneNode = Node<{ label: string; color: string }, "zone">
export type LabNode = DeviceNode | ZoneNode
export type CableEdge = Edge<{ from?: string; to?: string; status?: "up" | "down"; traffic?: boolean }, "cable">

const SIDES: Record<Side, Position> = {
  top: Position.Top,
  right: Position.Right,
  bottom: Position.Bottom,
  left: Position.Left,
}

function DeviceNodeView({ data, selected }: NodeProps<DeviceNode>) {
  return (
    <div
      className={cn(
        "group grid min-w-[76px] justify-items-center rounded-[14px] border bg-card px-3 py-2 text-card-foreground",
        selected && "border-[var(--lab-signal)] bg-accent",
      )}
    >
      {(Object.keys(SIDES) as Side[]).flatMap((side) => {
        const count = data.ports?.[side] ?? 1
        return Array.from({ length: count }, (_, i) => (
          <Handle
            key={`${side}-${i}`}
            id={`${side}-${i}`}
            type="source"
            position={SIDES[side]}
            style={{ [side === "top" || side === "bottom" ? "left" : "top"]: `${((i + 1) / (count + 1)) * 100}%` }}
            className={cn(
              "!size-2 !border-0 !bg-[var(--lab-cable)] opacity-0 group-hover:opacity-100",
              selected && "opacity-100",
            )}
          />
        ))
      })}
      <DeviceIcon kind={data.kind} className="h-8 w-auto" />
      <span className="mt-1 text-xs font-bold">{data.name}</span>
      {data.address && <span className="font-mono text-[10px] text-muted-foreground">{data.address}</span>}
    </div>
  )
}

function ZoneNodeView({ data, selected }: NodeProps<ZoneNode>) {
  return (
    <div
      style={{ borderColor: data.color, backgroundColor: `color-mix(in srgb, ${data.color} 14%, transparent)` }}
      className={cn("size-full rounded-xl border-[1.5px]", selected && "outline-2 outline-[var(--lab-signal)]")}
    >
      {/* Chữ tối trên nhãn màu: chọn màu vùng đủ sáng (≥ 4.5:1 với #06121f). */}
      <span style={{ backgroundColor: data.color }} className="ml-3 inline-block rounded-b-md px-2.5 py-0.5 text-[11px] font-bold text-[#06121f]">
        {data.label}
      </span>
    </div>
  )
}

/** Đẩy nhãn cổng ra khỏi thẻ theo hướng của cổng; cổng liền kề cùng cạnh so le nhau để nhãn không đè nhau. */
function labelPoint(x: number, y: number, side: Position, handle: string | null | undefined) {
  const distance = 16 + (Number(handle?.split("-")[1] ?? 0) % 3) * 14
  if (side === Position.Top) return [x, y - distance]
  if (side === Position.Bottom) return [x, y + distance]
  if (side === Position.Left) return [x - distance * 1.5, y]
  return [x + distance * 1.5, y]
}

function CableEdgeView(props: EdgeProps<CableEdge>) {
  const { id, data, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, sourceHandleId, targetHandleId, selected } = props
  const reduced = useReducedMotion()
  const [path] = getBezierPath(props)
  const up = data?.status !== "down"
  const color = up ? "var(--lab-up)" : "var(--lab-down)"
  const ends = [
    { key: "from", text: data?.from, x: sourceX, y: sourceY, side: sourcePosition, handle: sourceHandleId },
    { key: "to", text: data?.to, x: targetX, y: targetY, side: targetPosition, handle: targetHandleId },
  ]
  return (
    <>
      <BaseEdge id={id} path={path} style={{ strokeWidth: selected ? 2.5 : 1.5, strokeDasharray: up ? undefined : "5 5" }} />
      {ends.map((end) => (
        <circle key={end.key} cx={end.x} cy={end.y} r="3.5" fill={color} />
      ))}
      {up && data?.traffic && !reduced && (
        <circle r="4" fill="var(--lab-signal)">
          <animateMotion dur="1.6s" repeatCount="indefinite" path={path} />
        </circle>
      )}
      <EdgeLabelRenderer>
        {ends.map((end) => {
          if (!end.text) return null
          const [x, y] = labelPoint(end.x, end.y, end.side, end.handle)
          return (
            <span
              key={end.key}
              style={{ transform: `translate(-50%, -50%) translate(${x}px, ${y}px)` }}
              className="absolute rounded bg-background px-1 font-mono text-[10px] font-semibold text-foreground"
            >
              {end.text}
            </span>
          )
        })}
      </EdgeLabelRenderer>
    </>
  )
}

// Đặt ngoài component: tạo mới mỗi lần render làm React Flow dựng lại toàn bộ node.
const nodeTypes = { device: DeviceNodeView, zone: ZoneNodeView }
const edgeTypes = { cable: CableEdgeView }

const DRAG_TYPE = "application/x-lab-device"

export type PaletteItem = { kind: DeviceKind; label: string; prefix: string }

type CanvasProps = {
  initialNodes: LabNode[]
  initialEdges: CableEdge[]
  palette: readonly PaletteItem[]
  /** Nút phụ bên phải thanh công cụ (Lưu, Hỏi trợ lý...). */
  actions?: React.ReactNode
  /** Thiết bị đang chọn (kể cả thiết bị vừa thêm), để panel bên cạnh hiện đúng. Truyền hàm ổn định. */
  onSelectDevice?: (device: DeviceNode | null) => void
}

function Canvas({ initialNodes, initialEdges, palette, actions, onSelectDevice }: CanvasProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState<LabNode>(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState<CableEdge>(initialEdges)
  const { screenToFlowPosition } = useReactFlow()
  const area = React.useRef<HTMLDivElement>(null)

  const addDevice = (item: PaletteItem, screen: { x: number; y: number }) => {
    const position = screenToFlowPosition(screen)
    setNodes((current) => {
      const names = new Set(current.map((node) => (node.type === "device" ? node.data.name : "")))
      let n = 1
      while (names.has(`${item.prefix}${n}`)) n += 1
      const name = `${item.prefix}${n}`
      return [
        ...current.map((node) => ({ ...node, selected: false })),
        { id: crypto.randomUUID(), type: "device", position, selected: true, data: { kind: item.kind, name } },
      ]
    })
  }

  /** Bấm (hoặc Enter) thêm vào giữa khung nhìn: đường cho bàn phím và cảm ứng, vì kéo HTML5 không chạy trên cảm ứng. */
  const addToCenter = (item: PaletteItem) => {
    const box = area.current?.getBoundingClientRect()
    if (box) addDevice(item, { x: box.x + box.width / 2, y: box.y + box.height / 2 })
  }

  const selected = nodes.find((node): node is DeviceNode => node.type === "device" && node.selected === true) ?? null
  React.useEffect(() => onSelectDevice?.(selected), [onSelectDevice, selected])

  const connect = (connection: Connection) =>
    setEdges((current) => addEdge({ ...connection, type: "cable", data: { status: "up" } }, current))

  return (
    <div className="flex h-full min-h-0 min-w-0 flex-col">
      <div role="toolbar" aria-label="Thêm thiết bị" className="flex items-center gap-1 overflow-x-auto border-b bg-card px-2 py-1.5">
        {palette.map((item) => (
          <button
            key={item.kind}
            type="button"
            draggable
            onDragStart={(event) => {
              event.dataTransfer.setData(DRAG_TYPE, item.kind)
              event.dataTransfer.effectAllowed = "copy"
            }}
            onClick={() => addToCenter(item)}
            className="flex min-h-9 shrink-0 cursor-grab items-center gap-2 rounded-lg px-2.5 text-[13px] font-semibold hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
          >
            <DeviceIcon kind={item.kind} className="h-5 w-auto" />
            {item.label}
          </button>
        ))}
        {actions && <div className="ml-auto flex shrink-0 items-center gap-2 pl-3">{actions}</div>}
      </div>
      <div
        ref={area}
        className="min-h-0 flex-1"
        onDragOver={(event) => {
          if (!event.dataTransfer.types.includes(DRAG_TYPE)) return
          event.preventDefault()
          event.dataTransfer.dropEffect = "copy"
        }}
        onDrop={(event) => {
          const item = palette.find((entry) => entry.kind === event.dataTransfer.getData(DRAG_TYPE))
          if (!item) return
          event.preventDefault()
          addDevice(item, { x: event.clientX, y: event.clientY })
        }}
      >
        <ReactFlow<LabNode, CableEdge>
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={connect}
          connectionMode={ConnectionMode.Loose}
          minZoom={0.3}
          fitView
        >
          <Background gap={22} size={1.5} />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  )
}

/** Phần tử cha phải có chiều cao xác định, nếu không khung vẽ cao 0px. */
export function TopologyCanvas(props: CanvasProps) {
  return (
    <ReactFlowProvider>
      <Canvas {...props} />
    </ReactFlowProvider>
  )
}
