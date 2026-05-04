🎮 MindMath - Thử Thách Toán Học Cho Bé
MindMath là một ứng dụng web giáo dục được thiết kế dành riêng cho học sinh tiểu học, giúp các em rèn luyện khả năng tính nhẩm thông qua các phép toán cộng, trừ trong phạm vi 20.

Dự án được thực hiện bởi sinh viên Công nghệ thông tin năm 2 với quy trình phát triển hiện đại (Vibe Coding).

✨ Tính năng nổi bật
Giao diện thân thiện: Sử dụng màu sắc tươi sáng và các biểu tượng (vương miện, đồng hồ, cúp) để thu hút trẻ em.

Logic toán học thông minh: Tự động tạo ngẫu nhiên các phép toán cộng/trừ trong phạm vi 1-20, đảm bảo không có kết quả âm.

Phản hồi tức thì: Hiển thị hiệu ứng khi bé chọn đáp án đúng hoặc sai để khích lệ tinh thần học tập.

Áp lực thời gian vừa phải: Bộ đếm ngược 60 giây giúp tăng tính hấp dẫn và rèn luyện phản xạ.

🛠 Công nghệ sử dụng
Frontend: HTML5, CSS3, JavaScript (ES6+).

AI Tooling: Phát triển dựa trên nền tảng Google Antigravity và Gemini 3.1 Pro.

Assets: Hình ảnh từ Flaticon.

📁 Cấu trúc thư mục
Plaintext
MindMath/
├── assets/images/    # Chứa icon: king.png, stopwatch.png, trophy.png...
├── css/
│   └── style.css     # Thiết kế giao diện (UI/UX)
├── js/
│   ├── logic.js      # Xử lý logic toán học và tạo câu hỏi
│   └── main.js       # Điều khiển luồng game và tương tác
├── index.html        # File chạy chính của ứng dụng
└── README.md         # Tài liệu dự án
🚀 Hướng dẫn cài đặt và khởi chạy
Clone dự án:

Bash
git clone https://github.com/ten-cua-ban/MindMath.git
Mở thư mục dự án:

Bash
cd MindMath
Khởi chạy Server:

Sử dụng Live Server trên VS Code hoặc gõ lệnh sau trong Terminal (nếu có sử dụng môi trường Node.js):

Bash
npm run dev
Truy cập: Mở trình duyệt và vào địa chỉ http://localhost:3000.

🧪 Kiểm thử (Test Cases)
Dự án đã vượt qua các kịch bản kiểm thử tự động (Agentic Testing) bao gồm:

[Passed] Kiểm tra logic tạo phép tính không trùng lặp.

[Passed] Kiểm tra phản hồi chính xác của bộ đếm giờ.

[Passed] Kiểm tra tính đúng đắn của điểm số khi người chơi trả lời.