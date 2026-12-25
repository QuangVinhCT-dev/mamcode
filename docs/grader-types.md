# Các loại test được engine hỗ trợ

Mỗi test có `id`, `label`, `type` và nên có `errorMessage` tiếng Việt cụ thể.
`selector` là CSS selector dùng với `document.querySelector(All)`.

| `type` | Tham số bắt buộc | Tham số tùy chọn / cách chấm |
|---|---|---|
| `dom-exists` | `selector` | `textIncludes`; có thể dùng selector `input:valid` hoặc `input:invalid` để kiểm tra validation gốc. |
| `dom-nonempty` | `selector` | `minLen` (mặc định `1`); đạt nếu ít nhất một phần tử có text đủ dài. |
| `dom-count` | `selector` | `min` (mặc định `1`, chấp nhận `0`), `max`; kiểm tra số phần tử khớp selector. |
| `dom-attr` | `selector`, `attr` | `nonEmpty`, `valueEquals`, `valueIncludes`; nếu cùng có equality và includes thì cả hai điều kiện đều phải đúng. |
| `html-closed-tag` | `tag` | `errorMessage`; kiểm tra thẻ mở/đóng cân bằng trong mã HTML gốc. |
| `html-includes` | `text` | Tìm chuỗi không phân biệt hoa/thường trong mã gốc. |
| `css-prop` | `selector`, `prop` | `expected`; so sánh substring không phân biệt hoa/thường với giá trị `getComputedStyle`. Chỉ kiểm tra phần tử khớp đầu tiên; màu thường trả về dạng `rgb(...)`. |
| `console-includes` | `text` | Tìm chuỗi không phân biệt hoa/thường trong log `log`, `warn`, `error` hoặc `info`. |
| `js-check` | `code` | Mã test nhận `document`, `window`, `logs`, `code`; giá trị trả về được đổi thành boolean. Có thể trả Promise. |
| `py-stdout-includes` | `text` | Tìm chuỗi trong stdout của chương trình; mặc định không phân biệt hoa/thường, đặt `caseSensitive: true` để phân biệt. |
| `py-check` | `code` | Thân hàm Python nhận `stdout`, `stderr`, `ns` (namespace của người học) và `code` (mã nguồn người học); phải `return` giá trị đúng/sai. Lỗi trong test được bắt và xem là không đạt. |
| `py-code-includes` | `text` hoặc `pattern` | Kiểm tra mã nguồn người học có chứa chuỗi `text` hoặc khớp regex JavaScript `pattern`. Nên dùng mẫu ngắn, rõ nghĩa thay vì gán cứng toàn bộ đáp án. |

## Lưu ý cho nội dung Python

- Pyodide 0.27.7 được tải từ CDN jsDelivr trong Web Worker. Mở trang qua HTTP(S); khi dùng `file://`, engine báo cách chạy bằng Live Server, `npx serve .` hoặc GitHub Pages.
- Mỗi lượt chạy có namespace Python mới. Pyodide dùng filesystem ảo MEMFS trong bộ nhớ; có thể dùng `open()` nhưng dữ liệu file không được ghi lên máy người học.
- Timeout thực thi là 5 giây; khi quá hạn, Worker bị hủy để dừng vòng lặp và được tạo lại ở lượt kế tiếp.
- `py-check.code` là thân hàm, ví dụ: `return ns.get("tong") == 15 and "15" in stdout`.
- `py-code-includes` chấp nhận một trong hai dạng:

```js
{ type: 'py-code-includes', text: 'print(' }
{ type: 'py-code-includes', pattern: '\\bprint\\s*\\(' }
```

## Lưu ý cho nội dung CSS

- Bài CSS chạy với nội dung `extraFiles.html` trong body; nếu thiếu sẽ dùng `<div>Hello</div>`.
- CSS cần kiểm tra kiểu đã tính dùng `css-prop`, ví dụ `prop: 'color'`,
  `expected: 'rgb(255, 0, 0)'`. Chọn selector đủ cụ thể vì chỉ phần tử đầu tiên được xét.
- Iframe chấm bài mặc định có viewport `1280 × 800`. Có thể đặt `lesson.viewportWidth`
  hoặc truyền `viewportWidth` vào options của `webRunner.grade`.

## Lưu ý cho nội dung JavaScript

- `extraFiles.html` và `extraFiles.css` lần lượt cung cấp nội dung body và CSS cho bài JS.
- `js-check` chờ Promise; toàn bộ test được chờ bằng `Promise.all`. Timeout chấm bài mặc định
  là 4 giây (`timeoutMs` có thể cấu hình).
- `console-includes` kiểm tra log do mã bài ghi ra. `window.localStorage` được thay bằng
  shim chỉ khi truy cập localStorage gốc ném `SecurityError`; dữ liệu shim chỉ tồn tại trong lần chạy đó.

## Schema bài học rút gọn

Đăng ký bằng classic script: `window.MamCode.registerLessons('html', [...])`.

```js
{
  id: 'html-01',
  chapterId: 'html-ch01',
  chapterTitle: 'Chương 1: ...',
  title: 'Tên bài',
  type: 'html',
  difficulty: 'co-ban',
  estimatedMinutes: 5,
  isChapterSummary: false,
  theory: '<p>...</p>',
  examples: [{ label: 'Ví dụ', code: '...' }],
  requirements: ['Yêu cầu'],
  starterCode: '',
  tests: [{ id: 'html-01-t1', label: '...', type: 'dom-exists', selector: 'h1', errorMessage: '...' }],
  hints: ['Gợi ý 1', 'Gợi ý 2'],
  solution: '<h1>...</h1>',
  glossaryTerms: [{ term: 'heading', vi: 'Tiêu đề', desc: '...' }],
  // Chỉ bài tổng kết cần: englishReading: [{ phrase: '...', explanation: '...' }]
}
```
