/**
 * LinguaFlow Database Seeder — seed-db.js
 * Generates a valid json-server db.json with:
 * - 5 classes (LOP01..LOP05, 52 students each)
 * - 316 users (1 admin, 5 teachers, 260 class students, 50 independent students)
 * - 8 lessons (4 skills x A1-A2/B1/B2/C1, Listening with transcript)
 * - 4 foundationalLessons (IPA, Present Simple, Past Simple, Parts of Speech)
 * - 12 flashcards
 * - testResults, anonymousChats, feedbacks (8 records each)
 * - systemSettings & learningConfig
 */

const fs = require('fs');
const path = require('path');

// Deterministic PRNG (Mulberry32) so output is reproducible & clean
function createRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = createRng(20261228);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const randInt = (min, max) => Math.floor(rand() * (max - min + 1)) + min;

function slugifyVi(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '');
}

// Natural Vietnamese name pools
const LAST_NAMES = [
  'Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Huỳnh', 'Phan', 'Vũ',
  'Võ', 'Đặng', 'Bùi', 'Đỗ', 'Hồ', 'Ngô', 'Dương', 'Đoàn', 'Lý', 'Đinh'
];
const MIDDLE_MALE = ['Văn', 'Minh', 'Quốc', 'Đức', 'Hoàng', 'Gia', 'Tuấn', 'Thanh', 'Quang', 'Hữu'];
const MIDDLE_FEMALE = ['Thị', 'Ngọc', 'Khánh', 'Minh', 'Phương', 'Thanh', 'Thùy', 'Bảo', 'Hải', 'Lan'];
const FIRST_MALE = [
  'An', 'Anh', 'Bảo', 'Cường', 'Dũng', 'Đạt', 'Đức', 'Hải', 'Hiếu', 'Hoàng',
  'Hùng', 'Huy', 'Khang', 'Khoa', 'Kiên', 'Lâm', 'Long', 'Minh', 'Nam', 'Nghĩa',
  'Phong', 'Phúc', 'Quân', 'Quang', 'Sơn', 'Tài', 'Thành', 'Thịnh', 'Toàn', 'Trung', 'Tuấn', 'Việt'
];
const FIRST_FEMALE = [
  'Anh', 'Châu', 'Chi', 'Dung', 'Giang', 'Hà', 'Hân', 'Hằng', 'Hiền', 'Hoa',
  'Hương', 'Huyền', 'Khánh', 'Lan', 'Linh', 'Ly', 'Mai', 'My', 'Nga', 'Ngân',
  'Ngọc', 'Nhi', 'Nhung', 'Oanh', 'Phương', 'Quỳnh', 'Tâm', 'Thảo', 'Thư', 'Trang', 'Trinh', 'Vy', 'Yến'
];

function generateViName(idx) {
  const isFemale = idx % 2 === 1;
  const last = pick(LAST_NAMES);
  const mid = isFemale ? pick(MIDDLE_FEMALE) : pick(MIDDLE_MALE);
  const first = isFemale ? pick(FIRST_FEMALE) : pick(FIRST_MALE);
  return `${last} ${mid} ${first}`;
}

const LEVELS = ['A1-A2', 'B1', 'B2', 'C1'];

// ==================== 1. CLASSES (5 lớp, 52 SV/lớp) ====================
const classes = [
  { id: 'cls-01', code: 'LOP01', name: 'Tiếng Anh Nền tảng & Giao tiếp — LOP01', level: 'A1-A2', teacherId: 'gv-01', studentCount: 52 },
  { id: 'cls-02', code: 'LOP02', name: 'Tiếng Anh Học thuật Trung cấp — LOP02', level: 'B1', teacherId: 'gv-02', studentCount: 52 },
  { id: 'cls-03', code: 'LOP03', name: 'Tiếng Anh CNTT & Thuyết trình — LOP03', level: 'B1', teacherId: 'gv-03', studentCount: 52 },
  { id: 'cls-04', code: 'LOP04', name: 'Tiếng Anh Trung cao cấp B2 — LOP04', level: 'B2', teacherId: 'gv-04', studentCount: 52 },
  { id: 'cls-05', code: 'LOP05', name: 'Tiếng Anh Học thuật Nâng cao C1 — LOP05', level: 'C1', teacherId: 'gv-05', studentCount: 52 }
];

// ==================== 2. USERS (316 tài khoản) ====================
const users = [];
const usedEmails = new Set();

function makeUniqueEmail(baseLocal, domain) {
  let local = baseLocal;
  let counter = 1;
  while (usedEmails.has(`${local}@${domain}`)) {
    local = `${baseLocal}${counter}`;
    counter++;
  }
  const email = `${local}@${domain}`;
  usedEmails.add(email);
  return email;
}

// 2.1. 1 Admin
users.push({
  id: 'admin-01',
  name: 'Lê Thiên An (Admin)',
  email: makeUniqueEmail('adminlta', 'linguaflow.edu.vn'),
  password: 'lethienan',
  role: 'admin',
  classId: null,
  isIndependent: false,
  level: 'C1',
  stars: 0,
  streak: 0,
  status: 'active',
  createdAt: '2026-09-01T08:00:00.000Z'
});

// 2.2. 5 Teachers (1 teacher per class)
const TEACHER_NAMES = [
  'GV. Lê Đình Đức',
  'GV. Nguyễn Hoàng Minh',
  'GV. Lê Phương Thảo',
  'GV. Phạm Đức Thành',
  'GV. Đặng Ngọc Hân'
];
classes.forEach((cls, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  users.push({
    id: cls.teacherId,
    name: TEACHER_NAMES[idx],
    email: idx === 0 ? makeUniqueEmail('teacherldd', 'linguaflow.edu.vn') : makeUniqueEmail(`gv${num}`, 'linguaflow.edu.vn'),
    password: idx === 0 ? 'ledinhduc' : '123',
    role: 'teacher',
    classId: cls.id,
    classCode: cls.code,
    isIndependent: false,
    level: 'C1',
    stars: 0,
    streak: randInt(10, 25),
    status: 'active',
    createdAt: `2026-09-0${idx + 2}T08:30:00.000Z`
  });
});

