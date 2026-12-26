# MầmCode — Học lập trình tương tác tiếng Việt

Website tĩnh học lập trình tương tác bằng tiếng Việt, chạy trong trình duyệt và lưu tiến độ cục bộ. Nội dung gồm năm khóa V1; giao diện hiện dùng **V2 Dark Universe** với nền canvas tương tác, theme Sáng/Tối và chuyển động có fallback.

## Trạng thái V1

| Khóa | Bài đã hoàn tất | Kết quả kiểm tra lời giải |
|---|---:|---:|
| HTML | 36 | 36/36 PASS trên GitHub Pages |
| CSS | 26 | 26/26 PASS trên GitHub Pages |
| JavaScript | 36 | 36/36 PASS trên GitHub Pages |
| Python | 30 (`py-01` → `py-30`) | 30/30 PASS |
| Công cụ nghề nghiệp | 14 (`career-01` → `career-14`) | 14/14 PASS |
| **Tổng nội dung V1** | **142** | **142/142 PASS** |

Cả năm khóa HTML, CSS, JavaScript, Python và Công cụ nghề nghiệp có 142 bài; trạng thái xác nhận lời giải được ghi trong bảng trên.

## Chạy và kiểm tra

- Có thể mở `index.html` trực tiếp cho HTML/CSS/JavaScript; để chạy Python, dùng máy chủ tĩnh, ví dụ `python -m http.server 4173`, rồi mở `http://localhost:4173/index.html`. Python cũng chạy trên GitHub Pages.
- Mở `tests/verify-solutions.html` để chạy toàn bộ lời giải mẫu.
- Chạy riêng khóa bằng `tests/verify-solutions.html?course=html`, `?course=css`, `?course=js`, `?course=python` hoặc `?course=career`. Python có 30 bài và kiểm tra tuần tự vì dùng chung Worker; các bộ lọc HTML/CSS/JS/Công cụ không khởi tạo Pyodide.
- Hướng dẫn loại test và schema bài học nằm tại [`docs/grader-types.md`](docs/grader-types.md).

## Cấu trúc hiện tại

```text
assets/
  favicon.svg
  logo.svg
content/
  html.js
  html/
    ch01-co-ban.js
    ch02-cau-truc.js
    ch03-lien-ket-anh-bang.js
    ch04-form.js
    ch05-semantic-a11y.js
    ch06-project-cv.js
  css.js
  css/
    ch01-selector-mau.js
    ch02-box-model.js
    ch03-display-pos.js
    ch04-flexbox.js
    ch05-grid-responsive.js
    ch06-project-landing.js
  js.js
  js/
    ch01-co-ban.js
    ch02-dieu-kien-lap.js
    ch03-ham.js
    ch04-mang-object-es6.js
    ch05-array-methods.js
    ch06-dom-events.js
    ch07-async-debug.js
    ch08-project-todo.js
  python.js
  python/
    ch01-co-ban.js
    ch02-dieu-kien-lap.js
    ch03-cau-truc-dl.js
    ch04-ham.js
    ch05-loi-file.js
    ch06-module-oop.js
    ch07-nang-cao-test.js
    ch08-project-cli.js
  career.js
  career/
    ch01-git-terminal.js
    ch02-tai-lieu-cv.js
    ch03a-phong-van-html.js
    ch03b-phong-van-css.js
    ch03c-phong-van-js.js
    ch03d-phong-van-python.js
css/
  base.css
  editor-theme.css
  layout.css
  lesson.css
  pages.css
  variables.css
docs/
  grader-types.md
js/
  app.js
  core/       # namespace, router, storage, theme, utils
  engine/     # cli-simulator, editor, error-translator, grader, web-runner, python-runner, python-worker
  views/      # home, courses, lesson, lesson-sidebar, glossary, progress
  glossary.js
tests/
  verify-solutions.html
index.html
README.md
HANDOFF.md
```

Mỗi file chương hiện chứa các bài của một chương; giữ file mới không quá 400 dòng. `docs/grader-types.md` là tài liệu chuẩn về test và schema, không nằm ở thư mục gốc.

## Quy tắc kỹ thuật bắt buộc

