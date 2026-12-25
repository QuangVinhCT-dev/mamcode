# Bàn giao — MầmCode Web V1

## Trạng thái hiện tại

- HTML: **36/36 PASS trên GitHub Pages** (`html-01` → `html-36`).
- CSS: **26/26 PASS trên GitHub Pages** (`css-01` → `css-26`).
- JavaScript: **36/36 PASS trên GitHub Pages** (`js-01` → `js-36`).
- Có **98/98 bài HTML/CSS/JavaScript PASS online**.
- Python Batch 1: **16 bài** (`py-01` → `py-16`), đang chờ xác nhận trên Single Runner; tiếp theo là Python Batch 2. Công cụ nghề nghiệp đang được xây dựng và hiển thị **“Sắp ra mắt”**.
- Python dùng Pyodide 0.27.7 qua jsDelivr trong Web Worker; mỗi lượt chạy có namespace sạch, MEMFS trong bộ nhớ và timeout thực thi 5 giây.
- Cấu trúc dữ liệu khóa học được nạp đồng bộ trong `index.html` và `tests/verify-solutions.html`.
- Dự án đang ở mốc **v0.x**; chỉ lên **v1.0.0** khi hoàn thiện cả năm khóa. V2 sẽ dành cho nâng cấp lớn sau này như thêm ngôn ngữ mới và đại tu UI/UX.

## Cấu trúc cần biết

- Bài học: `content/html/` (6 chương), `content/css/` (6 chương), `content/js/` (8 chương); chỉ mục khóa ở `content/html.js`, `content/css.js`, `content/js.js`.
- Hai khóa V1 đang phát triển: `content/python.js` cùng ba chương trong `content/python/`, và `content/career.js`.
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

- Mở trang chủ và danh sách khóa: HTML/CSS/JS hiển thị số bài; Python nêu rõ Batch 1 có 16 bài đang chờ xác nhận; Nghề nghiệp vẫn sắp ra mắt.
- Mở Tiến độ khi dữ liệu sạch: khóa 0 bài (nếu có) hiển thị `0/0`, `0%`, không có `NaN` hay thanh tiến độ lỗi.
- Mở bài cuối `html-36`, `css-26`, `js-36`: nút Sau bị vô hiệu hóa và tooltip báo đã đến bài cuối khóa.
- Mở Từ điển, tìm thuật ngữ và lọc riêng HTML, CSS, JavaScript; các thuật ngữ từ cả ba khóa xuất hiện, không lặp trong cùng khóa.
- Chạy từng Single Runner: HTML/CSS/JS lần lượt có 36/26/36 bài PASS; xác nhận Python Batch 1 có 16/16 bài PASS trước khi bắt đầu Batch 2.

## Bước tiếp theo

Xác nhận Python Batch 1, sau đó phát triển Python Batch 2 và Công cụ nghề nghiệp trong V1; sau khi đủ năm khóa mới chốt **v1.0.0**. V2 sẽ tập trung vào các nâng cấp lớn tiếp theo. Không sửa nội dung 20 file chương đã PASS nếu không phát hiện lỗi cú pháp hoặc ID trùng nghiêm trọng.