// 2.3. 260 Class Students (52 students x 5 classes)
let studentSeq = 1;
classes.forEach((cls, cIdx) => {
  for (let i = 1; i <= 52; i++) {
    const isPrimary = studentSeq === 1;
    const fullName = isPrimary ? 'Đoàn Văn Tuấn Anh' : generateViName(studentSeq);
    const parts = fullName.split(' ');
    const baseLocal = `${slugifyVi(parts[parts.length - 1])}.${slugifyVi(parts[0])}${String(studentSeq).padStart(3, '0')}`;
    const email = isPrimary ? makeUniqueEmail('studentdvta', 'linguaflow.edu.vn') : makeUniqueEmail(baseLocal, 'sv.linguaflow.edu.vn');
    const levelPool = [cls.level, cls.level, LEVELS[(cIdx + 1) % LEVELS.length], pick(LEVELS)];
    const lvl = pick(levelPool);
    const dayOffset = randInt(1, 90);
    const createdAt = new Date(Date.UTC(2026, 11, 28) - dayOffset * 86400000).toISOString();

    users.push({
      id: `sv-${String(studentSeq).padStart(3, '0')}`,
      name: fullName,
      email,
      password: isPrimary ? 'doanvantuananh' : '123',
      role: 'student',
      classId: cls.id,
      classCode: cls.code,
      isIndependent: false,
      level: lvl,
      stars: randInt(15, 320),
      weeklyStars: randInt(0, 65),
      streak: randInt(0, 28),
      status: rand() < 0.88 ? 'active' : (rand() < 0.5 ? 'at-risk' : 'inactive'),
      createdAt
    });
    studentSeq++;
  }
});

// 2.4. 50 Independent Students (classId: null, isIndependent: true)
for (let i = 1; i <= 50; i++) {
  const fullName = generateViName(300 + i);
  const parts = fullName.split(' ');
  const baseLocal = `${slugifyVi(parts[parts.length - 1])}.${slugifyVi(parts[0])}.td${String(i).padStart(2, '0')}`;
  const email = makeUniqueEmail(baseLocal, 'gmail.com');
  const dayOffset = randInt(0, 60);
  const createdAt = new Date(Date.UTC(2026, 11, 28) - dayOffset * 86400000).toISOString();

  users.push({
    id: `sv-td-${String(i).padStart(2, '0')}`,
    name: fullName,
    email,
    password: '123',
    role: 'student',
    classId: null,
    classCode: null,
    isIndependent: true,
    level: pick(LEVELS),
    stars: randInt(10, 260),
    weeklyStars: randInt(0, 50),
    streak: randInt(0, 21),
    status: rand() < 0.9 ? 'active' : 'inactive',
    createdAt
  });
}

