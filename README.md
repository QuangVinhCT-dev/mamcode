# MầmCode Web V1

Website tĩnh học lập trình tương tác bằng tiếng Việt, chạy trong trình duyệt và lưu tiến độ cục bộ. Dự án hiện ở mốc phát triển **v0.x**.

## Trạng thái V1

| Khóa | Bài đã hoàn tất | Kết quả kiểm tra lời giải |
|---|---:|---:|
| HTML | 36 | 36/36 PASS trên GitHub Pages |
| CSS | 26 | 26/26 PASS trên GitHub Pages |
| JavaScript | 36 | 36/36 PASS trên GitHub Pages |
| Python | 30 (`py-01` → `py-30`) | 30/30 PASS |
| Công cụ nghề nghiệp | 10 (`career-01` → `career-10`) | Chương 1–2 — chờ xác nhận |
| **Đã PASS (4 khóa)** | **128** | **128/128 PASS** |

Cả năm khóa HTML, CSS, JavaScript, Python và Công cụ nghề nghiệp đều thuộc V1. HTML 36/36, CSS 26/26, JavaScript 36/36 và Python 30/30 đã PASS (128/128). Khóa Công cụ nghề nghiệp hiện có 10 bài Chương 1–2, chờ xác nhận trên Single Runner. Bước cuối là Giai đoạn F3.2: 40 câu phỏng vấn Junior. Chỉ phát hành **v1.0.0** khi hoàn thiện đủ cả năm khóa.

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

## Định hướng phiên bản

HTML, CSS, JavaScript và Python đã PASS tổng cộng 128/128 bài. Giai đoạn F3.1 đã biên soạn 10 bài Công cụ nghề nghiệp thuộc Chương 1–2, chờ xác nhận trên Single Runner. Bước cuối cùng là Giai đoạn F3.2: 40 câu phỏng vấn Junior. Bản V2 dành cho các nâng cấp lớn sau này, chẳng hạn thêm ngôn ngữ lập trình mới và đại tu UI/UX.
