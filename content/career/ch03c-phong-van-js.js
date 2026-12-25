/* Bài phỏng vấn nghề nghiệp — JavaScript Junior */
(function () {
  var lessons = [
    {
      id: 'career-13',
      chapterId: 'career-ch03',
      chapterTitle: 'Chương 3: Luyện phỏng vấn Junior',
      title: '10 câu phỏng vấn JavaScript Junior',
      type: 'quiz',
      difficulty: 'trung-binh',
      estimatedMinutes: 18,
      isChapterSummary: false,
      theory: '<p>Câu hỏi JavaScript Junior thường xoay quanh scope, kiểu dữ liệu, xử lý mảng, DOM và bất đồng bộ. Hãy giải thích kết quả bằng ví dụ nhỏ, phân biệt bản sao nông với dữ liệu lồng nhau và luôn nêu cách xử lý lỗi hoặc kiểm tra hành vi.</p>',
      examples: [
        { label: 'Mẹo trả lời phỏng vấn', code: 'Nêu giá trị đầu vào, từng bước xử lý và kết quả; chỉ ra trường hợp biên nếu có.' }
      ],
      requirements: [
        'Phân biệt các khái niệm JavaScript và chọn cách xử lý an toàn.',
        'Trả lời đủ 10 tình huống phỏng vấn Junior.'
      ],
      starterCode: '',
      questions: [
        {
          id: 'career-13-q1',
          prompt: 'Một biến cần gán lại trong vòng lặp và chỉ dùng bên trong khối. Khai báo nào phù hợp nhất?',
          options: [
            { key: 'a', text: 'Dùng var vì var luôn giới hạn trong block.' },
            { key: 'b', text: 'Dùng const rồi gán lại mỗi vòng.' },
            { key: 'c', text: 'Dùng let vì có block scope và cho phép gán lại.' },
            { key: 'd', text: 'Không khai báo để biến tự có scope an toàn.' }
          ],
          answer: 'c',
          explanation: 'Let có block scope và có thể gán lại; var có function scope còn const không cho gán lại binding.'
        },
        {
          id: 'career-13-q2',
          prompt: 'Dữ liệu từ API có thể là số 0 hoặc chuỗi "0". Bạn muốn so sánh cả giá trị lẫn kiểu. Dùng gì?',
          options: [
            { key: 'a', text: 'Dùng == vì luôn so sánh nghiêm ngặt hơn ===.' },
            { key: 'b', text: 'Dùng === để không ép kiểu ngầm khi so sánh.' },
            { key: 'c', text: 'Dùng = để kiểm tra và gán cùng lúc.' },
            { key: 'd', text: 'Dùng != vì nó tự chuyển mọi giá trị thành boolean.' }
          ],
          answer: 'b',
          explanation: '=== so sánh kiểu và giá trị mà không ép kiểu ngầm; == có thể chuyển kiểu trước khi so sánh.'
        },
        {
          id: 'career-13-q3',
          prompt: 'Hàm tạo bộ đếm trả về một hàm khác; hàm bên trong vẫn đọc biến đếm sau khi hàm ngoài kết thúc. Vì sao?',
          options: [
            { key: 'a', text: 'Closure giữ tham chiếu tới môi trường lexical của hàm ngoài.' },
            { key: 'b', text: 'Mọi biến cục bộ tự chuyển thành biến global.' },
            { key: 'c', text: 'JavaScript lưu mọi biến trong localStorage.' },
            { key: 'd', text: 'Hàm trả về làm biến bị sao chép thành HTML.' }
          ],
          answer: 'a',
          explanation: 'Closure giữ quyền truy cập tới lexical environment cần thiết dù lời gọi hàm ngoài đã hoàn tất.'
        },
        {
          id: 'career-13-q4',
          prompt: 'Bạn biến đổi từng giá trị, lọc các giá trị đạt điều kiện và cộng dồn một tổng. Cách phân vai nào đúng?',
          options: [
            { key: 'a', text: 'reduce biến đổi từng phần tử; map lọc; filter cộng dồn tổng.' },
            { key: 'b', text: 'filter biến đổi; reduce chỉ giữ phần tử đạt điều kiện; map cộng dồn.' },
            { key: 'c', text: 'forEach tạo mảng mới; map dừng sớm; reduce chỉ sắp xếp.' },
            { key: 'd', text: 'map biến đổi; filter giữ phần tử đạt điều kiện; reduce tích lũy thành một giá trị.' }
          ],
          answer: 'd',
          explanation: 'Map biến đổi phần tử, filter chọn phần tử thỏa điều kiện, còn reduce gộp dữ liệu thành một giá trị tích lũy.'
        },
        {
          id: 'career-13-q5',
          prompt: 'Bạn dùng {...user} để sao chép object có thuộc tính settings lồng nhau rồi sửa settings.theme. Điều gì cần lưu ý?',
          options: [
            { key: 'a', text: 'Spread tự sao chép sâu mọi object lồng nhau.' },
            { key: 'b', text: 'Spread chỉ sao chép nông; settings có thể vẫn được chia sẻ.' },
            { key: 'c', text: 'Spread xóa các thuộc tính object lồng nhau.' },
            { key: 'd', text: 'Spread chỉ hoạt động với mảng số nguyên.' }
          ],
          answer: 'b',
          explanation: 'Object spread tạo bản sao nông; các object lồng nhau vẫn giữ cùng tham chiếu nếu không sao chép riêng.'
        },
        {
          id: 'career-13-q6',
          prompt: 'Một form không được tải lại trang khi gửi. Đồng thời click ở nút nằm trong form có thể nổi lên phần tử cha. Khẳng định nào đúng?',
          options: [
            { key: 'a', text: 'preventDefault ngăn bubbling và stopPropagation ngăn submit mặc định.' },
            { key: 'b', text: 'Cả hai phương thức đều xóa toàn bộ listener của form.' },
            { key: 'c', text: 'preventDefault hủy hành vi mặc định; bubbling là sự kiện đi lên ancestor.' },
            { key: 'd', text: 'Bubbling chỉ xảy ra khi form không có CSS.' }
          ],
          answer: 'c',
          explanation: 'PreventDefault hủy hành vi mặc định như gửi form; bubbling là cơ chế lan truyền riêng và có thể dừng bằng API khác.'
        },
        {
          id: 'career-13-q7',
          prompt: 'Bạn lưu một object cài đặt vào localStorage. Cách chuyển đổi nào phù hợp?',
          options: [
            { key: 'a', text: 'Gọi localStorage.setItem với object trực tiếp để tự giữ kiểu.' },
            { key: 'b', text: 'Dùng JSON.parse trước khi lưu và JSON.stringify sau khi đọc.' },
            { key: 'c', text: 'Dùng JSON.stringify khi lưu và JSON.parse khi đọc lại.' },
            { key: 'd', text: 'Dùng localStorage chỉ nhận được giá trị số.' }
          ],
          answer: 'c',
          explanation: 'LocalStorage lưu chuỗi; stringify mã hóa object thành chuỗi JSON và parse khôi phục dữ liệu.'
        },
        {
          id: 'career-13-q8',
          prompt: 'Một hàm cần đợi Promise trả dữ liệu trước khi tính tiếp. Cách viết nào đúng?',
          options: [
            { key: 'a', text: 'Đánh dấu hàm async và dùng await trong thân hàm đó.' },
            { key: 'b', text: 'Dùng await ở mọi nơi, kể cả trong function thường.' },
            { key: 'c', text: 'Dùng setTimeout để biến Promise thành giá trị tức thời.' },
            { key: 'd', text: 'Dùng return Promise nhưng đọc kết quả ngay lập tức.' }
          ],
          answer: 'a',
          explanation: 'Async cho phép dùng await trong hàm và luôn trả về Promise; await chờ Promise settle trước bước tiếp theo.'
        },
        {
          id: 'career-13-q9',
          prompt: 'Một thao tác đồng bộ có thể ném lỗi khi đọc dữ liệu không hợp lệ. Nên xử lý thế nào?',
          options: [
            { key: 'a', text: 'Bỏ qua lỗi vì JavaScript tự sửa dữ liệu đầu vào.' },
            { key: 'b', text: 'Đặt thao tác trong try và xử lý trường hợp phù hợp ở catch.' },
            { key: 'c', text: 'Đặt return trong finally để che mọi lỗi.' },
            { key: 'd', text: 'Dùng console.log thay cho nhánh xử lý lỗi.' }
          ],
          answer: 'b',
          explanation: 'Try/catch giúp xử lý ngoại lệ dự kiến; không nên nuốt lỗi hoặc dùng finally để che kết quả lỗi.'
        },
        {
          id: 'career-13-q10',
          prompt: 'Một object có thể thiếu profile; bạn muốn đọc profile.name mà không lỗi khi profile là null hoặc undefined. Cách nào hợp lý?',
          options: [
            { key: 'a', text: 'Dùng profile.name vì truy cập thuộc tính luôn an toàn.' },
            { key: 'b', text: 'Dùng phép cộng profile + name để lấy thuộc tính.' },
            { key: 'c', text: 'Dùng profile!.name để thay thế kiểm tra lúc chạy.' },
            { key: 'd', text: 'Dùng profile?.name và vẫn xử lý trường hợp dữ liệu thiếu.' }
          ],
          answer: 'd',
          explanation: 'Optional chaining dừng khi giá trị bên trái nullish; kết quả có thể undefined nên ứng dụng vẫn cần xử lý thiếu dữ liệu.'
        }
      ],
      hints: [
        'Phân biệt scope và phép so sánh bằng một ví dụ có giá trị, kiểu dữ liệu cụ thể.',
        'Với bất đồng bộ, object lồng nhau và DOM, hãy nói rõ thời điểm hoặc tham chiếu nào được dùng.'
      ],
      solution: '{"career-13-q1":"c","career-13-q2":"b","career-13-q3":"a","career-13-q4":"d","career-13-q5":"b","career-13-q6":"c","career-13-q7":"c","career-13-q8":"a","career-13-q9":"b","career-13-q10":"d"}',
      glossaryTerms: [
        { term: 'scope', vi: 'Phạm vi biến', desc: 'Vùng mã nơi có thể truy cập một binding.' },
        { term: 'closure', vi: 'Closure', desc: 'Hàm giữ truy cập tới các binding trong môi trường lexical của nó.' },
        { term: 'shallow copy', vi: 'Bản sao nông', desc: 'Bản sao cấp ngoài nhưng có thể dùng chung tham chiếu lồng nhau.' },
        { term: 'Promise', vi: 'Đối tượng Promise', desc: 'Đại diện cho kết quả có thể có trong tương lai của thao tác bất đồng bộ.' },
        { term: 'optional chaining', vi: 'Truy cập chuỗi tùy chọn', desc: 'Dừng truy cập thuộc tính khi giá trị bên trái null hoặc undefined.' }
      ]
    }
  ];
  window.MamCode.registerLessons('career', lessons);
})();
