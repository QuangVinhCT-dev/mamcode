# MầmCode V2 — Dark Universe UI (Đặc tả thiết kế chuẩn)

## 1. Tầm nhìn & Nguyên tắc phân xử
Cảm giác: một "không gian làm việc vũ trụ" yên tĩnh, tinh gọn, chính xác và sang trọng kiểu Apple.
Nền tối sâu, chữ lớn rõ, nhiều khoảng thở, chuyển động mượt có mục đích. Chất "tương lai" nằm ở chi tiết (đường chòm sao phản ứng chuột, quỹ đạo mảnh, viền sáng tinh tế), KHÔNG nằm ở neon.
Trang chủ tạo cảm hứng; vào màn hình bài học 3 cột thì mọi hiệu ứng lùi lại để người học tập trung gõ code.
Nguyên tắc phân xử: "Yên tĩnh như bầu trời đêm, chính xác như một sản phẩm Apple."

## 2. Tuyệt đối cấm (dấu hiệu "AI-slop")
- Gradient tím/xanh loè loẹt, chữ phủ gradient cầu vồng, quầng sáng neon, blob trôi nổi, glassmorphism tràn lan.
- Bo tròn lớn, nút dạng viên thuốc (pill), badge pill trên header/hero/thẻ tiến độ, thẻ bo >= 12px, bóng đổ nặng.
- Emoji làm icon giao diện (thay 100% bằng SVG inline nét 1.5px, kích thước rõ, đồng bộ).
- Lưới 3 thẻ giống hệt nhau gây đơn điệu hoặc chừa ô trống xấu ở hàng 2.

## 3. Design Tokens (css/variables.css)
- **Dark Theme (MẶC ĐỊNH — bản sắc thương hiệu):**
  - `--bg-0`: `#000000` (không gian nền gốc)
  - `--bg-1`: `#07080C` (bề mặt panel, sidebar, editor header)
  - `--bg-2`: `#0D0F15` (card nổi nhẹ, hover surface)
  - `--line`: `rgba(255, 255, 255, 0.08)` (viền hairline 1px)
  - `--line-strong`: `rgba(255, 255, 255, 0.16)` (viền hover / nhấn)
  - `--text-1`: `#F5F5F7` (tiêu đề, chữ chính, tương phản >= 7:1)
  - `--text-2`: `#A1A1A6` (mô tả, nội dung phụ, tương phản >= 4.5:1)
  - `--text-3`: `#8E8E93` (nhãn phụ; đạt >= 5.9:1 trên cả 3 tầng nền tối)
  - `--accent`: `#3DDC97` (xanh ngọc trầm giữ hồn MầmCode — CHỈ dùng cho logo mầm cây, CTA chính, trạng thái PASS, thanh tiến độ, focus ring; chữ trên nền CTA `--accent` dùng `#000000`, tương phản ~11.9:1)
- **Light Theme (Apple Titanium Light — sạch, nền tĩnh không canvas):**
  - `--bg-0`: `#FFFFFF`, `--bg-1`: `#F5F5F7`, `--bg-2`: `#EBEBEF`
  - `--line`: `rgba(0, 0, 0, 0.08)`, `--line-strong`: `rgba(0, 0, 0, 0.18)`
  - `--text-1`: `#1D1D1F`, `--text-2`: `#515154`
  - `--text-3`: `#636366` (đủ >= 4.5:1 cả trên `--bg-1` và `--bg-2`)
  - `--accent`: `#067A4C` (~5.4:1 trên nền trắng; chữ trên nền CTA `--accent` dùng `#FFFFFF`; KHÔNG dùng `#0B8F5A` vì chỉ ~4.1:1)
- **Quy tắc tương phản:** chữ nhỏ cần đọc dùng `--text-1` / `--text-2`; `--text-3` chỉ cho nhãn phụ không thiết yếu. Kiểm tra mọi cặp chữ/nền bằng công cụ Contrast trong DevTools.
- **Bán kính:** `0 / 2px / 4px / 6px`, tối đa `8px`. Hình tròn `9999px` CHỈ dùng cho chấm tròn trạng thái nhỏ (`<= 10px`).
- **Font chữ:**
  - Display & UI: `"Be Vietnam Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` (ưu tiên Be Vietnam Pro để dấu tiếng Việt đồng đều trên Windows và macOS)
  - Mono: `"JetBrains Mono", ui-monospace, SFMono-Regular, Consolas, monospace`
  - Hero H1: `clamp(2.5rem, 6vw, 4.75rem)`, `font-weight: 600`, `letter-spacing: -0.03em`, `line-height: 1.12` (không cắt dấu tiếng Việt)
  - Body: `line-height: 1.55`. Mọi số liệu tiến độ (`0 / N`, `%`) dùng `font-variant-numeric: tabular-nums`.