// ==================== 3. LESSONS (8 bài đủ 4 kỹ năng & 4 mức CEFR) ====================
const lessons = [
  {
    id: 'ls-01-listening-a1a2',
    title: 'Hội thoại tại Quầy Đăng ký Thư viện',
    skill: 'Listening',
    level: 'A1-A2',
    durationMinutes: 10,
    isPublic: true,
    source: 'Tự biên soạn',
    description: 'Luyện nghe thông tin cơ bản về giờ mở cửa, số lượng sách mượn và thẻ sinh viên.',
    transcript: [
      { time: '00:00', speaker: 'Librarian', en: 'Good morning! How can I help you today?', vi: 'Chào buổi sáng! Tôi có thể giúp gì cho bạn hôm nay?' },
      { time: '00:06', speaker: 'Student', en: 'Hi, I would like to apply for a student library card.', vi: 'Chào cô, em muốn đăng ký thẻ thư viện sinh viên ạ.' },
      { time: '00:13', speaker: 'Librarian', en: 'Sure. With your student ID, you can borrow up to five books for two weeks.', vi: 'Được chứ. Với thẻ sinh viên, em có thể mượn tối đa 5 cuốn sách trong 2 tuần.' }
    ]
  },
  {
    id: 'ls-02-reading-a1a2',
    title: 'Một ngày học tập hiệu quả của sinh viên năm nhất',
    skill: 'Reading',
    level: 'A1-A2',
    durationMinutes: 12,
    isPublic: true,
    source: 'OER',
    description: 'Đọc hiểu đoạn văn ngắn về thói quen học tiếng Anh 20 phút mỗi sáng và trả lời câu hỏi tìm ý chính.',
    passage: 'Minh wakes up at 6:30 every morning. Before going to university, he spends twenty minutes reviewing ten new English words on his phone. He listens to short audio clips on the bus and writes three simple sentences in his notebook every evening.'
  },
  {
    id: 'ls-03-listening-b1',
    title: 'Họp nhóm IT hằng ngày (Daily Standup) & Nghe nối âm',
    skill: 'Listening',
    level: 'B1',
    durationMinutes: 15,
    isPublic: true,
    source: 'Tự biên soạn',
    description: 'Rèn kỹ năng nghe nối âm phụ âm–nguyên âm trong môi trường làm việc công nghệ.',
    transcript: [
      { time: '00:00', speaker: 'Team Lead', en: 'Good morning everyone! What did we accomplish yesterday?', vi: 'Chào buổi sáng cả nhóm! Hôm qua chúng ta đã hoàn thành những gì?' },
      { time: '00:07', speaker: 'Developer', en: 'I fixed the mobile layout and pushed the updated code before 5 p.m.', vi: 'Mình đã sửa giao diện điện thoại và đẩy mã nguồn cập nhật trước 5 giờ chiều.' },
      { time: '00:15', speaker: 'Team Lead', en: 'Great job! Let us check it out together after this meeting.', vi: 'Làm tốt lắm! Hãy cùng kiểm tra nó sau cuộc họp này nhé.' }
    ]
  },
  {
    id: 'ls-04-speaking-b1',
    title: 'Giới thiệu dự án cá nhân trong 90 giây (IPA Focus)',
    skill: 'Speaking',
    level: 'B1',
    durationMinutes: 15,
    isPublic: true,
    source: 'Tự biên soạn',
    description: 'Luyện phát âm chuẩn âm đuôi /s/, /ed/ và cặp âm /θ/ – /ð/ khi trình bày dự án.',
    samplePrompt: 'I walked through the project architecture with confidence and explained how our features help students learn faster.'
  },
  {
    id: 'ls-05-reading-b2',
    title: 'Hiệu ứng Đảo nhiệt Đô thị & Giải pháp Làm mát Thụ động',
    skill: 'Reading',
    level: 'B2',
    durationMinutes: 20,
    isPublic: true,
    source: 'OER',
    description: 'Luyện kỹ năng đọc hiểu học thuật dạng True / False / Not Given và nhận diện Paraphrase.',
    passage: 'Satellite thermal mapping shows that dense concrete districts remain 4 to 7 degrees warmer at night than rural areas. Several cities now combine reflective road coatings with multi-layered tree canopies to lower daytime surface temperatures without raising electricity demand.'
  },
  {
    id: 'ls-06-writing-b2',
    title: 'Viết Email xin thực tập & Đoạn văn Học thuật (Although vs. Despite)',
    skill: 'Writing',
    level: 'B2',
    durationMinutes: 25,
    isPublic: true,
    source: 'Tự biên soạn',
    description: 'Thực hành viết email trang trọng 150–180 từ sử dụng chính xác liên từ nhượng bộ và từ vựng học thuật.',
    writingPrompt: 'Write a formal email (150–180 words) applying for a Frontend Developer internship, highlighting one web project you completed.'
  },
  {
    id: 'ls-07-speaking-c1',
    title: 'Phản biện học thuật về Công nghệ AI trong Giáo dục',
    skill: 'Speaking',
    level: 'C1',
    durationMinutes: 20,
    isPublic: false,
    source: 'Tự biên soạn',
    description: 'Luyện trình bày lập luận đa chiều, ngữ điệu nhấn trọng âm câu và từ vựng học thuật C1.',
    samplePrompt: 'While generative AI dramatically accelerates personalized feedback, educators must ensure that students continue to develop independent critical thinking.'
  },
  {
    id: 'ls-08-writing-c1',
    title: 'Luận phân tích nguyên nhân – giải pháp (IELTS Task 2 Band 7.5+)',
    skill: 'Writing',
    level: 'C1',
    durationMinutes: 30,
    isPublic: false,
    source: 'Tự biên soạn',
    description: 'Xây dựng cấu trúc bài luận học thuật với đảo ngữ, mệnh đề phân từ và collocations chính xác.',
    writingPrompt: 'Discuss the primary causes of digital distraction among university students and propose two practical institutional measures to address it.'
  }
];