- Nội dung khóa học được nạp bằng classic `<script>`: file chỉ mục đăng ký khóa; file chương dùng wrapper IIFE theo ES5 và `window.MamCode.registerLessons(...)`.
- Thêm hoặc đổi file nội dung phải đồng bộ đúng thứ tự trong cả `index.html` và `tests/verify-solutions.html`: chỉ mục khóa trước, rồi các chương theo thứ tự.
- Chạy/chấm code trong `<iframe sandbox="allow-scripts">`; không thêm `allow-same-origin`. Trao đổi kết quả bằng `postMessage`.
- Chỉ dùng `localStorage` shim trong sandbox khi truy cập `localStorage` gốc ném `SecurityError`; shim lưu trong bộ nhớ cho mỗi lượt chạy.
- `js-check` có thể trả Promise; engine phải chờ kết quả bất đồng bộ của test và toàn bộ lượt chấm.
- Bài CSS cần khai báo `extraFiles.html`. Bài JS dùng `extraFiles.html` và/hoặc `extraFiles.css` để cung cấp trang thử.
- Bài Python chạy trong Web Worker bằng Pyodide 0.27.7; mỗi lượt chạy có namespace mới, dùng filesystem ảo trong bộ nhớ và dừng sau 5 giây.
- Dùng Single Runner theo khóa qua `tests/verify-solutions.html?course=...`; trước khi chốt nội dung, xác nhận PASS trong trang kiểm tra.

## Giao diện V2 — Dark Universe

- Dark là theme mặc định: `--bg-0: #000000`, `--bg-1: #07080C`, `--bg-2: #0D0F15`, chữ `#F5F5F7` / `#A1A1A6` / `#8E8E93`, accent `#3DDC97`.
- Light dùng nền `#FFFFFF` / `#F5F5F7` / `#EBEBEF`, accent `#067A4C` và `--text-3: #636366`. Hai màu Light này đạt tối thiểu 4.5:1 trên các nền giao diện đã định; `color-scheme` và scrollbar đổi theo theme.
- Canvas 2D trang trí nằm dưới giao diện: `position: fixed; inset: 0; z-index: -1; pointer-events: none`, `aria-hidden="true"`. `html` giữ nền tối, `body` trong suốt; Light ẩn canvas. Phương án `z-index: -1` đã được chốt sau kiểm tra ở Giai đoạn 2; chi tiết tại [`HANDOFF.md`](HANDOFF.md).
- Nút nền động bật/tắt lưu riêng bằng khóa `mamcode_universe_motion`. API giao diện là `window.MamCode.universe` với `setIntensity(v)`, `pause()`, `resume()`, `burst(x, y)` và `setEnabled(bool)`.
- GSAP core và ScrollTrigger **3.14.2** nạp bằng classic `<script>` từ jsDelivr trước `universe-bg.js` và `motion.js`. Khi CDN không tải được, hiệu ứng GSAP bị bỏ qua để ứng dụng tiếp tục hoạt động; `prefers-reduced-motion` bỏ qua tween và reveal.
- Chuyển động được điều phối trong `js/ui/motion.js`; router gọi hook dọn ScrollTrigger cũ trước khi render route mới. Không thêm thư viện ngoài GSAP/ScrollTrigger cho giao diện V2.

## Định hướng phiên bản

Nội dung học tập vẫn giữ cấu trúc V1; V2 tập trung vào giao diện Dark Universe và chuyển động tinh tế. Hướng dẫn kiểm tra trình duyệt và trạng thái từng giai đoạn được duy trì trong [`HANDOFF.md`](HANDOFF.md).
## Cập nhật V2.0.0 & Ghi công
- Chi tiết toàn bộ thay đổi xem tại `CHANGELOG.md` và đặc tả `docs/V2-DESIGN-SPEC.md`.
- Đợt V2 bổ sung: giao diện Dark Universe, nền sao 2D tương tác, chuyển động GSAP `3.14.2`, công tắc theme, icon Devicon (`assets/icons/`), menu & chi tiết khóa học, lesson dark mode (`code-highlight`), và thẻ học từ điển.
- Triển khai GitHub Pages có kèm `.nojekyll` ở thư mục gốc.

### Ghi công & Giấy phép
- **Lucian UX/UI Prompt #447** (`css/theme-switch.css`, `js/ui/theme-switch.js`) — MIT License © 2026 Seokwoooo.
- **Uiverse** — Thành phần UI tham khảo/tùy biến (thêm tên tác giả/link gốc nếu snippet yêu cầu).
- **Devicon** (`assets/icons/`) — xem chi tiết tại `assets/icons/LICENSE`.