- **Chuyển động:** `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`; thời lượng `160ms / 280ms / 480ms / 800ms`.
- **Theme migration:** Kiểm tra trong `js/core/theme.js` (không sửa `js/core/storage.js`) bằng cờ `localStorage.getItem('mamcode_v2_theme_migrated')` để nếu người dùng từng lưu `'light'` từ V1 thì mặc định lần đầu lên V2 vẫn mở Dark Universe; sau khi người dùng chủ động bấm đổi Sáng/Tối sẽ ghi nhớ bình thường.

## 4. Nền vũ trụ tương tác (js/ui/universe-bg.js)
- **Canvas 2D toàn màn hình:** `position: fixed; inset: 0; pointer-events: none; aria-hidden="true"`.
  - Mục tiêu: canvas nằm SAU mọi nội dung nhưng TRÊN nền `html`; không bao giờ chặn chuột; không che modal, toast, drawer, hay dropdown gợi ý CodeMirror.
  - Cách ưu tiên: `html { background: #000000 }` (Dark), `body` nền `transparent`, canvas `z-index: -1`. (Light mode: ẩn canvas, nền trắng sạch `--bg-0` + lưới chấm cực nhạt tĩnh bằng CSS.)
  - Chỉ nếu thử thực tế thấy canvas bị che: mới chuyển sang `z-index: 0` và bọc nội dung chính `position: relative; z-index: 1`, rồi kiểm tra kỹ lại mọi lớp nổi (modal, toast, drawer, dropdown CodeMirror). Ghi rõ cách đã chọn vào `HANDOFF.md`.
  - Iframe chấm bài ẩn (`opacity: 0; pointer-events: none`) của `js/engine/web-runner.js` vô hình nên không phụ thuộc lớp nền — KHÔNG sửa nó.
- **Cấu trúc sao & hiệu ứng:**
  - 3 tầng sâu (xa / giữa / gần). ~120 sao desktop, ~50 sao mobile. Tầng sao xa vẽ 1 lần lên offscreen canvas để tiết kiệm GPU.
  - Lắng nghe pointer trên `window` để vẫn phản ứng mượt qua các panel.
  - Parallax rất êm theo tầng (heavy lerp).
  - Sao gần con trỏ bị hút/đẩy nhẹ theo lò xo rồi tự hồi về chỗ cũ.
  - Đường "chòm sao" siêu mờ CHỈ nối con trỏ với các sao trong bán kính `~140px` (không nối mọi cặp `O(n^2)`).
  - Click/tap tạo gợn sóng nhẹ đẩy các sao gần đó.
  - Sao băng hiếm (`<= 1` lần / 12 giây). Nền chỉ có vignette rất tối và 1 vệt tinh vân mờ (`<= 8%` opacity), không rực.
- **Hiệu năng & trợ năng:**
  - MỘT vòng lặp duy nhất (`gsap.ticker` nếu có, không thì `requestAnimationFrame`).
  - Giới hạn `devicePixelRatio <= 2` (`<= 1.5` trên mobile).
  - Tự giảm số sao nếu FPS trung bình `< 45` trong 2 giây; tự dừng khi `document.hidden`; `ResizeObserver` có debounce.
  - `prefers-reduced-motion: reduce`: vẽ 1 khung tĩnh, không vòng lặp, không sao băng.
  - Thiết bị cảm ứng: chạm tạo gợn nhẹ, không dùng cảm biến.
- **Cường độ theo ngữ cảnh:** Trang chủ (`#/`) = `1.0`; Khóa học / Từ điển / Tiến độ = `0.55`; Màn hình bài học (`#/lesson/...`) = `0.18` (panel editor/preview nền đặc `--bg-1`). Theme Light = ẩn canvas.
- **Nút Bật/Tắt nền động trên header:** icon SVG 18–20px, vùng bấm rõ `36x36px` (mobile `44x44px`), `aria-label` + tooltip, lưu riêng trong `localStorage`.
- **API công khai:** `window.MamCode.universe = { setIntensity(v), pause(), resume(), burst(x, y), setEnabled(bool) }`.
- KHÔNG dùng Three.js (xung đột ES module trên `file://`, nặng GPU).

