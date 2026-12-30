# Sơ đồ kéo-thả với React Flow 13

Mẫu `assets/topology-canvas.tsx` đã biên dịch và chạy thử với `@xyflow/react` 13.1.0, React 19. Tài liệu chính thức cho mô hình: <https://reactflow.dev/llms.txt>. Cần tra API nào thì đọc ở đó hoặc trong `node_modules/@xyflow/react/dist/index.d.ts`, đừng viết theo trí nhớ.

## Khác bản 12 (chỗ hay sai)

Đầy đủ: <https://reactflow.dev/learn/troubleshooting/migrate-to-v13>.

| Bản 12 | Bản 13 |
| --- | --- |
| `applyNodeChanges(changes, nodes)` | `changes.applyTo(nodes)`; hoặc dùng `useNodesState` |
| `applyEdgeChanges(changes, edges)` | `changes.applyTo(edges)`; hoặc dùng `useEdgesState` |
| `useStore(...)` | Tách theo loại: `useNodesStore`, `useEdgesStore`, `useViewportStore`... |
| `useHandleConnections` | `useNodeConnections` |
| Prop `colorMode` | Bỏ. Tự theo hệ thống hoặc class `.dark`; ép bằng `forceColorMode` |
| CSS thường | CSS nằm trong `@layer xyflow` |

Dự án đang ở bản 12 thì giữ nguyên bản đó và sửa mẫu theo bảng này; không tự nâng bản lớn.

## Mô hình dữ liệu

- `DeviceNode`: `data.kind`, `data.name`, `data.address`, `data.ports`. `ports: { bottom: 3 }` tạo ba cổng `bottom-0`, `bottom-1`, `bottom-2`.
- `ZoneNode`: vùng màu, có `width`, `height`, `zIndex: -1`. Thiết bị thuộc vùng có `parentId` và tọa độ tính theo góc vùng. **Vùng phải đứng trước** thiết bị con trong mảng.
- `CableEdge`: `data.from`, `data.to` là tên cổng hai đầu; `status`; `traffic`. Cáp đứt vẽ nét đứt và chấm xám, nên không chỉ phân biệt bằng màu.
- Lưu lab bằng `useReactFlow().toObject()`, kèm số phiên bản của định dạng. Kiểm tra dữ liệu khi đọc lại, nhất là lab do người khác chia sẻ.

## Bẫy

- Phần tử cha không có chiều cao thì khung vẽ cao 0px. Trong grid hoặc flex cần thêm `min-h-0 min-w-0`.
- `nodeTypes` và `edgeTypes` khai báo ngoài component.
- `useReactFlow` chỉ chạy bên trong `ReactFlowProvider`.
- Kéo-thả HTML5 không chạy trên màn hình cảm ứng: luôn giữ đường bấm-để-thêm.
- `ConnectionMode.Loose` cho nối hai cổng bất kỳ. Quy tắc nghiệp vụ (cổng đã có cáp, tự nối vào chính nó) đặt ở `isValidConnection`; mẫu chưa có.
- Nút, ô nhập bên trong node cần class `nodrag` để không bị kéo theo.
- Ẩn cổng bằng `opacity`, không bằng `display: none`, vì React Flow cần đo vị trí.
- Trên 100 thiết bị: bọc node bằng `React.memo`, bật `onlyRenderVisibleElements`, tắt gói tin chạy.

## Chưa có trong mẫu

Hoàn tác và làm lại, sao chép và dán, đường gióng, tự sắp xếp (React Flow xếp các ví dụ này vào gói Pro, nên phải tự viết hoặc mua), ghi chú, vẽ vùng mới, đổi tên thiết bị, lưu, và toàn bộ phần mô phỏng mạng. Nói rõ với người dùng phần nào chỉ là giao diện.
