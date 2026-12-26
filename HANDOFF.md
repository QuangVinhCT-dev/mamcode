# Bàn giao — MầmCode Web

## Trạng thái hiện tại

- HTML: **36/36 PASS trên GitHub Pages** (`html-01` → `html-36`).
- CSS: **26/26 PASS trên GitHub Pages** (`css-01` → `css-26`).
- JavaScript: **36/36 PASS trên GitHub Pages** (`js-01` → `js-36`).
- Có **98/98 bài HTML/CSS/JavaScript PASS online**.
- Python: **30/30 PASS** (`py-01` → `py-30`).
- Công cụ nghề nghiệp: **14/14 PASS** (`career-01` → `career-14`); tổng cộng **142/142 bài** trên năm khóa.
- Python dùng Pyodide 0.27.7 qua jsDelivr trong Web Worker; mỗi lượt chạy có namespace sạch, MEMFS trong bộ nhớ và timeout thực thi 5 giây.
- Cấu trúc dữ liệu khóa học được nạp đồng bộ trong `index.html` và `tests/verify-solutions.html`.
- Giao diện V2 Dark Universe được xây dựng trên các stylesheet hiện có và vanilla JavaScript; không đổi cấu trúc dữ liệu hay engine.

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
- Đã xác nhận 142/142 bài PASS trên Single Runner. Trước phát hành, chạy lại `tests/verify-solutions.html` để nghiệm thu toàn bộ lời giải sau các thay đổi giao diện.

## Bước tiếp theo

Đã xác nhận **142/142 PASS** (HTML 36, CSS 26, JavaScript 36, Python 30, Công cụ nghề nghiệp 14; 7/7 ca thử thẻ đạt). Phát hành **v1.0.0**; bản vá `web-runner.js` dùng `left: 0; top: 0; opacity: 0; pointer-events: none; z-index: -1` cùng layout flush; `css-08`/`css-11` đo bằng `getBoundingClientRect`. V2 tiếp tục với nâng cấp UI/UX.

## V2 — Giai đoạn 2: Nền vũ trụ tương tác

- `js/ui/universe-bg.js` dùng canvas 2D 3 tầng, route intensity, interaction pointer/tap, giảm sao khi FPS thấp, dừng theo visibility và một khung tĩnh với reduced-motion.
- Phương án lớp đã chọn: `html` nền đen, `body` trong suốt, canvas `position: fixed; inset: 0; z-index: -1; pointer-events: none`. Đã kiểm tra hiển thị trên trang chủ bằng `file://`; canvas không chặn hit-test. Giữ nguyên, không nâng canvas lên `z-index: 0`.
- Đã kiểm tra route trang chủ/khóa học/bài học cho mức `1.0 / 0.55 / 0.18`, Light ẩn canvas và giữ nền chấm tĩnh, nút bật/tắt lưu `mamcode_universe_motion`, reduced-motion không thêm ticker callback, CodeMirror vẫn nhận gõ và drawer có lớp trên canvas.
- Khi kiểm tra thủ công trước phát hành, kiểm tra thêm modal/toast và dropdown gợi ý CodeMirror nếu addon gợi ý được bật; chúng phải luôn nằm phía trên nền canvas.

## V2 — Giai đoạn 5A: Hiện diện nền vũ trụ

- Chẩn đoán mã và trang `file://`: `html` nền đen là nền gốc theo thiết kế; `body`, `#app`, `main` và `.hero` không có nền đặc che canvas. Canvas `z-index: -1` nằm sau nội dung `#app` (`z-index: 1`), nhưng phần nền app trong suốt; giữ nguyên phương án lớp đã chốt.
- Nguyên nhân nền khó thấy: sao cũ chỉ `0.35–1.4px`, alpha `0.16–0.64` (sao xa còn bị nhân `0.62`) và chuyển động chỉ dao động tối đa `0.28px`, không trôi liên tục. Kích thước canvas khác 0, init sau khi theme được áp dụng, nút lưu riêng `mamcode_universe_motion`, intensity vẫn được đặt theo route và reduced-motion vẽ một khung.
- Giai đoạn 5A tăng kích thước/alpha và twinkle theo ba tầng; thêm drift liên tục, hai tinh vân xanh ngọc/xanh lam xám, quầng chuột và API `MamCode.universe.debug()`; không đổi z-index hoặc thêm thư viện.

## V2 — Giai đoạn 5B: Điều hướng và liên kết

