# Rà soát & chấm điểm giao diện toàn hệ sinh thái BCSE — 21/12/2026

> Phạm vi: 20 cổng (SV01–SV20, SV04 nay là `gamification.bcse-vju.com`) + `id.bcse-vju.com`.
> Phương pháp: chụp live 2 cỡ (1440px & 390px) + đo tự động (chữ <12px, vùng chạm <40px, nhãn, alt, focus-visible, lỗi console, tốc độ, Umami) + 6 agent chấm song song theo **cùng một thang 8 tiêu chí / 100 điểm** (chuẩn ui-ux-pro-max + quy tắc riêng của thầy: *mobile ít chữ, không thu nhỏ chữ*; nguyên tắc #5.7 widget Báo lỗi), mỗi điểm số có bằng chứng (ảnh / số đo / file:dòng). Màn hình sau đăng nhập chấm qua mã nguồn (ghi độ tin cậy TB).
> Đối chiếu chéo: SV15 −2 và SV11 −1 ở T2 để đồng chuẩn với SV18 (chữ 13–14px ở màn chính).
> Báo cáo chi tiết từng nhóm (A…F), ảnh chụp, thang chấm, script đo: `D:\files\_audits\ui-2026-12\`.

## 1. Bức tranh toàn cảnh

**Trung bình 58,5/100 — hệ đang ở mức "dùng được" (C).** Không cổng nào đạt A. Phân bố: **B ×2 · C ×12 · D ×4 · E ×2**.

| # | Cổng | App | Điểm | Hạng | T1 a11y /15 | T2 Mobile /15 | T3 Phong cách /15 | T4 Chữ-màu /10 | T5 Điều hướng /10 | T6 Luồng /15 | T7 Kỹ thuật /10 | T8 Hệ sinh thái /10 | Tin cậy |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | sv13 | Cổng khóa luận | **77** | B | 13 | 11 | 11 | 8 | 8 | 12 | 8 | 6 | TB |
| 2 | sv15 | VJU Common Courses Task Force (GV) | **72** | B | 12 | 9 | 12 | 9 | 8 | 11 | 7 | 4 | TB |
| 3 | sv18 | BCSE Tracker | 69 | C | 11 | 8 | 11 | 7 | 7 | 11 | 7 | 7 | TB |
| 4 | sv11 | "Một mùa tri ân 20/11" (game sự kiện) | 69 | C | 12 | 10 | 12 | 7 | 6 | 10 | 7 | 5 | TB |
| 5 | sv06 | Kokoro (wellbeing) | 67 | C | 7 | 10 | 11 | 7 | 7 | 12 | 8 | 5 | Cao |
| 6 | sv02 | Compass | 66 | C | 9 | 9 | 10 | 7 | 6 | 11 | 7 | 7 | TB |
| 7 | sv14 | Hardware Lab | 65 | C | 9 | 9 | 11 | 7 | 7 | 11 | 6 | 5 | TB |
| 8 | id | bcse-id SSO + dashboard | 63 | C | 9 | 9 | 8 | 5 | 7 | 10 | 8 | 7 | TB |
| 9 | sv12 | Code Arena | 62 | C | 11 | 8 | 11 | 6 | 7 | 10 | 5 | 4 | TB |
| 10 | sv20 | Lambda Codex Campus (LMS) | 61 | C | 6 | 8 | 9 | 7 | 6 | 10 | 8 | 7 | TB |
| 11 | sv03 | λ Lab (AIoT) | 60 | C | 9 | 6 | 10 | 6 | 7 | 11 | 6 | 5 | Cao |
| 12 | sv01 | Tủ sách BCSE | 58 | C | 7 | 6 | 11 | 6 | 6 | 10 | 7 | 5 | Cao |
| 13 | sv05 | Ops Center / Pulse (đã khóa sau SSO) | 58 | C | 10 | 8 | 10 | 6 | 5 | 7 | 8 | 4 | TB |
| 14 | sv08 | Cổng chung BCSE Intro | 56 | C | 8 | 6 | 10 | 6 | 6 | 9 | 5 | 6 | Cao |
| 15 | sv09 | Career Portal (thực tập) | 53 | D | 9 | 9 | 8 | 6 | 4 | 9 | 5 | 3 | TB |
| 16 | sv19 | Hygieia Lab | 50 | D | 7 | 8 | 9 | 6 | 6 | 6 | 5 | 3 | Cao |
| 17 | sv16 | Lambda Codex (cây tri thức) | 47 | D | 6 | 4 | 10 | 6 | 5 | 6 | 7 | 3 | TB |
| 18 | sv04 | Monster Go (gamification, khóa Basic Auth) | 41 | D | 7 | 6 | 8 | 4 | 5 | 6 | 4 | 1 | Thấp |
| 19 | sv17 | Δ Demeter Lab | 38 | E | 6 | 4 | 9 | 4 | 4 | 4 | 6 | 1 | Cao |
| 20 | sv10 | In 3D Hòa Lạc | 38 | E | 5 | 6 | 10 | 5 | 4 | 2 | 5 | 1 | Cao |
| — | sv07 | Aura Brew | N/A | — | tên miền sv07 đã gỡ (NXDOMAIN), app sống ở aurabrew.net — ngoài hệ | | | | | | | | |

**Trung bình theo tiêu chí (% của điểm tối đa):** T3 Phong cách 67% · T7 Kỹ thuật 64% · T4 Chữ-màu 62% · T5 Điều hướng 60% · T6 Luồng 59% · T1 a11y 58% · **T2 Mobile 51%** · **T8 Tích hợp hệ sinh thái 44%** (yếu nhất).

**Đọc nhanh:** các cổng *đẹp* hơn là *dễ dùng trên điện thoại* và *nối với nhau*. Phong cách từng cổng khá (T3 cao nhất) nhưng mỗi cổng một thương hiệu riêng; điểm thấp nhất nằm đúng ở hai thứ thầy quan tâm nhất: mobile và tính "một hệ sinh thái".

## 2. Lỗi hệ thống (lặp ở nhiều cổng → sửa một lần cho cả hệ)

| Lỗi | Phạm vi | Hệ quả | Cách sửa một lần |
|---|---|---|---|
| **Không có widget "Báo lỗi / góp ý" (#5.7)** | 19/20 — chỉ SV20 đạt chuẩn (SV12 có link footer, SV18 có ô góp ý thiếu nhãn) | Thầy không nhận được phản hồi từ SV trong app | Tách widget SV20 (`lms-app/templates/base.html` 48–80) thành **snippet JS dùng chung** + 1 API nhận báo cáo (đặt ở bcse-id hoặc SV05), nhúng 1 dòng `<script>` vào mọi cổng |
| **Chữ quá nhỏ** (vi phạm "không thu nhỏ chữ") | Gần như tất cả; nặng: SV08 /curriculum 601/757 nút <12px (nhỏ nhất 8px), SV01 341/860, SV17 149, SV14 105 chỗ 10–11px, Compass tab 11,5px | SV phải zoom; ô nhập <16px làm iPhone tự phóng | **Thang chữ chung**: thân 16px, tối thiểu 12px cho nhãn phụ, input 16px; lint CSS chặn `font-size < 12px` |
| **Không có focus-visible / a11y bàn phím** | SV08, Compass, id, SV19, SV20 (7 input không nhãn, không h1)… | Không dùng được bằng bàn phím; trượt WCAG | Đoạn CSS `:focus-visible` chung + checklist label/alt |
| **Không có đường về SV08 / không footer hệ sinh thái** | ~18/20 | Mỗi cổng là một "đảo", SV lạc | **Footer hệ sinh thái chung**: logo BCSE → SV08, link "Tất cả dịch vụ", Báo lỗi, chính sách |
| **Thương hiệu rời rạc** | sv08 tối sky/amber, id tím-hồng λ, Compass teal-vàng, lab mỗi nơi một kiểu | Không nhận ra cùng một hệ | **BCSE brand core** tối thiểu: logo, 1 màu nhấn, font Be Vietnam Pro (có tiếng Việt) — mỗi cổng giữ bản sắc phụ |
| **Nav mobile bị ẩn không có thay thế** | Template lab (SV03/17/19 `globals.css:195`), SV01, SV09 | Điện thoại không điều hướng được | Sửa template lab một lần + menu mobile chuẩn |
| **Dữ liệu demo/giả trên live** | SV19 (đề tài seed "Quá hạn 179 ngày", "SV Demo 1–3"), SV17 (không dấu, "du lieu mau de demo", sự kiện 7/2026 "sắp tới"), SV16 ("Bản demo", nút Đăng nhập chết) | Mất tin cậy toàn hệ | Trung thực hóa theo khuôn SV03 (**chỉ khuôn**, KHÔNG chép GV/đề tài của Lambda) |
| **Thiếu favicon / lỗi 404 console** | SV09, SV13, SV18 và nhiều cổng | Lỗi kỹ thuật, kém chuyên nghiệp | Gói asset chung (favicon, og-image) |

## 3. Lỗi bảo mật phát hiện kèm (ưu tiên trước mọi việc giao diện)

Đã xác minh trên bản live (không khai thác). **Không ghi giá trị mật khẩu vào tài liệu này.**

| Mức | Cổng | Vấn đề | Sửa | Công sức |
|---|---|---|---|---|
| 🔴 Critical | **sv10** | Trang login công khai có nút "Demo nhanh" chứa email + mật khẩu **Admin & Moderator** (`LandingPage.tsx:358-360`, có trong bundle live `index-Ddb1AgSI.js`), trùng mật khẩu seed (`server/index.ts:195-200`) | Gỡ khối demo + **đổi mật khẩu admin/mod trên DB live** (hoặc tắt hẳn SV10 theo khuyến nghị FREEZE) | S |
| 🔴 Critical | **sv09** | Trang login in công khai mật khẩu mặc định cho tài khoản mới (`messages/vi.json:808,813`) + email theo mẫu MSSV → chiếm được tài khoản SV chưa đăng nhập lần nào | Gỡ 2 dòng; đổi cơ chế cấp mật khẩu lần đầu / bật SSO | S (+M cho SSO) |
| 🟠 High | **gamification (sv04)** | nginx `add_header Set-Cookie mgfam … always` (`deploy_monster_go_sv04.py:41`) → cookie "đã qua cổng" được phát **cả trong phản hồi 401** → `/api/` `/socket.io/` gần như mở cho người lạ | Bỏ `always`/chỉ đặt cookie sau xác thực; đổi mật khẩu chung | S |
| 🟡 Medium | **id** | Trang login hiển thị nguyên văn tham số `?error=` (`bcse-id/src/app/login/page.tsx:73`) → giả mạo thông báo / lộ chuỗi kỹ thuật | Dùng bảng mã lỗi như Compass (`bcse-compass/src/app/login/page.tsx:11-21`) | S |
| 🟡 Medium | **sv09** | SSO chưa cấu hình: `/api/auth/sso/authorize` trả về `/login?error=` lộ tên biến `BCSE_ID_*` | Cấu hình client OIDC hoặc ẩn đường SSO | M |

## 4. Lệch sổ tay hệ sinh thái (cần cập nhật skill `bcse-ecosystem`)

- **SV15**: không còn Guild (gỡ 08/12, không sao lưu → mất DB 13 user). Đang chạy **VJU Common Courses Task Force** (FastAPI + Google login, cho GV toàn trường), repo `D:\files\bcse-taskforce-sv15\taskforce-portal`. Ô "BCSE World" trên dashboard id + client OIDC `sv15-world` đang trỏ vào app khác → SV bấm sẽ lạc.
- **SV11**: không còn trống — chạy game **VJU2011 "Một mùa tri ân 20/11"** (bản `3ccd5af`), repo `C:\Users\Admin\Documents\Codex\2026-11-14\task`, deploy `deploy_vju2011*.py`. Sự kiện qua 1 tháng nhưng vẫn ở chế độ rehearsal, vẫn nhận thiệp.
- **SV05**: Pulse **không còn công khai** — khóa sau SSO từ đợt P0 18/11 (`lock_sv05_sso_cf.py`). Hệ quả ngầm: `bcse-id/src/lib/pulse.ts:15-17` vẫn gọi endpoint Pulse, lỗi bị nuốt → dashboard id mất số liệu hoạt động mà không báo.
- **SV07**: tên miền `sv07.bcse-vju.com` đã gỡ; Aura Brew ở `aurabrew.net`.
- **SV04**: đường dẫn repo đúng là `D:\SU_FAMILY\1. PHAN MEM BO LAM CHO SU\Monster Go`; có lớp khóa gia đình (Basic Auth + cookie) chưa ghi trong sổ.
- **SV12**: trang chủ live được build từ worktree `D:\files\oop-grader-local-acceptance` (nhánh `codex/local-lms-acceptance-20261201`), KHÔNG phải `D:\files\oop-grader` (nhánh security/audit) → chốt nhánh nguồn deploy trước lần deploy tới. Chưa gắn Umami.
- **SV14**: Umami nhúng 2 lần (`frontend/src/app/layout.tsx` dòng 19 & 33) → có thể đếm đôi pageview; con số retention "winner" cần kiểm lại.

## 5. Kế hoạch nâng cấp giao diện — theo phạm vi thầy chốt (21/12/2026)

### Phạm vi
| Nhóm | Cổng | Cách làm |
|---|---|---|
| **Nâng cấp** | SV08, SV02, SV09, SV01, SV03 (UI/UX **và dữ liệu**), SV06 | Kế hoạch theo đợt bên dưới |
| **Sửa nhẹ** (tạm xếp, chờ thầy xác nhận) | SV18, SV20, id | Chỉ nhận bộ UI chung + vài lỗi nhỏ |
| **Để sau** | SV12 Code Arena | "Chưa đâu vào đâu" — định hình sản phẩm trước; ghi nhận: chốt nhánh nguồn deploy, chưa gắn Umami |
| **Chỉ nhận xét, không sửa** | SV14 (cốt lõi, chạy rất tốt — không sửa quá đà), SV13 (đang dùng, hạn chế đụng), SV05 (thầy dùng nội bộ) | Giữ nguyên; nhận xét ở báo cáo nhóm |
| **Tạm gác** | SV10 (chưa dùng), SV11 (cổng chúc 20/11, không hoạt động), SV15 (tận dụng việc khác), SV16, SV17, SV19 (cơ bản không dùng) | Để nguyên |
| **Không chấm** | SV04 (hosting game), SV07 | — |

Nhận xét của thầy: **số cổng SV thật sự dùng được không nhiều** — đúng với số liệu retention (top đều nằm trên đường đi bắt buộc). Vì vậy dồn lực vào cửa chính (SV08), hub (SV02) và vài dịch vụ SV có nhu cầu thật.

### Đợt 0 — Vá bảo mật (tuần 22–26/12, ~1 ngày)
1. SV09: gỡ dòng mật khẩu mặc định khỏi trang login.
2. SV10: dù tạm gác, trang login công khai vẫn lộ mật khẩu Admin/Mod → gỡ khối "Demo nhanh" + đổi mật khẩu, hoặc tắt hẳn cổng.
3. id: thay `?error=` bằng bảng mã lỗi.
(SV04 cookie `always`: thầy chốt không chấm, không sửa — chỉ ghi nhận rủi ro.)

### Đợt 1 — "BCSE UI Kit" dùng chung (đầu tháng 1/2027, ~4–5 ngày)
- `bcse-feedback.js` — widget Báo lỗi #5.7 (từ SV20), chạy khi chưa đăng nhập, gửi kèm `page_url`; một hàng đợi xử lý chung.
- `bcse-base.css` — thân chữ 16px, tối thiểu 12px, input 16px; `:focus-visible`; vùng chạm ≥44px; màu nhấn + Be Vietnam Pro.
- `bcse-footer` — logo về SV08, "Tất cả dịch vụ", Báo lỗi, favicon chung.
- Áp ngay cho nhóm Sửa nhẹ: SV18 (tooltip tên môn chạm được, input 16px, ô góp ý có nhãn), SV20 (7 input có nhãn, h1, bỏ nhãn "CSE3062" ghi cứng), id (về thương hiệu BCSE, ô "BCSE World" đang trỏ sai sang SV15).

### Đợt 2 — Cửa chính và hub (tháng 1/2027, trước HK2, ~2 tuần)
| Cổng | Hiện | Mục tiêu | Việc chính |
|---|---|---|---|
| sv08 | 56 C | ≥72 B | Khối "cho SV đang học" lên đầu (đang mục 9/12); mobile từ ~22 màn còn ≤8; /services bỏ 3 tầng lọc; /curriculum chữ ≥12px + tăng tốc; số liệu không hiện "0" |
| sv02 | 66 C | ≥75 B | ≤5 tab; tab ghi lên URL; chữ tab/nhãn ≥12px |
| sv09 | 53 D | ≥70 B | SSO bcse-id; menu mobile; trang giới thiệu công khai thay vòng lặp /login |

### Đợt 3 — Dịch vụ SV có nhu cầu thật (tháng 2–3/2027)
- **sv01** (58 → B): nav mobile + nhảy nhanh "Trao tay"; thẻ môn mở bằng bàn phím; chữ.
- **sv03** (60 → B): **rà dữ liệu** (danh sách thầy cô, hướng, đề tài — cần thầy xác nhận nội dung) + sửa template (lề mobile `globals.css:478`, nav mobile `globals.css:195`).
- **sv06** (67 → B): tương phản tab chưa chọn (~2,5:1); nhãn cho nút emoji.

### Còn để thầy chốt
1. SV18, SV20, id có thuộc nhóm "Sửa nhẹ" không.
2. SV05: giữ khóa thì sửa bcse-id `pulse.ts` (đang mất số liệu im lặng) và bỏ chữ "Trang công khai" trong Pulse.
3. SV15: gỡ ô "BCSE World" khỏi dashboard SV của id.

## 6. Đo lại
Chạy lại bộ chụp + chấm sau mỗi đợt (script `shot.py` + thang `RUBRIC.md` trong thư mục rà soát) để so điểm trước/sau. Mục tiêu hết HK2 2026-27: **6 cổng Nâng cấp đều ≥ B (≥70), 100% cổng phục vụ SV có widget #5.7, không còn chữ <12px trên mobile.**

## 7. Kết quả thực hiện 4 đợt (21/12/2026, 7 agent song song)

Tất cả đã deploy, verify lại trên live, commit + push lên `origin` (repo private, không đổi cài đặt, không force-push). Báo cáo từng phần: `D:\files\_audits\ui-2026-12\upgrade\`.

| Cổng | Đợt | Nhánh · commit live | Kết quả chính (mobile, đo live trước → sau) |
|---|---|---|---|
| id | 0+1 | `main` · `c056a0f` | Hết phản chiếu `?error=` + vá open-redirect `returnTo`; **BCSE KIT** live (`/kit/bcse-kit.js`, `POST /api/feedback` CORS *.bcse-vju.com, bảng `FeedbackReport`, admin `/admin/feedback`); thương hiệu navy/amber; gỡ sv15 khỏi dashboard SV; pulse.ts trung thực |
| sv09 | 0+2 | `security/audit-20261118` · `07608ad` | Gỡ mật khẩu mặc định (deploy riêng trước); SSO `sv09-career` chạy; `/gioi-thieu` cho khách; menu mobile; 268 chỗ chữ <12px; tải 5,1s → 1,9s |
| sv10 | 0 | `main` · `db70871` | Gỡ "Demo nhanh"; đổi mật khẩu admin/mod (lưu `vm_inventory.json`); bundle sạch |
| sv08 | 2 | `security/audit-20261118` | Trang chủ mobile 19.018 → 3.836px; chữ <12px 108 → 0 (/curriculum 601 → 0); /services 4,1 → 2,4s; khối "Cho SV đang học" ngay sau hero |
| sv02 | 2 | `master` · `94bf449` | 6 → 5 tab (gộp Lịch học theo Umami), tab lên URL, 72 chỗ chữ <12px → 0 |
| sv01 | 3 | `main` · `3d21b0e` | Chữ <12px 341 → 0; trang 22.511 → 7.528px; thanh nhảy nhanh; thẻ môn dùng bàn phím |
| sv03 | 3 | platform `master` · `4ddae1b`; landing `feature/robotics-page` · `9a5ac6a` | Chữ <12px 115 → 0; chạm <40px 57 → 0; menu mobile; sửa dữ liệu theo nguồn (Crossref, slide 3/2026); 15 mục cần thầy xác nhận |
| sv06 | 3 | `main` · `8f82113` | Tương phản tab 2,5 → 5,8:1; nút emoji có nhãn; chữ <12px 8 → 0 |
| sv18 | 1 | `main` · `b437f2f`, `ec4e420`, `59d0698` (lịch sử viết lại 21/12 để gỡ dữ liệu SV thật) | Tên môn chạm được; input 16px; form góp ý có nhãn + báo lỗi; cầu nối Compass vẫn 200 |
| sv20 | 1 | `fix/qr-diemdanh-30-09` | Chỉ trang login (7 input có nhãn, h1, bỏ "CSE3062") — code container/host/git lệch 3 phía, KHÔNG build lại |

Widget "Báo lỗi / góp ý" nay chạy trên sv01, sv02, sv03, sv06, sv08, sv09, sv18, id (+ widget riêng sv20). Mọi cổng nâng cấp có `:focus-visible`.

**Việc còn treo / cần thầy quyết:** SV20 hợp nhất code container vào git trước lần build tới; SV08 + SV09 deploy từ nhánh `security/audit-20261118` (chưa về `main`/`master`); SV03 bảng 15 mục dữ liệu; Cloudflare RUM 404 (`/cdn-cgi/rum`) trên mọi cổng — tắt trong dashboard CF; cache kit 4h do CF (thêm Cache Rule hoặc `?v=`); thông báo email khi có góp ý mới.
