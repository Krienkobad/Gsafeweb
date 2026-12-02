/* Menu bên trái các trang Hỗ trợ: [slug, nhãn, icon] */
module.exports = {
  support: {
    base: '/support',
    tabs: [
      ['faq', 'Câu hỏi thường gặp', 'qa'],
      ['registration_guide', 'Hướng dẫn đăng ký', 'book'],
      ['standard_management', 'Quản lý tiêu chuẩn, quy chuẩn', 'shield'],
    ],
  },
  technical: {
    base: '/support/technical',
    tabs: [
      ['installation_guide', 'Hướng dẫn cài đặt', 'tool'],
      ['user_guide', 'Hướng dẫn sử dụng', 'book'],
      ['troubleshooting', 'Xử lý sự cố', 'warn'],
    ],
  },
};