- Các liên kết không gạch chân ở mọi trạng thái; `.lesson-theory a` giữ gạch chân lúc thường/hover, còn keyboard focus dùng outline. Menu header dùng `.nav-btn`, đặt `aria-current="page"` theo route và dùng gradient accent không shadow.
- Nút menu thu gọn cho mobile, giữ vùng chạm tối thiểu 44px; focus-visible dùng outline và reduced-motion bỏ transition dài.

## V2 — Giai đoạn 5C: Công tắc Mặt trời/Mặt trăng

- Thay icon Sáng/Tối cũ ở cả header chung và header bài học bằng công tắc Lucian UX/UI #447; CSS/JS tách riêng và CSS giữ đầy đủ MIT notice.
- `MamCode.themeSwitch.mount(container)` dùng `MC.theme.toggle()` làm API đổi theme, khởi tạo theo `data-theme`, đồng bộ qua thay đổi thuộc tính và sự kiện storage từ tab khác.
- Công tắc giữ minh họa ngày/đêm, mặt trời/mặt trăng có hố, mây, sao và chuyển động lò xo; scale `0.4` trong header với hộp chạm cao 44px. Reduced-motion tắt animation/transition của riêng công tắc.

## V2 — Giao diện và chuyển động

- **Tokens:** Dark mặc định dùng `--bg-0: #000000`, `--bg-1: #07080C`, `--bg-2: #0D0F15`, text `#F5F5F7` / `#A1A1A6` / `#8E8E93`, accent `#3DDC97`. Light dùng `#FFFFFF` / `#F5F5F7` / `#EBEBEF`, `--accent: #067A4C` và `--text-3: #636366`; scrollbar Firefox/WebKit theo `--line-strong` trên `--bg-0`.
- **Canvas:** giữ phương án đã chốt ở Giai đoạn 2: nền `html` tối, `body` trong suốt, canvas `position: fixed; inset: 0; z-index: -1; pointer-events: none; aria-hidden="true"`. Không nâng canvas lên `z-index: 0`.
- **Header & a11y:** tên thương hiệu truy cập được là `MầmCode`; các nút icon trên header có `aria-label`, icon SVG được ẩn khỏi trình đọc màn hình, canvas có `aria-hidden="true"`. Focus bàn phím dùng outline `2px solid var(--accent)`.
- **Điều khiển nền:** nút trên header lưu riêng bằng `mamcode_universe_motion`. API công khai: `window.MamCode.universe.setIntensity(v)`, `.pause()`, `.resume()`, `.burst(x, y)`, `.setEnabled(bool)`.
- **Chuyển động:** GSAP core và ScrollTrigger **3.14.2** từ jsDelivr, classic `<script>`, nạp trước `js/ui/universe-bg.js` và `js/ui/motion.js`. Các lời gọi được guard theo `window.gsap`; đăng ký plugin còn kiểm tra `window.ScrollTrigger`. Khi CDN vắng mặt, nội dung và thao tác chính vẫn chạy, chỉ bỏ hiệu ứng GSAP. `prefers-reduced-motion` bỏ tween/reveal và phản hồi chuyển động.
- **Route và phản hồi bài học:** `js/app.js` dọn ScrollTrigger trước khi render route; `js/views/lesson-view.js` chỉ gọi hook motion sau khi grader trả kết quả, không đổi logic chấm. Chuyển động chỉ dùng `transform` / `opacity`.
- **Rà soát quy mô:** `css/lesson.css` (563 dòng) và `js/views/lesson-view.js` (510 dòng) vượt mốc khuyến nghị ~400 dòng (lần rà soát Giai đoạn 4); cần cân nhắc tách riêng trong một lượt refactor, không gộp vào các vá UI nhỏ.

## V2 — Giai đoạn 4: Nghiệm thu cuối

- Đã xác nhận mã nguồn không sửa `content/*`, `js/engine/*`, `js/core/storage.js` hoặc `tests/verify-solutions.html` trong diff từ `v1.0.0` và worktree tại thời điểm rà soát.
- Các bước cần chạy trực tiếp trước phát hành: toàn bộ `tests/verify-solutions.html`, mở `index.html` bằng `file://` và Lighthouse Desktop trang chủ (Performance ≥ 90, Accessibility ≥ 95, CLS < 0.05).

## V2 — Giai đoạn 6A: Menu khóa học và Devicon

