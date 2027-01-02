# LinguaFlow — Nền tảng Học Tiếng Anh Chuẩn CEFR & Oxford 3000™

Đồ án môn **CSE122 — Phát triển Ứng dụng Web Cơ bản** · Nhóm **ROCKETBOY** (Lớp **K67 Trí tuệ nhân tạo 01**).

- **Bản Demo trực tuyến (GitHub Pages):** https://tuananhdoank7.github.io/cse122-LinguaFlow-ROCKETBOY/
- **Kho mã nguồn (GitHub):** https://github.com/TuanAnhDoank7/cse122-LinguaFlow-ROCKETBOY
- **Thiết kế giao diện (Figma Prototype):** https://www.figma.com/proto/R69N37DVMa9O7akCKmvZOg/LinguaFlow?node-id=7-6449&p=f&t=efdDWGC1LL22Gz4P-0&scaling=min-zoom&content-scaling=fixed&page-id=7%3A2&starting-point-node-id=7%3A2680
- **Báo cáo sử dụng AI:** [`docs/ai-usage-report.md`](docs/ai-usage-report.md)

---

## 1. Thành viên & Phân công nhiệm vụ

| Thành viên | Vai trò | Nhánh Git | Phạm vi phụ trách chính |
| :--- | :--- | :--- | :--- |
| **Đoàn Văn Tuấn Anh** (SV1) | Leader | `feature/sv1-guest-student` | Design System (`css/`), Core JS (`js/config.js`, `js/app.js`, `js/api.js`, `js/main.js`, `js/modules/student.js`, `js/modules/ai-coach.js`), Guest/Auth (`index.html`, `preview`, `login`, `register`, `placement-test`), 12 màn hình **Sinh viên** (`student-*.html`), Linh vật AI Lingo (`js/mascot-bot.js`), Tài liệu `docs/` & triển khai Demo. |
| **Lê Đình Đức** (SV2) | Member | `feature/sv2-teacher` | Hệ thống 10 trang **Giảng viên** (`teacher-*.html`), `js/modules/teacher.js`, Chấm bài 2 chiều (`teacher-grading.js`), Bản đồ Điểm mù 3D (`teacher-blindspot-3d.js`), Class Switcher quản lý lớp `LOP01`–`LOP05` (52 SV/lớp) và dữ liệu `db.json`. |
| **Lê Thiên An** (SV3) | Member | `feature/sv3-admin-shared` | Hệ thống trang **Quản trị** (`admin-dashboard`, `admin-users`, `admin-anticheat`, `admin-config`, `admin-ai-control`, `admin-appearance`, `admin-feedback`), `js/modules/admin.js`, hệ thống Giám sát Gian lận (`js/anticheat.js`) và các trang dùng chung (`profile.html`, `settings.html`, `notifications.html`, `403.html`, `404.html`). |

---

## 2. Kiến trúc kỹ thuật & Điểm nổi bật

- **Công nghệ thuần 100%:** HTML5, CSS3 (Light/Dark theme, responsive Desktop/Mobile, Apple/Linear motion), JavaScript ES6+ thuần (không phụ thuộc framework nặng).
- **Tầng dữ liệu & Mock API đa tầng (`js/api.js` + `js/db-fallback.js` + `db.json`):**
  - Kết nối chuẩn REST (`GET`, `POST`, `PUT`/`PATCH`, `DELETE`) tới `http://localhost:3000` (JSON Server).
  - Cơ chế **Fallback tự động 800ms**: nếu không chạy `json-server`, tự động nạp `db.json` hoặc tầng dự phòng `window.LINGUAFLOW_FALLBACK_DB` lưu vào `localStorage`, đảm bảo chạy mượt 100% trên cả **GitHub Pages**, **VS Code Live Server** lẫn mở trực tiếp qua **`file:///`**.
  - Áp dụng đầy đủ **Callback** và **5 Higher-Order Functions** (`.filter()`, `.map()`, `.reduce()`, `.find()`, `.sort()`) có chú thích tiếng Việt rõ ràng.
