# Dịch vụ BCSE 3D (front page cho SV08)

Trang tĩnh, không cần build: `index.html` + `app.js` + Three.js trong `vendor/` (không dùng CDN).

```sh
python3 -m http.server 8090      # rồi mở http://localhost:8090  (mở thẳng file:// không chạy được vì fetch JSON)
```

| Đường dẫn | Nội dung |
|---|---|
| `data/services.json` | 19 dịch vụ (tên, mô tả, URL, nhóm, đang chạy/sắp ra mắt), lấy từ sv08.bcse-vju.com/services |
| `logos/svg/<id>.svg` | Bộ logo đồng bộ, sinh bằng `node tools/make_logos.mjs` |
| `logos/index.html` | Bảng xem trước tất cả logo, kèm logo gốc để so sánh |
| `logos/original/` | Logo gốc tải về: Compass (sv02), Kokoro (sv06), Guild (sv15), λ Lab, VJU |
| `tools/icons/` | Icon Lucide (giấy phép ISC, `LICENSE-lucide`) |

**Thêm / sửa dịch vụ:** sửa `data/services.json` (dùng `"icon"` là tên icon Lucide có trong `tools/icons/`, hoặc `"glyph"` là 1 chữ như 声, λ), chạy `node tools/make_logos.mjs`, tải lại trang. Thêm icon mới: chép từ https://lucide.dev (gói `lucide-static`) vào `tools/icons/`.

**Deploy lên SV08:** chép cả thư mục (trừ `tools/`, `logos/original/`) vào thư mục web tĩnh, hoặc vào `public/3d/` của app Next.js hiện tại để có `https://sv08.bcse-vju.com/3d/`.
