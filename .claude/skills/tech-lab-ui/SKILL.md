---
name: tech-lab-ui
description: Thiết kế và dựng giao diện app kiểu "phòng lab kỹ thuật" như OneNetLab - nền xanh navy gần đen, xanh dương làm nút, cyan làm tín hiệu, font Be Vietnam Pro, đồ vật của ngành trở thành điều hướng (cáp mạng là lộ trình, tủ rack là danh mục), sơ đồ kéo-thả và console. Dùng khi người dùng muốn giao diện giống OneNetLab, app học tập hoặc mô phỏng kỹ thuật, trình soạn sơ đồ mạng/luồng/hệ thống, trang lộ trình theo chặng, màn hình luyện tập hay thi thử, hoặc nói "tối, công nghệ, kiểu lab". Không dùng cho dashboard, bảng dữ liệu, form nội bộ thông thường khi người dùng không yêu cầu phong cách này. Build dark navy technical-lab app interfaces with topology canvas, cable roadmap, rack navigation and console hero (React, Tailwind v4, shadcn).
---

# Tech Lab UI

Giao diện này đẹp vì **đồ vật thật của ngành làm việc của giao diện**, không phải vì nền tối và viền xanh. Bó cáp *là* lộ trình học. Khay trong tủ rack *là* bộ lọc danh mục. Console *là* phần giới thiệu sản phẩm. Phần còn lại cố ý bình thường: thẻ phẳng, viền 1px, một màu nút.

Bỏ ý tưởng đó mà chỉ giữ màu thì kết quả là một trang tối giống mọi trang tối khác.

## Quy trình

1. **Chốt đồ vật chủ đạo.** Hỏi: người trong nghề này chạm vào vật gì mỗi ngày, và vật đó vốn đã thể hiện *thứ tự*, *nhóm* hay *kết nối* nào? Ghép vật với việc của màn hình theo bảng dưới. Mỗi màn hình **một** vật chủ đạo.
2. **Chọn loại màn hình** trong [references/screens.md](references/screens.md) và theo bố cục, số đo ở đó.
3. **Chép mã mẫu** cần dùng từ `assets/` (bảng dưới), rồi sửa nội dung. Đừng viết lại từ đầu: các lỗi khó thấy đã được xử lý trong đó.
4. **Có sơ đồ kéo-thả** thì đọc [references/topology.md](references/topology.md) trước khi viết. React Flow 13 khác bản 12 mà phần lớn ví dụ trên mạng đang dùng.
5. **Chụp màn hình và rà** theo mục "Kiểm trước khi giao". Chưa mở trình duyệt xem thì chưa xong.

| Việc của màn hình | Mạng máy tính | Điện tử | Bếp | Âm nhạc |
| --- | --- | --- | --- | --- |
| Tiến trình có thứ tự | Dây cáp cắm vào ổ | Đường mạch nối linh kiện | Ray phiếu gọi món | Track theo dòng thời gian |
| Nhóm, danh mục | Khay trong tủ rack | Ngăn hộp linh kiện | Kệ gia vị | Khe module synth |
| Kết nối tự do | Sơ đồ mạng | Sơ đồ nguyên lý | Sơ đồ trạm bếp | Dây patch |
| Giới thiệu sản phẩm | Console chạy lệnh thật | Máy hiện sóng | Phiếu món đang chạy | Dạng sóng đang phát |

Ngành khác thì tự điền cột mới. Không tìm được vật nào khớp thì dùng danh sách thường, đừng ép ẩn dụ.

## Mã mẫu

Chép vào một thư mục, ví dụ `src/components/tech-lab/`. Các file gọi nhau bằng đường dẫn tương đối và cần `cn` ở `@/lib/utils` (chuẩn shadcn), Tailwind v4, React 18 trở lên.

| File | Có gì | Cần thêm |
| --- | --- | --- |
| `assets/tech-lab.css` | Token sáng và tối, nối màu vào React Flow. **Luôn cần** | Hai font (dưới) |
| `assets/lab-ui.tsx` | `LabContainer`, `LabBanner`, `LabPanel`, `LabChoiceGroup`, `RackNav` | |
| `assets/device-icons.tsx` | 7 hình thiết bị tự vẽ, đổi màu bằng biến CSS | |
| `assets/console-panel.tsx` | Hero: sơ đồ nhỏ và console tự gõ | `device-icons`, `use-reduced-motion` |
| `assets/cable-roadmap.tsx` | Lộ trình 4–8 chặng, hai cột, trên điện thoại còn một cột | |
| `assets/topology-canvas.tsx` | Sơ đồ kéo-thả: thiết bị, vùng, cáp, nhãn cổng, gói tin chạy | `@xyflow/react@^13`, `device-icons`, `use-reduced-motion` |
| `assets/example-pages.tsx` | Bốn trang ví dụ lắp từ các phần trên | `lucide-react`, `Button` của shadcn |

Font: `npm i @fontsource/be-vietnam-pro @fontsource/jetbrains-mono`, rồi import các độ đậm 400, 600, 700 (mono: 400) ở file vào của app. Cài thêm gói vào dự án có sẵn thì nói cho người dùng biết.

