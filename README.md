# LinguaFlow – Hệ thống hỗ trợ giảng dạy và học tập môn Ngoại ngữ (Tiếng Anh)

> **Học phần:** CSE122 – Phát triển ứng dụng Web cơ bản  
> **Nhóm thực hiện:** **ROCKETBOY**  
> **Kho lưu trữ:** `cse122-LinguaFlow-ROCKETBOY`

---

## 1. Giới thiệu dự án

**LinguaFlow** là nền tảng web hỗ trợ giảng dạy và học tập môn Ngoại ngữ (Tiếng Anh) theo định hướng cá nhân hóa và tương tác hai chiều giữa sinh viên và giảng viên. Hệ thống giúp người học nhận diện chính xác lỗ hổng kiến thức, luyện nghe – nói trực quan với transcript tương tác, đồng thời cho phép sinh viên đặt câu hỏi ẩn danh thông qua vòng lặp hỗ trợ giữa Chatbot và Giảng viên.

### Tính năng điểm nhấn
1. **Bản đồ điểm mù kiến thức (Knowledge Blindspot Map):** Tổng hợp lỗi sai từ bài kiểm tra và bài luyện tập theo từng kỹ năng (Ngữ pháp, Từ vựng, Nghe, Đọc) để trực quan hóa các mảng kiến thức sinh viên còn yếu và gợi ý lộ trình ôn tập.
2. **Vòng lặp Chatbot ẩn danh – Giảng viên (Anonymous Chatbot–Teacher Loop):** Sinh viên đặt câu hỏi ẩn danh để giảm tâm lý ngại hỏi; Chatbot phản hồi nhanh các thắc mắc cơ bản và tự động chuyển tiếp các câu hỏi chuyên sâu sang hàng đợi của Giảng viên để giải đáp chuẩn xác.
3. **Transcript tương tác (Interactive Transcript):** Đồng bộ hóa âm thanh/video bài giảng với phụ đề chi tiết; hỗ trợ bấm vào từng câu để phát lại, tra từ vựng nhanh và lưu cụm từ vào sổ tay cá nhân.

---

## 2. Thành viên nhóm & Phân công công việc

