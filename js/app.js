/* =========================================================
   LinguaFlow Core Runtime — js/app.js
   Author: SV1 Đoàn Văn Tuấn Anh
   Handles: Theme (Light/Dark), Auth Session, Apple Reveal,
   Store (db.json + localStorage), 2-Tier Content Visibility
   (Public Library for Free Learners vs Private Class Code),
   Effort Stars Anti-Cheat, and Unified 3-Column Bento Shell.
   ========================================================= */

(function () {
  const CFG = window.LINGUAFLOW_CONFIG || {
    DEMO_MODE: true,
    CURRICULUM: 'CEFR (A1–C1) • Oxford 3000™ & Cambridge English',
    STORAGE_KEYS: { THEME: 'lf_theme', SESSION: 'lf_session', DATA: 'lf_store_v2' },
    ROLE_HOME: { student: 'student-dashboard.html', teacher: 'teacher-dashboard.html', admin: 'admin-dashboard.html' }
  };

  const DEFAULT_DB = {
    meta: {
      project: 'LinguaFlow',
      curriculum: 'CEFR (A1–C1) • Oxford 3000™ & Cambridge English',
      defaultClassCode: 'LF-67TTNT1'
    },
    classes: [
      { id: 'cls-1', code: 'LF-67TTNT1', name: 'Tiếng Anh Học thuật & CNTT — Lớp 67TTNT1', teacherId: 'u-gv1', teacherName: 'GV. Trần Thị Bích', semester: 'HK1 2026-2027', studentCount: 87 }
    ],
    users: [
      { id: 'sv-001', name: 'Đoàn Văn Tuấn Anh', email: 'studentdvta@linguaflow.edu.vn', password: 'doanvantuananh', role: 'student', classId: 'cls-01', classCode: 'LOP01', isIndependent: false, level: 'B1', learnedCount: 142, stars: 216, weeklyStars: 51, streak: 12, streakShields: 2, status: 'active', lastActive: 'Hôm nay' },
      { id: 'u-sv2', name: 'Nguyễn Minh Thư', email: 'minhthu@linguaflow.edu.vn', password: '123', role: 'student', classCode: 'LOP01', level: 'B2', learnedCount: 198, stars: 284, weeklyStars: 62, streak: 19, streakShields: 3, status: 'active', lastActive: 'Hôm nay' },
      { id: 'u-sv3', name: 'Lê Hoàng Nam', email: 'free@linguaflow.edu.vn', password: '123', role: 'student', classCode: null, isIndependent: true, level: 'B1', learnedCount: 128, stars: 241, weeklyStars: 58, streak: 15, streakShields: 1, status: 'active', lastActive: 'Hôm nay' },
      { id: 'u-sv4', name: 'Phạm Khánh Linh', email: 'khanhlinh@gmail.com', password: '123', role: 'student', classCode: null, isIndependent: true, level: 'A2', learnedCount: 76, stars: 135, weeklyStars: 34, streak: 7, streakShields: 1, status: 'active', lastActive: 'Hôm qua' },
      { id: 'gv-01', name: 'GV. Lê Đình Đức', email: 'teacherldd@linguaflow.edu.vn', password: 'ledinhduc', role: 'teacher', classId: 'cls-01', classCode: 'LOP01', level: 'C2', learnedCount: 0, stars: 0, weeklyStars: 0, streak: 18, status: 'active', lastActive: 'Hôm nay' },
      { id: 'admin-01', name: 'Lê Thiên An (Admin)', email: 'adminlta@linguaflow.edu.vn', password: 'lethienan', role: 'admin', classCode: 'ALL', level: 'C2', learnedCount: 0, stars: 0, weeklyStars: 0, streak: 0, status: 'active', lastActive: 'Hôm nay' }
    ],
    topics: [
      { id: 't1', title: 'Giao tiếp Nền tảng & Đời sống', level: 'A1', source: 'Oxford 3000™', visibility: 'public', classCode: null, authorRole: 'admin', wordCount: 30, progress: 92 },
      { id: 't2', title: 'Giao tiếp Sân bay & Du lịch', level: 'A2', source: 'Oxford 3000™', visibility: 'public', classCode: null, authorRole: 'admin', wordCount: 24, progress: 75 },
      { id: 't3', title: 'Công việc & Phỏng vấn IT', level: 'B1', source: 'Oxford 3000™', visibility: 'public', classCode: null, authorRole: 'admin', wordCount: 28, progress: 88 },
      { id: 't4', title: 'Thuyết trình Học thuật', level: 'B2', source: 'Cambridge English', visibility: 'public', classCode: null, authorRole: 'teacher', wordCount: 20, progress: 52 },
      { id: 't5', title: 'Học thuật & Nghiên cứu AI', level: 'C1', source: 'Cambridge English', visibility: 'public', classCode: null, authorRole: 'admin', wordCount: 22, progress: 40 },
      { id: 't6', title: 'Chuyên đề Ôn thi Giữa kỳ Lớp 67TTNT1', level: 'B1', source: 'GV. Trần Thị Bích', visibility: 'class', classCode: 'LF-67TTNT1', authorRole: 'teacher', wordCount: 18, progress: 64 }
    ],
    vocabSets: [
      { id: 'vs1', topicId: 't1', title: '500 Từ Oxford 3000™ Cốt lõi (A1)', level: 'A1', cardCount: 25, source: 'Oxford 3000™', visibility: 'public', classCode: null, authorRole: 'admin' },
      { id: 'vs2', topicId: 't2', title: 'Từ vựng Sân bay & Hải quan (A2)', level: 'A2', cardCount: 20, source: 'Oxford 3000™', visibility: 'public', classCode: null, authorRole: 'admin' },
      { id: 'vs3', topicId: 't3', title: 'Từ vựng Kỹ thuật Phần mềm & Agile (B1)', level: 'B1', cardCount: 24, source: 'Oxford 3000™', visibility: 'public', classCode: null, authorRole: 'admin' },
      { id: 'vs4', topicId: 't4', title: 'Từ nối Thuyết trình Cambridge (B2)', level: 'B2', cardCount: 18, source: 'GV. Trần Thị Bích (Mở công khai)', visibility: 'public', classCode: null, authorRole: 'teacher' },
      { id: 'vs5', topicId: 't6', title: 'Bộ từ Ôn kiểm tra Unit 5 — Riêng lớp 67TTNT1', level: 'B1', cardCount: 15, source: 'GV. Trần Thị Bích', visibility: 'class', classCode: 'LF-67TTNT1', authorRole: 'teacher' }
    ],
    flashcards: [
      { id: 'fc1', setId: 'vs3', topicId: 't3', word: 'accomplish', ipa: '/əˈkʌmplɪʃ/', pos: 'verb', meaning: 'hoàn thành, đạt được mục tiêu', example: 'We accomplished the sprint goals ahead of schedule.', level: 'B1', source: 'Oxford 3000™', visibility: 'public', classCode: null, authorRole: 'admin' },
      { id: 'fc2', setId: 'vs3', topicId: 't3', word: 'collaborate', ipa: '/kəˈlæbəreɪt/', pos: 'verb', meaning: 'cộng tác, phối hợp nhóm', example: 'Frontend and backend teams collaborate daily.', level: 'B2', source: 'Oxford 3000™', visibility: 'public', classCode: null, authorRole: 'admin' },
      { id: 'fc3', setId: 'vs3', topicId: 't3', word: 'architecture', ipa: '/ˈɑːrkɪtektʃər/', pos: 'noun', meaning: 'kiến trúc hệ thống', example: 'I walked through the project architecture with confidence.', level: 'B2', source: 'Oxford 3000™', visibility: 'public', classCode: null, authorRole: 'admin' },
      { id: 'fc4', setId: 'vs2', topicId: 't2', word: 'itinerary', ipa: '/aɪˈtɪnəreri/', pos: 'noun', meaning: 'lịch trình chuyến đi', example: 'Please check your flight itinerary before boarding.', level: 'B1', source: 'Cambridge English', visibility: 'public', classCode: null, authorRole: 'admin' },
      { id: 'fc5', setId: 'vs2', topicId: 't2', word: 'boarding pass', ipa: '/ˈbɔːrdɪŋ pæs/', pos: 'noun', meaning: 'thẻ lên máy bay', example: 'May I see your passport and boarding pass, please?', level: 'A2', source: 'Oxford 3000™', visibility: 'public', classCode: null, authorRole: 'admin' },
      { id: 'fc6', setId: 'vs4', topicId: 't4', word: 'consequently', ipa: '/ˈkɒnsɪkwəntli/', pos: 'adverb', meaning: 'do đó, kết quả là', example: 'The query was unindexed; consequently, latency increased.', level: 'B2', source: 'GV. Trần Thị Bích', visibility: 'public', classCode: null, authorRole: 'teacher' },
      { id: 'fc7', setId: 'vs5', topicId: 't6', word: 'specification', ipa: '/ˌspesɪfɪˈkeɪʃn/', pos: 'noun', meaning: 'đặc tả yêu cầu phần mềm (ôn tập lớp 67TTNT1)', example: 'Read the CSE122 specification carefully before coding.', level: 'B1', source: 'GV. Trần Thị Bích', visibility: 'class', classCode: 'LF-67TTNT1', authorRole: 'teacher' },
      { id: 'fc8', setId: 'vs5', topicId: 't6', word: 'deployment', ipa: '/dɪˈplɔɪmənt/', pos: 'noun', meaning: 'triển khai phần mềm lên môi trường chạy thật', example: 'Automated deployment via GitHub Pages takes one minute.', level: 'B2', source: 'GV. Trần Thị Bích', visibility: 'class', classCode: 'LF-67TTNT1', authorRole: 'teacher' }
    ],
    listeningLessons: [
      {
        id: 'ls1',
        title: 'Bài 1 (Kho Công khai): Hội thoại Sân bay — Nghe nối âm',
        level: 'B1', source: 'Cambridge English Listening', visibility: 'public', classCode: null, authorRole: 'admin', duration: '02:15',
        transcript: [
          { time: '00:00', speaker: 'Staff', en: 'Good morning! May I see your passport and ticket, please?', vi: 'Chào buổi sáng! Tôi có thể xem hộ chiếu và vé của bạn được không?' },
          { time: '00:08', speaker: 'Traveler', en: 'Sure, here they are. Would it be possible to get a window seat?', vi: 'Chắc chắn rồi, đây ạ. Tôi có thể chọn ghế cạnh cửa sổ không?' },
          { time: '00:16', speaker: 'Staff', en: 'Let me check it out for you. Yes, seat 14A is available.', vi: 'Để tôi kiểm tra giúp bạn. Vâng, ghế 14A vẫn còn trống.' },
          { time: '00:25', speaker: 'Traveler', en: 'That sounds great. Which gate does my flight depart from?', vi: 'Tuyệt quá. Chuyến bay của tôi khởi hành ở cổng nào vậy?' }
        ],
        blanks: [
          { id: 'b1', before: 'May I see your ', answer: 'passport', after: ' and ticket, please?' },
          { id: 'b2', before: 'Would it be possible to get a ', answer: 'window', after: ' seat?' },
          { id: 'b3', before: 'Which ', answer: 'gate', after: ' does my flight depart from?' }
        ]
      },
      {
        id: 'ls2',
        title: 'Bài 2 (Kho Công khai): Daily Standup Meeting trong nhóm IT',
        level: 'B1', source: 'Oxford 3000™ Workplace', visibility: 'public', classCode: null, authorRole: 'admin', duration: '01:50',
        transcript: [
          { time: '00:00', speaker: 'Lead', en: 'What did our team accomplish yesterday?', vi: 'Hôm qua nhóm chúng ta đã hoàn thành được những gì?' },
          { time: '00:07', speaker: 'Dev', en: 'We fixed the responsive layout and updated the database schema.', vi: 'Chúng tôi đã sửa bố cục responsive và cập nhật lược đồ cơ sở dữ liệu.' }
        ],
        blanks: [
          { id: 'b21', before: 'What did our team ', answer: 'accomplish', after: ' yesterday?' },
          { id: 'b22', before: 'We fixed the ', answer: 'responsive', after: ' layout.' }
        ]
      },
      {
        id: 'ls3',
        title: 'Bài 3 (Riêng lớp 67TTNT1): Audio Bổ trợ 0.75x — Quy tắc nối âm Unit 3',
        level: 'B1', source: 'GV. Trần Thị Bích', visibility: 'class', classCode: 'LF-67TTNT1', authorRole: 'teacher', duration: '02:40',
        transcript: [
          { time: '00:00', speaker: 'GV Bích', en: "Pay attention to how 'check it out' sounds like 'che-ki-tout'.", vi: "Các em chú ý cách nối âm phụ âm cuối sang nguyên âm đầu trong 'check it out'." },
          { time: '00:10', speaker: 'Sample', en: 'Please hand in your assignment before Friday evening.', vi: 'Vui lòng nộp bài tập của bạn trước tối thứ Sáu.' }
        ],
        blanks: [
          { id: 'b31', before: 'Please hand in your ', answer: 'assignment', after: ' before Friday evening.' }
        ]
      }
    ],
    quizzes: [
      {
        id: 'q1',
        title: 'Quiz Công khai #1 — Từ vựng Oxford 3000™ & Ngữ pháp B1',
        level: 'B1', visibility: 'public', classCode: null, authorRole: 'admin', minSeconds: 10,
        questions: [
          { q: 'I have lived in Hanoi ___ 2022.', options: ['for', 'since', 'during', 'from'], answer: 1, explain: "Dùng 'since' trước mốc thời gian cụ thể (năm 2022); 'for' dùng cho khoảng thời gian (vd: for 4 years)." },
          { q: "Which word means 'hoàn thành mục tiêu' (Oxford 3000™ B1)?", options: ['accomplish', 'hesitate', 'postpone', 'abandon'], answer: 0, explain: "'accomplish' (/əˈkʌmplɪʃ/) nghĩa là hoàn thành/đạt được; 'hesitate' = do dự, 'postpone' = trì hoãn, 'abandon' = từ bỏ." },
          { q: 'May I see your ___ and boarding pass, please?', options: ['salary', 'passport', 'receipt', 'agenda'], answer: 1, explain: "Khi làm thủ tục tại sân bay, cụm chuẩn là 'passport and boarding pass' (hộ chiếu và thẻ lên máy bay)." },
          { q: "Choose the correct primary stress for 'architecture':", options: ['ar-CHI-tec-ture', 'AR-chi-tec-ture', 'ar-chi-TEC-ture', 'ar-chi-tec-TURE'], answer: 1, explain: "'architecture' (/ˈɑːrkɪtektʃər/) có trọng âm chính rơi vào âm tiết thứ nhất: AR-chi-tec-ture." },
          { q: 'She ___ her presentation before the meeting started.', options: ['finishes', 'has finished', 'had finished', 'finishing'], answer: 2, explain: "Hành động xảy ra và hoàn tất trước một hành động quá khứ khác ('started') chia ở Quá khứ hoàn thành: 'had finished'." }
        ]
      },
      {
        id: 'q2',
        title: 'Quiz Lớp 67TTNT1 — Chuyên đề Câu điều kiện loại 3 (GV Giao)',
        level: 'B1', visibility: 'class', classCode: 'LF-67TTNT1', authorRole: 'teacher', minSeconds: 10,
        questions: [
          { q: "If we ___ the code earlier, we wouldn't have missed the deadline.", options: ['tested', 'had tested', 'have tested', 'test'], answer: 1, explain: "Câu điều kiện loại 3 diễn tả giả thuyết trái ngược quá khứ: mệnh đề If chia 'had + V3/ed' (had tested)." },
          { q: 'Read the software ___ carefully before writing HTML/CSS.', options: ['specification', 'celebration', 'hesitation', 'transportation'], answer: 0, explain: "'specification' (/ˌspesɪfɪˈkeɪʃn/) là tài liệu đặc tả yêu cầu kỹ thuật (từ vựng trọng tâm Unit 5 lớp 67TTNT1)." },
          { q: 'If she had practiced with AI Speaking Coach, she ___ more confidently.', options: ['will speak', 'spoke', 'would have spoken', 'speaks'], answer: 2, explain: "Mệnh đề chính câu điều kiện loại 3 dùng cấu trúc 'would have + V3/ed' (would have spoken)." }
        ]
      }
    ],
    quizResults: [
      { id: 'qr1', userId: 'u-sv1', quizId: 'q1', scorePct: 80, durationSec: 48, starsEarned: 2, createdAt: '2026-12-18T19:10:00Z' },
      { id: 'qr2', userId: 'u-sv2', quizId: 'q1', scorePct: 100, durationSec: 55, starsEarned: 3, createdAt: '2026-12-18T20:05:00Z' },
      { id: 'qr3', userId: 'u-sv3', quizId: 'q1', scorePct: 80, durationSec: 62, starsEarned: 2, createdAt: '2026-12-19T10:12:00Z' }
    ],
    assignments: [
      { id: 'as1', title: 'Bài tập Tuần 6: Ôn Câu điều kiện loại 3 & Từ vựng Unit 5', type: 'Quiz', targetUrl: 'student-quiz.html', dueDate: '2026-12-25', maxAttempts: 2, visibility: 'class', classCode: 'LF-67TTNT1', authorName: 'GV. Trần Thị Bích', status: 'open' },
      { id: 'as2', title: 'Thu âm 90s giới thiệu dự án Web bằng tiếng Anh', type: 'Speaking', targetUrl: 'student-submission.html', dueDate: '2026-12-26', maxAttempts: 3, visibility: 'class', classCode: 'LF-67TTNT1', authorName: 'GV. Trần Thị Bích', status: 'open' },
      { id: 'as3', title: 'Nghe Audio bổ trợ 0.75x & điền từ nối âm Bài 3', type: 'Listening', targetUrl: 'student-listening.html', dueDate: '2026-12-24', maxAttempts: 5, visibility: 'class', classCode: 'LF-67TTNT1', authorName: 'GV. Trần Thị Bích', status: 'open' },
      { id: 'as4', title: 'Viết Email xin thực tập Frontend (150–180 từ)', type: 'Writing', targetUrl: 'student-submission.html', dueDate: '2026-12-28', maxAttempts: 2, visibility: 'class', classCode: 'LF-67TTNT1', authorName: 'GV. Trần Thị Bích', status: 'open' },
      { id: 'as5', title: 'Thử thách Cộng đồng: Chinh phục 20 từ Oxford 3000™ B1', type: 'Flashcard', targetUrl: 'student-flashcard.html', dueDate: '2026-12-31', maxAttempts: 99, visibility: 'public', classCode: null, authorName: 'Kho Công khai LinguaFlow', status: 'open' }
    ],
    submissions: [
      { id: 'sub1', userId: 'u-sv1', student: 'Đoàn Văn Tuấn Anh', classCode: 'LF-67TTNT1', type: 'Speaking', title: 'Giới thiệu dự án Web CSE122 (90s)', submittedAt: '19/12/2026 20:15', status: 'pending', aiHint: "Phát âm rõ 88%, cần sửa âm /θ/ trong 'through'." },
      { id: 'sub2', userId: 'u-sv2', student: 'Nguyễn Minh Thư', classCode: 'LF-67TTNT1', type: 'Writing', title: 'Email xin thực tập Frontend (180 từ)', submittedAt: '19/12/2026 19:40', status: 'graded', score: 9.2, feedback: 'Cấu trúc trang trọng chuẩn Cambridge B2.', aiHint: 'Cấu trúc trang trọng chuẩn Cambridge B2.' },
      { id: 'sub3', userId: 'u-sv3', student: 'Lê Hoàng Nam', classCode: null, type: 'Writing', title: 'Tự luyện viết Du lịch (Người học Tự do - AI chấm)', submittedAt: '20/12/2026 18:00', status: 'ai-graded', score: 8.0, aiHint: 'Chế độ Tự do: AI chấm tự động, không đẩy vào danh sách chấm của GV lớp.' }
    ],
    progressLogs: [
      { id: 'pl1', userId: 'u-sv1', activity: 'Hoàn thành Flashcard Oxford 3000™ B1', starsEarned: 2, createdAt: '2026-12-18T19:00:00Z' },
      { id: 'pl2', userId: 'u-sv3', activity: 'Người học tự do: Hoàn thành Nghe Sân bay B1', starsEarned: 2, createdAt: '2026-12-19T10:00:00Z' }
    ],
    speakingPrompts: [
      {
        id: 'sp1', topic: 'Phỏng vấn IT', level: 'B1', visibility: 'public', classCode: null,
        sentence: 'I walked through the project architecture with confidence.',
        words: [
          { w: 'I', ipa: '/aɪ/', ok: true },
          { w: 'walked', ipa: '/wɔːkt/', ok: true },
          { w: 'through', ipa: '/θruː/', ok: false, tip: 'Lỗi âm /θ/: Đặt đầu lưỡi nhẹ giữa hai hàm răng rồi thổi luồng hơi.' },
          { w: 'the', ipa: '/ðə/', ok: true },
          { w: 'project', ipa: '/ˈprɒdʒekt/', ok: true },
          { w: 'architecture', ipa: '/ˈɑːrkɪtektʃər/', ok: true },
          { w: 'with', ipa: '/wɪð/', ok: true },
          { w: 'confidence.', ipa: '/ˈkɒnfɪdəns/', ok: true }
        ]
      },
      {
        id: 'sp2', topic: 'Thuyết trình học thuật', level: 'B2', visibility: 'public', classCode: null,
        sentence: 'Our solution significantly improves student engagement.',
        words: [
          { w: 'Our', ipa: '/ˈaʊər/', ok: true },
          { w: 'solution', ipa: '/səˈluːʃn/', ok: true },
          { w: 'significantly', ipa: '/sɪɡˈnɪfɪkəntli/', ok: false, tip: 'Nhấn trọng âm vào âm tiết thứ 2: sig-NI-fi-cantly.' },
          { w: 'improves', ipa: '/ɪmˈpruːvz/', ok: true },
          { w: 'student', ipa: '/ˈstjuːdnt/', ok: true },
          { w: 'engagement.', ipa: '/ɪnˈɡeɪdʒmənt/', ok: true }
        ]
      }
    ],
    knowledgeBlindSpots: [
      { id: 'bs1', skill: 'Nghe nối âm – Bài 3', score: 42, status: 'weak', detail: 'Sai 7/12 câu nối âm phụ âm–nguyên âm trong Quiz gần nhất', targetUrl: 'student-listening.html', cta: 'Luyện Nghe + Transcript (3 phút)' },
      { id: 'bs2', skill: 'Trọng âm 3 âm tiết (-tion / -sion)', score: 48, status: 'weak', detail: 'Dễ nhầm trọng âm từ dài khi nói', targetUrl: 'student-ai-coach.html', cta: 'Mở AI Speaking Coach' },
      { id: 'bs3', skill: 'Thì Hiện tại hoàn thành (since / for)', score: 58, status: 'improving', detail: 'Còn nhầm mốc thời gian và khoảng thời gian', targetUrl: 'student-quiz.html', cta: 'Làm Mini-Quiz 3 phút' },
      { id: 'bs4', skill: 'Từ vựng Công việc (Oxford 3000™ B1)', score: 88, status: 'mastered', detail: '142 / 160 từ đã thuộc vững', targetUrl: 'student-flashcard.html', cta: 'Ôn Flashcard & Word Shooter' }
    ],
    chatbotInsights: [
      { id: 'ci1', classCode: 'LF-67TTNT1', priority: 'high', tag: 'Kỹ năng Nghe • Bài 3', title: '12 SV vướng phần Nghe nối âm (Bài 3)', ratio: '46% cả lớp', suggestion: 'Nên đăng thêm audio tốc độ chậm 0.75x kèm bảng quy tắc nối âm phụ âm–nguyên âm.', count: 12, status: 'approved' },
      { id: 'ci2', classCode: 'LF-67TTNT1', priority: 'medium', tag: 'Ngữ pháp B1', title: '8 SV hay nhầm Thì Hiện tại hoàn thành & Quá khứ đơn', ratio: '31% cả lớp', suggestion: 'Tạo Mini-Quiz 5 câu đối chiếu since/for và mốc thời gian xác định.', count: 8, status: 'approved' },
      { id: 'ci3', classCode: 'LF-67TTNT1', priority: 'low', tag: 'Phát âm (IPA)', title: '6 SV ngại phát âm âm /θ/ và /ð/ trước lớp', ratio: '23% cả lớp', suggestion: 'Giao bài luyện tập riêng trên AI Speaking Coach (không chấm điểm công khai).', count: 6, status: 'approved' },
      { id: 'ci4', classCode: 'LF-67TTNT2', priority: 'medium', tag: 'Spam / Chờ duyệt', title: 'Tin nhắn lặp lại chứa từ khóa không phù hợp trong kênh ẩn danh', ratio: '2 lượt gắn cờ', suggestion: 'Đã tự động chặn đẩy sang Giảng viên để chờ Admin kiểm duyệt.', count: 2, status: 'pending' }
    ],
    foundationalLessons: (Array.isArray(window.FOUNDATIONAL_LESSONS) && window.FOUNDATIONAL_LESSONS.length)
      ? window.FOUNDATIONAL_LESSONS
      : [],
    communityMessages: [
      { id: 'cm1', channel: 'community', author: 'GV. Trần Thị Bích', role: 'teacher', anonymous: false, text: 'Chào cả lớp! Nhớ ôn kỹ phần Nghe nối âm và thử chơi Word Match ở mục Flashcard & Game nhé.', time: '09:15' },
      { id: 'cm2', channel: 'community', author: 'Nguyễn Minh Thư', role: 'student', anonymous: false, text: 'Dạ em vừa đạt combo x8 ở bộ từ B1, nhớ nghĩa nhanh hơn hẳn ạ!', time: '09:22' },
      { id: 'cm3', channel: 'teacher', author: 'Học viên ẩn danh', realAuthor: 'Lê Hoàng Nam', role: 'student', anonymous: true, topic: 'Góp ý bài nghe / tốc độ audio', text: 'Em thấy phần nối âm ở bài 3 hơi nhanh, cô có thể thêm bản đọc chậm 0.75x được không ạ?', time: '10:05' }
    ],
    chatWarnings: {},
    bestScores: {},
    placementHistoryByUser: {},
    systemConfig: {
      publicLibrary: {
        guestTryEnabled: true,
        items: [
          { id: 'pub-vocab-a1', title: 'Kho 3,098 Từ vựng CEFR (A1–C1)', type: 'Bộ từ vựng', level: 'A1–C1', source: 'OER', access: 'public' },
          { id: 'pub-found-10', title: 'Cẩm nang Mất gốc — 10 Bài Kiến thức nền tảng (A2–B2)', type: 'Cẩm nang mất gốc', level: 'A2–B2', source: 'Tự biên soạn', access: 'public' },
          { id: 'pub-quiz-1', title: 'Đề mẫu Quiz Công khai #1 (Từ vựng & Ngữ pháp B1)', type: 'Đề mẫu', level: 'B1', source: 'Tự biên soạn', access: 'public' },
          { id: 'pub-ls-1', title: 'Bài Nghe Hội thoại Sân bay + Transcript đối chiếu', type: 'Listening mẫu', level: 'B1', source: 'Tatoeba', access: 'public' },
          { id: 'pub-dict-1', title: 'Bộ tra cứu phát âm IPA & Ví dụ song ngữ mở rộng', type: 'Từ điển mở', level: 'A1–C1', source: 'Free Dictionary API', access: 'internal' }
        ]
      },
      placementConfig: {
        questionCount: 30,
        durationMinutes: 18,
        thresholds: [
          { level: 'A1–A2', minPct: 0, maxPct: 49, refText: 'Tham khảo: TOEIC 250–450 • IELTS 3.0–4.5' },
          { level: 'B1', minPct: 50, maxPct: 69, refText: 'Tham khảo: TOEIC 500–650 • IELTS 5.0–5.5' },
          { level: 'B2', minPct: 70, maxPct: 84, refText: 'Tham khảo: TOEIC 700–850 • IELTS 6.0–6.5' },
          { level: 'C1', minPct: 85, maxPct: 100, refText: 'Tham khảo: TOEIC 880–990 • IELTS 7.0–8.5' }
        ]
      },
      blindspotConfig: {
        redMax: 50,
        orangeMax: 75,
        tags: [
          { id: 'tag-1', name: 'Thì hiện tại', group: 'Ngữ pháp' },
          { id: 'tag-2', name: 'Từ loại', group: 'Ngữ pháp' },
          { id: 'tag-3', name: 'Câu điều kiện', group: 'Ngữ pháp' },
          { id: 'tag-4', name: 'IPA', group: 'Phát âm' },
          { id: 'tag-5', name: 'Listening', group: 'Kỹ năng Nghe' },
          { id: 'tag-6', name: 'Speaking', group: 'Kỹ năng Nói' }
        ]
      },
      gamification: {
        starsQuiz: 3,
        starsFoundation: 2,
        starsSpeaking: 2,
        streakMinLessonsPerDay: 1,
        badges: [
          { id: 'bg-1', name: 'Tân binh chăm chỉ', minStars: 50 },
          { id: 'bg-2', name: 'Chiến binh B1', minStars: 150 },
          { id: 'bg-3', name: 'Bậc thầy CEFR', minStars: 300 }
        ],
        lastLeaderboardReset: null
      },
      aiControl: {
        dailySpeakingLimit: 5,
        aiCoachEnabled: true,
        anonymousChatbotEnabled: true,
        sensitiveKeywords: ['dm', 'vcl', 'ngu', 'chửi', 'bậy', 'spam', 'hack'],
        dailyUsage: {}
      },
      appearance: {
        eventBannerEnabled: true,
        eventTitle: '🎯 Tuần lễ Ôn thi Cuối kỳ CEFR — Mở khóa 10 bài Kiến thức nền tảng!',
        eventDesc: 'Làm bài Test đầu vào để nhận lộ trình vá lỗ hổng cá nhân hóa và nhân đôi Sao Nỗ Lực.',
        eventCtaText: 'Làm Test đầu vào ngay',
        eventCtaUrl: 'placement-test.html',
        pinnedContentTitle: 'Cẩm nang Mất gốc — 10 Bài Kiến thức nền tảng (A2–B2)',
        pinnedContentUrl: 'student-foundations.html',
        widgets: {
          leaderboard: true,
          streak: true,
          aiSuggestions: true,
          maintenanceMode: false
        },
        maintenanceMessage: 'Hệ thống đang bảo trì nâng cấp định kỳ. Một số tính năng AI có thể tạm gián đoạn.',
        brandSlogan: 'ENGLISH LEARNING',
        accentColor: '#0D9488'
      }
    }
  };

  function syncFoundationalLessons(parsed) {
    if (!Array.isArray(window.FOUNDATIONAL_LESSONS) || !window.FOUNDATIONAL_LESSONS.length) return false;
    const DEMO_IDS = new Set(['fl-a2-01', 'fl-b1-01', 'fl-b2-01']);
    const existing = Array.isArray(parsed.foundationalLessons) ? parsed.foundationalLessons : [];
    const customOnly = existing.filter(l => l && !DEMO_IDS.has(l.id) && !window.FOUNDATIONAL_LESSONS.some(n => n.id === l.id));
    const merged = [...JSON.parse(JSON.stringify(window.FOUNDATIONAL_LESSONS)), ...customOnly];
    if (JSON.stringify(existing) !== JSON.stringify(merged)) {
      parsed.foundationalLessons = merged;
      return true;
    }
    return false;
  }

  function hydrateUsersFromApiCache(parsed) {
    try {
      const needsUpgrade = !Array.isArray(parsed.users) || parsed.users.length < 316 || !parsed.users.some(u => u.email === 'adminlta@linguaflow.edu.vn');
      if (!needsUpgrade) return false;
      const apiRaw = localStorage.getItem('lf_api_db_v3');
      if (apiRaw) {
        const apiDb = JSON.parse(apiRaw);
        if (Array.isArray(apiDb.users) && apiDb.users.length >= 316 && apiDb.users.some(u => u.email === 'adminlta@linguaflow.edu.vn')) {
          parsed.users = JSON.parse(JSON.stringify(apiDb.users));
          if (Array.isArray(apiDb.classes) && apiDb.classes.length) {
            parsed.classes = JSON.parse(JSON.stringify(apiDb.classes));
          }
          return true;
        }
      }
      if (window.LINGUAFLOW_FALLBACK_DB && Array.isArray(window.LINGUAFLOW_FALLBACK_DB.users) && window.LINGUAFLOW_FALLBACK_DB.users.length >= 316) {
        parsed.users = JSON.parse(JSON.stringify(window.LINGUAFLOW_FALLBACK_DB.users));
        if (Array.isArray(window.LINGUAFLOW_FALLBACK_DB.classes) && window.LINGUAFLOW_FALLBACK_DB.classes.length) {
          parsed.classes = JSON.parse(JSON.stringify(window.LINGUAFLOW_FALLBACK_DB.classes));
        }
        return true;
      }
    } catch (_) {}
    return false;
  }

  let __dbSyncStarted = false;
  function ensureDbJsonMigrated(role) {
    const store = getStore();
    if (Array.isArray(store.users) && store.users.length >= 316) return;
    if (__dbSyncStarted) return;
    __dbSyncStarted = true;
    const path = window.location.pathname.replace(/\\/g, '/');
    const url = path.includes('/pages/') ? '../db.json' : './db.json';
    fetch(url, { cache: 'no-store' })
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (!data || !Array.isArray(data.users) || data.users.length < 316) return;
        const cur = getStore();
        cur.users = JSON.parse(JSON.stringify(data.users));
        if (Array.isArray(data.classes) && data.classes.length) {
          cur.classes = JSON.parse(JSON.stringify(data.classes));
        }
        saveStore(cur);
        try { localStorage.setItem('lf_api_db_v3', JSON.stringify(data)); } catch (_) {}
        refreshRightPanel(role || 'student');
        window.dispatchEvent(new CustomEvent('lf:db-synced', { detail: data }));
      })
      .catch(() => {});
  }

  function refreshRightPanel(role) {
    const rightPanelEl = document.getElementById('app-right-panel');
    if (!rightPanelEl) return;
    const store = getStore();
    const user = getActiveUser(role || 'student');
    rightPanelEl.innerHTML = renderRightPanel(role || 'student', user, store);
  }

  function getStore() {
    try {
      const raw = localStorage.getItem(CFG.STORAGE_KEYS.DATA);
      if (raw) {
        const parsed = JSON.parse(raw);
        let dirty = false;
        if (hydrateUsersFromApiCache(parsed)) dirty = true;
        ['foundationalLessons', 'communityMessages', 'chatWarnings', 'progressLogs', 'quizResults', 'placementHistoryByUser', 'systemConfig'].forEach(key => {
          if (parsed[key] === undefined) {
            parsed[key] = JSON.parse(JSON.stringify(DEFAULT_DB[key]));
            dirty = true;
          }
        });
        if (parsed.systemConfig) {
          ['publicLibrary', 'placementConfig', 'blindspotConfig', 'gamification', 'aiControl', 'appearance'].forEach(sub => {
            if (!parsed.systemConfig[sub]) {
              parsed.systemConfig[sub] = JSON.parse(JSON.stringify(DEFAULT_DB.systemConfig[sub]));
              dirty = true;
            }
          });
        }
        if (syncFoundationalLessons(parsed)) dirty = true;
        if (Array.isArray(parsed.users)) {
          parsed.users.forEach((u, i) => {
            if (!u.createdAt) {
              const d = new Date(Date.now() - (parsed.users.length - i) * 86400000);
              u.createdAt = d.toISOString();
              dirty = true;
            }
          });
        }
        if (dirty) saveStore(parsed);
        return parsed;
      }
    } catch (_) {}
    const fresh = JSON.parse(JSON.stringify(DEFAULT_DB));
    hydrateUsersFromApiCache(fresh);
    localStorage.setItem(CFG.STORAGE_KEYS.DATA, JSON.stringify(fresh));
    return fresh;
  }

  function saveStore(data) {
    localStorage.setItem(CFG.STORAGE_KEYS.DATA, JSON.stringify(data));
  }

  /* =========================================================
     Per-User Placement Test History & CEFR Sync (lf_store_v2)
     Strictly isolated by userId — zero cross-account leakage.
     ========================================================= */
  function getPlacementHistory(userId) {
    if (!userId) return [];
    const store = getStore();
    const map = store.placementHistoryByUser || {};
    return Array.isArray(map[userId]) ? map[userId] : [];
  }

  function savePlacementAttempt(userId, result) {
    if (!userId || !result) return null;
    const store = getStore();
    store.placementHistoryByUser = store.placementHistoryByUser || {};
    const prev = Array.isArray(store.placementHistoryByUser[userId]) ? store.placementHistoryByUser[userId] : [];
    store.placementHistoryByUser[userId] = [result, ...prev].slice(0, 50);

    const target = (store.users || []).find(u => u.id === userId);
    if (target) {
      target.level = result.cefrGrade;
      target.placementScore10 = result.scoreOutOf10;
      target.placementBand = result.ieltsBand;
      target.placementStatus = 'completed';
      target.lastPlacementAt = result.completedAt;
      target.lastActive = 'Vừa xong';
    }

    store.progressLogs = store.progressLogs || [];
    store.progressLogs.unshift({
      id: 'pl-pt-' + Date.now(),
      userId,
      activity: `Hoàn thành ${result.shortTitle || result.examTitle}: CEFR ${result.cefrGrade} (${result.scoreOutOf10.toFixed(1)}/10 • Band ${result.ieltsBand.toFixed(1)})`,
      starsEarned: 0,
      createdAt: result.completedAt
    });

    saveStore(store);
    const session = getSession();
    if (session && session.id === userId && target) {
      setSession(target);
    }
    return target;
  }

  function markPlacementSkipped(userId) {
    if (!userId) return;
    const store = getStore();
    const target = (store.users || []).find(u => u.id === userId);
    if (target && target.placementStatus !== 'completed') {
      target.placementStatus = 'skipped';
      saveStore(store);
      const session = getSession();
      if (session && session.id === userId) setSession(target);
    }
  }

  function clearPlacementHistory(userId) {
    if (!userId) return;
    const store = getStore();
    store.placementHistoryByUser = store.placementHistoryByUser || {};
    store.placementHistoryByUser[userId] = [];
    saveStore(store);
  }

  /* =========================================================
     2-Tier Content Visibility Engine:
     - Public items (visibility === 'public' or !classCode):
       accessible to EVERYONE (Free Learners + Class Students).
     - Private class items (visibility === 'class' & classCode):
       ONLY accessible to students/teachers with matching classCode,
       plus Admin.
     ========================================================= */
  function canUserAccess(item, user) {
    if (!item) return false;
    const isPublic = !item.visibility || item.visibility === 'public' || !item.classCode;
    if (!user) return isPublic;
    if (user.role === 'admin') return true;
    if (isPublic) return true;
    return Boolean(user.classCode && item.classCode && user.classCode.toUpperCase() === item.classCode.toUpperCase());
  }

  function filterForUser(items, user) {
    return (items || []).filter(it => canUserAccess(it, user));
  }

  function visibilityBadge(item) {
    if (!item) return '';
    if (item.visibility === 'class' && item.classCode) {
      return `<span class="badge badge-indigo" title="Chỉ học sinh thuộc lớp ${item.classCode} mới thấy">🏫 Riêng lớp ${item.classCode}</span>`;
    }
    if (item.authorRole === 'teacher') {
      return `<span class="badge badge-teal" title="Giảng viên mở công khai cho cả người học tự do">🌐 Công khai (GV đóng góp)</span>`;
    }
    return `<span class="badge badge-green" title="Kho học liệu chuẩn hệ thống cho mọi người học">🌐 Kho Công khai (${item.source || 'Hệ thống CEFR'})</span>`;
  }

  function getActiveUser(role = 'student') {
    const store = getStore();
    const session = getSession();
    if (session) {
      const fresh = store.users.find(u => u.id === session.id);
      if (fresh && (!role || fresh.role === role)) return fresh;
    }
    return store.users.find(u => u.role === role) || store.users[0];
  }

  function joinClassByCode(rawCode) {
    const code = (rawCode || '').trim().toUpperCase();
    const store = getStore();
    const session = getSession();
    const user = store.users.find(u => u.id === (session?.id || 'u-sv1'));
    if (!user) return { ok: false, message: 'Không tìm thấy phiên đăng nhập.' };

    if (!code) {
      user.classCode = null;
      saveStore(store);
      setSession(user);
      return { ok: true, classInfo: null, message: 'Đã chuyển sang chế độ Người học Tự do (sử dụng Kho học liệu Công khai).' };
    }

    const cls = (store.classes || []).find(c => c.code.toUpperCase() === code);
    if (!cls) {
      return { ok: false, message: `Mã lớp "${code}" không tồn tại. Gợi ý mã lớp đang mở: LF-67TTNT1.` };
    }
    user.classCode = cls.code;
    saveStore(store);
    setSession(user);
    return { ok: true, classInfo: cls, message: `🎉 Đã tham gia lớp ${cls.code} (${cls.teacherName})! Bạn đã mở khóa toàn bộ học liệu & bài tập riêng của lớp.` };
  }

  /* Theme */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(CFG.STORAGE_KEYS.THEME, theme);
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      if (btn.classList.contains('theme-toggle')) {
        btn.textContent = theme === 'dark' ? '☀️' : '🌙';
      }
      btn.setAttribute('aria-label', theme === 'dark' ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối');
    });
    document.querySelectorAll('[data-set-theme]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.setTheme === theme);
    });
  }

  function initTheme() {
    const saved = localStorage.getItem(CFG.STORAGE_KEYS.THEME) || 'light';
    applyTheme(saved);
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-theme-toggle]');
      if (!btn) return;
      const cur = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
  }

  /* Session */
  function getSession() {
    try {
      const raw = localStorage.getItem(CFG.STORAGE_KEYS.SESSION);
      return raw ? JSON.parse(raw) : null;
    } catch (_) { return null; }
  }

  function setSession(user) {
    localStorage.setItem(CFG.STORAGE_KEYS.SESSION, JSON.stringify(user));
  }

  function logout(isRoot) {
    localStorage.removeItem(CFG.STORAGE_KEYS.SESSION);
    location.href = isRoot ? 'pages/login.html' : 'login.html';
  }

  /* Toast */
  function toast(msg, type = 'teal') {
    let wrap = document.querySelector('.toast-container');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'toast-container';
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    el.className = 'toast ' + (type === 'gold' ? 'gold' : type === 'error' ? 'error' : '');
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 260);
    }, 3600);
  }

  /* Effort Stars Anti-Cheat Engine */
  function awardEffortStars(activityId, newScorePct, elapsedSeconds, minSeconds = 10) {
    if (elapsedSeconds < minSeconds) {
      return { awarded: 0, reason: `Chưa đủ thời gian tối thiểu (${minSeconds}s) để chống làm bài qua loa.` };
    }
    const store = getStore();
    store.bestScores = store.bestScores || {};
    const prev = store.bestScores[activityId];
    let awarded = 0;
    let reason = '';

    if (prev === undefined) {
      if (newScorePct >= 80) { awarded = 2; reason = 'Lần đầu xuất sắc (≥ 80%)!'; }
      else if (newScorePct >= 50) { awarded = 1; reason = 'Hoàn thành đạt chuẩn (≥ 50%)!'; }
      else { awarded = 0; reason = 'Cần đạt tối thiểu 50% để nhận Sao Nỗ Lực.'; }
    } else if (newScorePct > prev) {
      const diff = newScorePct - prev;
      if (diff >= 25 || newScorePct === 100) { awarded = 3; reason = `Bứt phá ngoạn mục (+${diff}% so với kỷ lục ${prev}%)!`; }
      else if (diff >= 10) { awarded = 2; reason = `Tiến bộ vững vàng (+${diff}% so với ${prev}%)!`; }
      else { awarded = 1; reason = `Cải thiện thành tích (${prev}% → ${newScorePct}%)!`; }
    } else {
      awarded = 0;
      reason = `Điểm hiện tại (${newScorePct}%) chưa vượt kỷ lục cũ (${prev}%). Cố gắng lần sau nhé!`;
    }

    if (prev === undefined || newScorePct > prev) store.bestScores[activityId] = newScorePct;

    const session = getSession();
    const u = store.users.find(x => x.id === (session?.id || 'u-sv1'));
    if (u && awarded > 0) {
      u.stars = (u.stars || 0) + awarded;
      u.weeklyStars = (u.weeklyStars || 0) + awarded;
      if (session && session.id === u.id) setSession(u);
    }
    store.progressLogs = store.progressLogs || [];
    store.progressLogs.unshift({
      id: 'pl-' + Date.now(),
      userId: u?.id || 'u-sv1',
      activity: `${activityId} (${newScorePct}%)`,
      starsEarned: awarded,
      createdAt: new Date().toISOString()
    });
    saveStore(store);
    return { awarded, reason };
  }

  /* Speech Synthesis Helper */
  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }

  /* Apple Scroll Reveal + Interactive Cursor Spotlight + Button Ripple */
  let __motionBound = false;
  function initReveal() {
    const els = document.querySelectorAll('[data-reveal]');
    if (els.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            en.target.classList.add('revealed');
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.08 });
      els.forEach(el => io.observe(el));
    }

    if (__motionBound) return;
    __motionBound = true;

    // 1. Passive radial spotlight following cursor across cards
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest && e.target.closest('.card-hover, .stat-card, .exam-card, .station');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    }, { passive: true });

    // 2. Tactile click ripple on primary & gold buttons + spin animation on theme toggle
    document.addEventListener('click', (e) => {
      const themeBtn = e.target.closest && e.target.closest('[data-theme-toggle]');
      if (themeBtn) {
        themeBtn.classList.remove('spin-once');
        void themeBtn.offsetWidth;
        themeBtn.classList.add('spin-once');
      }
      const btn = e.target.closest && e.target.closest('.btn-primary, .btn-gold');
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const span = document.createElement('span');
      span.className = 'lf-ripple';
      span.style.width = span.style.height = size + 'px';
      span.style.left = (e.clientX - rect.left - size / 2) + 'px';
      span.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(span);
      setTimeout(() => span.remove(), 560);
    });
  }

  const LOGO_SVG = `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12.5C6.2 10.2 8.8 10.2 11 12.5C13.2 14.8 15.8 14.8 18 12.5L20 10.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M4 17C6.2 14.7 8.8 14.7 11 17C13.2 19.3 15.8 19.3 18 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.72"/>
      <circle cx="19" cy="6.5" r="2.2" fill="#FBBF24"/>
    </svg>`;

  const MENUS = {
    student: [
      { label: 'Tổng quan & 8 Trạm', href: 'student-dashboard.html', icon: '🏠' },
      { label: 'Kiến thức nền tảng', href: 'student-foundations.html', icon: '🧱', pill: 'NEW' },
      { label: 'Flashcard & Game', href: 'student-flashcard.html', icon: '🃏', pill: 'OPEN' },
      { label: 'Luyện nghe', href: 'student-listening.html', icon: '🎧' },
      { label: 'Luyện Reading', href: 'student-reading.html', icon: '📖' },
      { label: 'Học cùng AI Coach', href: 'student-ai-coach.html', icon: '🎙️', pill: 'AI', ai: true },
      { label: 'Bản đồ Điểm mù', href: 'student-blindspot.html', icon: '🧭', pill: 'AI', ai: true },
      { label: 'Quiz & Kho đề', href: 'student-quiz.html', icon: '📝' },
      { label: 'Nộp Bài Nói/Viết', href: 'student-submission.html', icon: '🎤' },
      { label: 'Đua Top Sao', href: 'student-leaderboard.html', icon: '🏆', pill: 'TOP' },
      { label: 'Cộng đồng & Trao đổi', href: 'student-community.html', icon: '💬', pill: 'CHAT' },
      { label: 'Nguồn tài liệu', href: 'student-resources.html', icon: '📚', pill: 'OER' }
    ],
    teacher: [
      {
        group: 'Quản lý lớp học',
        items: [
          { label: 'Tổng quan & Daily Tasks', href: 'teacher-dashboard.html', icon: '📊' },
          { label: 'Hồ sơ Tiến độ Lớp', href: 'teacher-class-roster.html', icon: '👥' }
        ]
      },
      {
        group: 'Học liệu & Giao bài',
        items: [
          { label: 'Ngân hàng Từ & Đề thi', href: 'teacher-vocab.html', icon: '📚' },
          { label: 'Dựng Bài Nghe & Quiz', href: 'teacher-build-audio.html', icon: '🎧' },
          { label: 'Upload Đề & Giao Bài', href: 'teacher-upload-exam.html', icon: '📤' }
        ]
      },
      {
        group: 'Chấm bài & AI Insight',
        items: [
          { label: 'Chấm Bài & Nhận xét', href: 'teacher-grading.html', icon: '✅', pill: '12' },
          { label: 'Điểm mù & AI Insight', href: 'teacher-blindspot.html', icon: '🧭', pill: 'AI', ai: true }
        ]
      },
      {
        group: 'Tương tác',
        items: [
          { label: 'Chat SV & Đồng nghiệp', href: 'teacher-chat.html', icon: '💬', pill: 'CHAT' },
          { label: 'Feedback & Báo Admin', href: 'teacher-feedback.html', icon: '📩', pill: '3' }
        ]
      }
    ],
    admin: [
      { label: 'Dashboard Quản trị', href: 'admin-dashboard.html', icon: '🛡️' },
      { label: 'Quản lý Tài khoản', href: 'admin-users.html', icon: '👥' },
      { label: 'Giám sát Gian lận', href: 'admin-anticheat.html', icon: '🚨', pill: 'NEW' },
      { label: 'Kho Công khai & Cấu hình', href: 'admin-config.html', icon: '⚙️', pill: '4 TAB' },
      { label: 'Kiểm soát AI & Chatbot', href: 'admin-ai-control.html', icon: '🤖', pill: 'AI', ai: true },
      { label: 'Quản lý Giao diện', href: 'admin-appearance.html', icon: '🎨', pill: 'UI' },
      { label: 'Xử lý Feedback & Báo cáo', href: 'admin-feedback.html', icon: '📩', pill: '3' },
      { label: 'Trung tâm Thông báo', href: 'notifications.html', icon: '🔔' }
    ]
  };

  const TEACHER_CLASS_KEY = 'lf_teacher_selected_class';
  function buildClassProfile(code, name, level, opts) {
    return {
      code,
      label: `Lớp ${code} (52 SV)`,
      shortLabel: `Lớp ${code}`,
      badgeCode: code,
      copyCode: code,
      studentLabel: `Sĩ số lớp ${code}`,
      studentCount: 52,
      streak: opts.streak,
      pendingGrading: opts.pendingGrading,
      urgentSupport: opts.urgentSupport,
      weekTrend: opts.weekTrend,
      avgCompletion: opts.avgCompletion,
      avgCompletionSub: opts.avgCompletionSub,
      dailyStudy: opts.dailyStudy,
      dailyStudySub: opts.dailyStudySub,
      avgHours: opts.avgHours,
      avgHoursSub: `Mục tiêu CEFR ${level}`,
      weekly: opts.weekly,
      tasks: [
        { text: `Duyệt 15 từ vựng trọng tâm cho lớp ${code} (${level})`, done: true },
        { text: `Gửi nhắc nhở ${opts.urgentSupport} SV lớp ${code} nguy cơ mất Streak`, done: true },
        { text: `Chấm ${opts.pendingGrading} bài Speaking & Writing lớp ${code}`, done: false, href: 'teacher-grading.html', cta: 'Chấm ngay →', color: 'var(--brand-teal)' },
        { text: `Rà soát điểm mù kiến thức nổi bật lớp ${code}`, done: false, href: 'teacher-blindspot.html', cta: 'Mở →', color: 'var(--quiz-indigo)' }
      ],
      blindSpots: opts.blindSpots
    };
  }

  const TEACHER_CLASSES = {
    ALL: {
      code: 'ALL',
      label: 'Tất cả 5 lớp (260 SV)',
      shortLabel: 'Tất cả 5 lớp',
      badgeCode: 'LOP01 – LOP05',
      copyCode: 'LOP01',
      studentLabel: 'Tổng sinh viên 5 lớp',
      studentCount: 260,
      streak: 18,
      pendingGrading: 24,
      urgentSupport: 11,
      weekTrend: '+13% so với tuần trước',
      avgCompletion: '88%',
      avgCompletionSub: '229/260 SV nộp đúng hạn',
      dailyStudy: '91%',
      dailyStudySub: '+5% so với Tuần 5',
      avgHours: '4.6 giờ/tuần',
      avgHoursSub: 'Đạt chuẩn CEFR toàn khóa',
      weekly: [
        { label: 'Tuần 1', hw: 65, study: 72 },
        { label: 'Tuần 2', hw: 71, study: 76 },
        { label: 'Tuần 3', hw: 77, study: 82 },
        { label: 'Tuần 4', hw: 75, study: 80 },
        { label: 'Tuần 5', hw: 84, study: 88 },
        { label: 'Tuần 6', hw: 88, study: 91, latest: true }
      ],
      tasks: [
        { text: 'Duyệt bộ từ vựng CEFR cho cả 5 lớp LOP01–LOP05', done: true },
        { text: 'Gửi nhắc nhở nhóm 11 SV nguy cơ mất Streak', done: true },
        { text: 'Chấm 24 bài Speaking & Writing chờ duyệt (5 lớp)', done: false, href: 'teacher-grading.html', cta: 'Chấm ngay →', color: 'var(--brand-teal)' },
        { text: 'Xem lại 3 điểm mù kiến thức nổi bật toàn khóa', done: false, href: 'teacher-blindspot.html#insight', cta: 'Mở →', color: 'var(--quiz-indigo)' }
      ],
      blindSpots: [
        { id: 'bs-c3', topic: 'Câu điều kiện loại 3', shortTopic: 'ĐK loại 3', category: 'Ngữ pháp B1', weakPct: 62, weakCount: 161, total: 260, detail: '161/260 SV nhầm cấu trúc had + V3 và would have + V3.', cta: '⚡ Bơm Mini-Test 3 phút', toastMsg: '⚡ Đã bơm Mini-Test Câu điều kiện loại 3 tới 161 SV (5 lớp)!' },
        { id: 'bs-link', topic: 'Nghe nối âm phụ âm–nguyên âm', shortTopic: 'Nghe nối âm', category: 'Listening B1', weakPct: 56, weakCount: 146, total: 260, detail: '146/260 SV bị lỡ từ khóa khi tốc độ đọc 1.0x.', cta: '🎧 Gửi Audio 0.75x bổ trợ', toastMsg: '🎧 Đã gửi Audio chậm 0.75x tới 146 SV (5 lớp)!' },
        { id: 'bs-ed', topic: 'Phát âm âm đuôi /ed/ và /s/', shortTopic: 'Đuôi /ed/, /s/', category: 'Speaking IPA', weakPct: 49, weakCount: 127, total: 260, detail: '127/260 SV thường bỏ sót âm cuối khi nói tự nhiên.', cta: '🎙️ Giao bài AI Speaking', toastMsg: '🎙️ Đã giao bài luyện AI Speaking tới 127 SV!' },
        { id: 'bs-pp', topic: 'Hiện tại hoàn thành vs. Quá khứ đơn', shortTopic: 'HTHT vs QKĐ', category: 'Ngữ pháp B1', weakPct: 44, weakCount: 114, total: 260, detail: '114/260 SV nhầm lẫn giữa since/for và mốc thời gian quá khứ.', cta: '📝 Giao Mini-Quiz 5 câu', toastMsg: '📝 Đã giao Mini-Quiz phân biệt thì tới 114 SV!' },
        { id: 'bs-con', topic: 'Liên từ nhượng bộ (Although/Despite)', shortTopic: 'Although/Despite', category: 'Writing B2', weakPct: 37, weakCount: 96, total: 260, detail: '96/260 SV hay viết thừa "but" hoặc nhầm "despite of".', cta: '🧱 Gửi bài Kiến thức nền tảng', toastMsg: '🧱 Đã gửi bài Unit 113 tới 96 SV!' },
        { id: 'bs-str', topic: 'Trọng âm từ 3 âm tiết (-tion/-sion)', shortTopic: 'Trọng âm 3 âm', category: 'Pronunciation', weakPct: 29, weakCount: 75, total: 260, detail: '75/260 SV nhấn sai trọng âm từ học thuật dài.', cta: '🔊 Gửi bộ thẻ phát âm', toastMsg: '🔊 Đã gửi bộ thẻ trọng âm tới 75 SV!' }
      ]
    },
    LOP01: buildClassProfile('LOP01', 'Tiếng Anh Nền tảng & Giao tiếp', 'A1-A2', {
      streak: 18, pendingGrading: 7, urgentSupport: 3, weekTrend: '+14% so với tuần trước',
      avgCompletion: '89%', avgCompletionSub: '46/52 SV nộp đúng hạn', dailyStudy: '92%', dailyStudySub: '+6% so với Tuần 5', avgHours: '4.8 giờ/tuần',
      weekly: [{ label: 'Tuần 1', hw: 62, study: 70 }, { label: 'Tuần 2', hw: 68, study: 74 }, { label: 'Tuần 3', hw: 75, study: 80 }, { label: 'Tuần 4', hw: 71, study: 78 }, { label: 'Tuần 5', hw: 82, study: 86 }, { label: 'Tuần 6', hw: 89, study: 92, latest: true }],
      blindSpots: [
        { id: 'bs-ed', topic: 'Phát âm âm đuôi /ed/ và /s/', shortTopic: 'Đuôi /ed/, /s/', category: 'Speaking IPA', weakPct: 65, weakCount: 34, total: 52, detail: '34/52 SV lớp LOP01 cần luyện thêm phát âm đuôi trên AI Coach.', cta: '🎙️ Giao bài AI Speaking', toastMsg: '🎙️ Đã giao bài AI Speaking tới 34 SV lớp LOP01!' },
        { id: 'bs-pp', topic: 'Hiện tại hoàn thành vs. Quá khứ đơn', shortTopic: 'HTHT vs QKĐ', category: 'Ngữ pháp A2-B1', weakPct: 58, weakCount: 30, total: 52, detail: '30/52 SV còn nhầm since/for với mốc quá khứ.', cta: '📝 Giao Mini-Quiz', toastMsg: '📝 Đã giao Mini-Quiz tới 30 SV lớp LOP01!' },
        { id: 'bs-link', topic: 'Nghe nối âm phụ âm–nguyên âm', shortTopic: 'Nghe nối âm', category: 'Listening A2', weakPct: 52, weakCount: 27, total: 52, detail: '27/52 SV lớp LOP01 gặp khó ở hội thoại tốc độ chuẩn.', cta: '🎧 Gửi Audio 0.75x', toastMsg: '🎧 Đã gửi Audio 0.75x tới 27 SV lớp LOP01!' },
        { id: 'bs-c3', topic: 'Câu điều kiện loại 3', shortTopic: 'ĐK loại 3', category: 'Ngữ pháp B1', weakPct: 44, weakCount: 23, total: 52, detail: '23/52 SV nhầm cấu trúc had + V3 và would have + V3.', cta: '⚡ Bơm Mini-Test 3 phút', toastMsg: '⚡ Đã bơm Mini-Test tới 23 SV lớp LOP01!' },
        { id: 'bs-con', topic: 'Liên từ nhượng bộ (Although/Despite)', shortTopic: 'Although/Despite', category: 'Writing', weakPct: 35, weakCount: 18, total: 52, detail: '18/52 SV hay viết thừa "but" sau Although.', cta: '🧱 Gửi bài nền tảng', toastMsg: '🧱 Đã gửi bài nền tảng tới 18 SV lớp LOP01!' },
        { id: 'bs-str', topic: 'Trọng âm từ 3 âm tiết (-tion/-sion)', shortTopic: 'Trọng âm 3 âm', category: 'Pronunciation', weakPct: 27, weakCount: 14, total: 52, detail: '14/52 SV cần luyện thêm trọng âm từ dài.', cta: '🔊 Gửi bộ thẻ IPA', toastMsg: '🔊 Đã gửi bộ thẻ IPA tới 14 SV lớp LOP01!' }
      ]
    }),
    LOP02: buildClassProfile('LOP02', 'Tiếng Anh Học thuật Trung cấp', 'B1', {
      streak: 16, pendingGrading: 5, urgentSupport: 2, weekTrend: '+11% so với tuần trước',
      avgCompletion: '86%', avgCompletionSub: '45/52 SV nộp đúng hạn', dailyStudy: '90%', dailyStudySub: '+4% so với Tuần 5', avgHours: '4.5 giờ/tuần',
      weekly: [{ label: 'Tuần 1', hw: 64, study: 71 }, { label: 'Tuần 2', hw: 70, study: 75 }, { label: 'Tuần 3', hw: 76, study: 81 }, { label: 'Tuần 4', hw: 74, study: 79 }, { label: 'Tuần 5', hw: 83, study: 87 }, { label: 'Tuần 6', hw: 86, study: 90, latest: true }],
      blindSpots: [
        { id: 'bs-link', topic: 'Nghe nối âm phụ âm–nguyên âm', shortTopic: 'Nghe nối âm', category: 'Listening B1', weakPct: 67, weakCount: 35, total: 52, detail: '35/52 SV lớp LOP02 vướng nối âm tốc độ tự nhiên.', cta: '🎧 Gửi Audio 0.75x ngay', toastMsg: '🎧 Đã gửi Audio 0.75x tới 35 SV lớp LOP02!' },
        { id: 'bs-c3', topic: 'Câu điều kiện loại 3', shortTopic: 'ĐK loại 3', category: 'Ngữ pháp B1', weakPct: 60, weakCount: 31, total: 52, detail: '31/52 SV nhầm mệnh đề điều kiện quá khứ.', cta: '⚡ Bơm Mini-Test 3 phút', toastMsg: '⚡ Đã bơm Mini-Test tới 31 SV lớp LOP02!' },
        { id: 'bs-pp', topic: 'Hiện tại hoàn thành vs. Quá khứ đơn', shortTopic: 'HTHT vs QKĐ', category: 'Ngữ pháp B1', weakPct: 48, weakCount: 25, total: 52, detail: '25/52 SV nhầm thì khi có mốc thời gian.', cta: '📝 Giao Mini-Quiz', toastMsg: '📝 Đã giao Mini-Quiz tới 25 SV lớp LOP02!' },
        { id: 'bs-ed', topic: 'Phát âm âm đuôi /ed/ và /s/', shortTopic: 'Đuôi /ed/, /s/', category: 'Speaking IPA', weakPct: 44, weakCount: 23, total: 52, detail: '23/52 SV cần luyện phát âm đuôi trên AI Coach.', cta: '🎙️ Giao bài AI Speaking', toastMsg: '🎙️ Đã giao bài AI Speaking tới 23 SV lớp LOP02!' },
        { id: 'bs-con', topic: 'Liên từ nhượng bộ (Although/Despite)', shortTopic: 'Although/Despite', category: 'Writing B1', weakPct: 38, weakCount: 20, total: 52, detail: '20/52 SV viết sai cấu trúc sau Despite.', cta: '🧱 Gửi bài nền tảng', toastMsg: '🧱 Đã gửi bài nền tảng tới 20 SV lớp LOP02!' },
        { id: 'bs-str', topic: 'Trọng âm từ 3 âm tiết (-tion/-sion)', shortTopic: 'Trọng âm 3 âm', category: 'Pronunciation', weakPct: 31, weakCount: 16, total: 52, detail: '16/52 SV nhấn nhầm trọng âm từ học thuật.', cta: '🔊 Gửi bộ thẻ IPA', toastMsg: '🔊 Đã gửi bộ thẻ IPA tới 16 SV lớp LOP02!' }
      ]
    }),
    LOP03: buildClassProfile('LOP03', 'Tiếng Anh CNTT & Thuyết trình', 'B1', {
      streak: 15, pendingGrading: 4, urgentSupport: 2, weekTrend: '+12% so với tuần trước',
      avgCompletion: '87%', avgCompletionSub: '45/52 SV nộp đúng hạn', dailyStudy: '89%', dailyStudySub: '+5% so với Tuần 5', avgHours: '4.6 giờ/tuần',
      weekly: [{ label: 'Tuần 1', hw: 63, study: 70 }, { label: 'Tuần 2', hw: 69, study: 74 }, { label: 'Tuần 3', hw: 74, study: 80 }, { label: 'Tuần 4', hw: 75, study: 81 }, { label: 'Tuần 5', hw: 82, study: 86 }, { label: 'Tuần 6', hw: 87, study: 89, latest: true }],
      blindSpots: [
        { id: 'bs-c3', topic: 'Câu điều kiện loại 3', shortTopic: 'ĐK loại 3', category: 'Ngữ pháp B1', weakPct: 63, weakCount: 33, total: 52, detail: '33/52 SV lớp LOP03 nhầm cấu trúc giả định quá khứ.', cta: '⚡ Bơm Mini-Test 3 phút', toastMsg: '⚡ Đã bơm Mini-Test tới 33 SV lớp LOP03!' },
        { id: 'bs-str', topic: 'Trọng âm từ 3 âm tiết (-tion/-sion)', shortTopic: 'Trọng âm 3 âm', category: 'Pronunciation', weakPct: 54, weakCount: 28, total: 52, detail: '28/52 SV nhấn sai trọng âm từ chuyên ngành CNTT.', cta: '🔊 Gửi bộ thẻ IPA', toastMsg: '🔊 Đã gửi bộ thẻ IPA tới 28 SV lớp LOP03!' },
        { id: 'bs-link', topic: 'Nghe nối âm phụ âm–nguyên âm', shortTopic: 'Nghe nối âm', category: 'Listening B1', weakPct: 50, weakCount: 26, total: 52, detail: '26/52 SV bỏ sót từ khóa trong Daily Standup.', cta: '🎧 Gửi Audio 0.75x', toastMsg: '🎧 Đã gửi Audio 0.75x tới 26 SV lớp LOP03!' },
        { id: 'bs-ed', topic: 'Phát âm âm đuôi /ed/ và /s/', shortTopic: 'Đuôi /ed/, /s/', category: 'Speaking IPA', weakPct: 42, weakCount: 22, total: 52, detail: '22/52 SV bỏ sót âm cuối khi thuyết trình.', cta: '🎙️ Giao bài AI Speaking', toastMsg: '🎙️ Đã giao bài AI Speaking tới 22 SV lớp LOP03!' },
        { id: 'bs-pp', topic: 'Hiện tại hoàn thành vs. Quá khứ đơn', shortTopic: 'HTHT vs QKĐ', category: 'Ngữ pháp B1', weakPct: 37, weakCount: 19, total: 52, detail: '19/52 SV nhầm khi mô tả tiến độ dự án.', cta: '📝 Giao Mini-Quiz', toastMsg: '📝 Đã giao Mini-Quiz tới 19 SV lớp LOP03!' },
        { id: 'bs-con', topic: 'Liên từ nhượng bộ (Although/Despite)', shortTopic: 'Although/Despite', category: 'Writing', weakPct: 31, weakCount: 16, total: 52, detail: '16/52 SV cần luyện thêm liên từ tương phản.', cta: '🧱 Gửi bài nền tảng', toastMsg: '🧱 Đã gửi bài nền tảng tới 16 SV lớp LOP03!' }
      ]
    }),
    LOP04: buildClassProfile('LOP04', 'Tiếng Anh Trung cao cấp B2', 'B2', {
      streak: 19, pendingGrading: 4, urgentSupport: 2, weekTrend: '+15% so với tuần trước',
      avgCompletion: '90%', avgCompletionSub: '47/52 SV nộp đúng hạn', dailyStudy: '93%', dailyStudySub: '+6% so với Tuần 5', avgHours: '4.9 giờ/tuần',
      weekly: [{ label: 'Tuần 1', hw: 68, study: 74 }, { label: 'Tuần 2', hw: 74, study: 79 }, { label: 'Tuần 3', hw: 79, study: 84 }, { label: 'Tuần 4', hw: 78, study: 83 }, { label: 'Tuần 5', hw: 86, study: 90 }, { label: 'Tuần 6', hw: 90, study: 93, latest: true }],
      blindSpots: [
        { id: 'bs-con', topic: 'Liên từ nhượng bộ (Although/Despite)', shortTopic: 'Although/Despite', category: 'Writing B2', weakPct: 58, weakCount: 30, total: 52, detail: '30/52 SV lớp LOP04 cần chuẩn hóa câu phức học thuật.', cta: '🧱 Gửi bài nền tảng', toastMsg: '🧱 Đã gửi bài nền tảng tới 30 SV lớp LOP04!' },
        { id: 'bs-c3', topic: 'Câu điều kiện loại 3', shortTopic: 'ĐK loại 3', category: 'Ngữ pháp B2', weakPct: 52, weakCount: 27, total: 52, detail: '27/52 SV hay nhầm đảo ngữ điều kiện.', cta: '⚡ Bơm Mini-Test 3 phút', toastMsg: '⚡ Đã bơm Mini-Test tới 27 SV lớp LOP04!' },
        { id: 'bs-link', topic: 'Nghe nối âm phụ âm–nguyên âm', shortTopic: 'Nghe nối âm', category: 'Listening B2', weakPct: 46, weakCount: 24, total: 52, detail: '24/52 SV vướng paraphrase trong podcast B2.', cta: '🎧 Gửi Audio 0.75x', toastMsg: '🎧 Đã gửi Audio 0.75x tới 24 SV lớp LOP04!' },
        { id: 'bs-ed', topic: 'Phát âm âm đuôi /ed/ và /s/', shortTopic: 'Đuôi /ed/, /s/', category: 'Speaking IPA', weakPct: 38, weakCount: 20, total: 52, detail: '20/52 SV cần chú ý âm cuối khi nói nhanh.', cta: '🎙️ Giao bài AI Speaking', toastMsg: '🎙️ Đã giao bài AI Speaking tới 20 SV lớp LOP04!' },
        { id: 'bs-pp', topic: 'Hiện tại hoàn thành vs. Quá khứ đơn', shortTopic: 'HTHT vs QKĐ', category: 'Ngữ pháp', weakPct: 33, weakCount: 17, total: 52, detail: '17/52 SV còn nhầm ngữ cảnh thời gian.', cta: '📝 Giao Mini-Quiz', toastMsg: '📝 Đã giao Mini-Quiz tới 17 SV lớp LOP04!' },
        { id: 'bs-str', topic: 'Trọng âm từ 3 âm tiết (-tion/-sion)', shortTopic: 'Trọng âm 3 âm', category: 'Pronunciation', weakPct: 25, weakCount: 13, total: 52, detail: '13/52 SV cần ôn trọng âm danh từ học thuật.', cta: '🔊 Gửi bộ thẻ IPA', toastMsg: '🔊 Đã gửi bộ thẻ IPA tới 13 SV lớp LOP04!' }
      ]
    }),
    LOP05: buildClassProfile('LOP05', 'Tiếng Anh Học thuật Nâng cao C1', 'C1', {
      streak: 21, pendingGrading: 4, urgentSupport: 2, weekTrend: '+16% so với tuần trước',
      avgCompletion: '92%', avgCompletionSub: '48/52 SV nộp đúng hạn', dailyStudy: '94%', dailyStudySub: '+5% so với Tuần 5', avgHours: '5.1 giờ/tuần',
      weekly: [{ label: 'Tuần 1', hw: 70, study: 76 }, { label: 'Tuần 2', hw: 76, study: 81 }, { label: 'Tuần 3', hw: 81, study: 86 }, { label: 'Tuần 4', hw: 80, study: 85 }, { label: 'Tuần 5', hw: 88, study: 91 }, { label: 'Tuần 6', hw: 92, study: 94, latest: true }],
      blindSpots: [
        { id: 'bs-con', topic: 'Liên từ nhượng bộ & Đảo ngữ C1', shortTopic: 'Đảo ngữ C1', category: 'Writing C1', weakPct: 50, weakCount: 26, total: 52, detail: '26/52 SV lớp LOP05 cần luyện viết Proposal & đảo ngữ C1.', cta: '🧱 Gửi bài nền tảng', toastMsg: '🧱 Đã gửi bài nền tảng tới 26 SV lớp LOP05!' },
        { id: 'bs-link', topic: 'Nghe bài giảng học thuật C1', shortTopic: 'Listening C1', weakPct: 44, weakCount: 23, total: 52, detail: '23/52 SV cần luyện bắt hàm ý tranh biện.', cta: '🎧 Gửi Audio 0.75x', toastMsg: '🎧 Đã gửi Audio 0.75x tới 23 SV lớp LOP05!' },
        { id: 'bs-c3', topic: 'Câu điều kiện hỗn hợp & Đảo ngữ', shortTopic: 'ĐK hỗn hợp', category: 'Ngữ pháp C1', weakPct: 38, weakCount: 20, total: 52, detail: '20/52 SV nhầm dạng Were...to / Had...', cta: '⚡ Bơm Mini-Test 3 phút', toastMsg: '⚡ Đã bơm Mini-Test tới 20 SV lớp LOP05!' },
        { id: 'bs-ed', topic: 'Ngữ điệu & Trọng âm câu C1', shortTopic: 'Ngữ điệu C1', category: 'Speaking C1', weakPct: 33, weakCount: 17, total: 52, detail: '17/52 SV cần luyện hedging & trọng âm nhấn.', cta: '🎙️ Giao bài AI Speaking', toastMsg: '🎙️ Đã giao bài AI Speaking tới 17 SV lớp LOP05!' },
        { id: 'bs-pp', topic: 'Sự hòa hợp thì trong bài luận', shortTopic: 'Hòa hợp thì', category: 'Writing C1', weakPct: 27, weakCount: 14, total: 52, detail: '14/52 SV cần rà soát tính nhất quán thì.', cta: '📝 Giao Mini-Quiz', toastMsg: '📝 Đã giao Mini-Quiz tới 14 SV lớp LOP05!' },
        { id: 'bs-str', topic: 'Trọng âm từ học thuật đa âm tiết', shortTopic: 'Trọng âm C1', category: 'Pronunciation', weakPct: 21, weakCount: 11, total: 52, detail: '11/52 SV cần ôn trọng âm từ C1.', cta: '🔊 Gửi bộ thẻ IPA', toastMsg: '🔊 Đã gửi bộ thẻ IPA tới 11 SV lớp LOP05!' }
      ]
    })
  };

  function getSelectedTeacherClass() {
    const saved = localStorage.getItem(TEACHER_CLASS_KEY);
    if (saved && TEACHER_CLASSES[saved]) return saved;
    const activeTeacher = getActiveUser('teacher');
    const defaultCode = (activeTeacher && activeTeacher.classCode && TEACHER_CLASSES[activeTeacher.classCode])
      ? activeTeacher.classCode
      : 'LOP01';
    localStorage.setItem(TEACHER_CLASS_KEY, defaultCode);
    return defaultCode;
  }

  function setSelectedTeacherClass(code) {
    const valid = TEACHER_CLASSES[code] ? code : 'LOP01';
    localStorage.setItem(TEACHER_CLASS_KEY, valid);
    const chip = document.getElementById('sidebar-role-label');
    if (chip) {
      chip.textContent = valid === 'ALL' ? 'GIẢNG VIÊN • TẤT CẢ 5 LỚP' : `GIẢNG VIÊN • ${valid}`;
    }
    const rightPanelEl = document.getElementById('app-right-panel');
    if (rightPanelEl) {
      const store = getStore();
      const user = getActiveUser('teacher');
      rightPanelEl.innerHTML = renderRightPanel('teacher', user, store);
    }
    window.dispatchEvent(new CustomEvent('lf:teacher-class-change', {
      detail: { classCode: valid, data: TEACHER_CLASSES[valid] }
    }));
    return TEACHER_CLASSES[valid];
  }

  function renderNavItems(items, active) {
    if (!Array.isArray(items) || !items.length) return '';
    if (items[0] && items[0].group) {
      return items.map(grp => `
        <div class="sidebar-group">
          <div class="sidebar-group-label">${grp.group}</div>
          ${grp.items.map(it => `
            <a class="nav-item ${active === it.href ? 'active' : ''}" href="${it.href}">
              <span class="nav-item-left"><span>${it.icon}</span><span>${it.label}</span></span>
              ${it.pill ? `<span class="nav-pill ${it.ai ? 'ai' : ''}">${it.pill}</span>` : ''}
            </a>
          `).join('')}
        </div>
      `).join('');
    }
    return items.map(it => `
      <a class="nav-item ${active === it.href ? 'active' : ''}" href="${it.href}">
        <span class="nav-item-left"><span>${it.icon}</span><span>${it.label}</span></span>
        ${it.pill ? `<span class="nav-pill ${it.ai ? 'ai' : ''}">${it.pill}</span>` : ''}
      </a>
    `).join('');
  }

  function getSystemConfig() {
    const store = getStore();
    return store.systemConfig || JSON.parse(JSON.stringify(DEFAULT_DB.systemConfig));
  }

  function saveSystemConfig(nextConfig) {
    const store = getStore();
    store.systemConfig = nextConfig;
    saveStore(store);
    applySystemAppearance();
    return nextConfig;
  }

  function applySystemAppearance() {
    const cfg = getSystemConfig();
    const ap = cfg.appearance || {};
    if (ap.accentColor) {
      document.documentElement.style.setProperty('--brand-teal', ap.accentColor);
    }
    if (ap.brandSlogan) {
      document.querySelectorAll('.brand-text small').forEach(el => {
        if (el.textContent === 'ENGLISH LEARNING' || el.dataset.lfSlogan) {
          el.textContent = ap.brandSlogan;
          el.dataset.lfSlogan = '1';
        }
      });
    }
    const existingMaint = document.getElementById('lf-maintenance-banner');
    if (ap.widgets && ap.widgets.maintenanceMode) {
      if (!existingMaint) {
        const host = document.querySelector('.page-content') || document.querySelector('main');
        if (host) {
          const bar = document.createElement('div');
          bar.id = 'lf-maintenance-banner';
          bar.style.cssText = 'padding:12px 16px;border-radius:12px;background:var(--effort-gold-bg);border:1px solid rgba(245,158,11,.4);color:var(--effort-gold-text);font-size:13.5px;font-weight:700;display:flex;align-items:center;gap:10px;';
          bar.innerHTML = `<span>🛠️</span><span>${ap.maintenanceMessage || 'Hệ thống đang bảo trì nâng cấp.'}</span>`;
          host.prepend(bar);
        }
      }
    } else if (existingMaint) {
      existingMaint.remove();
    }
  }

  function renderRightPanel(role, user, store) {
    const apWidgets = (store.systemConfig && store.systemConfig.appearance && store.systemConfig.appearance.widgets) || { leaderboard: true, streak: true };
    const initials = user.name.split(' ').slice(-2).map(w => w[0]).join('').toUpperCase();

    if (role === 'teacher') {
      const selectedCls = getSelectedTeacherClass();
      const clsData = TEACHER_CLASSES[selectedCls] || TEACHER_CLASSES.ALL;
      const topBlind = [...(clsData.blindSpots || [])].sort((a, b) => b.weakPct - a.weakPct)[0];

      const allSubs = Array.isArray(store.submissions) ? store.submissions : [];
      const classSubs = allSubs.filter(s => s.status !== 'ai-graded' && (selectedCls === 'ALL' || !s.classCode || s.classCode === selectedCls || s.classCode === 'LF-67TTNT1'));
      const gradedCount = classSubs.filter(s => s.status === 'graded').length;
      const pendingLocal = classSubs.filter(s => s.status !== 'graded').length;
      const totalQueue = classSubs.length;
      const gradedPct = totalQueue ? Math.round((gradedCount / totalQueue) * 100) : 100;

      const classStudents = (store.users || [])
        .filter(u => u.role === 'student' && (selectedCls === 'ALL' || u.classCode === selectedCls))
        .sort((a, b) => (b.weeklyStars || b.stars || 0) - (a.weeklyStars || a.stars || 0))
        .slice(0, 3);
      const fallbackStudents = classStudents.length
        ? classStudents
        : (store.users || []).filter(u => u.role === 'student').sort((a, b) => (b.weeklyStars || 0) - (a.weeklyStars || 0)).slice(0, 3);

      const onGradingPage = location.pathname.includes('teacher-grading.html');

      return `
        <div class="card" style="padding:16px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <div style="width:40px;height:40px;border-radius:12px;background:var(--flow-gradient);color:#fff;display:grid;place-items:center;font-weight:800;font-size:13.5px;flex-shrink:0;box-shadow:0 6px 14px rgba(14,124,155,.25);">${initials}</div>
              <div style="min-width:0;">
                <strong style="font-size:13.5px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${user.name}</strong>
                <small style="color:var(--brand-teal);font-size:11.5px;font-weight:700;">${clsData.shortLabel} • ${clsData.studentCount} SV</small>
              </div>
            </div>
            <a href="notifications.html" class="theme-toggle" style="width:32px;height:32px;font-size:14px;flex-shrink:0;" title="Thông báo">🔔</a>
          </div>
          <div style="padding:12px;border-radius:12px;background:linear-gradient(135deg, rgba(13,148,136,.10), rgba(79,70,229,.08));border:1px solid rgba(13,148,136,.24);">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;margin-bottom:6px;">
              <span style="color:var(--text-primary);">✅ Tiến độ chấm bài</span>
              <span style="color:var(--brand-teal);">${gradedCount}/${totalQueue} bài (${gradedPct}%)</span>
            </div>
            <div class="progress" style="height:6px;background:rgba(13,148,136,.16);">
              <div class="progress-bar" style="width:${gradedPct}%;background:var(--brand-teal);"></div>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-top:8px;color:var(--text-secondary);">
              <span>🔥 Streak dạy: <strong style="color:var(--brand-teal);">${clsData.streak} ngày</strong></span>
              <span>📊 Nộp bài: <strong>${clsData.avgCompletion}</strong></span>
            </div>
          </div>
        </div>

        <div class="card" style="padding:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <strong style="font-size:13.5px;">⚡ Việc cần xử lý gấp</strong>
            <span class="badge badge-coral" style="font-size:10.5px;">${clsData.shortLabel}</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <a href="teacher-grading.html" style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 11px;border-radius:11px;background:var(--effort-gold-bg);border:1px solid rgba(245,158,11,.28);font-size:12.5px;transition:transform .15s ease;">
              <div>
                <strong style="display:block;color:var(--effort-gold-text);">🎙️ Chấm Nói / Viết AI</strong>
                <small style="color:var(--text-secondary);font-size:11px;">${pendingLocal > 0 ? `${pendingLocal} bài đang chờ trong Studio` : 'Đã chấm xong hàng đợi!'}</small>
              </div>
              <span style="font-weight:800;color:var(--effort-gold-text);">→</span>
            </a>
            ${topBlind ? `
            <a href="teacher-blindspot.html" style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 11px;border-radius:11px;background:var(--alert-coral-bg);border:1px solid rgba(244,63,94,.24);font-size:12.5px;">
              <div style="min-width:0;">
                <strong style="display:block;color:var(--alert-coral);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">🧭 Điểm mù: ${topBlind.shortTopic}</strong>
                <small style="color:var(--text-secondary);font-size:11px;">${topBlind.weakPct}% SV yếu (${topBlind.weakCount}/${topBlind.total} SV)</small>
              </div>
              <span style="font-weight:800;color:var(--alert-coral);">→</span>
            </a>` : ''}
            <a href="teacher-class-roster.html" style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 11px;border-radius:11px;background:var(--bg-surface-2);border:1px solid var(--border-subtle);font-size:12.5px;">
              <div>
                <strong style="display:block;color:var(--text-primary);">🚨 Hỗ trợ SV mất Streak</strong>
                <small style="color:var(--text-muted);font-size:11px;">${clsData.urgentSupport} SV cần nhắc nhở hôm nay</small>
              </div>
              <span style="font-weight:800;color:var(--text-muted);">→</span>
            </a>
          </div>
        </div>

        <div class="card" style="padding:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong style="font-size:13.5px;">🌟 SV Nổi bật ${clsData.shortLabel}</strong>
            <a href="teacher-class-roster.html" style="font-size:12px;color:var(--brand-teal);font-weight:600;">Xem ${clsData.studentCount} SV</a>
          </div>
          <div style="display:flex;flex-direction:column;gap:7px;">
            ${fallbackStudents.map((s, idx) => `
              <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border-radius:10px;background:var(--bg-surface-2);font-size:12px;">
                <div style="min-width:0;">
                  <strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">#${idx + 1} ${s.name}</strong>
                  <div style="font-size:10.5px;color:var(--text-muted);">${s.level || 'B1'} • 🔥 ${s.streak || 0} ngày</div>
                </div>
                <strong style="color:var(--effort-gold-text);white-space:nowrap;">${s.stars || s.weeklyStars || 0} ⭐</strong>
              </div>
            `).join('')}
          </div>
        </div>

        <a href="${onGradingPage ? 'teacher-upload-exam.html' : 'teacher-grading.html'}" class="btn btn-lg" style="background:var(--flow-gradient);color:#fff;width:100%;border-radius:999px;font-size:13.5px;box-shadow:0 8px 20px rgba(13,148,136,.25);">
          ${onGradingPage ? '📤 Giao bài tập mới cho lớp' : '✨ Mở AI Co-Grading Studio'}
        </a>
      `;
    }

    const students = store.users.filter(u => u.role === 'student').sort((a, b) => (b.weeklyStars || 0) - (a.weeklyStars || 0)).slice(0, 3);
    const modeText = role === 'admin'
        ? 'Quản trị Kho Công khai & Hệ thống'
        : (user.classCode ? `SV Lớp ${user.classCode}` : '🌐 Người học Tự do (Kho Công khai)');
    const goalCur = role === 'student' ? Math.min(15, user.weeklyStars || 12) : 15;
    return `
      <div class="card" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:${apWidgets.streak !== false ? '14px' : '0'};">
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:38px;height:38px;border-radius:50%;background:var(--flow-gradient);color:#fff;display:grid;place-items:center;font-weight:800;font-size:13px;">${initials}</div>
            <div><strong style="font-size:13.5px;display:block;">${user.name}</strong><small style="color:var(--text-muted);font-size:11.5px;">${modeText}</small></div>
          </div>
          <a href="notifications.html" class="theme-toggle" style="width:32px;height:32px;font-size:14px;" title="Thông báo">🔔</a>
        </div>
        ${apWidgets.streak !== false ? `
        <div style="padding:12px;border-radius:12px;background:var(--effort-gold-bg);border:1px solid rgba(245,158,11,.25);">
          <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;margin-bottom:6px;">
            <span>Mục tiêu Sao Tuần</span><span style="color:var(--effort-gold-text);">${goalCur} / 15 ⭐</span>
          </div>
          <div class="progress" style="height:6px;background:rgba(245,158,11,.2);"><div class="progress-bar" style="width:${Math.round((goalCur / 15) * 100)}%;background:var(--effort-gold);"></div></div>
          <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-top:8px;color:var(--text-secondary);">
            <span>Tiến bộ: <strong style="color:var(--progress-green);">+25%</strong></span>
            <span>🛡️ ${user.streakShields || 2} Khiên</span>
          </div>
        </div>` : ''}
      </div>
      ${apWidgets.leaderboard !== false ? `
      <div class="card" style="padding:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <strong style="font-size:13.5px;">🏆 Đua Top Vinh Danh</strong>
          <a href="student-leaderboard.html" style="font-size:12px;color:var(--brand-teal);font-weight:600;">Tất cả</a>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${students.map((s, idx) => `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border-radius:10px;background:var(--bg-surface-2);font-size:12.5px;">
              <div><strong>#${idx + 1} ${s.name}</strong><div style="font-size:11px;color:var(--text-muted);">${s.classCode ? '🏫 ' + s.classCode : '🌐 Tự do'} • ${s.level}</div></div>
              <strong style="color:var(--effort-gold-text);">${s.weeklyStars} ⭐</strong>
            </div>
          `).join('')}
        </div>
      </div>` : ''}
      <a href="${role === 'admin' ? 'admin-config.html' : 'student-quiz.html'}" class="btn btn-lg" style="background:#0A2540;color:#fff;width:100%;border-radius:999px;font-size:13.5px;">
        ⚡ ${role === 'admin' ? 'Quản lý Kho Công khai' : 'Làm Quiz +3 Sao ngay'}
      </a>
    `;
  }

  function buildGlobalFooterHtml(prefix = '') {
    const homeHref = prefix ? 'index.html' : '../index.html';
    const p = prefix || '';
    const isJsonServer = window.LinguaFlowAPI && typeof window.LinguaFlowAPI.getMode === 'function' && window.LinguaFlowAPI.getMode() === 'json-server';
    const modeText = isJsonServer ? 'Kết nối JSON Server (localhost:3000)' : 'Chế độ Offline (LocalStorage)';
    return `
      <div class="lf-footer-grid">
        <div>
          <a href="${homeHref}" class="lf-footer-brand">
            <span class="mark">${LOGO_SVG}</span>
            <span>Lingua<em>Flow</em></span>
          </a>
          <p class="lf-footer-desc">
            Hệ thống hỗ trợ giảng dạy và tự học Tiếng Anh chuẩn khung CEFR (A1 – C1) tích hợp kho 3.098 từ vựng Oxford 3000™, phòng luyện 4 kỹ năng, AI Coach 7 bước và Bản đồ điểm mù tương tác thời gian thực.
          </p>
        </div>

        <div class="lf-footer-col">
          <h4>Học tập</h4>
          <ul class="lf-footer-links">
            <li><a href="${p}student-foundations.html">Kiến thức nền tảng (A2–B2)</a></li>
            <li><a href="${p}student-flashcard.html">Flashcard 3D &amp; Game từ vựng</a></li>
            <li><a href="${p}student-listening.html">Luyện Nghe &amp; Transcript</a></li>
            <li><a href="${p}student-reading.html">Phòng Reading &amp; Tra từ</a></li>
            <li><a href="${p}student-quiz.html">Quiz &amp; Kho Đề 4 Kỹ năng</a></li>
          </ul>
        </div>

        <div class="lf-footer-col">
          <h4>Giảng dạy</h4>
          <ul class="lf-footer-links">
            <li><a href="${p}teacher-dashboard.html">Quản trị Lớp học (LOP01–05)</a></li>
            <li><a href="${p}teacher-build-audio.html">Soạn Bài Nghe &amp; Giao Đề</a></li>
            <li><a href="${p}teacher-grading.html">Chấm bài &amp; Nhận xét AI</a></li>
            <li><a href="${p}teacher-blindspot.html">Bản đồ Điểm mù 3D &amp; Insight</a></li>
            <li><a href="${p}teacher-class-roster.html">Thống kê Tiến độ Lớp học</a></li>
          </ul>
        </div>

        <div class="lf-footer-col">
          <h4>Hệ thống</h4>
          <ul class="lf-footer-links">
            <li><a href="${p}admin-dashboard.html">Bảng điều khiển Admin</a></li>
            <li><a href="${p}admin-users.html">Quản lý 316 Người dùng</a></li>
            <li><a href="${p}admin-anticheat.html">Giám sát Gian lận (Anti-Cheat)</a></li>
            <li><a href="${p}notifications.html">Trung tâm Thông báo</a></li>
            <li><a href="${p}settings.html">Cài đặt Hệ thống</a></li>
            <li><a href="${p}profile.html">Hồ sơ Cá nhân</a></li>
          </ul>
        </div>
      </div>
      <div class="lf-footer-bottom">
        <div class="lf-footer-copy">© 2026 LinguaFlow EdTech — Xây dựng bằng HTML5, CSS3, ES6+, SVG &amp; Web Speech API.</div>
        <div class="lf-footer-mode-pill">
          <span class="lf-footer-mode-dot"></span>
          <span class="lf-footer-mode-label">${modeText}</span>
        </div>
      </div>
    `;
  }

  function renderShell({ role = 'student', active = '', pageTitle = '' }) {
    const store = getStore();
    const user = getActiveUser(role);
    const curTheme = localStorage.getItem(CFG.STORAGE_KEYS.THEME) || 'light';

    const sidebarEl = document.getElementById('app-sidebar');
    const topbarEl = document.getElementById('app-topbar');
    const selectedTeacherCls = role === 'teacher' ? getSelectedTeacherClass() : null;
    if (sidebarEl) {
      const roleLabel = role === 'student'
        ? (user.classCode ? `SINH VIÊN • LỚP ${user.classCode}` : 'NGƯỜI HỌC TỰ DO • PUBLIC')
        : role === 'teacher'
          ? (selectedTeacherCls === 'ALL' ? 'GIẢNG VIÊN • TẤT CẢ 5 LỚP' : `GIẢNG VIÊN • ${selectedTeacherCls}`)
          : 'QUẢN TRỊ HỆ THỐNG';
      const items = MENUS[role] || MENUS.student;
      if (role === 'teacher' && Array.isArray(store.submissions) && store.submissions.length) {
        const livePending = store.submissions.filter(s => s.status !== 'graded' && s.status !== 'ai-graded').length;
        items.forEach(g => (g.items || []).forEach(it => {
          if (it.href === 'teacher-grading.html') it.pill = livePending > 0 ? String(livePending) : '✓';
        }));
      }
      const isGrouped = Boolean(items[0] && items[0].group);

      sidebarEl.innerHTML = `
        <a class="brand" href="../index.html">
          <span class="brand-mark">${LOGO_SVG}</span>
          <span class="brand-text"><strong>Lingua<span>Flow</span></strong><small>ENGLISH LEARNING</small></span>
        </a>
        <div class="role-chip"><span id="sidebar-role-label">${roleLabel}</span><span class="role-dot"></span></div>
        ${isGrouped ? '' : '<div class="sidebar-label">Điều hướng chính</div>'}
        <nav class="sidebar-nav" aria-label="Điều hướng chính">
          ${renderNavItems(items, active)}
        </nav>
        <div class="sidebar-footer">
          <div class="theme-segmented" role="group" aria-label="Chọn giao diện">
            <button type="button" class="theme-seg-btn ${curTheme === 'light' ? 'active' : ''}" data-set-theme="light">☀️ Nền Sáng</button>
            <button type="button" class="theme-seg-btn ${curTheme === 'dark' ? 'active' : ''}" data-set-theme="dark">🌙 Nền Tối</button>
          </div>
          <a class="nav-item ${active === 'profile.html' ? 'active' : ''}" href="profile.html"><span class="nav-item-left"><span>👤</span><span>${role === 'admin' ? 'Hồ sơ Quản trị' : 'Hồ sơ &amp; Mã lớp'}</span></span></a>
          <a class="nav-item ${active === 'settings.html' ? 'active' : ''}" href="settings.html"><span class="nav-item-left"><span>⚙️</span><span>${role === 'admin' ? 'Cài đặt Hệ thống' : 'Cài đặt &amp; Thông báo'}</span></span></a>
          <a class="nav-item" href="login.html" id="btn-logout" style="color:var(--alert-coral);"><span class="nav-item-left"><span>🚪</span><span>Đăng xuất</span></span></a>
        </div>
      `;
      sidebarEl.querySelectorAll('[data-set-theme]').forEach(btn => {
        btn.addEventListener('click', () => applyTheme(btn.dataset.setTheme));
      });
      sidebarEl.querySelector('#btn-logout')?.addEventListener('click', (e) => {
        e.preventDefault();
        logout(false);
      });
    }

    if (topbarEl) {
      const classSwitcherHtml = role === 'teacher' ? `
        <label class="class-switcher-wrap" aria-label="Chuyển đổi lớp giảng dạy">
          <span class="hide-sm" style="font-size:12px;font-weight:700;color:var(--text-muted);">Lớp:</span>
          <select id="teacher-class-switcher" class="class-switcher">
            <option value="ALL" ${selectedTeacherCls === 'ALL' ? 'selected' : ''}>📚 Tất cả 5 lớp (260 SV)</option>
            <option value="LOP01" ${selectedTeacherCls === 'LOP01' ? 'selected' : ''}>🏫 LOP01 — A1-A2 (52 SV)</option>
            <option value="LOP02" ${selectedTeacherCls === 'LOP02' ? 'selected' : ''}>🏫 LOP02 — B1 (52 SV)</option>
            <option value="LOP03" ${selectedTeacherCls === 'LOP03' ? 'selected' : ''}>🏫 LOP03 — B1 CNTT (52 SV)</option>
            <option value="LOP04" ${selectedTeacherCls === 'LOP04' ? 'selected' : ''}>🏫 LOP04 — B2 (52 SV)</option>
            <option value="LOP05" ${selectedTeacherCls === 'LOP05' ? 'selected' : ''}>🏫 LOP05 — C1 (52 SV)</option>
          </select>
        </label>
      ` : '';
      const modeBadge = role === 'student'
        ? (user.classCode
          ? `<a href="profile.html" class="badge badge-indigo" title="Đang nhận cả Kho Công khai + Tài liệu lớp ${user.classCode}">🏫 Lớp ${user.classCode}</a>`
          : `<a href="profile.html" class="badge badge-teal" title="Đang dùng Kho học liệu Công khai — Bấm để nhập mã lớp">🌐 Học Tự do</a>`)
        : role === 'teacher'
          ? classSwitcherHtml
          : `<span class="badge badge-teal hide-sm">${CFG.CURRICULUM}</span>`;
      const starBadge = role === 'student'
        ? `<a href="student-leaderboard.html" class="badge badge-gold">⭐ <span id="topbar-stars">${user.stars || 0}</span> Sao</a>`
        : '';
      topbarEl.innerHTML = `
        <div class="topbar-left">
          <button class="mobile-menu-btn" id="btn-mobile-menu" aria-label="Mở menu">☰</button>
          <div class="topbar-title-wrap">
            <strong class="topbar-title">${pageTitle}</strong>
          </div>
        </div>
        <div class="topbar-right">
          ${modeBadge}
          ${starBadge}
          <a href="notifications.html" class="theme-toggle" aria-label="Thông báo">🔔</a>
          <button class="theme-toggle" data-theme-toggle aria-label="Đổi giao diện Sáng/Tối">🌙</button>
          <a href="profile.html" class="badge badge-muted hide-sm">${user.name}</a>
        </div>
      `;

      const switcher = document.getElementById('teacher-class-switcher');
      if (switcher) {
        switcher.addEventListener('change', () => {
          const data = setSelectedTeacherClass(switcher.value);
          toast(`🏫 Đang xem dữ liệu: ${data.label}`);
        });
      }
    }

    const rightPanelEl = document.getElementById('app-right-panel');
    if (rightPanelEl) {
      rightPanelEl.innerHTML = renderRightPanel(role, user, store);
    }
    ensureDbJsonMigrated(role);

    let overlay = document.querySelector('.sidebar-overlay');
    if (!overlay && sidebarEl) {
      overlay = document.createElement('div');
      overlay.className = 'sidebar-overlay';
      document.body.appendChild(overlay);
    }
    const openBtn = document.getElementById('btn-mobile-menu');
    const toggleDrawer = (open) => {
      sidebarEl?.classList.toggle('open', open);
      overlay?.classList.toggle('open', open);
    };
    openBtn?.addEventListener('click', () => toggleDrawer(true));
    overlay?.addEventListener('click', () => toggleDrawer(false));

    applyTheme(curTheme);
    applySystemAppearance();

    if (role === 'student') {
      mountStudentMascot(user, store);
    }

    const mainAreaEl = document.querySelector('.main-area');
    if (mainAreaEl && !mainAreaEl.querySelector('.lf-global-footer')) {
      const footerEl = document.createElement('footer');
      footerEl.className = 'lf-global-footer';
      footerEl.innerHTML = buildGlobalFooterHtml('');
      mainAreaEl.appendChild(footerEl);
      setTimeout(() => {
        if (window.LinguaFlowAPI && typeof window.LinguaFlowAPI.getMode === 'function') {
          const isJson = window.LinguaFlowAPI.getMode() === 'json-server';
          const lbl = footerEl.querySelector('.lf-footer-mode-label');
          if (lbl) lbl.textContent = isJson ? 'Kết nối JSON Server (localhost:3000)' : 'Chế độ Offline (LocalStorage)';
        }
      }, 950);
    }
    return { store, user };
  }

  function mountStudentMascot(user, store) {
    if (!document.querySelector('link[href*="mascot-bot.css"]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = '../css/mascot-bot.css';
      document.head.appendChild(link);
    }
    if (window.LinguaFlowMascot) {
      window.LinguaFlowMascot.init(user, store);
      return;
    }
    if (!document.querySelector('script[src*="mascot-bot.js"]')) {
      const sc = document.createElement('script');
      sc.src = '../js/mascot-bot.js';
      sc.onload = () => window.LinguaFlowMascot && window.LinguaFlowMascot.init(user, store);
      document.body.appendChild(sc);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initReveal();
    document.querySelectorAll('.lf-footer-brand .mark').forEach(el => {
      if (!el.querySelector('svg')) el.innerHTML = LOGO_SVG;
    });
  });

  async function loadOpenVocabulary() {
    if (Array.isArray(window.__OPEN_VOCAB_CACHE) && window.__OPEN_VOCAB_CACHE.length) {
      return window.__OPEN_VOCAB_CACHE;
    }
    if (Array.isArray(window.OPEN_VOCABULARY) && window.OPEN_VOCABULARY.length) {
      window.__OPEN_VOCAB_CACHE = window.OPEN_VOCABULARY;
      return window.__OPEN_VOCAB_CACHE;
    }
    try {
      const res = await fetch('../assets/data/openVocabulary.json');
      if (res.ok) {
        const json = await res.json();
        const arr = Array.isArray(json.openVocabulary) ? json.openVocabulary : [];
        if (arr.length) {
          window.__OPEN_VOCAB_CACHE = arr;
          return arr;
        }
      }
    } catch (_) {}
    const fallback = (getStore().flashcards || []).map((c, idx) => ({
      id: c.id || `vocab-fb-${idx + 1}`,
      word: c.word,
      partOfSpeech: c.pos || 'n',
      phonetic: c.ipa || '',
      meaningVi: c.meaning || '',
      level: c.level || 'B1'
    }));
    window.__OPEN_VOCAB_CACHE = fallback;
    return fallback;
  }

  window.LinguaFlowApp = {
    CFG,
    LOGO_SVG,
    getStore,
    saveStore,
    getSession,
    setSession,
    getActiveUser,
    canUserAccess,
    filterForUser,
    visibilityBadge,
    joinClassByCode,
    loadOpenVocabulary,
    getPlacementHistory,
    savePlacementAttempt,
    markPlacementSkipped,
    clearPlacementHistory,
    TEACHER_CLASSES,
    getSelectedTeacherClass,
    setSelectedTeacherClass,
    getSystemConfig,
    saveSystemConfig,
    applySystemAppearance,
    logout,
    toast,
    speak,
    awardEffortStars,
    refreshRightPanel,
    renderShell
  };
})();