- Header có menu 5 khóa dùng tiến độ/mô tả từ dữ liệu khóa; route khóa riêng dùng dạng `#/courses/{id}` đã được router phân tích.
- `js/ui/course-icons.js` cung cấp icon dùng chung. SVG Devicon nguyên bản và LICENSE nằm trong `assets/icons/`; thẻ dùng icon 48px trong ô 64px, menu dùng icon 28px.
- Menu hỗ trợ hover có trễ đóng 150ms, nút mở/đóng cho chạm và bàn phím, đóng khi ra ngoài/đổi route; panel đặt trên nội dung và không bị cắt ở viewport 360px.

## V2 — Giai đoạn 6B: Trang chi tiết khóa học

- Trang khóa học dùng `#/courses/{id}` theo route hiện có; không sửa logic router theo ràng buộc kỹ thuật mục 7.
- Split hero, minh họa SVG nội bộ, tiến độ và accordion chương đọc từ dữ liệu/API storage. Chapter đang có bài chưa hoàn thành được mở mặc định; bài hoàn tất có thể vào học lại.
- Mô tả Python đã được viết lại hướng người học, không còn ghi chú trạng thái batch nội bộ.

## V2 — Giai đoạn 6C: Tăng độ rõ Dark mode bài học

- `css/lesson-dark.css` chỉ áp dụng khi `data-theme="dark"` và trong `.lesson-shell`; các lớp nền bài học tách rõ trang/panel/thẻ, control có viền tương phản, CodeMirror/gutter/cursor/selection/active line và trạng thái chấm được làm sáng hơn. Preview vẫn trắng; active-line highlight của Light vẫn trong suốt.
- Ví dụ code dùng `js/ui/code-highlight.js` để tô màu token HTML/CSS/JavaScript/Python; chip thuật ngữ liên kết đến Từ điển, có hover/focus.
- Đã kiểm tra hiển thị và không tràn ngang ở 360px cho `html-01`, `css-01`, `js-01`, `py-01`; trang Python không thể chạy worker khi mở bằng `file://`, cần HTTP(S) để kiểm tra thực thi.

## V2 — Giai đoạn 6D: Từ điển học tập

- Từ điển vẫn lấy thuật ngữ qua `MamCode.glossary.getAllTerms()`; 362 mục hiện có được hiển thị theo lô 32 mục/frame, lọc theo từ khóa, khóa và A–Z.
- Có thẻ từ trong ngày (chọn ổn định theo ngày), chọn ngẫu nhiên, phát âm `en-US` khi trình duyệt hỗ trợ, thẻ ghi nhớ bàn phím và quiz 10 câu / 4 lựa chọn.
- Trạng thái nhớ dùng riêng `localStorage` key `mamcode.glossary.v1`, có thông báo nếu không đọc/lưu được. Màu khóa dùng token `--c-*` hiện có; Light/Dark giữ độ tương phản đạt yêu cầu.
- Đã kiểm tra 362 thẻ, lưới 2 cột desktop / 1 cột 360px, lọc và highlight, phím lật/chuyển thẻ, lưu/ôn lại, phát âm `en-US`, quiz 10 câu và không tràn ngang trên mobile.

## V2 — Giai đoạn 6D.5: Điều hướng đến khóa học

- CTA trên thẻ khóa ở trang chủ và danh sách khóa mở `#/courses/{id}`; hero trang chủ, CTA split hero, Start/Done và dòng bài học vẫn mở bài trực tiếp.
- Bài chưa mở khóa hiển thị biểu tượng khóa, nhãn `Locked`, `aria-disabled="true"` và gợi ý hoàn thành bài trước. Luật mở khóa hiện có không thay đổi.
- Đã kiểm tra CTA cho cả 5 khóa, dòng bài xem trước vẫn mở bài, Back trình duyệt trở lại route trước, route khóa cuộn lên đầu và hiển thị ở viewport 360px không tràn ngang. Chữ Locked có tương phản 14.15:1 ở Light và 17.59:1 ở Dark.
- Khi kiểm tra điều hướng bài học bằng `file://`, console báo `TypeError` tại `js/engine/editor.js:48` (`refresh` trên giá trị null); tệp này ngoài phạm vi chỉnh sửa. Các xác nhận hash và Back vẫn đạt.
## Chốt phát hành V2.0.0
- Đã dọn mô tả cũ trong `content/python.js` (bỏ dòng `"Batch 2 chờ xác nhận"`).
- Đã thêm `.nojekyll` và `CHANGELOG.md` (mục `2.0.0`, giữ đủ ghi công Lucian #447, Uiverse, Devicon).
- Kết quả `tests/verify-solutions.html`: `<điền kết quả bạn đã tự chạy trước khi commit>`.