// ==================== 4. FOUNDATIONAL LESSONS (4 bài Cẩm nang mất gốc) ====================
const foundationalLessons = [
  {
    id: 'fl-01-ipa',
    module: 'Cẩm nang mất gốc',
    title: 'IPA cơ bản — 44 âm tiếng Anh & Cặp âm dễ nhầm',
    level: 'A1-A2',
    theory: {
      essenceAndUsage: 'Bảng phiên âm quốc tế IPA gồm 20 nguyên âm (đơn & đôi) và 24 phụ âm. Nắm chắc IPA giúp bạn đọc đúng bất kỳ từ mới nào ngay khi tra từ điển mà không cần đoán mò theo mặt chữ tiếng Việt.',
      formulasAndSignals: [
        { type: 'Nguyên âm ngắn vs. dài', formula: '/ɪ/ (ship) ≠ /iː/ (sheep)  |  /ʊ/ (full) ≠ /uː/ (fool)', signals: 'Dấu hai chấm (ː) báo hiệu kéo dài hơi hơn' },
        { type: 'Cặp phụ âm vô thanh / hữu thanh', formula: '/p/-/b/, /t/-/d/, /k/-/g/, /θ/-/ð/', signals: 'Đặt tay lên cổ họng: hữu thanh làm rung dây thanh quản' },
        { type: 'Trọng âm từ (Stress)', formula: "Dấu phẩy trên (') đứng trước âm tiết nhấn mạnh", signals: "VD: /ˈstjuː.dənt/ nhấn âm 1; /ɪmˈpruːv/ nhấn âm 2" }
      ],
      bilingualExamples: [
        { en: 'Please leave the live stream on for five minutes.', vi: 'Làm ơn để buổi phát trực tiếp chạy thêm năm phút (/liːv/ ≠ /lɪv/).' },
        { en: 'Think carefully before you thank them.', vi: 'Hãy suy nghĩ kỹ trước khi cảm ơn họ (âm /θ/ đặt đầu lưỡi giữa 2 hàm răng).' }
      ]
    },
    commonMistakes: [
      { wrong: 'Đọc "sheep" (/ʃiːp/) giống hệt "ship" (/ʃɪp/).', right: 'Kéo dài âm /iː/ với "sheep" và đọc ngắn gọn /ɪ/ với "ship".', reason: 'Tiếng Việt không phân biệt độ dài nguyên âm nên người học hay nuốt âm dài.' },
      { wrong: 'Bỏ quên phụ âm cuối /s/, /t/, /d/ trong "books, worked".', right: 'Phát âm rõ âm gió cuối câu: /bʊks/, /wɜːrkt/.', reason: 'Tiếng Việt không bật hơi phụ âm cuối nên người học thường bỏ sót ending sounds.' }
    ],
    exercises: [
      { id: 'fl-01-q1', type: 'mcq', question: 'Ký hiệu dấu hai chấm (ː) trong phiên âm IPA (VD: /iː/, /uː/) biểu thị điều gì?', options: ['Âm câm không đọc', 'Nguyên âm dài cần kéo dài hơi hơn', 'Trọng âm chính của từ', 'Phụ âm bật hơi'], answer: 'Nguyên âm dài cần kéo dài hơi hơn', explanation: 'Trong IPA, dấu (ː) luôn biểu thị nguyên âm dài (long vowel).' },
      { id: 'fl-01-q2', type: 'mcq', question: 'Từ nào dưới đây có âm /θ/ (đặt lưỡi nhẹ giữa hai hàm răng)?', options: ['this', 'think', 'train', 'tree'], answer: 'think', explanation: '"think" (/θɪŋk/) phát âm vô thanh /θ/; "this" là âm hữu thanh /ð/.' },
      { id: 'fl-01-q3', type: 'mcq', question: 'Dấu phẩy trên (ˈ) trong /ɪmˈpruːv/ cho biết trọng âm rơi vào âm tiết nào?', options: ['Âm tiết thứ 1', 'Âm tiết thứ 2', 'Cả hai âm tiết', 'Không có trọng âm'], answer: 'Âm tiết thứ 2', explanation: 'Dấu trọng âm (ˈ) luôn đứng ngay trước âm tiết được nhấn mạnh → âm tiết 2 (-pruːv).' }
    ]
  },
  {
    id: 'fl-02-present-simple',
    module: 'Cẩm nang mất gốc',
    title: 'Thì Hiện tại đơn (Present Simple)',
    level: 'A1-A2',
    theory: {
      essenceAndUsage: 'Thì Hiện tại đơn diễn tả thói quen lặp đi lặp lại hằng ngày, sự thật hiển nhiên, nghề nghiệp và lịch trình cố định (giờ học, giờ tàu xe).',
      formulasAndSignals: [
        { type: 'Khẳng định', formula: 'I/You/We/They + V0  |  He/She/It + V(s/es)', signals: 'always, usually, often, sometimes, every day' },
        { type: 'Phủ định', formula: "S + don't / doesn't + V0", signals: 'Sau doesn\'t trả động từ về nguyên mẫu' },
        { type: 'Nghi vấn', formula: 'Do / Does + S + V0?', signals: 'How often...?, What time does...?' }
      ],
      bilingualExamples: [
        { en: 'She reviews twenty flashcards every evening.', vi: 'Cô ấy ôn tập 20 thẻ từ vựng mỗi tối.' },
        { en: 'The university library opens at 7:30 a.m.', vi: 'Thư viện đại học mở cửa lúc 7 giờ 30 sáng.' }
      ]
    },
    commonMistakes: [
      { wrong: 'He go to class by bus every morning.', right: 'He goes to class by bus every morning.', reason: 'Chủ ngữ ngôi 3 số ít (he/she/it) bắt buộc thêm -s/-es vào động từ.' },
      { wrong: "She doesn't likes spicy food.", right: "She doesn't like spicy food.", reason: 'Khi đã mượn trợ động từ "doesn\'t", động từ chính "like" phải giữ nguyên mẫu không thêm -s.' }
    ],
    exercises: [
      { id: 'fl-02-q1', type: 'mcq', question: 'My brother ___ English for 30 minutes every night.', options: ['study', 'studies', 'studying', 'studied'], answer: 'studies', explanation: '"every night" là thói quen lặp lại + chủ ngữ số ít "My brother" → thêm -ies: "studies".' },
      { id: 'fl-02-q2', type: 'mcq', question: '___ your sister live near the campus?', options: ['Do', 'Does', 'Is', 'Are'], answer: 'Does', explanation: 'Câu hỏi Hiện tại đơn với động từ thường "live" và chủ ngữ số ít "your sister" mượn "Does".' },
      { id: 'fl-02-q3', type: 'mcq', question: 'Lan ___ drink coffee after 8 p.m.', options: ["don't", "doesn't", "isn't", 'not'], answer: "doesn't", explanation: 'Chủ ngữ ngôi 3 số ít "Lan" ở thể phủ định động từ thường dùng "doesn\'t".' }
    ]
  },
  {
    id: 'fl-03-past-simple',
    module: 'Cẩm nang mất gốc',
    title: 'Thì Quá khứ đơn (Past Simple)',
    level: 'A1-A2',
    theory: {
      essenceAndUsage: 'Thì Quá khứ đơn dùng để kể về hành động đã xảy ra và kết thúc hoàn toàn tại một mốc thời gian xác định trong quá khứ (hôm qua, tuần trước, năm 2024).',
      formulasAndSignals: [
        { type: 'Khẳng định', formula: 'S + V2 / V-ed  |  S + was / were', signals: 'yesterday, last week/month/year, ... ago, in 2023' },
        { type: 'Phủ định', formula: "S + didn't + V0  |  S + wasn't / weren't", signals: 'Động từ thường sau didn\'t trở về nguyên mẫu' },
        { type: 'Nghi vấn', formula: 'Did + S + V0?  |  Was / Were + S ...?', signals: 'Không mượn Did cho was/were' }
      ],
      bilingualExamples: [
        { en: 'We completed our web prototype yesterday evening.', vi: 'Tối hôm qua nhóm mình đã hoàn thành bản mẫu trang web.' },
        { en: "He didn't attend the seminar because he was sick.", vi: 'Cậu ấy không dự hội thảo vì bị ốm.' }
      ]
    },
    commonMistakes: [
      { wrong: "I didn't went to the bookstore yesterday.", right: "I didn't go to the bookstore yesterday.", reason: 'Sau "didn\'t", động từ chính phải trả về nguyên mẫu "go", không giữ V2 "went".' },
      { wrong: 'Did you were tired after the exam?', right: 'Were you tired after the exam?', reason: 'Động từ to-be (was/were) tự đảo lên đầu câu hỏi, không dùng trợ động từ "Did".' }
    ],
    exercises: [
      { id: 'fl-03-q1', type: 'mcq', question: 'They ___ to Da Nang for their summer holiday last year.', options: ['go', 'went', 'have gone', 'going'], answer: 'went', explanation: 'Có mốc thời gian đã chấm dứt "last year" → chia Quá khứ đơn bất quy tắc "went".' },
      { id: 'fl-03-q2', type: 'mcq', question: 'Why ___ you miss the morning lecture yesterday?', options: ['do', 'were', 'did', 'have'], answer: 'did', explanation: 'Câu hỏi Quá khứ đơn với động từ thường "miss" phải mượn trợ động từ "did".' },
      { id: 'fl-03-q3', type: 'mcq', question: 'The listening exercises ___ quite easy last week.', options: ['was', 'were', 'did', 'are'], answer: 'were', explanation: 'Chủ ngữ số nhiều "The listening exercises" trong quá khứ đi với "were".' }
    ]
  },
  {
    id: 'fl-04-parts-of-speech',
    module: 'Cẩm nang mất gốc',
    title: 'Từ loại cơ bản (Danh – Động – Tính – Trạng)',
    level: 'A1-A2',
    theory: {
      essenceAndUsage: 'Hiểu đúng 4 từ loại cốt lõi giúp bạn đặt từ đúng vị trí trong câu tiếng Anh: Danh từ (N) làm chủ ngữ/tân ngữ; Động từ (V) chỉ hành động/trạng thái; Tính từ (Adj) bổ nghĩa cho danh từ hoặc đứng sau to-be; Trạng từ (Adv) bổ nghĩa cho động từ thường hoặc tính từ.',
      formulasAndSignals: [
        { type: 'Danh từ (Noun)', formula: 'Đuôi hay gặp: -tion, -ment, -ness, -ity, -er/-or', signals: 'Đứng sau a/an/the, tính từ sở hữu (my, their), tính từ' },
        { type: 'Tính từ (Adjective)', formula: 'Đuôi hay gặp: -ful, -less, -ous, -al, -ive, -able', signals: 'Đứng TRƯỚC danh từ (a clear plan) hoặc SAU to-be/feel/look' },
        { type: 'Trạng từ (Adverb)', formula: 'Thường tạo bằng Adj + -ly (careful → carefully)', signals: 'Bổ nghĩa cho động từ thường (speak fluently)' }
      ],
      bilingualExamples: [
        { en: 'She is a careful student and always writes carefully.', vi: 'Cô ấy là một sinh viên cẩn thận (Adj trước N) và luôn viết rất cẩn thận (Adv bổ nghĩa cho V).' },
        { en: 'Regular practice brings steady improvement.', vi: 'Luyện tập đều đặn mang lại sự tiến bộ vững chắc (Adj + N).' }
      ]
    },
    commonMistakes: [
      { wrong: 'He speaks English very fluent.', right: 'He speaks English very fluently.', reason: 'Bổ nghĩa cho động từ thường "speaks" phải dùng trạng từ "fluently", không dùng tính từ "fluent".' },
      { wrong: 'We need a solution effective for this bug.', right: 'We need an effective solution for this bug.', reason: 'Khác tiếng Việt, tính từ tiếng Anh đứng TRƯỚC danh từ ("an effective solution").' }
    ],
    exercises: [
      { id: 'fl-04-q1', type: 'mcq', question: 'Please read the exam instructions ___ before starting.', options: ['careful', 'carefully', 'carefulness', 'care'], answer: 'carefully', explanation: 'Cần trạng từ bổ nghĩa cho động từ "read" → "carefully".' },
      { id: 'fl-04-q2', type: 'mcq', question: 'Her clear ___ helped everyone understand the grammar rule.', options: ['explain', 'explained', 'explanation', 'explanatory'], answer: 'explanation', explanation: 'Đứng sau tính từ sở hữu + tính từ ("Her clear ___") cần một Danh từ → "explanation".' },
      { id: 'fl-04-q3', type: 'mcq', question: 'LinguaFlow provides a very ___ interface for mobile learners.', options: ['convenience', 'convenient', 'conveniently', 'conveniences'], answer: 'convenient', explanation: 'Đứng trước danh từ "interface" và sau "very" cần một Tính từ → "convenient".' }
    ]
  }
];

