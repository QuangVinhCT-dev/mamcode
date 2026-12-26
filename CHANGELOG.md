# Changelog

Tất cả thay đổi đáng chú ý của **MầmCode** được ghi nhận tại đây.

## [2.0.0] - 2026-12-26

### Thay đổi & Bổ sung (Nhánh `feat/v2-universe-ui`)
- **Hệ thống giao diện Dark Universe (Apple-inspired):**
  - Thiết lập lại bộ token màu sắc, đường viền hairline `1px`, bo góc `<= 8px`, font chữ ưu tiên tiếng Việt và scrollbar tối/sáng đồng bộ theo theme (`docs/V2-DESIGN-SPEC.md`).
  - Migration theme 1 lần sang Dark Universe cho người dùng cũ từ V1 (vẫn ghi nhớ khi chủ động đổi Dark/Light).
- **Nền vũ trụ tương tác (`js/ui/universe-bg.js`):**
  - Canvas 2D 3 tầng sao sâu (parallax chuột, lực lò xo nhẹ, đường chòm sao trong bán kính ~140px, gợn sóng khi click/tap, sao băng hiếm).
  - Cường độ thích ứng theo route (Trang chủ `1.0`, các trang danh mục `0.55`, màn hình bài học `0.18`); ẩn canvas ở Light mode; tôn trọng `prefers-reduced-motion`; kèm nút Bật/Tắt nền động lưu riêng `localStorage`.
  - Giữ canvas ở `z-index: -1` với `html` nền đen và `body` trong suốt; xuất API `window.MamCode.universe`.
- **Chuyển động GSAP & Phản hồi học tập (`js/ui/motion.js`):**
  - Tích hợp GSAP core và ScrollTrigger `3.14.2` qua CDN jsDelivr (script thường, khóa phiên bản, có fallback an toàn khi offline).
  - Hero xuất hiện theo dòng, scroll reveal chạy 1 lần, chuyển route mượt `<= 280ms`, phản hồi khi chấm Đúng/Sai trong màn hình bài học.
- **Header, Công tắc Theme & Menu khóa học:**
  - Nâng cấp header và công tắc Sáng/Tối (`css/theme-switch.css`, `js/ui/theme-switch.js`).
  - Bổ sung bộ icon SVG Devicon trong `assets/icons/`, module `js/ui/course-icons.js`, menu khóa học (`js/ui/course-menu.js`), và trang chi tiết khóa học (`css/course-detail.css`).
  - Bố cục Bento 12 cột bất đối xứng cho 5 khóa học trên Trang chủ; thống nhất thương hiệu `MầmCode`.
- **Màn hình bài học Dark Mode & Từ điển:**
  - Bổ sung `css/lesson-dark.css`, tô màu code (`js/ui/code-highlight.js`), chia tiêu đề nhóm chương và mở sẵn `career-11` → `career-14`, đổi trạng thái CLI mặc định thành `"Sẵn sàng chạy lệnh"`.
  - Nâng cấp giao diện trang Từ điển và thẻ học thuật ngữ (`css/glossary.css`, `css/glossary-study.css`, `js/ui/glossary-cards.js`).
- **Dọn nội dung & Triển khai GitHub Pages:**
  - Cập nhật câu mô tả cũ trong `content/python.js` (bỏ ghi chú `"Batch 2 chờ xác nhận"`).
  - Thêm `.nojekyll` cho GitHub Pages và `.github/copilot-instructions.md`.

### Ghi công & Giấy phép (Credits & Licenses)
- **Lucian UX/UI Prompt #447** — Công tắc theme (`css/theme-switch.css`, `js/ui/theme-switch.js`), MIT License © 2026 Seokwoooo (`https://lucianlabs.dev/uxui-prompt/#447`).
- **Uiverse** — Thành phần UI tham khảo/tùy biến trong đợt nâng cấp V2 (giữ ghi công nguồn).
- **Devicon** — Bộ icon SVG ngôn ngữ/công cụ (`assets/icons/`), giấy phép đi kèm tại `assets/icons/LICENSE`.
- **GSAP & ScrollTrigger (3.14.2)** — Nạp qua CDN jsDelivr.

## [1.0.0] - 2026-12-26
- Hoàn tất trọn bộ 5/5 khóa học (142/142 bài PASS): HTML (36), CSS (26), JavaScript (36), Python (30), Công cụ nghề nghiệp & Phỏng vấn (14, gồm 40 câu phỏng vấn Junior).
- Khắc phục đo lường bố cục trong `js/engine/web-runner.js` (`opacity: 0; pointer-events: none; z-index: -1` + layout flush) và `css-08`/`css-11` đo qua `getBoundingClientRect()`.
