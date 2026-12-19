# LinguaFlow — Nền tảng Học Tiếng Anh Chuẩn CEFR & Oxford 3000™

Đồ án môn **CSE122 — Phát triển Ứng dụng Web Cơ bản** (Nhóm **ROCKETBOY**).

## 1. Thành viên & Phân công
| Thành viên | Vai trò | Nhánh Git | Phạm vi phụ trách |
|---|---|---|---|
| **Đoàn Văn Tuấn Anh** (SV1) | Leader | `feature/sv1-guest-student` | Design System (`css/`), Apple Motion, Core JS (`js/`), Guest/Auth (`index.html`, `preview`, `login`, `register`), toàn bộ phân hệ **Sinh viên** (Dashboard 8 trạm, Flashcard Oxford 3000™, Game **Word Shooter**, Nghe + Transcript, AI Speaking Coach, Bản đồ Điểm mù, Chatbot Ẩn danh, Quiz Anti-Cheat, Bảng Xếp Hạng). |
| **Lê Đình Đức** (SV2) | Member | `feature/sv2-teacher` | Phân hệ **Giảng viên** (`teacher-dashboard.html` với Insight AI từ Chatbot ẩn danh + biểu đồ 6 tuần, `teacher-vocab.html`, `teacher-grading.html`) và dữ liệu chuẩn **`db.json`**. |
| **Lê Thiên Ân** (SV3) | Member | `feature/sv3-admin-shared` | Phân hệ **Quản trị** (`admin-dashboard.html`, `admin-users.html`) và các trang dùng chung (`profile.html`, `403.html`, `404.html`). |

## 2. Nguồn học liệu & Chuẩn giáo trình
- **Khung trình độ:** CEFR (`A1` → `C1`).
- **Nguồn từ vựng & hội thoại tham khảo:** **Oxford 3000™** và **Cambridge English**.

## 3. Hướng dẫn chạy thử
Mở trực tiếp `index.html` trên trình duyệt (hoặc chạy bằng VS Code **Live Server**).

### Tài khoản kiểm thử (`js/config.js` → `DEMO_MODE: true`)
- **Sinh viên:** `student@linguaflow.edu.vn` / mật khẩu `123`
- **Giảng viên:** `teacher@linguaflow.edu.vn` / mật khẩu `123`
- **Admin:** `admin@linguaflow.edu.vn` / mật khẩu `123`

> **Lưu ý bảo mật:** Trước khi mở cho nhiều người dùng thật, đổi `DEMO_MODE: false` trong `js/config.js` để ẩn khung tài khoản kiểm thử trên `pages/login.html`.
