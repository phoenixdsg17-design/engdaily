/*
 * ĐỀ LUYỆN VIẾT
 * { id, level, title, prompt (tiếng Việt), promptEn, hints:[từ gợi ý], min: số từ tối thiểu, sample: bài mẫu, checklist:[...] }
 */
App.content.writing.push(
  {
    id: 'w-a1-intro', level: 'A1', title: 'Giới thiệu bản thân',
    prompt: 'Viết 4–6 câu giới thiệu: tên, quê, nghề nghiệp, gia đình, sở thích.',
    promptEn: 'Introduce yourself: your name, hometown, job, family and hobbies.',
    hints: ['My name is', 'I am from', 'I am a', 'I have', 'I like', 'every day'],
    min: 30,
    sample: 'My name is Phuong. I am from Hanoi. I am an office worker. I have a small family: my husband and one daughter. I like reading books and drinking coffee. I study English every day because I want a better job.',
    checklist: ['Mỗi câu có chủ ngữ và động từ', 'Dùng đúng am / is / are', 'Dùng a / an trước nghề nghiệp', 'He / She + động từ thêm -s']
  },
  {
    id: 'w-a1-day', level: 'A1', title: 'Một ngày của tôi',
    prompt: 'Kể về một ngày bình thường của bạn từ sáng đến tối.',
    promptEn: 'Describe a normal day in your life.',
    hints: ['get up', 'have breakfast', 'go to work', 'at', 'usually', 'in the evening'],
    min: 40,
    sample: 'I usually get up at six o\'clock. I have breakfast with my family. Then I go to work by motorbike. I start work at eight. I have lunch with my colleagues at noon. I go home at five thirty. In the evening, I cook dinner and watch TV. I go to bed at eleven.',
    checklist: ['Dùng thì hiện tại đơn', 'Dùng giới từ at + giờ, in + buổi', 'Có trạng từ tần suất (always, usually, sometimes)']
  },
  {
    id: 'w-a2-weekend', level: 'A2', title: 'Cuối tuần vừa rồi',
    prompt: 'Kể lại cuối tuần trước bạn đã làm gì (dùng thì quá khứ).',
    promptEn: 'What did you do last weekend?',
    hints: ['last weekend', 'went', 'visited', 'had', 'bought', 'it was'],
    min: 50,
    sample: 'Last weekend I visited my parents in Nam Dinh. On Saturday morning, I went there by bus. My mother cooked a big lunch for us. In the afternoon, we went to the market and I bought some fruit. On Sunday, I watched a film with my sister. It was a relaxing weekend, and I felt happy.',
    checklist: ['Động từ chia ở quá khứ (-ed hoặc bất quy tắc)', 'Có từ chỉ thời gian (on Saturday, in the afternoon)', 'Kết bài bằng cảm nhận']
  },
  {
    id: 'w-a2-email-leave', level: 'A2', title: 'Email xin nghỉ phép',
    prompt: 'Viết email ngắn cho quản lý xin nghỉ 1 ngày, nêu lý do và người hỗ trợ công việc.',
    promptEn: 'Write a short email to your manager asking for one day off.',
    hints: ['Dear', 'I would like to ask for', 'because', 'will take care of', 'Thank you', 'Best regards'],
    min: 50,
    sample: 'Dear Ms. Anna,\nI would like to ask for a day off on Friday, 20 December, because I have to take my son to the hospital for a check-up. I have finished the weekly report, and Tom will take care of any urgent emails. Thank you for your understanding.\nBest regards,\nMinh',
    checklist: ['Có lời chào (Dear...) và lời kết (Best regards)', 'Nêu ngày nghỉ và lý do', 'Nói rõ ai hỗ trợ công việc', 'Giọng văn lịch sự (would like)']
  },
  {
    id: 'w-b1-experience', level: 'B1', title: 'Kinh nghiệm làm việc',
    prompt: 'Mô tả công việc hiện tại / gần nhất: nhiệm vụ, kinh nghiệm, một thành tích bạn tự hào.',
    promptEn: 'Describe your current job, your responsibilities and one achievement.',
    hints: ['I have worked as', 'for ... years', 'I am responsible for', 'I have learned', 'one of my achievements'],
    min: 70,
    sample: 'I have worked as an accountant at a trading company for four years. I am responsible for preparing monthly financial reports and checking invoices. I have learned how to use several accounting programs and how to work under pressure. One of my biggest achievements was reducing the time to close the monthly accounts from ten days to six by creating a new checklist. In the future, I would like to become a finance manager.',
    checklist: ['Dùng hiện tại hoàn thành cho kinh nghiệm (have worked)', 'Dùng for / since đúng', 'responsible for + V-ing', 'Có ví dụ cụ thể kèm con số']
  },
  {
    id: 'w-b1-complaint', level: 'B1', title: 'Email phản hồi khiếu nại',
    prompt: 'Một khách hàng phàn nàn giao hàng trễ. Viết email xin lỗi, giải thích và đưa ra giải pháp.',
    promptEn: 'Reply to a customer complaint about a late delivery.',
    hints: ['Thank you for contacting us', 'We apologize for', 'This was due to', 'As a gesture of goodwill', 'Please do not hesitate to'],
    min: 70,
    sample: 'Dear Mr. Smith,\nThank you for contacting us, and we sincerely apologize for the late delivery of your order. This was due to an unexpected problem at our warehouse. Your order was shipped this morning and will arrive tomorrow. As a gesture of goodwill, we would like to offer you a 10% discount on your next purchase. Please do not hesitate to contact me if you have any questions.\nKind regards,\nLan',
    checklist: ['Cảm ơn và xin lỗi ngay đầu thư', 'Giải thích nguyên nhân ngắn gọn', 'Đưa giải pháp và bồi thường', 'Kết thư lịch sự']
  },
  {
    id: 'w-b2-opinion', level: 'B2', title: 'Ý kiến: làm việc từ xa',
    prompt: 'Bạn nghĩ gì về làm việc từ xa? Nêu ưu điểm, nhược điểm và quan điểm của bạn.',
    promptEn: 'Is working from home better than working in an office? Give your opinion.',
    hints: ['In my opinion', 'On the one hand', 'On the other hand', 'However', 'For example', 'To sum up'],
    min: 120,
    sample: 'Working from home has become very popular in recent years. On the one hand, it saves employees a lot of time because they do not have to commute. It also allows them to organize their day more flexibly, which can increase productivity. On the other hand, working remotely can make people feel isolated, and it is sometimes harder to solve problems quickly without face-to-face communication. For example, new staff may find it difficult to learn from experienced colleagues. In my opinion, a hybrid model is the best solution: employees could work from home two or three days a week and come to the office for meetings and teamwork. To sum up, remote work has clear benefits, but it should be balanced with regular contact in the office.',
    checklist: ['Có mở bài, thân bài (ưu / nhược), kết luận', 'Dùng từ nối (however, on the other hand...)', 'Có ví dụ minh hoạ', 'Nêu rõ quan điểm cá nhân']
  },
  {
    id: 'w-c1-report', level: 'C1', title: 'Báo cáo đề xuất',
    prompt: 'Viết đoạn báo cáo đề xuất công ty đầu tư vào đào tạo tiếng Anh cho nhân viên. Dùng ngôn ngữ trang trọng và rào đón.',
    promptEn: 'Write a short proposal recommending English training for staff.',
    hints: ['The purpose of this report is', 'It appears that', 'Furthermore', 'Consequently', 'It is therefore recommended that'],
    min: 150,
    sample: 'The purpose of this report is to assess whether the company should invest in English training for its employees. According to a recent internal survey, it appears that nearly 60% of staff lack the confidence to communicate with international clients. Consequently, several potential deals have arguably been delayed or lost. Furthermore, as the company plans to expand into Southeast Asian markets, the demand for strong English skills is likely to increase significantly. A blended programme, combining online learning with weekly workshops, would be relatively cost-effective and could be tailored to each department. Nevertheless, its success would depend to some extent on management support and regular progress assessments. It is therefore recommended that a six-month pilot programme be launched in the sales and customer service departments, with results reviewed before a company-wide rollout.',
    checklist: ['Câu mở đầu nêu mục đích báo cáo', 'Có số liệu / bằng chứng', 'Dùng hedging (appears, arguably, to some extent)', 'Kết thúc bằng khuyến nghị cụ thể']
  }
);
