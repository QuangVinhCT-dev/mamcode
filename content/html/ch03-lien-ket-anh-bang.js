/* Khóa HTML — Chương 3: Liên kết, hình ảnh, danh sách và bảng */
window.MamCode.registerLessons('html', [
  {
    id: 'html-13',
    chapterId: 'html-ch03',
    chapterTitle: 'Chương 3: Liên kết, hình ảnh, danh sách và bảng',
    title: 'Tạo liên kết mở trong tab mới',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    theory:
      '<p>Thẻ liên kết (anchor) <code>&lt;a&gt;</code> đưa người đọc đến trang khác; thuộc tính <code>href</code> chứa địa chỉ đích. Dùng <code>target="_blank"</code> để mở địa chỉ ở tab mới.</p>' +
      '<p>Khi mở tab mới, thêm <code>rel="noopener"</code> để trang đích không điều khiển trang ban đầu. Văn bản liên kết nên nói rõ người đọc sẽ đến đâu.</p>',
    examples: [{ label: 'Liên kết tài liệu cho hồ sơ ứng tuyển', code: '<p><a href="https://developer.mozilla.org/" target="_blank" rel="noopener">Tài liệu MDN</a></p>' }],
    requirements: [
      'Tạo liên kết <code>&lt;a&gt;</code> có <code>href</code> trỏ đến một địa chỉ HTTPS',
      'Mở liên kết trong tab mới và thêm <code>rel="noopener"</code>'
    ],
    starterCode: '<p>Tìm hiểu thêm tại <a>Tài liệu MDN</a>.</p>\n',
    tests: [
      { id: 'html-13-t1', label: 'Liên kết có địa chỉ HTTPS', type: 'dom-attr', selector: 'a[href]', attr: 'href', valueIncludes: 'https://', errorMessage: 'Hãy thêm thuộc tính href có địa chỉ bắt đầu bằng https:// cho liên kết.' },
      { id: 'html-13-t2', label: 'Tab mới có rel="noopener"', type: 'dom-attr', selector: 'a[target="_blank"]', attr: 'rel', valueIncludes: 'noopener', errorMessage: 'Liên kết mở tab mới cần có rel="noopener" để tăng an toàn.' }
    ],
    hints: [
      'Gợi ý 1: Đặt địa chỉ trang web vào thuộc tính href của thẻ a.',
      'Gợi ý 2: Thêm target="_blank" và rel="noopener" vào cùng thẻ a.'
    ],
    solution: '<p>Tìm hiểu thêm tại <a href="https://developer.mozilla.org/" target="_blank" rel="noopener">Tài liệu MDN</a>.</p>\n',
    glossaryTerms: [
      { term: 'anchor element', vi: 'Phần tử liên kết', desc: 'Phần tử a tạo liên kết đến một trang hoặc vị trí khác.' },
      { term: 'href', vi: 'Địa chỉ đích', desc: 'Thuộc tính chứa URL mà liên kết sẽ mở.' }
    ]
  },
  {
    id: 'html-14',
    chapterId: 'html-ch03',
    chapterTitle: 'Chương 3: Liên kết, hình ảnh, danh sách và bảng',
    title: 'Phân biệt đường dẫn tương đối và tuyệt đối',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    theory:
      '<p>Đường dẫn tương đối (relative URL) như <code>pages/lien-he.html</code> được tính từ vị trí của trang hiện tại, phù hợp để liên kết các tệp trong cùng website.</p>' +
      '<p>URL tuyệt đối (absolute URL) có giao thức và tên miền đầy đủ, ví dụ <code>https://developer.mozilla.org/</code>. Kiểm tra kỹ đường dẫn tương đối khi tệp nằm trong thư mục con.</p>',
    examples: [{ label: 'Điều hướng từ trang hồ sơ', code: '<nav>\n  <a href="index.html">Trang chủ</a>\n  <a href="https://developer.mozilla.org/">Tài liệu web</a>\n</nav>' }],
    requirements: [
      'Tạo liên kết nội bộ bằng đường dẫn tương đối <code>pages/lien-he.html</code>',
      'Tạo liên kết ngoài bằng một URL tuyệt đối bắt đầu với <code>https://</code>'
    ],
    starterCode: '<nav>\n  <a>Liên hệ</a>\n  <a>Tài liệu HTML</a>\n</nav>\n',
    tests: [
      { id: 'html-14-t1', label: 'Có đường dẫn tương đối đến trang liên hệ', type: 'dom-attr', selector: 'nav a[href="pages/lien-he.html"]', attr: 'href', valueEquals: 'pages/lien-he.html', errorMessage: 'Liên kết nội bộ cần dùng href="pages/lien-he.html".' },
      { id: 'html-14-t2', label: 'Có URL tuyệt đối cho liên kết ngoài', type: 'dom-attr', selector: 'nav a[href^="https://"]', attr: 'href', valueIncludes: 'https://', errorMessage: 'Liên kết ngoài cần có URL tuyệt đối bắt đầu bằng https://.' }
    ],
    hints: [
      'Gợi ý 1: Đường dẫn nội bộ không cần tên miền; dùng pages/lien-he.html.',
      'Gợi ý 2: URL tuyệt đối bắt đầu bằng https:// và có tên miền.'
    ],
    solution: '<nav>\n  <a href="pages/lien-he.html">Liên hệ</a>\n  <a href="https://developer.mozilla.org/">Tài liệu HTML</a>\n</nav>\n',
    glossaryTerms: [
      { term: 'relative URL', vi: 'URL tương đối', desc: 'Địa chỉ được tính từ vị trí của tài liệu hiện tại.' },
      { term: 'absolute URL', vi: 'URL tuyệt đối', desc: 'Địa chỉ đầy đủ gồm giao thức và tên miền, thường dùng cho liên kết ngoài.' }
    ]
  },
  {
    id: 'html-15',
    chapterId: 'html-ch03',
    chapterTitle: 'Chương 3: Liên kết, hình ảnh, danh sách và bảng',
    title: 'Thêm hình ảnh kèm văn bản thay thế',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    theory:
      '<p>Thẻ <code>&lt;img&gt;</code> hiển thị hình ảnh; thuộc tính <code>src</code> chỉ đường dẫn đến tệp. Thẻ này không cần thẻ đóng.</p>' +
      '<p>Thuộc tính <code>alt</code> mô tả nội dung ảnh cho người dùng trình đọc màn hình và khi ảnh không tải được. Hãy mô tả ý nghĩa của ảnh thay vì ghi chung chung "hình ảnh".</p>',
    examples: [{ label: 'Logo trong hồ sơ cá nhân', code: '<img src="assets/logo.svg" alt="Logo MầmCode">' }],
    requirements: [
      'Thêm ảnh bằng thẻ <code>&lt;img&gt;</code> có đường dẫn <code>src</code>',
      'Viết mô tả có ý nghĩa trong thuộc tính <code>alt</code>'
    ],
    starterCode: '<figure>\n  <img>\n  <figcaption>Logo dùng trong hồ sơ của mình</figcaption>\n</figure>\n',
    tests: [
      { id: 'html-15-t1', label: 'Ảnh có đường dẫn nguồn', type: 'dom-attr', selector: 'img', attr: 'src', nonEmpty: true, errorMessage: 'Thẻ <img> cần có thuộc tính src trỏ đến tệp hình ảnh.' },
      { id: 'html-15-t2', label: 'Ảnh có mô tả thay thế', type: 'dom-attr', selector: 'img', attr: 'alt', nonEmpty: true, errorMessage: 'Hãy thêm mô tả có ý nghĩa vào thuộc tính alt của ảnh.' }
    ],
    hints: [
      'Gợi ý 1: Gán đường dẫn tệp ảnh vào thuộc tính src của thẻ img.',
      'Gợi ý 2: Ghi nội dung ảnh truyền tải vào alt, chẳng hạn "Logo MầmCode".'
    ],
    solution: '<figure>\n  <img src="assets/logo.svg" alt="Logo MầmCode">\n  <figcaption>Logo dùng trong hồ sơ của mình</figcaption>\n</figure>\n',
    glossaryTerms: [
      { term: 'image element', vi: 'Phần tử hình ảnh', desc: 'Thẻ img nhúng một hình ảnh vào trang thông qua thuộc tính src.' },
      { term: 'alternative text', vi: 'Văn bản thay thế', desc: 'Nội dung alt mô tả ảnh cho công nghệ hỗ trợ hoặc khi ảnh không tải được.' }
    ]
  },
  {
    id: 'html-16',
    chapterId: 'html-ch03',
    chapterTitle: 'Chương 3: Liên kết, hình ảnh, danh sách và bảng',
    title: 'Giữ ảnh vừa khung trên màn hình nhỏ',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 5,
    theory:
      '<p>Ảnh có chiều rộng cố định lớn hơn màn hình có thể làm trang bị tràn ngang. Một cách cơ bản để ảnh thích ứng (responsive) là giới hạn chiều rộng tối đa ở 100% vùng chứa.</p>' +
      '<p>Dùng <code>height: auto</code> để giữ đúng tỷ lệ ảnh khi chiều rộng thay đổi. Trong dự án, quy tắc này thường được đặt trong CSS thay vì lặp lại thuộc tính style ở từng ảnh.</p>',
    examples: [{ label: 'Ảnh hồ sơ co theo vùng chứa', code: '<img src="assets/logo.svg" alt="Logo MầmCode" style="max-width: 100%; height: auto;">' }],
    requirements: [
      'Thêm ảnh có thuộc tính <code>src</code> và <code>alt</code>',
      'Đặt chiều rộng tối đa 100% và chiều cao tự động để giữ tỷ lệ'
    ],
    starterCode: '<img src="assets/logo.svg" alt="Logo MầmCode">\n',
    tests: [
      { id: 'html-16-t1', label: 'Ảnh có đường dẫn nguồn', type: 'dom-attr', selector: 'img', attr: 'src', nonEmpty: true, errorMessage: 'Thẻ <img> cần có thuộc tính src trỏ đến tệp hình ảnh.' },
      { id: 'html-16-t2', label: 'Ảnh có mô tả thay thế', type: 'dom-attr', selector: 'img', attr: 'alt', nonEmpty: true, errorMessage: 'Hãy thêm mô tả có ý nghĩa vào thuộc tính alt của ảnh.' },
      { id: 'html-16-t3', label: 'Ảnh giới hạn chiều rộng theo vùng chứa', type: 'dom-attr', selector: 'img', attr: 'style', valueIncludes: 'max-width: 100%', errorMessage: 'Thêm max-width: 100% vào style để ảnh không tràn khỏi vùng chứa.' },
      { id: 'html-16-t4', label: 'Ảnh tự giữ tỷ lệ chiều cao', type: 'dom-attr', selector: 'img', attr: 'style', valueIncludes: 'height: auto', errorMessage: 'Thêm height: auto vào style để ảnh giữ đúng tỷ lệ khi co lại.' }
    ],
    hints: [
      'Gợi ý 1: Thêm thuộc tính style vào thẻ img.',
      'Gợi ý 2: Đặt max-width: 100%; height: auto; trong style.'
    ],
    solution: '<img src="assets/logo.svg" alt="Logo MầmCode" style="max-width: 100%; height: auto;">\n',
    glossaryTerms: [
      { term: 'responsive image', vi: 'Ảnh thích ứng', desc: 'Ảnh thay đổi kích thước theo vùng hiển thị nhưng không bị méo tỷ lệ.' },
      { term: 'intrinsic ratio', vi: 'Tỷ lệ gốc', desc: 'Tỷ lệ giữa chiều rộng và chiều cao vốn có của ảnh.' }
    ]
  },
  {
    id: 'html-17',
    chapterId: 'html-ch03',
    chapterTitle: 'Chương 3: Liên kết, hình ảnh, danh sách và bảng',
    title: 'Tạo danh sách lồng nhau',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    theory:
      '<p>Danh sách lồng nhau đặt một danh sách <code>&lt;ul&gt;</code> hoặc <code>&lt;ol&gt;</code> bên trong một mục <code>&lt;li&gt;</code> của danh sách cha.</p>' +
      '<p>Cách này hữu ích khi trình bày nhóm kỹ năng trong CV: danh sách cha là nhóm, danh sách con là các kỹ năng cụ thể. Đặt đúng vị trí giúp cấu trúc dễ hiểu với cả trình duyệt lẫn người đọc mã.</p>',
    examples: [{ label: 'Nhóm kỹ năng trong CV', code: '<ul>\n  <li>Frontend\n    <ul>\n      <li>HTML</li>\n      <li>CSS</li>\n    </ul>\n  </li>\n</ul>' }],
    requirements: [
      'Tạo danh sách cha <code>&lt;ul&gt;</code> có một mục <code>&lt;li&gt;</code>',
      'Đặt một danh sách con bên trong mục cha, có ít nhất 2 mục'
    ],
    starterCode: '<ul>\n  <li>Kỹ năng Frontend\n    <!-- Thêm danh sách kỹ năng con tại đây -->\n  </li>\n</ul>\n',
    tests: [
      { id: 'html-17-t1', label: 'Danh sách cha có mục nội dung', type: 'dom-nonempty', selector: 'ul > li', minLen: 2, errorMessage: 'Hãy thêm một mục <li> có nội dung vào danh sách cha.' },
      { id: 'html-17-t2', label: 'Danh sách con có ít nhất 2 mục', type: 'dom-count', selector: 'ul > li > ul > li', min: 2, errorMessage: 'Đặt danh sách <ul> bên trong mục cha và thêm ít nhất 2 mục <li>.' }
    ],
    hints: [
      'Gợi ý 1: Mở thẻ ul con bên trong thẻ li của danh sách cha.',
      'Gợi ý 2: Thêm hai mục li con, ví dụ HTML và CSS, rồi đóng ul trước khi đóng li cha.'
    ],
    solution: '<ul>\n  <li>Kỹ năng Frontend\n    <ul>\n      <li>HTML</li>\n      <li>CSS</li>\n    </ul>\n  </li>\n</ul>\n',
    glossaryTerms: [
      { term: 'nested list', vi: 'Danh sách lồng nhau', desc: 'Danh sách con được đặt bên trong một mục của danh sách cha.' },
      { term: 'list item', vi: 'Mục danh sách', desc: 'Phần tử li chứa nội dung và có thể chứa một danh sách con.' }
    ]
  },
  {
    id: 'html-18',
    chapterId: 'html-ch03',
    chapterTitle: 'Chương 3: Liên kết, hình ảnh, danh sách và bảng',
    title: 'Tạo bảng kỹ năng cho CV',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    theory:
      '<p>Bảng dữ liệu dùng <code>&lt;table&gt;</code>; phần tiêu đề cột đặt trong <code>&lt;thead&gt;</code>, còn các hàng dữ liệu đặt trong <code>&lt;tbody&gt;</code>. Mỗi hàng là <code>&lt;tr&gt;</code>.</p>' +
      '<p>Dùng <code>&lt;th&gt;</code> cho ô tiêu đề và <code>&lt;td&gt;</code> cho ô dữ liệu. Thuộc tính <code>scope="col"</code> trên th giúp công nghệ hỗ trợ xác định tiêu đề cột.</p>',
    examples: [{ label: 'Bảng kỹ năng ứng tuyển', code: '<table>\n  <thead>\n    <tr><th scope="col">Kỹ năng</th><th scope="col">Mức độ</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>HTML</td><td>Cơ bản</td></tr>\n  </tbody>\n</table>' }],
    requirements: [
      'Tạo bảng có các phần tử <code>&lt;table&gt;</code>, <code>&lt;thead&gt;</code> và <code>&lt;tbody&gt;</code>',
      'Thêm hàng tiêu đề với <code>&lt;th scope="col"&gt;</code> và hàng dữ liệu có ô <code>&lt;td&gt;</code>'
    ],
    starterCode: '<table>\n  <!-- Tạo phần tiêu đề và dữ liệu cho bảng kỹ năng -->\n</table>\n',
    tests: [
      { id: 'html-18-t1', label: 'Bảng có phần tiêu đề', type: 'dom-exists', selector: 'table > thead', errorMessage: 'Hãy thêm phần <thead> bên trong <table> để chứa tiêu đề cột.' },
      { id: 'html-18-t2', label: 'Bảng có phần thân dữ liệu', type: 'dom-exists', selector: 'table > tbody', errorMessage: 'Hãy thêm phần <tbody> bên trong <table> để chứa các hàng dữ liệu.' },
      { id: 'html-18-t3', label: 'Có tiêu đề cột với scope', type: 'dom-attr', selector: 'thead th', attr: 'scope', valueEquals: 'col', errorMessage: 'Thẻ <th> trong thead cần có scope="col" để xác định tiêu đề cột.' },
      { id: 'html-18-t4', label: 'Có ô dữ liệu trong bảng', type: 'dom-nonempty', selector: 'tbody td', minLen: 1, errorMessage: 'Thêm ít nhất một thẻ <td> có nội dung trong tbody.' }
    ],
    hints: [
      'Gợi ý 1: Tạo thead và tbody, mỗi phần có một hàng tr.',
      'Gợi ý 2: Trong thead dùng th scope="col"; trong tbody dùng td cho từng giá trị.'
    ],
    solution: '<table>\n  <thead>\n    <tr><th scope="col">Kỹ năng</th><th scope="col">Mức độ</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>HTML</td><td>Cơ bản</td></tr>\n  </tbody>\n</table>\n',
    glossaryTerms: [
      { term: 'table head', vi: 'Phần đầu bảng', desc: 'Phần thead chứa các hàng tiêu đề của bảng.' },
      { term: 'table body', vi: 'Phần thân bảng', desc: 'Phần tbody chứa các hàng dữ liệu của bảng.' },
      { term: 'scope', vi: 'Phạm vi tiêu đề', desc: 'Thuộc tính giúp xác định ô th là tiêu đề cột hoặc hàng.' }
    ]
  },
  {
    id: 'html-19',
    chapterId: 'html-ch03',
    chapterTitle: 'Chương 3: Liên kết, hình ảnh, danh sách và bảng',
    title: 'Gộp ô bảng với colspan và rowspan',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 6,
    theory:
      '<p>Thuộc tính <code>colspan</code> cho một ô trải qua nhiều cột; <code>rowspan</code> cho ô trải qua nhiều hàng. Cả hai thường dùng trong báo cáo hoặc lịch làm việc có nhóm dữ liệu.</p>' +
      '<p>Giá trị là số nguyên dương. Khi gộp ô, hãy bỏ các ô trùng khỏi hàng kế tiếp để số cột của bảng vẫn khớp.</p>',
    examples: [{ label: 'Bảng lịch trực nhóm', code: '<table>\n  <tbody>\n    <tr><th colspan="2">Thứ hai</th></tr>\n    <tr><td rowspan="2">Ca sáng</td><td>Lan</td></tr>\n    <tr><td>Minh</td></tr>\n  </tbody>\n</table>' }],
    requirements: [
      'Gộp tiêu đề qua 2 cột bằng <code>colspan="2"</code>',
      'Gộp ô dữ liệu qua 2 hàng bằng <code>rowspan="2"</code>'
    ],
    starterCode: '<table>\n  <tbody>\n    <tr><th>Ca làm việc</th><th>Nhân sự</th></tr>\n    <tr><td>Sáng</td><td>Lan</td></tr>\n    <tr><td>Chiều</td><td>Minh</td></tr>\n  </tbody>\n</table>\n',
    tests: [
      { id: 'html-19-t1', label: 'Có ô gộp hai cột', type: 'dom-attr', selector: 'table th[colspan="2"]', attr: 'colspan', valueEquals: '2', errorMessage: 'Thêm colspan="2" vào một ô tiêu đề để gộp hai cột.' },
      { id: 'html-19-t2', label: 'Có ô gộp hai hàng', type: 'dom-attr', selector: 'table td[rowspan="2"]', attr: 'rowspan', valueEquals: '2', errorMessage: 'Thêm rowspan="2" vào một ô dữ liệu để gộp hai hàng.' }
    ],
    hints: [
      'Gợi ý 1: Đặt colspan="2" trên th để tiêu đề trải qua hai cột.',
      'Gợi ý 2: Đặt rowspan="2" trên td và không tạo ô trùng ở hàng tiếp theo.'
    ],
    solution: '<table>\n  <tbody>\n    <tr><th colspan="2">Thứ hai</th></tr>\n    <tr><td rowspan="2">Ca sáng</td><td>Lan</td></tr>\n    <tr><td>Minh</td></tr>\n  </tbody>\n</table>\n',
    glossaryTerms: [
      { term: 'colspan', vi: 'Gộp cột', desc: 'Thuộc tính cho phép một ô bảng trải qua nhiều cột.' },
      { term: 'rowspan', vi: 'Gộp hàng', desc: 'Thuộc tính cho phép một ô bảng trải qua nhiều hàng.' }
    ]
  },
  {
    id: 'html-20',
    chapterId: 'html-ch03',
    chapterTitle: 'Chương 3: Liên kết, hình ảnh, danh sách và bảng',
    title: 'Tổng kết Chương 3: Hồ sơ năng lực Junior',
    type: 'html',
    difficulty: 'co-ban',
    estimatedMinutes: 8,
    isChapterSummary: true,
    theory:
      '<p>Trong bài tổng kết, hãy tạo một phần hồ sơ năng lực ngắn gọn: liên kết đến tài liệu, ảnh có mô tả thay thế, nhóm kỹ năng lồng nhau và bảng theo dõi mức độ.</p>' +
      '<p>Hãy chọn đúng phần tử theo mục đích, kiểm tra đường dẫn và giữ cấu trúc bảng rõ ràng. Đây là những chi tiết nhỏ thường gặp khi đọc hoặc chỉnh sửa CV trực tuyến.</p>',
    examples: [{ label: 'Các phần thường có trong hồ sơ', code: '<a href="https://developer.mozilla.org/" target="_blank" rel="noopener">Tài liệu web</a>\n<img src="assets/logo.svg" alt="Logo MầmCode" style="max-width: 100%; height: auto;">' }],
    requirements: [
      'Tạo liên kết HTTPS mở tab mới và có <code>rel="noopener"</code>',
      'Thêm ảnh có alt mô tả, co theo vùng chứa và giữ tỷ lệ',
      'Tạo danh sách kỹ năng có danh sách con gồm ít nhất 2 mục',
      'Tạo bảng có thead, tbody, colspan="2" và rowspan="2"'
    ],
    starterCode: '<!-- Hoàn thiện các phần trong hồ sơ năng lực -->\n',
    tests: [
      { id: 'html-20-t1', label: 'Liên kết ngoài có URL HTTPS', type: 'dom-attr', selector: 'a[href^="https://"]', attr: 'href', valueIncludes: 'https://', errorMessage: 'Liên kết hồ sơ cần có URL HTTPS đầy đủ.' },
      { id: 'html-20-t2', label: 'Liên kết tab mới có rel="noopener"', type: 'dom-attr', selector: 'a[target="_blank"]', attr: 'rel', valueIncludes: 'noopener', errorMessage: 'Liên kết mở tab mới cần có rel="noopener".' },
      { id: 'html-20-t3', label: 'Ảnh có đường dẫn nguồn', type: 'dom-attr', selector: 'img', attr: 'src', nonEmpty: true, errorMessage: 'Ảnh hồ sơ cần có thuộc tính src trỏ đến tệp hình ảnh.' },
      { id: 'html-20-t4', label: 'Ảnh có mô tả thay thế', type: 'dom-attr', selector: 'img', attr: 'alt', nonEmpty: true, errorMessage: 'Ảnh hồ sơ cần có thuộc tính alt mô tả nội dung.' },
      { id: 'html-20-t5', label: 'Ảnh giới hạn chiều rộng theo vùng chứa', type: 'dom-attr', selector: 'img', attr: 'style', valueIncludes: 'max-width: 100%', errorMessage: 'Thêm max-width: 100% để ảnh co theo vùng chứa.' },
      { id: 'html-20-t6', label: 'Ảnh giữ tỷ lệ khi co lại', type: 'dom-attr', selector: 'img', attr: 'style', valueIncludes: 'height: auto', errorMessage: 'Thêm height: auto để ảnh giữ đúng tỷ lệ.' },
      { id: 'html-20-t7', label: 'Có danh sách kỹ năng lồng nhau', type: 'dom-count', selector: 'ul > li > ul > li', min: 2, errorMessage: 'Danh sách kỹ năng cần có danh sách con với ít nhất hai mục.' },
      { id: 'html-20-t8', label: 'Bảng có phần đầu', type: 'dom-exists', selector: 'table > thead', errorMessage: 'Bảng cần có phần thead chứa tiêu đề cột.' },
      { id: 'html-20-t9', label: 'Bảng có phần thân', type: 'dom-exists', selector: 'table > tbody', errorMessage: 'Bảng cần có phần tbody chứa dữ liệu.' },
      { id: 'html-20-t10', label: 'Bảng có ô gộp hai cột', type: 'dom-attr', selector: 'table th[colspan="2"]', attr: 'colspan', valueEquals: '2', errorMessage: 'Bảng cần có th với colspan="2" để gộp hai cột.' },
      { id: 'html-20-t11', label: 'Bảng có ô gộp hai hàng', type: 'dom-attr', selector: 'table td[rowspan="2"]', attr: 'rowspan', valueEquals: '2', errorMessage: 'Bảng cần có td với rowspan="2" để gộp hai hàng.' }
    ],
    hints: [
      'Gợi ý 1: Viết liên kết và ảnh trước, nhớ rel="noopener", alt và kiểu co ảnh.',
      'Gợi ý 2: Thêm danh sách ul lồng nhau, rồi tạo bảng có thead, tbody, colspan và rowspan.'
    ],
    solution:
      '<section>\n' +
      '  <h2>Tài liệu tham khảo</h2>\n' +
      '  <a href="https://developer.mozilla.org/" target="_blank" rel="noopener">Tài liệu MDN</a>\n' +
      '  <figure>\n' +
      '    <img src="assets/logo.svg" alt="Logo MầmCode" style="max-width: 100%; height: auto;">\n' +
      '    <figcaption>Biểu tượng trong hồ sơ năng lực</figcaption>\n' +
      '  </figure>\n' +
      '  <h2>Kỹ năng</h2>\n' +
      '  <ul>\n' +
      '    <li>Frontend\n' +
      '      <ul><li>HTML</li><li>CSS</li></ul>\n' +
      '    </li>\n' +
      '  </ul>\n' +
      '  <table>\n' +
      '    <thead><tr><th scope="col">Nhóm</th><th scope="col">Kỹ năng</th></tr></thead>\n' +
      '    <tbody>\n' +
      '      <tr><th colspan="2">Frontend cơ bản</th></tr>\n' +
      '      <tr><td rowspan="2">Đã học</td><td>HTML</td></tr>\n' +
      '      <tr><td>CSS</td></tr>\n' +
      '    </tbody>\n' +
      '  </table>\n' +
      '</section>\n',
    glossaryTerms: [
      { term: 'accessible image', vi: 'Hình ảnh dễ tiếp cận', desc: 'Hình ảnh có alt mô tả phù hợp với mục đích sử dụng.' },
      { term: 'table header', vi: 'Tiêu đề bảng', desc: 'Các ô th mô tả dữ liệu trong cột hoặc hàng của bảng.' }
    ],
    englishReading: [
      { phrase: 'Creating links', explanation: 'Trong tài liệu MDN, phần này giải thích cách tạo liên kết bằng phần tử a và thuộc tính href.' },
      { phrase: 'HTML table basics', explanation: 'Cụm từ thường gặp trong tài liệu web khi học cấu trúc bảng với hàng, ô và tiêu đề.' }
    ]
  }
]);