// ==================== 5. FLASHCARDS (12 thẻ từ vựng chuẩn CEFR) ====================
const flashcards = [
  { id: 'fc-01', word: 'schedule', phonetic: '/ˈskedʒ.uːl/', partOfSpeech: 'n', meaningVi: 'lịch trình, thời khóa biểu', example: 'I follow a daily study schedule to keep my streak.', exampleVi: 'Mình tuân theo lịch học hằng ngày để giữ chuỗi streak.', level: 'A1-A2' },
  { id: 'fc-02', word: 'boarding pass', phonetic: '/ˈbɔːr.dɪŋ pæs/', partOfSpeech: 'n', meaningVi: 'thẻ lên máy bay', example: 'Please show your passport and boarding pass at the gate.', exampleVi: 'Vui lòng xuất trình hộ chiếu và thẻ lên máy bay tại cổng.', level: 'A1-A2' },
  { id: 'fc-03', word: 'affordable', phonetic: '/əˈfɔːr.də.bəl/', partOfSpeech: 'adj', meaningVi: 'giá cả phải chăng', example: 'Public buses are an affordable way for students to commute.', exampleVi: 'Xe buýt công cộng là cách đi lại phải chăng cho sinh viên.', level: 'A1-A2' },
  { id: 'fc-04', word: 'accomplish', phonetic: '/əˈkʌm.plɪʃ/', partOfSpeech: 'v', meaningVi: 'hoàn thành, đạt được mục tiêu', example: 'Our team accomplished every milestone ahead of schedule.', exampleVi: 'Nhóm mình đã hoàn thành mọi cột mốc trước thời hạn.', level: 'B1' },
  { id: 'fc-05', word: 'reliable', phonetic: '/rɪˈlaɪ.ə.bəl/', partOfSpeech: 'adj', meaningVi: 'đáng tin cậy', example: 'Always double-check facts from reliable academic sources.', exampleVi: 'Luôn kiểm chứng thông tin từ các nguồn học thuật đáng tin cậy.', level: 'B1' },
  { id: 'fc-06', word: 'mandatory', phonetic: '/ˈmæn.də.tɔːr.i/', partOfSpeech: 'adj', meaningVi: 'bắt buộc theo quy định', example: 'Taking the placement test is helpful but not mandatory on day one.', exampleVi: 'Làm bài test đầu vào rất hữu ích nhưng không bắt buộc ngay ngày đầu.', level: 'B1' },
  { id: 'fc-07', word: 'collaborate', phonetic: '/kəˈlæb.ə.reɪt/', partOfSpeech: 'v', meaningVi: 'cộng tác, phối hợp nhóm', example: 'Designers and engineers collaborate closely on every feature.', exampleVi: 'Nhà thiết kế và kỹ sư phối hợp chặt chẽ trên từng tính năng.', level: 'B2' },
  { id: 'fc-08', word: 'allocate', phonetic: '/ˈæl.ə.keɪt/', partOfSpeech: 'v', meaningVi: 'phân bổ (thời gian, nguồn lực)', example: 'Allocate at least 20 minutes a day to active listening.', exampleVi: 'Hãy phân bổ ít nhất 20 phút mỗi ngày cho việc nghe chủ động.', level: 'B2' },
  { id: 'fc-09', word: 'coherent', phonetic: '/koʊˈhɪr.ənt/', partOfSpeech: 'adj', meaningVi: 'mạch lạc, chặt chẽ', example: 'Use clear linking words to write a coherent paragraph.', exampleVi: 'Dùng từ nối rõ ràng để viết một đoạn văn mạch lạc.', level: 'B2' },
  { id: 'fc-10', word: 'streamline', phonetic: '/ˈstriːm.laɪn/', partOfSpeech: 'v', meaningVi: 'tinh giản, tối ưu hóa quy trình', example: 'The new dashboard streamlines class tracking for teachers.', exampleVi: 'Bảng điều khiển mới tinh giản việc theo dõi lớp cho giảng viên.', level: 'B2' },
  { id: 'fc-11', word: 'exacerbate', phonetic: '/ɪɡˈzæs.ər.beɪt/', partOfSpeech: 'v', meaningVi: 'làm trầm trọng thêm', example: 'Skipping foundational grammar can exacerbate mistakes later.', exampleVi: 'Bỏ qua ngữ pháp nền tảng có thể làm lỗi sai trầm trọng hơn về sau.', level: 'C1' },
  { id: 'fc-12', word: 'ephemeral', phonetic: '/ɪˈfem.ər.əl/', partOfSpeech: 'adj', meaningVi: 'ngắn ngủi, chóng tàn', example: 'Cramming before an exam only creates ephemeral memory.', exampleVi: 'Học nhồi nhét trước kỳ thi chỉ tạo ra trí nhớ ngắn ngủi.', level: 'C1' }
];