- **Cơ sở dữ liệu thực tế (`db.json` / `seed-db.js`):**
  - **316 tài khoản:** 1 Admin, 5 Giảng viên, 260 Sinh viên chia đều 5 lớp (`LOP01`–`LOP05`, đúng 52 SV/lớp) và 50 Học viên tự do.
  - **Học liệu đồ sộ:** 10 bài Kiến thức nền tảng (A2/B1/B2), Kho từ vựng mở Oxford 3000™/5000™ (A1–C1) + 2 game nhúng trực tiếp (*Word Shooter*, *Word Match*), **64 bộ Đề & Quiz 4 kỹ năng** (32 đề 4 kỹ năng + 32 bộ Quiz = 320 câu hỏi), Phòng Lab Reading tra từ tại chỗ.
- **Trực quan hóa & AI mở rộng:**
  - **Luồng AI Coach đủ 7 bước:** `Input → Validation → Processing → Result → Explanation → Accept / Edit / Reject → Save`.
  - **Bản đồ Điểm mù Kiến thức SVG động** theo ngưỡng `<50%` (Đỏ), `50–75%` (Cam), `>75%` (Xanh) + tính năng **⚡ Vá nhanh 1 câu (30s)** cập nhật ngay đồ thị.
  - **Hệ thống Giám sát Gian lận (Anti-Cheat)** phát hiện chuyển tab, làm MCQ nhanh bất thường, gõ >115 WPM, copy/paste và liên kết cảnh báo sang Giảng viên & Admin.

---

## 3. Hướng dẫn chạy dự án

### Cách 1: Xem trực tiếp Online (Nhanh nhất)
Truy cập bản triển khai GitHub Pages: https://tuananhdoank7.github.io/cse122-LinguaFlow-ROCKETBOY/

### Cách 2: Chạy bằng VS Code Live Server hoặc mở trực tiếp `index.html`
1. Clone kho mã nguồn:
   ```bash
   git clone https://github.com/TuanAnhDoank7/cse122-LinguaFlow-ROCKETBOY.git
   cd cse122-LinguaFlow-ROCKETBOY
   ```
2. Mở thư mục bằng VS Code, bấm chuột phải vào `index.html` → **Open with Live Server** (hoặc nhấp đúp mở thẳng `index.html` bằng trình duyệt Chrome/Edge).

### Cách 3: Chạy kèm JSON Server (Mock REST API thật tại cổng 3000)
```bash
npx json-server --watch db.json --port 3000
```
*(Nếu muốn khởi tạo lại `db.json` gốc: chạy `node seed-db.js`).*

---

## 4. Tài khoản kiểm thử hệ thống

| Vai trò | Email đăng nhập | Mật khẩu | Ghi chú |
| :--- | :--- | :--- | :--- |
| **Sinh viên (Lớp `LOP01`)** | `studentdvta@linguaflow.edu.vn` | `doanvantuananh` | Đoàn Văn Tuấn Anh — đủ 12 mục Student, Test đầu vào CEFR, AI Coach 7 bước, 64 đề/quiz |
| **Giảng viên (Phụ trách `LOP01`)** | `teacherldd@linguaflow.edu.vn` | `ledinhduc` | GV. Lê Đình Đức — Class Switcher, 52 SV/lớp, Chấm bài 2 chiều, Điểm mù 3D |
| **Quản trị viên (Admin)** | `adminlta@linguaflow.edu.vn` | `lethienan` | Lê Thiên An — Quản lý 316 tài khoản (phân trang 15 dòng), Giám sát Gian lận, Cấu hình AI & Giao diện |

- **Đăng ký tài khoản Giảng viên mới:** Tại `pages/register.html`, chọn vai trò **Giảng viên** và nhập mã mời `GV-LINGUA-2026` để kích hoạt ngay (`active`), hoặc để trống để test quy trình **Chờ Admin phê duyệt (`pending`)** tại `pages/admin-users.html`.
