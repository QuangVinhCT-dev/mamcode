/* Bài phỏng vấn nghề nghiệp — CSS Junior */
(function () {
  var lessons = [
    {
      id: 'career-12',
      chapterId: 'career-ch03',
      chapterTitle: 'Chương 3: Luyện phỏng vấn Junior',
      title: '10 câu phỏng vấn CSS Junior',
      type: 'quiz',
      difficulty: 'trung-binh',
      estimatedMinutes: 18,
      isChapterSummary: false,
      theory: '<p>Phỏng vấn CSS Junior thường hỏi cách quy tắc được áp dụng, mô hình hộp, bố cục và responsive. Khi trả lời, giải thích trục, vùng tham chiếu hoặc thứ tự ưu tiên đang dùng; sau đó nêu cách kiểm tra trên nhiều kích thước màn hình.</p>',
      examples: [
        { label: 'Mẹo trả lời phỏng vấn', code: 'Nêu quy tắc đang tác động, vùng tham chiếu và cách xác minh trong DevTools.' }
      ],
      requirements: [
        'Chọn quy tắc cascade, box model và bố cục phù hợp tình huống.',
        'Trả lời đủ 10 câu hỏi CSS Junior.'
      ],
      starterCode: '',
      questions: [
        {
          id: 'career-12-q1',
          prompt: 'Một nút nhận màu từ nhiều selector. Cách tìm quy tắc thắng cascade đáng tin cậy nhất là gì?',
          options: [
            { key: 'a', text: 'Kiểm tra origin, importance, layer, specificity và thứ tự khai báo.' },
            { key: 'b', text: 'Chọn selector có tên dài nhất mà không xem các thuộc tính khác.' },
            { key: 'c', text: 'Giả định quy tắc trong file cuối luôn thắng mọi quy tắc.' },
            { key: 'd', text: 'Thêm !important cho mọi màu để tránh điều tra.' }
          ],
          answer: 'a',
          explanation: 'Cascade xét nhiều yếu tố theo thứ tự; specificity và thứ tự nguồn chỉ được xét trong các điều kiện tương ứng.'
        },
        {
          id: 'career-12-q2',
          prompt: 'Một thẻ đặt width 200px và padding 20px nhưng tổng chiều rộng lớn hơn mong muốn. Cách chuẩn hóa phổ biến là gì?',
          options: [
            { key: 'a', text: 'Dùng margin âm trên phần tử để thu nhỏ hộp mà vẫn giữ mọi nội dung.' },
            { key: 'b', text: 'Đặt display:inline vì inline luôn tính padding vào chiều rộng khai báo.' },
            { key: 'c', text: 'Dùng box-sizing:border-box để width gồm padding và border.' },
            { key: 'd', text: 'Xóa padding khỏi mọi phần tử toàn cục thay vì chuẩn hóa mô hình hộp.' }
          ],
          answer: 'c',
          explanation: 'Border-box tính width/height gồm content, padding và border nên kích thước dễ dự đoán hơn.'
        },
        {
          id: 'career-12-q3',
          prompt: 'Hai margin dọc của các khối liền kề không cộng thành tổng như bạn dự tính. Điều gì có thể đang xảy ra?',
          options: [
            { key: 'a', text: 'Padding block liền kề luôn cộng thành tổng, còn margin thì bị trình duyệt bỏ qua.' },
            { key: 'b', text: 'Margin dọc có thể collapse; padding nằm trong hộp, không collapse như margin.' },
            { key: 'c', text: 'Border tự bị xóa khi margin trùng nhau; padding không ảnh hưởng kích thước hộp.' },
            { key: 'd', text: 'Inline element làm mọi khoảng cách dọc biến mất, kể cả với các khối block.' }
          ],
          answer: 'b',
          explanation: 'Một số margin block dọc có thể collapse; padding thuộc bên trong hộp và là cách khác để tạo khoảng cách.'
        },
        {
          id: 'career-12-q4',
          prompt: 'Bạn cần một liên kết nằm cùng dòng nhưng có thể đặt width và height. Display nào phù hợp?',
          options: [
            { key: 'a', text: 'Dùng block vì block luôn nằm cùng dòng.' },
            { key: 'b', text: 'Dùng inline vì inline luôn nhận width và height.' },
            { key: 'c', text: 'Dùng none rồi đặt kích thước bằng JavaScript.' },
            { key: 'd', text: 'Dùng inline-block để nằm cùng dòng và nhận kích thước.' }
          ],
          answer: 'd',
          explanation: 'Inline-block tham gia dòng văn bản nhưng vẫn cho đặt kích thước; block thường bắt đầu một dòng mới.'
        },
        {
          id: 'career-12-q5',
          prompt: 'Bạn chọn cách định vị tooltip và cần hiểu cả z-index. Mô tả nào đúng nhất về relative, absolute, fixed và sticky?',
          options: [
            { key: 'a', text: 'relative giữ chỗ; absolute rời luồng theo containing block; fixed bám viewport; sticky dính theo ngưỡng; z-index xét thứ tự xếp chồng.' },
            { key: 'b', text: 'relative rời luồng; absolute giữ chỗ; fixed theo cha; sticky luôn cố định; z-index vượt mọi stacking context.' },
            { key: 'c', text: 'relative đổi mốc viewport; absolute theo màn hình; fixed theo cha; sticky không cần ngưỡng; z-index chỉ áp dụng inline.' },
            { key: 'd', text: 'relative giữ chỗ; absolute luôn theo body; fixed theo cha định vị; sticky đứng yên; z-index quyết định kích thước.' }
          ],
          answer: 'a',
          explanation: 'Relative vẫn giữ chỗ; absolute rời luồng, fixed thường bám viewport, sticky chuyển trạng thái theo ngưỡng; z-index chịu ảnh hưởng stacking context.'
        },
        {
          id: 'career-12-q6',
          prompt: 'Trong Flexbox với flex-direction:row, bạn muốn dàn phần tử theo chiều ngang và căn giữa theo chiều dọc. Chọn gì?',
          options: [
            { key: 'a', text: 'Dùng align-items cho trục chính và justify-content cho trục phụ.' },
            { key: 'b', text: 'Dùng justify-content cho trục chính và align-items cho trục phụ.' },
            { key: 'c', text: 'Dùng z-index để phân bố phần tử theo hai trục.' },
            { key: 'd', text: 'Dùng margin-collapse để căn giữa theo chiều dọc.' }
          ],
          answer: 'b',
          explanation: 'Với row, trục chính nằm ngang: justify-content phân bố trên đó, còn align-items căn theo trục phụ.'
        },
        {
          id: 'career-12-q7',
          prompt: 'Một trang dashboard cần định nghĩa hàng và cột cùng lúc. Công cụ bố cục nào thường tự nhiên hơn?',
          options: [
            { key: 'a', text: 'Flexbox vì luôn là hệ thống hai chiều.' },
            { key: 'b', text: 'Inline vì tự tạo lưới hàng cột.' },
            { key: 'c', text: 'CSS Grid vì thiết kế bố cục hai chiều theo hàng và cột.' },
            { key: 'd', text: 'Float vì tự cân bằng mọi hàng và cột.' }
          ],
          answer: 'c',
          explanation: 'Grid phù hợp bố cục hai chiều; Flexbox thường thuận tiện hơn khi sắp xếp theo một trục.'
        },
        {
          id: 'career-12-q8',
          prompt: 'Bạn chọn đơn vị cho cỡ chữ, khoảng cách và bố cục responsive. Mô tả nào đúng nhất?',
          options: [
            { key: 'a', text: 'px theo root font; rem theo viewport; em theo chiều rộng; % luôn theo chiều cao màn hình.' },
            { key: 'b', text: 'px theo font cha; rem theo phần tử hiện tại; em theo viewport; vw theo root font.' },
            { key: 'c', text: '% luôn theo viewport; em luôn theo root font; vw theo cha; px tự co theo nội dung.' },
            { key: 'd', text: 'px là CSS pixel; rem theo root font; em theo ngữ cảnh font; % theo tham chiếu của thuộc tính; vw theo viewport.' }
          ],
          answer: 'd',
          explanation: 'Rem dựa trên cỡ chữ gốc; em theo ngữ cảnh font, phần trăm theo quy tắc của thuộc tính và vw theo chiều rộng viewport.'
        },
        {
          id: 'career-12-q9',
          prompt: 'Bạn viết layout ưu tiên điện thoại rồi bổ sung bố cục rộng hơn. Cách viết media query nào đúng với mobile-first?',
          options: [
            { key: 'a', text: 'Viết style cơ sở cho màn nhỏ rồi bổ sung @media (min-width: 48rem) khi màn rộng.' },
            { key: 'b', text: 'Chỉ viết @media (max-width: 48rem) cho màn desktop; để màn nhỏ trong query.' },
            { key: 'c', text: 'Ẩn giao diện điện thoại theo mặc định rồi chỉ tạo quy tắc cho màn lớn.' },
            { key: 'd', text: 'Dùng JavaScript lắng nghe từng pixel và thay thuộc tính khi kích thước đổi.' }
          ],
          answer: 'a',
          explanation: 'Mobile-first đặt kiểu cơ sở cho màn nhỏ, rồi dùng min-width để tăng cường layout khi có thêm không gian.'
        },
        {
          id: 'career-12-q10',
          prompt: 'Bạn muốn màu thương hiệu dùng lại được và tên class dễ hiểu theo BEM. Cách nào phù hợp?',
          options: [
            { key: 'a', text: 'Lặp mã màu trong selector và đặt tên class theo số để giữ stylesheet ngắn.' },
            { key: 'b', text: 'Khai báo --brand-color, dùng var() và đặt tên block__element--modifier.' },
            { key: 'c', text: 'Đặt custom property trong thuộc tính alt của hình để gom màu ở một chỗ.' },
            { key: 'd', text: 'Gắn một selector id dài lên mọi thành phần và dùng id thay cho class.' }
          ],
          answer: 'b',
          explanation: 'Custom property tập trung giá trị dùng chung; BEM biểu đạt block, element và trạng thái bằng quy ước tên rõ ràng.'
        }
      ],
      hints: [
        'Xác định trục chính/trục phụ và containing block trước khi chọn thuộc tính bố cục.',
        'Ưu tiên hệ thống kích thước, biến và quy ước tên nhất quán thay vì vá từng phần tử.'
      ],
      solution: '{"career-12-q1":"a","career-12-q2":"c","career-12-q3":"b","career-12-q4":"d","career-12-q5":"a","career-12-q6":"b","career-12-q7":"c","career-12-q8":"d","career-12-q9":"a","career-12-q10":"b"}',
      glossaryTerms: [
        { term: 'specificity', vi: 'Độ đặc hiệu', desc: 'Mức ưu tiên của selector khi cascade so sánh các quy tắc.' },
        { term: 'box-sizing', vi: 'Cách tính hộp', desc: 'Quy định kích thước hộp có bao gồm padding và border hay không.' },
        { term: 'Flexbox', vi: 'Bố cục một chiều', desc: 'Mô hình bố trí phần tử theo trục chính và trục phụ.' },
        { term: 'CSS Grid', vi: 'Lưới CSS', desc: 'Mô hình bố cục theo hàng và cột.' },
        { term: 'BEM', vi: 'Block Element Modifier', desc: 'Quy ước đặt tên CSS theo khối, phần tử và biến thể.' }
      ]
    }
  ];
  window.MamCode.registerLessons('career', lessons);
})();
