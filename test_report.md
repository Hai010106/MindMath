# MindMath Test Report
**Ngày kiểm thử:** 2026-05-04
**Người kiểm thử:** Antigravity (AI Agent)
**Trạng thái tổng quát:** ⚠️ CẦN CHỈNH SỬA (Logic toán học chưa đạt yêu cầu)

---

## 1. Kết quả chi tiết các nhóm kiểm thử

### 1.1. Kiểm thử Logic toán học (Edge Cases)
| ID | Test Case | Kết quả | Ghi chú |
|---|---|---|---|
| TC-L01 | Phạm vi số hạng | ✅ ĐẠT | Tất cả số hạng (a, b) đều nằm trong [1, 20]. |
| TC-L02 | Phạm vi kết quả | ❌ THẤT BẠI | Phát hiện kết quả > 20 (vd: 21, 24) và kết quả < 1 (vd: 0). |
| TC-L03 | Sự hiện diện đáp án đúng | ✅ ĐẠT | Đáp án đúng luôn có trong 4 lựa chọn. |
| TC-L04 | Tính duy nhất của đáp án | ✅ ĐẠT | Không có sự trùng lặp giữa 4 lựa chọn. |

### 1.2. Trạng thái Giao diện (UI/UX)
| ID | Test Case | Kết quả | Ghi chú |
|---|---|---|---|
| TC-U01 | Chặn quay lại Start | ✅ ĐẠT | Không có nút Quay lại khi đang chơi, ngăn chặn reset điểm. |
| TC-U02 | Tính đáp ứng (Responsive) | ✅ ĐẠT | Layout hiển thị tốt trên Mobile (375px). |
| TC-U03 | Thời gian hiển thị Feedback | ✅ ĐẠT | Overlay ẩn sau ~0.5s, không che khuất câu hỏi mới. |

### 1.3. Hiệu năng & Luồng dữ liệu (Data Flow)
| ID | Test Case | Kết quả | Ghi chú |
|---|---|---|---|
| TC-D01 | Cộng dồn điểm số | ✅ ĐẠT | Trả lời đúng 10 câu liên tiếp được cộng đúng 100 điểm. |
| TC-D02 | Dừng Timer tại 0 | ✅ ĐẠT | Timer dừng chính xác, hiện màn hình kết thúc và khóa tương tác. |

### 1.4. Sự cố người dùng (Error Handling)
| ID | Test Case | Kết quả | Ghi chú |
|---|---|---|---|
| TC-E01 | Spam click đáp án | ✅ ĐẠT | Click nhiều lần vào 1 đáp án chỉ tính điểm 1 lần duy nhất. |

---

## 2. Các lỗi phát hiện & Kiến nghị sửa đổi

### Lỗi Logic (Nghiêm trọng):
- **Vấn đề:** Hàm `generateQuestion()` trong `logic.js` đang sinh số hạng ngẫu nhiên từ 1-20 nhưng chưa kiểm soát kết quả cuối cùng của phép cộng (có thể lên tới 40) và phép trừ (có thể về 0).
- **Hành vi mong đợi:** Kết quả phải nằm trong khoảng [1, 20].
- **Đề xuất sửa lỗi:**
    - Đối với phép cộng: Đảm bảo `a + b <= 20`.
    - Đối với phép trừ: Đảm bảo `a - b >= 1`.

---

## 3. Video ghi lại quá trình kiểm thử
*(Xem file recording đi kèm trong hệ thống)*
- `mindmath_comprehensive_test_v2.webp`
