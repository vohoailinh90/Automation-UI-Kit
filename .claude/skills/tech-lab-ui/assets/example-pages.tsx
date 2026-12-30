import { ArrowRight, BookOpen, FolderOpen, Globe, Network, Shield, Terminal } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/ui/button"

import { CableRoadmap } from "./cable-roadmap"
import { ConsolePanel } from "./console-panel"
import { DeviceIcon } from "./device-icons"
import { LabBanner, LabChoiceGroup, LabContainer, LabPanel, RackNav } from "./lab-ui"
import { type CableEdge, type DeviceNode, type LabNode, type PaletteItem, TopologyCanvas, type ZoneNode } from "./topology-canvas"

/** Bốn màn hình ví dụ để chép rồi sửa. Nội dung là dữ liệu mẫu: thay bằng dữ liệu thật của sản phẩm. */

const CONSOLE = [
  { prompt: "R1(config)#", text: "interface g0/0" },
  { prompt: "R1(config-if)#", text: "ip address 192.168.1.1 255.255.255.0" },
  { prompt: "R1(config-if)#", text: "no shutdown" },
  { prompt: "R1(config-if)#", text: "end" },
  { prompt: "R1#", text: "ping 192.168.1.10" },
  { text: "Success rate is 100 percent (5/5)", tone: "ok" },
] as const

const HERO_DEVICES = [
  { kind: "router", name: "R1", detail: "192.168.1.1" },
  { kind: "switch", name: "SW1", detail: "VLAN 1" },
  { kind: "laptop", name: "PC1", detail: "192.168.1.10" },
] as const

export function ExampleHome() {
  return (
    <div className="bg-[var(--lab-stage)] text-[var(--lab-stage-text)]">
      <LabContainer className="grid items-center gap-10 py-12 lg:grid-cols-[1fr_minmax(0,560px)] lg:py-20">
        <div>
          <h1 className="text-[clamp(2.1rem,1.3rem+3vw,3.5rem)] leading-[1.22] font-bold tracking-[-0.04em] text-balance">
            Dựng mạng thật,{" "}
            <span className="bg-linear-to-r from-[#5cb8ff] to-[var(--lab-stage-ok)] bg-clip-text text-transparent">ngay trên trình duyệt.</span>
          </h1>
          <p className="mt-5 max-w-md text-[17px] leading-7 text-[var(--lab-stage-muted)]">
            Kéo thả thiết bị, gõ lệnh cấu hình và xem gói tin chạy qua sơ đồ của bạn.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#lab">
                Bắt đầu lab đầu tiên <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <a
              href="#sim"
              className="inline-flex h-10 items-center rounded-md border border-[var(--lab-stage-line)] bg-[var(--lab-stage-raised)] px-6 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lab-stage-signal)]"
            >
              Mở mô phỏng
            </a>
          </div>
        </div>
        <ConsolePanel title="LAN 192.168.1.0/24" devices={HERO_DEVICES} lines={CONSOLE} />
      </LabContainer>
    </div>
  )
}

const STEPS = [
  { href: "#cli", title: "Làm quen với CLI", description: "Chế độ lệnh, cấu hình và SSH", meta: "18 lab", icon: <Terminal /> },
  { href: "#net", title: "Nền tảng mạng", description: "Thiết bị, kết nối và gói tin", meta: "39 bài", icon: <Globe /> },
  { href: "#sw", title: "Chuyển mạch", description: "VLAN, trunk, STP và EtherChannel", meta: "44 lab", icon: <Network /> },
  { href: "#rt", title: "Định tuyến", description: "Địa chỉ IPv4, SVI và tuyến tĩnh", meta: "8 lab", icon: <Network /> },
  { href: "#ip", title: "Dịch vụ IP", description: "DHCP, chuyển tiếp và NAT", meta: "4 lab", icon: <Globe /> },
  { href: "#sec", title: "Bảo mật mạng", description: "ACL, bảo mật cổng và truy cập từ xa", meta: "5 lab", icon: <Shield /> },
]

export function ExampleRoadmap() {
  return (
    <LabContainer className="py-6">
      <LabBanner
        title="Lộ trình học"
        description="6 chặng, học theo thứ tự hoặc mở thẳng chặng bạn cần."
        visual={
          <div className="flex items-end gap-6">
            <DeviceIcon kind="router" className="h-20" />
            <DeviceIcon kind="switch" className="h-28" />
            <DeviceIcon kind="server" className="h-36" />
          </div>
        }
      />
      <CableRoadmap label="Các chặng học" steps={STEPS} current={0} />
    </LabContainer>
  )
}

const SETS = [
  { value: "core", title: "Bộ câu hỏi chính", description: "Song ngữ, có giải thích từng câu", meta: "246 câu", icon: <BookOpen /> },
  { value: "exam", title: "Đề tiếng Anh", description: "7 phần, có lời giải", meta: "504 câu", icon: <FolderOpen /> },
  { value: "diagram", title: "Câu hỏi có sơ đồ", description: "Phân tích kết nối và xử lý sự cố", meta: "26 câu", icon: <Network /> },
] as const
const COUNTS = ["10", "20", "30", "50"].map((value) => ({ value, title: value }))
const GROUPS = [
  { value: "basic", title: "Nền tảng", meta: "33 lab", ports: 6 },
  { value: "switching", title: "Chuyển mạch", meta: "55 lab", ports: 16 },
  { value: "routing", title: "Định tuyến", meta: "23 lab", ports: 8 },
  { value: "security", title: "Dịch vụ và bảo mật", meta: "36 lab", ports: 10 },
] as const

