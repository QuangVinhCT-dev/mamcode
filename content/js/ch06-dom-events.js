/* Khóa JavaScript — Chương 6: DOM, sự kiện và lưu trữ */
window.MamCode.registerLessons('js', [
  {
    id: 'js-28',
    chapterId: 'js-ch06',
    chapterTitle: 'Chương 6: DOM, sự kiện và lưu trữ',
    title: 'Cập nhật nội dung và thuộc tính trên trang',
    type: 'js',
    difficulty: 'co-ban',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory: '<p>DOM là mô hình các phần tử HTML mà JavaScript có thể tìm và cập nhật. Dùng <code>querySelector()</code> để chọn phần tử, <code>textContent</code> để đổi chữ, <code>setAttribute()</code> để đặt thuộc tính và <code>style</code> để chỉnh kiểu nội tuyến.</p>' +
      '<p>Khung HTML cần có: <code>&lt;h2 id="greeting"&gt;Xin chào&lt;/h2&gt;</code>. Hãy đổi lời chào và đánh dấu trạng thái.</p>',
    examples: [{ label: 'Đổi lời chào trên trang', code: 'const greeting = document.querySelector("#greeting");\ngreeting.textContent = "Chào bạn đến quán!";\ngreeting.setAttribute("data-state", "ready");\ngreeting.style.color = "rgb(0, 128, 128)";' }],
    requirements: ['Chọn phần tử greeting bằng querySelector', 'Đổi textContent thành lời chào tiếng Việt', 'Đặt data-state và cập nhật màu chữ nội tuyến'],
    starterCode: '// Cập nhật lời chào, thuộc tính data-state và màu chữ\n',
    extraFiles: {
      html: '<h2 id="greeting">Xin chào</h2>',
      css: '#greeting { color: #334155; }'
    },
    tests: [
      { id: 'js-28-t1', label: 'Nội dung và thuộc tính DOM được cập nhật', type: 'js-check', code: 'try { var greeting = document.querySelector("#greeting"); return greeting.textContent === "Chào bạn đến quán!" && greeting.getAttribute("data-state") === "ready" && greeting.style.color === "rgb(0, 128, 128)"; } catch (e) { return false; }', errorMessage: 'Cần đổi lời chào, đặt data-state là ready và đổi màu chữ sang rgb(0, 128, 128).' },
      { id: 'js-28-t2', label: 'Mã dùng querySelector và setAttribute', type: 'js-check', code: 'return /document\\.querySelector\\s*\\(/.test(code) && /\\.setAttribute\\s*\\(/.test(code) && /\\.textContent\\s*=/.test(code);', errorMessage: 'Dùng querySelector, textContent và setAttribute để cập nhật phần tử greeting.' }
    ],
    hints: ['Gợi ý 1: Chọn tiêu đề bằng document.querySelector("#greeting").', 'Gợi ý 2: Gán textContent, gọi setAttribute("data-state", "ready") và đặt greeting.style.color.'],
    solution: 'const greeting = document.querySelector("#greeting");\ngreeting.textContent = "Chào bạn đến quán!";\ngreeting.setAttribute("data-state", "ready");\ngreeting.style.color = "rgb(0, 128, 128)";\n',
    glossaryTerms: [
      { term: 'DOM', vi: 'Mô hình đối tượng tài liệu', desc: 'Cấu trúc đối tượng đại diện cho các phần tử của trang web.' },
      { term: 'querySelector()', vi: 'Phương thức querySelector', desc: 'Tìm phần tử đầu tiên khớp với CSS selector.' },
      { term: 'textContent', vi: 'Nội dung văn bản', desc: 'Thuộc tính đọc hoặc cập nhật phần văn bản của một phần tử.' }
    ]
  },
  {
    id: 'js-29',
    chapterId: 'js-ch06',
    chapterTitle: 'Chương 6: DOM, sự kiện và lưu trữ',
    title: 'Bật tắt trạng thái giao diện với classList',
    type: 'js',
    difficulty: 'co-ban',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory: '<p><code>classList</code> giúp thay đổi class CSS mà không cần ghi đè toàn bộ thuộc tính class. Dùng <code>add()</code> để thêm, <code>remove()</code> để xóa và <code>toggle()</code> để bật hoặc tắt class.</p>' +
      '<p>Khung HTML: <code>&lt;div id="notice" class="muted"&gt;Món mới hôm nay&lt;/div&gt;</code>. Hãy làm hộp thông báo nổi bật.</p>',
    examples: [{ label: 'Đổi trạng thái hộp thông báo', code: 'const notice = document.querySelector("#notice");\nnotice.classList.add("visible");\nnotice.classList.remove("muted");\nnotice.classList.toggle("selected");' }],
    requirements: ['Chọn hộp notice từ DOM', 'Dùng add để bật visible và remove để bỏ muted', 'Dùng toggle để bật selected'],
    starterCode: '// Thay đổi ba class của hộp thông báo bằng classList\n',
    extraFiles: {
      html: '<div id="notice" class="notice muted">Món mới hôm nay</div>',
      css: '.notice { padding: 12px; } .muted { opacity: .5; } .visible { border: 2px solid #16a34a; } .selected { background: #dcfce7; }'
    },
    tests: [
      { id: 'js-29-t1', label: 'Hộp thông báo có class mới', type: 'js-check', code: 'try { var notice = document.querySelector("#notice"); return notice.classList.contains("visible") && !notice.classList.contains("muted") && notice.classList.contains("selected"); } catch (e) { return false; }', errorMessage: 'Hộp notice cần có visible và selected, đồng thời không còn class muted.' },
      { id: 'js-29-t2', label: 'Mã dùng add, remove và toggle', type: 'js-check', code: 'return /\\.classList\\.add\\s*\\(/.test(code) && /\\.classList\\.remove\\s*\\(/.test(code) && /\\.classList\\.toggle\\s*\\(/.test(code);', errorMessage: 'Hãy gọi đủ classList.add(), classList.remove() và classList.toggle().' }
    ],
    hints: ['Gợi ý 1: Chọn phần tử bằng document.querySelector("#notice").', 'Gợi ý 2: Gọi add("visible"), remove("muted") và toggle("selected") trên classList.'],
    solution: 'const notice = document.querySelector("#notice");\nnotice.classList.add("visible");\nnotice.classList.remove("muted");\nnotice.classList.toggle("selected");\n',
    glossaryTerms: [
      { term: 'classList', vi: 'Danh sách class', desc: 'Giao diện thao tác các class CSS của một phần tử.' },
      { term: 'toggle()', vi: 'Phương thức bật tắt', desc: 'Thêm class nếu chưa có hoặc gỡ class nếu đang có.' },
      { term: 'CSS class', vi: 'Lớp CSS', desc: 'Tên nhóm quy tắc kiểu dáng có thể gắn lên phần tử HTML.' }
    ]
  },
  {
    id: 'js-30',
    chapterId: 'js-ch06',
    chapterTitle: 'Chương 6: DOM, sự kiện và lưu trữ',
    title: 'Đếm lượt bấm bằng sự kiện click',
    type: 'js',
    difficulty: 'co-ban',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory: '<p>Sự kiện (event) báo rằng người dùng vừa thực hiện thao tác như bấm nút. Dùng <code>addEventListener("click", ...)</code> để đăng ký hàm xử lý, rồi cập nhật giao diện trong hàm đó.</p>' +
      '<p>Khung HTML: <code>&lt;button id="count-button"&gt;Đã gọi món&lt;/button&gt;</code> và <code>&lt;span id="count"&gt;0&lt;/span&gt;</code>.</p>',
    examples: [{ label: 'Tăng bộ đếm', code: 'const button = document.querySelector("#count-button");\nconst countOutput = document.querySelector("#count");\nlet count = 0;\nbutton.addEventListener("click", () => {\n  count += 1;\n  countOutput.textContent = String(count);\n});' }],
    requirements: ['Chọn nút count-button và vùng count', 'Đăng ký sự kiện click bằng addEventListener', 'Mỗi lần bấm tăng và hiển thị số đếm'],
    starterCode: '// Đăng ký click cho nút và cập nhật bộ đếm trên trang\n',
    extraFiles: {
      html: '<button id="count-button" type="button">Đã gọi món</button><span id="count">0</span>',
      css: '#count { margin-left: 12px; font-weight: 700; }'
    },
    tests: [
      { id: 'js-30-t1', label: 'Hai lần click làm bộ đếm tăng lên hai', type: 'js-check', code: 'try { var button = document.querySelector("#count-button"); button.click(); button.click(); return document.querySelector("#count").textContent === "2"; } catch (e) { return false; }', errorMessage: 'Sau hai lần bấm nút, vùng #count phải hiển thị số 2.' },
      { id: 'js-30-t2', label: 'Mã đăng ký sự kiện click', type: 'js-check', code: 'return /\\.addEventListener\\s*\\(\\s*\"click\"/.test(code);', errorMessage: 'Đăng ký callback cho sự kiện click bằng addEventListener.' }
    ],
    hints: ['Gợi ý 1: Khởi tạo biến đếm bằng let count = 0.', 'Gợi ý 2: Trong callback click, tăng count rồi gán countOutput.textContent = String(count).'],
    solution: 'const button = document.querySelector("#count-button");\nconst countOutput = document.querySelector("#count");\nlet count = 0;\nbutton.addEventListener("click", () => {\n  count += 1;\n  countOutput.textContent = String(count);\n});\n',
    glossaryTerms: [
      { term: 'event', vi: 'Sự kiện', desc: 'Thông tin về một thao tác hoặc thay đổi xảy ra trên trang.' },
      { term: 'event listener', vi: 'Bộ lắng nghe sự kiện', desc: 'Hàm được đăng ký để chạy khi một sự kiện xảy ra.' },
      { term: 'callback', vi: 'Hàm callback', desc: 'Hàm được gọi sau này khi thao tác hoặc sự kiện tương ứng xảy ra.' }
    ]
  },
  {
    id: 'js-31',
    chapterId: 'js-ch06',
    chapterTitle: 'Chương 6: DOM, sự kiện và lưu trữ',
    title: 'Xử lý form gửi lời nhắn quán cà phê',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 8,
    isChapterSummary: false,
    theory: '<p>Sự kiện <code>submit</code> chạy khi gửi form. Gọi <code>event.preventDefault()</code> để tránh tải lại trang, đọc nội dung từ <code>input.value</code>, kiểm tra rỗng rồi hiển thị phản hồi bằng DOM.</p>' +
      '<p>Khung HTML: <code>&lt;form id="message-form"&gt;&lt;input id="message" /&gt;&lt;button&gt;Gửi&lt;/button&gt;&lt;/form&gt;</code> và <code>&lt;p id="result"&gt;&lt;/p&gt;</code>.</p>',
    examples: [{ label: 'Kiểm tra và hiện lời nhắn', code: 'const form = document.querySelector("#message-form");\nconst message = document.querySelector("#message");\nconst result = document.querySelector("#result");\nform.addEventListener("submit", event => {\n  event.preventDefault();\n  const value = message.value.trim();\n  result.textContent = value ? "Đã nhận: " + value : "Vui lòng nhập lời nhắn.";\n});' }],
    requirements: ['Đăng ký sự kiện submit cho form và gọi preventDefault', 'Đọc giá trị input, trim và xử lý trường hợp rỗng', 'Hiển thị lời nhắn hợp lệ hoặc thông báo cần nhập'],
    starterCode: '// Xử lý submit, kiểm tra ô nhập và hiện thông báo\n',
    extraFiles: {
      html: '<form id="message-form"><label for="message">Lời nhắn</label><input id="message" type="text"><button type="submit">Gửi</button></form><p id="result"></p>',
      css: '#message-form { display: flex; gap: 8px; } #result { min-height: 1em; }'
    },
    tests: [
      { id: 'js-31-t1', label: 'Submit bị chặn và ô rỗng nhận thông báo', type: 'js-check', code: 'try { var form = document.querySelector("#message-form"); var input = document.querySelector("#message"); var emptyEvent = new window.Event("submit", { bubbles: true, cancelable: true }); form.dispatchEvent(emptyEvent); if (!emptyEvent.defaultPrevented || document.querySelector("#result").textContent !== "Vui lòng nhập lời nhắn.") return false; input.value = "Bàn cạnh cửa sổ"; var filledEvent = new window.Event("submit", { bubbles: true, cancelable: true }); form.dispatchEvent(filledEvent); return filledEvent.defaultPrevented && document.querySelector("#result").textContent === "Đã nhận: Bàn cạnh cửa sổ"; } catch (e) { return false; }', errorMessage: 'Form cần chặn submit mặc định, báo ô rỗng và hiển thị lời nhắn khi đã nhập.' },
      { id: 'js-31-t2', label: 'Mã xử lý submit, preventDefault và value', type: 'js-check', code: 'return /\\.addEventListener\\s*\\(\\s*\"submit\"/.test(code) && /\\.preventDefault\\s*\\(/.test(code) && /\\.value\\b/.test(code);', errorMessage: 'Dùng submit listener, event.preventDefault() và đọc nội dung input.value.' }
    ],
    hints: ['Gợi ý 1: Trong callback submit, gọi event.preventDefault() trước khi xử lý dữ liệu.', 'Gợi ý 2: Dùng message.value.trim(); nếu rỗng thì báo cần nhập, nếu có thì ghép vào lời xác nhận.'],
    solution: 'const form = document.querySelector("#message-form");\nconst message = document.querySelector("#message");\nconst result = document.querySelector("#result");\nform.addEventListener("submit", event => {\n  event.preventDefault();\n  const value = message.value.trim();\n  result.textContent = value ? "Đã nhận: " + value : "Vui lòng nhập lời nhắn.";\n});\n',
    glossaryTerms: [
      { term: 'submit event', vi: 'Sự kiện submit', desc: 'Sự kiện phát ra khi người dùng gửi biểu mẫu.' },
      { term: 'preventDefault()', vi: 'Ngăn hành vi mặc định', desc: 'Ngăn trình duyệt thực hiện hành vi mặc định của sự kiện.' },
      { term: 'value', vi: 'Giá trị ô nhập', desc: 'Thuộc tính chứa nội dung hiện tại của một điều khiển form.' }
    ]
  },
  {
    id: 'js-32',
    chapterId: 'js-ch06',
    chapterTitle: 'Chương 6: DOM, sự kiện và lưu trữ',
    title: 'Tổng kết Chương 6: Lưu hồ sơ quán cà phê',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 10,
    isChapterSummary: true,
    theory: '<p><code>localStorage</code> lưu chuỗi dữ liệu giữa các lần mở trang. Kết hợp <code>JSON.stringify()</code> khi lưu object và <code>JSON.parse()</code> khi đọc lại. Bài dùng khóa cố định <code>mamcode-js32-profile</code>.</p>' +
      '<p>Khung HTML: <code>&lt;form id="profile-form"&gt;&lt;input id="guest-name" /&gt;&lt;button&gt;Lưu hồ sơ&lt;/button&gt;&lt;/form&gt;</code> và <code>&lt;p id="profile-result"&gt;&lt;/p&gt;</code>.</p>',
    examples: [{ label: 'Lưu và đọc tên khách', code: 'const key = "mamcode-js32-profile";\nconst form = document.querySelector("#profile-form");\nform.addEventListener("submit", event => {\n  event.preventDefault();\n  const profile = { name: document.querySelector("#guest-name").value.trim() };\n  localStorage.setItem(key, JSON.stringify(profile));\n  const saved = JSON.parse(localStorage.getItem(key));\n  document.querySelector("#profile-result").textContent = "Xin chào " + saved.name;\n});' }],
    requirements: ['Tạo form nhận tên khách và chặn submit mặc định', 'Lưu object hồ sơ bằng JSON.stringify với khóa mamcode-js32-profile', 'Đọc lại bằng JSON.parse và hiển thị tên lên DOM'],
    starterCode: '// Lưu hồ sơ khách vào localStorage rồi đọc và render lại\n',
    extraFiles: {
      html: '<form id="profile-form"><label for="guest-name">Tên khách</label><input id="guest-name" type="text"><button type="submit">Lưu hồ sơ</button></form><p id="profile-result">Chưa có hồ sơ</p>',
      css: '#profile-form { display: flex; gap: 8px; } #profile-result { font-weight: 600; }'
    },
    tests: [
      { id: 'js-32-t1', label: 'Submit lưu JSON và cập nhật giao diện', type: 'js-check', code: 'try { var input = document.querySelector("#guest-name"); input.value = "Hà"; var form = document.querySelector("#profile-form"); var event = new window.Event("submit", { bubbles: true, cancelable: true }); form.dispatchEvent(event); var saved = JSON.parse(window.localStorage.getItem("mamcode-js32-profile")); return event.defaultPrevented && saved.name === "Hà" && document.querySelector("#profile-result").textContent === "Xin chào Hà"; } catch (e) { return false; }', errorMessage: 'Cần lưu JSON có name Hà ở khóa mamcode-js32-profile và hiện Xin chào Hà.' },
      { id: 'js-32-t2', label: 'Mã chuyển JSON và dùng đúng khóa lưu trữ', type: 'js-check', code: 'return /JSON\\.stringify\\s*\\(/.test(code) && /JSON\\.parse\\s*\\(/.test(code) && /localStorage\\.setItem\\s*\\(/.test(code) && /localStorage\\.getItem\\s*\\(/.test(code) && /mamcode-js32-profile/.test(code);', errorMessage: 'Dùng stringify/parse cùng localStorage setItem/getItem và đúng khóa mamcode-js32-profile.' }
    ],
    hints: ['Gợi ý 1: Trong submit listener, tạo object profile có thuộc tính name từ input.value.trim().', 'Gợi ý 2: Lưu JSON.stringify(profile) bằng khóa mamcode-js32-profile, đọc bằng JSON.parse rồi cập nhật profile-result.'],
    solution: 'const key = "mamcode-js32-profile";\nconst form = document.querySelector("#profile-form");\nform.addEventListener("submit", event => {\n  event.preventDefault();\n  const profile = { name: document.querySelector("#guest-name").value.trim() };\n  localStorage.setItem(key, JSON.stringify(profile));\n  const saved = JSON.parse(localStorage.getItem(key));\n  document.querySelector("#profile-result").textContent = "Xin chào " + saved.name;\n});\n',
    glossaryTerms: [
      { term: 'localStorage', vi: 'Bộ nhớ cục bộ', desc: 'Kho lưu trữ chuỗi trong trình duyệt, tồn tại qua các lần tải trang.' },
      { term: 'JSON.stringify()', vi: 'Chuyển object thành JSON', desc: 'Chuyển giá trị JavaScript thành chuỗi để lưu hoặc truyền đi.' },
      { term: 'JSON.parse()', vi: 'Đọc chuỗi JSON', desc: 'Chuyển chuỗi JSON trở lại thành giá trị JavaScript.' }
    ],
    englishReading: [
      { phrase: 'Document Object Model', explanation: 'Tên đầy đủ của DOM, mô hình cho phép chương trình truy cập cấu trúc tài liệu.' },
      { phrase: 'Event listener', explanation: 'Hàm được đăng ký để xử lý sự kiện như click hoặc submit.' },
      { phrase: 'Web Storage API', explanation: 'API trình duyệt cung cấp localStorage và sessionStorage để lưu chuỗi dữ liệu.' }
    ]
  }
]);