// ==================== 6. TEST RESULTS, ANONYMOUS CHATS, FEEDBACKS (8 bản ghi/mảng) ====================
const testResults = [
  { id: 'tr-01', userId: 'sv-001', classId: 'cls-01', examType: 'placement', scorePct: 44, score10: 4.4, ieltsBand: 4.0, cefrLevel: 'A1-A2', weakTags: ['IPA', 'Hiện tại đơn'], completedAt: '2026-12-20T09:15:00.000Z' },
  { id: 'tr-02', userId: 'sv-053', classId: 'cls-02', examType: 'placement', scorePct: 62, score10: 6.2, ieltsBand: 5.5, cefrLevel: 'B1', weakTags: ['Nghe nối âm', 'Câu điều kiện'], completedAt: '2026-12-21T14:20:00.000Z' },
  { id: 'tr-03', userId: 'sv-105', classId: 'cls-03', examType: 'quiz', scorePct: 58, score10: 5.8, ieltsBand: 5.0, cefrLevel: 'B1', weakTags: ['Speaking', 'Phát âm /ed/'], completedAt: '2026-12-22T19:05:00.000Z' },
  { id: 'tr-04', userId: 'sv-157', classId: 'cls-04', examType: 'placement', scorePct: 76, score10: 7.6, ieltsBand: 6.5, cefrLevel: 'B2', weakTags: ['Although/Despite'], completedAt: '2026-12-23T10:30:00.000Z' },
  { id: 'tr-05', userId: 'sv-209', classId: 'cls-05', examType: 'placement', scorePct: 88, score10: 8.8, ieltsBand: 7.5, cefrLevel: 'C1', weakTags: ['Đảo ngữ C1'], completedAt: '2026-12-24T16:45:00.000Z' },
  { id: 'tr-06', userId: 'sv-td-01', classId: null, examType: 'placement', scorePct: 54, score10: 5.4, ieltsBand: 5.0, cefrLevel: 'B1', weakTags: ['Quá khứ đơn', 'Từ loại'], completedAt: '2026-12-25T20:10:00.000Z' },
  { id: 'tr-07', userId: 'sv-td-12', classId: null, examType: 'quiz', scorePct: 72, score10: 7.2, ieltsBand: 6.0, cefrLevel: 'B2', weakTags: ['Listening'], completedAt: '2026-12-26T08:50:00.000Z' },
  { id: 'tr-08', userId: 'sv-012', classId: 'cls-01', examType: 'quiz', scorePct: 38, score10: 3.8, ieltsBand: 3.5, cefrLevel: 'A1-A2', weakTags: ['IPA', 'Quá khứ đơn'], completedAt: '2026-12-27T21:00:00.000Z' }
];

