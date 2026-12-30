# Bố cục từng loại màn hình

Số đo lấy từ việc quan sát onenetlab.com ở 1440px (tháng 12/2026), làm tròn. Dùng làm điểm xuất phát.

## Khung chung

| Phần | Số đo |
| --- | --- |
| Header | Cao 60px (màn hình mô phỏng: 47px), nền trùng nền trang, viền dưới 1px. Logo trái, 4–5 mục giữa, ngôn ngữ + theme + đăng nhập phải |
| Mục menu | 14px đậm 600; mục hiện tại đổi cyan và gạch chân 2px |
| Menu cấp hai | Dãy viên thuốc căn giữa, cao 33px, chữ 14px; mục hiện tại nền cyan 17% |
| Nội dung | Rộng 86–92% màn hình, tối đa khoảng 1240px; khoảng cách khối 20px |
| Nút chính | Cao 44–52px, chữ 15px đậm 600, bo 9px |
| Ô chọn, select | Cao 41–44px, bo 10px, nền tối hơn panel chứa nó |

Trên điện thoại: menu chính gom vào nút ba gạch, menu cấp hai cuộn ngang, hai cột thành một. Header giữ ngôn ngữ, theme và đăng nhập.

Header dùng `<nav aria-label>`; mục hiện tại có `aria-current="page"`. Có liên kết "Chuyển tới nội dung chính" ở đầu trang.

## 1. Trang chủ

```
[ Tiêu đề 2 dòng (56px)    ]  [ Panel nổi 560px        ]
[ Mô tả 17px, tối đa 3 dòng]  [  sơ đồ 3 thiết bị      ]
[ Nút chính ] [ Nút phụ ]     [  console đang gõ       ]
------ dải 4 mục: icon + "157 bài lab" + mô tả ------
```

- Mã: `ConsolePanel`, `ExampleHome`. Nền `--lab-stage`, có thể đặt ảnh thật mờ phía sau với lớp phủ tối để chữ đạt 4.5:1.
- Dải số liệu phân cách bằng đường kẻ, không bọc thẻ. Mỗi mục là liên kết tới phần tương ứng.
- Phía dưới hero: danh sách có đường kẻ, không lặp lưới thẻ ba cột.

## 2. Lộ trình

```
[ Banner: tên, tổng số, nút "Bắt đầu / Học tiếp" | hình ]
                 [đầu cáp]
[ Chặng 1   ổ ]=--  |||
                    |||  --=[ ổ   Chặng 2 ]
[ Chặng 3   ổ ]=--  |||
```

- Mã: `CableRoadmap`. Banner nằm sát phía trên để đầu cáp trông như đi ra từ banner.
- Thẻ cao 132px, cách 20px; cột phải lệch xuống 76px. Đổi chiều cao thẻ thì sửa `CARD` **và** `h-[132px]`; đổi độ lệch thì sửa `STAGGER` cùng hai class `76px`; đổi khoảng trống đầu thì sửa `TOP` cùng `84px`.
- `current` là chặng đang học, lấy từ tiến độ thật. Rê chuột hoặc Tab chỉ cắm thử.
- Trên 8 chặng thì chia thành nhiều phần, vì bó dây quá dày.
- Dây uốn bằng thuộc tính CSS `d`. Trình duyệt không hỗ trợ sẽ nhảy thẳng tới vị trí mới, vẫn đúng.

## 3. Danh mục, kho bài

```
[ Banner thấp: tên, tổng số | ô tìm kiếm ]
[ Tất cả · Theo lộ trình · Cá nhân ]            [ Bộ lọc ]
[ Tủ rack 5 khay ]  [ Tên nhóm              33 bài ]
[ (380px)        ]  [ dòng bài ------------------- ]
```

- Mã: `RackNav`. Khay đang mở trượt ra 12px và sáng đèn cổng.
- Bên phải là danh sách dòng có đường kẻ, mỗi dòng 44–48px: tên bài, loại, độ khó. Không dùng thẻ.
- Độ khó bằng chấm phải kèm chữ cho trình đọc màn hình ("Độ khó 2 trên 3").
- Trên điện thoại, tủ rack chiếm hết bề ngang và nằm trên danh sách.

## 4. Luyện tập, thiết lập phiên

```
[ Banner ]
[ 01 Chọn bộ câu hỏi (2fr) ] [ 02 Thiết lập phiên (3fr)      ]
[  thẻ chọn (icon, mô tả,  ] [  3 select một hàng            ]
[  số câu)                 ] [  10 | 20 | 30 | 50 | Tất cả   ]
[                          ] [  công tắc trộn câu            ]
[                          ] [ ---------------------------- ]
[                          ] [ 10 câu, theo thứ tự  [Bắt đầu]]
```

- Mã: `LabPanel`, `LabChoiceGroup`, `ExamplePractice`. Select, Switch dùng primitive của dự án.
- Chân panel tóm tắt lựa chọn bằng lời ngay cạnh nút, và cập nhật theo từng thay đổi.
- Không có câu nào khớp bộ lọc: nói rõ lý do và cho nút xóa bộ lọc, đừng chỉ làm mờ nút.

## 5. Mô phỏng, sơ đồ

```
[ Header 47px                                             ]
[ Thiết bị kéo-thả ...        | Lưu | ... ] [ Panel 320px ]
[                                         ] [ thiết bị    ]
[   khung vẽ, nền chấm, vùng màu          ] [ đang chọn   ]
[ + - khung                      chú thích] [ danh sách   ]
```

- Mã: `TopologyCanvas`, `ExampleSimulator`; đọc `topology.md`.
- Trang cao đúng một màn hình (`100dvh`), chỉ các vùng bên trong cuộn.
- Panel bên phải đổi theo thiết bị đang chọn. Chưa chọn gì thì chỉ cách làm.
- Trên điện thoại: thanh công cụ cuộn ngang, panel thành tab dưới đáy (Sơ đồ, CLI, Cấu hình). Mẫu mới làm phần cuộn ngang; thanh tab cần dựng thêm.
- Vùng có màu nhạt 14% và nhãn đặc. Mỗi màu một nghĩa (Internet, biên, văn phòng...).

## 6. Màn hình "máy tính" lồng trong app

Lưới biểu tượng 3 cột trên nền hình riêng: ô bo 10px, 40px, mỗi ứng dụng một màu, tên 12px bên dưới. Đây là chỗ duy nhất được dùng nhiều màu, vì nó đóng vai một hệ điều hành bên trong app. Mỗi biểu tượng là `<button>` có tên.