export function ExamplePractice() {
  const [set, setSet] = React.useState<(typeof SETS)[number]["value"]>("core")
  const [count, setCount] = React.useState("10")
  const [group, setGroup] = React.useState<(typeof GROUPS)[number]["value"]>("basic")
  return (
    <LabContainer className="grid gap-5 py-6">
      <LabBanner title="Luyện tập" description="Chọn bộ câu hỏi và luyện theo nhịp của bạn." />
      <div className="grid gap-5 lg:grid-cols-[2fr_3fr]">
        <LabPanel step={1} title="Chọn bộ câu hỏi">
          <LabChoiceGroup legend="Bộ câu hỏi" hideLegend options={SETS} value={set} onValueChange={setSet} />
        </LabPanel>
        <LabPanel step={2} title="Thiết lập phiên luyện" className="flex flex-col">
          <LabChoiceGroup legend="Số câu mỗi phiên" layout="segments" options={COUNTS} value={count} onValueChange={setCount} />
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4 lg:mt-auto">
            <p className="text-sm text-muted-foreground">
              <strong className="text-lg text-foreground tabular-nums">{count}</strong> câu, theo thứ tự
            </p>
            <Button size="lg">Bắt đầu luyện</Button>
          </div>
        </LabPanel>
      </div>
      <div className="max-w-md">
        <RackNav label="Nhóm lab" items={GROUPS} value={group} onValueChange={setGroup} />
      </div>
    </LabContainer>
  )
}

const zone = (id: string, label: string, color: string, x: number, y: number, width: number, height: number): ZoneNode => ({
  id, type: "zone", position: { x, y }, width, height, zIndex: -1, data: { label, color },
})
const device = (id: string, parentId: string, x: number, y: number, data: DeviceNode["data"]): DeviceNode => ({
  id, type: "device", parentId, position: { x, y }, data,
})
const cable = (source: string, out: string, target: string, into: string, from: string, to: string, extra?: CableEdge["data"]): CableEdge => ({
  id: `${source}-${target}`, type: "cable", source, sourceHandle: out, target, targetHandle: into, data: { from, to, ...extra },
})

// Vùng phải đứng trước thiết bị con trong mảng: React Flow yêu cầu cha có trước con.
const NODES: LabNode[] = [
  zone("internet", "Internet", "#38bdf8", 0, 0, 370, 150),
  zone("edge", "Biên mạng", "#fbb03b", 430, 0, 330, 150),
  zone("office", "Văn phòng", "#8ea6ff", 0, 210, 760, 330),
  device("web", "internet", 24, 44, { kind: "server", name: "WEB1", address: "198.51.100.10/24" }),
  device("isp", "internet", 272, 44, { kind: "router", name: "ISP" }),
  device("fw", "edge", 28, 44, { kind: "firewall", name: "FW1" }),
  device("r1", "edge", 218, 44, { kind: "router", name: "R1" }),
  device("sw1", "office", 316, 50, { kind: "switch", name: "SW1", ports: { bottom: 3 } }),
  device("ap1", "office", 560, 50, { kind: "ap", name: "AP1" }),
  device("pc1", "office", 90, 220, { kind: "pc", name: "PC1", address: "192.168.10.10/24" }),
  device("pc2", "office", 290, 220, { kind: "pc", name: "PC2", address: "192.168.20.10/24" }),
  device("lap1", "office", 490, 220, { kind: "laptop", name: "LAPTOP1", address: "192.168.50.10/24" }),
]
const EDGES: CableEdge[] = [
  cable("web", "right-0", "isp", "left-0", "Eth0", "Gi0/0"),
  cable("isp", "right-0", "fw", "left-0", "Gi0/1", "Gi0/0", { status: "down" }),
  cable("fw", "right-0", "r1", "left-0", "Gi0/1", "Gi0/2"),
  cable("r1", "bottom-0", "sw1", "top-0", "Gi0/0", "Gi0/8", { traffic: true }),
  cable("sw1", "right-0", "ap1", "left-0", "Gi0/7", "Gi0"),
  cable("sw1", "bottom-0", "pc1", "top-0", "Gi0/1", "Eth0"),
  cable("sw1", "bottom-1", "pc2", "top-0", "Gi0/2", "Eth0", { traffic: true }),
  cable("sw1", "bottom-2", "lap1", "top-0", "Gi0/3", "Eth0"),
]
const PALETTE: PaletteItem[] = [
  { kind: "router", label: "Router", prefix: "R" },
  { kind: "firewall", label: "Firewall", prefix: "FW" },
  { kind: "switch", label: "Switch", prefix: "SW" },
  { kind: "ap", label: "AP", prefix: "AP" },
  { kind: "server", label: "Server", prefix: "SRV" },
  { kind: "pc", label: "PC", prefix: "PC" },
  { kind: "laptop", label: "Laptop", prefix: "LAPTOP" },
]

export function ExampleSimulator() {
  const [selected, setSelected] = React.useState<DeviceNode | null>(null)
  return (
    <div className="grid h-dvh grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,1fr)_320px] lg:grid-rows-1">
      <h1 className="sr-only">Mô phỏng mạng</h1>
      <TopologyCanvas
        initialNodes={NODES}
        initialEdges={EDGES}
        palette={PALETTE}
        actions={<Button size="sm">Lưu lab</Button>}
        onSelectDevice={setSelected}
      />
      <aside aria-label="Thiết bị đang chọn" className="border-t bg-card p-4 lg:border-t-0 lg:border-l">
        {selected ? (
          <div className="flex items-center gap-3">
            <DeviceIcon kind={selected.data.kind} className="h-10" />
            <div>
              <h2 className="font-bold">{selected.data.name}</h2>
              <p className="font-mono text-xs text-muted-foreground">{selected.data.address ?? "Chưa có địa chỉ IP"}</p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Chọn một thiết bị trong sơ đồ để cấu hình.</p>
        )}
      </aside>
    </div>
  )
}
