/* =========================================================
   LinguaFlow AI Co-Grading Studio — js/modules/teacher-grading.js
   Pure Vanilla JS:
   - Rich Speaking & Writing submissions (synced with store & class switcher)
   - Writing AI Inline Highlighter + Teacher Custom Text Pinning
   - Speaking Interactive Canvas Waveform + Web Speech API + IPA Word Coach
   - 4-Axis CEFR Rubric Sliders + Real-Time SVG Radar Chart
   - AI Auto-Suggestion + Effort Stars Praise Bonus + Keyboard Shortcuts
   ========================================================= */

(function () {
  const RUBRIC_META = {
    Writing: [
      { key: 'c1', label: 'Task Achievement', short: 'Task', vi: 'Đáp ứng yêu cầu đề bài' },
      { key: 'c2', label: 'Coherence & Cohesion', short: 'Coherence', vi: 'Mạch lạc & liên kết ý' },
      { key: 'c3', label: 'Lexical Resource', short: 'Vocab', vi: 'Vốn từ vựng học thuật' },
      { key: 'c4', label: 'Grammatical Range', short: 'Grammar', vi: 'Độ chuẩn & đa dạng ngữ pháp' }
    ],
    Speaking: [
      { key: 'c1', label: 'Pronunciation & IPA', short: 'IPA', vi: 'Phát âm âm cuối & trọng âm' },
      { key: 'c2', label: 'Fluency & Coherence', short: 'Fluency', vi: 'Độ trôi chảy & ngắt nghỉ' },
      { key: 'c3', label: 'Lexical Resource', short: 'Vocab', vi: 'Từ vựng đúng ngữ cảnh' },
      { key: 'c4', label: 'Grammatical Accuracy', short: 'Grammar', vi: 'Cấu trúc câu khi nói' }
    ]
  };

  const QUICK_CHIPS = {
    Writing: [
      'Cấu trúc đoạn văn rõ ràng, bám sát đề bài.',
      'Từ vựng chuyên ngành dùng tự nhiên chuẩn B1/B2.',
      'Cần rà soát lại sự hòa hợp thì (Past Simple vs Present Perfect).',
      'Nên bổ sung từ nối học thuật (Consequently, Furthermore).'
    ],
    Speaking: [
      'Giọng nói tự tin, tốc độ ngắt nghỉ dễ nghe.',
      'Cần luyện thêm âm /θ/ và âm đuôi /ed/, /s/.',
      'Chú ý nhấn trọng âm từ 3 âm tiết trở lên.',
      'Ý tưởng thuyết phục, ví dụ thực tế sinh động.'
    ]
  };

  const RICH_SEED_SUBMISSIONS = [
    {
      id: 'sub1',
      userId: 'sv-001',
      student: 'Đoàn Văn Tuấn Anh',
      classCode: 'LOP01',
      level: 'B1',
      type: 'Speaking',
      title: 'Giới thiệu dự án Web LinguaFlow (90s)',
      prompt: 'Present your software project architecture, key features, and one technical challenge you solved in 60–90 seconds.',
      submittedAt: '19/12/2026 20:15',
      durationSec: 42,
      wpm: 134,
      clarityPct: 88,
      status: 'pending',
      score: null,
      aiHint: "Phát âm rõ 88%, cần sửa âm /θ/ trong 'through' và trọng âm 'architecture'.",
      aiRubric: { c1: 8.0, c2: 8.5, c3: 8.5, c4: 8.0 },
      aiDraftFeedback: 'Tuấn Anh trình bày mạch lạc và rất tự tin về kiến trúc dự án. Em cần luyện thêm âm /θ/ trong "through" (đặt nhẹ đầu lưỡi giữa hai hàm răng) và nhấn rõ âm tiết đầu của "AR-chi-tec-ture". Làm rất tốt!',
      rubric: { c1: 8.0, c2: 8.5, c3: 8.5, c4: 8.0 },
      feedback: '',
      praiseBonus: false,
      teacherPins: [],
      words: [
        { w: 'Hello', ipa: '/həˈloʊ/', score: 96 },
        { w: 'everyone,', ipa: '/ˈevriwʌn/', score: 92 },
        { w: 'today', ipa: '/təˈdeɪ/', score: 95 },
        { w: 'I', ipa: '/aɪ/', score: 98 },
        { w: 'walked', ipa: '/wɔːkt/', score: 74, tip: 'Âm đuôi -ed sau /k/ đọc là /t/ (walkt), không đọc thành /ɪd/.' },
        { w: 'through', ipa: '/θruː/', score: 54, tip: 'Lỗi âm /θ/: Đặt đầu lưỡi nhẹ giữa hai hàm răng rồi thổi hơi, tránh đọc thành /t/.' },
        { w: 'our', ipa: '/ˈaʊər/', score: 91 },
        { w: 'project', ipa: '/ˈprɒdʒekt/', score: 94 },
        { w: 'architecture', ipa: '/ˈɑːrkɪtektʃər/', score: 62, tip: 'Trọng âm rơi vào âm tiết 1: AR-chi-tec-ture (không nhấn âm 2).' },
        { w: 'with', ipa: '/wɪð/', score: 88 },
        { w: 'confidence.', ipa: '/ˈkɒnfɪdəns/', score: 93 },
        { w: 'Our', ipa: '/ˈaʊər/', score: 92 },
        { w: 'platform', ipa: '/ˈplætfɔːrm/', score: 90 },
        { w: 'significantly', ipa: '/sɪɡˈnɪfɪkəntli/', score: 68, tip: 'Nhấn mạnh âm tiết thứ 2: sig-NI-fi-cantly.' },
        { w: 'improves', ipa: '/ɪmˈpruːvz/', score: 86 },
        { w: 'student', ipa: '/ˈstjuːdnt/', score: 94 },
        { w: 'engagement', ipa: '/ɪnˈɡeɪdʒmənt/', score: 91 },
        { w: 'every', ipa: '/ˈevri/', score: 95 },
        { w: 'day.', ipa: '/deɪ/', score: 97 }
      ]
    },
    {
      id: 'sub4',
      userId: 'sv-004',
      student: 'Trần Gia Bảo',
      classCode: 'LOP02',
      level: 'B1',
      type: 'Writing',
      title: 'Email xin thực tập Frontend Developer (180 từ)',
      prompt: 'Write a formal email (150–180 words) applying for a Frontend Intern position, highlighting your relevant skills and project experience.',
      submittedAt: '20/12/2026 09:12',
      status: 'pending',
      score: null,
      aiHint: 'Bố cục email trang trọng tốt, có 3 lỗi ngữ pháp & từ nối cần góp ý (since/for, despite of, collocation).',
      aiRubric: { c1: 8.0, c2: 7.5, c3: 7.5, c4: 7.0 },
      aiDraftFeedback: 'Gia Bảo nắm vững bố cục email ứng tuyển và thể hiện tinh thần cầu thị tốt. Em chú ý sửa 3 điểm: dùng "for two years" thay vì "since two years", bỏ "of" sau "Despite", và thay "make a project" bằng "build/develop a project" để văn phong chuyên nghiệp hơn nhé.',
      rubric: { c1: 8.0, c2: 7.5, c3: 7.5, c4: 7.0 },
      feedback: '',
      praiseBonus: false,
      teacherPins: [],
      essayText:
        'Dear Hiring Manager,\n\nI am writing to express my strong interest in the Frontend Developer Intern position at your company. I have studied web development [[h1|since two years]] and built several responsive interfaces using HTML, CSS, and JavaScript.\n\n[[h2|Despite of]] tight academic deadlines, I collaborated with two teammates to [[h3|make a project]] called LinguaFlow, an interactive English learning platform. [[h4|So]], I learned how to optimize UI accessibility and maintain clean modular code.\n\nI have attached my CV and portfolio link for your review. I would welcome the opportunity to discuss how my skills can contribute to your engineering team.\n\nBest regards,\nTran Gia Bao',
      highlights: [
        {
          id: 'h1',
          category: 'grammar',
          label: 'Ngữ pháp — Thì HTHT',
          original: 'since two years',
          suggestion: 'for two years',
          explain: 'Dùng "for" trước khoảng thời gian (two years); "since" chỉ đi với mốc thời gian cụ thể (vd: since 2024).'
        },
        {
          id: 'h2',
          category: 'grammar',
          label: 'Ngữ pháp — Liên từ nhượng bộ',
          original: 'Despite of',
          suggestion: 'Despite (hoặc In spite of)',
          explain: '"Despite" không bao giờ đi kèm giới từ "of". Chỉ dùng "Despite + N/V-ing" hoặc "In spite of + N/V-ing".'
        },
        {
          id: 'h3',
          category: 'vocab',
          label: 'Từ vựng — Collocation IT',
          original: 'make a project',
          suggestion: 'develop / build a project',
          explain: 'Trong tiếng Anh chuyên ngành phần mềm (CEFR B1–B2), động từ tự nhiên đi với "project" là "develop" hoặc "build".'
        },
        {
          id: 'h4',
          category: 'coherence',
          label: 'Liên kết — Văn phong trang trọng',
          original: 'So',
          suggestion: 'Consequently / Through this experience',
          explain: 'Tránh bắt đầu câu bằng "So" trong email xin việc trang trọng; dùng "Consequently" hoặc "Through this experience" để tăng điểm Coherence.'
        }
      ]
    },
    {
      id: 'sub5',
      userId: 'sv-005',
      student: 'Phạm Khánh Linh',
      classCode: 'LOP03',
      level: 'B1',
      type: 'Speaking',
      title: 'Phản xạ Daily Standup Meeting (60s)',
      prompt: 'Give a concise Agile daily standup update: what you accomplished yesterday, what you plan to do today, and any blockers.',
      submittedAt: '20/12/2026 11:05',
      durationSec: 34,
      wpm: 126,
      clarityPct: 84,
      status: 'pending',
      score: null,
      aiHint: 'Nội dung bám sát format Agile, cần cải thiện phát âm "accomplished" và "database".',
      aiRubric: { c1: 7.5, c2: 8.0, c3: 8.0, c4: 8.0 },
      aiDraftFeedback: 'Khánh Linh báo cáo đúng chuẩn 3 phần của Daily Standup, ngắt nhịp rõ ràng. Em luyện lại âm đuôi /t/ trong "accomplished" và giữ nguyên âm đôi /eɪ/ rõ trong "database" nhé.',
      rubric: { c1: 7.5, c2: 8.0, c3: 8.0, c4: 8.0 },
      feedback: '',
      praiseBonus: false,
      teacherPins: [],
      words: [
        { w: 'Yesterday', ipa: '/ˈjestərdeɪ/', score: 94 },
        { w: 'I', ipa: '/aɪ/', score: 97 },
        { w: 'accomplished', ipa: '/əˈkʌmplɪʃt/', score: 58, tip: 'Âm cuối -ed sau /ʃ/ đọc là /t/, nhấn trọng âm vào âm 2: a-COM-plisht.' },
        { w: 'the', ipa: '/ðə/', score: 90 },
        { w: 'responsive', ipa: '/rɪˈspɒnsɪv/', score: 87 },
        { w: 'layout', ipa: '/ˈleɪaʊt/', score: 92 },
        { w: 'and', ipa: '/ænd/', score: 95 },
        { w: 'updated', ipa: '/ʌpˈdeɪtɪd/', score: 89 },
        { w: 'our', ipa: '/ˈaʊər/', score: 91 },
        { w: 'database', ipa: '/ˈdeɪtəbeɪs/', score: 66, tip: 'Chú ý nguyên âm đôi /eɪ/ ở âm đầu: DAY-tə-base.' },
        { w: 'schema.', ipa: '/ˈskiːmə/', score: 78, tip: 'Âm "ch" đọc là /k/ (SKI-mə), không đọc là /tʃ/.' },
        { w: 'Today', ipa: '/təˈdeɪ/', score: 95 },
        { w: 'I', ipa: '/aɪ/', score: 97 },
        { w: 'will', ipa: '/wɪl/', score: 93 },
        { w: 'collaborate', ipa: '/kəˈlæbəreɪt/', score: 85 },
        { w: 'with', ipa: '/wɪð/', score: 90 },
        { w: 'QA', ipa: '/ˌkjuːˈeɪ/', score: 94 },
        { w: 'to', ipa: '/tuː/', score: 96 },
        { w: 'verify', ipa: '/ˈverɪfaɪ/', score: 91 },
        { w: 'accessibility.', ipa: '/əkˌsesəˈbɪləti/', score: 72, tip: 'Nhấn mạnh âm tiết thứ 4: ac-ces-si-BI-li-ty.' }
      ]
    },
    {
      id: 'sub2',
      userId: 'u-sv2',
      student: 'Nguyễn Minh Thư',
      classCode: 'LOP01',
      level: 'B2',
      type: 'Writing',
      title: 'Opinion Essay: AI in University Classrooms (210 từ)',
      prompt: 'Discuss whether AI learning assistants improve or weaken students’ independent thinking in university English courses.',
      submittedAt: '19/12/2026 19:40',
      status: 'graded',
      score: 9.2,
      aiHint: 'Lập luận sắc bén chuẩn Cambridge B2, từ nối học thuật tốt, chỉ 1 chỗ có thể nâng cấp sắc thái từ.',
      aiRubric: { c1: 9.5, c2: 9.0, c3: 9.0, c4: 9.0 },
      aiDraftFeedback: 'Bài viết rất xuất sắc! Cấu trúc lập luận cân bằng, sử dụng ngôn từ học thuật tự nhiên đạt chuẩn B2+. Chỉ cần thay "very big" bằng "substantial" để đạt mức C1.',
      rubric: { c1: 9.5, c2: 9.0, c3: 9.0, c4: 9.5 },
      feedback: 'Cấu trúc trang trọng chuẩn Cambridge B2. Lập luận cân bằng và có dẫn chứng thực tế rõ ràng!',
      praiseBonus: true,
      teacherPins: [
        { id: 'pin-init-1', quote: 'structured guidance from instructors', note: 'Ý chốt rất đắt giá, thể hiện tư duy phản biện tốt!' }
      ],
      essayText:
        'In recent years, artificial intelligence has played a [[h1|very big]] role in university language education. While some educators worry that automated tools may reduce independent thinking, I strongly believe AI strengthens learning when combined with structured guidance from instructors.\n\nFirstly, AI feedback allows students to practice speaking and writing without fear of public embarrassment. Consequently, learners identify recurring blind spots in pronunciation and grammar much earlier.\n\n[[h2|On the other hands]], over-reliance on generated answers can hinder critical analysis. Therefore, universities should design rubric-based tasks that reward personal reflection and authentic communication.',
      highlights: [
        {
          id: 'h1',
          category: 'vocab',
          label: 'Nâng cấp từ vựng B2 → C1',
          original: 'very big',
          suggestion: 'substantial / pivotal',
          explain: 'Trong bài luận học thuật, dùng "substantial" hoặc "pivotal" thay cho "very big" sẽ tăng mạnh điểm Lexical Resource.'
        },
        {
          id: 'h2',
          category: 'grammar',
          label: 'Ngữ pháp — Cụm cố định',
          original: 'On the other hands',
          suggestion: 'On the other hand',
          explain: 'Thành ngữ cố định luôn ở số ít: "On the other hand" (không thêm "s").'
        }
      ]
    },
    {
      id: 'sub6',
      userId: 'sv-006',
      student: 'Lê Quang Minh',
      classCode: 'LOP04',
      level: 'B2',
      type: 'Writing',
      title: 'Technical Summary: Cloud Deployment Risks (165 từ)',
      prompt: 'Summarize the main benefits and security considerations of automated cloud deployment for small engineering teams.',
      submittedAt: '20/12/2026 14:20',
      status: 'pending',
      score: null,
      aiHint: 'Ý tưởng kỹ thuật chuẩn, cần chỉnh câu điều kiện loại 3 và từ nối.',
      aiRubric: { c1: 8.5, c2: 8.0, c3: 8.5, c4: 7.5 },
      aiDraftFeedback: 'Quang Minh phân tích rủi ro triển khai rất sát thực tế kỹ thuật. Chú ý ôn lại câu điều kiện loại 3 ("had tested" thay vì "tested") để tránh mất điểm ngữ pháp đáng tiếc nhé.',
      rubric: { c1: 8.5, c2: 8.0, c3: 8.5, c4: 7.5 },
      feedback: '',
      praiseBonus: false,
      teacherPins: [],
      essayText:
        'Automated cloud deployment enables small engineering teams to release updates rapidly and reduce manual configuration errors. Furthermore, continuous integration pipelines verify unit tests before code reaches production.\n\nHowever, teams must enforce strict access control. In a recent case study, if the engineers [[h1|tested]] the staging permissions earlier, they [[h2|would not miss]] the security vulnerability.\n\nIn conclusion, automation accelerates delivery, yet disciplined review processes remain essential.',
      highlights: [
        {
          id: 'h1',
          category: 'grammar',
          label: 'Ngữ pháp — Câu điều kiện loại 3',
          original: 'tested',
          suggestion: 'had tested',
          explain: 'Giả thuyết trái ngược quá khứ (Conditional Type 3): mệnh đề If phải chia Quá khứ hoàn thành (had + V3/ed).'
        },
        {
          id: 'h2',
          category: 'grammar',
          label: 'Ngữ pháp — Mệnh đề chính ĐK loại 3',
          original: 'would not miss',
          suggestion: 'would not have missed',
          explain: 'Mệnh đề chính của Câu điều kiện loại 3 dùng "would (not) have + V3/ed".'
        }
      ]
    },
    {
      id: 'sub7',
      userId: 'sv-007',
      student: 'Hoàng Thị Mai Anh',
      classCode: 'LOP05',
      level: 'C1',
      type: 'Speaking',
      title: 'Phản biện Học thuật: Đạo đức AI trong Giáo dục (90s)',
      prompt: 'Present a 90-second academic argument on balancing AI automation and academic integrity in higher education.',
      submittedAt: '20/12/2026 15:10',
      durationSec: 48,
      wpm: 142,
      clarityPct: 91,
      status: 'pending',
      score: null,
      aiHint: 'Từ vựng C1 ấn tượng, ngữ điệu tự nhiên; chỉ cần chỉnh trọng âm "algorithmic" và "accountability".',
      aiRubric: { c1: 8.5, c2: 9.0, c3: 9.5, c4: 9.0 },
      aiDraftFeedback: 'Mai Anh thể hiện tư duy phản biện và vốn từ học thuật đạt chuẩn C1 rất rõ nét. Em chú ý nhấn trọng âm đúng vào "al-go-RITH-mic" và "ac-coun-ta-BI-li-ty" để bài nói trọn vẹn hơn nữa nhé!',
      rubric: { c1: 8.5, c2: 9.0, c3: 9.5, c4: 9.0 },
      feedback: '',
      praiseBonus: false,
      teacherPins: [],
      words: [
        { w: 'Universities', ipa: '/ˌjuːnɪˈvɜːrsətiz/', score: 94 },
        { w: 'must', ipa: '/mʌst/', score: 96 },
        { w: 'embrace', ipa: '/ɪmˈbreɪs/', score: 92 },
        { w: 'algorithmic', ipa: '/ˌælɡəˈrɪðmɪk/', score: 61, tip: 'Nhấn trọng âm chính vào âm tiết thứ 3: al-go-RITH-mic.' },
        { w: 'transparency', ipa: '/trænsˈpærənsi/', score: 86 },
        { w: 'while', ipa: '/waɪl/', score: 95 },
        { w: 'preserving', ipa: '/prɪˈzɜːrvɪŋ/', score: 89 },
        { w: 'human', ipa: '/ˈhjuːmən/', score: 96 },
        { w: 'accountability', ipa: '/əˌkaʊntəˈbɪləti/', score: 67, tip: 'Nhấn rõ âm tiết thứ 4: ac-coun-ta-BI-li-ty.' },
        { w: 'in', ipa: '/ɪn/', score: 98 },
        { w: 'assessment.', ipa: '/əˈsesmənt/', score: 91 },
        { w: 'Consequently,', ipa: '/ˈkɒnsɪkwəntli/', score: 88 },
        { w: 'ethical', ipa: '/ˈeθɪkl/', score: 73, tip: 'Âm /θ/ đặt đầu lưỡi nhẹ giữa 2 hàm răng: E-thi-kl.' },
        { w: 'guidelines', ipa: '/ˈɡaɪdlaɪnz/', score: 93 },
        { w: 'empower', ipa: '/ɪmˈpaʊər/', score: 95 },
        { w: 'critical', ipa: '/ˈkrɪtɪkl/', score: 94 },
        { w: 'learners.', ipa: '/ˈlɜːrnərz/', score: 92 }
      ]
    },
    {
      id: 'sub8',
      userId: 'sv-008',
      student: 'Vũ Đức Huy',
      classCode: 'LOP02',
      level: 'B1',
      type: 'Speaking',
      title: 'Hội thoại Sân bay & Báo thất lạc hành lý (60s)',
      prompt: 'Role-play speaking to airport staff to report a delayed suitcase and confirm your flight itinerary.',
      submittedAt: '20/12/2026 16:05',
      durationSec: 36,
      wpm: 118,
      clarityPct: 81,
      status: 'pending',
      score: null,
      aiHint: 'Giao tiếp tự nhiên, lịch sự; cần luyện thêm phát âm "itinerary" và âm nối "check it out".',
      aiRubric: { c1: 7.0, c2: 7.5, c3: 7.5, c4: 7.5 },
      aiDraftFeedback: 'Đức Huy xử lý tình huống sân bay lịch sự và đủ ý. Em luyện kỹ lại từ "itinerary" (/aɪˈtɪnəreri/) và giữ rõ âm đuôi /d/ trong "arrived" nhé!',
      rubric: { c1: 7.0, c2: 7.5, c3: 7.5, c4: 7.5 },
      feedback: '',
      praiseBonus: false,
      teacherPins: [],
      words: [
        { w: 'Excuse', ipa: '/ɪkˈskjuːz/', score: 92 },
        { w: 'me,', ipa: '/miː/', score: 96 },
        { w: 'my', ipa: '/maɪ/', score: 97 },
        { w: 'flight', ipa: '/flaɪt/', score: 90 },
        { w: 'just', ipa: '/dʒʌst/', score: 91 },
        { w: 'arrived,', ipa: '/əˈraɪvd/', score: 63, tip: 'Giữ rõ âm cuối /vd/ trong "arrived", tránh nuốt âm đuôi.' },
        { w: 'but', ipa: '/bʌt/', score: 95 },
        { w: 'my', ipa: '/maɪ/', score: 97 },
        { w: 'luggage', ipa: '/ˈlʌɡɪdʒ/', score: 78, tip: 'Âm cuối là /dʒ/ (LUG-ij), không đọc là /ɡ/.' },
        { w: 'is', ipa: '/ɪz/', score: 95 },
        { w: 'missing.', ipa: '/ˈmɪsɪŋ/', score: 93 },
        { w: 'Here', ipa: '/hɪər/', score: 94 },
        { w: 'is', ipa: '/ɪz/', score: 96 },
        { w: 'my', ipa: '/maɪ/', score: 97 },
        { w: 'boarding', ipa: '/ˈbɔːrdɪŋ/', score: 88 },
        { w: 'pass', ipa: '/pæs/', score: 91 },
        { w: 'and', ipa: '/ænd/', score: 94 },
        { w: 'itinerary.', ipa: '/aɪˈtɪnəreri/', score: 52, tip: 'Đọc tách rõ 5 âm tiết, nhấn âm 2: eye-TI-nə-re-ry.' }
      ]
    },
    {
      id: 'sub9',
      userId: 'sv-009',
      student: 'Bùi Thảo Vy',
      classCode: 'LOP03',
      level: 'B1',
      type: 'Writing',
      title: 'Email Báo cáo Lỗi Giao diện Mobile (160 từ)',
      prompt: 'Write a clear bug report email to your engineering lead explaining a responsive layout issue and proposing a fix.',
      submittedAt: '20/12/2026 16:45',
      status: 'pending',
      score: null,
      aiHint: 'Mô tả lỗi kỹ thuật rõ ràng; có 3 lỗi ngữ pháp cơ bản (doesn\'t works, Because... so, make a fix).',
      aiRubric: { c1: 8.0, c2: 7.5, c3: 7.5, c4: 6.5 },
      aiDraftFeedback: 'Thảo Vy trình bày bước tái hiện lỗi rất dễ hiểu cho team dev. Em chú ý không chia động từ sau "doesn\'t" ("doesn\'t work"), không dùng "so" sau "Because", và dùng "implement a fix" cho chuẩn ngữ cảnh CNTT nhé.',
      rubric: { c1: 8.0, c2: 7.5, c3: 7.5, c4: 6.5 },
      feedback: '',
      praiseBonus: false,
      teacherPins: [],
      essayText:
        'Hi Tech Lead,\n\nI am writing to report a display issue on the mobile checkout screen. On screens narrower than 400px, the submit button [[h1|doesn\'t works]] properly because it overlaps the footer bar.\n\n[[h2|Because the container has a fixed height, so]] users cannot scroll down to complete payment. Our QA team confirmed this bug on both iOS and Android browsers.\n\nI have already identified the CSS rule causing the overflow and can [[h3|make a fix]] before tonight\'s release.\n\nBest regards,\nBui Thao Vy',
      highlights: [
        {
          id: 'h1',
          category: 'grammar',
          label: 'Ngữ pháp — Trợ động từ',
          original: "doesn't works",
          suggestion: "doesn't work",
          explain: 'Sau trợ động từ "doesn\'t" luôn dùng động từ nguyên mẫu không "s" (work).'
        },
        {
          id: 'h2',
          category: 'grammar',
          label: 'Ngữ pháp — Thừa liên từ',
          original: 'Because the container has a fixed height, so',
          suggestion: 'Because the container has a fixed height,',
          explain: 'Trong tiếng Anh không dùng đồng thời "Because" và "so" trong cùng một câu ghép.'
        },
        {
          id: 'h3',
          category: 'vocab',
          label: 'Từ vựng — Collocation CNTT',
          original: 'make a fix',
          suggestion: 'implement / deploy a fix',
          explain: 'Dùng "implement a fix" hoặc "deploy a fix" nghe chuyên nghiệp và chuẩn B1–B2 hơn.'
        }
      ]
    },
    {
      id: 'sub10',
      userId: 'sv-010',
      student: 'Ngô Thanh Tùng',
      classCode: 'LOP04',
      level: 'B2',
      type: 'Speaking',
      title: 'Phỏng vấn Kỹ thuật: Tối ưu Hiệu năng CSDL (75s)',
      prompt: 'Explain how you diagnosed and resolved a slow database query in a production web application.',
      submittedAt: '19/12/2026 21:30',
      durationSec: 44,
      wpm: 136,
      clarityPct: 90,
      status: 'graded',
      score: 8.6,
      aiHint: 'Diễn đạt chuyên môn tự tin chuẩn B2, phát âm rõ ràng, chỉ cần nhấn rõ hơn từ "latency".',
      aiRubric: { c1: 8.5, c2: 8.5, c3: 9.0, c4: 8.5 },
      aiDraftFeedback: 'Thanh Tùng giải thích kỹ thuật tối ưu truy vấn cực kỳ mạch lạc và thuyết phục. Chỉ cần chú ý nguyên âm đôi /eɪ/ rõ hơn trong "latency" là hoàn hảo!',
      rubric: { c1: 8.5, c2: 8.5, c3: 9.0, c4: 8.5 },
      feedback: 'Trả lời phỏng vấn kỹ thuật rất tự tin, dùng từ chuyên ngành chính xác chuẩn B2. Chú ý nhấn rõ âm đầu của "LA-ten-cy" nhé!',
      praiseBonus: true,
      teacherPins: [],
      words: [
        { w: 'Last', ipa: '/læst/', score: 95 },
        { w: 'month,', ipa: '/mʌnθ/', score: 86 },
        { w: 'our', ipa: '/ˈaʊər/', score: 94 },
        { w: 'analytics', ipa: '/ˌænəˈlɪtɪks/', score: 88 },
        { w: 'query', ipa: '/ˈkwɪəri/', score: 91 },
        { w: 'was', ipa: '/wɒz/', score: 96 },
        { w: 'unindexed;', ipa: '/ʌnˈɪndekst/', score: 82 },
        { w: 'consequently,', ipa: '/ˈkɒnsɪkwəntli/', score: 89 },
        { w: 'latency', ipa: '/ˈleɪtənsi/', score: 69, tip: 'Nhấn âm đầu với nguyên âm đôi /eɪ/: LAY-tən-si.' },
        { w: 'increased', ipa: '/ɪnˈkriːst/', score: 90 },
        { w: 'dramatically.', ipa: '/drəˈmætɪkli/', score: 92 },
        { w: 'After', ipa: '/ˈæftər/', score: 95 },
        { w: 'adding', ipa: '/ˈædɪŋ/', score: 94 },
        { w: 'composite', ipa: '/kəmˈpɒzɪt/', score: 84 },
        { w: 'indexes,', ipa: '/ˈɪndeksɪz/', score: 87 },
        { w: 'response', ipa: '/rɪˈspɒns/', score: 93 },
        { w: 'time', ipa: '/taɪm/', score: 97 },
        { w: 'became', ipa: '/bɪˈkeɪm/', score: 94 },
        { w: 'scalable.', ipa: '/ˈskeɪləbl/', score: 91 }
      ]
    },
    {
      id: 'sub11',
      userId: 'sv-011',
      student: 'Đặng Phương Thảo',
      classCode: 'LOP05',
      level: 'C1',
      type: 'Writing',
      title: 'Proposal: Micro-Learning trong Đại học (195 từ)',
      prompt: 'Write a formal academic proposal arguing for 3-minute micro-learning modules to close student knowledge blind spots.',
      submittedAt: '20/12/2026 17:20',
      status: 'pending',
      score: null,
      aiHint: 'Văn phong học thuật rất tốt, cấu trúc Proposal chuẩn C1; cần chỉnh 1 lỗi đảo ngữ ĐK loại 3 và nâng cấp từ vựng.',
      aiRubric: { c1: 9.0, c2: 9.0, c3: 8.5, c4: 8.5 },
      aiDraftFeedback: 'Phương Thảo viết Proposal rất chặt chẽ và có tính thuyết phục cao. Chú ý sửa "would saw" thành "would have seen" trong cấu trúc đảo ngữ điều kiện loại 3 và thay "very effective" bằng "highly effective" để trọn điểm C1 nhé!',
      rubric: { c1: 9.0, c2: 9.0, c3: 8.5, c4: 8.5 },
      feedback: '',
      praiseBonus: false,
      teacherPins: [],
      essayText:
        'Executive Summary\n\nTraditional two-hour lectures often leave persistent knowledge gaps unaddressed until final examinations. This proposal recommends integrating targeted three-minute micro-learning drills directly into weekly coursework.\n\n[[h1|Had universities adopted]] adaptive micro-tests earlier, faculty [[h2|would saw]] a measurable decline in recurring grammar and listening errors. Evidence from blended cohorts indicates that short, frequent retrieval sessions are [[h3|very effective]] for long-term retention.\n\nIn summary, deploying automated mini-assessments empowers instructors to intervene early without increasing grading workload.',
      highlights: [
        {
          id: 'h1',
          category: 'coherence',
          label: 'Điểm cộng C1 — Đảo ngữ hay',
          original: 'Had universities adopted',
          suggestion: 'Giữ nguyên (Cấu trúc đảo ngữ C1 chuẩn)',
          explain: 'Sử dụng đảo ngữ Câu điều kiện loại 3 ("Had + S + V3") rất ấn tượng trong văn bản học thuật C1!'
        },
        {
          id: 'h2',
          category: 'grammar',
          label: 'Ngữ pháp — Mệnh đề chính ĐK loại 3',
          original: 'would saw',
          suggestion: 'would have seen',
          explain: 'Đi kèm mệnh đề đảo ngữ quá khứ "Had universities adopted", mệnh đề chính phải dùng "would have + V3" (would have seen).'
        },
        {
          id: 'h3',
          category: 'vocab',
          label: 'Nâng cấp từ vựng C1',
          original: 'very effective',
          suggestion: 'highly effective / remarkably impactful',
          explain: 'Tránh dùng "very" trong văn bản đề xuất học thuật C1; thay bằng "highly effective" sẽ tự nhiên hơn.'
        }
      ]
    }
  ];

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function scoreToCefr(score) {
    if (score >= 9.0) return { band: 'C1 Advanced', cls: 'badge-indigo' };
    if (score >= 7.5) return { band: 'B2 Upper-Int', cls: 'badge-teal' };
    if (score >= 5.5) return { band: 'B1 Intermediate', cls: 'badge-green' };
    return { band: 'A2 Elementary', cls: 'badge-gold' };
  }

  function rubricDescriptor(val) {
    if (val >= 9.0) return 'Xuất sắc — Tự nhiên, chính xác cao, đạt chuẩn C1.';
    if (val >= 7.5) return 'Tốt — Diễn đạt mạch lạc, ít lỗi nhỏ, đạt chuẩn B2.';
    if (val >= 5.5) return 'Đạt chuẩn B1 — Truyền tải được ý chính, còn vài lỗi cần sửa.';
    return 'Cần củng cố nền tảng — Nên giao thêm bài bổ trợ 3 phút.';
  }

  function mergeRichSubmissions(store) {
    store.submissions = Array.isArray(store.submissions) ? store.submissions : [];
    const byId = new Map(store.submissions.map(s => [s.id, s]));
    const merged = [];

    RICH_SEED_SUBMISSIONS.forEach(seed => {
      const existing = byId.get(seed.id);
      if (existing) {
        merged.push({
          ...seed,
          ...existing,
          // Always ensure rich fields exist even if older store had minimal object
          classCode: seed.classCode,
          prompt: existing.prompt || seed.prompt,
          essayText: existing.essayText || seed.essayText,
          highlights: existing.highlights || seed.highlights,
          words: existing.words || seed.words,
          aiRubric: existing.aiRubric || seed.aiRubric,
          aiDraftFeedback: existing.aiDraftFeedback || seed.aiDraftFeedback,
          rubric: existing.rubric || { ...seed.rubric },
          teacherPins: Array.isArray(existing.teacherPins) ? existing.teacherPins : [...(seed.teacherPins || [])]
        });
        byId.delete(seed.id);
      } else {
        merged.push(JSON.parse(JSON.stringify(seed)));
      }
    });

    // Keep any extra class submissions (exclude free-learner ai-graded ones from teacher queue)
    byId.forEach(extra => {
      if (extra.status !== 'ai-graded') {
        merged.push(extra);
      }
    });

    store.submissions = merged;
    window.LinguaFlowApp.saveStore(store);
    return merged;
  }

  function buildRadarSvg(values, labels, target = [7.5, 7.5, 7.5, 7.5]) {
    const cx = 86, cy = 76, rMax = 52;
    const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];

    const pt = (val, i) => {
      const r = (Math.max(0, Math.min(10, val)) / 10) * rMax;
      return `${(cx + r * Math.cos(angles[i])).toFixed(1)},${(cy + r * Math.sin(angles[i])).toFixed(1)}`;
    };

    const rings = [0.25, 0.5, 0.75, 1].map(f => {
      const pts = angles.map(a => `${(cx + rMax * f * Math.cos(a)).toFixed(1)},${(cy + rMax * f * Math.sin(a)).toFixed(1)}`).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="var(--border-strong)" stroke-width="1" opacity="0.55" />`;
    }).join('');

    const axes = angles.map(a =>
      `<line x1="${cx}" y1="${cy}" x2="${(cx + rMax * Math.cos(a)).toFixed(1)}" y2="${(cy + rMax * Math.sin(a)).toFixed(1)}" stroke="var(--border-strong)" stroke-width="1" opacity="0.55" />`
    ).join('');

    const targetPoly = target.map((v, i) => pt(v, i)).join(' ');
    const valPoly = values.map((v, i) => pt(v, i)).join(' ');
    const dots = values.map((v, i) => {
      const [x, y] = pt(v, i).split(',');
      return `<circle cx="${x}" cy="${y}" r="3.6" fill="var(--brand-teal)" stroke="#fff" stroke-width="1.4" />`;
    }).join('');

    const lblPos = [
      { x: cx, y: cy - rMax - 9, anchor: 'middle' },
      { x: cx + rMax + 7, y: cy + 4, anchor: 'start' },
      { x: cx, y: cy + rMax + 15, anchor: 'middle' },
      { x: cx - rMax - 7, y: cy + 4, anchor: 'end' }
    ];
    const lblSvg = labels.map((lb, i) =>
      `<text x="${lblPos[i].x}" y="${lblPos[i].y}" text-anchor="${lblPos[i].anchor}" font-size="10" font-weight="700" fill="var(--text-muted)">${esc(lb)}</text>`
    ).join('');

    return `
      <svg class="gs-radar-svg" viewBox="0 0 172 152" aria-label="Biểu đồ Radar Rubric 4 tiêu chí">
        ${rings}
        ${axes}
        <polygon points="${targetPoly}" fill="rgba(79,70,229,0.08)" stroke="var(--quiz-indigo)" stroke-width="1.3" stroke-dasharray="3 3" />
        <polygon points="${valPoly}" fill="rgba(13,148,136,0.26)" stroke="var(--brand-teal)" stroke-width="2.2" />
        ${dots}
        ${lblSvg}
      </svg>
    `;
  }

  function burstConfetti(anchorEl) {
    const rect = anchorEl ? anchorEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ['#14B8A6', '#F59E0B', '#4F46E5', '#10B981', '#F43F5E'];
    for (let i = 0; i < 22; i++) {
      const dot = document.createElement('span');
      dot.className = 'gs-confetti-dot';
      const angle = (Math.PI * 2 * i) / 22 + (Math.random() - 0.5) * 0.3;
      const dist = 55 + Math.random() * 85;
      dot.style.left = `${cx}px`;
      dot.style.top = `${cy}px`;
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      dot.style.setProperty('--dy', `${Math.sin(angle) * dist - 20}px`);
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 950);
    }
  }

  function mountGradingStudio() {
    const store = window.LinguaFlowApp.getStore();
    let submissions = mergeRichSubmissions(store);

    let filterMode = 'ALL'; // ALL | pending | graded | Speaking | Writing
    let activeId = (submissions.find(s => s.status === 'pending') || submissions[0])?.id;
    let selectedHighlightId = null;
    let selectedWordIdx = null;
    let hideAiHighlights = false;

    // Audio playback state
    let isPlaying = false;
    let playProgress = 0; // 0..1
    let playbackRate = 1.0;
    let audioTimer = null;
    let waveBars = [];

    const els = {
      queueRail: document.getElementById('gs-queue-rail'),
      progressText: document.getElementById('gs-progress-text'),
      progressBar: document.getElementById('gs-progress-bar'),
      leftPane: document.getElementById('gs-left-pane'),
      rightPane: document.getElementById('gs-right-pane'),
      filters: document.getElementById('gs-filters'),
      prevBtn: document.getElementById('gs-prev-btn'),
      nextBtn: document.getElementById('gs-next-btn')
    };

    function getFilteredList() {
      const selectedCls = window.LinguaFlowApp.getSelectedTeacherClass();
      return submissions.filter(s => {
        const clsOk = selectedCls === 'ALL' || !s.classCode || s.classCode === selectedCls || s.classCode === 'LF-67TTNT1';
        if (!clsOk) return false;
        if (filterMode === 'pending') return s.status !== 'graded';
        if (filterMode === 'graded') return s.status === 'graded';
        if (filterMode === 'Speaking' || filterMode === 'Writing') return s.type === filterMode;
        return true;
      });
    }

    function getActiveSub() {
      const list = getFilteredList();
      let sub = list.find(s => s.id === activeId);
      if (!sub && list.length) {
        sub = list[0];
        activeId = sub.id;
      }
      return sub || null;
    }

    function stopAudio() {
      isPlaying = false;
      if (audioTimer) {
        clearInterval(audioTimer);
        audioTimer = null;
      }
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      const btn = document.getElementById('gs-play-btn');
      if (btn) btn.textContent = '▶';
      document.querySelectorAll('.gs-word-chip.speaking-now').forEach(el => el.classList.remove('speaking-now'));
    }

    function generateWaveBars(seedStr) {
      let h = 2166136261;
      for (let i = 0; i < seedStr.length; i++) {
        h ^= seedStr.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      const bars = [];
      for (let i = 0; i < 64; i++) {
        h = Math.imul(h ^ (i * 31), 16777619);
        const norm = ((h >>> 0) % 100) / 100;
        const env = Math.sin((i / 63) * Math.PI);
        bars.push(0.18 + norm * 0.65 * (0.45 + 0.55 * env));
      }
      return bars;
    }

    function drawWaveform() {
      const canvas = document.getElementById('gs-wave-canvas');
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);

      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const count = waveBars.length || 64;
      const gap = 3;
      const barW = Math.max(2, (w - gap * (count - 1)) / count);
      const splitX = playProgress * w;

      for (let i = 0; i < count; i++) {
        const x = i * (barW + gap);
        const bh = Math.max(6, waveBars[i] * (h - 12));
        const y = (h - bh) / 2;
        ctx.fillStyle = x <= splitX ? '#2DD4BF' : 'rgba(255, 255, 255, 0.32)';
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, y, barW, bh, 3);
        else ctx.rect(x, y, barW, bh);
        ctx.fill();
      }
    }

    function fmtTime(sec) {
      const s = Math.max(0, Math.round(sec));
      return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    }

    function renderQueue() {
      const list = getFilteredList();
      const total = submissions.length;
      const graded = submissions.filter(s => s.status === 'graded').length;
      const pct = total ? Math.round((graded / total) * 100) : 0;

      if (els.progressText) els.progressText.textContent = `Đã chấm ${graded} / ${total} bài (${pct}%)`;
      if (els.progressBar) els.progressBar.style.width = `${pct}%`;

      if (!els.queueRail) return;
      if (!list.length) {
        els.queueRail.innerHTML = `<div class="state-empty" style="width:100%;padding:18px;">Không có bài nộp nào khớp bộ lọc hiện tại.</div>`;
        return;
      }

      els.queueRail.innerHTML = list.map(s => {
        const initials = s.student.split(' ').slice(-2).map(w => w[0]).join('').toUpperCase();
        const isAct = s.id === activeId;
        const typeIcon = s.type === 'Speaking' ? '🎙️' : '✍️';
        return `
          <button type="button" class="gs-queue-card ${isAct ? 'active' : ''}" data-sub-id="${esc(s.id)}">
            <div class="gs-q-avatar">${esc(initials)}</div>
            <div class="gs-q-info">
              <div class="gs-q-name">${esc(s.student)}</div>
              <div class="gs-q-meta">
                <span>${typeIcon} ${esc(s.type)}</span>
                <span>• ${esc(s.classCode || 'LOP01')}</span>
              </div>
            </div>
            <span class="gs-q-status ${s.status === 'graded' ? 'graded' : 'pending'}">
              ${s.status === 'graded' ? `${Number(s.score).toFixed(1)}` : 'Chờ'}
            </span>
          </button>
        `;
      }).join('');
    }

    function renderEssayHtml(sub) {
      const raw = sub.essayText || '';
      const hlMap = new Map((sub.highlights || []).map(h => [h.id, h]));
      const parts = raw.split(/(\[\[[^\]]+\]\])/g);
      return parts.map(part => {
        const m = part.match(/^\[\[([^|]+)\|([^\]]+)\]\]$/);
        if (!m) return esc(part);
        const [, hid, text] = m;
        const info = hlMap.get(hid);
        if (!info) return esc(text);
        const act = selectedHighlightId === hid ? 'active' : '';
        return `<mark class="ai-hl ${esc(info.category)} ${act}" data-hl-id="${esc(hid)}" title="Bấm để xem gợi ý AI">${esc(text)}</mark>`;
      }).join('');
    }

    function renderWritingPane(sub) {
      const hls = sub.highlights || [];
      if (!selectedHighlightId && hls.length) selectedHighlightId = hls[0].id;
      const activeHl = hls.find(h => h.id === selectedHighlightId) || hls[0] || null;
      const wordCount = (sub.essayText || '').replace(/\[\[[^|]+\|([^\]]+)\]\]/g, '$1').trim().split(/\s+/).filter(Boolean).length;

      const inspectorHtml = activeHl ? `
        <div class="gs-inspector" id="gs-ai-inspector">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="badge ${activeHl.category === 'grammar' ? 'badge-coral' : activeHl.category === 'vocab' ? 'badge-gold' : 'badge-indigo'}">✨ AI phát hiện • ${esc(activeHl.label)}</span>
            <small style="color:var(--text-muted);">Bấm vào cụm từ được tô màu để chuyển</small>
          </div>
          <div class="gs-inspector-diff">
            <span class="gs-diff-old">${esc(activeHl.original)}</span>
            <span style="font-weight:800;color:var(--text-muted);">→</span>
            <span class="gs-diff-new">${esc(activeHl.suggestion)}</span>
          </div>
          <p style="font-size:13px;color:var(--text-secondary);">${esc(activeHl.explain)}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:2px;">
            <button type="button" class="btn btn-primary btn-sm" id="gs-insert-hl-btn">✓ Chèn góp ý này vào lời phê</button>
          </div>
        </div>
      ` : '';

      const pinsHtml = (sub.teacherPins || []).length ? `
        <div>
          <div style="font-size:12px;font-weight:800;color:var(--text-muted);text-transform:uppercase;letter-spacing:.04em;margin-bottom:8px;">📌 Ghi chú Giảng viên đã ghim (${sub.teacherPins.length})</div>
          <div class="gs-pins-list">
            ${sub.teacherPins.map(p => `
              <div class="gs-pin-item">
                <div>
                  <div style="font-size:12px;color:var(--brand-teal);font-weight:700;">"${esc(p.quote)}"</div>
                  <div style="color:var(--text-primary);margin-top:2px;">${esc(p.note)}</div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" data-del-pin="${esc(p.id)}" title="Xóa ghi chú">✕</button>
              </div>
            `).join('')}
          </div>
        </div>
      ` : '';

      return `
        <div class="gs-sub-banner">
          <div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <span class="badge badge-indigo">✍️ Writing</span>
              <span class="badge badge-teal">${esc(sub.classCode || 'LOP01')} • ${esc(sub.level || 'B1')}</span>
              <span class="badge badge-muted">${wordCount} từ</span>
            </div>
            <h2 class="gs-sub-title">${esc(sub.title)}</h2>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">Sinh viên: <strong style="color:var(--text-primary);">${esc(sub.student)}</strong> • Nộp lúc ${esc(sub.submittedAt)}</div>
          </div>
        </div>

        <div class="gs-sub-prompt"><strong>Đề bài:</strong> ${esc(sub.prompt || '')}</div>

        <div class="gs-legend-bar">
          <div class="gs-legend-items">
            <span><i class="gs-dot" style="background:var(--alert-coral);"></i>Ngữ pháp</span>
            <span><i class="gs-dot" style="background:var(--effort-gold);"></i>Từ vựng</span>
            <span><i class="gs-dot" style="background:var(--quiz-indigo);"></i>Mạch lạc</span>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;font-weight:600;">
              <input type="checkbox" id="gs-toggle-ai-hl" ${!hideAiHighlights ? 'checked' : ''} /> Hiện AI Highlight
            </label>
            <button type="button" class="btn btn-secondary btn-sm" id="gs-pin-selection-btn">📌 Ghim nhận xét đoạn bôi đen</button>
          </div>
        </div>

        <div class="gs-essay-box ${hideAiHighlights ? 'hide-ai' : ''}" id="gs-essay-box">${renderEssayHtml(sub)}</div>
        ${inspectorHtml}
        ${pinsHtml}
      `;
    }

    function renderSpeakingPane(sub) {
      const words = sub.words || [];
      if (selectedWordIdx === null) {
        const firstErr = words.findIndex(w => w.score < 80);
        selectedWordIdx = firstErr >= 0 ? firstErr : 0;
      }
      const selWord = words[selectedWordIdx] || words[0];

      const wordInspector = selWord ? `
        <div class="gs-inspector">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="display:flex;align-items:center;gap:8px;">
              <strong style="font-size:16px;color:var(--text-primary);">${esc(selWord.w)}</strong>
              <span class="mono" style="font-size:13px;color:var(--quiz-indigo);">${esc(selWord.ipa)}</span>
              <span class="badge ${selWord.score >= 85 ? 'badge-green' : selWord.score >= 65 ? 'badge-gold' : 'badge-coral'}">Chuẩn ${selWord.score}%</span>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="gs-speak-word-btn">🔊 Nghe phát âm chuẩn</button>
          </div>
          <p style="font-size:13px;color:var(--text-secondary);">
            ${selWord.tip ? `💡 <strong>Mẹo sửa khẩu hình:</strong> ${esc(selWord.tip)}` : '✅ Sinh viên phát âm rõ ràng, trọng âm và âm cuối đạt chuẩn.'}
          </p>
          ${selWord.tip ? `<div><button type="button" class="btn btn-primary btn-sm" id="gs-insert-ipa-btn">✓ Chèn mẹo sửa từ "${esc(selWord.w)}" vào lời phê</button></div>` : ''}
        </div>
      ` : '';

      return `
        <div class="gs-sub-banner">
          <div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <span class="badge badge-teal">🎙️ Speaking</span>
              <span class="badge badge-indigo">${esc(sub.classCode || 'LOP01')} • ${esc(sub.level || 'B1')}</span>
              <span class="badge badge-muted">${fmtTime(sub.durationSec || 40)}</span>
            </div>
            <h2 class="gs-sub-title">${esc(sub.title)}</h2>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">Sinh viên: <strong style="color:var(--text-primary);">${esc(sub.student)}</strong> • Nộp lúc ${esc(sub.submittedAt)}</div>
          </div>
        </div>

        <div class="gs-sub-prompt"><strong>Đề bài:</strong> ${esc(sub.prompt || '')}</div>

        <div class="gs-audio-card">
          <div class="gs-audio-top">
            <div style="display:flex;align-items:center;gap:12px;">
              <button type="button" class="gs-play-btn" id="gs-play-btn" aria-label="Phát hoặc tạm dừng bài nói">${isPlaying ? '⏸' : '▶'}</button>
              <div>
                <div style="font-weight:700;font-size:14px;">Bản thu Speaking • AI Đồng bộ Transcript</div>
                <div class="mono" style="font-size:12px;opacity:.85;" id="gs-audio-time">${fmtTime(playProgress * (sub.durationSec || 40))} / ${fmtTime(sub.durationSec || 40)}</div>
              </div>
            </div>
            <div class="gs-speed-group" id="gs-speed-group">
              ${[0.75, 1.0, 1.25].map(sp => `<button type="button" class="gs-speed-btn ${playbackRate === sp ? 'active' : ''}" data-speed="${sp}">${sp}x</button>`).join('')}
            </div>
          </div>
          <div class="gs-wave-wrap" id="gs-wave-wrap" title="Bấm vào sóng âm để tua">
            <canvas class="gs-wave-canvas" id="gs-wave-canvas"></canvas>
          </div>
          <div class="gs-audio-metrics">
            <span>⚡ Tốc độ: <strong>${sub.wpm || 130} WPM</strong></span>
            <span>🎯 Độ rõ IPA: <strong>${sub.clarityPct || 86}%</strong></span>
            <span>👆 Bấm bất kỳ từ nào bên dưới để nghe mẫu &amp; xem lỗi</span>
          </div>
        </div>

        <div class="gs-ipa-transcript" id="gs-ipa-transcript">
          ${words.map((w, idx) => {
            const cls = w.score >= 85 ? 'ok' : w.score >= 65 ? 'warn' : 'err';
            const sel = idx === selectedWordIdx ? 'selected' : '';
            return `
              <button type="button" class="gs-word-chip ${cls} ${sel}" data-word-idx="${idx}">
                <span class="w-txt">${esc(w.w)}</span>
                <span class="w-ipa">${esc(w.ipa)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${wordInspector}
      `;
    }

    function computeAverage(rubric) {
      const vals = [rubric.c1, rubric.c2, rubric.c3, rubric.c4].map(Number);
      const avg = vals.reduce((a, b) => a + b, 0) / 4;
      return Math.round(avg * 10) / 10;
    }

    function renderRightPane(sub) {
      const meta = RUBRIC_META[sub.type] || RUBRIC_META.Writing;
      const rub = sub.rubric || { c1: 8.0, c2: 8.0, c3: 8.0, c4: 8.0 };
      const avg = computeAverage(rub);
      const cefr = scoreToCefr(avg);
      const chips = QUICK_CHIPS[sub.type] || QUICK_CHIPS.Writing;

      els.rightPane.innerHTML = `
        <div class="gs-score-hero">
          <div>
            <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:.05em;">Tổng điểm Rubric</div>
            <div class="gs-big-score" id="gs-big-score">${avg.toFixed(1)} <span>/ 10</span></div>
            <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <span class="badge ${cefr.cls}" id="gs-cefr-badge">${cefr.band}</span>
              ${sub.status === 'graded' ? '<span class="badge badge-green">✓ Đã lưu</span>' : '<span class="badge badge-gold">Chưa chấm</span>'}
            </div>
            <div style="font-size:11px;color:var(--text-muted);margin-top:8px;">
              <span style="color:var(--brand-teal);font-weight:700;">●</span> Điểm SV &nbsp;
              <span style="color:var(--quiz-indigo);font-weight:700;">---</span> Mục tiêu lớp (7.5)
            </div>
          </div>
          <div class="gs-radar-wrap" id="gs-radar-wrap">
            ${buildRadarSvg([rub.c1, rub.c2, rub.c3, rub.c4], meta.map(m => m.short))}
          </div>
        </div>

        <button type="button" class="gs-ai-suggest-btn" id="gs-ai-suggest-btn">
          ✨ AI Đề xuất điểm Rubric &amp; soạn lời phê mẫu
        </button>

        <div class="gs-rubric-list">
          ${meta.map(m => `
            <div class="gs-rubric-row">
              <div class="gs-rubric-top">
                <div>
                  <span class="gs-rubric-name">${esc(m.label)}</span>
                  <small style="color:var(--text-muted);margin-left:5px;">(${esc(m.vi)})</small>
                </div>
                <span class="gs-rubric-val" id="val-${m.key}">${Number(rub[m.key]).toFixed(1)}</span>
              </div>
              <input type="range" class="gs-slider" min="3" max="10" step="0.5" value="${rub[m.key]}" data-rubric-key="${m.key}" />
              <div class="gs-rubric-desc" id="desc-${m.key}">${rubricDescriptor(rub[m.key])}</div>
            </div>
          `).join('')}
        </div>

        <div>
          <label class="form-label" for="gs-feedback-text" style="display:block;margin-bottom:6px;">💬 Nhận xét cá nhân hóa cho ${esc(sub.student)}</label>
          <div class="gs-chips" id="gs-quick-chips" style="margin-bottom:8px;">
            ${chips.map(c => `<button type="button" class="gs-chip" data-chip="${esc(c)}">+ ${esc(c)}</button>`).join('')}
          </div>
          <textarea class="textarea" id="gs-feedback-text" rows="4" placeholder="Nhập lời phê hoặc bấm 'AI Đề xuất' / chọn các thẻ gợi ý bên trên...">${esc(sub.feedback || '')}</textarea>
        </div>

        <label class="gs-praise-toggle ${sub.praiseBonus ? 'checked' : ''}" id="gs-praise-label">
          <div style="display:flex;align-items:center;gap:10px;">
            <input type="checkbox" id="gs-praise-check" ${sub.praiseBonus ? 'checked' : ''} />
            <div>
              <strong style="font-size:13px;color:var(--effort-gold-text);display:block;">🌟 Tặng lời khen &amp; +2 Sao Nỗ Lực</strong>
              <small style="font-size:11.5px;color:var(--text-secondary);">Gửi huy hiệu khen thưởng trực tiếp vào hồ sơ sinh viên</small>
            </div>
          </div>
          <span class="badge badge-gold">+2 ⭐</span>
        </label>

        <div class="gs-footer-actions">
          <button type="button" class="btn btn-primary" style="flex:1;" id="gs-save-btn">💾 Lưu điểm &amp; Gửi SV</button>
          <button type="button" class="btn btn-secondary" id="gs-save-next-btn">Lưu &amp; Bài tiếp →</button>
        </div>
      `;

      bindRightPaneEvents(sub);
    }

    function updateLiveScoreUI(sub) {
      const meta = RUBRIC_META[sub.type] || RUBRIC_META.Writing;
      const rub = sub.rubric;
      const avg = computeAverage(rub);
      const cefr = scoreToCefr(avg);

      const big = document.getElementById('gs-big-score');
      if (big) big.innerHTML = `${avg.toFixed(1)} <span>/ 10</span>`;
      const badge = document.getElementById('gs-cefr-badge');
      if (badge) {
        badge.className = `badge ${cefr.cls}`;
        badge.textContent = cefr.band;
      }
      const radar = document.getElementById('gs-radar-wrap');
      if (radar) radar.innerHTML = buildRadarSvg([rub.c1, rub.c2, rub.c3, rub.c4], meta.map(m => m.short));
    }

    function appendToFeedback(text) {
      const ta = document.getElementById('gs-feedback-text');
      const sub = getActiveSub();
      if (!ta || !sub) return;
      const cur = ta.value.trim();
      if (cur.includes(text)) {
        window.LinguaFlowApp.toast('Góp ý này đã có trong khung lời phê.');
        return;
      }
      ta.value = cur ? `${cur}\n• ${text}` : `• ${text}`;
      sub.feedback = ta.value;
      ta.focus();
    }

    function saveCurrentGrade(advanceNext, anchorBtn) {
      const sub = getActiveSub();
      if (!sub) return;
      const ta = document.getElementById('gs-feedback-text');
      const praiseCheck = document.getElementById('gs-praise-check');
      sub.feedback = ta ? ta.value.trim() : sub.feedback;
      const wasPraised = Boolean(sub.praiseBonus);
      sub.praiseBonus = praiseCheck ? praiseCheck.checked : false;
      sub.score = computeAverage(sub.rubric);
      sub.status = 'graded';

      const freshStore = window.LinguaFlowApp.getStore();
      freshStore.submissions = submissions;
      if (sub.praiseBonus && !wasPraised) {
        const stu = (freshStore.users || []).find(u => u.id === sub.userId || u.name === sub.student);
        if (stu) {
          stu.stars = (stu.stars || 0) + 2;
          stu.weeklyStars = (stu.weeklyStars || 0) + 2;
        }
      }
      window.LinguaFlowApp.saveStore(freshStore);

      // Update sidebar pill & right panel if present
      const pendingCount = submissions.filter(s => s.status !== 'graded').length;
      document.querySelectorAll('a[href="teacher-grading.html"] .nav-pill').forEach(p => {
        p.textContent = pendingCount > 0 ? String(pendingCount) : '✓';
      });
      if (window.LinguaFlowApp.refreshRightPanel) window.LinguaFlowApp.refreshRightPanel();

      if (sub.praiseBonus || sub.score >= 8.5) {
        burstConfetti(anchorBtn);
      }

      window.LinguaFlowApp.toast(
        sub.praiseBonus
          ? `🌟 Đã chấm ${sub.score.toFixed(1)}/10 & tặng +2 Sao Nỗ Lực cho ${sub.student}!`
          : `✅ Đã lưu điểm ${sub.score.toFixed(1)}/10 cho ${sub.student}!`,
        sub.praiseBonus ? 'gold' : 'teal'
      );

      if (advanceNext) {
        const list = getFilteredList();
        const nextPending = list.find(s => s.id !== sub.id && s.status !== 'graded');
        const idx = list.findIndex(s => s.id === sub.id);
        const nextItem = nextPending || list[(idx + 1) % list.length];
        if (nextItem && nextItem.id !== sub.id) {
          selectSubmission(nextItem.id);
          return;
        }
      }
      renderQueue();
      renderRightPane(sub);
    }

    function bindLeftPaneEvents(sub) {
      if (sub.type === 'Writing') {
        const box = document.getElementById('gs-essay-box');
        box?.addEventListener('click', (e) => {
          const mk = e.target.closest('mark[data-hl-id]');
          if (!mk || hideAiHighlights) return;
          selectedHighlightId = mk.dataset.hlId;
          renderWorkspace();
        });

        document.getElementById('gs-toggle-ai-hl')?.addEventListener('change', (e) => {
          hideAiHighlights = !e.target.checked;
          box?.classList.toggle('hide-ai', hideAiHighlights);
        });

        document.getElementById('gs-insert-hl-btn')?.addEventListener('click', () => {
          const hl = (sub.highlights || []).find(h => h.id === selectedHighlightId);
          if (hl) {
            appendToFeedback(`Sửa "${hl.original}" → "${hl.suggestion}": ${hl.explain}`);
            window.LinguaFlowApp.toast('✓ Đã chèn góp ý AI vào lời phê.');
          }
        });

        document.getElementById('gs-pin-selection-btn')?.addEventListener('click', () => {
          const selText = (window.getSelection()?.toString() || '').trim();
          const quote = selText || prompt('Nhập cụm từ trong bài viết muốn ghim nhận xét:', '');
          if (!quote) return;
          const note = prompt(`Nhập nhận xét riêng của Giảng viên cho "${quote.slice(0, 60)}":`, 'Ý diễn đạt rất tốt!');
          if (!note) return;
          sub.teacherPins = sub.teacherPins || [];
          sub.teacherPins.push({ id: 'pin-' + Date.now(), quote: quote.slice(0, 120), note: note.trim() });
          const st = window.LinguaFlowApp.getStore();
          st.submissions = submissions;
          window.LinguaFlowApp.saveStore(st);
          renderWorkspace();
          window.LinguaFlowApp.toast('📌 Đã ghim nhận xét vào bài viết!');
        });

        els.leftPane.querySelectorAll('[data-del-pin]').forEach(btn => {
          btn.addEventListener('click', () => {
            sub.teacherPins = (sub.teacherPins || []).filter(p => p.id !== btn.dataset.delPin);
            const st = window.LinguaFlowApp.getStore();
            st.submissions = submissions;
            window.LinguaFlowApp.saveStore(st);
            renderWorkspace();
          });
        });
      } else {
        // Speaking Mode Events
        waveBars = generateWaveBars(sub.id);
        requestAnimationFrame(drawWaveform);

        const playBtn = document.getElementById('gs-play-btn');
        const waveWrap = document.getElementById('gs-wave-wrap');
        const timeEl = document.getElementById('gs-audio-time');
        const words = sub.words || [];
        const dur = sub.durationSec || 40;

        function syncKaraokeHighlight() {
          const idx = Math.min(words.length - 1, Math.floor(playProgress * words.length));
          document.querySelectorAll('.gs-word-chip').forEach((el, i) => {
            el.classList.toggle('speaking-now', isPlaying && i === idx);
          });
          if (timeEl) timeEl.textContent = `${fmtTime(playProgress * dur)} / ${fmtTime(dur)}`;
          drawWaveform();
        }

        playBtn?.addEventListener('click', () => {
          if (isPlaying) {
            stopAudio();
            return;
          }
          isPlaying = true;
          if (playProgress >= 0.99) playProgress = 0;
          playBtn.textContent = '⏸';

          if ('speechSynthesis' in window && words.length) {
            window.speechSynthesis.cancel();
            const startIdx = Math.floor(playProgress * words.length);
            const utt = new SpeechSynthesisUtterance(words.slice(startIdx).map(w => w.w).join(' '));
            utt.lang = 'en-US';
            utt.rate = playbackRate * 0.92;
            utt.onend = () => {
              playProgress = 1;
              syncKaraokeHighlight();
              stopAudio();
            };
            window.speechSynthesis.speak(utt);
          }

          const step = (0.08 * playbackRate) / Math.max(8, dur * 0.4);
          audioTimer = setInterval(() => {
            playProgress = Math.min(1, playProgress + step);
            syncKaraokeHighlight();
            if (playProgress >= 1) stopAudio();
          }, 80);
        });

        waveWrap?.addEventListener('click', (e) => {
          const rect = waveWrap.getBoundingClientRect();
          playProgress = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          syncKaraokeHighlight();
        });

        document.getElementById('gs-speed-group')?.addEventListener('click', (e) => {
          const b = e.target.closest('[data-speed]');
          if (!b) return;
          playbackRate = Number(b.dataset.speed) || 1.0;
          document.querySelectorAll('.gs-speed-btn').forEach(x => x.classList.toggle('active', x === b));
          if (isPlaying) {
            stopAudio();
            playBtn?.click();
          }
        });

        document.getElementById('gs-ipa-transcript')?.addEventListener('click', (e) => {
          const chip = e.target.closest('[data-word-idx]');
          if (!chip) return;
          selectedWordIdx = Number(chip.dataset.wordIdx);
          const wObj = words[selectedWordIdx];
          if (wObj) window.LinguaFlowApp.speak(wObj.w.replace(/[.,!?]/g, ''));
          renderWorkspace();
        });

        document.getElementById('gs-speak-word-btn')?.addEventListener('click', () => {
          const wObj = words[selectedWordIdx];
          if (wObj) window.LinguaFlowApp.speak(wObj.w.replace(/[.,!?]/g, ''));
        });

        document.getElementById('gs-insert-ipa-btn')?.addEventListener('click', () => {
          const wObj = words[selectedWordIdx];
          if (wObj && wObj.tip) {
            appendToFeedback(`Phát âm "${wObj.w}" (${wObj.ipa}): ${wObj.tip}`);
            window.LinguaFlowApp.toast(`✓ Đã chèn mẹo phát âm "${wObj.w}" vào lời phê.`);
          }
        });
      }
    }

    function bindRightPaneEvents(sub) {
      els.rightPane.querySelectorAll('[data-rubric-key]').forEach(slider => {
        slider.addEventListener('input', () => {
          const k = slider.dataset.rubricKey;
          const v = Number(slider.value);
          sub.rubric[k] = v;
          const valEl = document.getElementById(`val-${k}`);
          if (valEl) valEl.textContent = v.toFixed(1);
          const descEl = document.getElementById(`desc-${k}`);
          if (descEl) descEl.textContent = rubricDescriptor(v);
          updateLiveScoreUI(sub);
        });
      });

      document.getElementById('gs-ai-suggest-btn')?.addEventListener('click', () => {
        sub.rubric = { ...(sub.aiRubric || { c1: 8.0, c2: 8.0, c3: 8.0, c4: 8.0 }) };
        sub.feedback = sub.aiDraftFeedback || sub.aiHint || '';
        renderRightPane(sub);
        window.LinguaFlowApp.toast('✨ AI đã điền điểm Rubric CEFR & soạn sẵn lời phê cá nhân hóa!', 'gold');
      });

      document.getElementById('gs-quick-chips')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-chip]');
        if (!b) return;
        appendToFeedback(b.dataset.chip);
      });

      document.getElementById('gs-feedback-text')?.addEventListener('input', (e) => {
        sub.feedback = e.target.value;
      });

      document.getElementById('gs-praise-check')?.addEventListener('change', (e) => {
        sub.praiseBonus = e.target.checked;
        document.getElementById('gs-praise-label')?.classList.toggle('checked', e.target.checked);
      });

      document.getElementById('gs-save-btn')?.addEventListener('click', (e) => saveCurrentGrade(false, e.currentTarget));
      document.getElementById('gs-save-next-btn')?.addEventListener('click', (e) => saveCurrentGrade(true, e.currentTarget));
    }

    function renderWorkspace() {
      const sub = getActiveSub();
      if (!sub) {
        els.leftPane.innerHTML = '<div class="state-empty" style="padding:36px;">Chọn một bài nộp hoặc đổi bộ lọc để bắt đầu chấm bài.</div>';
        els.rightPane.innerHTML = '<div class="state-empty" style="padding:36px;">Chưa có bài nộp được chọn.</div>';
        return;
      }
      els.leftPane.innerHTML = sub.type === 'Speaking' ? renderSpeakingPane(sub) : renderWritingPane(sub);
      bindLeftPaneEvents(sub);
      renderRightPane(sub);
    }

    function selectSubmission(id) {
      stopAudio();
      activeId = id;
      selectedHighlightId = null;
      selectedWordIdx = null;
      playProgress = 0;
      renderQueue();
      renderWorkspace();
    }

    function stepQueue(delta) {
      const list = getFilteredList();
      if (list.length < 2) return;
      const idx = list.findIndex(s => s.id === activeId);
      const nextIdx = (idx + delta + list.length) % list.length;
      selectSubmission(list[nextIdx].id);
    }

    // Bind global studio controls
    els.queueRail?.addEventListener('click', (e) => {
      const card = e.target.closest('[data-sub-id]');
      if (!card) return;
      selectSubmission(card.dataset.subId);
    });

    els.filters?.addEventListener('click', (e) => {
      const pill = e.target.closest('[data-filter]');
      if (!pill) return;
      filterMode = pill.dataset.filter;
      els.filters.querySelectorAll('[data-filter]').forEach(p => p.classList.toggle('active', p === pill));
      stopAudio();
      renderQueue();
      renderWorkspace();
    });

    els.prevBtn?.addEventListener('click', () => stepQueue(-1));
    els.nextBtn?.addEventListener('click', () => stepQueue(1));

    document.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'j' || e.key === 'J') stepQueue(1);
      if (e.key === 'k' || e.key === 'K') stepQueue(-1);
    });

    window.addEventListener('resize', () => drawWaveform());
    window.addEventListener('lf:teacher-class-change', () => {
      stopAudio();
      renderQueue();
      renderWorkspace();
    });

    renderQueue();
    renderWorkspace();
  }

  window.LinguaFlowGradingStudio = { mountGradingStudio };
})();
