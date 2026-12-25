/* Giữ nguyên lỗi gốc tiếng Anh của trình duyệt/Python và bổ sung dòng giải thích tiếng Việt */
(function () {
  const MC = window.MamCode;

  const RULES = [
    { re: /ReferenceError:\s*([^\s]+) is not defined/i, vi: 'Biến hoặc hàm "$1" chưa được khai báo trước khi sử dụng.' },
    { re: /SyntaxError:\s*Unexpected token/i, vi: 'Lỗi cú pháp: có ký tự hoặc dấu ngoặc bị thừa/thiếu ở vị trí này.' },
    { re: /SyntaxError:\s*Unexpected end of input/i, vi: 'Lỗi cú pháp: code kết thúc sớm, có thể bạn chưa đóng dấu ngoặc } hoặc ).' },
    { re: /TypeError:\s*Cannot read propert(y|ies) of (null|undefined)/i, vi: 'Đang truy cập thuộc tính của một giá trị rỗng (null/undefined). Hãy kiểm tra lại selector hoặc biến.' },
    { re: /TypeError:\s*(.+) is not a function/i, vi: '"$1" không phải là một hàm (function) nên không thể gọi bằng dấu ().' },
    { re: /NameError:\s*name '([^']+)' is not defined/i, vi: 'Tên biến hoặc hàm "$1" chưa được định nghĩa trong Python.' },
    { re: /IndentationError/i, vi: 'Lỗi thụt lề trong Python: các dòng cùng khối lệnh phải thẳng hàng (khuyên dùng 4 dấu cách).' },
    { re: /ZeroDivisionError/i, vi: 'Không thể chia một số cho 0.' },
    { re: /KeyError:\s*(.+)/i, vi: 'Không tìm thấy khóa (key) $1 trong dictionary.' },
    { re: /IndexError/i, vi: 'Chỉ số (index) vượt quá độ dài của danh sách.' }
  ];

  MC.errorTranslator = {
    explain: function (rawMessage) {
      const text = String(rawMessage || '');
      for (let i = 0; i < RULES.length; i += 1) {
        const match = text.match(RULES[i].re);
        if (match) {
          return RULES[i].vi
            .replace('$1', match[1] || '')
            .replace('$2', match[2] || '');
        }
      }
      return '';
    }
  };
})();