Nạp `tech-lab.css` **sau** file CSS chính, rồi:

- **Cả app theo kiểu này**: đặt class `tech-lab` trên `<html>`, cạnh class `dark`.
- **Chỉ một trang**: đặt `tech-lab bg-background` trên phần tử bọc trang. Dialog, Select, Dropdown của Radix render ra ngoài phần tử đó, nên phải thêm `className="tech-lab"` cho phần `...Content` của chúng, nếu không chúng hiện màu của app cũ.

Không sửa token ở `:root` hay primitive dùng chung cho hợp một trang.

## Luật hình thức

**Màu**
- Nền, thẻ, viền cùng một sắc navy, chênh nhau vài nấc sáng. Không dùng đen thuần, không dùng xám trung tính.
- Hai màu, hai việc: **xanh dương** (`primary`) chỉ cho nút hành động chính, mỗi vùng một nút. **Cyan** (`--lab-signal`) cho mục đang chọn, liên kết, prompt. Đừng đổi vai.
- Xanh lá, cam, đỏ chỉ mang nghĩa: trạng thái, loại vùng, màu dây thật. Không dùng để trang trí.
- Chữ gradient: tối đa một cụm trong hero của trang chủ.
- Hero, banner, console, tủ rack **luôn tối** ở cả theme sáng (biến `--lab-stage-*`). Phần còn lại đổi theo theme.

**Chữ**
- Be Vietnam Pro cho mọi thứ đọc. Mono **chỉ** cho thứ máy in ra: IP, lệnh, tên cổng.
- Tiêu đề lớn siết chữ -0.035em, nhưng dòng tối thiểu 1.2: dấu tiếng Việt chồng hai tầng (ế, ộ) sẽ chạm dòng trên nếu thấp hơn.
- Không viết hoa toàn bộ nhãn.

**Hình khối**
- Bo góc theo cấp: banner 18px, panel 16px, thẻ 14px, ô chọn 10px, nút 8–9px. Phần tử bên trong bo nhỏ hơn phần tử bọc.
- Phân lớp bằng viền 1px và nền sáng hơn một nấc. Không đổ bóng thẻ, không phát sáng quanh thẻ; bóng chỉ cho panel nổi trong hero.
- Mục đang chọn luôn có **đủ ba**: viền cyan, nền `accent`, và dấu không phải màu (dây cắm vào, khay trượt ra, radio đã chọn).
- Số thứ tự "01, 02" chỉ khi là các bước thật.

**Chuyển động**
- Mỗi trang một chuyển động đáng nhớ, do người dùng gây ra: dây cắm vào, khay trượt ra. 150–260ms, `--lab-ease`.
- Console gõ một lượt rồi dừng. Gói tin chỉ chạy trên cáp đang có lưu lượng thật.
- `<animateMotion>` và chữ gõ bằng JS không nghe theo CSS, nên phải dùng hook `useReducedMotion`.

**Hình minh họa**
- Vẽ thiết bị theo ngôn ngữ của `device-icons.tsx`: ba mặt phẳng, ba sắc của một màu, cùng góc nhìn. Icon giao diện (menu, tìm kiếm) vẫn dùng bộ icon của dự án.
- Icon topology của Cisco được dùng tự do nhưng **cấm chỉnh sửa**, kể cả đổi màu. Vì vậy phải vẽ riêng.
- Banner cần ảnh mà chưa có ảnh thật thì ghép hình thiết bị như `ExampleRoadmap`, và báo người dùng chỗ nên thay bằng ảnh.

## Giới hạn khi mượn phong cách

Mượn cách nghĩ, không sao chép sản phẩm của người khác: không dùng logo, ảnh, câu chữ, tên trợ lý hay mã nguồn của OneNetLab hoặc của trang tham chiếu nào. Dự án có thương hiệu riêng thì đổi `--primary`, `--lab-signal`, `--accent` ở **cả hai** khối của `tech-lab.css`, và chọn đồ vật chủ đạo của ngành đó.

Số liệu, lệnh và kết quả hiện trên giao diện phải là thật hoặc ghi rõ là mẫu. Console trong hero phải chạy ra đúng như vậy trong sản phẩm.

## Kiểm trước khi giao

- [ ] Đã xem ảnh chụp ở 1440 và 390px, cả tối lẫn sáng. Không tràn ngang.
- [ ] Che logo đi vẫn đoán được app thuộc ngành nào. Không đoán được nghĩa là thiếu đồ vật chủ đạo.
- [ ] Mỗi vùng chỉ có một nút xanh dương.
- [ ] Đi hết trang bằng Tab, mũi tên và Enter; viền focus luôn thấy.
- [ ] Mỗi thao tác kéo có cách bấm tương đương (bấm thiết bị trên thanh công cụ là thêm vào giữa sơ đồ).
- [ ] axe không báo lỗi ở cả hai theme. Đổi màu thì chạy lại.
- [ ] Bật giảm chuyển động: console hiện đủ chữ, gói tin biến mất, dây không trượt.
- [ ] Dialog và Select mở ra đúng màu.
- [ ] Tên dài, danh sách rỗng, địa chỉ IPv6 không làm vỡ thẻ.