const anonymousChats = [
  { id: 'ac-01', classId: 'cls-01', topic: 'Phát âm IPA', message: 'Em hay nhầm cặp âm /ɪ/ và /iː/, thầy cô có thể thêm bài luyện chậm không ạ?', status: 'approved', flagged: false, createdAt: '2026-12-21T08:15:00.000Z' },
  { id: 'ac-02', classId: 'cls-02', topic: 'Nghe nối âm', message: 'Đoạn hội thoại Daily Standup đọc hơi nhanh ở chỗ nối âm, mong có bản 0.75x ạ.', status: 'approved', flagged: false, createdAt: '2026-12-22T09:40:00.000Z' },
  { id: 'ac-03', classId: 'cls-03', topic: 'Ngữ pháp B1', message: 'Em vẫn hay nhầm thì Hiện tại hoàn thành với Quá khứ đơn khi có mốc thời gian.', status: 'approved', flagged: false, createdAt: '2026-12-23T15:20:00.000Z' },
  { id: 'ac-04', classId: 'cls-04', topic: 'Writing B2', message: 'Em muốn xin thêm bài mẫu phân biệt Although và Despite trong câu dài.', status: 'approved', flagged: false, createdAt: '2026-12-24T11:05:00.000Z' },
  { id: 'ac-05', classId: 'cls-05', topic: 'Speaking C1', message: 'Em ngại phát âm trước lớp nên rất thích luyện trên AI Speaking Coach ẩn danh.', status: 'approved', flagged: false, createdAt: '2026-12-25T18:30:00.000Z' },
  { id: 'ac-06', classId: 'cls-01', topic: 'Cẩm nang mất gốc', message: 'Bài Từ loại có ví dụ dễ hiểu lắm ạ, nhờ bài đó em làm đúng 3/3 câu mini-quiz.', status: 'approved', flagged: false, createdAt: '2026-12-26T13:10:00.000Z' },
  { id: 'ac-07', classId: 'cls-02', topic: 'Spam kiểm duyệt', message: '[Nội dung chứa từ khóa không phù hợp đã bị hệ thống gắn cờ chờ Admin duyệt]', status: 'pending', flagged: true, createdAt: '2026-12-27T07:45:00.000Z' },
  { id: 'ac-08', classId: 'cls-03', topic: 'Lộ trình ôn thi', message: 'Trước kỳ thi cuối kỳ nên ưu tiên ôn Flashcard hay làm Quiz trước ạ?', status: 'approved', flagged: false, createdAt: '2026-12-28T09:00:00.000Z' }
];

const feedbacks = [
  { id: 'fb-01', userId: 'sv-005', classId: 'cls-01', role: 'student', category: 'Học liệu', title: 'Đề xuất thêm audio chậm cho bài nghe A1-A2', content: 'Em thấy tốc độ 0.85x rất dễ nghe cho người mới bắt đầu.', status: 'resolved', createdAt: '2026-12-20T10:00:00.000Z' },
  { id: 'fb-02', userId: 'sv-060', classId: 'cls-02', role: 'student', category: 'Giao diện', title: 'Chế độ Nền tối rất dịu mắt khi học buổi tối', content: 'Cảm ơn đội ngũ đã làm Dark Mode đồng bộ cả phần bài tập.', status: 'resolved', createdAt: '2026-12-21T21:15:00.000Z' },
  { id: 'fb-03', userId: 'gv-01', classId: 'cls-01', role: 'teacher', category: 'Tính năng lớp', title: 'Cần thêm bộ lọc học viên nguy cơ mất Streak', content: 'Rất hữu ích để nhắc nhở kịp thời các em trong lớp LOP01.', status: 'open', createdAt: '2026-12-22T14:00:00.000Z' },
  { id: 'fb-04', userId: 'sv-112', classId: 'cls-03', role: 'student', category: 'Game từ vựng', title: 'Game Word Match và Word Shooter rất cuốn', content: 'Nhờ chơi 2 game này mỗi ngày mà em nhớ từ vựng B1 nhanh hơn hẳn.', status: 'resolved', createdAt: '2026-12-23T19:30:00.000Z' },
  { id: 'fb-05', userId: 'sv-td-05', classId: null, role: 'student', category: 'Tài khoản tự do', title: 'Hỏi về kho tài liệu mở cho người học tự do', content: 'Mình rất thích việc người học tự do vẫn mở được đủ Cẩm nang mất gốc và Flashcard.', status: 'open', createdAt: '2026-12-24T08:40:00.000Z' },
  { id: 'fb-06', userId: 'gv-03', classId: 'cls-03', role: 'teacher', category: 'Báo cáo điểm mù', title: 'Biểu đồ cột Bản đồ điểm mù rất trực quan', content: 'Nhìn vào cột cao nhất là biết ngay cả lớp đang vướng mảng nào.', status: 'resolved', createdAt: '2026-12-25T16:10:00.000Z' },
  { id: 'fb-07', userId: 'sv-170', classId: 'cls-04', role: 'student', category: 'Test đầu vào', title: 'Báo cáo sau bài test đầu vào rất chi tiết', content: 'Thích nhất phần giải thích từng câu sai và quy đổi IELTS Band.', status: 'open', createdAt: '2026-12-26T11:25:00.000Z' },
  { id: 'fb-08', userId: 'sv-td-22', classId: null, role: 'student', category: 'Hỗ trợ kỹ thuật', title: 'Đề xuất bổ sung thêm ví dụ song ngữ ở C1', content: 'Mong hệ thống sớm cập nhật thêm bộ từ học thuật C1.', status: 'open', createdAt: '2026-12-27T17:50:00.000Z' }
];

