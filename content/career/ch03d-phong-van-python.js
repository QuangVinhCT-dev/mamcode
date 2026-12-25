/* Bài phỏng vấn nghề nghiệp — Python Junior, tổng kết khóa */
(function () {
  var lessons = [
    {
      id: 'career-14',
      chapterId: 'career-ch03',
      chapterTitle: 'Chương 3: Luyện phỏng vấn Junior',
      title: '10 câu phỏng vấn Python Junior — Tổng kết',
      type: 'quiz',
      difficulty: 'trung-binh',
      estimatedMinutes: 20,
      isChapterSummary: true,
      theory: '<p>Câu hỏi Python Junior tập trung vào cấu trúc dữ liệu, xử lý lỗi, tệp, OOP và phong cách viết dễ bảo trì. Khi trả lời, dùng ví dụ nhỏ để giải thích hành vi và nhắc đến trường hợp biên. Với lựa chọn có đánh đổi, trình bày tiêu chí chọn thay vì tuyên bố một cách luôn đúng.</p>',
      examples: [
        { label: 'Mẹo trả lời phỏng vấn', code: 'Giải thích cách hoạt động, ví dụ thực tế, trade-off và cách bạn kiểm tra kết quả.' }
      ],
      requirements: [
        'Chọn cách dùng Python an toàn, dễ đọc và có thể kiểm thử.',
        'Hoàn thành 10 câu tổng kết về Python Junior.'
      ],
      starterCode: '',
      questions: [
        {
          id: 'career-14-q1',
          prompt: 'Bạn cần một dãy giá trị theo thứ tự và muốn cập nhật phần tử. Chọn cấu trúc nào?',
          options: [
            { key: 'a', text: 'Dùng tuple vì tuple luôn cho phép gán lại phần tử.' },
            { key: 'b', text: 'Dùng list vì list có thứ tự và có thể thay đổi.' },
            { key: 'c', text: 'Dùng set vì set giữ nguyên thứ tự chỉ số.' },
            { key: 'd', text: 'Dùng str vì chuỗi cho phép sửa từng ký tự.' }
          ],
          answer: 'b',
          explanation: 'List có thứ tự và mutable; tuple thường phù hợp nhóm giá trị không cần thay đổi cấu trúc.'
        },
        {
          id: 'career-14-q2',
          prompt: 'Một dict có thể không chứa khóa "email". Bạn muốn lấy giá trị mặc định mà không phát sinh KeyError. Làm gì?',
          options: [
            { key: 'a', text: 'Dùng dict["email"] vì khóa thiếu tự trả None.' },
            { key: 'b', text: 'Xóa dict trước mỗi lần tra cứu.' },
            { key: 'c', text: 'Dùng list(dict) để tự tạo khóa mặc định.' },
            { key: 'd', text: 'Dùng dict.get("email", giá_trị_mặc_định).' }
          ],
          answer: 'd',
          explanation: 'Get trả về giá trị mặc định nếu khóa vắng mặt mà không ném KeyError.'
        },
        {
          id: 'career-14-q3',
          prompt: 'Bạn có danh sách mã đơn hàng bị lặp và cần tập hợp phần tử duy nhất. Cấu trúc nào phù hợp?',
          options: [
            { key: 'a', text: 'Dùng set để loại giá trị trùng, không dựa vào thứ tự.' },
            { key: 'b', text: 'Dùng tuple để tự xóa phần tử lặp.' },
            { key: 'c', text: 'Dùng int để lưu nhiều mã.' },
            { key: 'd', text: 'Dùng dict chỉ chứa các giá trị không có khóa.' }
          ],
          answer: 'a',
          explanation: 'Set giữ các phần tử duy nhất; nếu thứ tự quan trọng thì cần một cách lọc có giữ thứ tự.'
        },
        {
          id: 'career-14-q4',
          prompt: 'Hàm add_item(item, items=[]) được gọi nhiều lần và danh sách mặc định giữ dữ liệu cũ. Cách sửa tốt là gì?',
          options: [
            { key: 'a', text: 'Dùng một set mặc định để set tự tạo mới mỗi lần.' },
            { key: 'b', text: 'Dùng một tuple mặc định rồi sửa tuple tại chỗ.' },
            { key: 'c', text: 'Dùng None làm mặc định rồi tạo list mới bên trong hàm.' },
            { key: 'd', text: 'Dùng chuỗi rỗng làm list mặc định.' }
          ],
          answer: 'c',
          explanation: 'Giá trị mặc định được tạo một lần khi định nghĩa hàm; dùng None rồi khởi tạo list mới tránh chia sẻ mutable state.'
        },
        {
          id: 'career-14-q5',
          prompt: 'Bạn muốn xử lý ValueError khi chuyển dữ liệu, đồng thời luôn chạy bước dọn dẹp. Cấu trúc nào phù hợp?',
          options: [
            { key: 'a', text: 'Chỉ dùng finally để bắt riêng ValueError.' },
            { key: 'b', text: 'Dùng try, except ValueError và finally cho việc luôn cần dọn.' },
            { key: 'c', text: 'Dùng else để bắt mọi ngoại lệ phát sinh.' },
            { key: 'd', text: 'Bỏ qua lỗi và lặp lại vô hạn.' }
          ],
          answer: 'b',
          explanation: 'Except xử lý loại lỗi phù hợp; finally chạy dù thành công hay có ngoại lệ.'
        },
        {
          id: 'career-14-q6',
          prompt: 'Bạn đọc văn bản UTF-8 từ tệp và muốn tệp được đóng ngay cả khi đọc phát sinh lỗi. Nên dùng gì?',
          options: [
            { key: 'a', text: 'Gọi open rồi giữ handle toàn cục cho đến khi chương trình kết thúc.' },
            { key: 'b', text: 'Đọc bằng print để Python tự tìm tệp.' },
            { key: 'c', text: 'Dùng with open(..., encoding="utf-8") làm context manager.' },
            { key: 'd', text: 'Mở tệp bằng chế độ w để đọc nội dung cũ.' }
          ],
          answer: 'c',
          explanation: 'With quản lý vòng đời handle và đóng tệp khi rời khối; encoding UTF-8 khai báo rõ cách đọc văn bản.'
        },
        {
          id: 'career-14-q7',
          prompt: 'Trong class Python, __init__ khởi tạo instance, self và super() có vai trò gì?',
          options: [
            { key: 'a', text: 'Init chạy để xóa instance; self là lớp cha; super() bỏ qua MRO.' },
            { key: 'b', text: 'Init thường khởi tạo instance; self tham chiếu đối tượng; super() gọi tiếp hành vi theo MRO.' },
            { key: 'c', text: 'Init là hàm module; self là biến global; super() tạo class mới.' },
            { key: 'd', text: 'Init chỉ định nghĩa thuộc tính class; self là module; super() thay cho import.' }
          ],
          answer: 'b',
          explanation: '__init__ thường khởi tạo instance; self tham chiếu đối tượng nhận lời gọi và super() theo method resolution order.'
        },
        {
          id: 'career-14-q8',
          prompt: 'Bạn muốn tạo list tên sản phẩm viết hoa chỉ từ các sản phẩm đang bán. Cú pháp nào gọn và dễ đọc?',
          options: [
            { key: 'a', text: 'Dùng list comprehension với biểu thức và điều kiện lọc.' },
            { key: 'b', text: 'Dùng tuple comprehension rồi đổi ngầm thành list.' },
            { key: 'c', text: 'Dùng class để thay cho mọi vòng lặp lọc.' },
            { key: 'd', text: 'Dùng assert để tự biến đổi từng sản phẩm.' }
          ],
          answer: 'a',
          explanation: 'List comprehension phù hợp phép biến đổi/lọc ngắn gọn; logic phức tạp nên tách thành vòng lặp rõ ràng.'
        },
        {
          id: 'career-14-q9',
          prompt: 'Bạn ghi dict tiếng Việt thành chuỗi JSON dễ đọc và sau đó khôi phục thành dữ liệu Python. Cặp thao tác nào đúng?',
          options: [
            { key: 'a', text: 'Dùng json.loads để ghi và json.dumps để đọc.' },
            { key: 'b', text: 'Dùng repr rồi eval cho mọi dữ liệu từ bên ngoài.' },
            { key: 'c', text: 'Dùng json.dumps(..., ensure_ascii=False) rồi json.loads.' },
            { key: 'd', text: 'Dùng bytes.decode để đổi dict thành JSON.' }
          ],
          answer: 'c',
          explanation: 'Dumps mã hóa dữ liệu thành JSON và ensure_ascii=False giữ tiếng Việt dễ đọc; loads khôi phục dữ liệu.'
        },
        {
          id: 'career-14-q10',
          prompt: 'Bạn muốn kiểm tra hàm tính tổng trong test và giữ mã Python dễ đọc. Thực hành nào phù hợp?',
          options: [
            { key: 'a', text: 'Viết tên biến tùy ý, thụt lề khác nhau và kiểm tra bằng print duy nhất.' },
            { key: 'b', text: 'Tắt assert trong mọi test để tránh phát hiện lỗi.' },
            { key: 'c', text: 'Dùng assert để xác nhận kết quả và theo quy ước PEP 8.' },
            { key: 'd', text: 'Bắt mọi exception rồi báo test thành công.' }
          ],
          answer: 'c',
          explanation: 'Assert phù hợp kiểm tra điều kiện trong test; PEP 8 khuyến nghị quy ước giúp mã nhất quán và dễ đọc.'
        }
      ],
      hints: [
        'Xem xét mutability, vòng đời tài nguyên và trường hợp dữ liệu thiếu.',
        'Trong câu hỏi OOP hoặc test, nêu vai trò của từng cơ chế thay vì chỉ kể tên.'
      ],
      solution: '{"career-14-q1":"b","career-14-q2":"d","career-14-q3":"a","career-14-q4":"c","career-14-q5":"b","career-14-q6":"c","career-14-q7":"b","career-14-q8":"a","career-14-q9":"c","career-14-q10":"c"}',
      glossaryTerms: [
        { term: 'mutable', vi: 'Có thể thay đổi', desc: 'Đối tượng có thể được cập nhật sau khi khởi tạo.' },
        { term: 'context manager', vi: 'Bộ quản lý ngữ cảnh', desc: 'Quản lý tài nguyên qua khối with và dọn dẹp đúng lúc.' },
        { term: 'method resolution order', vi: 'Thứ tự phân giải phương thức', desc: 'Thứ tự Python tìm phương thức trong hệ thống kế thừa.' },
        { term: 'assertion', vi: 'Khẳng định kiểm thử', desc: 'Điều kiện mong đợi được xác nhận trong kiểm thử.' }
      ],
      englishReading: [
        { phrase: 'trade-off', explanation: 'Sự đánh đổi giữa các tiêu chí khi chọn giải pháp.' },
        { phrase: 'edge case', explanation: 'Trường hợp biên ít gặp nhưng cần được xử lý.' },
        { phrase: 'maintainable code', explanation: 'Mã dễ hiểu, sửa đổi và mở rộng trong tương lai.' },
        { phrase: 'reproduce a bug', explanation: 'Tái hiện lỗi bằng các bước hoặc dữ liệu cụ thể.' },
        { phrase: 'test coverage', explanation: 'Mức độ các phần của chương trình được kiểm thử.' }
      ]
    }
  ];
  window.MamCode.registerLessons('career', lessons);
})();
