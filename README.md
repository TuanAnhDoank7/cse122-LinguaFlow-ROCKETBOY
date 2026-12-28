# LinguaFlow — Nền tảng Học Tiếng Anh Chuẩn CEFR & Oxford 3000™

Đồ án môn **CSE122 — Phát triển Ứng dụng Web Cơ bản** (Nhóm **ROCKETBOY**).

## 1. Thành viên & Phân công
| Thành viên | Vai trò | Nhánh Git | Phạm vi phụ trách |
|---|---|---|---|
| **Đoàn Văn Tuấn Anh** (SV1) | Leader | `feature/sv1-guest-student` | Design System (`css/`), Core JS & Bộ lọc 2 tầng học liệu (`js/`), Tài liệu `docs/`, Guest/Auth (`index.html`, `preview`, `login`, `register`, `forgot-password`, `placement-test`) và 16 trang **Sinh viên**. |
| **Lê Đình Đức** (SV2) | Member | `feature/sv2-teacher` | 10 trang **Giảng viên** (`teacher-*.html`, chọn đăng học liệu `Riêng lớp` hoặc `Công khai`, quản lý & chấm riêng lớp `LF-67TTNT1`) và cơ sở dữ liệu 10 thực thể **`db.json`**. |
| **Lê Thiên An** (SV3) | Member | `feature/sv3-admin-shared` | 4 trang **Quản trị** (`admin-*.html`, quản trị Kho Công khai CEFR cho người học tự do) và 5 trang dùng chung (`profile.html` nhập/rời mã lớp, `settings`, `notifications`, `403`, `404`). |

## 2. Cơ chế Học liệu 2 Tầng (Người học Tự do vs Sinh viên trong Lớp)
- **Kho Học liệu Công khai (`visibility: "public"`):** Do **Admin** quản trị theo chuẩn **CEFR (A1–C1) • Oxford 3000™ & Cambridge English** cùng các bài do **Giảng viên** mở công khai → **Người học Tự do (`classCode: null`)** học đầy đủ 100% mà không cần mã lớp.
- **Học liệu & Bài tập Riêng của Lớp (`visibility: "class"`, `classCode: "LF-67TTNT1"`):** Chỉ sinh viên nhập mã lớp `LF-67TTNT1` mới thấy bài giao riêng và nộp bài vào danh sách chấm của Giảng viên phụ trách lớp đó.

## 3. Tài khoản Kiểm thử (`js/config.js` → `DEMO_MODE: true`, mật khẩu đều là `123`)
- **SV thuộc lớp (`LF-67TTNT1`):** `student@linguaflow.edu.vn`
- **Người học Tự do (không thuộc lớp):** `free@linguaflow.edu.vn`
- **Giảng viên quản lý lớp:** `teacher@linguaflow.edu.vn`
- **Admin (Kho Công khai):** `admin@linguaflow.edu.vn`
