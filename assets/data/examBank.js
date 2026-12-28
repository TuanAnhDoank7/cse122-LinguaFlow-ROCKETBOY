/* =========================================================
   LinguaFlow 4-Skill Exam & Quiz Bank (CORS-safe fallback)
   32 4-Skill Exams (8 per skill) + 32 10-Question Quizzes (320 items)
   Synced 1:1 with db.json -> skillExams & skillQuizzes
   ========================================================= */
window.LINGUAFLOW_EXAM_BANK = {
  "skillExams": [
    {
      "id": "ex-ls-a1a2-1",
      "skill": "Listening",
      "level": "A1-A2",
      "title": "Đề 1: Đăng ký Thẻ Thư viện & Giờ Mở cửa Đại học",
      "description": "Nghe hội thoại tại quầy thư viện về phí làm thẻ, số sách được mượn, giờ mở cửa và phòng tự học.",
      "durationMinutes": 12,
      "questionCount": 8,
      "source": "Chuẩn British Council / ELLLO • CEFR A1-A2",
      "transcript": [
        {
          "speaker": "Staff",
          "en": "Good morning! Welcome to the central university library. How can I help you today?",
          "vi": "Chào buổi sáng! Chào mừng tới thư viện trung tâm đại học. Tôi có thể giúp gì cho bạn hôm nay?"
        },
        {
          "speaker": "Student",
          "en": "Hi, I am a first-year student and I would like to register for a library card.",
          "vi": "Chào cô, em là sinh viên năm nhất và muốn đăng ký làm thẻ thư viện ạ."
        },
        {
          "speaker": "Staff",
          "en": "Sure! Standard student cards are completely free. Just show me your student ID card.",
          "vi": "Được chứ! Thẻ sinh viên tiêu chuẩn hoàn toàn miễn phí. Bạn chỉ cần đưa thẻ sinh viên cho tôi xem."
        },
        {
          "speaker": "Student",
          "en": "Here it is. How many books can I borrow at one time?",
          "vi": "Đây ạ. Em có thể mượn tối đa bao nhiêu cuốn sách cùng một lúc?"
        },
        {
          "speaker": "Staff",
          "en": "You can borrow up to six books for two weeks. If you return a book late, the fine is fifty cents per day.",
          "vi": "Bạn có thể mượn tối đa 6 cuốn sách trong 2 tuần. Nếu trả sách trễ, phí phạt là 50 xu mỗi ngày."
        },
        {
          "speaker": "Student",
          "en": "Got it. What are the opening hours, and is there a quiet study room?",
          "vi": "Em hiểu rồi. Giờ mở cửa như thế nào và có phòng tự học yên tĩnh không ạ?"
        },
        {
          "speaker": "Staff",
          "en": "We open at seven thirty in the morning and close at nine in the evening from Monday to Saturday. On Sunday we are closed.",
          "vi": "Thư viện mở cửa lúc 7h30 sáng và đóng cửa lúc 9h tối từ thứ Hai đến thứ Bảy. Chủ nhật thư viện đóng cửa."
        },
        {
          "speaker": "Staff",
          "en": "The quiet study room is on the third floor, and you can also use free Wi-Fi everywhere in the building.",
          "vi": "Phòng tự học yên tĩnh nằm ở tầng 3, và bạn cũng có thể dùng Wi-Fi miễn phí ở khắp tòa nhà."
        }
      ],
      "questions": [
        {
          "q": "Who is the visitor at the library?",
          "options": [
            "A first-year student",
            "A visiting professor",
            "A new librarian",
            "A parent"
          ],
          "answer": 0,
          "explain": "Sinh viên nói rõ: 'I am a first-year student'."
        },
        {
          "q": "How much does a standard student library card cost?",
          "options": [
            "It is free",
            "Fifty cents",
            "Six dollars",
            "Two dollars"
          ],
          "answer": 0,
          "explain": "Nhân viên nói: 'Standard student cards are completely free.'"
        },
        {
          "q": "What document does the student need to show?",
          "options": [
            "A passport",
            "A student ID card",
            "A driver's license",
            "A bank card"
          ],
          "answer": 1,
          "explain": "'Just show me your student ID card.' → cần xuất trình thẻ sinh viên."
        },
        {
          "q": "How many books can a student borrow at once?",
          "options": [
            "Two books",
            "Four books",
            "Six books",
            "Eight books"
          ],
          "answer": 2,
          "explain": "'You can borrow up to six books for two weeks.'"
        },
        {
          "q": "What is the late fine per day?",
          "options": [
            "Twenty cents",
            "Fifty cents",
            "One dollar",
            "Two dollars"
          ],
          "answer": 1,
          "explain": "'the fine is fifty cents per day' → 50 xu/ngày."
        },
        {
          "q": "What time does the library open on weekdays?",
          "options": [
            "7:00 a.m.",
            "7:30 a.m.",
            "8:00 a.m.",
            "9:00 a.m."
          ],
          "answer": 1,
          "explain": "'We open at seven thirty in the morning' → 7:30 sáng."
        },
        {
          "q": "When is the library closed?",
          "options": [
            "On Friday",
            "On Saturday",
            "On Sunday",
            "On Monday"
          ],
          "answer": 2,
          "explain": "'On Sunday we are closed.' → đóng cửa vào Chủ nhật."
        },
        {
          "q": "Where is the quiet study room located?",
          "options": [
            "On the first floor",
            "On the second floor",
            "On the third floor",
            "In the basement"
          ],
          "answer": 2,
          "explain": "'The quiet study room is on the third floor' → tầng 3."
        }
      ],
      "audioScript": "Good morning! Welcome to the central university library. How can I help you today? Hi, I am a first-year student and I would like to register for a library card. Sure! Standard student cards are completely free. Just show me your student ID card. Here it is. How many books can I borrow at one time? You can borrow up to six books for two weeks. If you return a book late, the fine is fifty cents per day. Got it. What are the opening hours, and is there a quiet study room? We open at seven thirty in the morning and close at nine in the evening from Monday to Saturday. On Sunday we are closed. The quiet study room is on the third floor, and you can also use free Wi-Fi everywhere in the building."
    },
    {
      "id": "ex-ls-a1a2-2",
      "skill": "Listening",
      "level": "A1-A2",
      "title": "Đề 2: Đặt Bàn Nhà Hàng & Gọi Món Cho Nhóm Bạn",
      "description": "Luyện nghe thông tin đặt bàn qua điện thoại: số lượng khách, giờ đến, món ăn kiêng và địa chỉ.",
      "durationMinutes": 12,
      "questionCount": 8,
      "source": "Chuẩn ELLLO / Cambridge Key • CEFR A1-A2",
      "transcript": [
        {
          "speaker": "Host",
          "en": "Hello, Green Garden Restaurant. How may I assist you?",
          "vi": "Xin chào, nhà hàng Green Garden nghe ạ. Tôi có thể giúp gì cho bạn?"
        },
        {
          "speaker": "Caller",
          "en": "Hi, I would like to book a table for five people this Friday evening.",
          "vi": "Chào bạn, tôi muốn đặt một bàn cho 5 người vào tối thứ Sáu tuần này."
        },
        {
          "speaker": "Host",
          "en": "Certainly! What time would you like to arrive?",
          "vi": "Chắc chắn rồi! Bạn muốn đến lúc mấy giờ?"
        },
        {
          "speaker": "Caller",
          "en": "At seven o'clock, please. Could we sit near the window if possible?",
          "vi": "Lúc 7 giờ tối nhé. Nếu được thì cho chúng tôi ngồi gần cửa sổ được không?"
        },
        {
          "speaker": "Host",
          "en": "Let me check. Yes, we have a lovely table by the window at seven. May I have your name and phone number?",
          "vi": "Để tôi kiểm tra. Vâng, chúng tôi có bàn đẹp cạnh cửa sổ lúc 7 giờ. Cho tôi xin tên và số điện thoại của bạn nhé?"
        },
        {
          "speaker": "Caller",
          "en": "My name is Minh Tran, and my phone number ends in 4829. Also, one of my friends is vegetarian.",
          "vi": "Tôi tên là Minh Trần, số điện thoại đuôi 4829. Ngoài ra, một người bạn của tôi ăn chay."
        },
        {
          "speaker": "Host",
          "en": "No problem at all! We have a special vegetarian menu with mushroom pasta and fresh spring rolls.",
          "vi": "Không sao cả! Chúng tôi có thực đơn chay đặc biệt gồm mì Ý nấm và gỏi cuốn tươi."
        },
        {
          "speaker": "Host",
          "en": "Please note that we are on Maple Street, right next to the central park. Parking is free behind the building.",
          "vi": "Xin lưu ý nhà hàng ở phố Maple, ngay cạnh công viên trung tâm. Chỗ đậu xe miễn phí ở phía sau tòa nhà."
        }
      ],
      "questions": [
        {
          "q": "What is the name of the restaurant?",
          "options": [
            "Blue Ocean",
            "Green Garden",
            "Sunny Kitchen",
            "Maple House"
          ],
          "answer": 1,
          "explain": "Nhân viên chào: 'Hello, Green Garden Restaurant.'"
        },
        {
          "q": "How many people is the table booked for?",
          "options": [
            "Four people",
            "Five people",
            "Six people",
            "Seven people"
          ],
          "answer": 1,
          "explain": "'book a table for five people' → 5 người."
        },
        {
          "q": "Which day is the reservation for?",
          "options": [
            "Thursday evening",
            "Friday evening",
            "Saturday evening",
            "Sunday afternoon"
          ],
          "answer": 1,
          "explain": "'this Friday evening' → tối thứ Sáu tuần này."
        },
        {
          "q": "What time will the group arrive?",
          "options": [
            "6:30 p.m.",
            "7:00 p.m.",
            "7:30 p.m.",
            "8:00 p.m."
          ],
          "answer": 1,
          "explain": "'At seven o'clock, please.' → 7:00 tối."
        },
        {
          "q": "Where does the caller prefer to sit?",
          "options": [
            "Outside in the garden",
            "Near the entrance",
            "Near the window",
            "In a private room"
          ],
          "answer": 2,
          "explain": "'Could we sit near the window if possible?' → gần cửa sổ."
        },
        {
          "q": "What special dietary need is mentioned?",
          "options": [
            "Gluten-free",
            "Nut allergy",
            "Vegetarian",
            "No seafood"
          ],
          "answer": 2,
          "explain": "'one of my friends is vegetarian' → có 1 người ăn chay."
        },
        {
          "q": "Which dish is on the vegetarian menu?",
          "options": [
            "Beef noodles",
            "Mushroom pasta",
            "Grilled chicken",
            "Cheese burger"
          ],
          "answer": 1,
          "explain": "'with mushroom pasta and fresh spring rolls' → mì Ý nấm."
        },
        {
          "q": "Where is the free parking located?",
          "options": [
            "Across the street",
            "Under the park",
            "Behind the building",
            "In front of the door"
          ],
          "answer": 2,
          "explain": "'Parking is free behind the building.' → phía sau tòa nhà."
        }
      ],
      "audioScript": "Hello, Green Garden Restaurant. How may I assist you? Hi, I would like to book a table for five people this Friday evening. Certainly! What time would you like to arrive? At seven o'clock, please. Could we sit near the window if possible? Let me check. Yes, we have a lovely table by the window at seven. May I have your name and phone number? My name is Minh Tran, and my phone number ends in 4829. Also, one of my friends is vegetarian. No problem at all! We have a special vegetarian menu with mushroom pasta and fresh spring rolls. Please note that we are on Maple Street, right next to the central park. Parking is free behind the building."
    },
    {
      "id": "ex-ls-b1-1",
      "skill": "Listening",
      "level": "B1",
      "title": "Đề 3: Cuộc họp Dự án Nhóm Sinh viên Công nghệ",
      "description": "Nghe thảo luận phân công công việc, thời hạn nộp bài, lỗi giao diện và lịch chạy thử ứng dụng.",
      "durationMinutes": 14,
      "questionCount": 8,
      "source": "Chuẩn British Council / Cambridge PET • CEFR B1",
      "transcript": [
        {
          "speaker": "Leader",
          "en": "Thanks everyone for joining today's sprint meeting. Our final web demo is next Thursday at two p.m.",
          "vi": "Cảm ơn cả nhóm đã tham gia họp sprint hôm nay. Buổi demo web cuối kỳ của chúng ta là thứ Năm tuần sau lúc 2 giờ chiều."
        },
        {
          "speaker": "Lan",
          "en": "I have finished the homepage layout, but the navigation menu still overlaps slightly on small phones.",
          "vi": "Mình đã làm xong bố cục trang chủ, nhưng menu điều hướng vẫn hơi bị đè chữ trên điện thoại màn hình nhỏ."
        },
        {
          "speaker": "Nam",
          "en": "I can help fix the responsive CSS tonight. Meanwhile, have we connected the quiz database yet?",
          "vi": "Tối nay mình có thể giúp sửa CSS responsive. Trong lúc đó, nhóm đã kết nối cơ sở dữ liệu bài Quiz chưa?"
        },
        {
          "speaker": "Leader",
          "en": "Yes, all thirty-two quizzes are loaded and tested. However, we still need someone to record a three-minute demo video.",
          "vi": "Rồi, toàn bộ 32 bộ quiz đã được nạp và kiểm thử. Tuy nhiên, nhóm vẫn cần một người quay video demo 3 phút."
        },
        {
          "speaker": "Lan",
          "en": "I can record the video on Tuesday morning once the mobile menu is fixed.",
          "vi": "Mình có thể quay video vào sáng thứ Ba sau khi menu di động được sửa xong."
        },
        {
          "speaker": "Nam",
          "en": "Great! Should we also prepare ten slides explaining our architecture and user roles?",
          "vi": "Tuyệt! Nhóm có nên làm thêm 10 slide giải thích kiến trúc và các vai trò người dùng không?"
        },
        {
          "speaker": "Leader",
          "en": "Definitely. Let's keep the presentation under eight minutes so we leave enough time for the lecturer's questions.",
          "vi": "Chắc chắn rồi. Hãy giữ bài thuyết trình dưới 8 phút để còn đủ thời gian trả lời câu hỏi của giảng viên."
        },
        {
          "speaker": "Leader",
          "en": "Let's meet again on Wednesday evening at seven to do a full rehearsal together.",
          "vi": "Chúng ta họp lại vào 7 giờ tối thứ Tư để tổng duyệt toàn bộ cùng nhau nhé."
        }
      ],
      "questions": [
        {
          "q": "When is the team's final web demo?",
          "options": [
            "Tuesday at 2 p.m.",
            "Wednesday at 7 p.m.",
            "Next Thursday at 2 p.m.",
            "Friday at 9 a.m."
          ],
          "answer": 2,
          "explain": "Nhóm trưởng nói: 'Our final web demo is next Thursday at two p.m.'"
        },
        {
          "q": "What issue does Lan mention about the homepage?",
          "options": [
            "Images fail to load",
            "The menu overlaps on small phones",
            "The colors are too dark",
            "Buttons do not click"
          ],
          "answer": 1,
          "explain": "'the navigation menu still overlaps slightly on small phones'."
        },
        {
          "q": "Who volunteers to fix the responsive CSS?",
          "options": [
            "The team leader",
            "Lan",
            "Nam",
            "The lecturer"
          ],
          "answer": 2,
          "explain": "Nam nói: 'I can help fix the responsive CSS tonight.'"
        },
        {
          "q": "What is the status of the quiz database?",
          "options": [
            "Not started yet",
            "Half completed",
            "Loaded and tested",
            "Waiting for approval"
          ],
          "answer": 2,
          "explain": "'all thirty-two quizzes are loaded and tested'."
        },
        {
          "q": "How long should the demo video be?",
          "options": [
            "Two minutes",
            "Three minutes",
            "Five minutes",
            "Eight minutes"
          ],
          "answer": 1,
          "explain": "'record a three-minute demo video' → 3 phút."
        },
        {
          "q": "When will Lan record the demo video?",
          "options": [
            "Monday night",
            "Tuesday morning",
            "Wednesday evening",
            "Thursday morning"
          ],
          "answer": 1,
          "explain": "Lan nói: 'I can record the video on Tuesday morning'."
        },
        {
          "q": "Why should the presentation stay under eight minutes?",
          "options": [
            "The room closes early",
            "To save time for lecturer questions",
            "The video is too long",
            "To let other teams start"
          ],
          "answer": 1,
          "explain": "'so we leave enough time for the lecturer's questions'."
        },
        {
          "q": "What is planned for Wednesday evening at seven?",
          "options": [
            "Writing code",
            "Submitting the report",
            "A full rehearsal",
            "Testing the database"
          ],
          "answer": 2,
          "explain": "'do a full rehearsal together' → tổng duyệt toàn bộ."
        }
      ],
      "audioScript": "Thanks everyone for joining today's sprint meeting. Our final web demo is next Thursday at two p.m. I have finished the homepage layout, but the navigation menu still overlaps slightly on small phones. I can help fix the responsive CSS tonight. Meanwhile, have we connected the quiz database yet? Yes, all thirty-two quizzes are loaded and tested. However, we still need someone to record a three-minute demo video. I can record the video on Tuesday morning once the mobile menu is fixed. Great! Should we also prepare ten slides explaining our architecture and user roles? Definitely. Let's keep the presentation under eight minutes so we leave enough time for the lecturer's questions. Let's meet again on Wednesday evening at seven to do a full rehearsal together."
    },
    {
      "id": "ex-ls-b1-2",
      "skill": "Listening",
      "level": "B1",
      "title": "Đề 4: Tư vấn Tham gia Câu lạc bộ Nói Tiếng Anh",
      "description": "Nghe thông tin về lịch sinh hoạt, hình thức luyện nói theo cặp, phí hội viên và sự kiện cuối tháng.",
      "durationMinutes": 14,
      "questionCount": 8,
      "source": "Chuẩn British Council LearnEnglish • CEFR B1",
      "transcript": [
        {
          "speaker": "Coordinator",
          "en": "Welcome to the Campus English Speaking Club! Are you thinking about joining this semester?",
          "vi": "Chào mừng tới CLB Nói Tiếng Anh sinh viên! Bạn đang cân nhắc tham gia học kỳ này à?"
        },
        {
          "speaker": "Student",
          "en": "Yes! I can read English articles fairly well, but I get nervous whenever I have to speak in front of others.",
          "vi": "Vâng! Mình đọc bài báo tiếng Anh khá ổn, nhưng cứ phải nói trước đám đông là lại run."
        },
        {
          "speaker": "Coordinator",
          "en": "That is completely normal. We start every session with a ten-minute warm-up game in pairs so everyone feels relaxed.",
          "vi": "Chuyện đó hoàn toàn bình thường. Mỗi buổi đều bắt đầu bằng trò chơi khởi động 10 phút theo cặp để mọi người thấy thoải mái."
        },
        {
          "speaker": "Student",
          "en": "That sounds friendly. When and where do you usually meet?",
          "vi": "Nghe thân thiện quá. CLB thường sinh hoạt khi nào và ở đâu vậy?"
        },
        {
          "speaker": "Coordinator",
          "en": "We meet twice a week, on Tuesday and Friday evenings from six to seven thirty, in Room 402 of Building B.",
          "vi": "Chúng mình gặp nhau 2 lần/tuần vào tối thứ Ba và thứ Sáu từ 18h đến 19h30 tại phòng 402 tòa B."
        },
        {
          "speaker": "Student",
          "en": "Is there a membership fee?",
          "vi": "Có cần đóng phí hội viên không?"
        },
        {
          "speaker": "Coordinator",
          "en": "Students pay just five dollars for the entire semester, which covers printed handouts and refreshments during our monthly debate night.",
          "vi": "Sinh viên chỉ đóng 5 đô cho cả học kỳ, bao gồm tài liệu in và đồ ăn nhẹ trong đêm tranh biện hàng tháng."
        },
        {
          "speaker": "Coordinator",
          "en": "Next Friday we are inviting two international exchange students from Australia to share tips on natural pronunciation.",
          "vi": "Thứ Sáu tuần tới chúng mình mời 2 sinh viên trao đổi quốc tế từ Úc tới chia sẻ mẹo phát âm tự nhiên."
        }
      ],
      "questions": [
        {
          "q": "What is the student's main difficulty in English?",
          "options": [
            "Reading academic articles",
            "Writing formal emails",
            "Speaking in front of others",
            "Understanding grammar rules"
          ],
          "answer": 2,
          "explain": "'I get nervous whenever I have to speak in front of others.'"
        },
        {
          "q": "How does each club session begin?",
          "options": [
            "With a grammar test",
            "With a ten-minute warm-up game in pairs",
            "With a solo speech",
            "With a movie clip"
          ],
          "answer": 1,
          "explain": "'start every session with a ten-minute warm-up game in pairs'."
        },
        {
          "q": "How often does the club meet?",
          "options": [
            "Once a week",
            "Twice a week",
            "Three times a week",
            "Every day"
          ],
          "answer": 1,
          "explain": "'We meet twice a week, on Tuesday and Friday evenings'."
        },
        {
          "q": "What time do the meetings end?",
          "options": [
            "6:30 p.m.",
            "7:00 p.m.",
            "7:30 p.m.",
            "8:00 p.m."
          ],
          "answer": 2,
          "explain": "'from six to seven thirty' → kết thúc lúc 7:30 tối."
        },
        {
          "q": "Where are the meetings held?",
          "options": [
            "Room 204, Building A",
            "Room 402, Building B",
            "The main library",
            "The student cafeteria"
          ],
          "answer": 1,
          "explain": "'in Room 402 of Building B'."
        },
        {
          "q": "How much is the semester membership fee?",
          "options": [
            "Free",
            "Five dollars",
            "Ten dollars",
            "Fifteen dollars"
          ],
          "answer": 1,
          "explain": "'pay just five dollars for the entire semester'."
        },
        {
          "q": "What does the fee cover?",
          "options": [
            "Textbooks and exams",
            "Handouts and debate-night refreshments",
            "Private tutoring",
            "Certificate printing"
          ],
          "answer": 1,
          "explain": "'covers printed handouts and refreshments during our monthly debate night'."
        },
        {
          "q": "Who are the special guests next Friday?",
          "options": [
            "Local business owners",
            "Two exchange students from Australia",
            "University professors",
            "IELTS examiners"
          ],
          "answer": 1,
          "explain": "'two international exchange students from Australia' → 2 sinh viên trao đổi từ Úc."
        }
      ],
      "audioScript": "Welcome to the Campus English Speaking Club! Are you thinking about joining this semester? Yes! I can read English articles fairly well, but I get nervous whenever I have to speak in front of others. That is completely normal. We start every session with a ten-minute warm-up game in pairs so everyone feels relaxed. That sounds friendly. When and where do you usually meet? We meet twice a week, on Tuesday and Friday evenings from six to seven thirty, in Room 402 of Building B. Is there a membership fee? Students pay just five dollars for the entire semester, which covers printed handouts and refreshments during our monthly debate night. Next Friday we are inviting two international exchange students from Australia to share tips on natural pronunciation."
    },
    {
      "id": "ex-ls-b2-1",
      "skill": "Listening",
      "level": "B2",
      "title": "Đề 5: Podcast Công nghệ — Làm việc Kết hợp (Hybrid Work)",
      "description": "Nghe phỏng vấn chuyên gia nhân sự về năng suất, văn hóa doanh nghiệp và ranh giới nghỉ ngơi trong mô hình Hybrid.",
      "durationMinutes": 15,
      "questionCount": 8,
      "source": "Chuẩn British Council / IELTS Listening • CEFR B2",
      "transcript": [
        {
          "speaker": "Host",
          "en": "Today on Future Workplace, we welcome HR researcher Dr. Clara Hayes to discuss hybrid work models.",
          "vi": "Hôm nay trên Future Workplace, chúng ta chào đón chuyên gia nhân sự TS. Clara Hayes thảo luận về mô hình làm việc kết hợp."
        },
        {
          "speaker": "Dr. Hayes",
          "en": "Thank you. Over the past three years, we surveyed more than four thousand employees across twelve countries.",
          "vi": "Cảm ơn bạn. Trong 3 năm qua, chúng tôi đã khảo sát hơn 4.000 nhân viên tại 12 quốc gia."
        },
        {
          "speaker": "Host",
          "en": "What was the most surprising finding about productivity?",
          "vi": "Phát hiện bất ngờ nhất về năng suất là gì?"
        },
        {
          "speaker": "Dr. Hayes",
          "en": "Staff working two days in the office and three days remotely showed a fourteen percent drop in burnout without losing output.",
          "vi": "Nhân viên làm 2 ngày tại văn phòng và 3 ngày từ xa giảm 14% tình trạng kiệt sức mà không hề giảm hiệu suất."
        },
        {
          "speaker": "Host",
          "en": "Are there any downsides that managers often overlook?",
          "vi": "Có mặt trái nào mà các nhà quản lý thường bỏ qua không?"
        },
        {
          "speaker": "Dr. Hayes",
          "en": "Yes—junior hires struggle to build informal mentorship when senior staff rarely appear in person.",
          "vi": "Có — nhân sự mới khó xây dựng mối quan hệ cố vấn tự nhiên khi các anh chị giàu kinh nghiệm hiếm khi lên văn phòng."
        },
        {
          "speaker": "Dr. Hayes",
          "en": "Another challenge is digital fatigue: back-to-back video calls leave little time for deep, focused work.",
          "vi": "Một thách thức khác là sự mệt mỏi kỹ thuật số: các cuộc họp video liên tiếp khiến nhân viên không còn thời gian làm việc sâu."
        },
        {
          "speaker": "Dr. Hayes",
          "en": "Our top recommendation is establishing 'no-meeting Wednesdays' and clear team anchor days for collaboration.",
          "vi": "Khuyến nghị hàng đầu của chúng tôi là thiết lập 'thứ Tư không họp' và các ngày cố định cả nhóm cùng lên văn phòng."
        }
      ],
      "questions": [
        {
          "q": "What is Dr. Clara Hayes's profession?",
          "options": [
            "Software architect",
            "HR researcher",
            "Financial advisor",
            "University dean"
          ],
          "answer": 1,
          "explain": "MC giới thiệu: 'HR researcher Dr. Clara Hayes'."
        },
        {
          "q": "How many employees participated in the survey?",
          "options": [
            "About 400",
            "Over 1,200",
            "More than 4,000",
            "Nearly 12,000"
          ],
          "answer": 2,
          "explain": "'surveyed more than four thousand employees across twelve countries'."
        },
        {
          "q": "Which hybrid schedule reduced burnout by 14%?",
          "options": [
            "Four days office, one day remote",
            "Two days office, three days remote",
            "Fully remote all week",
            "Three days office, two days remote"
          ],
          "answer": 1,
          "explain": "'working two days in the office and three days remotely'."
        },
        {
          "q": "Did the 14% drop in burnout reduce overall work output?",
          "options": [
            "Yes, slightly",
            "Yes, significantly",
            "No, output remained steady",
            "The study did not measure output"
          ],
          "answer": 2,
          "explain": "'without losing output' → không làm giảm hiệu suất đầu ra."
        },
        {
          "q": "Who suffers most from a lack of informal mentorship?",
          "options": [
            "Executive directors",
            "Junior hires",
            "Freelance designers",
            "Remote clients"
          ],
          "answer": 1,
          "explain": "'junior hires struggle to build informal mentorship'."
        },
        {
          "q": "What causes 'digital fatigue' according to Dr. Hayes?",
          "options": [
            "Slow internet speeds",
            "Back-to-back video calls",
            "Outdated laptops",
            "Long commuting times"
          ],
          "answer": 1,
          "explain": "'back-to-back video calls leave little time for deep, focused work'."
        },
        {
          "q": "What is the purpose of 'no-meeting Wednesdays'?",
          "options": [
            "To give staff a day off",
            "To protect time for focused work",
            "To save office electricity",
            "To train new hires"
          ],
          "answer": 1,
          "explain": "Được đề xuất nhằm khắc phục tình trạng họp video dày đặc, bảo vệ thời gian làm việc tập trung sâu."
        },
        {
          "q": "What are 'team anchor days' used for?",
          "options": [
            "Performance reviews",
            "In-person collaboration",
            "Software updates",
            "Client billing"
          ],
          "answer": 1,
          "explain": "'clear team anchor days for collaboration' → ngày cố định để cộng tác trực tiếp."
        }
      ],
      "audioScript": "Today on Future Workplace, we welcome HR researcher Dr. Clara Hayes to discuss hybrid work models. Thank you. Over the past three years, we surveyed more than four thousand employees across twelve countries. What was the most surprising finding about productivity? Staff working two days in the office and three days remotely showed a fourteen percent drop in burnout without losing output. Are there any downsides that managers often overlook? Yes—junior hires struggle to build informal mentorship when senior staff rarely appear in person. Another challenge is digital fatigue: back-to-back video calls leave little time for deep, focused work. Our top recommendation is establishing 'no-meeting Wednesdays' and clear team anchor days for collaboration."
    },
    {
      "id": "ex-ls-b2-2",
      "skill": "Listening",
      "level": "B2",
      "title": "Đề 6: Bài giảng Ngắn — Kiến trúc Đô thị Xanh & Đảo Nhiệt",
      "description": "Nghe bài giảng học thuật về hiệu ứng đảo nhiệt đô thị, mái nhà xanh và giải pháp vật liệu phản xạ nhiệt.",
      "durationMinutes": 15,
      "questionCount": 8,
      "source": "Chuẩn Cambridge FCE / IELTS Part 4 • CEFR B2",
      "transcript": [
        {
          "speaker": "Lecturer",
          "en": "Good afternoon, class. Today we examine the urban heat island effect, where cities become significantly hotter than surrounding rural areas.",
          "vi": "Chào buổi chiều cả lớp. Hôm nay chúng ta tìm hiểu hiệu ứng đảo nhiệt đô thị, nơi thành phố nóng hơn đáng kể so với vùng nông thôn lân cận."
        },
        {
          "speaker": "Lecturer",
          "en": "Dark asphalt roads and concrete roofs absorb solar radiation throughout the day and release it slowly at night.",
          "vi": "Đường nhựa tối màu và mái bê tông hấp thụ bức xạ mặt trời suốt ban ngày và tỏa nhiệt chậm vào ban đêm."
        },
        {
          "speaker": "Lecturer",
          "en": "As a result, nighttime temperatures in dense city centers can stay up to four degrees Celsius higher than in nearby forests.",
          "vi": "Kết quả là nhiệt độ ban đêm ở trung tâm đô thị đông đúc có thể cao hơn tới 4 độ C so với rừng lân cận."
        },
        {
          "speaker": "Lecturer",
          "en": "One effective solution is installing green roofs covered with drought-resistant native plants.",
          "vi": "Một giải pháp hiệu quả là lắp đặt mái nhà xanh phủ thực vật bản địa chịu hạn."
        },
        {
          "speaker": "Lecturer",
          "en": "Not only do green roofs cool buildings through evaporation, but they also absorb up to seventy percent of heavy rainwater, reducing street flooding.",
          "vi": "Mái nhà xanh không chỉ làm mát công trình nhờ bay hơi mà còn hấp thụ tới 70% lượng nước mưa lớn, giảm ngập lụt đường phố."
        },
        {
          "speaker": "Lecturer",
          "en": "A second, lower-cost approach is painting rooftops with reflective white coatings, often called cool roofs.",
          "vi": "Cách tiếp cận thứ hai ít tốn kém hơn là sơn mái nhà bằng lớp phủ trắng phản xạ nhiệt, thường gọi là mái mát."
        },
        {
          "speaker": "Lecturer",
          "en": "In a pilot project in southern Europe, cool roofs cut summer air-conditioning energy demand by nearly twenty percent.",
          "vi": "Trong dự án thí điểm ở Nam Âu, mái mát giúp giảm gần 20% nhu cầu điện điều hòa mùa hè."
        },
        {
          "speaker": "Lecturer",
          "en": "For next week's seminar, please compare both methods in terms of maintenance cost and lifespan.",
          "vi": "Cho buổi seminar tuần tới, các em hãy so sánh cả 2 phương pháp về chi phí bảo trì và tuổi thọ."
        }
      ],
      "questions": [
        {
          "q": "What is the main topic of the lecture?",
          "options": [
            "Rural agriculture",
            "The urban heat island effect",
            "Subway ventilation",
            "Wind turbine design"
          ],
          "answer": 1,
          "explain": "Giảng viên mở đầu: 'Today we examine the urban heat island effect'."
        },
        {
          "q": "Why do cities stay warm at night?",
          "options": [
            "Streetlights generate heat",
            "Asphalt and concrete release absorbed heat slowly",
            "Wind cannot enter cities",
            "Rivers warm the air"
          ],
          "answer": 1,
          "explain": "'Dark asphalt roads and concrete roofs absorb solar radiation... and release it slowly at night.'"
        },
        {
          "q": "How much warmer can city centers be at night compared to nearby forests?",
          "options": [
            "Up to 1°C",
            "Up to 2°C",
            "Up to 4°C",
            "Up to 8°C"
          ],
          "answer": 2,
          "explain": "'stay up to four degrees Celsius higher' → cao hơn tới 4°C."
        },
        {
          "q": "What kind of plants are recommended for green roofs?",
          "options": [
            "Tropical fruit trees",
            "Drought-resistant native plants",
            "Indoor houseplants",
            "Fast-growing bamboo"
          ],
          "answer": 1,
          "explain": "'covered with drought-resistant native plants' → thực vật bản địa chịu hạn."
        },
        {
          "q": "Besides cooling, what major benefit do green roofs provide?",
          "options": [
            "Generating solar power",
            "Absorbing up to 70% of heavy rainwater",
            "Blocking traffic noise completely",
            "Increasing property taxes"
          ],
          "answer": 1,
          "explain": "'absorb up to seventy percent of heavy rainwater, reducing street flooding'."
        },
        {
          "q": "What is an advantage of 'cool roofs' over green roofs?",
          "options": [
            "Lower installation cost",
            "Better rainwater storage",
            "More wildlife habitat",
            "No repainting ever needed"
          ],
          "answer": 0,
          "explain": "'A second, lower-cost approach is painting rooftops with reflective white coatings'."
        },
        {
          "q": "By how much did cool roofs cut summer AC energy demand in the European pilot?",
          "options": [
            "Nearly 10%",
            "Nearly 20%",
            "Nearly 40%",
            "Nearly 70%"
          ],
          "answer": 1,
          "explain": "'cut summer air-conditioning energy demand by nearly twenty percent'."
        },
        {
          "q": "What must students compare for next week's seminar?",
          "options": [
            "Color and weight",
            "Maintenance cost and lifespan",
            "Air quality and noise",
            "Local laws and taxes"
          ],
          "answer": 1,
          "explain": "'compare both methods in terms of maintenance cost and lifespan'."
        }
      ],
      "audioScript": "Good afternoon, class. Today we examine the urban heat island effect, where cities become significantly hotter than surrounding rural areas. Dark asphalt roads and concrete roofs absorb solar radiation throughout the day and release it slowly at night. As a result, nighttime temperatures in dense city centers can stay up to four degrees Celsius higher than in nearby forests. One effective solution is installing green roofs covered with drought-resistant native plants. Not only do green roofs cool buildings through evaporation, but they also absorb up to seventy percent of heavy rainwater, reducing street flooding. A second, lower-cost approach is painting rooftops with reflective white coatings, often called cool roofs. In a pilot project in southern Europe, cool roofs cut summer air-conditioning energy demand by nearly twenty percent. For next week's seminar, please compare both methods in terms of maintenance cost and lifespan."
    },
    {
      "id": "ex-ls-c1-1",
      "skill": "Listening",
      "level": "C1",
      "title": "Đề 7: Hội thảo Khoa học — Trí tuệ Nhân tạo & Đạo đức Dữ liệu",
      "description": "Nghe tranh luận học thuật về thiên kiến thuật toán, tính minh bạch mô hình và cơ chế giám sát con người.",
      "durationMinutes": 16,
      "questionCount": 8,
      "source": "Chuẩn Cambridge CAE / IELTS Band 7.5+ • CEFR C1",
      "transcript": [
        {
          "speaker": "Moderator",
          "en": "Welcome to our symposium on ethical AI deployment in public institutions. Professor Patel, why do algorithmic systems inherit bias?",
          "vi": "Chào mừng tới hội thảo triển khai AI đạo đức trong tổ chức công. Thưa GS. Patel, vì sao hệ thống thuật toán lại kế thừa thiên kiến?"
        },
        {
          "speaker": "Prof. Patel",
          "en": "Algorithms do not invent prejudice out of thin air; they amplify historical imbalances already embedded in training datasets.",
          "vi": "Thuật toán không tự bịa ra định kiến; chúng khuếch đại những mất cân bằng lịch sử vốn đã nằm sẵn trong tập dữ liệu huấn luyện."
        },
        {
          "speaker": "Prof. Patel",
          "en": "For instance, if past hiring records favored one demographic, a predictive model will quietly replicate that skew at scale.",
          "vi": "Ví dụ, nếu hồ sơ tuyển dụng quá khứ ưu ái một nhóm nhân khẩu học, mô hình dự đoán sẽ âm thầm nhân bản độ lệch đó ở quy mô lớn."
        },
        {
          "speaker": "Moderator",
          "en": "Is simply removing sensitive variables like gender or postcode enough to eliminate the problem?",
          "vi": "Chỉ cần xóa các biến nhạy cảm như giới tính hay mã bưu chính đã đủ loại bỏ vấn đề chưa?"
        },
        {
          "speaker": "Prof. Patel",
          "en": "Far from it. Models easily infer protected attributes through proxy variables such as commuting distance or extracurricular history.",
          "vi": "Còn lâu mới đủ. Mô hình dễ dàng suy ra thuộc tính nhạy cảm thông qua các biến đại diện như khoảng cách đi làm hay lịch sử ngoại khóa."
        },
        {
          "speaker": "Dr. Lin",
          "en": "That is why transparency audits must be mandatory before deployment, alongside a 'human-in-the-loop' appeal mechanism.",
          "vi": "Đó là lý do kiểm toán minh bạch phải bắt buộc trước khi triển khai, đi kèm cơ chế khiếu nại có con người tham gia giám sát."
        },
        {
          "speaker": "Dr. Lin",
          "en": "Citizens affected by automated decisions deserve a plain-language explanation rather than an opaque numerical score.",
          "vi": "Công dân chịu tác động bởi quyết định tự động xứng đáng nhận lời giải thích dễ hiểu thay vì một con số mờ ám."
        },
        {
          "speaker": "Moderator",
          "en": "So governance is not about slowing innovation, but ensuring public trust keeps pace with technical capability.",
          "vi": "Vậy quản trị không phải để kìm hãm đổi mới, mà để đảm bảo niềm tin công chúng bắt kịp năng lực kỹ thuật."
        }
      ],
      "questions": [
        {
          "q": "According to Prof. Patel, where does algorithmic bias originate?",
          "options": [
            "Hardware malfunctions",
            "Historical imbalances in training data",
            "Intentional sabotage by users",
            "Lack of internet bandwidth"
          ],
          "answer": 1,
          "explain": "'they amplify historical imbalances already embedded in training datasets'."
        },
        {
          "q": "What example does Prof. Patel use to illustrate replicated skew?",
          "options": [
            "Weather forecasting",
            "Past hiring records",
            "Traffic light timing",
            "Online shopping ads"
          ],
          "answer": 1,
          "explain": "'if past hiring records favored one demographic...' → hồ sơ tuyển dụng quá khứ."
        },
        {
          "q": "Why is deleting sensitive columns like gender insufficient?",
          "options": [
            "It breaks the software code",
            "Models infer them via proxy variables",
            "Databases reject empty columns",
            "It makes training ten times slower"
          ],
          "answer": 1,
          "explain": "'Models easily infer protected attributes through proxy variables'."
        },
        {
          "q": "Which of the following is given as an example of a proxy variable?",
          "options": [
            "Password length",
            "Commuting distance",
            "Screen resolution",
            "Battery life"
          ],
          "answer": 1,
          "explain": "'such as commuting distance or extracurricular history'."
        },
        {
          "q": "When should transparency audits take place according to Dr. Lin?",
          "options": [
            "After a complaint is filed",
            "Once every five years",
            "Before deployment",
            "Only during software upgrades"
          ],
          "answer": 2,
          "explain": "'transparency audits must be mandatory before deployment'."
        },
        {
          "q": "What does 'human-in-the-loop' refer to in this discussion?",
          "options": [
            "Replacing all AI with manual clerks",
            "An appeal mechanism with human oversight",
            "Crowdsourcing training labels",
            "Teaching robots to speak"
          ],
          "answer": 1,
          "explain": "'alongside a human-in-the-loop appeal mechanism' → cơ chế khiếu nại có con người giám sát."
        },
        {
          "q": "What do citizens deserve instead of an opaque numerical score?",
          "options": [
            "Financial compensation",
            "A plain-language explanation",
            "Access to raw source code",
            "A paper certificate"
          ],
          "answer": 1,
          "explain": "'deserve a plain-language explanation rather than an opaque numerical score'."
        },
        {
          "q": "How does the moderator frame the purpose of AI governance?",
          "options": [
            "To restrict research funding",
            "To align public trust with technical capability",
            "To ban automated public services",
            "To prioritize speed over safety"
          ],
          "answer": 1,
          "explain": "'ensuring public trust keeps pace with technical capability'."
        }
      ],
      "audioScript": "Welcome to our symposium on ethical AI deployment in public institutions. Professor Patel, why do algorithmic systems inherit bias? Algorithms do not invent prejudice out of thin air; they amplify historical imbalances already embedded in training datasets. For instance, if past hiring records favored one demographic, a predictive model will quietly replicate that skew at scale. Is simply removing sensitive variables like gender or postcode enough to eliminate the problem? Far from it. Models easily infer protected attributes through proxy variables such as commuting distance or extracurricular history. That is why transparency audits must be mandatory before deployment, alongside a 'human-in-the-loop' appeal mechanism. Citizens affected by automated decisions deserve a plain-language explanation rather than an opaque numerical score. So governance is not about slowing innovation, but ensuring public trust keeps pace with technical capability."
    },
    {
      "id": "ex-ls-c1-2",
      "skill": "Listening",
      "level": "C1",
      "title": "Đề 8: Tọa đàm Kinh tế — Kinh tế Tuần hoàn & Chuỗi Cung ứng Bền vững",
      "description": "Nghe phân tích chuyên sâu về thiết kế sản phẩm dễ sửa chữa, mô hình thuê bao thiết bị và chi phí vòng đời.",
      "durationMinutes": 16,
      "questionCount": 8,
      "source": "Chuẩn Cambridge CAE / Academic Listening • CEFR C1",
      "transcript": [
        {
          "speaker": "Interviewer",
          "en": "In our final segment, sustainability strategist Elena Novak explains why linear manufacturing is reaching its ecological limits.",
          "vi": "Trong phần cuối, chiến lược gia bền vững Elena Novak giải thích vì sao sản xuất tuyến tính đang chạm giới hạn sinh thái."
        },
        {
          "speaker": "Elena",
          "en": "The traditional 'take-make-dispose' model treats raw materials as infinite, yet global electronic waste now exceeds sixty million tonnes annually.",
          "vi": "Mô hình truyền thống 'khai thác-sản xuất-vứt bỏ' coi nguyên liệu thô là vô hạn, nhưng rác thải điện tử toàn cầu nay đã vượt 60 triệu tấn mỗi năm."
        },
        {
          "speaker": "Interviewer",
          "en": "Many consumers assume recycling alone can close the loop. Is that realistic?",
          "vi": "Nhiều người tiêu dùng cho rằng chỉ tái chế thôi là đủ khép kín vòng lặp. Điều đó có thực tế không?"
        },
        {
          "speaker": "Elena",
          "en": "Recycling is actually the last resort in a circular economy because shredding devices destroys embedded engineering value and requires heavy energy.",
          "vi": "Tái chế thực ra là giải pháp cuối cùng trong kinh tế tuần hoàn vì nghiền vụn thiết bị phá hủy giá trị kỹ thuật tích hợp và tốn nhiều năng lượng."
        },
        {
          "speaker": "Elena",
          "en": "Far greater impact comes from modular design—building laptops and appliances whose batteries and screens can be replaced in minutes.",
          "vi": "Tác động lớn hơn nhiều đến từ thiết kế mô-đun — chế tạo laptop và thiết bị có pin và màn hình thay được chỉ trong vài phút."
        },
        {
          "speaker": "Interviewer",
          "en": "Does this require companies to rethink how they earn revenue?",
          "vi": "Điều này có đòi hỏi doanh nghiệp nghĩ lại cách tạo doanh thu không?"
        },
        {
          "speaker": "Elena",
          "en": "Precisely. Under 'product-as-a-service', manufacturers retain ownership and lease equipment, giving them a direct financial incentive to build durable goods.",
          "vi": "Chính xác. Theo mô hình 'sản phẩm như một dịch vụ', nhà sản xuất giữ quyền sở hữu và cho thuê thiết bị, tạo động lực tài chính trực tiếp để làm hàng bền bỉ."
        },
        {
          "speaker": "Elena",
          "en": "When durability saves repair expenses, environmental responsibility and long-term profitability finally point in the same direction.",
          "vi": "Khi độ bền giúp tiết kiệm chi phí sửa chữa, trách nhiệm môi trường và lợi nhuận dài hạn cuối cùng cũng đi cùng một hướng."
        }
      ],
      "questions": [
        {
          "q": "What is the main flaw of the traditional 'take-make-dispose' model?",
          "options": [
            "It produces too few devices",
            "It assumes raw materials are infinite",
            "It takes too long to ship goods",
            "It relies too heavily on modular parts"
          ],
          "answer": 1,
          "explain": "'treats raw materials as infinite' → coi nguyên liệu thô là vô hạn."
        },
        {
          "q": "How much global electronic waste is generated annually according to Elena?",
          "options": [
            "About 6 million tonnes",
            "About 16 million tonnes",
            "Over 60 million tonnes",
            "Over 160 million tonnes"
          ],
          "answer": 2,
          "explain": "'now exceeds sixty million tonnes annually' → vượt 60 triệu tấn/năm."
        },
        {
          "q": "Why does Elena call recycling 'the last resort'?",
          "options": [
            "Consumers refuse to sort waste",
            "It destroys embedded value and consumes heavy energy",
            "It is illegal in many countries",
            "Metals cannot be melted twice"
          ],
          "answer": 1,
          "explain": "'shredding devices destroys embedded engineering value and requires heavy energy'."
        },
        {
          "q": "What defines 'modular design'?",
          "options": [
            "Using cheaper plastic casings",
            "Building components that can be replaced quickly",
            "Making devices smaller every year",
            "Sealing batteries permanently"
          ],
          "answer": 1,
          "explain": "'whose batteries and screens can be replaced in minutes'."
        },
        {
          "q": "In a 'product-as-a-service' model, who retains ownership of the equipment?",
          "options": [
            "The government",
            "The retail store",
            "The manufacturer",
            "The recycling plant"
          ],
          "answer": 2,
          "explain": "'manufacturers retain ownership and lease equipment'."
        },
        {
          "q": "Why does leasing incentivize manufacturers to build durable goods?",
          "options": [
            "Customers pay extra for repairs",
            "Durability lowers their own repair expenses",
            "Leased goods are exempt from taxes",
            "Old parts cannot be resold"
          ],
          "answer": 1,
          "explain": "'When durability saves repair expenses...' → độ bền giúp hãng giảm chi phí sửa chữa."
        },
        {
          "q": "What tone does Elena take toward aligning ecology and profit?",
          "options": [
            "Skeptical",
            "Constructively optimistic",
            "Indifferent",
            "Alarmist"
          ],
          "answer": 1,
          "explain": "Cô kết luận lạc quan mang tính xây dựng: 'environmental responsibility and long-term profitability finally point in the same direction'."
        },
        {
          "q": "Which best summarizes the talk's central argument?",
          "options": [
            "Consumers should stop buying electronics",
            "Design longevity and leasing outperform recycling alone",
            "Recycling plants need larger subsidies",
            "Linear manufacturing is still the cheapest path"
          ],
          "answer": 1,
          "explain": "Trọng tâm bài nói: thiết kế bền/mô-đun và mô hình cho thuê hiệu quả hơn nhiều so với chỉ dựa vào tái chế."
        }
      ],
      "audioScript": "In our final segment, sustainability strategist Elena Novak explains why linear manufacturing is reaching its ecological limits. The traditional 'take-make-dispose' model treats raw materials as infinite, yet global electronic waste now exceeds sixty million tonnes annually. Many consumers assume recycling alone can close the loop. Is that realistic? Recycling is actually the last resort in a circular economy because shredding devices destroys embedded engineering value and requires heavy energy. Far greater impact comes from modular design—building laptops and appliances whose batteries and screens can be replaced in minutes. Does this require companies to rethink how they earn revenue? Precisely. Under 'product-as-a-service', manufacturers retain ownership and lease equipment, giving them a direct financial incentive to build durable goods. When durability saves repair expenses, environmental responsibility and long-term profitability finally point in the same direction."
    },
    {
      "id": "ex-rd-a1a2-1",
      "skill": "Reading",
      "level": "A1-A2",
      "title": "Đề 1: Thói quen Học Ngoại ngữ 15 Phút Mỗi Ngày",
      "description": "Bài đọc ngắn về sức mạnh của việc duy trì thói quen học ngắn đều đặn bằng Flashcard và nghe thụ động.",
      "durationMinutes": 14,
      "questionCount": 8,
      "source": "Chuẩn British Council / Test-English • CEFR A1-A2",
      "passageTitle": "The Power of Fifteen Minutes a Day",
      "passageText": "Many beginners believe that learning English requires studying for three hours every weekend. However, language teachers often suggest a much simpler plan: practicing for just fifteen minutes every single day. Short daily sessions keep the brain active and make it easier to remember new vocabulary.\n\nA good fifteen-minute routine can be divided into three small parts. First, spend five minutes reviewing ten flashcards from yesterday. Second, listen to a short English dialogue while reading the bilingual transcript. Finally, speak three sentences aloud to practice pronunciation and build confidence.\n\nBecause fifteen minutes feels easy, learners rarely skip a day. Over one year, this small habit adds up to more than ninety hours of focused English practice. Consistency is far more effective than studying hard only once a month before an exam.",
      "questions": [
        {
          "q": "What do many beginners mistakenly believe?",
          "options": [
            "English cannot be learned online",
            "They must study three hours every weekend",
            "Flashcards are only for children",
            "Speaking is easier than reading"
          ],
          "answer": 1,
          "explain": "Đoạn 1: 'Many beginners believe that learning English requires studying for three hours every weekend.'"
        },
        {
          "q": "How long do teachers recommend studying each day?",
          "options": [
            "Five minutes",
            "Ten minutes",
            "Fifteen minutes",
            "Thirty minutes"
          ],
          "answer": 2,
          "explain": "'practicing for just fifteen minutes every single day.'"
        },
        {
          "q": "Why are short daily sessions helpful?",
          "options": [
            "They cost less money",
            "They keep the brain active and aid memory",
            "They require no internet",
            "They replace all exams"
          ],
          "answer": 1,
          "explain": "'keep the brain active and make it easier to remember new vocabulary.'"
        },
        {
          "q": "How many parts are in the suggested routine?",
          "options": [
            "Two parts",
            "Three parts",
            "Four parts",
            "Five parts"
          ],
          "answer": 1,
          "explain": "Đoạn 2: 'can be divided into three small parts.'"
        },
        {
          "q": "What should learners do in the first five minutes?",
          "options": [
            "Write a long essay",
            "Review ten flashcards from yesterday",
            "Take a grammar test",
            "Watch a full movie"
          ],
          "answer": 1,
          "explain": "'First, spend five minutes reviewing ten flashcards from yesterday.'"
        },
        {
          "q": "What is the final step of the routine?",
          "options": [
            "Translate a news article",
            "Speak three sentences aloud",
            "Memorize twenty idioms",
            "Chat with a teacher"
          ],
          "answer": 1,
          "explain": "'Finally, speak three sentences aloud to practice pronunciation'."
        },
        {
          "q": "How many total hours does 15 minutes a day add up to in one year?",
          "options": [
            "About 30 hours",
            "About 50 hours",
            "More than 90 hours",
            "More than 200 hours"
          ],
          "answer": 2,
          "explain": "Đoạn 3: 'adds up to more than ninety hours of focused English practice.'"
        },
        {
          "q": "What is the main message of the passage?",
          "options": [
            "Cramming before exams works best",
            "Daily consistency beats rare long sessions",
            "Reading is more important than listening",
            "Beginners should avoid flashcards"
          ],
          "answer": 1,
          "explain": "Câu kết: 'Consistency is far more effective than studying hard only once a month'."
        }
      ]
    },
    {
      "id": "ex-rd-a1a2-2",
      "skill": "Reading",
      "level": "A1-A2",
      "title": "Đề 2: Cuộc sống Tại Ký túc xá Sinh viên Quốc tế",
      "description": "Bài đọc về sinh hoạt chung, chia sẻ không gian bếp, lịch dọn dẹp và lợi ích kết bạn tại ký túc xá.",
      "durationMinutes": 14,
      "questionCount": 8,
      "source": "Chuẩn Cambridge Key (A2) • CEFR A1-A2",
      "passageTitle": "Living in an International Student Dormitory",
      "passageText": "Moving into a university dormitory is an exciting step for many young adults. At Sunrise Hall, two hundred students from fifteen different countries share four floors. Each bedroom has two beds, two desks, and a large window overlooking the campus garden.\n\nAlthough students have their own study corners, they share a bright kitchen and a laundry room on every floor. To keep the kitchen clean, each floor follows a simple weekly schedule. Students take turns wiping the tables and taking out the recycling every evening at nine.\n\nThe best part of dormitory life is cultural exchange. On Saturday nights, residents often cook traditional dishes from their hometowns and eat together in the common lounge. Living with roommates teaches patience, clear communication, and lifelong friendship.",
      "questions": [
        {
          "q": "How many students live in Sunrise Hall?",
          "options": [
            "100 students",
            "150 students",
            "200 students",
            "400 students"
          ],
          "answer": 2,
          "explain": "Đoạn 1: 'two hundred students from fifteen different countries'."
        },
        {
          "q": "How many countries are represented in the dormitory?",
          "options": [
            "Four",
            "Ten",
            "Fifteen",
            "Twenty"
          ],
          "answer": 2,
          "explain": "'from fifteen different countries' → 15 quốc gia."
        },
        {
          "q": "What can students see from their bedroom window?",
          "options": [
            "A busy highway",
            "The campus garden",
            "A shopping mall",
            "A train station"
          ],
          "answer": 1,
          "explain": "'a large window overlooking the campus garden'."
        },
        {
          "q": "Which rooms are shared on every floor?",
          "options": [
            "A gym and a library",
            "A kitchen and a laundry room",
            "A cinema and a café",
            "A computer lab and a balcony"
          ],
          "answer": 1,
          "explain": "Đoạn 2: 'they share a bright kitchen and a laundry room on every floor.'"
        },
        {
          "q": "How do students keep the kitchen clean?",
          "options": [
            "They hire a private chef",
            "They follow a weekly cleaning schedule",
            "They never cook inside",
            "They close the kitchen at noon"
          ],
          "answer": 1,
          "explain": "'each floor follows a simple weekly schedule.'"
        },
        {
          "q": "What happens every evening at nine?",
          "options": [
            "The Wi-Fi turns off",
            "Students wipe tables and take out recycling",
            "The doors are locked",
            "A meeting begins"
          ],
          "answer": 1,
          "explain": "'take turns wiping the tables and taking out the recycling every evening at nine.'"
        },
        {
          "q": "What do residents often do on Saturday nights?",
          "options": [
            "Travel home",
            "Cook traditional dishes and eat together",
            "Study silently",
            "Clean the garden"
          ],
          "answer": 1,
          "explain": "Đoạn 3: 'cook traditional dishes from their hometowns and eat together'."
        },
        {
          "q": "Which skill is mentioned as a benefit of living with roommates?",
          "options": [
            "Accounting",
            "Clear communication",
            "Driving",
            "Public speaking"
          ],
          "answer": 1,
          "explain": "Câu cuối: 'teaches patience, clear communication, and lifelong friendship.'"
        }
      ]
    },
    {
      "id": "ex-rd-b1-1",
      "skill": "Reading",
      "level": "B1",
      "title": "Đề 3: Tại sao Ngủ Đủ Giấc Giúp Ghi nhớ Từ vựng Tốt hơn?",
      "description": "Bài đọc khoa học phổ thông về vai trò của giấc ngủ sâu trong việc củng cố trí nhớ dài hạn khi học ngôn ngữ.",
      "durationMinutes": 15,
      "questionCount": 8,
      "source": "Chuẩn British Council / Cambridge PET • CEFR B1",
      "passageTitle": "Why Sleep Is Your Secret Weapon for Learning Vocabulary",
      "passageText": "Many university students stay up past midnight before an English exam, drinking coffee and rereading word lists. Yet neuroscience research shows that sacrificing sleep can actually undo hours of hard study. While you are awake, new words are stored temporarily in a brain region called the hippocampus.\n\nDuring deep sleep, the brain replays newly learned information and transfers it to long-term storage in the cerebral cortex. In a well-known university experiment, two groups memorized forty unfamiliar words. The group that slept eight hours after studying recalled thirty percent more words the next morning than the group that stayed awake.\n\nTo take advantage of this natural process, experts recommend reviewing key flashcards thirty minutes before going to bed and avoiding bright phone screens right before sleep. Getting seven to eight hours of quality rest is not wasted time—it is an active part of learning.",
      "questions": [
        {
          "q": "What common mistake do students make before exams?",
          "options": [
            "Skipping breakfast",
            "Staying up late and sacrificing sleep",
            "Studying in groups",
            "Listening to music"
          ],
          "answer": 1,
          "explain": "Đoạn 1: 'stay up past midnight... sacrificing sleep can actually undo hours of hard study.'"
        },
        {
          "q": "Where are new words stored temporarily while you are awake?",
          "options": [
            "In the lungs",
            "In the hippocampus",
            "In the spinal cord",
            "In the visual nerve"
          ],
          "answer": 1,
          "explain": "'stored temporarily in a brain region called the hippocampus.'"
        },
        {
          "q": "What happens to new vocabulary during deep sleep?",
          "options": [
            "It is erased",
            "It is transferred to long-term storage",
            "It turns into dreams only",
            "It slows brain activity"
          ],
          "answer": 1,
          "explain": "Đoạn 2: 'transfers it to long-term storage in the cerebral cortex.'"
        },
        {
          "q": "How many words did the two groups memorize in the experiment?",
          "options": [
            "Twenty words",
            "Thirty words",
            "Forty words",
            "Eighty words"
          ],
          "answer": 2,
          "explain": "'two groups memorized forty unfamiliar words.'"
        },
        {
          "q": "How much better did the well-rested group perform the next morning?",
          "options": [
            "10% more words",
            "20% more words",
            "30% more words",
            "50% more words"
          ],
          "answer": 2,
          "explain": "'recalled thirty percent more words the next morning'."
        },
        {
          "q": "When do experts suggest reviewing key flashcards?",
          "options": [
            "Right after lunch",
            "Thirty minutes before bedtime",
            "At midnight with coffee",
            "Only on Sunday mornings"
          ],
          "answer": 1,
          "explain": "Đoạn 3: 'reviewing key flashcards thirty minutes before going to bed'."
        },
        {
          "q": "What should learners avoid right before sleeping?",
          "options": [
            "Drinking water",
            "Reading paper notes",
            "Bright phone screens",
            "Opening a window"
          ],
          "answer": 2,
          "explain": "'avoiding bright phone screens right before sleep.'"
        },
        {
          "q": "How does the author describe getting 7–8 hours of sleep?",
          "options": [
            "A luxury for holidays",
            "An active part of learning",
            "Useful only for children",
            "Less important than coffee"
          ],
          "answer": 1,
          "explain": "Câu kết: 'it is an active part of learning.'"
        }
      ]
    },
    {
      "id": "ex-rd-b1-2",
      "skill": "Reading",
      "level": "B1",
      "title": "Đề 4: Giao thông Xe đạp Công cộng Tại Các Thành phố Châu Âu",
      "description": "Bài đọc về hệ thống thuê xe đạp thông minh, làn đường an toàn và tác động tích cực tới môi trường đô thị.",
      "durationMinutes": 15,
      "questionCount": 8,
      "source": "Chuẩn Test-English / Cambridge PET • CEFR B1",
      "passageTitle": "How Bike-Sharing Is Transforming European Cities",
      "passageText": "Over the last decade, public bike-sharing programs have become a familiar sight across major European cities such as Amsterdam, Copenhagen, and Paris. Using a smartphone app, commuters can unlock a bicycle near a train station and return it to any docking point close to their office or university.\n\nCities that invest in wide, separated cycling lanes report much higher participation rates. Safety is the primary factor encouraging families and older residents to choose bicycles over private cars for trips under five kilometers. In addition, electric-assist bikes have made hilly neighborhoods accessible to riders of all fitness levels.\n\nThe benefits reach far beyond personal health. Fewer short car journeys mean lower carbon emissions, quieter streets, and less money spent on road maintenance. Urban planners now view bike-sharing not as a weekend hobby, but as an essential pillar of modern public transport.",
      "questions": [
        {
          "q": "How do commuters unlock a shared bicycle?",
          "options": [
            "With a paper ticket",
            "Using a smartphone app",
            "By calling a hot-line",
            "With a coin slot"
          ],
          "answer": 1,
          "explain": "Đoạn 1: 'Using a smartphone app, commuters can unlock a bicycle'."
        },
        {
          "q": "Where can riders return the bicycle?",
          "options": [
            "Only to the same station",
            "To any docking point near their destination",
            "Inside their office",
            "To a police station"
          ],
          "answer": 1,
          "explain": "'return it to any docking point close to their office or university.'"
        },
        {
          "q": "What is the main factor encouraging families to cycle?",
          "options": [
            "Free helmets",
            "Safety from separated cycling lanes",
            "Higher car taxes",
            "Sunny weather"
          ],
          "answer": 1,
          "explain": "Đoạn 2: 'Safety is the primary factor encouraging families...'"
        },
        {
          "q": "For what trip distance are bicycles replacing private cars most often?",
          "options": [
            "Under 5 kilometers",
            "Over 20 kilometers",
            "Between 30 and 50 kilometers",
            "Only inside parks"
          ],
          "answer": 0,
          "explain": "'for trips under five kilometers.'"
        },
        {
          "q": "How have electric-assist bikes expanded cycling?",
          "options": [
            "They cost nothing to buy",
            "They make hilly areas easier for all fitness levels",
            "They never need charging",
            "They travel faster than trains"
          ],
          "answer": 1,
          "explain": "'made hilly neighborhoods accessible to riders of all fitness levels.'"
        },
        {
          "q": "Which environmental benefit is mentioned?",
          "options": [
            "Cleaner rivers",
            "Lower carbon emissions",
            "More rainfall",
            "Warmer winters"
          ],
          "answer": 1,
          "explain": "Đoạn 3: 'lower carbon emissions, quieter streets'."
        },
        {
          "q": "What financial advantage do cities gain from fewer short car trips?",
          "options": [
            "Higher fuel sales",
            "Less money spent on road maintenance",
            "More parking fines",
            "Cheaper subway tickets"
          ],
          "answer": 1,
          "explain": "'less money spent on road maintenance.'"
        },
        {
          "q": "How do urban planners currently view bike-sharing?",
          "options": [
            "As a weekend hobby",
            "As an essential pillar of public transport",
            "As a temporary trend",
            "As a tourist-only service"
          ],
          "answer": 1,
          "explain": "Câu cuối: 'as an essential pillar of modern public transport.'"
        }
      ]
    },
    {
      "id": "ex-rd-b2-1",
      "skill": "Reading",
      "level": "B2",
      "title": "Đề 5: Hiện tượng Quá tải Lựa chọn (Paradox of Choice) Trong Mua sắm Số",
      "description": "Bài đọc tâm lý học hành vi giải thích vì sao quá nhiều lựa chọn lại gây do dự và giảm sự hài lòng sau mua.",
      "durationMinutes": 16,
      "questionCount": 8,
      "source": "Chuẩn Cambridge FCE / IELTS Reading • CEFR B2",
      "passageText": "Conventional economic theory assumes that more options always lead to greater consumer freedom and satisfaction. However, psychologist Barry Schwartz famously challenged this view by introducing the 'paradox of choice.' When shoppers face dozens of nearly identical products online, decision-making shifts from empowering to exhausting.\n\nIn a classic supermarket study, researchers set up a tasting booth displaying twenty-four varieties of jam on one day and only six varieties on another. Although the larger display attracted more curious passersby, customers who saw only six options were nearly ten times more likely to actually purchase a jar.\n\nThe psychological explanation involves opportunity cost and anticipated regret. With twenty-four options, buyers worry that one of the unchosen alternatives might have been slightly better, diminishing enjoyment of what they finally bought. Consequently, modern e-commerce platforms increasingly rely on curated top-three recommendations and smart filters to simplify decisions and boost conversion.",
      "questions": [
        {
          "q": "What does conventional economic theory assume about choice?",
          "options": [
            "Fewer options increase sales",
            "More options always raise satisfaction",
            "Shoppers ignore product reviews",
            "Price is the only decision factor"
          ],
          "answer": 1,
          "explain": "Đoạn 1: 'assumes that more options always lead to greater consumer freedom and satisfaction.'"
        },
        {
          "q": "Who introduced the concept of the 'paradox of choice'?",
          "options": [
            "A retail CEO",
            "Psychologist Barry Schwartz",
            "An advertising agency",
            "A supermarket manager"
          ],
          "answer": 1,
          "explain": "'psychologist Barry Schwartz famously challenged this view'."
        },
        {
          "q": "What happened when the tasting booth showed 24 jam varieties?",
          "options": [
            "Almost everyone bought a jar",
            "It attracted more passersby but fewer buyers",
            "Nobody stopped to look",
            "Shoppers complained about prices"
          ],
          "answer": 1,
          "explain": "Đoạn 2: 'the larger display attracted more curious passersby', nhưng nhóm 6 lựa chọn mua cao gấp gần 10 lần."
        },
        {
          "q": "How much more likely were customers to buy when shown only 6 options?",
          "options": [
            "Twice as likely",
            "Five times as likely",
            "Nearly ten times more likely",
            "Equally likely"
          ],
          "answer": 2,
          "explain": "'nearly ten times more likely to actually purchase a jar.'"
        },
        {
          "q": "What causes lower enjoyment after choosing from too many items?",
          "options": [
            "Long shipping delays",
            "Worry that another option was better",
            "Defective packaging",
            "Higher credit card fees"
          ],
          "answer": 1,
          "explain": "Đoạn 3: 'buyers worry that one of the unchosen alternatives might have been slightly better'."
        },
        {
          "q": "What does the word 'diminishing' in paragraph 3 mean?",
          "options": [
            "Increasing",
            "Reducing",
            "Measuring",
            "Delaying"
          ],
          "answer": 1,
          "explain": "'diminishing enjoyment' = làm giảm đi niềm vui / sự hài lòng."
        },
        {
          "q": "How are modern e-commerce platforms responding to choice overload?",
          "options": [
            "Removing all product photos",
            "Using curated top-three picks and smart filters",
            "Doubling the number of brands",
            "Hiding customer ratings"
          ],
          "answer": 1,
          "explain": "'rely on curated top-three recommendations and smart filters'."
        },
        {
          "q": "Which title best fits the passage?",
          "options": [
            "How Jam Became Popular",
            "Why Too Many Options Can Paralyze Buyers",
            "The End of Online Shopping",
            "Secrets of Supermarket Pricing"
          ],
          "answer": 1,
          "explain": "Nội dung xuyên suốt phân tích việc quá nhiều lựa chọn khiến người mua do dự và giảm hài lòng."
        }
      ]
    },
    {
      "id": "ex-rd-b2-2",
      "skill": "Reading",
      "level": "B2",
      "title": "Đề 6: Học tập Vi mô (Microlearning) Trong Đào tạo Nhân lực Thời đại Số",
      "description": "Bài đọc về xu hướng chia nhỏ nội dung đào tạo thành các mô-đun 5–7 phút kết hợp lặp lại ngắt quãng.",
      "durationMinutes": 16,
      "questionCount": 8,
      "source": "Chuẩn British Council / EdTech Journal • CEFR B2",
      "passageText": "Traditional corporate training often consisted of full-day workshops packed with dense slides. Yet studies on human attention reveal that learners forget up to seventy percent of new material within twenty-four hours unless it is actively reinforced. In response, universities and employers have embraced microlearning—delivering focused lessons lasting between three and seven minutes.\n\nRather than overwhelming working memory with multiple concepts at once, each micro-module targets a single practical skill, such as handling a client objection or mastering one grammar structure. When paired with spaced repetition quizzes delivered over subsequent weeks, microlearning significantly improves knowledge retention and workplace application.\n\nCritics rightly caution that microlearning cannot replace deep, structured courses for complex subjects like surgery or software architecture. Nevertheless, as a companion tool for daily reinforcement and just-in-time problem solving, bite-sized learning has proven remarkably effective.",
      "questions": [
        {
          "q": "What is a major weakness of full-day workshops?",
          "options": [
            "They are too short",
            "Learners forget up to 70% within 24 hours without reinforcement",
            "They cannot be held indoors",
            "Employees dislike working in teams"
          ],
          "answer": 1,
          "explain": "Đoạn 1: 'forget up to seventy percent of new material within twenty-four hours unless it is actively reinforced.'"
        },
        {
          "q": "How long does a typical microlearning lesson last?",
          "options": [
            "30 seconds",
            "3 to 7 minutes",
            "20 to 30 minutes",
            "One hour"
          ],
          "answer": 1,
          "explain": "'lasting between three and seven minutes.'"
        },
        {
          "q": "How does each micro-module avoid overwhelming working memory?",
          "options": [
            "By removing all text",
            "By targeting a single practical skill",
            "By playing background music",
            "By testing only once a year"
          ],
          "answer": 1,
          "explain": "Đoạn 2: 'each micro-module targets a single practical skill'."
        },
        {
          "q": "What technique boosts retention when paired with microlearning?",
          "options": [
            "Spaced repetition quizzes",
            "Overnight cramming",
            "Unstructured lectures",
            "Handwritten essays"
          ],
          "answer": 0,
          "explain": "'paired with spaced repetition quizzes delivered over subsequent weeks'."
        },
        {
          "q": "What do critics warn about microlearning?",
          "options": [
            "It is too expensive to build",
            "It cannot replace deep courses for complex fields",
            "It only works for young children",
            "It requires virtual reality headsets"
          ],
          "answer": 1,
          "explain": "Đoạn 3: 'cannot replace deep, structured courses for complex subjects like surgery or software architecture.'"
        },
        {
          "q": "Which field is cited as needing deep structured training?",
          "options": [
            "Email etiquette",
            "Software architecture",
            "Basic typing",
            "Calendar scheduling"
          ],
          "answer": 1,
          "explain": "'complex subjects like surgery or software architecture.'"
        },
        {
          "q": "What does 'just-in-time problem solving' imply?",
          "options": [
            "Learning right when a practical need arises",
            "Finishing a test before the bell",
            "Studying only at night",
            "Memorizing historical dates"
          ],
          "answer": 0,
          "explain": "'just-in-time' = học/tra cứu đúng lúc cần giải quyết vấn đề thực tế."
        },
        {
          "q": "What is the author's overall stance on microlearning?",
          "options": [
            "Completely negative",
            "Balanced—valuable as a companion tool",
            "Claims it will abolish universities",
            "Uncertain due to lack of data"
          ],
          "answer": 1,
          "explain": "Tác giả nhìn nhận cân bằng: không thay thế hoàn toàn khóa chuyên sâu nhưng cực kỳ hiệu quả làm công cụ củng cố hàng ngày."
        }
      ]
    },
    {
      "id": "ex-rd-c1-1",
      "skill": "Reading",
      "level": "C1",
      "title": "Đề 7: Bảo tồn Ngôn ngữ Bản địa Trong Kỷ nguyên Toàn cầu hóa",
      "description": "Bài đọc học thuật C1 về tốc độ mai một ngôn ngữ thiểu số, giá trị tri thức sinh thái và vai trò của kho ngữ liệu số.",
      "durationMinutes": 18,
      "questionCount": 8,
      "source": "Chuẩn Cambridge CAE / IELTS Band 7.5+ • CEFR C1",
      "passageText": "Linguists estimate that nearly half of the world's seven thousand spoken languages face extinction before the end of this century. While economic globalization and digital media have fostered unprecedented cross-border communication, they have simultaneously accelerated language shift as younger generations gravitate toward dominant national or international tongues.\n\nThe disappearance of an indigenous language represents far more than the loss of vocabulary; it erodes centuries of localized ecological knowledge. Many minority languages encode precise classifications of medicinal plants, seasonal weather indicators, and sustainable fishing practices that have no direct equivalents in major world languages.\n\nEncouragingly, digital technologies once blamed for linguistic homogenization are now being harnessed for revitalization. Community-led mobile dictionaries, open-access audio archives, and bilingual school curricula allow younger speakers to engage with ancestral languages on modern platforms. Still, scholars emphasize that technology alone is inert without intergenerational use at home and institutional recognition in public life.",
      "questions": [
        {
          "q": "What proportion of the world's languages may disappear this century?",
          "options": [
            "About 10%",
            "Nearly 25%",
            "Nearly 50%",
            "Over 80%"
          ],
          "answer": 2,
          "explain": "Đoạn 1: 'nearly half of the world's seven thousand spoken languages face extinction'."
        },
        {
          "q": "What drives 'language shift' among younger generations?",
          "options": [
            "Strict government bans",
            "Gravitating toward dominant national/international languages",
            "Lack of writing paper",
            "Declining birth rates alone"
          ],
          "answer": 1,
          "explain": "'as younger generations gravitate toward dominant national or international tongues.'"
        },
        {
          "q": "Why is losing an indigenous language a broader loss than vocabulary?",
          "options": [
            "It slows global trade",
            "It erodes localized ecological knowledge",
            "It reduces internet speeds",
            "It makes translation apps crash"
          ],
          "answer": 1,
          "explain": "Đoạn 2: 'erodes centuries of localized ecological knowledge.'"
        },
        {
          "q": "Which example of encoded knowledge is mentioned in paragraph 2?",
          "options": [
            "Astronomical navigation",
            "Medicinal plants and seasonal weather indicators",
            "Ancient metallurgy",
            "Urban bridge building"
          ],
          "answer": 1,
          "explain": "'precise classifications of medicinal plants, seasonal weather indicators, and sustainable fishing practices'."
        },
        {
          "q": "What irony is highlighted at the start of paragraph 3?",
          "options": [
            "Digital tech once blamed for homogenization now aids revitalization",
            "Older speakers use smartphones more than youth",
            "Schools no longer teach dominant languages",
            "Audio archives are more fragile than paper"
          ],
          "answer": 0,
          "explain": "'digital technologies once blamed for linguistic homogenization are now being harnessed for revitalization.'"
        },
        {
          "q": "Which revitalization tool is NOT mentioned in paragraph 3?",
          "options": [
            "Community mobile dictionaries",
            "Open-access audio archives",
            "Bilingual school curricula",
            "Mandatory workplace exams"
          ],
          "answer": 3,
          "explain": "Đoạn 3 nêu 3 công cụ đầu, không nhắc tới 'Mandatory workplace exams'."
        },
        {
          "q": "What does the word 'inert' in the final sentence mean?",
          "options": [
            "Extremely expensive",
            "Powerless / inactive on its own",
            "Rapidly spreading",
            "Legally required"
          ],
          "answer": 1,
          "explain": "'technology alone is inert' = bản thân công nghệ sẽ bất lực/không tạo tác dụng nếu thiếu sử dụng liên thế hệ tại nhà."
        },
        {
          "q": "What condition do scholars say is essential alongside technology?",
          "options": [
            "Banning foreign media",
            "Home intergenerational use and institutional recognition",
            "Paying learners cash rewards",
            "Replacing spoken forms with code"
          ],
          "answer": 1,
          "explain": "Câu cuối: 'intergenerational use at home and institutional recognition in public life.'"
        }
      ]
    },
    {
      "id": "ex-rd-c1-2",
      "skill": "Reading",
      "level": "C1",
      "title": "Đề 8: Tư duy Phản biện & Đánh giá Nguồn tin Khoa học Trên Mạng",
      "description": "Bài đọc học thuật phân tích cách người đọc kiểm chứng nghiên cứu khoa học, phân biệt tương quan và nhân quả.",
      "durationMinutes": 18,
      "questionCount": 8,
      "source": "Chuẩn Cambridge CAE / Academic Reading • CEFR C1",
      "passageText": "In an era of instantaneous publishing, headlines summarizing scientific studies travel across social networks within minutes. Unfortunately, complex findings are frequently compressed into sensational claims that omit sample sizes, control groups, and methodological limitations. Developing scientific literacy therefore requires reading beyond the headline.\n\nA foundational habit of critical readers is distinguishing correlation from causation. Just because two trends rise simultaneously—such as ice cream consumption and swimming accidents in summer—does not mean one causes the other; a third confounding variable, warmer weather, explains both. Similarly, observational health studies often identify intriguing patterns that still require randomized clinical trials before firm advice can be issued.\n\nAnother vital safeguard is 'lateral reading,' a technique practiced by professional fact-checkers. Instead of remaining on a single unfamiliar website to judge its polished design, lateral readers open new tabs to investigate who funded the study, whether it underwent peer review, and what independent experts say. Cultivating these habits transforms passive consumers of information into discerning thinkers.",
      "questions": [
        {
          "q": "What often gets omitted when studies become social-media headlines?",
          "options": [
            "The authors' names",
            "Sample sizes, control groups, and limitations",
            "The publication year",
            "The language of the study"
          ],
          "answer": 1,
          "explain": "Đoạn 1: 'omit sample sizes, control groups, and methodological limitations.'"
        },
        {
          "q": "Why does the author mention ice cream consumption and swimming accidents?",
          "options": [
            "To warn about summer food safety",
            "To illustrate that correlation does not prove causation",
            "To criticize tourism statistics",
            "To promote swimming lessons"
          ],
          "answer": 1,
          "explain": "Đoạn 2 dùng ví dụ kinh điển này để phân biệt tương quan (correlation) và nhân quả (causation)."
        },
        {
          "q": "What is the 'confounding variable' in the summer example?",
          "options": [
            "Pool depth",
            "Warmer weather",
            "Sugar intake",
            "Holiday traffic"
          ],
          "answer": 1,
          "explain": "'a third confounding variable, warmer weather, explains both.'"
        },
        {
          "q": "What is typically needed after an observational health study before giving firm advice?",
          "options": [
            "A viral headline",
            "Randomized clinical trials",
            "A celebrity endorsement",
            "A shorter abstract"
          ],
          "answer": 1,
          "explain": "'still require randomized clinical trials before firm advice can be issued.'"
        },
        {
          "q": "What does 'lateral reading' involve?",
          "options": [
            "Reading a page from bottom to top",
            "Opening new tabs to verify funding, peer review, and expert consensus",
            "Judging credibility by visual website design",
            "Memorizing every footnote"
          ],
          "answer": 1,
          "explain": "Đoạn 3: 'open new tabs to investigate who funded the study, whether it underwent peer review, and what independent experts say.'"
        },
        {
          "q": "Why can staying on a single website be misleading?",
          "options": [
            "Polished visual design does not guarantee accuracy",
            "Websites always delete old articles",
            "It uses too much battery",
            "Peer review is never shown online"
          ],
          "answer": 0,
          "explain": "'Instead of remaining on a single unfamiliar website to judge its polished design...'."
        },
        {
          "q": "What does 'discerning' in the final sentence mean?",
          "options": [
            "Easily persuaded",
            "Showing good judgment and insight",
            "Unwilling to read online",
            "Overly emotional"
          ],
          "answer": 1,
          "explain": "'discerning thinkers' = những người tư duy sáng suốt, biết phân định đúng sai."
        },
        {
          "q": "What is the main purpose of the passage?",
          "options": [
            "To discourage reading science news",
            "To outline practical habits for evaluating online scientific claims",
            "To explain how to design news websites",
            "To compare social media platforms"
          ],
          "answer": 1,
          "explain": "Toàn bài hướng dẫn các kỹ năng cốt lõi (đọc vượt tiêu đề, phân biệt tương quan/nhân quả, lateral reading) để kiểm chứng tin khoa học."
        }
      ]
    },
    {
      "id": "ex-sp-a1a2-1",
      "skill": "Speaking",
      "level": "A1-A2",
      "title": "Đề 1: Giới thiệu Bản thân & Thói quen Cuối tuần",
      "description": "Luyện trả lời mạch lạc về ngành học, sở thích cá nhân và hoạt động cuối tuần yêu thích.",
      "durationMinutes": 10,
      "questionCount": 5,
      "source": "Chuẩn Cambridge A2 Key / IELTS Part 1 • CEFR A1-A2",
      "scenario": "Bạn vừa tham gia buổi gặp mặt đầu tiên của Câu lạc bộ Tiếng Anh tại trường. Hãy giới thiệu ngắn về bản thân và chia sẻ bạn thường làm gì vào cuối tuần.",
      "cueQuestions": [
        "What is your name and what are you studying?",
        "Where are you from and what do you like about your hometown?",
        "What do you usually do on Saturday and Sunday?",
        "Who do you often spend your weekends with?",
        "Why do you want to improve your English this year?"
      ],
      "keyPhrases": [
        "I am currently studying",
        "In my free time",
        "On weekends, I usually",
        "hang out with my friends",
        "improve my communication skills",
        "I really enjoy"
      ],
      "sampleAnswer": "Hello everyone! My name is Tuan Anh, and I am currently studying Information Technology. In my free time, I really enjoy listening to English podcasts and playing badminton. On weekends, I usually review my lessons in the morning and hang out with my friends at a local café in the afternoon. I joined this club because I want to improve my communication skills and speak English more confidently."
    },
    {
      "id": "ex-sp-a1a2-2",
      "skill": "Speaking",
      "level": "A1-A2",
      "title": "Đề 2: Miêu tả Món ăn Yêu thích & Cách Thưởng thức",
      "description": "Luyện mô tả món ăn quen thuộc của Việt Nam cho một người bạn nước ngoài.",
      "durationMinutes": 10,
      "questionCount": 5,
      "source": "Chuẩn British Council Speaking • CEFR A1-A2",
      "scenario": "Một người bạn nước ngoài sắp sang Việt Nam du lịch và hỏi bạn nên thử món ăn nào đầu tiên. Hãy giới thiệu món ăn yêu thích của bạn.",
      "cueQuestions": [
        "What is the name of your favorite dish?",
        "What are the main ingredients in this dish?",
        "When do people usually eat it?",
        "How does it taste?",
        "Why would you recommend it to foreign visitors?"
      ],
      "keyPhrases": [
        "My favorite dish is",
        "It is made with",
        "fresh herbs",
        "rich and delicious",
        "for breakfast",
        "I highly recommend"
      ],
      "sampleAnswer": "My favorite dish is Vietnamese Pho, especially beef noodle soup. It is made with rice noodles, tender slices of beef, warm broth, and fresh herbs. Many people eat it for breakfast because it is light yet full of energy. The soup tastes rich and delicious, especially with a little lime and chili. I highly recommend it to foreign visitors because it represents Vietnamese food culture."
    },
    {
      "id": "ex-sp-b1-1",
      "skill": "Speaking",
      "level": "B1",
      "title": "Đề 3: Kể về Một Dự án Nhóm Đáng nhớ Tại Trường",
      "description": "Luyện kể chuyện có cấu trúc (bối cảnh, vai trò, khó khăn và bài học rút ra) theo chuẩn B1.",
      "durationMinutes": 12,
      "questionCount": 5,
      "source": "Chuẩn IELTS Speaking Part 2 • CEFR B1",
      "scenario": "Hãy kể về một bài tập lớn hoặc dự án nhóm mà bạn đã hoàn thành gần đây tại trường đại học.",
      "cueQuestions": [
        "What was the project about and who was in your team?",
        "What specific role did you take responsibility for?",
        "What was the biggest challenge your team faced?",
        "How did you solve the problem together?",
        "What valuable lesson did you learn from this experience?"
      ],
      "keyPhrases": [
        "worked together on",
        "was responsible for",
        "biggest challenge",
        "managed to solve",
        "clear communication",
        "valuable experience"
      ],
      "sampleAnswer": "Last semester, my two classmates and I worked together on an English learning web application called LinguaFlow. I was responsible for designing the user interface and testing the quiz features. Our biggest challenge was keeping the layout clean on both laptops and smartphones before the deadline. Fortunately, we managed to solve it through daily check-ins and clear communication. Overall, it was a valuable experience that strengthened both my coding and teamwork skills."
    },
    {
      "id": "ex-sp-b1-2",
      "skill": "Speaking",
      "level": "B1",
      "title": "Đề 4: So sánh Học Trực tuyến & Học Trực tiếp Trên Lớp",
      "description": "Luyện trình bày ưu/nhược điểm và nêu quan điểm cá nhân rõ ràng có lý do minh họa.",
      "durationMinutes": 12,
      "questionCount": 5,
      "source": "Chuẩn Cambridge PET / British Council • CEFR B1",
      "scenario": "Giảng viên hỏi lớp bạn thích học tiếng Anh trực tuyến qua nền tảng web hay học trực tiếp tại lớp hơn. Hãy trình bày quan điểm của bạn.",
      "cueQuestions": [
        "What are the main advantages of online learning?",
        "What difficulties do students face when studying online?",
        "Why do many learners still value face-to-face classes?",
        "Which method works better for practicing speaking?",
        "Do you think combining both methods is the best approach?"
      ],
      "keyPhrases": [
        "On the one hand",
        "save commuting time",
        "On the other hand",
        "stay focused",
        "instant feedback",
        "In my opinion"
      ],
      "sampleAnswer": "On the one hand, online learning is very convenient because students can save commuting time and review interactive flashcards whenever they want. On the other hand, it can be hard to stay focused at home without a teacher nearby. Face-to-face classes are great for lively group discussions and instant feedback. In my opinion, combining online practice tools with weekly in-person classes gives students the best of both worlds."
    },
    {
      "id": "ex-sp-b2-1",
      "skill": "Speaking",
      "level": "B2",
      "title": "Đề 5: Phỏng vấn Thực tập — Trình bày Điểm mạnh & Định hướng",
      "description": "Luyện trả lời phỏng vấn chuyên nghiệp, dùng từ vựng công sở và cấu trúc STAR ngắn gọn.",
      "durationMinutes": 14,
      "questionCount": 5,
      "source": "Chuẩn Cambridge B2 Business / IELTS • CEFR B2",
      "scenario": "Bạn đang tham gia phỏng vấn vòng cuối cho vị trí Thực tập sinh Phát triển Web bằng tiếng Anh. Nhà tuyển dụng yêu cầu bạn trình bày điểm mạnh và mục tiêu nghề nghiệp.",
      "cueQuestions": [
        "Why are you interested in this internship position?",
        "What technical and soft skills make you a strong candidate?",
        "Can you share an example of solving a tight-deadline problem?",
        "How do you handle constructive criticism from senior mentors?",
        "Where do you see yourself developing over the next two years?"
      ],
      "keyPhrases": [
        "passion for building",
        "proven ability to",
        "under tight deadlines",
        "constructive feedback",
        "long-term goal",
        "contribute meaningfully"
      ],
      "sampleAnswer": "I am excited about this internship because I have a strong passion for building user-friendly web applications. My strengths include a solid foundation in JavaScript and a proven ability to collaborate effectively under tight deadlines. For example, during my university project, I restructured our data layer to fix a major synchronization issue within a single evening. I always welcome constructive feedback from mentors, and my long-term goal is to grow into a full-stack engineer who can contribute meaningfully to scalable products."
    },
    {
      "id": "ex-sp-b2-2",
      "skill": "Speaking",
      "level": "B2",
      "title": "Đề 6: Thảo luận — Ảnh hưởng của Mạng Xã hội Tới Sự Tập trung",
      "description": "Luyện lập luận hai chiều, đưa dẫn chứng thực tế và đề xuất giải pháp cân bằng thời gian dùng thiết bị.",
      "durationMinutes": 14,
      "questionCount": 5,
      "source": "Chuẩn IELTS Speaking Part 3 • CEFR B2",
      "scenario": "Trong một buổi thảo luận học thuật, bạn được hỏi liệu mạng xã hội có đang làm giảm khả năng tập trung sâu của sinh viên hay không.",
      "cueQuestions": [
        "How do short-form videos affect students' attention spans?",
        "Are there positive educational uses of social media?",
        "Why do people find it difficult to put their phones away while studying?",
        "What practical habits help students regain deep focus?",
        "Should universities set guidelines on phone use during lectures?"
      ],
      "keyPhrases": [
        "undeniable impact on",
        "short-form content",
        "constant notifications",
        "digital boundaries",
        "it is worth noting",
        "practical solution"
      ],
      "sampleAnswer": "Social media has an undeniable impact on students' concentration, largely because short-form content and constant notifications train our brains to seek quick stimulation. However, it is worth noting that these platforms also connect learners with global study communities and free educational channels. A practical solution is setting clear digital boundaries—such as turning off non-essential alerts and using twenty-five-minute focus timers—rather than banning technology altogether."
    },
    {
      "id": "ex-sp-c1-1",
      "skill": "Speaking",
      "level": "C1",
      "title": "Đề 7: Tranh biện — Trí tuệ Nhân tạo Trong Giáo dục Đại học",
      "description": "Luyện diễn đạt sắc thái học thuật C1: đánh giá cơ hội cá nhân hóa và rủi ro lệ thuộc vào AI.",
      "durationMinutes": 15,
      "questionCount": 5,
      "source": "Chuẩn Cambridge CAE / IELTS Band 7.5+ • CEFR C1",
      "scenario": "Bạn phát biểu trong tọa đàm sinh viên về chủ đề: 'Trường đại học nên tích hợp trợ lý AI vào giảng dạy hay hạn chế để tránh sinh viên ỷ lại?'",
      "cueQuestions": [
        "How can AI assistants personalize language or technical learning?",
        "What risks arise when students rely uncritically on AI-generated answers?",
        "How should assessment methods evolve in the age of AI?",
        "What role do human teachers play that AI cannot replace?",
        "What balanced policy would you propose for universities?"
      ],
      "keyPhrases": [
        "double-edged sword",
        "tailored feedback",
        "critical thinking",
        "academic integrity",
        "irreplaceable human empathy",
        "strike a balance"
      ],
      "sampleAnswer": "Artificial intelligence in higher education is undeniably a double-edged sword. Used responsibly, AI coaches offer immediate, tailored feedback that helps shy learners practice speaking or identify blind spots at scale. Yet uncritical reliance can erode critical thinking and threaten academic integrity. Rather than imposing blanket bans, universities should strike a balance by redesigning assessments around oral defenses and real-world projects while preserving the irreplaceable human empathy and mentorship that lecturers provide."
    },
    {
      "id": "ex-sp-c1-2",
      "skill": "Speaking",
      "level": "C1",
      "title": "Đề 8: Thuyết trình Chiến lược — Xây dựng Thói quen Bền vững Ở Giới trẻ",
      "description": "Luyện lập luận sâu sắc ở cấp độ C1 về thiết kế môi trường, động lực nội tại và trách nhiệm xã hội.",
      "durationMinutes": 15,
      "questionCount": 5,
      "source": "Chuẩn Cambridge CAE Speaking • CEFR C1",
      "scenario": "Bạn thuyết trình 2 phút tại diễn đàn thanh niên về cách thúc đẩy lối sống xanh bền vững tại các khu đô thị đại học.",
      "cueQuestions": [
        "Why do awareness campaigns alone often fail to change daily habits?",
        "How does campus infrastructure influence sustainable choices?",
        "What incentives encourage students to reduce single-use plastics?",
        "How can student organizations collaborate with local businesses?",
        "What measurable outcome would prove a green initiative succeeded?"
      ],
      "keyPhrases": [
        "awareness alone is insufficient",
        "behavioral nudges",
        "tangible incentives",
        "collective momentum",
        "long-term viability",
        "measurable impact"
      ],
      "sampleAnswer": "Experience shows that environmental awareness alone is insufficient to shift entrenched daily habits. To inspire lasting change among university students, campuses must combine convenient infrastructure—like water refill stations and accessible bike racks—with subtle behavioral nudges and tangible incentives, such as discounts for reusable cups. When student clubs partner with local cafés, small individual actions generate collective momentum and deliver measurable impact on waste reduction."
    },
    {
      "id": "ex-wr-a1a2-1",
      "skill": "Writing",
      "level": "A1-A2",
      "title": "Đề 1: Viết Email Ngắn Mời Bạn Tham gia Nhóm Ôn Tiếng Anh",
      "description": "Luyện viết email thân mật đúng bố cục chào hỏi, thời gian, địa điểm và lời hẹn (tối thiểu 80 từ).",
      "durationMinutes": 15,
      "questionCount": 1,
      "minWords": 80,
      "source": "Chuẩn Cambridge A2 Key Writing • CEFR A1-A2",
      "prompt": "Write an email (80–120 words) to your classmate inviting them to join your weekend English study group. Mention: (1) when and where you will meet, (2) what you will practice together, and (3) what they should bring.",
      "checklist": [
        "Có lời chào thân mật (Hi / Dear ...) và lời kết (Best / See you soon)",
        "Nêu rõ ngày, giờ và địa điểm gặp mặt",
        "Đề cập ít nhất 2 hoạt động ôn tập (VD: Flashcard, Listening, Speaking)",
        "Nhắc bạn mang theo đồ dùng cần thiết (sổ tay, tai nghe, laptop)",
        "Đạt tối thiểu 80 từ và chia đúng thì tương lai gần / will"
      ],
      "modelEssay": "Hi Minh,\n\nI hope you are having a great week! I am writing to invite you to join our small English study group this Saturday afternoon. We are going to meet at 2:30 p.m. on the third floor of the university library.\n\nDuring the session, we will review fifty B1 flashcards together and practice two short listening exercises with transcripts. After that, we plan to spend twenty minutes speaking in pairs to prepare for next week's class.\n\nPlease bring your notebook, a pen, and your headphones. Let me know if you can come!\n\nBest wishes,\nTuan Anh"
    },
    {
      "id": "ex-wr-a1a2-2",
      "skill": "Writing",
      "level": "A1-A2",
      "title": "Đề 2: Viết Đoạn văn Miêu tả Một Ngày Học tập Hiệu quả",
      "description": "Luyện dùng thì Hiện tại đơn và các trạng từ chỉ tần suất, trình tự thời gian (First, Then, After that).",
      "durationMinutes": 15,
      "questionCount": 1,
      "minWords": 90,
      "source": "Chuẩn British Council Writing • CEFR A1-A2",
      "prompt": "Write a short paragraph (90–130 words) describing your typical productive weekday as a student. Include your morning routine, study habits, and how you relax in the evening.",
      "checklist": [
        "Sử dụng chính xác thì Hiện tại đơn cho thói quen hàng ngày",
        "Có các từ nối trình tự thời gian (First, Then, After that, Finally)",
        "Đủ 3 phần: buổi sáng, giờ học/tự học và thư giãn buổi tối",
        "Không sai lỗi chính tả cơ bản và viết hoa đại từ 'I'",
        "Đạt tối thiểu 90 từ"
      ],
      "modelEssay": "A productive weekday always starts early for me. First, I wake up at 6:30 a.m., do ten minutes of light stretching, and eat a quick breakfast before heading to university. During the morning, I attend lectures and take careful notes in English. After lunch, I spend two hours in the quiet library finishing my assignments and practicing fifteen minutes of vocabulary flashcards. Then, I go jogging in the park with my friends to stay healthy. In the evening, I review my lessons for thirty minutes and listen to relaxing music before going to bed at 10:30 p.m."
    },
    {
      "id": "ex-wr-b1-1",
      "skill": "Writing",
      "level": "B1",
      "title": "Đề 3: Viết Email Trang trọng Xin Phép Nghỉ Học & Xin Tài liệu",
      "description": "Luyện văn phong email học thuật lịch sự gửi giảng viên, trình bày lý do rõ ràng và cam kết bù bài.",
      "durationMinutes": 20,
      "questionCount": 1,
      "minWords": 120,
      "source": "Chuẩn Cambridge B1 Preliminary • CEFR B1",
      "prompt": "Write a formal email (120–160 words) to your English lecturer explaining that you cannot attend tomorrow's class due to a medical appointment. Apologize politely, ask for the class materials, and explain how you will catch up.",
      "checklist": [
        "Dùng lời chào và lời kết trang trọng (Dear Ms./Mr. ..., Sincerely)",
        "Nêu rõ tên lớp/mã sinh viên và lý do nghỉ học lịch sự",
        "Xin tài liệu bài giảng hoặc danh sách bài tập về nhà",
        "Cam kết thời gian tự học bù và nộp bài đúng hạn",
        "Đạt tối thiểu 120 từ, tránh dùng tiếng lóng hoặc viết tắt suồng sã"
      ],
      "modelEssay": "Dear Mr. Duc,\n\nI hope this email finds you well. My name is Doan Van Tuan Anh, a student in your LOP01 English class. I am writing to apologize because I will not be able to attend tomorrow's lecture due to a scheduled medical appointment at the hospital.\n\nAlthough I cannot be there in person, I am committed to keeping up with the class schedule. Could you kindly share the presentation slides or let me know which units I should review on LinguaFlow? I have also asked my classmate to share the lecture notes with me.\n\nI will complete all assigned reading and quiz exercises before Friday's deadline. Thank you very much for your understanding and support.\n\nSincerely,\nDoan Van Tuan Anh"
    },
    {
      "id": "ex-wr-b1-2",
      "skill": "Writing",
      "level": "B1",
      "title": "Đề 4: Viết Bài Luận Ngắn — Lợi ích của Việc Tự học Qua Ứng dụng Web",
      "description": "Luyện cấu trúc đoạn văn rõ ý chính (Topic sentence), 2 luận điểm kèm ví dụ và câu kết luận.",
      "durationMinutes": 20,
      "questionCount": 1,
      "minWords": 130,
      "source": "Chuẩn Test-English / British Council • CEFR B1",
      "prompt": "Write a short essay (130–180 words) discussing two major benefits of using educational web applications for self-studying English. Support each benefit with a concrete example.",
      "checklist": [
        "Mở bài nêu rõ chủ đề và lập trường",
        "Trình bày 2 lợi ích rõ ràng kèm từ nối (Firstly, Moreover, For example)",
        "Mỗi lợi ích có ví dụ cụ thể gắn với việc học tiếng Anh",
        "Kết bài tóm gọn lại ý chính một cách mạch lạc",
        "Đạt tối thiểu 130 từ"
      ],
      "modelEssay": "In recent years, educational web applications have become an essential companion for Vietnamese students learning English. They offer two major advantages that make independent study much more effective.\n\nFirstly, web platforms provide flexible, personalized practice anytime and anywhere. For example, learners can review CEFR flashcards on their phones during a bus ride or replay listening transcripts at a slower speed until they understand every word. Secondly, modern apps deliver instant feedback and progress tracking. When students submit a grammar quiz or writing task, they immediately see detailed explanations of their mistakes rather than waiting a whole week for graded papers.\n\nIn conclusion, by combining flexibility with immediate feedback, web applications empower students to build consistent study habits and improve their English skills faster."
    },
    {
      "id": "ex-wr-b2-1",
      "skill": "Writing",
      "level": "B2",
      "title": "Đề 5: Viết Thư Xin Thực tập (Cover Letter) Vị trí Frontend Intern",
      "description": "Luyện viết thư ứng tuyển chuyên nghiệp chuẩn B2 nêu rõ kỹ năng, dự án tiêu biểu và động lực đóng góp.",
      "durationMinutes": 25,
      "questionCount": 1,
      "minWords": 160,
      "source": "Chuẩn Cambridge B2 Business / IELTS • CEFR B2",
      "prompt": "Write a formal internship application letter (160–220 words) for a Frontend Developer Intern role at a technology company. Highlight your relevant coursework, a key web project you built, and why you want to join the team.",
      "checklist": [
        "Mở đầu nêu rõ vị trí ứng tuyển và nền tảng học vấn hiện tại",
        "Trình bày cụ thể kỹ năng kỹ thuật (HTML/CSS/JS, responsive, REST API)",
        "Nêu kết quả đo lường được từ 1 dự án thực tế đã làm",
        "Thể hiện sự tìm hiểu về công ty và tinh thần cầu tiến",
        "Đạt tối thiểu 160 từ, văn phong chuyên nghiệp chuẩn B2"
      ],
      "modelEssay": "Dear Hiring Manager,\n\nI am writing to express my strong interest in the Frontend Developer Intern position at your company. As an Information Technology student with a solid foundation in HTML5, CSS3, and vanilla JavaScript, I am eager to apply my skills to real-world user interfaces.\n\nDuring my Web Programming course, I co-developed LinguaFlow, an interactive English learning platform serving three user roles: students, teachers, and administrators. Specifically, I engineered a responsive multi-skill quiz interface, integrated an offline-capable REST API layer, and optimized mobile compatibility across forty-seven pages. This experience taught me not only clean code architecture but also the value of user-centered design and team collaboration.\n\nI greatly admire your company's commitment to accessible digital products. I would welcome the opportunity to contribute my enthusiasm and technical foundation to your engineering team while learning from experienced mentors. Thank you for considering my application.\n\nYours faithfully,\nDoan Van Tuan Anh"
    },
    {
      "id": "ex-wr-b2-2",
      "skill": "Writing",
      "level": "B2",
      "title": "Đề 6: Bài Luận Opinion Essay — Nên Dạy Kỹ năng Số Song song Ngoại ngữ?",
      "description": "Luyện viết bài luận nghị luận B2 có mở bài, 2 thân bài lập luận chặt chẽ và kết bài cân đối.",
      "durationMinutes": 25,
      "questionCount": 1,
      "minWords": 170,
      "source": "Chuẩn IELTS Writing Task 2 • CEFR B2",
      "prompt": "Some educators argue that universities should integrate digital literacy and English communication into every major rather than teaching them as separate subjects. To what extent do you agree or disagree? (170–230 words)",
      "checklist": [
        "Nêu rõ quan điểm ngay ở đoạn mở bài",
        "Phát triển 2 đoạn thân bài có luận điểm, giải thích và ví dụ thuyết phục",
        "Sử dụng đa dạng từ nối học thuật (However, Furthermore, Consequently, Although)",
        "Có câu phản biện nhẹ (concession) để bài viết khách quan hơn",
        "Đạt tối thiểu 170 từ"
      ],
      "modelEssay": "In an increasingly interconnected job market, I strongly agree that universities should weave English communication and digital literacy directly into specialized courses rather than isolating them in introductory classes.\n\nFirstly, students retain language and technical skills far more effectively when applying them to authentic professional tasks. For instance, engineering majors who read English documentation and present software prototypes in English simultaneously deepen their domain expertise and workplace readiness. Secondly, integrated training mirrors modern team environments, where graduates must collaborate across borders using cloud platforms, version control, and concise written communication.\n\nAlthough foundational standalone courses remain helpful for beginners who need basic grammar or computing skills, advanced semesters should transition toward project-based integration. Consequently, graduates will enter the workforce not merely with theoretical degrees, but with the practical fluency required to adapt to rapid technological change."
    },
    {
      "id": "ex-wr-c1-1",
      "skill": "Writing",
      "level": "C1",
      "title": "Đề 7: Bài Luận Học thuật — Giải pháp Giảm Rác thải Nhựa Tại Đô thị",
      "description": "Luyện viết bài Problem-Solution chuẩn C1 với từ vựng học thuật chính xác và cấu trúc câu phức đa dạng.",
      "durationMinutes": 30,
      "questionCount": 1,
      "minWords": 200,
      "source": "Chuẩn Cambridge CAE / IELTS Band 7.5+ • CEFR C1",
      "prompt": "Rapid urbanization has dramatically increased single-use plastic waste in major cities. Analyze the primary drivers of this problem and propose two realistic, high-impact policy measures. (200–260 words)",
      "checklist": [
        "Phân tích rõ nguyên nhân cốt lõi (tiện lợi, chi phí bao bì, hạ tầng phân loại)",
        "Đề xuất 2 giải pháp chính sách khả thi kèm cơ chế thực thi cụ thể",
        "Dùng cấu trúc câu phức, đảo ngữ hoặc mệnh đề quan hệ không xác định",
        "Từ vựng học thuật chính xác (ubiquitous, infrastructure, financial disincentive...)",
        "Đạt tối thiểu 200 từ"
      ],
      "modelEssay": "The proliferation of single-use plastics in rapidly expanding cities is driven less by public apathy than by structural convenience and skewed pricing. On-demand food delivery and packaged retail rely heavily on disposable containers because virgin plastic remains artificially cheap, while municipal sorting infrastructure frequently lags behind population growth.\n\nAddressing this challenge requires pairing regulatory pressure with accessible alternatives. First, city governments should implement Extended Producer Responsibility (EPR) frameworks, obligating manufacturers and delivery platforms to finance collection systems and phase out non-recyclable packaging. When environmental externalities are reflected in production costs, businesses rapidly innovate toward reusable or biodegradable materials. Second, municipalities must invest in convenient deposit-return schemes and public water-refill networks so sustainable choices become effortless for busy urbanites.\n\nUltimately, curbing urban plastic pollution cannot depend solely on individual willpower. Only by aligning economic incentives with modern waste infrastructure can cities achieve measurable, lasting reductions in disposable waste."
    },
    {
      "id": "ex-wr-c1-2",
      "skill": "Writing",
      "level": "C1",
      "title": "Đề 8: Báo cáo Đề xuất (Proposal Report) — Nâng cấp Thư viện Số Đại học",
      "description": "Luyện viết Proposal Report chuẩn Cambridge C1 có tiêu đề mục rõ ràng, phân tích thực trạng và kiến nghị.",
      "durationMinutes": 30,
      "questionCount": 1,
      "minWords": 200,
      "source": "Chuẩn Cambridge C1 Advanced Proposal • CEFR C1",
      "prompt": "Your university plans to modernize its digital learning library. Write a formal proposal (200–260 words) outlining current limitations, recommending two priority upgrades, and explaining the expected benefits for students.",
      "checklist": [
        "Bố cục chuẩn Proposal có tiêu đề các mục rõ ràng (Introduction, Current Limitations, Recommendations, Conclusion)",
        "Đánh giá khách quan hạn chế hiện tại của thư viện số",
        "Đề xuất 2 nâng cấp trọng tâm có tính khả thi cao",
        "Nêu tác động cụ thể đối với chất lượng tự học của sinh viên",
        "Đạt tối thiểu 200 từ, văn phong trang trọng chuẩn C1"
      ],
      "modelEssay": "Proposal: Modernizing the University Digital Learning Library\n\nIntroduction\nThis proposal evaluates key gaps in our current digital library and recommends two high-impact upgrades designed to support independent student learning across all faculties.\n\nCurrent Limitations\nAlthough the library hosts thousands of textbooks, students frequently report that the search interface is outdated and difficult to navigate on mobile devices. Furthermore, language learners lack integrated audio transcripts and self-assessment quizzes, forcing them to rely on fragmented external websites.\n\nPriority Recommendations\nFirst, the university should launch a mobile-responsive portal featuring unified CEFR and subject-based filters so learners can locate curated Open Educational Resources within seconds. Second, embedding interactive practice modules—such as bilingual listening transcripts, spaced-repetition flashcards, and instant diagnostic quizzes—would transform passive reading into active mastery.\n\nExpected Benefits\nImplementing these upgrades would substantially increase student engagement, reduce reliance on unverified online materials, and provide lecturers with clearer analytics on common knowledge gaps. Consequently, this investment promises durable academic returns."
    }
  ],
  "skillQuizzes": [
    {
      "id": "qz-ls-a1a2-1",
      "skill": "Listening",
      "level": "A1-A2",
      "durationMinutes": 10,
      "title": "Quiz Nghe 1: Con số, Thời gian & Hội thoại Đời sống (A1-A2)",
      "description": "10 câu luyện nhận diện giờ giấc, giá tiền, ngày tháng và phản xạ nghe câu hỏi giao tiếp cơ bản.",
      "source": "Chuẩn British Council / ELLLO • CEFR A1-A2",
      "questions": [
        {
          "q": "You hear: 'The train leaves at a quarter past eight.' What time is that?",
          "options": [
            "7:45",
            "8:15",
            "8:30",
            "8:45"
          ],
          "answer": 1,
          "explain": "'a quarter past eight' = 8 giờ 15 phút."
        },
        {
          "q": "You hear: 'The coffee is three fifty.' How much does it cost?",
          "options": [
            "$3.05",
            "$3.15",
            "$3.50",
            "$35.00"
          ],
          "answer": 2,
          "explain": "'three fifty' trong giá tiền là 3 đô la 50 xu ($3.50)."
        },
        {
          "q": "You hear: 'See you on Wednesday morning.' Which day will they meet?",
          "options": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday"
          ],
          "answer": 2,
          "explain": "Từ khóa chỉ ngày là 'Wednesday' (thứ Tư)."
        },
        {
          "q": "You hear: 'Could you spell your surname, please?' What is the speaker asking for?",
          "options": [
            "Your address",
            "The letters of your last name",
            "Your phone number",
            "Your birthday"
          ],
          "answer": 1,
          "explain": "'spell your surname' = đánh vần họ của bạn."
        },
        {
          "q": "You hear: 'Turn left at the traffic lights.' Where should you go?",
          "options": [
            "Go straight",
            "Turn right",
            "Turn left",
            "Go back"
          ],
          "answer": 2,
          "explain": "'Turn left' = rẽ trái tại đèn giao thông."
        },
        {
          "q": "You hear: 'I am afraid we are fully booked tonight.' What does this mean?",
          "options": [
            "There are many empty tables",
            "There are no free tables tonight",
            "The restaurant is free",
            "They open at midnight"
          ],
          "answer": 1,
          "explain": "'fully booked' = đã kín chỗ / hết bàn."
        },
        {
          "q": "You hear: 'Half past six in the evening.' Which time matches?",
          "options": [
            "6:15 p.m.",
            "6:30 p.m.",
            "6:45 p.m.",
            "5:30 p.m."
          ],
          "answer": 1,
          "explain": "'Half past six in the evening' = 6:30 tối."
        },
        {
          "q": "You hear: 'Take the second door on your right.' Which door is it?",
          "options": [
            "First door left",
            "Second door left",
            "First door right",
            "Second door right"
          ],
          "answer": 3,
          "explain": "'second door on your right' = cửa thứ hai bên tay phải."
        },
        {
          "q": "You hear: 'Would you like a receipt?' Where is this conversation happening?",
          "options": [
            "In a bedroom",
            "At a shop checkout",
            "On a bicycle",
            "In a swimming pool"
          ],
          "answer": 1,
          "explain": "'receipt' (hóa đơn) thường dùng tại quầy thanh toán cửa hàng."
        },
        {
          "q": "You hear: 'The meeting was moved from Tuesday to Friday.' When is the meeting now?",
          "options": [
            "Monday",
            "Tuesday",
            "Thursday",
            "Friday"
          ],
          "answer": 3,
          "explain": "'moved from Tuesday to Friday' → dời sang thứ Sáu."
        }
      ]
    },
    {
      "id": "qz-ls-a1a2-2",
      "skill": "Listening",
      "level": "A1-A2",
      "durationMinutes": 10,
      "title": "Quiz Nghe 2: Sân bay, Khách sạn & Mua sắm (A1-A2)",
      "description": "10 câu nghe tình huống du lịch thực tế: cổng bay, hành lý, nhận phòng và đổi trả hàng.",
      "source": "Chuẩn Cambridge A2 Key • CEFR A1-A2",
      "questions": [
        {
          "q": "You hear: 'Flight VN214 is now boarding at Gate 12.' What should passengers do?",
          "options": [
            "Buy a ticket",
            "Go to Gate 12 to board",
            "Leave the airport",
            "Collect luggage"
          ],
          "answer": 1,
          "explain": "'boarding at Gate 12' = đang lên máy bay tại cổng 12."
        },
        {
          "q": "You hear: 'Check-out time is eleven a.m.' What must hotel guests do by 11 a.m.?",
          "options": [
            "Eat dinner",
            "Leave their room and return the key",
            "Order breakfast",
            "Go swimming"
          ],
          "answer": 1,
          "explain": "'Check-out time' là giờ trả phòng khách sạn."
        },
        {
          "q": "You hear: 'Do you have this jacket in medium?' What is the customer asking about?",
          "options": [
            "The color",
            "The size",
            "The brand",
            "The fabric"
          ],
          "answer": 1,
          "explain": "'medium' (cỡ M) là kích cỡ quần áo."
        },
        {
          "q": "You hear: 'Please put your luggage on the scale.' Why does the staff ask this?",
          "options": [
            "To clean the bag",
            "To check the bag's weight",
            "To lock the bag",
            "To paint the bag"
          ],
          "answer": 1,
          "explain": "'on the scale' = đặt lên cân để kiểm tra cân nặng hành lý."
        },
        {
          "q": "You hear: 'Sorry, we only accept cash today.' How must you pay?",
          "options": [
            "By credit card",
            "With banknotes/coins",
            "By bank app only",
            "For free"
          ],
          "answer": 1,
          "explain": "'only accept cash' = chỉ nhận tiền mặt."
        },
        {
          "q": "You hear: 'Your seat is 14A, right next to the window.' What kind of seat is 14A?",
          "options": [
            "Aisle seat",
            "Middle seat",
            "Window seat",
            "Pilot seat"
          ],
          "answer": 2,
          "explain": "'next to the window' = ghế cạnh cửa sổ."
        },
        {
          "q": "You hear: 'Breakfast is included in the room price.' How much extra is breakfast?",
          "options": [
            "$10",
            "$20",
            "Nothing extra",
            "$5"
          ],
          "answer": 2,
          "explain": "'included in the room price' = đã bao gồm trong tiền phòng."
        },
        {
          "q": "You hear: 'The fitting rooms are at the back of the store.' What are fitting rooms for?",
          "options": [
            "Paying bills",
            "Trying on clothes",
            "Storing bikes",
            "Drinking coffee"
          ],
          "answer": 1,
          "explain": "'fitting rooms' = phòng thử đồ."
        },
        {
          "q": "You hear: 'Flight delayed by forty-five minutes.' What happened to the flight?",
          "options": [
            "It left early",
            "It will leave 45 minutes later",
            "It was canceled forever",
            "It changed airline"
          ],
          "answer": 1,
          "explain": "'delayed by 45 minutes' = bị hoãn 45 phút."
        },
        {
          "q": "You hear: 'Can I have a glass of water without ice?' What does the customer want?",
          "options": [
            "Hot tea",
            "Water with extra ice",
            "Water with no ice",
            "Orange juice"
          ],
          "answer": 2,
          "explain": "'without ice' = không đá."
        }
      ]
    },
    {
      "id": "qz-ls-b1-1",
      "skill": "Listening",
      "level": "B1",
      "durationMinutes": 12,
      "title": "Quiz Nghe 3: Nghe Nối âm & Từ khóa Hội thoại Công sở (B1)",
      "description": "10 câu rèn kỹ năng nghe nối âm (linking sounds), bẫy đổi ý và nắm ý chính trong môi trường làm việc.",
      "source": "Chuẩn British Council / PET • CEFR B1",
      "questions": [
        {
          "q": "In natural speech, 'check it out' often sounds like:",
          "options": [
            "check-out",
            "che-ki-tout",
            "check-it",
            "che-tout"
          ],
          "answer": 1,
          "explain": "Nối âm phụ âm cuối với nguyên âm đầu: check_it_out → 'che-ki-tout'."
        },
        {
          "q": "You hear: 'I was going to take the bus, but my colleague offered me a lift.' How did the speaker travel?",
          "options": [
            "By bus",
            "By colleague's car",
            "On foot",
            "By train"
          ],
          "answer": 1,
          "explain": "Bẫy đổi ý sau 'but': được đồng nghiệp cho đi nhờ xe ('offered me a lift')."
        },
        {
          "q": "You hear: 'Let's touch base on Friday.' What does 'touch base' mean?",
          "options": [
            "Play baseball",
            "Contact each other briefly for an update",
            "Cancel the project",
            "Move offices"
          ],
          "answer": 1,
          "explain": "'touch base' là cụm công sở nghĩa là liên hệ nhanh để cập nhật tiến độ."
        },
        {
          "q": "In 'turn off the light', which two words link smoothly together?",
          "options": [
            "turn + off",
            "off + light",
            "the + light",
            "turn + light"
          ],
          "answer": 0,
          "explain": "Âm /n/ cuối 'turn' nối sang nguyên âm /ɒ/ của 'off' → 'tur-noff'."
        },
        {
          "q": "You hear: 'We're running behind schedule.' What is the situation?",
          "options": [
            "They finished early",
            "They are late compared to the plan",
            "They have no plan",
            "They are jogging"
          ],
          "answer": 1,
          "explain": "'running behind schedule' = đang bị chậm tiến độ."
        },
        {
          "q": "You hear: 'Could you cc the manager on that email?' What should you do?",
          "options": [
            "Delete the email",
            "Send a copy to the manager",
            "Call the manager",
            "Print the email"
          ],
          "answer": 1,
          "explain": "'cc' = gửi bản sao (carbon copy) email cho người liên quan."
        },
        {
          "q": "You hear: 'It's not that the report is wrong; it just lacks recent data.' What is the problem?",
          "options": [
            "All numbers are fake",
            "It needs more up-to-date data",
            "It is too short",
            "It is in the wrong font"
          ],
          "answer": 1,
          "explain": "'lacks recent data' = thiếu dữ liệu cập nhật gần đây."
        },
        {
          "q": "In 'an apple', the linking sound connects:",
          "options": [
            "/n/ to /æ/",
            "/p/ to /l/",
            "/æ/ to /p/",
            "no linking"
          ],
          "answer": 0,
          "explain": "Phụ âm /n/ của 'an' nối liền sang nguyên âm /æ/ của 'apple' → 'a-napple'."
        },
        {
          "q": "You hear: 'I'll have to take a rain check on lunch.' What does the speaker mean?",
          "options": [
            "It is raining outside",
            "Politely postpone lunch to another time",
            "Pay for everyone's lunch",
            "Order soup"
          ],
          "answer": 1,
          "explain": "'take a rain check' = lịch sự hẹn dịp khác."
        },
        {
          "q": "You hear: 'Before we wrap up, are there any final questions?' When is this said?",
          "options": [
            "At the start of a meeting",
            "Near the end of a meeting",
            "During lunch",
            "After leaving the room"
          ],
          "answer": 1,
          "explain": "'wrap up' = tổng kết, kết thúc buổi họp."
        }
      ]
    },
    {
      "id": "qz-ls-b1-2",
      "skill": "Listening",
      "level": "B1",
      "durationMinutes": 12,
      "title": "Quiz Nghe 4: Nghe Bài giảng Đại học & Ghi chú Ý chính (B1)",
      "description": "10 câu nhận diện từ báo hiệu cấu trúc bài giảng (signposting), thái độ người nói và số liệu.",
      "source": "Chuẩn Cambridge PET / ELLLO • CEFR B1",
      "questions": [
        {
          "q": "When a lecturer says 'Turning now to the second point...', they are:",
          "options": [
            "Ending the class",
            "Introducing a new section",
            "Giving a joke",
            "Apologizing"
          ],
          "answer": 1,
          "explain": "'Turning now to...' là cụm signposting chuyển sang ý mới."
        },
        {
          "q": "You hear: 'To put it another way...' What comes next?",
          "options": [
            "A completely different topic",
            "A simpler rephrasing of the same idea",
            "A test score",
            "A lunch break"
          ],
          "answer": 1,
          "explain": "'To put it another way' = nói cách khác (diễn giải lại ý vừa nêu)."
        },
        {
          "q": "You hear: 'Surprisingly, over sixty percent preferred paper books.' What is the speaker's attitude?",
          "options": [
            "Bored",
            "Surprised by the result",
            "Angry",
            "Confused about math"
          ],
          "answer": 1,
          "explain": "Trạng từ 'Surprisingly' báo hiệu thái độ ngạc nhiên."
        },
        {
          "q": "You hear: 'Don't forget to submit your draft by noon on Monday.' What is the deadline?",
          "options": [
            "Monday 12:00 p.m.",
            "Monday midnight",
            "Sunday noon",
            "Tuesday morning"
          ],
          "answer": 0,
          "explain": "'noon' = 12 giờ trưa (12:00 p.m.)."
        },
        {
          "q": "When a speaker says 'On the contrary...', the next idea will:",
          "options": [
            "Agree completely",
            "Contradict the previous statement",
            "Give a date",
            "Repeat the title"
          ],
          "answer": 1,
          "explain": "'On the contrary' = trái lại, dùng để bác bỏ ý trước đó."
        },
        {
          "q": "You hear: 'The lab is closed for maintenance until further notice.' When will it reopen?",
          "options": [
            "Tomorrow at 8",
            "Next Monday",
            "No exact date announced yet",
            "In one hour"
          ],
          "answer": 2,
          "explain": "'until further notice' = cho đến khi có thông báo mới."
        },
        {
          "q": "You hear: 'Roughly two-thirds of the class passed.' About what percentage is that?",
          "options": [
            "33%",
            "50%",
            "67%",
            "90%"
          ],
          "answer": 2,
          "explain": "'two-thirds' = 2/3 ≈ 67%."
        },
        {
          "q": "You hear: 'Let's skip Chapter 4 and focus on Chapter 5.' Which chapter should you study?",
          "options": [
            "Chapter 3",
            "Chapter 4",
            "Chapter 5",
            "Both 4 and 5"
          ],
          "answer": 2,
          "explain": "'skip Chapter 4 and focus on Chapter 5' → tập trung Chương 5."
        },
        {
          "q": "You hear: 'I strongly advise against memorizing essays word for word.' What does the teacher recommend?",
          "options": [
            "Memorize every word",
            "Avoid rote memorization of essays",
            "Write shorter titles",
            "Skip the exam"
          ],
          "answer": 1,
          "explain": "'advise against' = khuyên không nên làm gì."
        },
        {
          "q": "You hear: 'In short, practice beats talent.' What is the speaker doing?",
          "options": [
            "Starting a story",
            "Summarizing the main message",
            "Asking a question",
            "Introducing a guest"
          ],
          "answer": 1,
          "explain": "'In short' = tóm lại, dùng để chốt ý chính."
        }
      ]
    },
    {
      "id": "qz-ls-b2-1",
      "skill": "Listening",
      "level": "B2",
      "durationMinutes": 12,
      "title": "Quiz Nghe 5: Suy luận Thái độ & Ngữ điệu Phỏng vấn (B2)",
      "description": "10 câu luyện nghe suy luận hàm ý, phát hiện mỉa mai nhẹ, nhượng bộ và phân biệt ý kiến vs sự thật.",
      "source": "Chuẩn Cambridge FCE / IELTS • CEFR B2",
      "questions": [
        {
          "q": "You hear: 'The design looks sleek, I'll grant you that, though usability is another story.' What does the speaker think?",
          "options": [
            "Both design and usability are great",
            "It looks good, but usability is weak",
            "It looks ugly",
            "Usability is perfect"
          ],
          "answer": 1,
          "explain": "'I'll grant you that, though ... is another story' → khen bề ngoài nhưng chê tính khả dụng."
        },
        {
          "q": "You hear: 'We couldn't have asked for a better turnout.' How was the attendance?",
          "options": [
            "Disappointing",
            "Excellent",
            "Average",
            "Canceled"
          ],
          "answer": 1,
          "explain": "'couldn't have asked for a better...' = tuyệt vời không thể chê vào đâu được."
        },
        {
          "q": "You hear: 'She hedged her bets by applying to both startups and banks.' What did she do?",
          "options": [
            "Gambled money",
            "Reduced risk by keeping multiple options open",
            "Refused all offers",
            "Started her own bank"
          ],
          "answer": 1,
          "explain": "'hedge one's bets' = phòng ngừa rủi ro bằng cách giữ nhiều phương án."
        },
        {
          "q": "You hear: 'The proposal was shelved indefinitely.' What happened to the proposal?",
          "options": [
            "Approved immediately",
            "Put on hold with no return date",
            "Published as a book",
            "Sent to customers"
          ],
          "answer": 1,
          "explain": "'shelved indefinitely' = gác lại vô thời hạn."
        },
        {
          "q": "You hear: 'Hardly had the app launched when servers crashed.' What happened?",
          "options": [
            "Servers crashed immediately after launch",
            "The app never launched",
            "Servers ran smoothly for months",
            "Users fixed the servers"
          ],
          "answer": 0,
          "explain": "Đảo ngữ 'Hardly had... when...' = vừa mới ra mắt thì sập máy chủ ngay."
        },
        {
          "q": "You hear: 'He's not exactly a morning person.' What is implied?",
          "options": [
            "He loves waking up at 5 a.m.",
            "He dislikes waking up early",
            "He works night shifts only",
            "He never sleeps"
          ],
          "answer": 1,
          "explain": "Cách nói giảm 'not exactly...' = thực ra là không thích dậy sớm."
        },
        {
          "q": "You hear: 'The budget cuts hit the research lab particularly hard.' What happened?",
          "options": [
            "The lab received extra money",
            "The lab suffered severely from funding cuts",
            "The lab moved buildings",
            "The lab closed no projects"
          ],
          "answer": 1,
          "explain": "'hit ... particularly hard' = gây ảnh hưởng nặng nề."
        },
        {
          "q": "You hear: 'Take those online reviews with a pinch of salt.' What is the advice?",
          "options": [
            "Read them while eating",
            "Be somewhat skeptical of them",
            "Trust them 100%",
            "Delete them"
          ],
          "answer": 1,
          "explain": "'with a pinch of salt' = đón nhận một cách thận trọng, không tin tuyệt đối."
        },
        {
          "q": "You hear: 'Far from solving traffic, the new highway attracted more cars.' What was the result?",
          "options": [
            "Traffic disappeared",
            "Traffic worsened instead of improving",
            "The highway stayed empty",
            "Cars were banned"
          ],
          "answer": 1,
          "explain": "'Far from + V-ing' = không những không giải quyết mà còn ngược lại."
        },
        {
          "q": "You hear: 'It's high time we overhauled the onboarding process.' What does the speaker want?",
          "options": [
            "Keep the process unchanged",
            "Urgently redesign the onboarding process",
            "Delay changes until next year",
            "Fire the new hires"
          ],
          "answer": 1,
          "explain": "'It's high time + S + V-ed' = đã đến lúc cấp thiết phải cải tổ."
        }
      ]
    },
    {
      "id": "qz-ls-b2-2",
      "skill": "Listening",
      "level": "B2",
      "durationMinutes": 12,
      "title": "Quiz Nghe 6: Paraphrase & Bẫy Thông tin IELTS Listening (B2)",
      "description": "10 câu luyện nhận diện cách diễn đạt lại (paraphrase) thường gặp giữa băng nghe và đáp án trắc nghiệm.",
      "source": "Chuẩn IELTS Listening • CEFR B2",
      "questions": [
        {
          "q": "Audio: 'The museum waives entrance fees for local residents.' Which option matches?",
          "options": [
            "Locals pay double",
            "Locals enter for free",
            "Locals must book a week ahead",
            "Locals are not allowed"
          ],
          "answer": 1,
          "explain": "'waives entrance fees' = miễn phí vé vào cửa → 'enter for free'."
        },
        {
          "q": "Audio: 'The bridge underwent extensive refurbishment.' Which paraphrase is accurate?",
          "options": [
            "It was demolished",
            "It was thoroughly renovated",
            "It was painted once",
            "It was sold"
          ],
          "answer": 1,
          "explain": "'extensive refurbishment' = tu sửa/nâng cấp toàn diện → 'thoroughly renovated'."
        },
        {
          "q": "Audio: 'Enrollment has plateaued since 2023.' What does the trend look like?",
          "options": [
            "Rising sharply",
            "Falling rapidly",
            "Remaining stable/flat",
            "Fluctuating wildly"
          ],
          "answer": 2,
          "explain": "'plateaued' = chững lại, đi ngang ổn định."
        },
        {
          "q": "Audio: 'Participants were chosen at random.' How were they selected?",
          "options": [
            "By exam score",
            "Without a specific pattern or bias",
            "By age only",
            "By invitation from friends"
          ],
          "answer": 1,
          "explain": "'at random' = chọn ngẫu nhiên không thiên vị."
        },
        {
          "q": "Audio: 'The software is compatible with legacy devices.' What does this mean?",
          "options": [
            "It works on older devices too",
            "It only runs on brand-new phones",
            "It deletes old files",
            "It requires paid hardware"
          ],
          "answer": 0,
          "explain": "'compatible with legacy devices' = tương thích với cả thiết bị đời cũ."
        },
        {
          "q": "Audio: 'A handful of volunteers stayed behind.' How many stayed?",
          "options": [
            "Hundreds",
            "Very few",
            "Half the city",
            "None"
          ],
          "answer": 1,
          "explain": "'A handful of' = chỉ một số ít."
        },
        {
          "q": "Audio: 'The policy sparked heated debate.' What was the reaction?",
          "options": [
            "Complete silence",
            "Strong, intense disagreement",
            "Immediate celebration",
            "No media coverage"
          ],
          "answer": 1,
          "explain": "'sparked heated debate' = châm ngòi cho cuộc tranh luận gay gắt."
        },
        {
          "q": "Audio: 'Demand outstripped supply during the holiday.' What happened?",
          "options": [
            "Too many unsold items",
            "There were more buyers than available goods",
            "Prices dropped to zero",
            "Stores closed early"
          ],
          "answer": 1,
          "explain": "'outstripped supply' = nhu cầu vượt xa nguồn cung."
        },
        {
          "q": "Audio: 'The clinic operates round the clock.' What are its hours?",
          "options": [
            "9 a.m. to 5 p.m.",
            "Weekends only",
            "24 hours a day",
            "Mornings only"
          ],
          "answer": 2,
          "explain": "'round the clock' = hoạt động liên tục 24/24."
        },
        {
          "q": "Audio: 'Their findings corroborate earlier studies.' How do the new findings relate to old ones?",
          "options": [
            "They contradict them",
            "They confirm and support them",
            "They ignore them",
            "They replace them"
          ],
          "answer": 1,
          "explain": "'corroborate' = củng cố, xác nhận thêm cho nghiên cứu trước."
        }
      ]
    },
    {
      "id": "qz-ls-c1-1",
      "skill": "Listening",
      "level": "C1",
      "durationMinutes": 14,
      "title": "Quiz Nghe 7: Bài giảng Học thuật & Thành ngữ Học thuật C1",
      "description": "10 câu kiểm tra năng lực hiểu ngôn ngữ trừu tượng, lập luận đa tầng và sắc thái chuyên gia ở mức C1.",
      "source": "Chuẩn Cambridge CAE • CEFR C1",
      "questions": [
        {
          "q": "Speaker: 'The correlation is intriguing, yet causal inference remains premature.' What is the speaker's stance?",
          "options": [
            "Causation is proven",
            "It is too early to claim one causes the other",
            "The data is useless",
            "No correlation exists"
          ],
          "answer": 1,
          "explain": "'causal inference remains premature' = còn quá sớm để kết luận quan hệ nhân quả."
        },
        {
          "q": "Speaker: 'We must guard against throwing the baby out with the bathwater.' What does this warn against?",
          "options": [
            "Keeping broken systems",
            "Discarding valuable parts while fixing flaws",
            "Hiring young staff",
            "Spending too much on water"
          ],
          "answer": 1,
          "explain": "Thành ngữ cảnh báo đừng vì bỏ cái xấu mà vứt luôn cả phần giá trị."
        },
        {
          "q": "Speaker: 'The initiative proved a watershed moment for open science.' What does 'watershed moment' mean?",
          "options": [
            "A minor setback",
            "A decisive turning point",
            "A flooding incident",
            "A temporary pause"
          ],
          "answer": 1,
          "explain": "'watershed moment' = bước ngoặt mang tính quyết định."
        },
        {
          "q": "Speaker: 'Her critique, albeit sharp, was entirely constructive.' How does the speaker view the critique?",
          "options": [
            "Unfair and rude",
            "Sharp yet helpful and well-intentioned",
            "Weak and vague",
            "Irrelevant"
          ],
          "answer": 1,
          "explain": "'albeit' = mặc dù; nhận xét tuy sắc bén nhưng hoàn toàn mang tính xây dựng."
        },
        {
          "q": "Speaker: 'Short-term subsidies merely paper over structural inefficiencies.' What do subsidies do here?",
          "options": [
            "Fix root causes permanently",
            "Temporarily hide deeper problems",
            "Eliminate all costs",
            "Double productivity"
          ],
          "answer": 1,
          "explain": "'paper over' = che đậy tạm thời các vấn đề cốt lõi."
        },
        {
          "q": "Speaker: 'The committee reached a consensus only after protracted negotiations.' What were the negotiations like?",
          "options": [
            "Instant",
            "Long and drawn-out",
            "Secret",
            "Canceled"
          ],
          "answer": 1,
          "explain": "'protracted' = kéo dài dai dẳng."
        },
        {
          "q": "Speaker: 'That assumption rests on shaky empirical ground.' What is the flaw?",
          "options": [
            "Poor grammar",
            "Weak evidence from real data",
            "Too many charts",
            "High printing cost"
          ],
          "answer": 1,
          "explain": "'shaky empirical ground' = cơ sở bằng chứng thực nghiệm thiếu vững chắc."
        },
        {
          "q": "Speaker: 'Public skepticism is hardly surprising given prior data breaches.' What is the speaker's tone?",
          "options": [
            "Shocked",
            "Understanding / unsurprised",
            "Dismissive",
            "Playful"
          ],
          "answer": 1,
          "explain": "'hardly surprising' = chẳng có gì đáng ngạc nhiên."
        },
        {
          "q": "Speaker: 'The framework is agnostic as to which programming language is used.' What does 'agnostic' mean here?",
          "options": [
            "Opposed to coding",
            "Flexible and independent of any single language",
            "Limited to Python",
            "Broken on Windows"
          ],
          "answer": 1,
          "explain": "Trong kỹ thuật, 'agnostic' = không phụ thuộc vào một ngôn ngữ/nền tảng cụ thể."
        },
        {
          "q": "Speaker: 'Unintended consequences frequently eclipse initial policy goals.' What happens?",
          "options": [
            "Goals are easily achieved",
            "Unexpected side effects overshadow the original aims",
            "Policies never change",
            "Consequences are always positive"
          ],
          "answer": 1,
          "explain": "'eclipse' = làm lu mờ, vượt át mục tiêu ban đầu."
        }
      ]
    },
    {
      "id": "qz-ls-c1-2",
      "skill": "Listening",
      "level": "C1",
      "durationMinutes": 14,
      "title": "Quiz Nghe 8: Tranh biện Chính sách & Phân tích Chuyên sâu (C1)",
      "description": "10 câu luyện phân biệt lập luận đối lập, điều kiện ràng buộc và kết luận ẩn trong tranh luận C1.",
      "source": "Chuẩn IELTS Band 7.5+ / CAE • CEFR C1",
      "questions": [
        {
          "q": "Speaker: 'Growth at the expense of ecological stability is self-defeating.' What is argued?",
          "options": [
            "Economic growth always helps nature",
            "Sacrificing ecology undermines long-term growth itself",
            "Ecology does not matter",
            "Growth should be banned"
          ],
          "answer": 1,
          "explain": "'self-defeating' = tự phản tác dụng, tự làm hại chính mình về lâu dài."
        },
        {
          "q": "Speaker: 'Transparency is a necessary, though not sufficient, condition for trust.' What does this imply?",
          "options": [
            "Transparency alone guarantees trust",
            "Transparency is required, but other factors are also needed",
            "Transparency hurts trust",
            "Trust requires secrecy"
          ],
          "answer": 1,
          "explain": "'necessary, though not sufficient' = điều kiện cần nhưng chưa đủ."
        },
        {
          "q": "Speaker: 'The figures were cherry-picked to flatter the quarterly outlook.' What is the accusation?",
          "options": [
            "Data was selected selectively to look good",
            "All data was audited fairly",
            "The charts used red color",
            "Numbers were rounded down"
          ],
          "answer": 0,
          "explain": "'cherry-picked' = nhặt chọn dữ liệu có lợi một cách thiên lệch."
        },
        {
          "q": "Speaker: 'Incremental reform may lack drama, yet it endures.' Why does the speaker favor incremental reform?",
          "options": [
            "It makes exciting headlines",
            "Gradual changes tend to last longer",
            "It costs nothing",
            "It avoids all effort"
          ],
          "answer": 1,
          "explain": "'endures' = bền vững lâu dài dù không ồn ào."
        },
        {
          "q": "Speaker: 'The pilot succeeded in Helsinki, but scalability remains an open question.' What is uncertain?",
          "options": [
            "Whether it worked in Helsinki",
            "Whether it can expand to larger/other contexts",
            "Who designed it",
            "How much snow fell"
          ],
          "answer": 1,
          "explain": "'scalability remains an open question' = khả năng nhân rộng vẫn còn bỏ ngỏ."
        },
        {
          "q": "Speaker: 'Critics contend that automation hollows out middle-skill jobs.' What does 'hollows out' mean?",
          "options": [
            "Creates many new middle-skill jobs",
            "Eliminates or shrinks the middle tier",
            "Raises wages for everyone",
            "Improves office furniture"
          ],
          "answer": 1,
          "explain": "'hollows out' = làm rỗng / thu hẹp mạnh phân khúc việc làm trung cấp."
        },
        {
          "q": "Speaker: 'We shouldn't conflate access to information with genuine comprehension.' What is the distinction?",
          "options": [
            "Having data is the same as understanding it",
            "Having data does not automatically equal understanding it",
            "Information is always false",
            "Comprehension requires no reading"
          ],
          "answer": 1,
          "explain": "'conflate A with B' = đánh đồng A với B."
        },
        {
          "q": "Speaker: 'The verdict set a landmark precedent for digital privacy.' What did the verdict do?",
          "options": [
            "Was quickly forgotten",
            "Established an important model for future cases",
            "Ended privacy laws",
            "Only applied for one day"
          ],
          "answer": 1,
          "explain": "'landmark precedent' = tiền lệ mang tính cột mốc cho các vụ việc sau."
        },
        {
          "q": "Speaker: 'Unless funding is ring-fenced, peripheral programs will be cut first.' What does 'ring-fenced' mean?",
          "options": [
            "Protected exclusively for a specific purpose",
            "Spent on fences",
            "Shared with every department",
            "Frozen permanently"
          ],
          "answer": 0,
          "explain": "'ring-fenced funding' = nguồn vốn được bảo vệ dành riêng cho mục đích cụ thể."
        },
        {
          "q": "Speaker: 'In hindsight, the warning signs were hiding in plain sight.' What does the speaker realize?",
          "options": [
            "The signs were invisible",
            "Looking back, the warning signs were actually obvious",
            "There were no warning signs",
            "No one studied the past"
          ],
          "answer": 1,
          "explain": "'In hindsight' = nhìn lại sau khi sự việc xảy ra; 'in plain sight' = rõ mồn một ngay trước mắt."
        }
      ]
    },
    {
      "id": "qz-sp-a1a2-1",
      "skill": "Speaking",
      "level": "A1-A2",
      "durationMinutes": 10,
      "title": "Quiz Nói 1: Phát âm IPA Cơ bản & Phản xạ Giao tiếp (A1-A2)",
      "description": "10 câu kiểm tra phát âm đuôi -s/-ed, trọng âm từ quen thuộc và câu đáp lại lịch sự hàng ngày.",
      "source": "Chuẩn Cambridge Dictionary / Oxford 3000™ • CEFR A1-A2",
      "questions": [
        {
          "q": "How is the '-ed' in 'worked' pronounced?",
          "options": [
            "/t/",
            "/d/",
            "/ɪd/",
            "silent"
          ],
          "answer": 0,
          "explain": "Sau phụ âm vô thanh /k/ trong 'work', đuôi -ed đọc là /t/."
        },
        {
          "q": "How is the '-ed' in 'wanted' pronounced?",
          "options": [
            "/t/",
            "/d/",
            "/ɪd/",
            "/s/"
          ],
          "answer": 2,
          "explain": "Sau âm /t/ hoặc /d/ (want, need), đuôi -ed đọc là /ɪd/."
        },
        {
          "q": "Which word has a silent 'k'?",
          "options": [
            "keep",
            "know",
            "kind",
            "kitchen"
          ],
          "answer": 1,
          "explain": "Trong 'know' (/nəʊ/), chữ 'k' trước 'n' là âm câm."
        },
        {
          "q": "A friend says: 'Thank you so much for your help!' What is the most natural reply?",
          "options": [
            "Yes, I am.",
            "You're welcome!",
            "No problem, goodbye.",
            "Nice to meet you."
          ],
          "answer": 1,
          "explain": "'You're welcome!' là cách đáp lại lời cảm ơn tự nhiên nhất."
        },
        {
          "q": "Which word ends with the /z/ sound?",
          "options": [
            "books",
            "cats",
            "bags",
            "cups"
          ],
          "answer": 2,
          "explain": "Sau phụ âm hữu thanh /g/ trong 'bag', đuôi -s đọc là /z/."
        },
        {
          "q": "How do you politely ask someone to repeat what they said?",
          "options": [
            "Say again!",
            "What?!",
            "Could you repeat that, please?",
            "Speak louder now!"
          ],
          "answer": 2,
          "explain": "'Could you repeat that, please?' lịch sự và chuẩn giao tiếp."
        },
        {
          "q": "Where is the primary stress in 'student'?",
          "options": [
            "STU-dent",
            "stu-DENT",
            "both equal",
            "no stress"
          ],
          "answer": 0,
          "explain": "'student' (/ˈstjuːdnt/) nhấn trọng âm ở âm tiết thứ nhất."
        },
        {
          "q": "Which pair has the SAME vowel sound?",
          "options": [
            "ship / sheep",
            "sit / seat",
            "cat / hat",
            "full / fool"
          ],
          "answer": 2,
          "explain": "'cat' và 'hat' cùng chứa nguyên âm /æ/; các cặp khác khác nguyên âm ngắn/dài."
        },
        {
          "q": "You want to order coffee politely. Which sentence is best?",
          "options": [
            "Give me a coffee.",
            "I want coffee now.",
            "I'd like a cup of coffee, please.",
            "Coffee for me."
          ],
          "answer": 2,
          "explain": "'I'd like..., please' là mẫu gọi món lịch sự chuẩn A1-A2."
        },
        {
          "q": "Which word has a silent 'h'?",
          "options": [
            "house",
            "happy",
            "hour",
            "hotel"
          ],
          "answer": 2,
          "explain": "'hour' (/aʊər/) có chữ 'h' câm."
        }
      ]
    },
    {
      "id": "qz-sp-a1a2-2",
      "skill": "Speaking",
      "level": "A1-A2",
      "durationMinutes": 10,
      "title": "Quiz Nói 2: Hỏi đường, Giới thiệu & Nói Về Sở thích (A1-A2)",
      "description": "10 câu chọn mẫu câu giao tiếp tự nhiên khi hỏi đường, nêu sở thích và kết thúc hội thoại.",
      "source": "Chuẩn British Council Speaking • CEFR A1-A2",
      "questions": [
        {
          "q": "How do you ask for directions politely?",
          "options": [
            "Where bank?",
            "Excuse me, how can I get to the nearest bank?",
            "Tell me bank now.",
            "Bank is where?"
          ],
          "answer": 1,
          "explain": "Mở đầu bằng 'Excuse me, how can I get to...' rất lịch sự và tự nhiên."
        },
        {
          "q": "Which sentence correctly describes a hobby?",
          "options": [
            "I am enjoy swimming.",
            "I enjoy to swim.",
            "I enjoy swimming.",
            "I enjoying swim."
          ],
          "answer": 2,
          "explain": "Sau 'enjoy' luôn dùng V-ing: 'I enjoy swimming.'"
        },
        {
          "q": "Someone asks: 'What do you do?' What are they asking about?",
          "options": [
            "What you are doing right now",
            "Your job or field of study",
            "Your hobby",
            "Your favorite food"
          ],
          "answer": 1,
          "explain": "'What do you do?' hỏi về nghề nghiệp/ngành học (khác với 'What are you doing?')."
        },
        {
          "q": "How is 'th' pronounced in 'thank'?",
          "options": [
            "/θ/ (voiceless)",
            "/ð/ (voiced)",
            "/t/",
            "/s/"
          ],
          "answer": 0,
          "explain": "'thank' (/θæŋk/) dùng âm vô thanh /θ/ (đặt lưỡi giữa hai răng, thổi hơi)."
        },
        {
          "q": "Which sentence is natural for suggesting a weekend activity?",
          "options": [
            "How about going to the cinema?",
            "How about to go cinema?",
            "Let's to go cinema.",
            "Why we go cinema?"
          ],
          "answer": 0,
          "explain": "Cấu trúc gợi ý: 'How about + V-ing?'"
        },
        {
          "q": "Someone says: 'Have a great weekend!' What is the best response?",
          "options": [
            "You too!",
            "I have.",
            "Yes, weekend.",
            "Me neither."
          ],
          "answer": 0,
          "explain": "'You too!' = Bạn cũng vậy nhé!"
        },
        {
          "q": "Where is the stress in 'hotel'?",
          "options": [
            "HO-tel",
            "ho-TEL",
            "both",
            "none"
          ],
          "answer": 1,
          "explain": "'hotel' (/həʊˈtel/) nhấn trọng âm vào âm tiết thứ 2."
        },
        {
          "q": "Which phrase introduces your hometown naturally?",
          "options": [
            "I come from Hanoi, which is the capital of Vietnam.",
            "I coming Hanoi capital.",
            "My hometown is live Hanoi.",
            "I am born Hanoi."
          ],
          "answer": 0,
          "explain": "Câu đầy đủ ngữ pháp và tự nhiên khi mở đầu phần giới thiệu."
        },
        {
          "q": "How do you politely disagree with a friend's movie choice?",
          "options": [
            "Your taste is terrible.",
            "I'm not really into horror movies. How about a comedy?",
            "No, never!",
            "That's stupid."
          ],
          "answer": 1,
          "explain": "'I'm not really into...' giúp từ chối nhẹ nhàng kèm gợi ý thay thế."
        },
        {
          "q": "Which word has '-ed' pronounced as /d/?",
          "options": [
            "watched",
            "decided",
            "played",
            "stopped"
          ],
          "answer": 2,
          "explain": "Sau nguyên âm/âm hữu thanh trong 'play', đuôi -ed đọc là /d/."
        }
      ]
    },
    {
      "id": "qz-sp-b1-1",
      "skill": "Speaking",
      "level": "B1",
      "durationMinutes": 12,
      "title": "Quiz Nói 3: Trọng âm Từ Học thuật & Mở rộng Câu trả lời (B1)",
      "description": "10 câu luyện trọng âm từ kết thúc -tion/-ic, cụm kéo dài câu trả lời và tránh ngập ngừng.",
      "source": "Chuẩn IELTS Speaking Part 1–2 • CEFR B1",
      "questions": [
        {
          "q": "Where is the primary stress in 'information'?",
          "options": [
            "IN-for-ma-tion",
            "in-FOR-ma-tion",
            "in-for-MA-tion",
            "in-for-ma-TION"
          ],
          "answer": 2,
          "explain": "Từ kết thúc bằng '-tion' nhấn trọng âm ngay trước âm tiết '-tion': in-for-MA-tion."
        },
        {
          "q": "Where is the primary stress in 'economic'?",
          "options": [
            "E-co-no-mic",
            "e-CO-no-mic",
            "e-co-NO-mic",
            "e-co-no-MIC"
          ],
          "answer": 2,
          "explain": "Từ kết thúc bằng '-ic' nhấn trọng âm ngay trước '-ic': e-co-NO-mic."
        },
        {
          "q": "Which filler sounds natural when you need 2 seconds to think?",
          "options": [
            "Errr... I don't know.",
            "That's an interesting question; let me think for a second.",
            "Stop asking.",
            "Silence for 10 seconds."
          ],
          "answer": 1,
          "explain": "Cụm 'That's an interesting question...' giúp mua thời gian tự nhiên mà vẫn giữ trôi chảy."
        },
        {
          "q": "How do you expand a 'Yes' answer in IELTS Speaking Part 1?",
          "options": [
            "Just say 'Yes.'",
            "Give a direct answer + 1 reason + 1 short example",
            "Memorize a 2-page speech",
            "Repeat the question three times"
          ],
          "answer": 1,
          "explain": "Công thức chuẩn B1+: Trả lời trực tiếp + Lý do + Ví dụ ngắn."
        },
        {
          "q": "Which phrase introduces a personal example smoothly?",
          "options": [
            "For instance, last month I...",
            "Example is...",
            "I give example:",
            "Because example..."
          ],
          "answer": 0,
          "explain": "'For instance, ...' tự nhiên và học thuật hơn dịch từng từ."
        },
        {
          "q": "In 'comfortable', how many syllables are typically pronounced in natural speech?",
          "options": [
            "4 (com-for-ta-ble)",
            "3 (COMF-ter-ble)",
            "2 (com-ble)",
            "5"
          ],
          "answer": 1,
          "explain": "Trong phát âm chuẩn (/ˈkʌmf.tə.bəl/), 'comfortable' thường rút gọn còn 3 âm tiết."
        },
        {
          "q": "Which phrase expresses a balanced opinion?",
          "options": [
            "I only hate it.",
            "On the one hand..., on the other hand...",
            "It is good and bad finish.",
            "Maybe yes maybe no."
          ],
          "answer": 1,
          "explain": "'On the one hand..., on the other hand...' giúp lập luận 2 chiều mạch lạc."
        },
        {
          "q": "How is 'th' pronounced in 'although'?",
          "options": [
            "/θ/",
            "/ð/",
            "/t/",
            "/d/"
          ],
          "answer": 1,
          "explain": "'although' (/ɔːlˈðəʊ/) dùng âm hữu thanh /ð/ (có rung dây thanh quản)."
        },
        {
          "q": "Which connector smoothly adds a second reason while speaking?",
          "options": [
            "Moreover / Besides that,",
            "However,",
            "Although,",
            "Instead,"
          ],
          "answer": 0,
          "explain": "'Moreover' / 'Besides that' dùng để bổ sung thêm luận điểm cùng chiều."
        },
        {
          "q": "Where is the primary stress in 'architecture'?",
          "options": [
            "AR-chi-tec-ture",
            "ar-CHI-tec-ture",
            "ar-chi-TEC-ture",
            "ar-chi-tec-TURE"
          ],
          "answer": 0,
          "explain": "'architecture' (/ˈɑː.kɪ.tek.tʃər/) nhấn âm tiết đầu tiên."
        }
      ]
    },
    {
      "id": "qz-sp-b1-2",
      "skill": "Speaking",
      "level": "B1",
      "durationMinutes": 12,
      "title": "Quiz Nói 4: Giao tiếp Nhóm, Thuyết trình & Đặt Câu hỏi (B1)",
      "description": "10 câu chọn ngôn ngữ điều phối thảo luận nhóm, chuyển slide thuyết trình và xác nhận thông tin.",
      "source": "Chuẩn Cambridge PET / Workplace Speaking • CEFR B1",
      "questions": [
        {
          "q": "How do you invite a quiet teammate to share their view?",
          "options": [
            "Why are you silent?",
            "Lan, what are your thoughts on this idea?",
            "Speak now, Lan.",
            "You have no ideas?"
          ],
          "answer": 1,
          "explain": "'What are your thoughts on...?' lịch sự và khuyến khích đồng đội tham gia."
        },
        {
          "q": "Which phrase transitions smoothly to the next presentation slide?",
          "options": [
            "Next picture.",
            "Moving on to our next point...",
            "Finished this one.",
            "Look here now."
          ],
          "answer": 1,
          "explain": "'Moving on to our next point...' là câu chuyển ý chuẩn thuyết trình."
        },
        {
          "q": "How do you clarify if you didn't fully understand a question?",
          "options": [
            "What?",
            "Sorry, could you clarify what you mean by that?",
            "Your question is bad.",
            "Skip please."
          ],
          "answer": 1,
          "explain": "'Could you clarify what you mean by that?' chuyên nghiệp và rõ ràng."
        },
        {
          "q": "Which phrase politely interrupts a fast discussion?",
          "options": [
            "Shut up a second.",
            "Sorry to jump in, but may I add one quick point?",
            "Stop talking!",
            "Listen to me!"
          ],
          "answer": 1,
          "explain": "'Sorry to jump in, but may I add...' là cách xen lời lịch sự trong cuộc họp."
        },
        {
          "q": "How do you emphasize a key takeaway in a presentation?",
          "options": [
            "What I'd like to highlight here is...",
            "This is whatever.",
            "Read the screen.",
            "No need to care."
          ],
          "answer": 0,
          "explain": "'What I'd like to highlight here is...' giúp thu hút chú ý vào ý cốt lõi."
        },
        {
          "q": "Which sentence uses correct word stress for the VERB 'present'?",
          "options": [
            "I will PRE-sent my project.",
            "I will pre-SENT my project.",
            "I will PRE-sent-ing.",
            "Both are wrong."
          ],
          "answer": 1,
          "explain": "Danh từ: PRE-sent (/ˈprez.ənt/); Động từ: pre-SENT (/prɪˈzent/)."
        },
        {
          "q": "How do you politely ask for time to check a fact during Q&A?",
          "options": [
            "I have no idea.",
            "That's a great question—I'll double-check the exact figure and follow up.",
            "Google it yourself.",
            "Next question."
          ],
          "answer": 1,
          "explain": "Cách xử lý chuyên nghiệp khi chưa có ngay số liệu chính xác."
        },
        {
          "q": "Which phrase summarizes a group decision?",
          "options": [
            "So, just to recap, we've agreed to...",
            "Done talking.",
            "Bye everyone.",
            "Okay maybe."
          ],
          "answer": 0,
          "explain": "'Just to recap, we've agreed to...' giúp chốt lại kết luận rõ ràng."
        },
        {
          "q": "How is the noun 'record' stressed in 'keep a record'?",
          "options": [
            "RE-cord",
            "re-CORD",
            "both",
            "silent"
          ],
          "answer": 0,
          "explain": "Danh từ 'record' (/ˈrek.ɔːd/) nhấn âm 1; động từ 're-CORD' nhấn âm 2."
        },
        {
          "q": "Which closing line works best for a student presentation?",
          "options": [
            "That's all, bye.",
            "Thank you for your attention. I'd be happy to take any questions.",
            "Finished.",
            "End of slides."
          ],
          "answer": 1,
          "explain": "Câu kết chuẩn học thuật, lịch sự và mở ra phần hỏi đáp Q&A."
        }
      ]
    },
    {
      "id": "qz-sp-b2-1",
      "skill": "Speaking",
      "level": "B2",
      "durationMinutes": 12,
      "title": "Quiz Nói 5: Diễn đạt Quan điểm & Ngữ điệu Nhấn mạnh (B2)",
      "description": "10 câu dùng cấu trúc câu chẻ (cleft sentences), thành ngữ tự nhiên và từ vựng học thuật trong Speaking B2.",
      "source": "Chuẩn IELTS Speaking Band 6.5+ • CEFR B2",
      "questions": [
        {
          "q": "Which cleft sentence adds natural emphasis while speaking?",
          "options": [
            "What really stands out to me is the user-friendly design.",
            "Really stands out design.",
            "It design stands out.",
            "What design is stand out."
          ],
          "answer": 0,
          "explain": "Câu chẻ 'What really stands out to me is...' giúp tăng điểm ngữ pháp Speaking B2."
        },
        {
          "q": "Which phrase expresses partial agreement politely?",
          "options": [
            "I see your point, although I'd argue that...",
            "You are totally wrong.",
            "I agree 0%.",
            "No way."
          ],
          "answer": 0,
          "explain": "'I see your point, although I'd argue that...' thể hiện sự tinh tế khi phản biện."
        },
        {
          "q": "What does 'strike a balance' mean in a Speaking answer?",
          "options": [
            "Hit a scale",
            "Find a fair middle ground between two extremes",
            "Lose weight",
            "Count money"
          ],
          "answer": 1,
          "explain": "'strike a balance' = tìm được sự cân bằng hài hòa giữa 2 yếu tố."
        },
        {
          "q": "Which phrase smoothly introduces a hypothetical situation?",
          "options": [
            "Suppose universities replaced all written exams with projects...",
            "If suppose replace...",
            "Imagine that to replace...",
            "Assuming replaced..."
          ],
          "answer": 0,
          "explain": "'Suppose + S + V-ed...' là cách đặt giả thuyết tự nhiên ở mức B2."
        },
        {
          "q": "How do you stress 'photograph' vs 'photography'?",
          "options": [
            "PHO-to-graph / pho-TO-gra-phy",
            "pho-TO-graph / PHO-to-gra-phy",
            "Both on syllable 1",
            "Both on syllable 3"
          ],
          "answer": 0,
          "explain": "Trọng âm dịch chuyển theo hậu tố '-y': PHO-to-graph → pho-TO-gra-phy."
        },
        {
          "q": "Which idiom naturally describes something with both pros and cons?",
          "options": [
            "A piece of cake",
            "A double-edged sword",
            "Under the weather",
            "Break a leg"
          ],
          "answer": 1,
          "explain": "'A double-edged sword' = con dao hai lưỡi (có cả mặt lợi và mặt hại)."
        },
        {
          "q": "Which expression avoids repeating 'very important'?",
          "options": [
            "Crucial / pivotal / indispensable",
            "Big important",
            "More importantest",
            "Very much important"
          ],
          "answer": 0,
          "explain": "Dùng 'crucial / pivotal / indispensable' nâng tầm điểm Lexical Resource."
        },
        {
          "q": "In English intonation, a rising tone at the end of a Yes/No question signals:",
          "options": [
            "Anger",
            "Genuine inquiry / openness",
            "End of a lecture",
            "Boredom"
          ],
          "answer": 1,
          "explain": "Ngữ điệu lên giọng cuối câu hỏi Yes/No thể hiện sự cởi mở, hỏi thật."
        },
        {
          "q": "Which phrase signals a self-correction smoothly during Speaking?",
          "options": [
            "Sorry I'm bad.",
            "Or rather, I should say...",
            "Delete that.",
            "Wrong word."
          ],
          "answer": 1,
          "explain": "'Or rather, ...' là cách tự sửa ý mượt mà mà không làm đứt mạch nói."
        },
        {
          "q": "What is the natural pronunciation of 'often'?",
          "options": [
            "/ˈɒf.ən/ or /ˈɒf.tən/ (both accepted)",
            "Only /of-ten/",
            "Only /o-fen/",
            "/ɒf.tɪn/"
          ],
          "answer": 0,
          "explain": "Cả hai cách đọc (có hoặc không phát âm /t/) đều chuẩn trong từ điển Cambridge & Oxford."
        }
      ]
    },
    {
      "id": "qz-sp-b2-2",
      "skill": "Speaking",
      "level": "B2",
      "durationMinutes": 12,
      "title": "Quiz Nói 6: Phỏng vấn Nghề nghiệp & Lập luận Thực tế (B2)",
      "description": "10 câu chọn cách trả lời phỏng vấn chuẩn STAR, xử lý câu hỏi khó và collocations công sở.",
      "source": "Chuẩn Cambridge B2 Business • CEFR B2",
      "questions": [
        {
          "q": "In the STAR interview method, what does 'R' stand for?",
          "options": [
            "Reason",
            "Result (measurable outcome)",
            "Routine",
            "Requirement"
          ],
          "answer": 1,
          "explain": "STAR = Situation – Task – Action – Result (kết quả đo lường được)."
        },
        {
          "q": "Which collocation is natural in a job interview?",
          "options": [
            "Make a tight deadline",
            "Meet a tight deadline",
            "Do a tight deadline",
            "Take a tight deadline"
          ],
          "answer": 1,
          "explain": "Collocation chuẩn: 'meet a deadline' (hoàn thành đúng hạn)."
        },
        {
          "q": "How should you frame a weakness constructively?",
          "options": [
            "I have no weaknesses.",
            "I used to over-polish details, so I now use time-boxing to stay on schedule.",
            "I am always late and lazy.",
            "I hate working with people."
          ],
          "answer": 1,
          "explain": "Nêu điểm yếu thật nhưng gắn kèm giải pháp cải thiện cụ thể."
        },
        {
          "q": "Which phrase shows eagerness to learn from feedback?",
          "options": [
            "I welcome constructive feedback to refine my work.",
            "I never make mistakes.",
            "Criticism annoys me.",
            "I prefer working alone forever."
          ],
          "answer": 0,
          "explain": "'welcome constructive feedback' thể hiện tư duy cầu tiến chuyên nghiệp."
        },
        {
          "q": "Which verb pairs naturally with 'initiative'?",
          "options": [
            "Take the initiative",
            "Make the initiative",
            "Do the initiative",
            "Give the initiative"
          ],
          "answer": 0,
          "explain": "Collocation chuẩn: 'take the initiative' (chủ động khởi xướng)."
        },
        {
          "q": "What does 'hit the ground running' mean in a workplace context?",
          "options": [
            "Trip over a cable",
            "Start contributing effectively right away",
            "Run to the office",
            "Quit quickly"
          ],
          "answer": 1,
          "explain": "'hit the ground running' = bắt nhịp nhanh và làm việc hiệu quả ngay."
        },
        {
          "q": "Which sentence uses natural diplomatic phrasing to push back on an unrealistic deadline?",
          "options": [
            "That's impossible!",
            "To maintain quality, could we prioritize the core features for Friday and deliver phase two next week?",
            "No, do it yourself.",
            "I refuse."
          ],
          "answer": 1,
          "explain": "Đưa giải pháp phân chia ưu tiên thay vì từ chối thẳng thừng."
        },
        {
          "q": "Where is the stress in 'entrepreneur'?",
          "options": [
            "EN-tre-pre-neur",
            "en-TRE-pre-neur",
            "en-tre-pre-NEUR",
            "en-tre-PRE-neur"
          ],
          "answer": 2,
          "explain": "'entrepreneur' (/ˌɒn.trə.prəˈnɜːr/) nhấn trọng âm chính ở âm tiết cuối."
        },
        {
          "q": "Which phrase concisely wraps up a STAR story?",
          "options": [
            "Overall, that experience taught me how to...",
            "And then I went home.",
            "That is the end.",
            "Nothing else."
          ],
          "answer": 0,
          "explain": "Chốt bằng bài học rút ra giúp câu trả lời trọn vẹn và ấn tượng."
        },
        {
          "q": "Which collocation is correct?",
          "options": [
            "Gain hands-on experience",
            "Win hands-on experience",
            "Catch hands-on experience",
            "Play hands-on experience"
          ],
          "answer": 0,
          "explain": "Collocation chuẩn: 'gain hands-on experience' (tích lũy kinh nghiệm thực chiến)."
        }
      ]
    },
    {
      "id": "qz-sp-c1-1",
      "skill": "Speaking",
      "level": "C1",
      "durationMinutes": 14,
      "title": "Quiz Nói 7: Sắc thái Học thuật, Hedging & Tranh biện (C1)",
      "description": "10 câu kiểm tra kỹ thuật nói giảm/rào đón (hedging), diễn đạt tinh tế và cấu trúc nâng cao C1.",
      "source": "Chuẩn Cambridge CAE / IELTS Band 7.5+ • CEFR C1",
      "questions": [
        {
          "q": "Why do C1 speakers use 'hedging' (e.g., 'tends to', 'arguably')?",
          "options": [
            "Because they are unsure of English",
            "To avoid overgeneralization and sound academically balanced",
            "To speak more slowly",
            "To avoid answering"
          ],
          "answer": 1,
          "explain": "Hedging giúp lập luận chặt chẽ, khách quan, tránh quy chụp tuyệt đối."
        },
        {
          "q": "Which sentence uses natural academic hedging?",
          "options": [
            "Technology destroys all attention.",
            "Excessive screen exposure tends to fragment sustained attention.",
            "Phones always ruin everyone.",
            "Nobody can focus anymore."
          ],
          "answer": 1,
          "explain": "'tends to fragment sustained attention' chính xác và khách quan chuẩn C1."
        },
        {
          "q": "Which phrase introduces a nuanced concession?",
          "options": [
            "Granted, initial costs are steep; nevertheless, long-term savings are substantial.",
            "Costs are steep. Savings exist.",
            "Maybe steep, maybe not.",
            "Although steep, but savings."
          ],
          "answer": 0,
          "explain": "'Granted, ...; nevertheless, ...' là cấu trúc nhượng bộ sắc bén mức C1."
        },
        {
          "q": "What does 'a watershed shift' convey in a debate?",
          "options": [
            "A minor tweak",
            "A fundamental, irreversible change",
            "A water shortage",
            "A temporary delay"
          ],
          "answer": 1,
          "explain": "'watershed shift' = sự chuyển dịch mang tính bước ngoặt."
        },
        {
          "q": "Which inversion sounds natural in formal spoken presentations?",
          "options": [
            "Not only does it lower costs, but it also widens access.",
            "Not only it lowers costs, also widens access.",
            "Does not only it lower costs.",
            "Only not it lowers costs."
          ],
          "answer": 0,
          "explain": "Đảo ngữ chuẩn sau 'Not only': trợ động từ + S + V nguyên thể."
        },
        {
          "q": "Which phrase smoothly reframes a narrow question into a broader issue?",
          "options": [
            "Looking at the bigger picture, the core issue is actually...",
            "Your question is too small.",
            "Let me talk about something random.",
            "I don't like this topic."
          ],
          "answer": 0,
          "explain": "'Looking at the bigger picture...' giúp nâng tầm góc nhìn phân tích."
        },
        {
          "q": "How is 'epitome' pronounced?",
          "options": [
            "/ɪˈpɪt.ə.mi/",
            "/ˈep.ɪ.təʊm/",
            "/iːˈpaɪ.tɒm/",
            "/ep.ɪˈtɒm/"
          ],
          "answer": 0,
          "explain": "'epitome' (/ɪˈpɪt.ə.mi/ — 4 âm tiết) nghĩa là hình mẫu tiêu biểu."
        },
        {
          "q": "Which expression means 'easy to criticize after the fact'?",
          "options": [
            "With the benefit of hindsight",
            "In the nick of time",
            "Once in a blue moon",
            "Off the beaten track"
          ],
          "answer": 0,
          "explain": "'With the benefit of hindsight' = nhìn lại sau khi mọi chuyện đã rõ."
        },
        {
          "q": "Which phrase signals a strong, well-reasoned conclusion?",
          "options": [
            "All things considered, a hybrid policy appears the most viable path forward.",
            "So yeah, that's it.",
            "I guess it's okay.",
            "Finish."
          ],
          "answer": 0,
          "explain": "'All things considered, ...' chốt lập luận mạch lạc chuẩn C1."
        },
        {
          "q": "What does 'err on the side of caution' mean?",
          "options": [
            "Make careless errors",
            "Choose the safer option when uncertain",
            "Ignore all warnings",
            "Take maximum risk"
          ],
          "answer": 1,
          "explain": "'err on the side of caution' = thiên về phương án an toàn khi còn bất định."
        }
      ]
    },
    {
      "id": "qz-sp-c1-2",
      "skill": "Speaking",
      "level": "C1",
      "durationMinutes": 14,
      "title": "Quiz Nói 8: Diễn thuyết Chuyên nghiệp & Collocations Nâng cao (C1)",
      "description": "10 câu hoàn thiện vốn collocations cấp độ C1, xử lý phản biện sắc sảo và nhấn trọng âm câu.",
      "source": "Chuẩn Cambridge C1 Advanced • CEFR C1",
      "questions": [
        {
          "q": "Which collocation is accurate at C1 level?",
          "options": [
            "Alleviate poverty",
            "Cure poverty",
            "Repair poverty",
            "Wash poverty"
          ],
          "answer": 0,
          "explain": "Collocation chuẩn học thuật: 'alleviate poverty' (giảm nghèo)."
        },
        {
          "q": "Which verb pairs naturally with 'a compelling case'?",
          "options": [
            "Make a compelling case",
            "Do a compelling case",
            "Play a compelling case",
            "Throw a compelling case"
          ],
          "answer": 0,
          "explain": "'make a compelling case' = đưa ra lập luận đầy thuyết phục."
        },
        {
          "q": "In 'I didn't say HE stole the data', stressing 'HE' implies:",
          "options": [
            "Someone else may have stolen it",
            "He borrowed it",
            "Nothing was stolen",
            "I shouted it"
          ],
          "answer": 0,
          "explain": "Nhấn trọng âm vào đại từ 'HE' hàm ý không phải anh ta mà có thể là người khác."
        },
        {
          "q": "Which phrase diplomatically challenges an unsupported claim?",
          "options": [
            "That's a bold claim—what evidence underpins that conclusion?",
            "You are lying!",
            "Prove it right now or leave.",
            "That makes zero sense."
          ],
          "answer": 0,
          "explain": "Đặt câu hỏi phản biện lịch sự, sắc bén và dựa trên bằng chứng."
        },
        {
          "q": "Which collocation means 'deeply rooted habit'?",
          "options": [
            "Entrenched habit",
            "Tall habit",
            "Heavy habit",
            "Wide habit"
          ],
          "answer": 0,
          "explain": "'entrenched habit' = thói quen ăn sâu bám rễ."
        },
        {
          "q": "What does 'spearhead an initiative' mean?",
          "options": [
            "Cancel a project",
            "Lead and drive a new initiative forward",
            "Watch from the sidelines",
            "Criticize a plan"
          ],
          "answer": 1,
          "explain": "'spearhead' = tiên phong dẫn dắt một sáng kiến."
        },
        {
          "q": "Which expression smoothly links cause and long-term effect?",
          "options": [
            "In the long run, this fosters...",
            "In long time, it makes...",
            "For long run, this does...",
            "At the long run..."
          ],
          "answer": 0,
          "explain": "'In the long run' = về lâu dài (không dùng 'at/for the long run')."
        },
        {
          "q": "How is 'hierarchy' pronounced?",
          "options": [
            "/ˈhaɪə.rɑː.ki/",
            "/hiˈer.ɑː.ki/",
            "/haɪˈrɑːk/",
            "/ˈhɪə.rə.tʃi/"
          ],
          "answer": 0,
          "explain": "'hierarchy' (/ˈhaɪə.rɑː.ki/) nhấn âm tiết đầu tiên."
        },
        {
          "q": "Which phrase shows active listening before responding in a panel?",
          "options": [
            "Building on Dr. Lin's point about audits, I'd add that...",
            "Anyway, my turn.",
            "Forget what she said.",
            "Next slide."
          ],
          "answer": 0,
          "explain": "'Building on ...'s point' thể hiện sự lắng nghe và kết nối mạch tranh luận."
        },
        {
          "q": "Which collocation is correct?",
          "options": [
            "Bridge the digital divide",
            "Fix the digital divide",
            "Glue the digital divide",
            "Paint the digital divide"
          ],
          "answer": 0,
          "explain": "Collocation chuẩn: 'bridge the digital divide' (thu hẹp khoảng cách số)."
        }
      ]
    },
    {
      "id": "qz-rd-a1a2-1",
      "skill": "Reading",
      "level": "A1-A2",
      "durationMinutes": 10,
      "title": "Quiz Đọc 1: Đọc Hiểu Biển báo, Thông báo & Từ vựng Cốt lõi (A1-A2)",
      "description": "10 câu đọc hiểu nhanh biển báo công cộng, tin nhắn ngắn và từ vựng Oxford 3000™ trình độ A1-A2.",
      "source": "Chuẩn Cambridge A2 Key / Oxford 3000™ • CEFR A1-A2",
      "questions": [
        {
          "q": "Notice: 'SILENCE PLEASE — EXAMS IN PROGRESS.' Where would you see this sign?",
          "options": [
            "In a stadium",
            "Outside an exam room",
            "In a night market",
            "At a bus stop"
          ],
          "answer": 1,
          "explain": "'EXAMS IN PROGRESS' = đang diễn ra kỳ thi → trước phòng thi."
        },
        {
          "q": "Notice: 'NO ENTRY FOR UNAUTHORIZED STAFF.' What does this mean?",
          "options": [
            "Everyone can enter",
            "Only permitted staff may enter",
            "Staff cannot work here",
            "Free tickets inside"
          ],
          "answer": 1,
          "explain": "'unauthorized' = không có thẩm quyền / không được phép."
        },
        {
          "q": "Text: 'Hi Anna, I left my umbrella at your flat. Can I pick it up after class?' What did the writer forget?",
          "options": [
            "A notebook",
            "An umbrella",
            "A key",
            "A jacket"
          ],
          "answer": 1,
          "explain": "'left my umbrella at your flat' → để quên ô."
        },
        {
          "q": "Sign: 'HALF PRICE ON ALL WINTER COATS THIS WEEKEND ONLY!' When is the discount?",
          "options": [
            "All year",
            "Only on Saturday and Sunday",
            "Next month",
            "Monday mornings"
          ],
          "answer": 1,
          "explain": "'THIS WEEKEND ONLY' = chỉ cuối tuần này."
        },
        {
          "q": "Note: 'Out of order — please use the stairs.' What is broken?",
          "options": [
            "The stairs",
            "The elevator/lift",
            "The front door",
            "The lights"
          ],
          "answer": 1,
          "explain": "'Out of order' (hỏng) + 'use the stairs' → thang máy hỏng."
        },
        {
          "q": "Email: 'The library will close early at 5 p.m. today due to staff training.' Why does it close early?",
          "options": [
            "Holiday",
            "Staff training",
            "Heavy rain",
            "No books left"
          ],
          "answer": 1,
          "explain": "'due to staff training' = do tập huấn nhân viên."
        },
        {
          "q": "Label: 'KEEP REFRIGERATED AFTER OPENING.' Where should you store the product once opened?",
          "options": [
            "In the oven",
            "In the fridge",
            "In sunlight",
            "On a bookshelf"
          ],
          "answer": 1,
          "explain": "'KEEP REFRIGERATED' = bảo quản trong tủ lạnh."
        },
        {
          "q": "Sign: 'MIND THE GAP.' Where do passengers usually see this?",
          "options": [
            "On a train platform",
            "In a library",
            "In a hospital bed",
            "At a cinema screen"
          ],
          "answer": 0,
          "explain": "'Mind the gap' = chú ý khe hở giữa tàu và sân ga."
        },
        {
          "q": "Message: 'Can we reschedule lunch from 12:00 to 12:45?' What does the sender want?",
          "options": [
            "Cancel lunch",
            "Move lunch 45 minutes later",
            "Eat earlier",
            "Change restaurant"
          ],
          "answer": 1,
          "explain": "'reschedule ... from 12:00 to 12:45' → dời muộn 45 phút."
        },
        {
          "q": "Word in context: 'She always arrives on time; she is very punctual.' What does 'punctual' mean?",
          "options": [
            "Always late",
            "Always on time",
            "Very loud",
            "Very tired"
          ],
          "answer": 1,
          "explain": "Ngữ cảnh giải thích ngay trước đó: 'arrives on time' = đúng giờ."
        }
      ]
    },
    {
      "id": "qz-rd-a1a2-2",
      "skill": "Reading",
      "level": "A1-A2",
      "durationMinutes": 10,
      "title": "Quiz Đọc 2: Đoạn văn Ngắn & Xác định Ý chính (A1-A2)",
      "description": "10 câu luyện đọc lướt tìm thông tin cụ thể (scanning) và đại từ quy chiếu trong đoạn văn ngắn.",
      "source": "Chuẩn Test-English / British Council • CEFR A1-A2",
      "questions": [
        {
          "q": "Text: 'Tom bought a new bike last week. He rides it to school every day.' What does 'it' refer to?",
          "options": [
            "School",
            "Tom",
            "The new bike",
            "Last week"
          ],
          "answer": 2,
          "explain": "Đại từ 'it' thay thế cho danh từ số ít chỉ vật 'a new bike'."
        },
        {
          "q": "Text: 'Green tea contains less caffeine than coffee, so many people drink it in the afternoon.' Why do people drink green tea in the afternoon?",
          "options": [
            "It has no water",
            "It has less caffeine than coffee",
            "It is more expensive",
            "It tastes salty"
          ],
          "answer": 1,
          "explain": "'contains less caffeine than coffee' là lý do trực tiếp."
        },
        {
          "q": "Text: 'The museum opens at 9 a.m., except on Mondays when it is closed.' Can you visit on Monday?",
          "options": [
            "Yes, at 9 a.m.",
            "No, it is closed",
            "Only at night",
            "Only with a guide"
          ],
          "answer": 1,
          "explain": "'except on Mondays when it is closed' → thứ Hai đóng cửa."
        },
        {
          "q": "Text: 'Although the weather was rainy, the outdoor concert was still crowded.' What happened despite the rain?",
          "options": [
            "Nobody came",
            "Many people still attended",
            "The concert moved indoors",
            "The band went home"
          ],
          "answer": 1,
          "explain": "'still crowded' = vẫn rất đông người tham dự."
        },
        {
          "q": "Text: 'Linh speaks Vietnamese and English fluently, and she is currently learning Japanese.' How many languages does Linh speak fluently right now?",
          "options": [
            "One",
            "Two",
            "Three",
            "Four"
          ],
          "answer": 1,
          "explain": "Cô nói trôi chảy 2 thứ tiếng (Việt & Anh); tiếng Nhật mới đang học."
        },
        {
          "q": "Text: 'Recycling one aluminum can saves enough energy to run a TV for three hours.' What is the topic of this sentence?",
          "options": [
            "How to fix a TV",
            "Energy saved by recycling aluminum",
            "How to mine metal",
            "Best TV shows"
          ],
          "answer": 1,
          "explain": "Chủ đề chính là lượng năng lượng tiết kiệm được khi tái chế lon nhôm."
        },
        {
          "q": "Text: 'Passengers must fasten their seatbelts whenever the sign is lit.' What does 'must' express here?",
          "options": [
            "An optional suggestion",
            "A strict safety rule",
            "A past habit",
            "A polite request"
          ],
          "answer": 1,
          "explain": "'must' trên máy bay diễn tả quy định an toàn bắt buộc."
        },
        {
          "q": "Text: 'The café offers free Wi-Fi, making it popular among university students.' Why do students like the café?",
          "options": [
            "Free coffee",
            "Free Wi-Fi",
            "Free textbooks",
            "24-hour gym"
          ],
          "answer": 1,
          "explain": "'offers free Wi-Fi, making it popular...'."
        },
        {
          "q": "Text: 'Before cooking rice, wash it twice with clean water.' What is the first step?",
          "options": [
            "Eat the rice",
            "Wash the rice twice",
            "Boil oil",
            "Add salt"
          ],
          "answer": 1,
          "explain": "'Before cooking..., wash it twice' → vo gạo 2 lần trước khi nấu."
        },
        {
          "q": "Text: 'My brother prefers reading e-books because they are lighter to carry than paper books.' Why does he prefer e-books?",
          "options": [
            "They are lighter to carry",
            "They have bigger covers",
            "They smell nice",
            "They never need battery"
          ],
          "answer": 0,
          "explain": "'because they are lighter to carry' → nhẹ hơn khi mang theo."
        }
      ]
    },
    {
      "id": "qz-rd-b1-1",
      "skill": "Reading",
      "level": "B1",
      "durationMinutes": 12,
      "title": "Quiz Đọc 3: Đoán Nghĩa Từ Trong Ngữ Cảnh (B1)",
      "description": "10 câu rèn kỹ năng đoán nghĩa từ vựng học thuật B1 dựa vào manh mối ngữ cảnh (context clues).",
      "source": "Chuẩn Oxford 3000™ / Cambridge PET • CEFR B1",
      "questions": [
        {
          "q": "'The instructions were so ambiguous that half the class misunderstood the task.' 'Ambiguous' means:",
          "options": [
            "Crystal clear",
            "Unclear / having more than one meaning",
            "Too short",
            "Printed in red"
          ],
          "answer": 1,
          "explain": "Vì 'half the class misunderstood' nên 'ambiguous' nghĩa là mơ hồ, không rõ ràng."
        },
        {
          "q": "'Unlike his outgoing sister, Nam is quite reserved around strangers.' 'Reserved' means:",
          "options": [
            "Talkative",
            "Quiet and shy",
            "Angry",
            "Careless"
          ],
          "answer": 1,
          "explain": "Từ tương phản 'Unlike his outgoing sister' cho biết 'reserved' = kín đáo, ít nói."
        },
        {
          "q": "'Regular exercise can boost your mood and reduce stress.' 'Boost' means:",
          "options": [
            "Harm",
            "Improve / increase",
            "Hide",
            "Measure"
          ],
          "answer": 1,
          "explain": "'boost your mood' = cải thiện / nâng cao tâm trạng."
        },
        {
          "q": "'The bridge was damaged by the storm, so engineers closed it temporarily.' 'Temporarily' means:",
          "options": [
            "Forever",
            "For a limited time",
            "Every summer",
            "Secretly"
          ],
          "answer": 1,
          "explain": "'temporarily' = tạm thời, trong một khoảng thời gian ngắn."
        },
        {
          "q": "'This app is completely versatile: you can use it for flashcards, audio, and quizzes.' 'Versatile' means:",
          "options": [
            "Useful for many different purposes",
            "Very slow",
            "Difficult to install",
            "Outdated"
          ],
          "answer": 0,
          "explain": "Liệt kê nhiều công dụng khác nhau → 'versatile' = đa năng."
        },
        {
          "q": "'Because fresh water was scarce in the desert, travelers carried extra bottles.' 'Scarce' means:",
          "options": [
            "Plentiful",
            "Rare / in short supply",
            "Freezing",
            "Polluted"
          ],
          "answer": 1,
          "explain": "Phải mang thêm nước dự phòng → 'scarce' = khan hiếm."
        },
        {
          "q": "'She overcame her fear of public speaking through daily practice.' 'Overcame' means:",
          "options": [
            "Created",
            "Successfully dealt with / defeated",
            "Ignored",
            "Increased"
          ],
          "answer": 1,
          "explain": "'overcome a fear' = vượt qua nỗi sợ."
        },
        {
          "q": "'The new laptop is remarkably portable, weighing less than one kilogram.' 'Portable' means:",
          "options": [
            "Easy to carry around",
            "Very heavy",
            "Extremely fragile",
            "Waterproof"
          ],
          "answer": 0,
          "explain": "Gợi ý 'weighing less than 1 kg' → 'portable' = gọn nhẹ, dễ mang theo."
        },
        {
          "q": "'We need a feasible plan that fits our student budget.' 'Feasible' means:",
          "options": [
            "Impossible",
            "Practical and achievable",
            "Expensive",
            "Boring"
          ],
          "answer": 1,
          "explain": "'feasible' = khả thi, thực hiện được."
        },
        {
          "q": "'His explanation was concise—just three clear sentences.' 'Concise' means:",
          "options": [
            "Brief and to the point",
            "Confusing and long",
            "Rude",
            "Incomplete"
          ],
          "answer": 0,
          "explain": "Gợi ý 'just three clear sentences' → 'concise' = súc tích, ngắn gọn."
        }
      ]
    },
    {
      "id": "qz-rd-b1-2",
      "skill": "Reading",
      "level": "B1",
      "durationMinutes": 12,
      "title": "Quiz Đọc 4: Liên kết Ý, Nguyên nhân – Kết quả & Suy luận (B1)",
      "description": "10 câu kiểm tra khả năng đọc hiểu logic mạch văn, từ nối chuyển ý và suy luận đúng/sai (True/False/Not Given).",
      "source": "Chuẩn British Council / PET Reading • CEFR B1",
      "questions": [
        {
          "q": "Text: 'Solar panel prices fell by 80% over ten years. Consequently, more households installed rooftop systems.' The second sentence shows:",
          "options": [
            "A contrast",
            "A result",
            "An example",
            "A time sequence"
          ],
          "answer": 1,
          "explain": "'Consequently' (do đó) báo hiệu kết quả trực tiếp của câu trước."
        },
        {
          "q": "Text: 'While electric cars produce zero tailpipe emissions, manufacturing their batteries still requires substantial energy.' This sentence:",
          "options": [
            "Only praises electric cars",
            "Presents a balanced contrast",
            "Bans battery factories",
            "Compares trains and planes"
          ],
          "answer": 1,
          "explain": "'While...' đặt 2 vế đối lập để nhìn nhận cân bằng."
        },
        {
          "q": "Text: 'Only students who registered before May 10 will receive a free T-shirt.' Mai registered on May 12. Will she get a free T-shirt?",
          "options": [
            "Yes",
            "No",
            "Only if she asks",
            "Not enough info"
          ],
          "answer": 1,
          "explain": "Hạn chót là trước 10/5, Mai đăng ký 12/5 nên không nhận được."
        },
        {
          "q": "Text: 'Reading fiction improves empathy, as readers imagine life from characters' perspectives.' What is the cause of improved empathy?",
          "options": [
            "Buying more books",
            "Imagining characters' perspectives",
            "Reading faster",
            "Memorizing dates"
          ],
          "answer": 1,
          "explain": "'as' ở đây nghĩa là 'vì', chỉ nguyên nhân."
        },
        {
          "q": "Text: 'The survey polled 500 commuters, two-thirds of whom wanted later bus hours.' How many wanted later bus hours?",
          "options": [
            "About 100",
            "About 250",
            "About 333",
            "All 500"
          ],
          "answer": 2,
          "explain": "2/3 của 500 ≈ 333 người."
        },
        {
          "q": "Text: 'Despite heavy advertising, the café closed after six months.' What does 'Despite' indicate?",
          "options": [
            "Advertising guaranteed success",
            "The café failed even though it advertised heavily",
            "They spent no money on ads",
            "The café reopened"
          ],
          "answer": 1,
          "explain": "'Despite' diễn tả sự tương phản bất ngờ."
        },
        {
          "q": "Text: 'Coffee plants grow best in tropical highlands with mild temperatures.' Where would coffee likely struggle to grow?",
          "options": [
            "Tropical mountains",
            "Freezing polar regions",
            "Warm hillsides",
            "Mild equatorial valleys"
          ],
          "answer": 1,
          "explain": "Cà phê cần vùng cao nhiệt đới ôn hòa → vùng cực đóng băng không phù hợp."
        },
        {
          "q": "Text: 'Unlike printed encyclopedias, online wikis can be updated within minutes.' What advantage of online wikis is highlighted?",
          "options": [
            "Better paper quality",
            "Rapid updating",
            "No electricity needed",
            "Fewer articles"
          ],
          "answer": 1,
          "explain": "'updated within minutes' = cập nhật rất nhanh."
        },
        {
          "q": "Text: 'The report recommends reducing sugar intake, yet stops short of calling for a total ban.' Does the report support a total sugar ban?",
          "options": [
            "Yes",
            "No",
            "It doesn't mention sugar",
            "Only for children"
          ],
          "answer": 1,
          "explain": "'stops short of calling for a total ban' = chưa đến mức kêu gọi cấm hoàn toàn."
        },
        {
          "q": "Text: 'Because the ferry was canceled due to fog, tourists had to stay overnight.' Why did tourists stay overnight?",
          "options": [
            "They loved the hotel",
            "Fog caused the ferry cancellation",
            "Tickets were too cheap",
            "The island closed"
          ],
          "answer": 1,
          "explain": "Nguyên nhân trực tiếp: sương mù làm hủy chuyến phà."
        }
      ]
    },
    {
      "id": "qz-rd-b2-1",
      "skill": "Reading",
      "level": "B2",
      "durationMinutes": 14,
      "title": "Quiz Đọc 5: Phân tích Lập luận & Paraphrase Đọc hiểu (B2)",
      "description": "10 câu luyện kỹ năng Matching Headings, xác định mục đích tác giả và đối chiếu paraphrase trình độ B2.",
      "source": "Chuẩn IELTS Reading / Cambridge FCE • CEFR B2",
      "questions": [
        {
          "q": "Paragraph describes how cities replaced parking lots with pocket parks to lower heat and boost retail footfall. Best heading:",
          "options": [
            "The History of Cars",
            "Turning Asphalt into Urban Oasis",
            "How to Plant Roses",
            "Parking Fee Increases"
          ],
          "answer": 1,
          "explain": "Tiêu đề khái quát đúng việc chuyển bãi đỗ xe nhựa thành công viên nhỏ đô thị."
        },
        {
          "q": "Text: 'The new algorithm cut diagnostic time in half without sacrificing accuracy.' Which statement is TRUE?",
          "options": [
            "Accuracy dropped by 50%",
            "Diagnosis became twice as fast with accuracy intact",
            "Doctors were replaced completely",
            "It took twice as long"
          ],
          "answer": 1,
          "explain": "'cut time in half without sacrificing accuracy' = nhanh gấp đôi mà vẫn giữ độ chính xác."
        },
        {
          "q": "Text: 'Skeptics argue that remote degrees lack laboratory rigor.' Who holds this view?",
          "options": [
            "The author necessarily",
            "Critics/skeptics",
            "All university students",
            "Laboratory suppliers"
          ],
          "answer": 1,
          "explain": "Câu quy gán rõ quan điểm cho 'Skeptics' (những người hoài nghi)."
        },
        {
          "q": "In 'The startup pivoted from gaming to EdTech—a gamble that ultimately paid off', 'paid off' means:",
          "options": [
            "Cost too much",
            "Succeeded and brought rewards",
            "Failed quietly",
            "Required a loan"
          ],
          "answer": 1,
          "explain": "'paid off' = mang lại thành quả xứng đáng."
        },
        {
          "q": "Text: 'Rather than competing directly with supermarkets, local farmers focused on organic subscription boxes.' What strategy did farmers use?",
          "options": [
            "Lowering prices below supermarkets",
            "Targeting a specialized niche",
            "Closing their farms",
            "Selling imported goods"
          ],
          "answer": 1,
          "explain": "'focused on organic subscription boxes' = chọn phân khúc ngách chuyên biệt."
        },
        {
          "q": "Which word is closest in meaning to 'ubiquitous' in 'Smartphones have become ubiquitous in classrooms'?",
          "options": [
            "Rare",
            "Found everywhere",
            "Illegal",
            "Broken"
          ],
          "answer": 1,
          "explain": "'ubiquitous' = có mặt ở khắp mọi nơi."
        },
        {
          "q": "Text: 'Correlation alone cannot establish causation; rigorous trials are essential.' What is the author's tone?",
          "options": [
            "Playful",
            "Cautiously analytical",
            "Sarcastic",
            "Indifferent"
          ],
          "answer": 1,
          "explain": "Giọng văn phân tích khoa học thận trọng."
        },
        {
          "q": "Text: 'While initial setup costs are daunting, solar microgrids pay for themselves within five years.' What does 'daunting' mean?",
          "options": [
            "Tiny",
            "Intimidating / seemingly too large",
            "Invisible",
            "Illegal"
          ],
          "answer": 1,
          "explain": "'daunting' = lớn đến mức gây e ngại ban đầu."
        },
        {
          "q": "Text: 'The author cites three longitudinal studies to bolster her thesis.' Why did she cite them?",
          "options": [
            "To weaken her thesis",
            "To strengthen and support her argument",
            "To fill empty pages",
            "To confuse readers"
          ],
          "answer": 1,
          "explain": "'bolster' = củng cố, tăng sức thuyết phục cho luận điểm."
        },
        {
          "q": "Text: 'Far from being obsolete, public libraries have reinvented themselves as community tech hubs.' What is implied?",
          "options": [
            "Libraries are dying out",
            "Libraries remain relevant by adapting",
            "Books are banned in libraries",
            "Only engineers visit libraries"
          ],
          "answer": 1,
          "explain": "'Far from being obsolete' = không hề lỗi thời mà đang thích nghi mạnh mẽ."
        }
      ]
    },
    {
      "id": "qz-rd-b2-2",
      "skill": "Reading",
      "level": "B2",
      "durationMinutes": 14,
      "title": "Quiz Đọc 6: True / False / Not Given & Tham chiếu Học thuật (B2)",
      "description": "10 câu luyện dạng bài True/False/Not Given chuẩn IELTS Reading và nhận diện quy chiếu phức tạp.",
      "source": "Chuẩn IELTS Academic Reading • CEFR B2",
      "questions": [
        {
          "q": "Text: 'Sleep deprivation impairs memory consolidation in adults.' Statement: 'Lack of sleep harms how adults store memories.'",
          "options": [
            "TRUE",
            "FALSE",
            "NOT GIVEN",
            "Cannot read"
          ],
          "answer": 0,
          "explain": "'impairs memory consolidation' đồng nghĩa với 'harms how adults store memories' → TRUE."
        },
        {
          "q": "Text: 'Sleep deprivation impairs memory consolidation in adults.' Statement: 'Teenagers need exactly ten hours of sleep.'",
          "options": [
            "TRUE",
            "FALSE",
            "NOT GIVEN",
            "Both T & F"
          ],
          "answer": 2,
          "explain": "Đoạn văn không hề nhắc tới thanh thiếu niên hay con số 10 giờ → NOT GIVEN."
        },
        {
          "q": "Text: 'The bridge was funded entirely by private donors.' Statement: 'The government paid half the cost of the bridge.'",
          "options": [
            "TRUE",
            "FALSE",
            "NOT GIVEN",
            "Partially true"
          ],
          "answer": 1,
          "explain": "'funded entirely by private donors' mâu thuẫn trực tiếp với việc chính phủ trả một nửa → FALSE."
        },
        {
          "q": "Text: 'Several European capitals have restricted older diesel vehicles.' Statement: 'All European cities have banned every car.'",
          "options": [
            "TRUE",
            "FALSE",
            "NOT GIVEN",
            "Likely true"
          ],
          "answer": 1,
          "explain": "'Several capitals' + 'older diesel' khác hoàn toàn với 'All cities' + 'every car' → FALSE."
        },
        {
          "q": "Text: 'The vaccine underwent three phases of clinical testing before approval.' Statement: 'The vaccine was the most expensive ever produced.'",
          "options": [
            "TRUE",
            "FALSE",
            "NOT GIVEN",
            "True by logic"
          ],
          "answer": 2,
          "explain": "Không có thông tin nào về chi phí sản xuất → NOT GIVEN."
        },
        {
          "q": "In 'Carbon taxes discourage waste; however, their impact depends on how revenues are reinvested', 'their' refers to:",
          "options": [
            "Wastes",
            "Carbon taxes",
            "Revenues",
            "Citizens"
          ],
          "answer": 1,
          "explain": "'their impact' quy chiếu về chủ ngữ chính 'Carbon taxes'."
        },
        {
          "q": "Text: 'Although the prototype ran smoothly in lab conditions, field tests exposed battery overheating.' Statement: 'Field tests revealed a technical problem.'",
          "options": [
            "TRUE",
            "FALSE",
            "NOT GIVEN",
            "False in lab"
          ],
          "answer": 0,
          "explain": "'exposed battery overheating' = phát hiện vấn đề kỹ thuật → TRUE."
        },
        {
          "q": "Text: 'Open-source software allows anyone to inspect and improve its code.' Statement: 'Open-source code is hidden from outside developers.'",
          "options": [
            "TRUE",
            "FALSE",
            "NOT GIVEN",
            "Depends"
          ],
          "answer": 1,
          "explain": "'allows anyone to inspect' trái ngược hoàn toàn với 'hidden' → FALSE."
        },
        {
          "q": "Text: 'The expedition reached the summit two days ahead of schedule.' Statement: 'The climbers celebrated with hot chocolate.'",
          "options": [
            "TRUE",
            "FALSE",
            "NOT GIVEN",
            "True"
          ],
          "answer": 2,
          "explain": "Không hề đề cập việc họ ăn mừng bằng gì → NOT GIVEN."
        },
        {
          "q": "In 'This phenomenon—known as cognitive overload—occurs when...', why are dashes used?",
          "options": [
            "To delete a sentence",
            "To insert a clarifying definition",
            "To show a typo",
            "To separate chapters"
          ],
          "answer": 1,
          "explain": "Cặp dấu gạch ngang chèn phần giải thích thuật ngữ ('known as cognitive overload')."
        }
      ]
    },
    {
      "id": "qz-rd-c1-1",
      "skill": "Reading",
      "level": "C1",
      "durationMinutes": 15,
      "title": "Quiz Đọc 7: Đọc Hiểu Học thuật Sâu & Sắc thái Từ vựng (C1)",
      "description": "10 câu kiểm tra đọc hiểu văn bản học thuật C1: ẩn ý tác giả, cấu trúc phản biện và từ vựng học thuật cao cấp.",
      "source": "Chuẩn Cambridge CAE Reading • CEFR C1",
      "questions": [
        {
          "q": "Text: 'The policy's architects mistook measurable compliance for genuine learning.' What is the author's critique?",
          "options": [
            "Compliance and learning are identical",
            "Checking boxes does not equal real understanding",
            "No metrics were collected",
            "Architects designed bad schools"
          ],
          "answer": 1,
          "explain": "Tác giả phê phán việc đánh đồng tuân thủ hình thức với việc học thực chất."
        },
        {
          "q": "What does 'ephemeral' mean in 'Viral trends are notoriously ephemeral compared with foundational skills'?",
          "options": [
            "Permanent",
            "Short-lived / fleeting",
            "Expensive",
            "Scientific"
          ],
          "answer": 1,
          "explain": "'ephemeral' = phù du, chóng tàn (đối lập với kỹ năng nền tảng bền vững)."
        },
        {
          "q": "Text: 'While the study's sample is impressive, its self-reported methodology invites skepticism.' What is the limitation?",
          "options": [
            "Too few participants",
            "People may report their own habits inaccurately",
            "It was never published",
            "The topic is boring"
          ],
          "answer": 1,
          "explain": "'self-reported methodology' dễ sai lệch do người tham gia tự khai không chính xác."
        },
        {
          "q": "In 'Regulation must walk a tightrope between safeguarding consumers and stifling innovation', the metaphor means:",
          "options": [
            "Banning all startups",
            "Balancing two competing risks carefully",
            "Walking in a circus",
            "Ignoring safety rules"
          ],
          "answer": 1,
          "explain": "'walk a tightrope' = giữ thăng bằng tinh tế giữa 2 nguy cơ đối lập."
        },
        {
          "q": "Which word is closest to 'mitigate' in 'Coastal mangroves mitigate storm surge damage'?",
          "options": [
            "Worsen",
            "Lessen / reduce the severity of",
            "Predict",
            "Cause"
          ],
          "answer": 1,
          "explain": "'mitigate' = giảm nhẹ mức độ thiệt hại."
        },
        {
          "q": "Text: 'The author's reliance on anecdotal evidence weakens an otherwise persuasive essay.' What does the reviewer think?",
          "options": [
            "The whole essay is terrible",
            "Generally persuasive, but lacks systematic data",
            "Too many statistics",
            "Grammar is poor"
          ],
          "answer": 1,
          "explain": "'otherwise persuasive' = nhìn chung thuyết phục, chỉ yếu ở chỗ dựa vào giai thoại cá nhân."
        },
        {
          "q": "What does 'tacit' mean in 'Senior engineers possess tacit knowledge rarely captured in manuals'?",
          "options": [
            "Written in bold",
            "Unspoken / understood through experience",
            "Publicly advertised",
            "Outdated"
          ],
          "answer": 1,
          "explain": "'tacit knowledge' = tri thức ngầm tích lũy qua thực tiễn, khó ghi thành tài liệu."
        },
        {
          "q": "Text: 'Paradoxically, automating routine tasks often increases demand for human judgment.' Why is 'Paradoxically' used?",
          "options": [
            "Because the outcome seems opposite to common expectation",
            "Because automation failed",
            "Because humans stopped working",
            "To start a joke"
          ],
          "answer": 0,
          "explain": "Nghịch lý: tự động hóa việc lặp lại tưởng giảm vai trò người, nhưng thực tế lại tăng nhu cầu phán đoán của con người."
        },
        {
          "q": "Which word best replaces 'catalyst' in 'The grant served as a catalyst for cross-faculty research'?",
          "options": [
            "Barrier",
            "Trigger that speeds up change",
            "Replacement",
            "Penalty"
          ],
          "answer": 1,
          "explain": "'catalyst' = chất xúc tác thúc đẩy quá trình diễn ra nhanh hơn."
        },
        {
          "q": "Text: 'Unless institutional incentives shift, calls for ethical design will remain mere rhetoric.' What does 'mere rhetoric' imply?",
          "options": [
            "Empty words without real action",
            "Effective laws",
            "Peer-reviewed science",
            "Technical manuals"
          ],
          "answer": 0,
          "explain": "'mere rhetoric' = chỉ là lời nói suông thiếu hành động thực tế."
        }
      ]
    },
    {
      "id": "qz-rd-c1-2",
      "skill": "Reading",
      "level": "C1",
      "durationMinutes": 15,
      "title": "Quiz Đọc 8: Tổng hợp Nhiều Nguồn & Suy luận Logic C1",
      "description": "10 câu đánh giá tính nhất quán lập luận, phát hiện lỗ hổng logic và đọc hiểu văn bản chính sách C1.",
      "source": "Chuẩn IELTS Band 7.5+ / CAE • CEFR C1",
      "questions": [
        {
          "q": "Text A favors carbon pricing; Text B favors green tech subsidies. Where might both agree?",
          "options": [
            "Climate action needs economic instruments",
            "No policy is needed",
            "Subsidies should be illegal",
            "Carbon pricing is useless"
          ],
          "answer": 0,
          "explain": "Cả hai đều ủng hộ sử dụng công cụ kinh tế cho mục tiêu khí hậu, chỉ khác phương thức."
        },
        {
          "q": "What logical flaw appears in: 'Every top programmer drinks coffee, so drinking coffee makes you a top programmer'?",
          "options": [
            "Confusing correlation/necessary habit with sufficient cause",
            "Using too many statistics",
            "Spelling error",
            "Quoting an outdated law"
          ],
          "answer": 0,
          "explain": "Ngụy biện đảo ngược suy luận: uống cà phê không tự biến ai thành lập trình viên giỏi."
        },
        {
          "q": "In 'The reform yielded dividends only in districts with adequate teacher training', what was essential for success?",
          "options": [
            "Larger buildings",
            "Adequate teacher training",
            "Longer holidays",
            "Higher tuition"
          ],
          "answer": 1,
          "explain": "'only in districts with adequate teacher training' = điều kiện tiên quyết."
        },
        {
          "q": "What does 'extrapolate' mean in 'Caution is needed when extrapolating small-lab findings to national policy'?",
          "options": [
            "Deleting data",
            "Extending conclusions from a small context to a broader one",
            "Translating into French",
            "Hiding results"
          ],
          "answer": 1,
          "explain": "'extrapolate' = ngoại suy từ quy mô nhỏ ra quy mô lớn."
        },
        {
          "q": "Text: 'The report stops short of endorsing privatization, advocating instead for tighter public oversight.' What does the report recommend?",
          "options": [
            "Full privatization",
            "Stronger public oversight",
            "Closing public agencies",
            "Zero regulation"
          ],
          "answer": 1,
          "explain": "'advocating instead for tighter public oversight' → tăng cường giám sát công."
        },
        {
          "q": "Which phrase signals an exception to a general rule?",
          "options": [
            "Notwithstanding occasional setbacks,",
            "In the same vein,",
            "By the same token,",
            "Correspondingly,"
          ],
          "answer": 0,
          "explain": "'Notwithstanding' = bất chấp / ngoại trừ."
        },
        {
          "q": "Text: 'Her prose is remarkably lucid despite the density of the subject matter.' What is praised?",
          "options": [
            "Clear, easy-to-follow writing on a complex topic",
            "Very long sentences",
            "Emotional exaggeration",
            "Decorative fonts"
          ],
          "answer": 0,
          "explain": "'lucid' = sáng sủa, minh bạch, dễ hiểu dù chủ đề chuyên sâu."
        },
        {
          "q": "What does 'obsolescence' refer to in 'Planned obsolescence erodes consumer trust'?",
          "options": [
            "Making products become outdated prematurely",
            "Free lifetime warranties",
            "Recycled packaging",
            "Fast shipping"
          ],
          "answer": 0,
          "explain": "'Planned obsolescence' = thiết kế khiến sản phẩm nhanh lỗi thời để buộc mua mới."
        },
        {
          "q": "Text: 'A nuanced appraisal must weigh ecological gains against transitional job losses.' What approach is recommended?",
          "options": [
            "Ignoring job losses",
            "Weighing both environmental benefits and workforce impacts",
            "Stopping green transitions",
            "Focusing solely on profit"
          ],
          "answer": 1,
          "explain": "'nuanced appraisal' = đánh giá cân nhắc nhiều chiều."
        },
        {
          "q": "In 'Such optimism, however well-intentioned, glosses over logistical bottlenecks', 'glosses over' means:",
          "options": [
            "Explains in great detail",
            "Treats superficially / ignores real difficulties",
            "Solves immediately",
            "Measures accurately"
          ],
          "answer": 1,
          "explain": "'gloss over' = lướt qua, xem nhẹ các nút thắt thực tế."
        }
      ]
    },
    {
      "id": "qz-wr-a1a2-1",
      "skill": "Writing",
      "level": "A1-A2",
      "durationMinutes": 10,
      "title": "Quiz Viết 1: Cấu trúc Câu Cơ bản, Thì & Dấu câu (A1-A2)",
      "description": "10 câu sửa lỗi viết câu phổ biến của người Việt: thiếu động từ to-be, chia thì cơ bản và giới từ.",
      "source": "Chuẩn English Grammar in Use / A2 Key • CEFR A1-A2",
      "questions": [
        {
          "q": "Choose the grammatically correct sentence:",
          "options": [
            "I very like English.",
            "I like English very much.",
            "I am like English very much.",
            "I liking English much."
          ],
          "answer": 1,
          "explain": "Không đặt 'very' trước động từ thường; dùng 'very much' ở cuối câu."
        },
        {
          "q": "Choose the correct sentence:",
          "options": [
            "She go to school by bus every day.",
            "She goes to school by bus every day.",
            "She going to school by bus every day.",
            "She is go to school by bus every day."
          ],
          "answer": 1,
          "explain": "Chủ ngữ ngôi thứ 3 số ít 'She' ở Hiện tại đơn thêm -es → 'goes'."
        },
        {
          "q": "Fix the mistake: 'I am study at university now.'",
          "options": [
            "I study at university now.",
            "I am studying at university now.",
            "I studying at university now.",
            "I was study at university now."
          ],
          "answer": 1,
          "explain": "Hiện tại tiếp diễn: am/is/are + V-ing → 'I am studying'."
        },
        {
          "q": "Choose the correct preposition: 'The meeting is ___ Monday morning.'",
          "options": [
            "in",
            "at",
            "on",
            "to"
          ],
          "answer": 2,
          "explain": "Dùng 'on' cho thứ/ngày và các buổi của thứ cụ thể ('on Monday morning')."
        },
        {
          "q": "Choose the correct sentence:",
          "options": [
            "There is many students in the room.",
            "There are many students in the room.",
            "Have many students in the room.",
            "It has many students in the room."
          ],
          "answer": 1,
          "explain": "Danh từ số nhiều 'many students' dùng 'There are' (không dịch 'Have' từ tiếng Việt)."
        },
        {
          "q": "Choose the correct past tense sentence:",
          "options": [
            "Yesterday I go to the library.",
            "Yesterday I went to the library.",
            "Yesterday I gone to the library.",
            "Yesterday I was go to the library."
          ],
          "answer": 1,
          "explain": "Quá khứ đơn của 'go' là 'went'."
        },
        {
          "q": "Choose the best sentence with 'because':",
          "options": [
            "Because I was tired, so I went to bed early.",
            "Because I was tired, I went to bed early.",
            "I was tired because I went to bed early.",
            "Because tired, so I sleep."
          ],
          "answer": 1,
          "explain": "Trong tiếng Anh không dùng cả 'Because' lẫn 'so' trong cùng 1 câu!"
        },
        {
          "q": "Choose the correct punctuation & capitalization:",
          "options": [
            "i live in hanoi, vietnam.",
            "I live in Hanoi, Vietnam.",
            "I live in hanoi, Vietnam.",
            "i live in Hanoi, vietnam."
          ],
          "answer": 1,
          "explain": "Luôn viết hoa đại từ 'I' và tên riêng địa danh 'Hanoi, Vietnam'."
        },
        {
          "q": "Choose the correct sentence:",
          "options": [
            "She is good at speaking English.",
            "She is good in speak English.",
            "She is good for speaking English.",
            "She is good on speak English."
          ],
          "answer": 0,
          "explain": "Cấu trúc chuẩn: 'be good at + V-ing / N'."
        },
        {
          "q": "Choose the correct closing for an email to a friend:",
          "options": [
            "Yours faithfully,",
            "See you soon,",
            "To whom it may concern,",
            "Respectfully submitted,"
          ],
          "answer": 1,
          "explain": "Email thân mật gửi bạn bè dùng 'See you soon,' hoặc 'Best wishes,' ."
        }
      ]
    },
    {
      "id": "qz-wr-a1a2-2",
      "skill": "Writing",
      "level": "A1-A2",
      "durationMinutes": 10,
      "title": "Quiz Viết 2: Liên từ Nối câu & Viết Email Ngắn (A1-A2)",
      "description": "10 câu thực hành nối câu bằng and/but/so/because, trật tự tính từ và bố cục email ngắn A1-A2.",
      "source": "Chuẩn Cambridge A2 Key Writing • CEFR A1-A2",
      "questions": [
        {
          "q": "Join cleanly: 'It rained heavily. We stayed indoors.'",
          "options": [
            "It rained heavily, so we stayed indoors.",
            "It rained heavily, but we stayed indoors.",
            "It rained heavily, or we stayed indoors.",
            "It rained heavily because we stayed indoors."
          ],
          "answer": 0,
          "explain": "'so' nối nguyên nhân → kết quả một cách tự nhiên."
        },
        {
          "q": "Which sentence has the right word order?",
          "options": [
            "I bought a red new jacket.",
            "I bought a new red jacket.",
            "I bought a jacket new red.",
            "I new red jacket bought."
          ],
          "answer": 1,
          "explain": "Trật tự tính từ: Age (new) đứng trước Color (red) → 'a new red jacket'."
        },
        {
          "q": "Choose the best opening for an invitation email to a classmate:",
          "options": [
            "Dear Sir or Madam,",
            "Hi Minh, how are you doing?",
            "To the Director,",
            "Attention Minh:"
          ],
          "answer": 1,
          "explain": "Gửi bạn cùng lớp dùng lời chào thân thiện 'Hi Minh, how are you doing?'."
        },
        {
          "q": "Fix the error: 'He didn't went to class yesterday.'",
          "options": [
            "He didn't go to class yesterday.",
            "He not went to class yesterday.",
            "He doesn't went to class yesterday.",
            "He didn't going to class yesterday."
          ],
          "answer": 0,
          "explain": "Sau trợ động từ 'didn't', động từ chính trở về nguyên thể 'go'."
        },
        {
          "q": "Choose the correct comparative sentence:",
          "options": [
            "This laptop is more cheaper than that one.",
            "This laptop is cheaper than that one.",
            "This laptop is cheap than that one.",
            "This laptop is most cheaper than that one."
          ],
          "answer": 1,
          "explain": "Tính từ ngắn 'cheap' thêm '-er' → 'cheaper', không dùng thêm 'more'."
        },
        {
          "q": "Which sentence uses 'and' without unnecessary repetition?",
          "options": [
            "I like reading books and I like listening to podcasts.",
            "I like reading books and listening to podcasts.",
            "I like read books and listen podcasts.",
            "I liking reading and listening."
          ],
          "answer": 1,
          "explain": "Rút gọn chủ ngữ lặp giúp câu gọn và tự nhiên hơn."
        },
        {
          "q": "Choose the right verb form: 'I look forward to ___ you soon.'",
          "options": [
            "see",
            "seeing",
            "saw",
            "seen"
          ],
          "answer": 1,
          "explain": "'look forward to + V-ing' → 'seeing'."
        },
        {
          "q": "Which sentence is clear for giving directions in a note?",
          "options": [
            "Meet me in front of the main library at 3 p.m.",
            "Meet front library 3.",
            "At 3 p.m. library front meet.",
            "You meeting library 3 p.m."
          ],
          "answer": 0,
          "explain": "Đầy đủ động từ mệnh lệnh, địa điểm và thời gian."
        },
        {
          "q": "Choose the correct sentence with 'want':",
          "options": [
            "I want that you help me.",
            "I want you to help me.",
            "I want you helping me.",
            "I want you help me."
          ],
          "answer": 1,
          "explain": "Cấu trúc chuẩn: 'want + O + to-V'."
        },
        {
          "q": "Which transition starts the final step of a daily routine?",
          "options": [
            "First,",
            "Finally,",
            "However,",
            "For example,"
          ],
          "answer": 1,
          "explain": "'Finally,' dùng để mở đầu bước cuối cùng trong chuỗi trình tự."
        }
      ]
    },
    {
      "id": "qz-wr-b1-1",
      "skill": "Writing",
      "level": "B1",
      "durationMinutes": 12,
      "title": "Quiz Viết 3: Lỗi Dịch Từ Tiếng Việt & Ngữ pháp Viết B1",
      "description": "10 câu phát hiện và sửa các bẫy sai ngữ pháp kinh điển của người Việt khi viết đoạn văn B1.",
      "source": "Chuẩn English Grammar in Use / PET • CEFR B1",
      "questions": [
        {
          "q": "Fix the classic Vietnamese-to-English trap: 'Although it was late, but he kept studying.'",
          "options": [
            "Although it was late, he kept studying.",
            "Despite it was late, he kept studying.",
            "Although late, so he kept studying.",
            "Even though it was late, however he kept studying."
          ],
          "answer": 0,
          "explain": "Tuyệt đối không dùng 'Although' cùng với 'but' trong cùng 1 câu."
        },
        {
          "q": "Choose the correct sentence using 'despite':",
          "options": [
            "Despite it rained, we went out.",
            "Despite the heavy rain, we went out.",
            "Despite of the rain, we went out.",
            "Despite raining heavily was, we went out."
          ],
          "answer": 1,
          "explain": "Sau 'Despite' dùng danh từ/cụm danh từ/V-ing (KHÔNG có 'of' và không có mệnh đề S+V)."
        },
        {
          "q": "Choose the correct sentence:",
          "options": [
            "I have lived in Hanoi since five years.",
            "I have lived in Hanoi for five years.",
            "I live in Hanoi for five years.",
            "I lived in Hanoi since five years."
          ],
          "answer": 1,
          "explain": "'for' + khoảng thời gian ('for five years'); 'since' + mốc thời gian."
        },
        {
          "q": "Fix the error: 'Learning English help students find better jobs.'",
          "options": [
            "Learning English helps students find better jobs.",
            "Learning English helping students find better jobs.",
            "Learn English helps students find better jobs.",
            "Learning English are helping students find better jobs."
          ],
          "answer": 0,
          "explain": "Chủ ngữ là danh động từ 'Learning English' luôn chia động từ số ít → 'helps'."
        },
        {
          "q": "Choose the best topic sentence for a paragraph about flashcards:",
          "options": [
            "Flashcards are paper.",
            "Using digital flashcards daily is one of the most effective ways to retain new vocabulary.",
            "I have 10 flashcards.",
            "Let's talk about words."
          ],
          "answer": 1,
          "explain": "Topic sentence chuẩn cần nêu rõ chủ đề + ý kiểm soát (controlling idea)."
        },
        {
          "q": "Choose the correct relative clause:",
          "options": [
            "The website which I use it daily is LinguaFlow.",
            "The website which I use daily is LinguaFlow.",
            "The website who I use daily is LinguaFlow.",
            "The website what I use daily is LinguaFlow."
          ],
          "answer": 1,
          "explain": "Không lặp lại tân ngữ 'it' khi đã có đại từ quan hệ 'which'."
        },
        {
          "q": "Choose the right register for an email to a lecturer:",
          "options": [
            "Hey teacher, send me the slides asap!",
            "Dear Ms. Bich, could you kindly share today's lecture slides?",
            "Yo Bich, I missed class.",
            "Give me slides please."
          ],
          "answer": 1,
          "explain": "Email gửi giảng viên cần lời chào trang trọng và câu hỏi lịch sự 'Could you kindly...'."
        },
        {
          "q": "Fix the error: 'I am very boring in this lecture.'",
          "options": [
            "I am very bored in this lecture.",
            "I am very bore in this lecture.",
            "I have very boring in this lecture.",
            "This lecture is very bored."
          ],
          "answer": 0,
          "explain": "Tính từ '-ed' (bored) chỉ cảm xúc của người; '-ing' (boring) chỉ tính chất sự vật."
        },
        {
          "q": "Choose the correct passive sentence:",
          "options": [
            "The assignment must submit before Friday.",
            "The assignment must be submitted before Friday.",
            "The assignment must submitted before Friday.",
            "The assignment must be submit before Friday."
          ],
          "answer": 1,
          "explain": "Bị động với động từ khuyết thiếu: 'must + be + V3/ed'."
        },
        {
          "q": "Which connector properly introduces a contrasting idea in a new sentence?",
          "options": [
            "However,",
            "Because,",
            "Moreover,",
            "For example,"
          ],
          "answer": 0,
          "explain": "'However,' (tuy nhiên) mở đầu câu mới mang ý tương phản."
        }
      ]
    },
    {
      "id": "qz-wr-b1-2",
      "skill": "Writing",
      "level": "B1",
      "durationMinutes": 12,
      "title": "Quiz Viết 4: Mạch lạc Đoạn văn, Từ nối & Email Công việc (B1)",
      "description": "10 câu luyện liên kết câu, chọn từ nối chính xác và viết email học thuật/công việc chuẩn B1.",
      "source": "Chuẩn British Council / B1 Preliminary • CEFR B1",
      "questions": [
        {
          "q": "Which sentence avoids a comma splice error?",
          "options": [
            "I practiced speaking daily, my confidence improved.",
            "I practiced speaking daily, and my confidence improved.",
            "I practiced speaking daily, however my confidence improved.",
            "I practiced speaking daily my confidence improved."
          ],
          "answer": 1,
          "explain": "Không nối 2 mệnh đề độc lập chỉ bằng dấu phẩy; cần thêm liên từ 'and' hoặc dùng dấu chấm/chấm phẩy."
        },
        {
          "q": "Choose the correct formal sign-off when you start with 'Dear Mr. Duc,':",
          "options": [
            "Yours sincerely,",
            "Lots of love,",
            "Cheers mate,",
            "XOXO,"
          ],
          "answer": 0,
          "explain": "Khi biết tên người nhận ('Dear Mr. Duc'), kết thư trang trọng chuẩn là 'Yours sincerely,'."
        },
        {
          "q": "Choose the correct sign-off when you start with 'Dear Hiring Manager,' (no name):",
          "options": [
            "Yours faithfully,",
            "See ya,",
            "Love,",
            "Bye,"
          ],
          "answer": 0,
          "explain": "Trong văn phong Anh-Anh trang trọng, không rõ tên người nhận dùng 'Yours faithfully,'."
        },
        {
          "q": "Which connector introduces a concrete illustration?",
          "options": [
            "For example,",
            "Nevertheless,",
            "Therefore,",
            "Otherwise,"
          ],
          "answer": 0,
          "explain": "'For example,' đưa ví dụ minh họa trực tiếp."
        },
        {
          "q": "Choose the sentence with parallel structure:",
          "options": [
            "She enjoys reading articles, writing summaries, and to practice speaking.",
            "She enjoys reading articles, writing summaries, and practicing speaking.",
            "She enjoys read articles, writing summaries, and speaking.",
            "She enjoys reading, write, and speak."
          ],
          "answer": 1,
          "explain": "Cấu trúc song song: cùng dạng V-ing ('reading..., writing..., and practicing...')."
        },
        {
          "q": "Fix the error: 'There are many informations on this website.'",
          "options": [
            "There is a lot of information on this website.",
            "There are many information on this website.",
            "There is many informations on this website.",
            "There are much informations on this website."
          ],
          "answer": 0,
          "explain": "'information' là danh từ không đếm được → không thêm 's', dùng 'is a lot of / much'."
        },
        {
          "q": "Which phrase smoothly begins a concluding paragraph?",
          "options": [
            "In conclusion,",
            "First of all,",
            "On the other hand,",
            "For instance,"
          ],
          "answer": 0,
          "explain": "'In conclusion,' báo hiệu đoạn kết bài rõ ràng."
        },
        {
          "q": "Choose the correct sentence:",
          "options": [
            "I suggested him to join the club.",
            "I suggested that he join the club.",
            "I suggested him joining the club.",
            "I suggest him join."
          ],
          "answer": 1,
          "explain": "Động từ 'suggest' không dùng 'suggest sb to do sth'; dùng 'suggest (that) S + V' hoặc 'suggest + V-ing'."
        },
        {
          "q": "Which sentence is more concise and academic?",
          "options": [
            "In my own personal opinion, I think that...",
            "In my view, online quizzes accelerate vocabulary retention.",
            "I myself personally believe that I think...",
            "Opinion of mine is..."
          ],
          "answer": 1,
          "explain": "Tránh lặp từ thừa ('my own personal opinion, I think')."
        },
        {
          "q": "Choose the correct conditional Type 2 sentence:",
          "options": [
            "If I have more free time, I would learn French.",
            "If I had more free time, I would learn French.",
            "If I had more free time, I will learn French.",
            "If I would have more time, I learn French."
          ],
          "answer": 1,
          "explain": "Điều kiện loại 2 (giả định hiện tại): If + S + V-ed, S + would + V."
        }
      ]
    },
    {
      "id": "qz-wr-b2-1",
      "skill": "Writing",
      "level": "B2",
      "durationMinutes": 14,
      "title": "Quiz Viết 5: Văn phong Học thuật & Cấu trúc Câu Phức (B2)",
      "description": "10 câu nâng cấp câu từ mức B1 lên B2 bằng danh từ hóa, mệnh đề quan hệ và văn phong khách quan.",
      "source": "Chuẩn IELTS Writing Task 2 • CEFR B2",
      "questions": [
        {
          "q": "Which sentence uses appropriate academic tone (avoiding informal contractions/slang)?",
          "options": [
            "Kids these days are super glued to phones.",
            "Adolescents today spend an increasing amount of time on mobile devices.",
            "Teens totally love their phones tons.",
            "Phones are crazy popular with kids."
          ],
          "answer": 1,
          "explain": "Thay từ suồng sã ('kids', 'super glued') bằng từ học thuật ('Adolescents', 'mobile devices')."
        },
        {
          "q": "Choose the correct non-defining relative clause:",
          "options": [
            "LinguaFlow, that was built for students, offers 4-skill exams.",
            "LinguaFlow, which was built for students, offers 4-skill exams.",
            "LinguaFlow which was built for students offers 4-skill exams.",
            "LinguaFlow, what was built for students, offers 4-skill exams."
          ],
          "answer": 1,
          "explain": "Trong mệnh đề quan hệ không xác định (có dấu phẩy), dùng 'which', tuyệt đối không dùng 'that'."
        },
        {
          "q": "Choose the sentence using participle clause correctly:",
          "options": [
            "Having completed the placement test, the student received a tailored plan.",
            "Having completed the placement test, a tailored plan was received.",
            "Completed the placement test, the student received a plan.",
            "Completing the test yesterday, a plan arrived."
          ],
          "answer": 0,
          "explain": "Chủ ngữ 2 vế phải đồng nhất ('the student' là người hoàn thành bài test — tránh lỗi dangling participle)."
        },
        {
          "q": "Upgrade 'a lot of people think' to formal B2 writing:",
          "options": [
            "It is widely believed that...",
            "Tons of folks think...",
            "Everybody thinks for sure...",
            "Lots of people saying..."
          ],
          "answer": 0,
          "explain": "'It is widely believed that...' chuẩn văn phong học thuật B2."
        },
        {
          "q": "Choose the correct sentence with 'not only... but also':",
          "options": [
            "Online tools not only save time but also personalize practice.",
            "Online tools not only save time and also personalize practice.",
            "Online tools not only saving time but also personalize practice.",
            "Online tools save not only time but personalize."
          ],
          "answer": 0,
          "explain": "Cấu trúc song song chuẩn: 'not only + V1 + but also + V2'."
        },
        {
          "q": "Which sentence correctly uses 'whereas' to compare?",
          "options": [
            "Whereas print books are static, digital platforms offer instant audio.",
            "Whereas print books are static. Digital platforms offer audio.",
            "Print books are static, whereas.",
            "Whereas of print books, digital platforms..."
          ],
          "answer": 0,
          "explain": "'Whereas' nối 2 mệnh đề tương phản trong cùng 1 câu phức."
        },
        {
          "q": "Choose the correct Conditional Type 3 sentence:",
          "options": [
            "If we tested the app earlier, we wouldn't have found bugs.",
            "If we had tested the app earlier, we would have fixed the bugs in time.",
            "If we would have tested earlier, we fixed the bugs.",
            "If we have tested earlier, we would fix it."
          ],
          "answer": 1,
          "explain": "Điều kiện loại 3 (trái quá khứ): If + had + V3, S + would have + V3."
        },
        {
          "q": "Which verb is more precise than 'make' in 'make a problem worse'?",
          "options": [
            "Exacerbate",
            "Build",
            "Cook",
            "Draw"
          ],
          "answer": 0,
          "explain": "'exacerbate a problem' = làm trầm trọng thêm vấn đề (từ vựng ăn điểm B2-C1)."
        },
        {
          "q": "Choose the sentence with accurate punctuation around 'however':",
          "options": [
            "Remote work boosts flexibility; however, it can weaken team bonds.",
            "Remote work boosts flexibility, however, it can weaken team bonds.",
            "Remote work boosts flexibility however it can weaken team bonds.",
            "Remote work boosts flexibility; however it can weaken."
          ],
          "answer": 0,
          "explain": "Dùng dấu chấm phẩy trước 'however' và dấu phẩy ngay sau 'however' khi nối 2 mệnh đề độc lập."
        },
        {
          "q": "Which thesis statement directly answers 'To what extent do you agree?'",
          "options": [
            "There are many opinions about this topic.",
            "I largely agree that integrating digital literacy into university majors better prepares graduates for modern careers.",
            "This essay will talk about computers.",
            "People agree and disagree."
          ],
          "answer": 1,
          "explain": "Thesis statement chuẩn nêu rõ mức độ đồng ý ('largely agree') và định hướng luận điểm."
        }
      ]
    },
    {
      "id": "qz-wr-b2-2",
      "skill": "Writing",
      "level": "B2",
      "durationMinutes": 14,
      "title": "Quiz Viết 6: Cover Letter, Báo cáo & Tính Gọn súc tích (B2)",
      "description": "10 câu luyện viết thư xin thực tập, báo cáo ngắn và loại bỏ diễn đạt rườm rà chuẩn B2.",
      "source": "Chuẩn Cambridge B2 Business • CEFR B2",
      "questions": [
        {
          "q": "Which opening is strongest for a Cover Letter?",
          "options": [
            "I want a job at your company.",
            "I am writing to apply for the Frontend Developer Intern position advertised on your careers portal.",
            "Hi guys, please hire me.",
            "Here is my CV, read it."
          ],
          "answer": 1,
          "explain": "Mở thư chuyên nghiệp nêu rõ vị trí ứng tuyển và nguồn thông tin."
        },
        {
          "q": "Which bullet point best shows impact on a CV/Cover Letter?",
          "options": [
            "Did some website stuff.",
            "Redesigned the 4-skill quiz layout, improving mobile readability across 47 pages.",
            "Was responsible for looking at HTML.",
            "Helped team sometimes."
          ],
          "answer": 1,
          "explain": "Dùng động từ hành động mạnh ('Redesigned') kèm kết quả cụ thể."
        },
        {
          "q": "Choose the concise rewrite of 'due to the fact that':",
          "options": [
            "because",
            "in spite of",
            "although",
            "whereas"
          ],
          "answer": 0,
          "explain": "'because' ngắn gọn và trực diện hơn 'due to the fact that'."
        },
        {
          "q": "Choose the correct preposition: 'I am eager to contribute ___ your engineering team.'",
          "options": [
            "for",
            "to",
            "with",
            "at"
          ],
          "answer": 1,
          "explain": "Cấu trúc chuẩn: 'contribute to + N/V-ing'."
        },
        {
          "q": "In a formal report, which heading best introduces suggested actions?",
          "options": [
            "Stuff To Do",
            "Recommendations",
            "My Wishes",
            "Random Ideas"
          ],
          "answer": 1,
          "explain": "'Recommendations' là tiêu đề mục chuẩn trong báo cáo học thuật/doanh nghiệp."
        },
        {
          "q": "Choose the correct sentence:",
          "options": [
            "Thank you for considering my application.",
            "Thank you for consider my application.",
            "Thanks to consider my application.",
            "Thank you for considered my application."
          ],
          "answer": 0,
          "explain": "Sau giới từ 'for' dùng V-ing: 'Thank you for considering...'."
        },
        {
          "q": "Which transition best links a problem to a proposed solution?",
          "options": [
            "To address this limitation,",
            "In addition to lunch,",
            "Similarly,",
            "Once upon a time,"
          ],
          "answer": 0,
          "explain": "'To address this limitation,' dẫn thẳng từ thực trạng sang giải pháp."
        },
        {
          "q": "Fix the error: 'The survey results shows a clear rise in mobile learning.'",
          "options": [
            "The survey results show a clear rise in mobile learning.",
            "The survey results showing a clear rise.",
            "The survey result show a clear rise.",
            "The survey results is showing a rise."
          ],
          "answer": 0,
          "explain": "Chủ ngữ số nhiều 'results' đi với động từ số nhiều 'show'."
        },
        {
          "q": "Which sentence uses passive voice appropriately in a formal report?",
          "options": [
            "We interviewed 120 students last week.",
            "A total of 120 students were surveyed to evaluate platform usability.",
            "Someone asked 120 kids.",
            "120 students asked us."
          ],
          "answer": 1,
          "explain": "Bị động khách quan ('were surveyed') rất phù hợp cho báo cáo nghiên cứu."
        },
        {
          "q": "Which phrase smoothly introduces expected benefits in a proposal?",
          "options": [
            "Implementing these upgrades would substantially enhance...",
            "If you do this it is nice...",
            "This is good because good...",
            "Maybe it helps a bit..."
          ],
          "answer": 0,
          "explain": "Dùng 'would + adv + V' thể hiện dự báo tác động lịch sự và chuyên nghiệp."
        }
      ]
    },
    {
      "id": "qz-wr-c1-1",
      "skill": "Writing",
      "level": "C1",
      "durationMinutes": 15,
      "title": "Quiz Viết 7: Đảo ngữ, Danh từ hóa & Lập luận Học thuật (C1)",
      "description": "10 câu làm chủ cấu trúc đảo ngữ, danh từ hóa (nominalization) và độ chính xác từ vựng mức C1.",
      "source": "Chuẩn Cambridge C1 Advanced / IELTS 7.5+ • CEFR C1",
      "questions": [
        {
          "q": "Choose the grammatically accurate inversion:",
          "options": [
            "Only by investing in infrastructure cities can reduce waste.",
            "Only by investing in infrastructure can cities reduce waste.",
            "Only by investing in infrastructure reduce cities waste.",
            "Only investing in infrastructure can reduce cities waste."
          ],
          "answer": 1,
          "explain": "Sau 'Only by + V-ing' đặt ở đầu câu, mệnh đề chính phải đảo ngữ: 'can cities reduce'."
        },
        {
          "q": "Which sentence demonstrates effective nominalization (C1 academic style)?",
          "options": [
            "Because cities grew fast, plastic waste increased a lot.",
            "Rapid urbanization has accelerated the proliferation of single-use plastics.",
            "Cities got big so trash got big.",
            "When cities grow, plastics grow too."
          ],
          "answer": 1,
          "explain": "Danh từ hóa ('Rapid urbanization', 'the proliferation of...') tạo văn phong học thuật cô đọng chuẩn C1."
        },
        {
          "q": "Choose the correct sentence using 'Were... to':",
          "options": [
            "Were municipalities to subsidize refill stations, plastic consumption would decline.",
            "Were municipalities subsidize refill stations, plastic would decline.",
            "If were municipalities to subsidize, plastic declines.",
            "Were municipalities subsidized, plastic will decline."
          ],
          "answer": 0,
          "explain": "Đảo ngữ điều kiện loại 2 trang trọng: 'Were + S + to-V, S + would + V'."
        },
        {
          "q": "Choose the precise collocation:",
          "options": [
            "Impose stringent regulations",
            "Put heavy rules",
            "Do strict laws",
            "Make strong regulations hard"
          ],
          "answer": 0,
          "explain": "Collocation chuẩn C1: 'impose stringent regulations' (ban hành quy định nghiêm ngặt)."
        },
        {
          "q": "Choose the accurate sentence with 'little':",
          "options": [
            "Little did policymakers anticipate the scale of digital fatigue.",
            "Little policymakers anticipated the scale of digital fatigue.",
            "Little did policymakers anticipated the scale.",
            "Did little policymakers anticipate the scale."
          ],
          "answer": 0,
          "explain": "Đảo ngữ sau trạng từ phủ định 'Little': 'Little + did + S + V nguyên thể'."
        },
        {
          "q": "Which phrase introduces a counterargument gracefully before refuting it?",
          "options": [
            "Admittedly, critics contend that...; yet this overlooks...",
            "Critics are wrong because...",
            "Some people say silly things...",
            "Forget what critics say..."
          ],
          "answer": 0,
          "explain": "'Admittedly, ...; yet this overlooks...' thể hiện tư duy phản biện sắc bén C1."
        },
        {
          "q": "Choose the correct preposition: 'The outcome is contingent ___ sustained funding.'",
          "options": [
            "in",
            "on / upon",
            "with",
            "for"
          ],
          "answer": 1,
          "explain": "'be contingent on/upon' = phụ thuộc vào điều kiện gì."
        },
        {
          "q": "Which sentence avoids wordiness while keeping C1 precision?",
          "options": [
            "The policy is fundamentally viable provided adequate oversight exists.",
            "The policy is basically kind of workable in the event that there is enough oversight.",
            "The policy can work if there is oversight that is enough.",
            "It is a workable policy when enough oversight happens."
          ],
          "answer": 0,
          "explain": "Câu đầu ngắn gọn, chính xác và đạt sắc thái học thuật C1."
        },
        {
          "q": "Choose the accurate use of 'whereby':",
          "options": [
            "A leasing model whereby manufacturers retain ownership encourages durability.",
            "A leasing model whereby retains ownership.",
            "Whereby manufacturers retain ownership, a leasing model.",
            "A leasing model whereby it retains."
          ],
          "answer": 0,
          "explain": "'whereby' (= theo đó / nhờ đó) nối mệnh đề giải thích cơ chế hoạt động."
        },
        {
          "q": "Which concluding sentence leaves the strongest academic impression?",
          "options": [
            "In sum, aligning economic incentives with modern infrastructure offers the most durable path toward urban sustainability.",
            "In conclusion, plastic is bad and we should stop.",
            "So that is why cities need to recycle more.",
            "Thank you for reading my essay about cities."
          ],
          "answer": 0,
          "explain": "Chốt lại bằng tổng hợp chiến lược, tránh sáo rỗng hay cảm ơn người đọc trong bài luận."
        }
      ]
    },
    {
      "id": "qz-wr-c1-2",
      "skill": "Writing",
      "level": "C1",
      "durationMinutes": 15,
      "title": "Quiz Viết 8: Biên tập, Liên kết Mạch văn & Chính xác Ngữ nghĩa (C1)",
      "description": "10 câu rèn kỹ năng biên tập bài viết C1: chọn từ đồng nghĩa đúng ngữ cảnh, giảm lặp và giữ nhất quán lập luận.",
      "source": "Chuẩn Cambridge CAE / Academic Writing • CEFR C1",
      "questions": [
        {
          "q": "Choose the correct word: 'The policy had an ___ effect on small businesses.'",
          "options": [
            "adverse",
            "averse",
            "diverse",
            "reverse"
          ],
          "answer": 0,
          "explain": "'adverse effect' = tác động bất lợi (khác với 'averse to' = ngại/không thích)."
        },
        {
          "q": "Choose the correct word: 'Digital tools should ___ rather than replace classroom mentorship.'",
          "options": [
            "compliment",
            "complement",
            "implement",
            "supplementing"
          ],
          "answer": 1,
          "explain": "'complement' = bổ sung hoàn thiện cho nhau (khác với 'compliment' = khen ngợi)."
        },
        {
          "q": "Which sentence uses 'notwithstanding' accurately?",
          "options": [
            "Notwithstanding early technical hurdles, the platform achieved 92% retention.",
            "Notwithstanding of early hurdles, it succeeded.",
            "It succeeded notwithstanding that early hurdles.",
            "Notwithstanding it was hard, it succeeded."
          ],
          "answer": 0,
          "explain": "'Notwithstanding + N/NP' (không có 'of') = mặc dù / bất chấp."
        },
        {
          "q": "Which cohesive device best links a general claim to a sharper specification?",
          "options": [
            "More specifically,",
            "On the contrary,",
            "Meanwhile,",
            "Otherwise,"
          ],
          "answer": 0,
          "explain": "'More specifically,' thu hẹp từ ý khái quát sang chi tiết cụ thể."
        },
        {
          "q": "Fix the subtle modifier error: 'Designed for mobile screens, students can review flashcards anywhere.'",
          "options": [
            "Designed for mobile screens, the app lets students review flashcards anywhere.",
            "Designed for mobile screens, flashcards can be reviewed by students anywhere.",
            "Designing for mobile screens, students review flashcards.",
            "Both A and B are grammatically sound."
          ],
          "answer": 3,
          "explain": "Cả A ('the app') và B ('flashcards') đều khớp chủ ngữ với phân từ 'Designed for mobile screens'."
        },
        {
          "q": "Choose the strongest academic verb for 'show clearly':",
          "options": [
            "Demonstrate / underscore",
            "Show up",
            "Look at",
            "Say out"
          ],
          "answer": 0,
          "explain": "'demonstrate' / 'underscore' (nhấn mạnh/chứng minh rõ) là động từ học thuật chuẩn C1."
        },
        {
          "q": "Which sentence avoids faulty comparison?",
          "options": [
            "The retention rate of microlearning is higher than traditional lectures.",
            "The retention rate of microlearning is higher than that of traditional lectures.",
            "Microlearning retention is higher than lectures.",
            "Retention of microlearning beats traditional."
          ],
          "answer": 1,
          "explain": "So sánh cùng đối tượng: 'the retention rate ... than THAT of traditional lectures'."
        },
        {
          "q": "Choose the correct word: 'Educators must ___ credible research from sensational headlines.'",
          "options": [
            "discern",
            "concern",
            "consent",
            "descend"
          ],
          "answer": 0,
          "explain": "'discern A from B' = phân biệt sáng suốt A với B."
        },
        {
          "q": "Which punctuation mark cleanly introduces an explanatory list after a complete independent clause?",
          "options": [
            "A colon (:)",
            "A semicolon (;)",
            "A hyphen (-)",
            "A question mark (?)"
          ],
          "answer": 0,
          "explain": "Dấu hai chấm (:) đứng sau mệnh đề độc lập để mở ra danh sách giải thích."
        },
        {
          "q": "What makes a C1 Proposal stand out from a B1 Essay?",
          "options": [
            "Using slang and emojis",
            "Clear section headings, audience awareness, objective analysis, and actionable recommendations",
            "Writing one giant paragraph without breaks",
            "Repeating the prompt word for word"
          ],
          "answer": 1,
          "explain": "Proposal chuẩn C1 nổi bật ở cấu trúc mục rõ ràng, đúng đối tượng đọc và giải pháp khả thi."
        }
      ]
    }
  ]
};
