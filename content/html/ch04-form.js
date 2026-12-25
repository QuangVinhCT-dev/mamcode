/* Khóa HTML — Chương 4: Form và xác thực dữ liệu */
window.MamCode.registerLessons('html', [
  {
    id: 'html-21',
    chapterId: 'html-ch04',
    chapterTitle: 'Chương 4: Form và xác thực dữ liệu',
    title: 'Tạo form và liên kết nhãn với ô nhập',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    isChapterSummary: false,
    theory:
      '<p>Phần tử biểu mẫu (form) <code>&lt;form&gt;</code> gom các trường để người dùng gửi thông tin. Mỗi ô nhập nên có một nhãn (label) giải thích nội dung cần điền.</p>' +
      '<p>Đặt <code>id</code> duy nhất trên ô nhập và dùng giá trị đó cho thuộc tính <code>for</code> của label. Khi nhấn vào nhãn, con trỏ sẽ chuyển đến đúng ô nhập.</p>',
    examples: [{ label: 'Trường họ tên khi đăng ký khóa học', code: '<form>\n  <label for="ho-ten">Họ và tên</label>\n  <input type="text" id="ho-ten" name="ho-ten">\n</form>' }],
    requirements: [
      'Tạo một biểu mẫu bằng thẻ <code>&lt;form&gt;</code>',
      'Tạo ô nhập văn bản có <code>id="ho-ten"</code>',
      'Liên kết nhãn "Họ và tên" với ô nhập bằng <code>for="ho-ten"</code>'
    ],
    starterCode: '<form>\n  <!-- Thêm trường họ tên cho người đăng ký -->\n</form>\n',
    tests: [
      { id: 'html-21-t1', label: 'Có biểu mẫu đăng ký', type: 'dom-exists', selector: 'form', errorMessage: 'Hãy tạo thẻ <form> để gom các trường thông tin.' },
      { id: 'html-21-t2', label: 'Có ô nhập văn bản với id ho-ten', type: 'dom-attr', selector: 'form input[type="text"]', attr: 'id', valueEquals: 'ho-ten', errorMessage: 'Thêm input type="text" có id="ho-ten" bên trong form.' },
      { id: 'html-21-t3', label: 'Nhãn được liên kết với ô họ tên', type: 'dom-exists', selector: 'form label[for="ho-ten"]', errorMessage: 'Thêm label có for="ho-ten" để liên kết với ô nhập.' }
    ],
    hints: [
      'Gợi ý 1: Đặt input type="text" có id="ho-ten" bên trong form.',
      'Gợi ý 2: Viết label for="ho-ten" với nội dung "Họ và tên".'
    ],
    solution: '<form>\n  <label for="ho-ten">Họ và tên</label>\n  <input type="text" id="ho-ten" name="ho-ten">\n</form>\n',
    glossaryTerms: [
      { term: 'form', vi: 'Biểu mẫu', desc: 'Phần tử gom các điều khiển để người dùng nhập và gửi dữ liệu.' },
      { term: 'label', vi: 'Nhãn', desc: 'Phần tử mô tả một trường và có thể liên kết với nó qua for và id.' }
    ]
  },
  {
    id: 'html-22',
    chapterId: 'html-ch04',
    chapterTitle: 'Chương 4: Form và xác thực dữ liệu',
    title: 'Chọn loại input phù hợp',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    isChapterSummary: false,
    theory:
      '<p>Thuộc tính <code>type</code> giúp trình duyệt hiểu dữ liệu mong đợi. Dùng <code>email</code> cho địa chỉ thư, <code>password</code> cho mật khẩu và <code>number</code> cho giá trị số.</p>' +
      '<p>Loại phù hợp giúp thiết bị hiển thị bàn phím thuận tiện và kích hoạt kiểm tra dữ liệu cơ bản. Trường văn bản thông thường dùng <code>type="text"</code>.</p>',
    examples: [{ label: 'Thông tin tài khoản học viên', code: '<form>\n  <label for="email">Email</label>\n  <input type="email" id="email" name="email">\n  <label for="mat-khau">Mật khẩu</label>\n  <input type="password" id="mat-khau" name="mat-khau">\n  <label for="tuoi">Tuổi</label>\n  <input type="number" id="tuoi" name="tuoi">\n</form>' }],
    requirements: [
      'Tạo trường email bằng <code>type="email"</code>',
      'Tạo trường mật khẩu bằng <code>type="password"</code>',
      'Tạo trường số bằng <code>type="number"</code>',
      'Thêm nhãn mô tả cho cả ba trường'
    ],
    starterCode: '<form>\n  <!-- Thêm trường email, mật khẩu và tuổi -->\n</form>\n',
    tests: [
      { id: 'html-22-t1', label: 'Có trường nhập email', type: 'dom-exists', selector: 'form input[type="email"]', errorMessage: 'Hãy thêm input type="email" để người dùng nhập địa chỉ thư.' },
      { id: 'html-22-t2', label: 'Có trường nhập mật khẩu', type: 'dom-exists', selector: 'form input[type="password"]', errorMessage: 'Hãy thêm input type="password" cho trường mật khẩu.' },
      { id: 'html-22-t3', label: 'Có trường nhập số', type: 'dom-exists', selector: 'form input[type="number"]', errorMessage: 'Hãy thêm input type="number" cho trường tuổi.' },
      { id: 'html-22-t4', label: 'Ba trường đều có nhãn', type: 'dom-count', selector: 'form label[for]', min: 3, errorMessage: 'Thêm label có thuộc tính for để mô tả từng trường email, mật khẩu và tuổi.' }
    ],
    hints: [
      'Gợi ý 1: Mỗi trường là một input riêng; chọn type theo loại dữ liệu.',
      'Gợi ý 2: Dùng lần lượt email, password và number cho ba thông tin.'
    ],
    solution: '<form>\n  <label for="email">Email</label>\n  <input type="email" id="email" name="email">\n  <label for="mat-khau">Mật khẩu</label>\n  <input type="password" id="mat-khau" name="mat-khau">\n  <label for="tuoi">Tuổi</label>\n  <input type="number" id="tuoi" name="tuoi">\n</form>\n',
    glossaryTerms: [
      { term: 'input type', vi: 'Loại ô nhập', desc: 'Giá trị type cho biết loại dữ liệu mà một input dùng để nhận.' },
      { term: 'password field', vi: 'Trường mật khẩu', desc: 'Ô nhập kiểu password che nội dung khi người dùng gõ.' }
    ]
  },
  {
    id: 'html-23',
    chapterId: 'html-ch04',
    chapterTitle: 'Chương 4: Form và xác thực dữ liệu',
    title: 'Thêm lựa chọn checkbox và radio',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    isChapterSummary: false,
    theory:
      '<p><code>type="checkbox"</code> phù hợp khi người dùng có thể chọn nhiều lựa chọn độc lập, chẳng hạn đăng ký nhận nhiều loại thông báo.</p>' +
      '<p>Dùng các ô <code>type="radio"</code> có cùng thuộc tính <code>name</code> khi chỉ được chọn một đáp án trong nhóm, ví dụ chọn một khung giờ phỏng vấn.</p>',
    examples: [{ label: 'Chọn hình thức học và khung giờ', code: '<form>\n  <label><input type="checkbox" name="nhan-tin"> Nhận tin khóa học</label>\n  <p>Khung giờ phỏng vấn:</p>\n  <label><input type="radio" name="khung-gio" value="sang"> Buổi sáng</label>\n  <label><input type="radio" name="khung-gio" value="chieu"> Buổi chiều</label>\n</form>' }],
    requirements: [
      'Tạo checkbox để người dùng chọn nhận tin',
      'Tạo ít nhất hai radio cùng nhóm để chọn một khung giờ',
      'Đặt nhãn dễ hiểu cho từng lựa chọn'
    ],
    starterCode: '<form>\n  <!-- Thêm lựa chọn nhận tin và khung giờ phỏng vấn -->\n</form>\n',
    tests: [
      { id: 'html-23-t1', label: 'Có checkbox nhận tin', type: 'dom-exists', selector: 'form input[type="checkbox"]', errorMessage: 'Hãy thêm input type="checkbox" cho lựa chọn nhận tin.' },
      { id: 'html-23-t2', label: 'Có ít nhất hai lựa chọn radio', type: 'dom-count', selector: 'form input[type="radio"]', min: 2, errorMessage: 'Cần ít nhất hai input type="radio" để người dùng chọn khung giờ.' },
      { id: 'html-23-t3', label: 'Mỗi lựa chọn có nhãn mô tả', type: 'dom-count', selector: 'form label', min: 3, errorMessage: 'Thêm label mô tả checkbox và cả hai lựa chọn radio.' }
    ],
    hints: [
      'Gợi ý 1: Dùng checkbox cho lựa chọn nhận tin có thể bật hoặc tắt.',
      'Gợi ý 2: Tạo hai radio cùng name="khung-gio" và bọc mỗi ô bằng label.'
    ],
    solution: '<form>\n  <label><input type="checkbox" name="nhan-tin"> Nhận tin khóa học</label>\n  <p>Khung giờ phỏng vấn:</p>\n  <label><input type="radio" name="khung-gio" value="sang"> Buổi sáng</label>\n  <label><input type="radio" name="khung-gio" value="chieu"> Buổi chiều</label>\n</form>\n',
    glossaryTerms: [
      { term: 'checkbox', vi: 'Ô chọn nhiều lựa chọn', desc: 'Điều khiển cho phép bật hoặc tắt một lựa chọn độc lập.' },
      { term: 'radio button', vi: 'Nút chọn một', desc: 'Một nhóm radio có cùng name cho phép chọn một phương án.' }
    ]
  },
  {
    id: 'html-24',
    chapterId: 'html-ch04',
    chapterTitle: 'Chương 4: Form và xác thực dữ liệu',
    title: 'Nhập nội dung dài và chọn từ danh sách',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    isChapterSummary: false,
    theory:
      '<p>Dùng <code>&lt;textarea&gt;</code> cho nội dung nhiều dòng như lời giới thiệu hoặc ghi chú ứng tuyển. Khác input, nội dung ban đầu của textarea nằm giữa thẻ mở và thẻ đóng.</p>' +
      '<p>Dùng <code>&lt;select&gt;</code> chứa các phần tử <code>&lt;option&gt;</code> khi người dùng chọn một giá trị trong danh sách có sẵn, chẳng hạn vị trí muốn ứng tuyển.</p>',
    examples: [{ label: 'Vị trí ứng tuyển và lời giới thiệu', code: '<form>\n  <label for="vi-tri">Vị trí</label>\n  <select id="vi-tri" name="vi-tri">\n    <option value="frontend">Frontend Junior</option>\n    <option value="backend">Backend Junior</option>\n  </select>\n  <label for="gioi-thieu">Giới thiệu</label>\n  <textarea id="gioi-thieu" name="gioi-thieu"></textarea>\n</form>' }],
    requirements: [
      'Thêm textarea có id và nhãn được liên kết để nhập lời giới thiệu',
      'Tạo select có ít nhất hai option cho vị trí ứng tuyển'
    ],
    starterCode: '<form>\n  <!-- Thêm trường lời giới thiệu và danh sách vị trí -->\n</form>\n',
    tests: [
      { id: 'html-24-t1', label: 'Có trường textarea với id gioi-thieu', type: 'dom-attr', selector: 'form textarea', attr: 'id', valueEquals: 'gioi-thieu', errorMessage: 'Thêm textarea có id="gioi-thieu" để nhận lời giới thiệu.' },
      { id: 'html-24-t2', label: 'Nhãn được liên kết với textarea', type: 'dom-exists', selector: 'form label[for="gioi-thieu"]', errorMessage: 'Thêm label có for="gioi-thieu" để liên kết với textarea.' },
      { id: 'html-24-t3', label: 'Select có ít nhất hai lựa chọn', type: 'dom-count', selector: 'form select option', min: 2, errorMessage: 'Danh sách vị trí cần có ít nhất hai option bên trong select.' }
    ],
    hints: [
      'Gợi ý 1: Đặt textarea bên trong form và thêm label mô tả nội dung cần viết.',
      'Gợi ý 2: Tạo select, sau đó đặt hai option tương ứng với hai vị trí.'
    ],
    solution: '<form>\n  <label for="vi-tri">Vị trí</label>\n  <select id="vi-tri" name="vi-tri">\n    <option value="frontend">Frontend Junior</option>\n    <option value="backend">Backend Junior</option>\n  </select>\n  <label for="gioi-thieu">Giới thiệu</label>\n  <textarea id="gioi-thieu" name="gioi-thieu">Mình đang tìm cơ hội đầu tiên trong ngành.</textarea>\n</form>\n',
    glossaryTerms: [
      { term: 'textarea', vi: 'Ô nhập nhiều dòng', desc: 'Điều khiển cho phép nhập hoặc chỉnh sửa đoạn văn bản dài.' },
      { term: 'option', vi: 'Lựa chọn', desc: 'Một giá trị hiển thị bên trong danh sách select.' }
    ]
  },
  {
    id: 'html-25',
    chapterId: 'html-ch04',
    chapterTitle: 'Chương 4: Form và xác thực dữ liệu',
    title: 'Phân biệt nút bấm và nút gửi',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    isChapterSummary: false,
    theory:
      '<p>Phần tử <code>&lt;button&gt;</code> có thể chứa văn bản hoặc phần tử con; hãy ghi rõ <code>type</code> để tránh nhầm mục đích. Nút <code>type="button"</code> không gửi form.</p>' +
      '<p><code>&lt;input type="submit"&gt;</code> là một cách khác để gửi form và dùng thuộc tính <code>value</code> làm nhãn. Trong một form thật, chỉ giữ các nút cần thiết để tránh gây nhầm lẫn.</p>',
    examples: [{ label: 'Nút xóa và nút gửi hồ sơ', code: '<form>\n  <button type="button">Xóa nội dung</button>\n  <input type="submit" value="Gửi hồ sơ">\n</form>' }],
    requirements: [
      'Tạo button có <code>type="button"</code> cho thao tác không gửi form',
      'Tạo nút gửi bằng <code>&lt;input type="submit"&gt;</code> có nhãn'
    ],
    starterCode: '<form>\n  <!-- Thêm nút xóa và nút gửi biểu mẫu -->\n</form>\n',
    tests: [
      { id: 'html-25-t1', label: 'Có button không gửi form', type: 'dom-exists', selector: 'form button[type="button"]', errorMessage: 'Hãy thêm button type="button" cho thao tác không gửi form.' },
      { id: 'html-25-t2', label: 'Có input gửi form với nhãn', type: 'dom-attr', selector: 'form input[type="submit"]', attr: 'value', nonEmpty: true, errorMessage: 'Thêm input type="submit" có value mô tả thao tác gửi.' }
    ],
    hints: [
      'Gợi ý 1: Ghi rõ type="button" trên nút xóa để nó không gửi form.',
      'Gợi ý 2: Nút gửi dùng input type="submit" và value làm nội dung nhãn.'
    ],
    solution: '<form>\n  <button type="button">Xóa nội dung</button>\n  <input type="submit" value="Gửi hồ sơ">\n</form>\n',
    glossaryTerms: [
      { term: 'submit button', vi: 'Nút gửi biểu mẫu', desc: 'Điều khiển kích hoạt việc gửi dữ liệu của form.' },
      { term: 'button type', vi: 'Loại nút bấm', desc: 'Thuộc tính xác định nút thực hiện thao tác thường, gửi form hoặc đặt lại form.' }
    ]
  },
  {
    id: 'html-26',
    chapterId: 'html-ch04',
    chapterTitle: 'Chương 4: Form và xác thực dữ liệu',
    title: 'Dùng thuộc tính và kiểm tra hợp lệ HTML5',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 7,
    isChapterSummary: false,
    theory:
      '<p>Thuộc tính <code>required</code> đánh dấu trường bắt buộc; <code>placeholder</code> gợi ý định dạng. Với trường số, <code>min</code> và <code>max</code> giới hạn giá trị; <code>maxlength</code> giới hạn độ dài văn bản.</p>' +
      '<p>Trình duyệt tự kiểm tra các ràng buộc này và hiện thông báo mặc định khi người dùng gửi dữ liệu chưa hợp lệ. Bộ chọn CSS <code>:valid</code> và <code>:invalid</code> cho biết trạng thái hiện tại của trường.</p>',
    examples: [{ label: 'Thông tin ứng tuyển có giới hạn', code: '<form>\n  <input type="email" required placeholder="ten@vidu.vn">\n  <input type="number" min="1" max="10" value="5">\n  <input type="text" maxlength="40">\n  <button type="submit">Gửi</button>\n</form>' }],
    requirements: [
      'Đặt required và placeholder gợi ý cho trường email',
      'Giới hạn trường số bằng min="1" và max="10"',
      'Giới hạn độ dài tên bằng maxlength="40"',
      'Có trường email ở trạng thái invalid và trường số ở trạng thái valid'
    ],
    starterCode: '<form>\n  <input type="email" id="email">\n  <input type="number" id="so-nam" value="5">\n  <input type="text" id="ho-ten">\n  <button type="submit">Gửi đăng ký</button>\n</form>\n',
    tests: [
      { id: 'html-26-t1', label: 'Email là trường bắt buộc', type: 'dom-attr', selector: 'input[type="email"]', attr: 'required', errorMessage: 'Thêm thuộc tính required để bắt buộc người dùng điền email.' },
      { id: 'html-26-t2', label: 'Email có gợi ý định dạng', type: 'dom-attr', selector: 'input[type="email"]', attr: 'placeholder', nonEmpty: true, errorMessage: 'Thêm placeholder gợi ý định dạng email, chẳng hạn ten@vidu.vn.' },
      { id: 'html-26-t3', label: 'Số năm có giới hạn nhỏ nhất', type: 'dom-attr', selector: 'input[type="number"]', attr: 'min', valueEquals: '1', errorMessage: 'Đặt min="1" để giới hạn giá trị nhỏ nhất.' },
      { id: 'html-26-t4', label: 'Số năm có giới hạn lớn nhất', type: 'dom-attr', selector: 'input[type="number"]', attr: 'max', valueEquals: '10', errorMessage: 'Đặt max="10" để giới hạn giá trị lớn nhất.' },
      { id: 'html-26-t5', label: 'Tên có giới hạn độ dài', type: 'dom-attr', selector: 'input[type="text"]', attr: 'maxlength', valueEquals: '40', errorMessage: 'Đặt maxlength="40" để giới hạn độ dài tên.' },
      { id: 'html-26-t6', label: 'Email trống được nhận diện là invalid', type: 'dom-exists', selector: 'input[type="email"]:invalid', errorMessage: 'Email bắt buộc đang trống phải khớp trạng thái :invalid.' },
      { id: 'html-26-t7', label: 'Số năm trong phạm vi được nhận diện là valid', type: 'dom-exists', selector: 'input[type="number"]:valid', errorMessage: 'Giá trị số nằm trong khoảng cho phép phải khớp trạng thái :valid.' }
    ],
    hints: [
      'Gợi ý 1: Thêm required và placeholder vào email; đặt min và max cho ô number.',
      'Gợi ý 2: Giữ value="5" cho ô số, thêm maxlength="40" cho tên để kiểm tra trạng thái hợp lệ.'
    ],
    solution: '<form>\n  <input type="email" id="email" required placeholder="ten@vidu.vn">\n  <input type="number" id="so-nam" min="1" max="10" value="5">\n  <input type="text" id="ho-ten" maxlength="40">\n  <button type="submit">Gửi đăng ký</button>\n</form>\n',
    glossaryTerms: [
      { term: 'constraint validation', vi: 'Xác thực theo ràng buộc', desc: 'Việc trình duyệt kiểm tra dữ liệu dựa trên các thuộc tính của trường nhập.' },
      { term: 'validity state', vi: 'Trạng thái hợp lệ', desc: 'Trạng thái :valid hoặc :invalid của một điều khiển biểu mẫu.' }
    ]
  },
  {
    id: 'html-27',
    chapterId: 'html-ch04',
    chapterTitle: 'Chương 4: Form và xác thực dữ liệu',
    title: 'Nhóm lựa chọn bằng fieldset và legend',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    isChapterSummary: false,
    theory:
      '<p>Dùng <code>&lt;fieldset&gt;</code> để nhóm các điều khiển liên quan trong một form. Phần tử <code>&lt;legend&gt;</code> đặt tên cho nhóm và giúp người dùng hiểu các lựa chọn thuộc cùng một câu hỏi.</p>' +
      '<p>Nhóm lựa chọn khung giờ hoặc hình thức làm việc trong CV/đơn ứng tuyển giúp biểu mẫu dễ quét và dễ sử dụng hơn.</p>',
    examples: [{ label: 'Nhóm hình thức làm việc', code: '<fieldset>\n  <legend>Hình thức làm việc mong muốn</legend>\n  <label><input type="radio" name="hinh-thuc" value="tai-van-phong"> Tại văn phòng</label>\n  <label><input type="radio" name="hinh-thuc" value="tu-xa"> Từ xa</label>\n</fieldset>' }],
    requirements: [
      'Gom các lựa chọn liên quan trong fieldset',
      'Đặt legend có nội dung mô tả nhóm',
      'Thêm ít nhất hai lựa chọn radio trong nhóm'
    ],
    starterCode: '<form>\n  <!-- Nhóm lựa chọn hình thức làm việc -->\n</form>\n',
    tests: [
      { id: 'html-27-t1', label: 'Có nhóm fieldset', type: 'dom-exists', selector: 'form fieldset', errorMessage: 'Dùng <fieldset> để nhóm các lựa chọn liên quan.' },
      { id: 'html-27-t2', label: 'Nhóm có legend mô tả', type: 'dom-nonempty', selector: 'fieldset > legend', minLen: 3, errorMessage: 'Thêm <legend> có nội dung mô tả cho nhóm lựa chọn.' },
      { id: 'html-27-t3', label: 'Nhóm có ít nhất hai lựa chọn radio', type: 'dom-count', selector: 'fieldset input[type="radio"]', min: 2, errorMessage: 'Thêm ít nhất hai lựa chọn radio bên trong fieldset.' }
    ],
    hints: [
      'Gợi ý 1: Đặt legend ngay sau thẻ mở fieldset.',
      'Gợi ý 2: Thêm hai radio cùng name vào trong fieldset và ghi nhãn từng lựa chọn.'
    ],
    solution: '<form>\n  <fieldset>\n    <legend>Hình thức làm việc mong muốn</legend>\n    <label><input type="radio" name="hinh-thuc" value="tai-van-phong"> Tại văn phòng</label>\n    <label><input type="radio" name="hinh-thuc" value="tu-xa"> Từ xa</label>\n  </fieldset>\n</form>\n',
    glossaryTerms: [
      { term: 'fieldset', vi: 'Nhóm trường biểu mẫu', desc: 'Phần tử gom các điều khiển liên quan thành một nhóm.' },
      { term: 'legend', vi: 'Chú giải nhóm', desc: 'Phần tử cung cấp tên hoặc mô tả cho nhóm fieldset.' }
    ]
  },
  {
    id: 'html-28',
    chapterId: 'html-ch04',
    chapterTitle: 'Chương 4: Form và xác thực dữ liệu',
    title: 'Tổng kết Chương 4: Form ứng tuyển Junior',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 8,
    isChapterSummary: true,
    theory:
      '<p>Hãy kết hợp các trường nhập và lựa chọn để dựng form ứng tuyển Junior. Gắn nhãn chính xác, chọn đúng loại input và nhóm những lựa chọn có liên quan.</p>' +
      '<p>Thuộc tính HTML5 giúp kiểm tra dữ liệu ngay trên trình duyệt trước khi gửi. Hãy thử gửi form thiếu thông tin để quan sát thông báo mặc định và trạng thái hợp lệ của từng trường.</p>',
    examples: [{ label: 'Form ứng tuyển gọn gàng', code: '<form>\n  <label for="email-ung-tuyen">Email</label>\n  <input type="email" id="email-ung-tuyen" required placeholder="ten@vidu.vn">\n  <button type="submit">Gửi hồ sơ</button>\n</form>' }],
    requirements: [
      'Tạo form có nhãn liên kết đúng với trường họ tên và email bắt buộc',
      'Thêm lựa chọn checkbox và nhóm radio',
      'Thêm textarea và select có ít nhất hai option',
      'Nhóm radio với fieldset/legend và có nút gửi form'
    ],
    starterCode: '<form>\n  <!-- Hoàn thiện các phần của form ứng tuyển -->\n</form>\n',
    tests: [
      { id: 'html-28-t1', label: 'Có form ứng tuyển', type: 'dom-exists', selector: 'form', errorMessage: 'Hãy gom các trường ứng tuyển bên trong một thẻ <form>.' },
      { id: 'html-28-t2', label: 'Nhãn họ tên liên kết đúng', type: 'dom-exists', selector: 'form label[for="ho-ten"]', errorMessage: 'Tạo label for="ho-ten" và input có id tương ứng.' },
      { id: 'html-28-t3', label: 'Có trường họ tên khớp với nhãn', type: 'dom-exists', selector: 'form input[type="text"][id="ho-ten"]', errorMessage: 'Thêm input type="text" có id="ho-ten" để khớp với nhãn.' },
      { id: 'html-28-t4', label: 'Email có nhãn được liên kết', type: 'dom-exists', selector: 'form label[for="email-ung-tuyen"]', errorMessage: 'Thêm label có for="email-ung-tuyen" cho trường email.' },
      { id: 'html-28-t5', label: 'Email bắt buộc trống được nhận diện invalid', type: 'dom-exists', selector: 'form input[type="email"][id="email-ung-tuyen"][required]:invalid', errorMessage: 'Email bắt buộc cần khớp :invalid khi chưa được điền.' },
      { id: 'html-28-t6', label: 'Có lựa chọn checkbox', type: 'dom-exists', selector: 'form input[type="checkbox"]', errorMessage: 'Thêm checkbox cho tùy chọn nhận tin.' },
      { id: 'html-28-t7', label: 'Có ít nhất hai radio trong nhóm', type: 'dom-count', selector: 'form fieldset input[type="radio"]', min: 2, errorMessage: 'Thêm ít nhất hai radio trong fieldset để chọn hình thức làm việc.' },
      { id: 'html-28-t8', label: 'Có trường nhập lời giới thiệu', type: 'dom-exists', selector: 'form textarea', errorMessage: 'Thêm textarea để ứng viên viết lời giới thiệu.' },
      { id: 'html-28-t9', label: 'Select có ít nhất hai vị trí', type: 'dom-count', selector: 'form select option', min: 2, errorMessage: 'Danh sách vị trí cần có ít nhất hai option.' },
      { id: 'html-28-t10', label: 'Nhóm radio có legend', type: 'dom-nonempty', selector: 'form fieldset > legend', minLen: 3, errorMessage: 'Thêm legend có nội dung để mô tả nhóm radio.' },
      { id: 'html-28-t11', label: 'Có nút gửi form', type: 'dom-exists', selector: 'form button[type="submit"]', errorMessage: 'Thêm button type="submit" để gửi form ứng tuyển.' }
    ],
    hints: [
      'Gợi ý 1: Bắt đầu bằng cặp label/input cho họ tên và email; kiểm tra for trùng với id.',
      'Gợi ý 2: Thêm checkbox, fieldset chứa radio, textarea, select có hai option và nút submit.'
    ],
    solution:
      '<form>\n' +
      '  <label for="ho-ten">Họ và tên</label>\n' +
      '  <input type="text" id="ho-ten" name="ho-ten" required placeholder="Nguyễn Minh Anh" maxlength="60">\n' +
      '  <label for="email-ung-tuyen">Email</label>\n' +
      '  <input type="email" id="email-ung-tuyen" name="email" required placeholder="ten@vidu.vn">\n' +
      '  <label><input type="checkbox" name="nhan-tin"> Nhận thông tin cơ hội việc làm</label>\n' +
      '  <fieldset>\n' +
      '    <legend>Hình thức làm việc mong muốn</legend>\n' +
      '    <label><input type="radio" name="hinh-thuc" value="tai-van-phong"> Tại văn phòng</label>\n' +
      '    <label><input type="radio" name="hinh-thuc" value="tu-xa"> Từ xa</label>\n' +
      '  </fieldset>\n' +
      '  <label for="vi-tri">Vị trí ứng tuyển</label>\n' +
      '  <select id="vi-tri" name="vi-tri">\n' +
      '    <option value="frontend">Frontend Junior</option>\n' +
      '    <option value="qa">QA Junior</option>\n' +
      '  </select>\n' +
      '  <label for="gioi-thieu">Giới thiệu bản thân</label>\n' +
      '  <textarea id="gioi-thieu" name="gioi-thieu" placeholder="Viết vài dòng về bạn"></textarea>\n' +
      '  <button type="submit">Gửi hồ sơ</button>\n' +
      '</form>\n',
    glossaryTerms: [
      { term: 'form validation', vi: 'Xác thực biểu mẫu', desc: 'Quá trình kiểm tra dữ liệu người dùng nhập trước khi chấp nhận gửi form.' },
      { term: 'required attribute', vi: 'Thuộc tính bắt buộc', desc: 'Thuộc tính báo cho trình duyệt rằng trường phải có giá trị trước khi gửi.' }
    ],
    englishReading: [
      { phrase: 'form validation', explanation: 'Cụm từ thường gặp trong MDN khi tìm hiểu cách kiểm tra dữ liệu biểu mẫu trước khi gửi.' },
      { phrase: 'required attribute', explanation: 'Tên thuộc tính HTML đánh dấu trường bắt buộc và kích hoạt kiểm tra gốc của trình duyệt.' }
    ]
  }
]);
