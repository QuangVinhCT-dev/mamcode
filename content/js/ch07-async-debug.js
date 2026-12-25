/* Khóa JavaScript — Chương 7: Lỗi và bất đồng bộ */
window.MamCode.registerLessons('js', [
  {
    id: 'js-33',
    chapterId: 'js-ch07',
    chapterTitle: 'Chương 7: Lỗi và bất đồng bộ',
    title: 'Bắt lỗi khi đọc JSON không hợp lệ',
    type: 'js',
    difficulty: 'co-ban',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory: '<p><code>try</code> chạy đoạn mã có thể phát sinh lỗi; <code>catch</code> nhận lỗi để xử lý thay vì làm chương trình dừng đột ngột. Hãy chỉ hiện thông báo phù hợp và giữ dữ liệu ở trạng thái an toàn khi JSON sai.</p>' +
      '<p>Chuỗi mẫu <code>{"mon":}</code> không phải JSON hợp lệ; thử parse bên trong try/catch.</p>',
    examples: [{ label: 'Xử lý dữ liệu bị lỗi', code: 'let mon = null;\nlet thongBao = "";\ntry {\n  mon = JSON.parse("{\\"mon\\":}");\n} catch (error) {\n  thongBao = "Không đọc được dữ liệu món.";\n}\nconsole.log(thongBao);' }],
    requirements: ['Gọi JSON.parse với chuỗi JSON không hợp lệ bên trong try', 'Bắt lỗi bằng catch và lưu thông báo tiếng Việt', 'Giữ biến dữ liệu an toàn khi parse thất bại'],
    starterCode: '// Thử parse JSON lỗi và xử lý an toàn bằng try/catch\n',
    tests: [
      { id: 'js-33-t1', label: 'Parse lỗi được bắt và dữ liệu an toàn', type: 'js-check', code: 'try { return mon === null && thongBao === "Không đọc được dữ liệu món."; } catch (e) { return false; }', errorMessage: 'JSON lỗi cần được catch, giữ mon là null và đặt thông báo lỗi tiếng Việt.' },
      { id: 'js-33-t2', label: 'Mã có JSON.parse trong try/catch', type: 'js-check', code: 'return /JSON\\.parse\\s*\\(/.test(code) && /\\btry\\s*\\{/.test(code) && /\\bcatch\\s*\\(/.test(code);', errorMessage: 'Đặt JSON.parse bên trong try và xử lý lỗi trong catch.' }
    ],
    hints: ['Gợi ý 1: Khởi tạo mon bằng null và thongBao bằng chuỗi rỗng trước try.', 'Gợi ý 2: Gọi JSON.parse chuỗi lỗi trong try; trong catch, gán thông báo và không để chương trình dừng.'],
    solution: 'let mon = null;\nlet thongBao = "";\ntry {\n  mon = JSON.parse("{\\"mon\\":}");\n} catch (error) {\n  thongBao = "Không đọc được dữ liệu món.";\n}\nconsole.log(thongBao);\n',
    glossaryTerms: [
      { term: 'try...catch', vi: 'Cấu trúc bắt lỗi', desc: 'Cấu trúc chạy mã có thể lỗi và xử lý lỗi trong nhánh catch.' },
      { term: 'exception', vi: 'Ngoại lệ', desc: 'Lỗi phát sinh khi chương trình đang chạy.' },
      { term: 'safe failure', vi: 'Thất bại an toàn', desc: 'Xử lý lỗi có kiểm soát để ứng dụng tiếp tục ở trạng thái phù hợp.' }
    ]
  },
  {
    id: 'js-34',
    chapterId: 'js-ch07',
    chapterTitle: 'Chương 7: Lỗi và bất đồng bộ',
    title: 'Chờ dữ liệu mock bằng Promise và async/await',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 8,
    isChapterSummary: false,
    theory: '<p><code>Promise</code> đại diện cho kết quả sẽ có trong tương lai. Hàm <code>async</code> trả về Promise; bên trong hàm đó, <code>await</code> chờ Promise hoàn tất trước khi chạy bước tiếp theo.</p>' +
      '<p>Dùng dữ liệu đơn hàng giả lập ngay trong bộ nhớ; không cần gọi dịch vụ mạng.</p>',
    examples: [{ label: 'Chờ danh sách mock', code: 'function layDonHangMock() {\n  return new Promise(resolve => setTimeout(() => resolve(["Phở gà", "Bún bò"]), 15));\n}\nasync function taiDonHang() {\n  const donHang = await layDonHangMock();\n  return donHang;\n}\ntaiDonHang().then(donHang => console.log(donHang.length));' }],
    requirements: ['Tạo Promise trả về dữ liệu đơn hàng mock sau một khoảng chờ ngắn', 'Dùng async/await để lấy dữ liệu từ hàm mock', 'Không gửi yêu cầu mạng thật'],
    starterCode: '// Tạo Promise cục bộ và chờ dữ liệu bằng async/await\n',
    tests: [
      { id: 'js-34-t1', label: 'Async function nhận đúng dữ liệu mock', type: 'js-check', code: 'return (async function () { try { var donHang = await taiDonHang(); return JSON.stringify(donHang) === JSON.stringify(["Phở gà", "Bún bò"]); } catch (e) { return false; } })();', errorMessage: 'taiDonHang cần trả Promise hoàn tất với danh sách Phở gà và Bún bò.' },
      { id: 'js-34-t2', label: 'Mã dùng Promise, async/await và không gọi fetch', type: 'js-check', code: 'return /new\\s+Promise\\s*\\(/.test(code) && /\\basync\\b/.test(code) && /\\bawait\\b/.test(code) && !/\\bfetch\\s*\\(/i.test(code);', errorMessage: 'Dùng Promise cùng async/await với mock cục bộ, tuyệt đối không gọi fetch().' }
    ],
    hints: ['Gợi ý 1: Tạo layDonHangMock trả về new Promise(resolve => setTimeout(..., 15)).', 'Gợi ý 2: Khai báo async function taiDonHang, chờ layDonHangMock bằng await rồi return dữ liệu.'],
    solution: 'function layDonHangMock() {\n  return new Promise(resolve => setTimeout(() => resolve(["Phở gà", "Bún bò"]), 15));\n}\nasync function taiDonHang() {\n  const donHang = await layDonHangMock();\n  return donHang;\n}\ntaiDonHang().then(donHang => console.log(donHang.length));\n',
    glossaryTerms: [
      { term: 'Promise', vi: 'Lời hứa bất đồng bộ', desc: 'Đối tượng đại diện kết quả thành công hoặc thất bại sẽ có sau này.' },
      { term: 'async', vi: 'Hàm bất đồng bộ', desc: 'Từ khóa khai báo hàm luôn trả về một Promise.' },
      { term: 'await', vi: 'Chờ Promise', desc: 'Tạm dừng bên trong hàm async cho tới khi Promise hoàn tất.' }
    ]
  },
  {
    id: 'js-35',
    chapterId: 'js-ch07',
    chapterTitle: 'Chương 7: Lỗi và bất đồng bộ',
    title: 'Tổng kết Chương 7: Tải và render đơn hàng mock',
    type: 'js',
    difficulty: 'trung-binh',
    estimatedMinutes: 10,
    isChapterSummary: true,
    theory: '<p>Kết hợp <code>async/await</code> với <code>try/catch</code> để chờ dữ liệu mock, xử lý lỗi an toàn rồi render kết quả lên DOM. Danh sách được tạo cục bộ bằng Promise, không cần API mạng.</p>' +
      '<p>Khung HTML cần có <code>&lt;ul id="order-list"&gt;&lt;/ul&gt;</code> và <code>&lt;p id="load-status"&gt;&lt;/p&gt;</code>.</p>',
    examples: [{ label: 'Render danh sách sau khi chờ', code: 'function layMock() {\n  return new Promise(resolve => setTimeout(() => resolve(["Phở bò", "Bún chả"]), 15));\n}\nasync function renderOrders() {\n  try {\n    const orders = await layMock();\n    document.querySelector("#order-list").textContent = orders.join(", ");\n    document.querySelector("#load-status").textContent = "Đã tải " + orders.length + " đơn";\n  } catch (error) {\n    document.querySelector("#load-status").textContent = "Không thể tải dữ liệu.";\n  }\n}\nrenderOrders();' }],
    requirements: ['Tạo Promise cục bộ trả về ít nhất hai đơn hàng giả lập', 'Dùng async/await cùng try/catch để chờ và xử lý lỗi', 'Render tên đơn và trạng thái tải lên DOM'],
    starterCode: '// Tải dữ liệu mock bất đồng bộ, xử lý lỗi và hiển thị lên trang\n',
    extraFiles: {
      html: '<ul id="order-list"></ul><p id="load-status">Đang tải...</p>',
      css: '#order-list { padding-left: 20px; } #load-status { color: #475569; }'
    },
    tests: [
      { id: 'js-35-t1', label: 'Dữ liệu mock được render sau khi chờ', type: 'js-check', code: 'return (async function () { try { await renderOrders(); return document.querySelector("#order-list").textContent === "Phở bò, Bún chả" && document.querySelector("#load-status").textContent === "Đã tải 2 đơn"; } catch (e) { return false; } })();', errorMessage: 'Sau khi hoàn tất Promise, DOM cần hiện Phở bò, Bún chả và trạng thái Đã tải 2 đơn.' },
      { id: 'js-35-t2', label: 'Mã dùng async/await và nhánh try/catch', type: 'js-check', code: 'return /\\basync\\s+function\\b/.test(code) && /\\bawait\\b/.test(code) && /\\btry\\s*\\{/.test(code) && /\\bcatch\\s*\\(/.test(code) && /new\\s+Promise\\s*\\(/.test(code) && !/\\bfetch\\s*\\(/i.test(code);', errorMessage: 'Dùng Promise mock, async/await và try/catch; không gọi dịch vụ mạng thật.' }
    ],
    hints: ['Gợi ý 1: Tạo hàm mock trả Promise resolve danh sách sau 15 ms.', 'Gợi ý 2: Trong renderOrders, await hàm mock trong try, cập nhật hai phần tử DOM và đặt thông báo trong catch.'],
    solution: 'function layMock() {\n  return new Promise(resolve => setTimeout(() => resolve(["Phở bò", "Bún chả"]), 15));\n}\nasync function renderOrders() {\n  try {\n    const orders = await layMock();\n    document.querySelector("#order-list").textContent = orders.join(", ");\n    document.querySelector("#load-status").textContent = "Đã tải " + orders.length + " đơn";\n  } catch (error) {\n    document.querySelector("#load-status").textContent = "Không thể tải dữ liệu.";\n  }\n}\nrenderOrders();\n',
    glossaryTerms: [
      { term: 'asynchronous operation', vi: 'Tác vụ bất đồng bộ', desc: 'Tác vụ hoàn tất sau mà không cần chặn toàn bộ luồng giao diện.' },
      { term: 'render', vi: 'Hiển thị giao diện', desc: 'Cập nhật DOM để trình bày dữ liệu cho người dùng.' },
      { term: 'error handling', vi: 'Xử lý lỗi', desc: 'Cách phát hiện và phản hồi lỗi để chương trình không dừng ngoài ý muốn.' }
    ],
    englishReading: [
      { phrase: 'Asynchronous JavaScript', explanation: 'JavaScript bất đồng bộ xử lý công việc chờ đợi mà vẫn giữ giao diện phản hồi.' },
      { phrase: 'Promise rejection', explanation: 'Promise rejection biểu thị một thao tác bất đồng bộ thất bại và có thể được xử lý bằng catch.' },
      { phrase: 'Render data', explanation: 'Render data là đưa kết quả đã tải vào các phần tử giao diện.' }
    ]
  }
]);
