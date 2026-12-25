# Bàn giao — MầmCode Web V1

## Trạng thái hiện tại

- HTML: **36/36 PASS trên GitHub Pages** (`html-01` → `html-36`).
- CSS: **26/26 PASS trên GitHub Pages** (`css-01` → `css-26`).
- JavaScript: **36/36 PASS trên GitHub Pages** (`js-01` → `js-36`).
- Có **98/98 bài HTML/CSS/JavaScript PASS online**.
- Python: **30/30 PASS** (`py-01` → `py-30`). Bốn khóa HTML/CSS/JavaScript/Python đã đạt tổng cộng **128/128 PASS**. Giai đoạn F3.1 đã thêm 10 bài Công cụ nghề nghiệp (`career-01` → `career-10`) thuộc Chương 1–2, chờ xác nhận trên Single Runner.
- Python dùng Pyodide 0.27.7 qua jsDelivr trong Web Worker; mỗi lượt chạy có namespace sạch, MEMFS trong bộ nhớ và timeout thực thi 5 giây.
- Cấu trúc dữ liệu khóa học được nạp đồng bộ trong `index.html` và `tests/verify-solutions.html`.
- Dự án đang ở mốc **v0.x**; chỉ lên **v1.0.0** khi hoàn thiện cả năm khóa. V2 sẽ dành cho nâng cấp lớn sau này như thêm ngôn ngữ mới và đại tu UI/UX.

## Cấu trúc cần biết

- Bài học: `content/html/` (6 chương), `content/css/` (6 chương), `content/js/` (8 chương); chỉ mục khóa ở `content/html.js`, `content/css.js`, `content/js.js`.
- Khóa Công cụ nghề nghiệp đăng ký tại `content/career.js` cùng hai chương hiện có trong `content/career/`; bước cuối còn lại là F3.2.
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

- Mở trang chủ và danh sách khóa: HTML/CSS/JS/Python hiển thị lần lượt 36/26/36/30 bài; Công cụ nghề nghiệp có 10 bài Chương 1–2.
- Mở Tiến độ khi dữ liệu sạch: khóa 0 bài (nếu có) hiển thị `0/0`, `0%`, không có `NaN` hay thanh tiến độ lỗi.
- Mở bài cuối `html-36`, `css-26`, `js-36`: nút Sau bị vô hiệu hóa và tooltip báo đã đến bài cuối khóa.
- Mở Từ điển, tìm thuật ngữ và lọc riêng HTML, CSS, JavaScript; các thuật ngữ từ cả ba khóa xuất hiện, không lặp trong cùng khóa.
- Chạy từng Single Runner: HTML/CSS/JS/Python lần lượt có 36/26/36/30 bài PASS; xác nhận Công cụ nghề nghiệp có 10/10 bài PASS.

## Bước tiếp theo

Bốn khóa HTML/CSS/JavaScript/Python đã PASS **128/128**. Giai đoạn F3.1 đã thêm 10 bài Công cụ nghề nghiệp (`career-01` → `career-10`), chờ xác nhận 10/10. Bước cuối cùng là **Giai đoạn F3.2: 40 câu phỏng vấn Junior**; sau khi đủ năm khóa mới chốt **v1.0.0**. V2 sẽ tập trung vào các nâng cấp lớn tiếp theo. Không sửa nội dung các file bài học HTML/CSS/JS/Python đã PASS nếu không phát hiện lỗi nghiêm trọng.
