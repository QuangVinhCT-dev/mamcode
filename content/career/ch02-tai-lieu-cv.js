/* Bài học Công cụ nghề nghiệp — Chương 2: Tài liệu, portfolio và CV */
(function () {
  var lessons = [
    {
      id: 'career-07',
      chapterId: 'career-ch02',
      chapterTitle: 'Chương 2: Tài liệu, portfolio và CV',
      title: 'Đọc tài liệu kỹ thuật và tra cứu lỗi',
      type: 'quiz',
      difficulty: 'co-ban',
      estimatedMinutes: 10,
      isChapterSummary: false,
      theory: '<p>Ưu tiên tài liệu chính thức như MDN cho web và Python Docs cho Python. Khi gặp lỗi, đọc loại lỗi, thông điệp và dòng gây lỗi; tìm cụm thông báo chính xác cùng phiên bản, rồi thử một cách sửa có thể kiểm chứng. Không chép giải pháp khi chưa hiểu nguyên nhân.</p>',
      examples: [
        { label: 'Tình huống tra cứu', code: 'ModuleNotFoundError: đọc tên module, môi trường Python và cách cài/nhập trước khi sửa.' }
      ],
      requirements: ['Chọn nguồn tài liệu đáng tin cậy.', 'Đọc kỹ thông báo lỗi và xác minh cách khắc phục.'],
      starterCode: '',
      questions: [
        {
          id: 'career-07-q1',
          prompt: 'Bạn cần kiểm tra cách dùng Array.map() trong JavaScript. Nguồn nào nên mở trước?',
          options: [
            { key: 'a', text: 'Một bài đăng mạng xã hội không ghi phiên bản.' },
            { key: 'b', text: 'Tài liệu chính thức MDN về Array.map().' },
            { key: 'c', text: 'Một đoạn code ngẫu nhiên không có giải thích.' }
          ],
          answer: 'b',
          explanation: 'MDN là tài liệu kỹ thuật có ví dụ, mô tả hành vi và thông tin tương thích trình duyệt.'
        },
        {
          id: 'career-07-q2',
          prompt: 'Python Docs có ví dụ nhưng phiên bản bạn dùng khác. Việc đầu tiên nên làm là gì?',
          options: [
            { key: 'a', text: 'Kiểm tra phiên bản tài liệu và môi trường Python của dự án.' },
            { key: 'b', text: 'Sao chép ví dụ và bỏ qua mọi cảnh báo.' },
            { key: 'c', text: 'Cài một thư viện khác để thay thế Python.' }
          ],
          answer: 'a',
          explanation: 'Đối chiếu phiên bản giúp biết cú pháp hoặc API có thay đổi giữa các bản hay không.'
        },
        {
          id: 'career-07-q3',
          prompt: 'Bạn gặp thông báo “KeyError: email” khi đọc dữ liệu người dùng. Cách tra cứu nào hữu ích nhất?',
          options: [
            { key: 'a', text: 'Tìm đúng cụm lỗi, xem dòng truy cập khóa và kiểm tra dữ liệu đầu vào.' },
            { key: 'b', text: 'Xóa toàn bộ đoạn xử lý dữ liệu.' },
            { key: 'c', text: 'Đổi tên mọi biến trong chương trình.' }
          ],
          answer: 'a',
          explanation: 'KeyError thường chỉ ra khóa không có trong dict; cần kiểm tra dữ liệu và cách truy cập khóa.'
        },
        {
          id: 'career-07-q4',
          prompt: 'Bạn đọc một hướng dẫn sửa lỗi trên diễn đàn. Cách áp dụng an toàn là gì?',
          options: [
            { key: 'a', text: 'Chạy mọi lệnh ngay trên máy đang làm việc.' },
            { key: 'b', text: 'Hiểu từng lệnh, đối chiếu tài liệu và thử trên nhánh hoặc môi trường an toàn.' },
            { key: 'c', text: 'Tắt kiểm thử để lỗi không xuất hiện.' }
          ],
          answer: 'b',
          explanation: 'Hiểu tác động và thử trong môi trường an toàn giúp tránh làm mất dữ liệu hoặc tạo lỗi mới.'
        }
      ],
      hints: [
        'Bắt đầu từ tài liệu chính thức và kiểm tra phiên bản phù hợp.',
        'Thông báo lỗi thường cho biết loại lỗi, tên dữ liệu và vị trí cần xem.'
      ],
      solution: '{"career-07-q1":"b","career-07-q2":"a","career-07-q3":"a","career-07-q4":"b"}',
      glossaryTerms: [
        { term: 'official documentation', vi: 'Tài liệu chính thức', desc: 'Tài liệu do nhóm duy trì công nghệ công bố.' },
        { term: 'error message', vi: 'Thông báo lỗi', desc: 'Thông tin giúp xác định tình huống và vị trí phát sinh lỗi.' },
        { term: 'version', vi: 'Phiên bản', desc: 'Bản phát hành cụ thể của ngôn ngữ, thư viện hoặc công cụ.' }
      ]
    },
    {
      id: 'career-08',
      chapterId: 'career-ch02',
      chapterTitle: 'Chương 2: Tài liệu, portfolio và CV',
      title: 'Hỏi đáp kỹ thuật và cộng tác trên GitHub',
      type: 'quiz',
      difficulty: 'co-ban',
      estimatedMinutes: 10,
      isChapterSummary: false,
      theory: '<p>Một câu hỏi kỹ thuật tốt nêu mục tiêu, kết quả mong đợi, kết quả thực tế, thông báo lỗi và ví dụ tối thiểu có thể chạy. Xóa thông tin bí mật trước khi chia sẻ. Trên GitHub, dùng nhánh, pull request và review lịch sự để cùng kiểm tra thay đổi.</p>',
      examples: [
        { label: 'Mô tả lỗi rõ ràng', code: 'Mong đợi: tổng là 5. Thực tế: nhận 4. Bước tái hiện: ...' }
      ],
      requirements: ['Chọn cách đặt câu hỏi có đủ ngữ cảnh và ví dụ tái hiện.', 'Chọn quy trình GitHub an toàn, tôn trọng người cùng nhóm.'],
      starterCode: '',
      questions: [
        {
          id: 'career-08-q1',
          prompt: 'Trước khi hỏi Stack Overflow về lỗi, bạn nên làm gì?',
          options: [
            { key: 'a', text: 'Tìm thông báo lỗi, thử tái hiện nhỏ và đọc hướng dẫn liên quan.' },
            { key: 'b', text: 'Chỉ viết “code không chạy, giúp với”.' },
            { key: 'c', text: 'Đăng toàn bộ kho dự án kèm khóa truy cập.' }
          ],
          answer: 'a',
          explanation: 'Tự tìm kiếm và rút gọn ví dụ giúp người khác hiểu, tái hiện và trả lời chính xác hơn.'
        },
        {
          id: 'career-08-q2',
          prompt: 'Một câu hỏi cần chia sẻ đoạn cấu hình có API key. Bạn nên làm gì?',
          options: [
            { key: 'a', text: 'Đăng nguyên văn để người trả lời có đủ dữ liệu.' },
            { key: 'b', text: 'Xóa hoặc thay secret bằng giá trị giả trước khi đăng.' },
            { key: 'c', text: 'Gửi key công khai trong phần bình luận.' }
          ],
          answer: 'b',
          explanation: 'Không công khai secret; dùng dữ liệu giả nhưng vẫn giữ cấu trúc cần để tái hiện vấn đề.'
        },
        {
          id: 'career-08-q3',
          prompt: 'Bạn làm tính năng cùng nhóm. Quy trình nào giúp review thay đổi rõ ràng?',
          options: [
            { key: 'a', text: 'Commit trực tiếp mọi thay đổi vào nhánh chính.' },
            { key: 'b', text: 'Tạo nhánh riêng, mở pull request và mô tả thay đổi để nhóm review.' },
            { key: 'c', text: 'Gửi riêng tệp đã sửa mà không nêu lý do.' }
          ],
          answer: 'b',
          explanation: 'Nhánh và pull request tạo nơi kiểm tra diff, thảo luận và chạy kiểm thử trước khi hợp nhất.'
        },
        {
          id: 'career-08-q4',
          prompt: 'Bạn nhận review yêu cầu sửa một phần code. Phản hồi chuyên nghiệp nhất là gì?',
          options: [
            { key: 'a', text: 'Trao đổi lịch sự, hỏi rõ điểm chưa hiểu và cập nhật pull request.' },
            { key: 'b', text: 'Xóa review mà không trả lời.' },
            { key: 'c', text: 'Sửa nhánh của đồng đội mà không báo.' }
          ],
          answer: 'a',
          explanation: 'Trao đổi có ngữ cảnh và cập nhật trên cùng pull request giúp cả nhóm theo dõi quyết định.'
        }
      ],
      hints: [
        'Nêu các bước tái hiện, kết quả mong đợi và kết quả thực tế.',
        'Trước khi chia sẻ mã hoặc cấu hình, luôn tìm và loại bỏ secret.'
      ],
      solution: '{"career-08-q1":"a","career-08-q2":"b","career-08-q3":"b","career-08-q4":"a"}',
      glossaryTerms: [
        { term: 'minimal reproducible example', vi: 'Ví dụ tái hiện tối thiểu', desc: 'Đoạn mã nhỏ nhất vẫn thể hiện được vấn đề cần hỏi.' },
        { term: 'pull request', vi: 'Yêu cầu hợp nhất', desc: 'Đề xuất thay đổi để nhóm review trước khi nhập vào nhánh đích.' },
        { term: 'code review', vi: 'Rà soát mã', desc: 'Quá trình đọc và góp ý thay đổi của thành viên khác.' },
        { term: 'secret', vi: 'Thông tin bí mật', desc: 'Token, mật khẩu hoặc khóa truy cập cần giữ riêng.' }
      ]
    },
    {
      id: 'career-09',
      chapterId: 'career-ch02',
      chapterTitle: 'Chương 2: Tài liệu, portfolio và CV',
      title: 'Portfolio, README và CV ứng tuyển Junior',
      type: 'quiz',
      difficulty: 'co-ban',
      estimatedMinutes: 11,
      isChapterSummary: false,
      theory: '<p>Portfolio nên có một vài dự án hoàn chỉnh thể hiện kỹ năng phù hợp vị trí ứng tuyển. README giải thích mục tiêu, cách chạy, công nghệ và ảnh minh họa cần thiết. CV Junior ngắn gọn, trung thực, nêu dự án, đóng góp cụ thể và kỹ năng liên quan; không đưa thông tin cá nhân không cần thiết.</p>',
      examples: [
        { label: 'README dự án', code: 'Mục tiêu • Công nghệ • Cài đặt và chạy • Tính năng • Ảnh minh họa' }
      ],
      requirements: ['Chọn nội dung portfolio và README giúp người khác đánh giá, chạy thử dự án.', 'Chọn cách trình bày CV Junior trung thực, liên quan đến vị trí.'],
      starterCode: '',
      questions: [
        {
          id: 'career-09-q1',
          prompt: 'Bạn có nhiều bài tập nhỏ nhưng chưa hoàn thiện dự án nào. Bước portfolio tốt hơn là gì?',
          options: [
            { key: 'a', text: 'Chọn một vài dự án, hoàn thiện cách chạy và giải thích phần mình làm.' },
            { key: 'b', text: 'Đưa mọi thư mục nháp lên mà không có mô tả.' },
            { key: 'c', text: 'Ghi rằng mình đã làm dự án của người khác.' }
          ],
          answer: 'a',
          explanation: 'Một số dự án hoàn chỉnh, có thể chạy và mô tả rõ đóng góp có giá trị hơn nhiều bản nháp.'
        },
        {
          id: 'career-09-q2',
          prompt: 'README của dự án demo nên giúp người xem làm được việc gì?',
          options: [
            { key: 'a', text: 'Hiểu mục tiêu, công nghệ và các bước cài đặt/chạy dự án.' },
            { key: 'b', text: 'Tìm mật khẩu và token của ứng dụng.' },
            { key: 'c', text: 'Đọc toàn bộ mã nguồn được dán lặp lại.' }
          ],
          answer: 'a',
          explanation: 'README tốt giúp người xem hiểu dự án và tự chạy thử mà không cần đoán các bước.'
        },
        {
          id: 'career-09-q3',
          prompt: 'CV Junior nên mô tả đóng góp trong dự án như thế nào?',
          options: [
            { key: 'a', text: 'Nêu phần việc thật, công nghệ đã dùng và kết quả có thể kiểm chứng.' },
            { key: 'b', text: 'Tự nhận biết mọi công nghệ dù chưa từng dùng.' },
            { key: 'c', text: 'Chỉ liệt kê tính từ như chăm chỉ, xuất sắc.' }
          ],
          answer: 'a',
          explanation: 'Chi tiết trung thực và cụ thể giúp nhà tuyển dụng đánh giá kỹ năng và trao đổi sâu hơn.'
        },
        {
          id: 'career-09-q4',
          prompt: 'Bạn chuẩn bị gửi portfolio công khai. Việc kiểm tra nào quan trọng?',
          options: [
            { key: 'a', text: 'Đảm bảo hướng dẫn chạy đúng và không có secret trong lịch sử/tệp.' },
            { key: 'b', text: 'Để nguyên file .env chứa khóa dịch vụ.' },
            { key: 'c', text: 'Xóa README để người xem tự tìm hiểu.' }
          ],
          answer: 'a',
          explanation: 'README chạy được và không lộ thông tin bí mật giúp portfolio chuyên nghiệp, an toàn hơn.'
        }
      ],
      hints: [
        'Ưu tiên dự án hoàn thiện, có hướng dẫn chạy và cho thấy phần đóng góp của bạn.',
        'CV nên đúng sự thật, dễ quét nhanh và tập trung vào yêu cầu vị trí Junior.'
      ],
      solution: '{"career-09-q1":"a","career-09-q2":"a","career-09-q3":"a","career-09-q4":"a"}',
      glossaryTerms: [
        { term: 'portfolio', vi: 'Hồ sơ dự án', desc: 'Tập hợp sản phẩm giúp thể hiện kỹ năng và kinh nghiệm thực hành.' },
        { term: 'README', vi: 'Tệp hướng dẫn dự án', desc: 'Tài liệu giới thiệu, cài đặt và sử dụng một kho mã nguồn.' },
        { term: 'junior developer', vi: 'Lập trình viên cấp Junior', desc: 'Vị trí đầu nghề thường cần nền tảng tốt và khả năng học hỏi.' },
        { term: 'CV', vi: 'Sơ yếu nghề nghiệp', desc: 'Tài liệu tóm tắt học vấn, kỹ năng và kinh nghiệm liên quan.' }
      ]
    },
    {
      id: 'career-10',
      chapterId: 'career-ch02',
      chapterTitle: 'Chương 2: Tài liệu, portfolio và CV',
      title: 'Tổng kết Chương 2 — Checklist sẵn sàng đi làm',
      type: 'quiz',
      difficulty: 'trung-binh',
      estimatedMinutes: 12,
      isChapterSummary: true,
      theory: '<p>Chuẩn bị đi làm là kết hợp nền tảng kỹ thuật, thói quen cộng tác và khả năng trình bày. Hãy duy trì dự án có thể chạy, README rõ ràng, CV trung thực và cách hỏi/nhận góp ý chuyên nghiệp. Khi chưa biết câu trả lời, nêu điều đã thử và kế hoạch kiểm chứng là một phản hồi tốt.</p>',
      examples: [
        { label: 'Checklist trước buổi phỏng vấn', code: 'Kiểm tra dự án • Đọc lại CV • Chuẩn bị câu hỏi • Thử trình bày ngắn gọn' }
      ],
      requirements: ['Chọn hành động thể hiện sự sẵn sàng học hỏi và giao tiếp chuyên nghiệp.', 'Hoàn thành checklist kỹ thuật và hồ sơ ứng tuyển.'],
      starterCode: '',
      questions: [
        {
          id: 'career-10-q1',
          prompt: 'Trong phỏng vấn, bạn chưa biết câu trả lời cho một câu hỏi kỹ thuật. Nên làm gì?',
          options: [
            { key: 'a', text: 'Thành thật nói phần chưa rõ, nêu suy luận và cách bạn sẽ kiểm chứng.' },
            { key: 'b', text: 'Bịa một câu trả lời chắc chắn.' },
            { key: 'c', text: 'Đổ lỗi cho công cụ và dừng trao đổi.' }
          ],
          answer: 'a',
          explanation: 'Trung thực, trình bày suy luận và đề xuất cách kiểm chứng cho thấy tư duy và khả năng học hỏi.'
        },
        {
          id: 'career-10-q2',
          prompt: 'Trước buổi trao đổi, việc nào giúp bạn trình bày portfolio tốt hơn?',
          options: [
            { key: 'a', text: 'Thử chạy dự án, xem lại README và luyện mô tả phần mình đóng góp.' },
            { key: 'b', text: 'Chỉ học thuộc tên công nghệ.' },
            { key: 'c', text: 'Xóa lịch sử commit để che mọi thay đổi.' }
          ],
          answer: 'a',
          explanation: 'Tự chạy thử và hiểu phần đóng góp giúp bạn trả lời câu hỏi cụ thể, nhất quán với sản phẩm.'
        },
        {
          id: 'career-10-q3',
          prompt: 'Bạn nhận góp ý khác với ý kiến của mình trong nhóm. Cách xử lý phù hợp là gì?',
          options: [
            { key: 'a', text: 'Trao đổi dựa trên yêu cầu, ví dụ và kiểm thử; thống nhất cách làm với nhóm.' },
            { key: 'b', text: 'Bỏ qua mọi góp ý.' },
            { key: 'c', text: 'Sửa code của người khác mà không thông báo.' }
          ],
          answer: 'a',
          explanation: 'Trao đổi dựa trên bằng chứng và mục tiêu chung giúp nhóm chọn giải pháp thay vì tranh luận cá nhân.'
        },
        {
          id: 'career-10-q4',
          prompt: 'Checklist hồ sơ công khai an toàn nên bao gồm điều nào?',
          options: [
            { key: 'a', text: 'README có hướng dẫn chạy và kiểm tra không lộ token/mật khẩu.' },
            { key: 'b', text: 'Đưa thông tin đăng nhập vào README để tiện chấm.' },
            { key: 'c', text: 'Để dự án không chạy được nhưng ghi là hoàn chỉnh.' }
          ],
          answer: 'a',
          explanation: 'Tài liệu chạy rõ ràng và không để lộ secret là nền tảng của hồ sơ dự án chuyên nghiệp.'
        }
      ],
      hints: [
        'Chuẩn bị cả cách trình bày sản phẩm, cách cộng tác và cách xử lý điều chưa biết.',
        'Rà README, hướng dẫn chạy, CV và secret trước khi chia sẻ hồ sơ công khai.'
      ],
      solution: '{"career-10-q1":"a","career-10-q2":"a","career-10-q3":"a","career-10-q4":"a"}',
      glossaryTerms: [
        { term: 'checklist', vi: 'Danh sách kiểm tra', desc: 'Danh sách việc cần rà soát trước một mốc hoặc hoạt động.' },
        { term: 'communication', vi: 'Giao tiếp', desc: 'Trao đổi thông tin và phối hợp với người khác trong công việc.' },
        { term: 'feedback', vi: 'Góp ý', desc: 'Nhận xét giúp cải thiện code, sản phẩm hoặc cách làm việc.' }
      ],
      englishReading: [
        { phrase: 'entry-level role', explanation: 'Vị trí dành cho người mới bắt đầu sự nghiệp.' },
        { phrase: 'technical interview', explanation: 'Buổi phỏng vấn đánh giá nền tảng và cách giải quyết vấn đề kỹ thuật.' }
      ]
    }
  ];
  window.MamCode.registerLessons('career', lessons);
})();