## 5. Chuyển động & Phản hồi học tập (js/ui/motion.js)
- Nạp GSAP core + ScrollTrigger qua CDN jsDelivr, khóa phiên bản cụ thể, dùng `<script>` thường (không module). Bắt buộc bọc mọi lời gọi trong `if (window.gsap)` để mất mạng vẫn chạy trọn vẹn.
- Reveal khi cuộn: dịch lên 16–24px + opacity 0 -> 1, stagger 60–90ms, chỉ chạy 1 lần (`once: true`).
- Hero: tiêu đề hiện theo dòng/từ (tách DOM an toàn bằng JS thuần), không làm vỡ dấu tiếng Việt.
- Đổi route: fade + dịch 8px, `<= 280ms`, không chặn thao tác; luôn dọn `ScrollTrigger.getAll()` cũ khi đổi route.
- CTA chính có hiệu ứng từ tính nhẹ (`<= 6px`) CHỈ khi `@media (hover: hover) and (pointer: fine)`.
- Màn hình bài học chỉ micro-interaction tinh tế: nút bấm phản hồi nhẹ; chấm ĐÚNG -> thanh tiến độ lướt sáng + `MamCode.universe.burst(x, y)` tại nút Chấm (`<= 600ms`); chấm SAI -> rung ngang 2–3px đúng 1 lần. Không làm chậm `Chạy` / `Chấm bài`.
- Chỉ animate `transform` và `opacity`. `reduced-motion`: nhảy ngay sang trạng thái cuối.

## 6. Bố cục, Thành phần & Khắc phục lỗi ảnh chụp
- **Header (56px):** trong suốt khi ở đỉnh, nền đặc/mờ tinh tế + viền dưới hairline `1px` khi cuộn. Menu chữ thuần có gạch chân mỏng 1px/2px khi active (**bỏ nền pill xanh**). Cụm nút bên phải (Bật/Tắt nền động, Sáng/Tối) kích thước đồng đều `36x36px` (mobile `44x44px`), icon SVG nét 1.5px sắc nét.
- **Hero:** thoáng, căn trái editorial (không căn giữa mọi thứ). Eyebrow text thuần kèm chấm xanh 6px (bỏ badge pill). Tiêu đề H1 lớn, 1 CTA chính (`--accent`, chữ `#000000` trên Dark / `#FFFFFF` trên Light) + 1 liên kết phụ có mũi tên SVG. Cột phải là bảng hairline `Tiến độ của bạn` gọn gàng (`0 / N` lấy động từ dữ liệu khóa học; bỏ pill `Sandbox an toàn`, đổi sang nhãn chữ/chấm xanh tinh tế).
- **Lưới 5 khóa học (Bento 12 cột, không lặp 3 cột cứng):**
  - Desktop (`>= 1024px`): Hàng 1 = **HTML5** (6 cột, featured) + **CSS3** (3 cột) + **JS ES6+** (3 cột); Hàng 2 = **Python** (5 cột) + **Công cụ nghề nghiệp & Phỏng vấn** (7 cột, nổi bật `40 câu phỏng vấn Junior`).
  - Tablet (`768–1023px`): 2 cột cân đối (thẻ cuối trải rộng). Mobile (`<= 767px`): 1 cột.
  - Sửa dứt điểm lỗi chữ `HTML` tràn khỏi ô icon: dùng badge chữ/icon SVG padding chuẩn (không ép bề rộng cố định nhỏ hơn chữ).
  - Thẻ viền `1px solid var(--line)`, bo `<= 6px`, hover viền sáng `--line-strong` + spotlight viền rất dịu (`--mx`, `--my`) + dịch lên 2px. Thanh tiến độ mảnh `2px`.
- **Màn hình bài học 3 cột:** đường chia `1px` hairline, panel nền đặc (`--bg-1`) tương phản cao, theme CodeMirror khớp chặt token Dark/Light.
- **UX khóa Công cụ nghề nghiệp:** xem Giai đoạn 1B (commit riêng, KHÔNG gộp vào Giai đoạn 1).
- **Từ điển & Tiến độ:** bảng hàng hairline, ô tìm kiếm lớn sắc nét.
- **Trạng thái đủ bộ:** `hover`, `focus-visible` (outline `2px solid var(--accent)`, `outline-offset: 2px`), `active`, `disabled`, `loading` (skeleton tĩnh).
- **Responsive:** 360 / 768 / 1024 / 1440px, không cuộn ngang, vùng chạm mobile `>= 44px`.