// ==================== 7. SYSTEM SETTINGS & LEARNING CONFIG ====================
const systemSettings = {
  aiSpeakingDailyLimit: 5,
  aiCoachEnabled: true,
  anonymousChatbotEnabled: true,
  sensitiveKeywords: ['dm', 'vcl', 'ngu', 'chửi', 'bậy', 'spam', 'hack'],
  guestPublicAccessEnabled: true,
  eventBanner: {
    enabled: true,
    title: 'Tuần lễ Ôn thi Cuối kỳ CEFR — Mở khóa miễn phí Cẩm nang mất gốc!',
    description: 'Làm bài Test đầu vào để nhận lộ trình cá nhân hóa và nhân đôi Sao Nỗ Lực.',
    ctaText: 'Làm Test đầu vào ngay',
    ctaUrl: 'placement-test.html'
  },
  widgets: {
    showLeaderboard: true,
    showStreak: true,
    showAiSuggestions: true,
    maintenanceMode: false
  },
  brand: {
    slogan: 'ENGLISH LEARNING',
    accentColor: '#0D9488'
  }
};

const learningConfig = {
  placementTest: {
    defaultQuestionCount: 30,
    durationMinutes: 20
  },
  cefrThresholds: [
    { level: 'A1-A2', minPct: 0, maxPct: 49, toeicRef: 'TOEIC 250–450', ieltsRef: 'IELTS 3.0–4.5' },
    { level: 'B1', minPct: 50, maxPct: 69, toeicRef: 'TOEIC 500–650', ieltsRef: 'IELTS 5.0–5.5' },
    { level: 'B2', minPct: 70, maxPct: 84, toeicRef: 'TOEIC 700–850', ieltsRef: 'IELTS 6.0–6.5' },
    { level: 'C1', minPct: 85, maxPct: 100, toeicRef: 'TOEIC 880–990', ieltsRef: 'IELTS 7.0–8.5' }
  ],
  blindspotThresholds: {
    redBelowPct: 50,
    orangeMaxPct: 75
  },
  starRules: {
    completeQuiz: 3,
    completeFoundationalLesson: 2,
    completeAiSpeaking: 2,
    streakMinLessonsPerDay: 1
  },
  badges: [
    { id: 'bg-01', name: 'Tân binh chăm chỉ', minStars: 50 },
    { id: 'bg-02', name: 'Chiến binh B1', minStars: 150 },
    { id: 'bg-03', name: 'Bậc thầy CEFR', minStars: 300 }
  ]
};

// Load 16 4-Skill Exams + 16 5-Question Quizzes from assets/data/examBank.js if present
let skillExams = [];
let skillQuizzes = [];
try {
  const bankRaw = fs.readFileSync(path.join(__dirname, 'assets', 'data', 'examBank.js'), 'utf8');
  const match = bankRaw.match(/window\.LINGUAFLOW_EXAM_BANK\s*=\s*(\{[\s\S]*\});\s*$/);
  if (match) {
    const parsedBank = JSON.parse(match[1]);
    skillExams = parsedBank.skillExams || [];
    skillQuizzes = parsedBank.skillQuizzes || [];
  }
} catch (_) {}

// ==================== WRITE db.json ====================
const db = {
  classes,
  users,
  lessons,
  foundationalLessons,
  flashcards,
  testResults,
  anonymousChats,
  feedbacks,
  skillExams,
  skillQuizzes,
  systemSettings,
  learningConfig
};

const outPath = path.join(__dirname, 'db.json');
fs.writeFileSync(outPath, JSON.stringify(db, null, 2) + '\n', 'utf8');

// ==================== PRINT VERIFICATION SUMMARY ====================
const roleCount = users.reduce((acc, u) => { acc[u.role] = (acc[u.role] || 0) + 1; return acc; }, {});
const classStudents = users.filter(u => u.role === 'student' && !u.isIndependent);
const indepStudents = users.filter(u => u.role === 'student' && u.isIndependent);
const perClass = classes.map(c => `${c.code}: ${classStudents.filter(s => s.classId === c.id).length} HS`).join(', ');
const uniqueEmailCount = new Set(users.map(u => u.email)).size;

console.log('=== SEED DB.JSON HOÀN TẤT ===');
console.log(`Output: ${outPath}`);
console.log(`1. classes            : ${classes.length} (${perClass})`);
console.log(`2. users              : ${users.length} (admin: ${roleCount.admin}, teacher: ${roleCount.teacher}, student lớp: ${classStudents.length}, student tự do: ${indepStudents.length} | email duy nhất: ${uniqueEmailCount}/${users.length})`);
console.log(`3. lessons            : ${lessons.length}`);
console.log(`4. foundationalLessons: ${foundationalLessons.length}`);
console.log(`5. flashcards         : ${flashcards.length}`);
console.log(`6. testResults        : ${testResults.length}`);
console.log(`7. anonymousChats     : ${anonymousChats.length}`);
console.log(`8. feedbacks          : ${feedbacks.length}`);
console.log(`9. systemSettings     : OK (${Object.keys(systemSettings).length} khóa)`);
console.log(`10. learningConfig    : OK (${Object.keys(learningConfig).length} khóa)`);