| STT | Mã vai trò | Họ và tên | GitHub | Phạm vi phụ trách | Nhánh Git làm việc |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | **SV1 (Nhóm trưởng)** | Đoàn Văn Tuấn Anh | [`@TuanAnhDoank7`](https://github.com/TuanAnhDoank7) | Khách, Sinh viên, Design System & Responsive | `feature/sv1-guest-student` |
| 2 | **SV2** | Lê Đình Đức | *(cập nhật)* | Giảng viên, Mock API (`db.json`) & Review PR | `feature/sv2-teacher` |
| 3 | **SV3** | Lê Thiên Ân | *(cập nhật)* | Quản trị viên, Màn hình dùng chung & Tích hợp | `feature/sv3-admin-shared` |

---

## 3. Công nghệ & Nguyên tắc kỹ thuật

- **HTML5 ngữ nghĩa (Semantic HTML5):** Sử dụng đúng thẻ `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` để tối ưu cấu trúc và khả năng truy cập.
- **CSS3 (Responsive Mobile-First):**
  - Thiết kế theo hướng ưu tiên thiết bị di động (`style.css`, `responsive.css`).
  - **Không sử dụng inline CSS** (`style="..."`) trong các tệp HTML.
- **JavaScript thuần (Vanilla JS):** Tổ chức theo mô-đun (`js/main.js`, `js/api.js`, `js/modules/`), không phụ thuộc framework nặng.
- **Mock API & Lưu trữ dữ liệu:** Sử dụng **JSON Server** (`db.json`) kết hợp **LocalStorage** để mô phỏng luồng dữ liệu, xác thực phiên và trạng thái học tập.

---

## 4. Danh sách 16 màn hình cốt lõi theo 4 vai trò

### 4.1. Khách (Guest) – 3 màn hình (`SV1`)
1. **Trang chủ (Landing Page):** Giới thiệu tổng quan LinguaFlow, các tính năng điểm nhấn và lời kêu gọi bắt đầu học.
2. **Danh mục khóa học & Lộ trình Tiếng Anh:** Xem danh sách khóa học công khai, bộ lọc theo trình độ (A1–C1) và chi tiết đề cương.
3. **Đăng nhập / Đăng ký / Quên mật khẩu:** Xác thực người dùng và điều hướng theo vai trò (Sinh viên, Giảng viên, Quản trị viên).

### 4.2. Sinh viên (Student) – 5 màn hình (`SV1`)
4. **Bảng điều khiển học tập (Student Dashboard):** Theo dõi tiến độ khóa học, chuỗi ngày học (streak), bài tập sắp đến hạn và thông báo.
5. **Màn hình học bài & Transcript tương tác:** Nghe/xem bài giảng kèm **Transcript tương tác** (bấm câu tua âm thanh, highlight từ vựng, ghi chú).
6. **Luyện tập & Kiểm tra trực tuyến (Quiz & Exercise):** Làm bài tập trắc nghiệm/điền từ/nghe hiểu và xem giải thích chi tiết ngay sau khi nộp.
7. **Bản đồ điểm mù kiến thức (Knowledge Blindspot Map):** Xem biểu đồ trực quan các chủ điểm yếu, thống kê lỗi sai lặp lại và danh sách bài ôn tập gợi ý.
8. **Hỏi đáp ẩn danh với Chatbot & Giảng viên:** Trò chuyện với Chatbot hỗ trợ tức thì, gửi câu hỏi ẩn danh tới Giảng viên và theo dõi trạng thái phản hồi.

### 4.3. Giảng viên (Teacher) – 5 màn hình (`SV2`)
9. **Bảng điều khiển Giảng viên (Teacher Dashboard):** Thống kê tổng quan lớp học, tỷ lệ hoàn thành bài học và cảnh báo sinh viên gặp khó khăn.
10. **Quản lý khóa học & Bài giảng:** Tạo, chỉnh sửa, sắp xếp chương mục, tải tài liệu và gắn transcript cho bài học.
11. **Quản lý ngân hàng câu hỏi & Bài kiểm tra:** Tạo bộ câu hỏi theo kỹ năng/mức độ và gán nhãn kiến thức phục vụ phân tích điểm mù.
12. **Phân tích điểm mù lớp học (Class Blindspot Analytics):** Xem tổng hợp các chủ điểm mà nhiều sinh viên trong lớp đang yếu để điều chỉnh nội dung giảng dạy.
13. **Hàng đợi giải đáp câu hỏi ẩn danh (Anonymous Q&A Queue):** Tiếp nhận câu hỏi từ **Vòng lặp Chatbot ẩn danh – Giảng viên**, trả lời và đưa vào kho tri thức chung của lớp.

### 4.4. Quản trị viên (Admin) – 3 màn hình (`SV3`)
14. **Bảng điều khiển Quản trị (Admin Dashboard):** Giám sát số liệu toàn hệ thống (người dùng, khóa học, lượt tương tác Chatbot, tình trạng hoạt động).
15. **Quản lý người dùng & Phân quyền:** Tạo mới, chỉnh sửa, khóa/mở khóa tài khoản và phân vai trò (Sinh viên / Giảng viên / Quản trị viên).
16. **Quản lý nội dung, Danh mục & Cấu hình hệ thống:** Kiểm duyệt khóa học, quản lý danh mục trình độ/kỹ năng và thiết lập tham số dùng chung (cùng các thành phần dùng chung như Hồ sơ cá nhân, Thông báo, Trang lỗi 404).

---

## 5. Cấu trúc thư mục dự án

```text
cse122-LinguaFlow-ROCKETBOY/
├── assets/
│   ├── data/                  # Dữ liệu tĩnh bổ trợ (transcript mẫu, từ vựng,...)
│   ├── icons/                 # Biểu tượng (SVG/PNG)
│   └── images/                # Hình ảnh minh họa, banner, avatar
├── css/
│   ├── style.css              # Design System, biến CSS và style chính
│   └── responsive.css         # Breakpoints Responsive (Mobile-First)
├── design/
│   ├── figma-link.txt         # Liên kết thiết kế Figma của nhóm
│   └── mockups/               # Ảnh xuất wireframe / mockup màn hình
├── docs/
│   ├── ai-usage-report.md     # Báo cáo sử dụng công cụ AI
│   ├── project-proposal.md    # Đề xuất dự án
│   ├── screen-list.md         # Đặc tả chi tiết 16 màn hình
│   └── team-assignment.md     # Bảng phân công nhiệm vụ chi tiết
├── js/
│   ├── modules/               # Các module JS theo từng tính năng / vai trò
│   ├── api.js                 # Tầng giao tiếp Mock API (JSON Server / LocalStorage)
│   ├── app.js                 # Khởi tạo cấu hình ứng dụng
│   ├── main.js                # Entry point & điều hướng dùng chung
│   └── mock-data.js           # Dữ liệu giả lập bổ trợ
├── pages/                     # Các trang HTML theo từng vai trò
├── db.json                    # Cơ sở dữ liệu mẫu cho JSON Server
├── index.html                 # Trang chủ (Entry HTML)
└── README.md                  # Tài liệu tổng quan dự án
```

---

## 6. Quy trình làm việc với Git (Git Workflow)

### 6.1. Chiến lược nhánh
- `main`: Nhánh sản phẩm ổn định (chỉ gộp từ `dev` khi hoàn thành mốc kiểm thử / nộp bài). **Không push trực tiếp lên `main`.**
- `dev`: Nhánh tích hợp chung của cả nhóm. Mọi tính năng đều phải tạo **Pull Request (PR)** gộp vào `dev` và được thành viên khác review trước khi merge.
- Nhánh tính năng cá nhân:
  - `feature/sv1-guest-student` (Đoàn Văn Tuấn Anh)
  - `feature/sv2-teacher` (Lê Đình Đức)
  - `feature/sv3-admin-shared` (Lê Thiên Ân)

### 6.2. Hướng dẫn từng bước cho thành viên

#### Bước 1: Clone kho lưu trữ về máy
```bash
git clone https://github.com/TuanAnhDoank7/cse122-LinguaFlow-ROCKETBOY.git
cd cse122-LinguaFlow-ROCKETBOY
```

#### Bước 2: Chuyển sang đúng nhánh feature của mình
```bash
git fetch origin
git checkout feature/sv2-teacher        # Ví dụ cho SV2 (Lê Đình Đức)
# hoặc
git checkout feature/sv3-admin-shared   # Ví dụ cho SV3 (Lê Thiên Ân)
```

#### Bước 3: Cập nhật code mới nhất từ `dev` trước khi code
```bash
git pull origin dev
```

#### Bước 4: Commit theo chuẩn Conventional Commit
Mọi commit bắt buộc tuân theo cấu trúc `<type>: <mô tả ngắn gọn>`:
- `feat:` Thêm tính năng hoặc màn hình mới (VD: `feat: tao man hinh bang dieu khien giang vien`)
- `fix:` Sửa lỗi giao diện hoặc logic (VD: `fix: sua loi hien thi menu tren mobile`)
- `style:` Chỉnh sửa CSS, bố cục, định dạng code không đổi logic (VD: `style: cap nhat mau nut bam theo design system`)
- `refactor:` Tái cấu trúc code cho gọn gàng hơn (VD: `refactor: tach ham goi api cho trang quan tri`)
- `docs:` Cập nhật tài liệu, README, báo cáo (VD: `docs: bo sung dac ta man hinh admin`)

```bash
git add .
git commit -m "feat: mo ta ngan gon cong viec vua lam"
git push origin <ten-nhanh-feature-cua-ban>
```

#### Bước 5: Tạo Pull Request (PR)
1. Truy cập kho GitHub `cse122-LinguaFlow-ROCKETBOY`.
2. Chọn **Pull requests** → **New pull request**.
3. Chọn **base: `dev`** ← **compare: `<nhánh feature của bạn>`**.
4. Mô tả rõ các màn hình/tính năng đã làm, gắn Reviewer (`SV2` hoặc `SV1`) và chờ duyệt trước khi gộp vào `dev`.
5. Khi `dev` đã ổn định và kiểm thử đầy đủ, nhóm trưởng sẽ tạo PR gộp từ `dev` vào `main`.

---

## 7. Hướng dẫn chạy Mock API cục bộ (JSON Server)

```bash
npx json-server --watch db.json --port 3000
```
Sau khi chạy, dữ liệu mẫu sẽ sẵn sàng tại `http://localhost:3000` (ví dụ: `http://localhost:3000/users`). Mở `index.html` bằng **Live Server** trên VS Code để trải nghiệm giao diện.