## 7. Ràng buộc kỹ thuật (Bất khả xâm phạm)
- Vanilla HTML/CSS/JS, thẻ `<script>` thường, KHÔNG `<script type="module">`, KHÔNG bundler/React/Tailwind. Phải mở được bằng `file://` (trừ khóa Python như cũ) và GitHub Pages HTTPS.
- Thư viện ngoài cho V2 CHỈ thêm **GSAP + ScrollTrigger** qua CDN jsDelivr.
- Mỗi file mới/sửa giữ `<= ~400` dòng. Namespace chung `window.MamCode`.
- TUYỆT ĐỐI KHÔNG sửa: `content/*`, `js/engine/*`, `js/core/storage.js`, `tests/verify-solutions.html`, logic router, định dạng dữ liệu `localStorage` của tiến độ.

## 8. Tiêu chí nghiệm thu V2
- `tests/verify-solutions.html`: toàn bộ bài học đều `PASS`, 0 lỗi, toàn bộ ca thử thẻ đạt.
- Số liệu như `"0 / N bài"` lấy động từ dữ liệu khóa học, không gõ cứng.
- Mở `index.html` bằng `file://` không sinh lỗi console mới.
- Lần đầu mở (kể cả trên trình duyệt còn dữ liệu V1) hiển thị **Dark Universe** đúng chuẩn; Light Mode sạch kiểu Apple Titanium.
- **Lighthouse desktop trang chủ:** Performance `>= 90`, Accessibility `>= 95`, CLS `< 0.05`.
- Tương phản chữ `>= 4.5:1` (chữ chính `>= 7:1`; Light dùng `--accent: #067A4C` và `--text-3: #636366`). Nền `>= 55 FPS`; gõ code trong editor không giật.
- `prefers-reduced-motion`, tab ẩn (`document.hidden`), và nút Bật/Tắt nền động hoạt động đúng.
- Không còn bo `> 8px` (trừ chấm tròn `<= 10px`), không gradient tím/xanh, không emoji làm icon, chữ `HTML` không tràn ô.
- Git: trên nhánh `feat/v2-universe-ui`, commit nhỏ theo từng giai đoạn, chưa tự push/merge/tag.
## 9. Phụ lục V2.1 (do chủ dự án chỉ định)
- Ngoại lệ có chủ đích của mục 2 & 3: (a) Công tắc Sáng/Tối (Lucian #447) dùng hình viên thuốc và màu minh họa cố định; (b) Nút điều hướng kiểu Uiverse "wicked-lionfish-83" giữ nền navy, chữ HOA, gradient khi hover. Ngoài hai thành phần này, mọi quy tắc cũ vẫn hiệu lực.
- Gạch chân: KHÔNG bao giờ gạch chân khi hover/focus/active trên nút, thẻ, menu, chip hay phần tử con của chúng; focus dùng outline. Liên kết trong đoạn văn lý thuyết bài học: gạch chân lúc bình thường, không đổi khi hover.
- Nút Uiverse: KHÔNG dùng box-shadow và -webkit-box-reflect.
- Gradient hover của nút Uiverse dùng biến --uv-hover-a / --uv-hover-b / --uv-hover-ink, mặc định tông accent xanh ngọc, không dùng tím.
- Độ hiện diện nền vũ trụ: người dùng phải thấy sao và chuyển động ngay khi mở trang chủ Dark trên màn hình thường, không cần chỉnh độ sáng. Các số ở mục 4 được nới theo Giai đoạn 5A. Có hàm chẩn đoán MamCode.universe.debug().
- Lucian #447: MIT License (c) 2026 Seokwoooo. Uiverse "wicked-lionfish-83": MIT License (c) ShrinilDhorda. Giữ dòng credit ở đầu đoạn mã thêm vào.
## 10. Phụ lục V2.2 (chủ dự án chỉ định)
- Mỗi khóa có một màu nhận diện, khai báo một lần trong css/variables.css: --c-html (cam), --c-css (xanh trời), --c-js (vàng), --c-py (xanh ngọc), --c-dev (hồng). Không dùng tím. Có giá trị riêng cho Light và Dark để chữ đạt tương phản >= 4.5:1.
- Màu khóa được dùng ở menu khóa học, split hero, danh sách bài và từ điển.
- Chỉ dùng HTML/CSS/JS thuần, không thêm thư viện. Hình minh họa tự vẽ bằng CSS/SVG, không dùng ảnh hay tài sản của trang khác. Ngoại lệ: biểu tượng công nghệ lấy từ Devicon (MIT), chỉ để nhận diện khóa học.
- Số bài, tên chương, tên bài và tiến độ luôn đọc từ dữ liệu, không ghi cứng.
- Mọi thao tác hover phải làm được bằng chạm và bàn phím. Không gạch chân khi hover. Tôn trọng prefers-reduced-motion.
- Chạy được ở 360px, 768px, 1440px, cả Light và Dark.
- File mới <= 400 dòng.