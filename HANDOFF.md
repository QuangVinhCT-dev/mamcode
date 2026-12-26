# Bàn giao — MầmCode Web V1

## Trạng thái hiện tại

- HTML: **36/36 PASS trên GitHub Pages** (`html-01` → `html-36`).
- CSS: **26/26 PASS trên GitHub Pages** (`css-01` → `css-26`).
- JavaScript: **36/36 PASS trên GitHub Pages** (`js-01` → `js-36`).
- Có **98/98 bài HTML/CSS/JavaScript PASS online**.
- Python: **30/30 PASS** (`py-01` → `py-30`). Trước khi thêm Chương 3 Công cụ nghề nghiệp, 138/138 bài đã PASS, gồm 10/10 bài `career-01` → `career-10` đã được xác nhận. Hiện có đủ **142 bài V1** trên năm khóa; bốn bài mới `career-11` → `career-14` (40 câu phỏng vấn Junior) chờ xác nhận trên Single Runner.
- Python dùng Pyodide 0.27.7 qua jsDelivr trong Web Worker; mỗi lượt chạy có namespace sạch, MEMFS trong bộ nhớ và timeout thực thi 5 giây.
- Cấu trúc dữ liệu khóa học được nạp đồng bộ trong `index.html` và `tests/verify-solutions.html`.
- Nội dung cả năm khóa V1 đã hoàn thiện đủ 142 bài. Dự án sẵn sàng chốt **v1.0.0** sau khi người dùng xác nhận 14/14 bài Công cụ nghề nghiệp trên trình duyệt. V2 dành cho nâng cấp lớn sau này như thêm ngôn ngữ mới và đại tu UI/UX.

## Cấu trúc cần biết

- Bài học: `content/html/` (6 chương), `content/css/` (6 chương), `content/js/` (8 chương); chỉ mục khóa ở `content/html.js`, `content/css.js`, `content/js.js`.
- Khóa Công cụ nghề nghiệp đăng ký tại `content/career.js`; Chương 1–2 có 10 bài đã PASS, Chương 3 có 40 câu phỏng vấn trong bốn bài quiz `career-11` → `career-14`.
- Engine và giao diện: `js/core/`, `js/engine/`, `js/views/`, `js/glossary.js`, `js/app.js`.
- Kiểm tra lời giải: `tests/verify-solutions.html`.
- Tài liệu các loại test/schema: **`docs/grader-types.md`**.
- Hướng dẫn dự án: `README.md`.

## Quy tắc kỹ thuật bắt buộc

1. File chương là classic script, dùng ES5 IIFE và `window.MamCode.registerLessons(...)`; giữ mỗi file không quá 400 dòng.
2. Khi thêm/đổi file dữ liệu, cập nhật cả hai trang nạp script theo cùng thứ tự: chỉ mục trước, chương sau.
3. Bài web chạy trong iframe `sandbox="allow-scripts"`; Python chạy riêng trong Web Worker. Không cấp `allow-same-origin` cho iframe. Kết quả được chuyển bằng `postMessage`.
4. Sandbox chỉ thay `localStorage` bằng shim bộ nhớ khi truy cập gốc báo `SecurityError`.
5. `js-check` có thể bất đồng bộ; chờ Promise của test và toàn bộ test trước khi trả kết quả.
6. Bài CSS khai báo `extraFiles.html`; bài JS khai báo fixture qua `extraFiles.html` và/hoặc `extraFiles.css`.
7. Xác minh theo khóa với `tests/verify-solutions.html?course=html`, `?course=css` hoặc `?course=js`.
8. Chạy Python qua HTTP(S), không qua `file://`; kiểm tra bằng `tests/verify-solutions.html?course=python`. Bộ lọc HTML/CSS/JS không khởi tạo Pyodide.

## Checklist kiểm tra trình duyệt

- Mở trang chủ và danh sách khóa: HTML/CSS/JS/Python hiển thị lần lượt 36/26/36/30 bài; Công cụ nghề nghiệp có 14 bài ở Chương 1–3.
- Mở Tiến độ khi dữ liệu sạch: khóa 0 bài (nếu có) hiển thị `0/0`, `0%`, không có `NaN` hay thanh tiến độ lỗi.
- Mở bài cuối `html-36`, `css-26`, `js-36`: nút Sau bị vô hiệu hóa và tooltip báo đã đến bài cuối khóa.
- Mở Từ điển, tìm thuật ngữ và lọc riêng HTML, CSS, JavaScript; các thuật ngữ từ cả ba khóa xuất hiện, không lặp trong cùng khóa.
- Chạy từng Single Runner: HTML/CSS/JS/Python lần lượt có 36/26/36/30 bài PASS; chạy `tests/verify-solutions.html?course=career` và xác nhận 14/14 bài PASS (10 bài cũ đã PASS; bốn bài mới đang chờ xác nhận).

## Bước tiếp theo

Đã xác nhận **142/142 PASS** (HTML 36, CSS 26, JavaScript 36, Python 30, Công cụ nghề nghiệp 14; 7/7 ca thử thẻ đạt). Phát hành **v1.0.0**; bản vá `web-runner.js` dùng `left: 0; top: 0; opacity: 0; pointer-events: none; z-index: -1` cùng layout flush; `css-08`/`css-11` đo bằng `getBoundingClientRect`. V2 tiếp tục với nâng cấp UI/UX.

## V2 — Giai đoạn 2: Nền vũ trụ tương tác

- `js/ui/universe-bg.js` dùng canvas 2D 3 tầng, route intensity, interaction pointer/tap, giảm sao khi FPS thấp, dừng theo visibility và một khung tĩnh với reduced-motion.
- Phương án lớp đã chọn: `html` nền đen, `body` trong suốt, canvas `position: fixed; inset: 0; z-index: -1; pointer-events: none`. Đã kiểm tra hiển thị trên trang chủ bằng `file://`; canvas không chặn hit-test. Giữ nguyên, không nâng canvas lên `z-index: 0`.
- Đã kiểm tra route trang chủ/khóa học/bài học cho mức `1.0 / 0.55 / 0.18`, Light ẩn canvas và giữ nền chấm tĩnh, nút bật/tắt lưu `mamcode_universe_motion`, reduced-motion không thêm ticker callback, CodeMirror vẫn nhận gõ và drawer có lớp trên canvas.
- Khi kiểm tra thủ công trước phát hành, kiểm tra thêm modal/toast và dropdown gợi ý CodeMirror nếu addon gợi ý được bật; chúng phải luôn nằm phía trên nền canvas.
