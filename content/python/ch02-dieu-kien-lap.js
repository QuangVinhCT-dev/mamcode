/* Bài học Python — Chương 2: Điều kiện và vòng lặp */
(function () {
  var lessons = [
    {
      id: 'py-06',
      chapterId: 'py-ch02',
      chapterTitle: 'Chương 2: Điều kiện và vòng lặp',
      title: 'Rẽ nhánh với if, elif và else',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 8,
      isChapterSummary: false,
      theory: '<p>Dùng <code>if</code> để chạy một nhánh khi điều kiện đúng. Thêm <code>elif</code> để xét trường hợp tiếp theo và <code>else</code> làm nhánh mặc định. Mỗi điều kiện kết thúc bằng dấu hai chấm; khối lệnh bên dưới phải thụt lề thống nhất. Python chỉ chạy nhánh đầu tiên có điều kiện đúng.</p>',
      examples: [
        { label: 'Ví dụ xếp loại điểm', code: 'diem = 8.2\nif diem >= 8:\n    xep_loai = "Giỏi"\nelse:\n    xep_loai = "Cần cố gắng"\nprint(xep_loai)' }
      ],
      requirements: [
        'Dựa trên biến diem = 8.2, dùng if / elif / else để gán đúng nhãn vào biến xep_loai.',
        'Dùng print() để hiển thị “Xếp loại: Giỏi”.'
      ],
      starterCode: 'diem = 8.2\n# Gán xep_loai bằng if / elif / else\n',
      tests: [
        {
          id: 'py-06-t1',
          label: 'Kiểm tra nhánh xếp loại',
          type: 'py-check',
          code: 'try:\n    return ns.get("xep_loai") == "Giỏi"\nexcept Exception:\n    return False',
          errorMessage: 'Với diem bằng 8.2, biến xep_loai phải nhận giá trị “Giỏi”.'
        },
        {
          id: 'py-06-t2',
          label: 'In kết quả xếp loại',
          type: 'py-stdout-includes',
          text: 'Xếp loại: Giỏi',
          errorMessage: 'Hãy in nhãn “Xếp loại:” cùng giá trị xep_loai.'
        }
      ],
      hints: [
        'Xét điểm cao nhất trước bằng if diem >= 8, rồi thêm elif cho các mức thấp hơn.',
        'Gán chuỗi vào xep_loai trong từng nhánh và in biến sau khối điều kiện.'
      ],
      solution: 'diem = 8.2\nif diem >= 8:\n    xep_loai = "Giỏi"\nelif diem >= 6.5:\n    xep_loai = "Khá"\nelif diem >= 5:\n    xep_loai = "Đạt"\nelse:\n    xep_loai = "Chưa đạt"\nprint(f"Xếp loại: {xep_loai}")',
      glossaryTerms: [
        { term: 'if', vi: 'Nếu', desc: 'Chạy một khối lệnh khi điều kiện đúng.' },
        { term: 'elif', vi: 'Nếu không thì nếu', desc: 'Kiểm tra điều kiện khác khi các nhánh trước sai.' },
        { term: 'else', vi: 'Ngược lại', desc: 'Nhánh mặc định khi các điều kiện trước đều sai.' }
      ]
    },
    {
      id: 'py-07',
      chapterId: 'py-ch02',
      chapterTitle: 'Chương 2: Điều kiện và vòng lặp',
      title: 'Toán tử so sánh và logic',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 9,
      isChapterSummary: false,
      theory: '<p>Toán tử so sánh như <code>==</code>, <code>&gt;=</code> tạo ra kết quả đúng hoặc sai. Toán tử <code>and</code> yêu cầu cả hai điều kiện đúng; <code>or</code> chỉ cần một điều kiện đúng; <code>not</code> đảo giá trị logic. Có thể kết hợp chúng để diễn tả quy tắc mua hàng.</p>',
      examples: [
        { label: 'Ví dụ ưu đãi quán trà sữa', code: 'du_tuoi = tuoi >= 18\nco_the_mua = du_tuoi and co_the_thanh_toan' }
      ],
      requirements: [
        'Với tuoi = 20, co_the_thanh_toan = True và la_khach_than_thiet = True, tính du_dieu_kien_mua bằng and.',
        'Tính duoc_tang_topping bằng or, chua_du_tuoi bằng not, rồi in “Mua được: True”.'
      ],
      starterCode: 'tuoi = 20\nco_the_thanh_toan = True\nla_khach_than_thiet = True\n# Tạo ba kết quả logic theo yêu cầu\n',
      tests: [
        {
          id: 'py-07-t1',
          label: 'Kiểm tra biểu thức logic',
          type: 'py-check',
          code: 'try:\n    return ns.get("du_dieu_kien_mua") is True and ns.get("duoc_tang_topping") is True and ns.get("chua_du_tuoi") is False\nexcept Exception:\n    return False',
          errorMessage: 'Kiểm tra kết quả của and, or và not với ba giá trị đầu vào đã cho.'
        },
        {
          id: 'py-07-t2',
          label: 'Dùng đủ and, or và not',
          type: 'py-code-includes',
          pattern: '\\band\\b[\\s\\S]*\\bor\\b[\\s\\S]*\\bnot\\b',
          errorMessage: 'Mã cần có đủ các toán tử and, or và not theo thứ tự bài yêu cầu.'
        },
        {
          id: 'py-07-t3',
          label: 'In quyết định mua hàng',
          type: 'py-stdout-includes',
          text: 'Mua được: True',
          errorMessage: 'Hãy in nhãn “Mua được:” cùng kết quả du_dieu_kien_mua.'
        }
      ],
      hints: [
        'Dùng tuoi >= 18 and co_the_thanh_toan cho điều kiện mua hàng.',
        'Khách thân thiết hoặc đủ 25 tuổi được tặng topping; not đảo điều kiện tuổi.'
      ],
      solution: 'tuoi = 20\nco_the_thanh_toan = True\nla_khach_than_thiet = True\ndu_dieu_kien_mua = tuoi >= 18 and co_the_thanh_toan\nduoc_tang_topping = la_khach_than_thiet or tuoi >= 25\nchua_du_tuoi = not (tuoi >= 18)\nprint(f"Mua được: {du_dieu_kien_mua}")\nprint(f"Tặng topping: {duoc_tang_topping}")\nprint(f"Chưa đủ tuổi: {chua_du_tuoi}")',
      glossaryTerms: [
        { term: 'comparison operator', vi: 'Toán tử so sánh', desc: 'So sánh hai giá trị và trả về True hoặc False.' },
        { term: 'and', vi: 'Và logic', desc: 'Đúng khi cả hai điều kiện đều đúng.' },
        { term: 'or', vi: 'Hoặc logic', desc: 'Đúng khi có ít nhất một điều kiện đúng.' },
        { term: 'not', vi: 'Phủ định', desc: 'Đảo True thành False hoặc ngược lại.' }
      ]
    },
    {
      id: 'py-08',
      chapterId: 'py-ch02',
      chapterTitle: 'Chương 2: Điều kiện và vòng lặp',
      title: 'Lặp với for và range()',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 8,
      isChapterSummary: false,
      theory: '<p>Vòng lặp <code>for</code> lần lượt xử lý các phần tử trong một dãy. Hàm <code>range()</code> tạo dãy số để lặp; điểm kết thúc không được tính vào dãy. Ví dụ <code>range(1, 6)</code> lần lượt tạo các số từ 1 đến 5. Vòng lặp giúp tránh viết lại cùng một lệnh.</p>',
      examples: [
        { label: 'Ví dụ đếm ly nước', code: 'for so_ly in range(1, 4):\n    print(f"Ly số {so_ly}")' }
      ],
      requirements: [
        'Dùng for và range(1, 6) tạo danh sách cac_so gồm các số từ 1 đến 5.',
        'Tính tong_so bằng tổng cac_so và in danh sách.'
      ],
      starterCode: '# Tạo cac_so bằng vòng lặp for và range()\ncac_so = []\n',
      tests: [
        {
          id: 'py-08-t1',
          label: 'Kiểm tra dãy số và tổng',
          type: 'py-check',
          code: 'try:\n    return ns.get("cac_so") == [1, 2, 3, 4, 5] and ns.get("tong_so") == sum(ns.get("cac_so"))\nexcept Exception:\n    return False',
          errorMessage: 'cac_so phải chứa các số 1 đến 5 và tong_so phải là tổng của danh sách.'
        },
        {
          id: 'py-08-t2',
          label: 'In danh sách số',
          type: 'py-stdout-includes',
          text: '[1, 2, 3, 4, 5]',
          errorMessage: 'Hãy dùng print() để hiển thị danh sách cac_so.'
        }
      ],
      hints: [
        'Tạo cac_so = [] rồi lặp biến so qua range(1, 6).',
        'Trong vòng lặp gọi cac_so.append(so); sau đó dùng sum(cac_so).'
      ],
      solution: 'cac_so = []\nfor so in range(1, 6):\n    cac_so.append(so)\ntong_so = sum(cac_so)\nprint(cac_so)\nprint(f"Tổng: {tong_so}")',
      glossaryTerms: [
        { term: 'for loop', vi: 'Vòng lặp for', desc: 'Lặp qua từng giá trị trong một dãy hoặc tập hợp.' },
        { term: 'range()', vi: 'Hàm tạo dãy số', desc: 'Tạo dãy số nguyên thường dùng trong vòng lặp.' },
        { term: 'append()', vi: 'Thêm phần tử', desc: 'Thêm một giá trị vào cuối danh sách.' }
      ]
    },
    {
      id: 'py-09',
      chapterId: 'py-ch02',
      chapterTitle: 'Chương 2: Điều kiện và vòng lặp',
      title: 'Vòng lặp while, break và continue',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 10,
      isChapterSummary: false,
      theory: '<p>Vòng lặp <code>while</code> tiếp tục khi điều kiện còn đúng, vì vậy cần cập nhật biến điều khiển để tránh lặp vô hạn. Lệnh <code>continue</code> bỏ qua phần còn lại của lượt hiện tại; <code>break</code> kết thúc vòng lặp ngay. Kết hợp điều kiện để xử lý các trường hợp đặc biệt.</p>',
      examples: [
        { label: 'Ví dụ bỏ qua món đã hết', code: 'while con_lai > 0:\n    con_lai -= 1\n    if con_lai == 2:\n        continue' }
      ],
      requirements: [
        'Dùng while với biến so bắt đầu từ 0; tăng so mỗi lượt, bỏ qua số 2 bằng continue và dừng tại 5 bằng break.',
        'Chỉ thêm các số đã xử lý vào cac_so rồi in danh sách.'
      ],
      starterCode: 'so = 0\ncac_so = []\n# Viết vòng lặp while có continue và break\n',
      tests: [
        {
          id: 'py-09-t1',
          label: 'Kiểm tra điều khiển vòng lặp',
          type: 'py-check',
          code: 'try:\n    return ns.get("so") == 5 and ns.get("cac_so") == [1, 3, 4]\nexcept Exception:\n    return False',
          errorMessage: 'Vòng lặp phải bỏ qua 2, lưu 1/3/4 và dừng khi so bằng 5.'
        },
        {
          id: 'py-09-t2',
          label: 'In các số đã xử lý',
          type: 'py-stdout-includes',
          text: '[1, 3, 4]',
          errorMessage: 'Hãy in danh sách cac_so sau khi vòng lặp kết thúc.'
        }
      ],
      hints: [
        'Tăng so lên 1 ở đầu mỗi lượt; nếu so == 2 thì continue.',
        'Nếu so == 5 thì break trước khi thêm số vào cac_so.'
      ],
      solution: 'so = 0\ncac_so = []\nwhile so < 8:\n    so += 1\n    if so == 2:\n        continue\n    if so == 5:\n        break\n    cac_so.append(so)\nprint(cac_so)',
      glossaryTerms: [
        { term: 'while loop', vi: 'Vòng lặp while', desc: 'Lặp lại khối lệnh khi điều kiện còn đúng.' },
        { term: 'break', vi: 'Thoát vòng lặp', desc: 'Kết thúc vòng lặp hiện tại ngay lập tức.' },
        { term: 'continue', vi: 'Bỏ qua lượt', desc: 'Chuyển thẳng sang lượt lặp tiếp theo.' }
      ]
    },
    {
      id: 'py-10',
      chapterId: 'py-ch02',
      chapterTitle: 'Chương 2: Điều kiện và vòng lặp',
      title: 'Tổng kết Chương 2 — Xếp loại và giảm giá hóa đơn',
      type: 'python',
      difficulty: 'co-ban',
      estimatedMinutes: 13,
      isChapterSummary: true,
      theory: '<p>Bài tổng kết dùng điều kiện để xếp loại điểm và tính ưu đãi cho hóa đơn. Các nhánh điểm cần xét từ cao xuống thấp. Tính số tiền được giảm từ phần trăm, rồi trừ khỏi hóa đơn ban đầu. Dùng các biến dữ liệu mẫu để chạy chương trình mà không cần nhập liệu tương tác.</p>',
      examples: [
        { label: 'Ví dụ giảm giá đơn hàng', code: 'tong_hoa_don = 250000\nphan_tram_giam = 10\ntien_giam = int(tong_hoa_don * phan_tram_giam / 100)\ntong_sau_giam = tong_hoa_don - tien_giam' }
      ],
      requirements: [
        'Dựa trên diem = 7.8, xếp mức vào xep_loai bằng if / elif / else.',
        'Tính tien_giam và tong_sau_giam từ tong_hoa_don = 250000 và phan_tram_giam = 10.',
        'In nhãn xếp loại và hóa đơn sau giảm giá.'
      ],
      starterCode: 'diem = 7.8\ntong_hoa_don = 250000\nphan_tram_giam = 10\n# Xếp loại điểm và tính số tiền sau giảm\n',
      tests: [
        {
          id: 'py-10-t1',
          label: 'Kiểm tra xếp loại và phép tính',
          type: 'py-check',
          code: 'try:\n    return ns.get("xep_loai") == "Khá" and ns.get("tien_giam") == ns.get("tong_hoa_don") * ns.get("phan_tram_giam") // 100 and ns.get("tong_sau_giam") == ns.get("tong_hoa_don") - ns.get("tien_giam")\nexcept Exception:\n    return False',
          errorMessage: 'Với dữ liệu mẫu, xep_loai phải là Khá và hóa đơn phải được tính đúng sau khi giảm.'
        },
        {
          id: 'py-10-t2',
          label: 'In xếp loại điểm',
          type: 'py-stdout-includes',
          text: 'Xếp loại: Khá',
          errorMessage: 'Hãy in nhãn “Xếp loại:” cùng giá trị xep_loai.'
        },
        {
          id: 'py-10-t3',
          label: 'In hóa đơn sau giảm',
          type: 'py-stdout-includes',
          text: '225000',
          errorMessage: 'Hãy in số tiền tong_sau_giam là 225000 đồng.'
        }
      ],
      hints: [
        'Với điểm 7.8, nhánh diem >= 6.5 được chọn sau khi nhánh diem >= 8 sai.',
        'Tính tiền giảm bằng tổng hóa đơn nhân phần trăm rồi chia 100.'
      ],
      solution: 'diem = 7.8\ntong_hoa_don = 250000\nphan_tram_giam = 10\nif diem >= 8:\n    xep_loai = "Giỏi"\nelif diem >= 6.5:\n    xep_loai = "Khá"\nelif diem >= 5:\n    xep_loai = "Đạt"\nelse:\n    xep_loai = "Chưa đạt"\ntien_giam = int(tong_hoa_don * phan_tram_giam / 100)\ntong_sau_giam = tong_hoa_don - tien_giam\nprint(f"Xếp loại: {xep_loai}")\nprint(f"Hóa đơn sau giảm: {tong_sau_giam} đồng")',
      glossaryTerms: [
        { term: 'conditional', vi: 'Điều kiện', desc: 'Biểu thức đúng/sai dùng để chọn nhánh xử lý.' },
        { term: 'discount', vi: 'Giảm giá', desc: 'Khoản tiền được trừ khỏi giá ban đầu.' },
        { term: 'percentage', vi: 'Phần trăm', desc: 'Tỷ lệ phần trăm dùng để tính tiền giảm.' }
      ],
      englishReading: [
        { phrase: 'grade average', explanation: 'Điểm trung bình dùng để xếp loại kết quả học tập.' },
        { phrase: 'discounted total', explanation: 'Tổng tiền còn lại sau khi áp dụng giảm giá.' }
      ]
    }
  ];
  window.MamCode.registerLessons('python', lessons);
})();
