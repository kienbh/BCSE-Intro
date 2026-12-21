# SV08 — mock trang chủ

## Bản 03 — kế thừa khung chương trình, chỉnh trục căn

Mở `http://127.0.0.1:8088/docs/sv08-mock/v3.html`.

- Hero, tiêu đề các mục và nội dung dùng chung lề, hai cột bằng nhau và khoảng cách cột nhất quán. Thanh dịch vụ chia bốn ô bằng nhau.
- Khung 135/152 TC đọc trực tiếp từ `data/curriculum-135.ts` và `curriculum-152.ts`; chọn năm hiển thị đủ danh sách bắt buộc, tự chọn và ghi chú của năm đó.
- Hai trang `curriculum-135.html` / `curriculum-152.html` render từ chính `CurriculumFlow.tsx` / `CurriculumFlow152.tsx`, giữ sơ đồ 8 học kỳ, mã học phần, tiên quyết, nhánh định hướng và tốt nghiệp. Khôi phục sự kiện in sau render tĩnh và bổ sung chuyển sáng/tối. CSS adapter sửa vòng tham chiếu token khi đặt component vào trang độc lập.
- Bổ sung triết lý khai phóng, phát triển bền vững và liên ngành từ nội dung SV08. Các phần faculty, projects, publications chưa chuyển đầy đủ vào mock; đây vẫn là prototype trang chủ.
- Nội dung là snapshot từ repo, không thay cho kiểm tra văn bản đào tạo. Chạy `node docs/sv08-mock/build-v3.cjs` để cập nhật snapshot từ source, rồi `verify-v3.cjs` với đường dẫn Playwright để kiểm tra.
- Đã kiểm tra khớp toàn bộ chuỗi học phần/ghi chú qua 8 lựa chọn khung × năm, tổng 135/152 TC, 8 học kỳ của từng sơ đồ gốc, tab bàn phím, các mép căn và cột desktop, reflow 320–1440px, chuyển theme và lời gọi in. Chưa kiểm nghiệm đầu ra máy in vật lý.

Ngày: 2026-10-05. Áp dụng skill `bcse-frontend` dùng chung trong `D:/files/.agents/skills/`.

Hướng thị giác: học thuật, gần gũi, rõ ràng; dùng nhịp trang biên tập, nền giấy, chữ xanh mực và ảnh thực hành thật để kết nối thông tin chương trình với đời sống sinh viên.

## Mở bản thử

Từ thư mục `bcse-intro`, chạy:

```powershell
python -m http.server 8088 --bind 127.0.0.1 --directory D:\files\bcse-intro
```

Mở `http://127.0.0.1:8088/docs/sv08-mock/`. Có thể mở trực tiếp `index.html`; đường dẫn ảnh tương đối vẫn hoạt động. Máy chủ chỉ phục vụ local. Đây là mock tĩnh nằm trong docs, chưa gắn vào trang chủ Next.js hay deploy.

## Những phần có thể thử

- Menu di động: mở/đóng, Escape, chọn liên kết.
- Chuyển sáng/tối, lưu lựa chọn riêng của mock.
- Mở/đóng nội dung năm định hướng bằng chuột hoặc bàn phím.
- Điều hướng nội trang; liên kết dịch vụ và thông tin dẫn ra website hiện có.

## Nguồn và giới hạn

Nội dung gốc: `data/specializations.ts`, `data/facilities.ts`, `data/research.ts`, `lib/i18n.tsx`; dịch vụ đối chiếu `../bcse-id/src/data/apps.ts`. Copy giới thiệu được viết lại cho mock. Không đưa vào số liệu tuyển sinh hoặc kết quả việc làm chưa xác minh.

Ảnh: `public/images/facilities/room-3204.jpg` và `workshop.jpg`. Kích thước ảnh gốc hạn chế; nên thay bằng ảnh gốc lớn hơn khi triển khai. Wordmark chữ “bcse.” là đề xuất cho mock, chưa phải thay đổi nhận diện đã duyệt.

Mock chỉ có tiếng Việt và trang chủ. Các URL ngoài lấy từ source, chưa kiểm tra tình trạng vận hành hoặc SSO. Đây chưa phải chứng nhận WCAG hay kiểm thử người dùng.

## Kiểm tra

`verify.cjs` dùng Playwright + Microsoft Edge: ảnh tải được, theme đổi, menu di động/Escape, disclosure, không tràn ngang tại 320/390/768/1280 px, skip link là điểm Tab đầu tiên, không lỗi JavaScript trên trang. Ảnh desktop/mobile/dark được tạo tại đây để review.

```powershell
node docs/sv08-mock/verify.cjs <đường-dẫn-package-playwright>
```
