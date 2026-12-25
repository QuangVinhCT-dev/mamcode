/* Bài phỏng vấn nghề nghiệp — HTML Junior */
(function () {
  var lessons = [
    {
      id: 'career-11',
      chapterId: 'career-ch03',
      chapterTitle: 'Chương 3: Luyện phỏng vấn Junior',
      title: '10 câu phỏng vấn HTML Junior',
      type: 'quiz',
      difficulty: 'trung-binh',
      estimatedMinutes: 18,
      isChapterSummary: false,
      theory: '<p>Câu hỏi HTML Junior thường kiểm tra khả năng tạo cấu trúc có ý nghĩa, biểu mẫu dễ dùng, nội dung truy cập được và trang hoạt động tốt trên thiết bị khác nhau. Khi trả lời, nêu nguyên tắc, lý do và một ví dụ thực tế; đừng chỉ đọc thuộc tên thẻ.</p>',
      examples: [
        { label: 'Mẹo trả lời phỏng vấn', code: 'Nêu bối cảnh, lựa chọn semantic, lợi ích cho người dùng và cách kiểm chứng.' }
      ],
      requirements: [
        'Chọn đáp án phù hợp với HTML semantic, responsive và accessibility.',
        'Trả lời đủ 10 tình huống thực tế.'
      ],
      starterCode: '',
      questions: [
        {
          id: 'career-11-q1',
          prompt: 'Một trang tin có thanh điều hướng, nội dung chính và bài viết độc lập. Cách đánh dấu nào có ý nghĩa nhất?',
          options: [
            { key: 'a', text: 'Dùng div cho mọi phần vì CSS sẽ quyết định ngữ nghĩa.' },
            { key: 'b', text: 'Dùng nav, main và article cho các vùng phù hợp.' },
            { key: 'c', text: 'Dùng section thay cho mọi thẻ, không cần tiêu đề.' },
            { key: 'd', text: 'Dùng thẻ bọc theo kích thước thay vì vai trò nội dung.' }
          ],
          answer: 'b',
          explanation: 'Các phần tử semantic mô tả vai trò nội dung cho trình duyệt và công nghệ hỗ trợ; div chỉ là vùng chứa chung.'
        },
        {
          id: 'career-11-q2',
          prompt: 'Bạn tạo trang mới cho điện thoại. Cặp khai báo đầu tài liệu nào phù hợp?',
          options: [
            { key: 'a', text: 'DOCTYPE HTML và meta viewport với width=device-width.' },
            { key: 'b', text: 'Một thẻ title và đặt chiều rộng cố định bằng 980px.' },
            { key: 'c', text: 'Một thẻ body và phóng to nội dung bằng JavaScript.' },
            { key: 'd', text: 'Một meta charset và bỏ qua viewport để trình duyệt tự đoán.' }
          ],
          answer: 'a',
          explanation: 'DOCTYPE bật chế độ chuẩn; meta viewport giúp layout dùng chiều rộng thiết bị thay vì viewport ảo rộng.'
        },
        {
          id: 'career-11-q3',
          prompt: 'Một nút chỉ có biểu tượng kính lúp trang trí. Bạn muốn trình đọc màn hình công bố tên nút một lần, không đọc ảnh thừa. Cách nào phù hợp?',
          options: [
            { key: 'a', text: 'Đặt alt="kính lúp" và bỏ tên truy cập của nút.' },
            { key: 'b', text: 'Đặt role="img" trên nút và xóa tên nút.' },
            { key: 'c', text: 'Đặt aria-label mô tả hành động cho nút và alt="" cho ảnh.' },
            { key: 'd', text: 'Đặt alt="image" và dùng title làm tên duy nhất.' }
          ],
          answer: 'c',
          explanation: 'Tên truy cập của nút mô tả hành động; alt rỗng giúp ảnh trang trí không được đọc lặp lại.'
        },
        {
          id: 'career-11-q4',
          prompt: 'Một trang có tiêu đề chính, các mục lớn và tiểu mục. Cách dùng heading nào giúp cấu trúc rõ cho người đọc, công nghệ hỗ trợ và công cụ tìm kiếm?',
          options: [
            { key: 'a', text: 'Chọn heading chỉ theo cỡ chữ mong muốn.' },
            { key: 'b', text: 'Dùng cấp heading theo cấu trúc phân cấp nội dung.' },
            { key: 'c', text: 'Dùng h1 cho mọi dòng cần chữ đậm.' },
            { key: 'd', text: 'Bỏ heading và định dạng mọi tiêu đề bằng span.' }
          ],
          answer: 'b',
          explanation: 'Heading theo cấp giúp thể hiện cấu trúc nội dung cho người đọc, công nghệ hỗ trợ và công cụ tìm kiếm; CSS lo phần trình bày.'
        },
        {
          id: 'career-11-q5',
          prompt: 'Một trường email cần nhãn rõ ràng và phải có giá trị trước khi gửi. Cách làm nào đúng?',
          options: [
            { key: 'a', text: 'Dùng placeholder làm nhãn duy nhất và kiểm tra bằng màu.' },
            { key: 'b', text: 'Đặt chữ cạnh input nhưng không liên kết với điều khiển.' },
            { key: 'c', text: 'Dùng title làm nhãn và tự chặn mọi phím nhập.' },
            { key: 'd', text: 'Liên kết label với id của input và cân nhắc required.' }
          ],
          answer: 'd',
          explanation: 'Label liên kết giúp tên trường được công bố và tăng vùng bấm; required hỗ trợ validation gốc nhưng máy chủ vẫn cần kiểm tra.'
        },
        {
          id: 'career-11-q6',
          prompt: 'Trong form, một nút chỉ mở bảng trợ giúp chứ không gửi dữ liệu. Cần khai báo gì?',
          options: [
            { key: 'a', text: 'Dùng type="submit" để mọi nút đều hoạt động nhất quán.' },
            { key: 'b', text: 'Bỏ type vì trình duyệt mặc định nút trong form là button.' },
            { key: 'c', text: 'Dùng type="button" để tránh gửi form ngoài ý muốn.' },
            { key: 'd', text: 'Dùng type="reset" rồi ngăn sự kiện gửi bằng CSS.' }
          ],
          answer: 'c',
          explanation: 'Nút button trong form thường mặc định submit; khai báo type="button" làm rõ hành vi không gửi.'
        },
        {
          id: 'career-11-q7',
          prompt: 'Ảnh nằm trong thư mục images cạnh trang hiện tại. Đường dẫn nào thường phù hợp để deploy dự án ở thư mục con?',
          options: [
            { key: 'a', text: 'Dùng đường dẫn tương đối images/avatar.png tính từ tài liệu.' },
            { key: 'b', text: 'Dùng đường dẫn tuyệt đối /images/avatar.png cho mọi host.' },
            { key: 'c', text: 'Dùng đường dẫn ổ đĩa C:\\images\\avatar.png.' },
            { key: 'd', text: 'Dùng URL localhost cố định trong bản phát hành.' }
          ],
          answer: 'a',
          explanation: 'Đường dẫn tương đối bám theo vị trí tài liệu; đường dẫn bắt đầu bằng / tính từ gốc domain và có thể sai khi deploy subpath.'
        },
        {
          id: 'career-11-q8',
          prompt: 'Bảng doanh thu có hàng tiêu đề gồm tên tháng và doanh thu. Cách đánh dấu nào hỗ trợ đọc theo cột?',
          options: [
            { key: 'a', text: 'Dùng td cho mọi ô rồi tô đậm ô đầu bằng CSS.' },
            { key: 'b', text: 'Dùng th cho tiêu đề và scope="col" cho tiêu đề cột.' },
            { key: 'c', text: 'Dùng caption thay cho mọi ô tiêu đề.' },
            { key: 'd', text: 'Dùng div lồng nhau để trình duyệt tự đoán bảng.' }
          ],
          answer: 'b',
          explanation: 'Thẻ th cùng scope="col" nêu rõ ô tiêu đề áp dụng cho cột nào, giúp công nghệ hỗ trợ hiểu quan hệ ô.'
        },
        {
          id: 'career-11-q9',
          prompt: 'Một trang có hai file JavaScript phụ thuộc thứ tự và không cần chạy trước khi HTML được phân tích. Nên chọn gì?',
          options: [
            { key: 'a', text: 'Dùng async cho cả hai để luôn giữ thứ tự tải.' },
            { key: 'b', text: 'Đặt script đồng bộ ở đầu head để tải sớm.' },
            { key: 'c', text: 'Dùng defer cho cả hai để chạy sau parse và giữ thứ tự.' },
            { key: 'd', text: 'Dùng async vì nó luôn đợi DOM hoàn tất.' }
          ],
          answer: 'c',
          explanation: 'Defer đợi HTML parse xong và giữ thứ tự script; async chạy ngay khi tải xong nên thứ tự phụ thuộc không được đảm bảo.'
        },
        {
          id: 'career-11-q10',
          prompt: 'Bạn nhúng nội dung bên ngoài bằng iframe và chỉ cần hiển thị trang, không cần quyền truy cập rộng. Nên làm gì?',
          options: [
            { key: 'a', text: 'Bỏ sandbox để trang con hoạt động không giới hạn.' },
            { key: 'b', text: 'Bật mọi allow-* để tránh lỗi tương thích.' },
            { key: 'c', text: 'Cho phép script và same-origin cho mọi nguồn.' },
            { key: 'd', text: 'Dùng sandbox và chỉ cấp quyền tối thiểu khi thật sự cần.' }
          ],
          answer: 'd',
          explanation: 'Sandbox giới hạn khả năng trang nhúng; chỉ cấp đúng quyền cần thiết và tránh tổ hợp quyền làm yếu ranh giới bảo mật.'
        }
      ],
      hints: [
        'Ưu tiên ý nghĩa của nội dung, người dùng bàn phím và trình đọc màn hình.',
        'Khi có nhiều thuộc tính đúng, chọn phương án mô tả hành vi ít quyền và dễ bảo trì hơn.'
      ],
      solution: '{"career-11-q1":"b","career-11-q2":"a","career-11-q3":"c","career-11-q4":"b","career-11-q5":"d","career-11-q6":"c","career-11-q7":"a","career-11-q8":"b","career-11-q9":"c","career-11-q10":"d"}',
      glossaryTerms: [
        { term: 'semantic HTML', vi: 'HTML ngữ nghĩa', desc: 'Phần tử HTML biểu đạt vai trò và cấu trúc nội dung.' },
        { term: 'accessibility', vi: 'Khả năng truy cập', desc: 'Thiết kế để nhiều người và công nghệ hỗ trợ sử dụng được.' },
        { term: 'responsive viewport', vi: 'Khung nhìn thích ứng', desc: 'Vùng hiển thị được cấu hình để phù hợp chiều rộng thiết bị.' },
        { term: 'sandbox', vi: 'Môi trường giới hạn', desc: 'Cơ chế hạn chế quyền của nội dung nhúng.' }
      ]
    }
  ];
  window.MamCode.registerLessons('career', lessons);
})();
