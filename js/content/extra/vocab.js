/* TỪ VỰNG — mỗi bộ (deck) là một chủ đề.
   Thêm bộ mới: copy một khối { id, title, level, words:[...] } và đổi nội dung.
   id của từ phải KHÔNG đổi sau khi đã học (tiến độ ôn tập lưu theo id).
   Trường: w = từ, ipa = phiên âm, pos = từ loại, vi = nghĩa, ex = câu ví dụ, exVi = dịch câu ví dụ. */
EA.add('vocab', [
  { id: 'daily', title: 'Đời sống hằng ngày', level: 'A1', words: [
    { id: 'd1', w: 'wake up', ipa: '/weɪk ʌp/', pos: 'v', vi: 'thức dậy', ex: 'I wake up at six every morning.', exVi: 'Tôi thức dậy lúc 6 giờ mỗi sáng.' },
    { id: 'd2', w: 'breakfast', ipa: '/ˈbrekfəst/', pos: 'n', vi: 'bữa sáng', ex: 'I usually have bread for breakfast.', exVi: 'Tôi thường ăn bánh mì vào bữa sáng.' },
    { id: 'd3', w: 'commute', ipa: '/kəˈmjuːt/', pos: 'v', vi: 'đi lại (từ nhà đến chỗ làm)', ex: 'I commute to work by motorbike.', exVi: 'Tôi đi làm bằng xe máy.' },
    { id: 'd4', w: 'grocery', ipa: '/ˈɡroʊsəri/', pos: 'n', vi: 'thực phẩm, tạp hoá', ex: 'I buy groceries on Sunday.', exVi: 'Tôi mua đồ tạp hoá vào Chủ nhật.' },
    { id: 'd5', w: 'neighbor', ipa: '/ˈneɪbər/', pos: 'n', vi: 'hàng xóm', ex: 'My neighbor is very friendly.', exVi: 'Hàng xóm của tôi rất thân thiện.' },
    { id: 'd6', w: 'tired', ipa: '/taɪərd/', pos: 'adj', vi: 'mệt', ex: 'I feel tired after a long day.', exVi: 'Tôi thấy mệt sau một ngày dài.' },
    { id: 'd7', w: 'weekend', ipa: '/ˈwiːkend/', pos: 'n', vi: 'cuối tuần', ex: 'What do you do on the weekend?', exVi: 'Bạn làm gì vào cuối tuần?' },
    { id: 'd8', w: 'cook', ipa: '/kʊk/', pos: 'v', vi: 'nấu ăn', ex: 'My mother cooks dinner for us.', exVi: 'Mẹ tôi nấu bữa tối cho chúng tôi.' },
    { id: 'd9', w: 'appointment', ipa: '/əˈpɔɪntmənt/', pos: 'n', vi: 'cuộc hẹn', ex: 'I have a doctor\'s appointment at 3 pm.', exVi: 'Tôi có hẹn bác sĩ lúc 3 giờ chiều.' },
    { id: 'd10', w: 'healthy', ipa: '/ˈhelθi/', pos: 'adj', vi: 'khoẻ mạnh, lành mạnh', ex: 'Vegetables are healthy food.', exVi: 'Rau là thực phẩm lành mạnh.' },
    { id: 'd11', w: 'busy', ipa: '/ˈbɪzi/', pos: 'adj', vi: 'bận rộn', ex: 'I am busy this afternoon.', exVi: 'Chiều nay tôi bận.' },
    { id: 'd12', w: 'borrow', ipa: '/ˈbɑːroʊ/', pos: 'v', vi: 'mượn', ex: 'Can I borrow your pen?', exVi: 'Tôi mượn bút của bạn được không?' }
  ]},
  { id: 'office', title: 'Công sở', level: 'A2', words: [
    { id: 'o1', w: 'colleague', ipa: '/ˈkɑːliːɡ/', pos: 'n', vi: 'đồng nghiệp', ex: 'My colleagues helped me finish the report.', exVi: 'Đồng nghiệp đã giúp tôi hoàn thành báo cáo.' },
    { id: 'o2', w: 'deadline', ipa: '/ˈdedlaɪn/', pos: 'n', vi: 'hạn chót', ex: 'The deadline for this project is Friday.', exVi: 'Hạn chót của dự án này là thứ Sáu.' },
    { id: 'o3', w: 'schedule', ipa: '/ˈskedʒuːl/', pos: 'n/v', vi: 'lịch trình; lên lịch', ex: 'Let\'s schedule a meeting for Monday.', exVi: 'Hãy lên lịch họp vào thứ Hai.' },
    { id: 'o4', w: 'attach', ipa: '/əˈtætʃ/', pos: 'v', vi: 'đính kèm', ex: 'I have attached the file to this email.', exVi: 'Tôi đã đính kèm tệp vào email này.' },
    { id: 'o5', w: 'manager', ipa: '/ˈmænɪdʒər/', pos: 'n', vi: 'quản lý', ex: 'I need to ask my manager first.', exVi: 'Tôi cần hỏi quản lý trước.' },
    { id: 'o6', w: 'task', ipa: '/tæsk/', pos: 'n', vi: 'nhiệm vụ, đầu việc', ex: 'I have three tasks to finish today.', exVi: 'Hôm nay tôi có ba việc cần xong.' },
    { id: 'o7', w: 'remind', ipa: '/rɪˈmaɪnd/', pos: 'v', vi: 'nhắc nhở', ex: 'Please remind me about the meeting.', exVi: 'Làm ơn nhắc tôi về cuộc họp.' },
    { id: 'o8', w: 'available', ipa: '/əˈveɪləbl/', pos: 'adj', vi: 'rảnh, sẵn có', ex: 'Are you available at 10 am tomorrow?', exVi: 'Bạn có rảnh lúc 10 giờ sáng mai không?' },
    { id: 'o9', w: 'confirm', ipa: '/kənˈfɜːrm/', pos: 'v', vi: 'xác nhận', ex: 'Could you confirm the time, please?', exVi: 'Bạn xác nhận giúp thời gian được không?' },
    { id: 'o10', w: 'update', ipa: '/ˈʌpdeɪt/', pos: 'n/v', vi: 'cập nhật', ex: 'I will send you an update this afternoon.', exVi: 'Chiều nay tôi sẽ gửi bạn cập nhật.' },
    { id: 'o11', w: 'responsible', ipa: '/rɪˈspɑːnsəbl/', pos: 'adj', vi: 'chịu trách nhiệm', ex: 'She is responsible for the sales team.', exVi: 'Cô ấy phụ trách đội bán hàng.' },
    { id: 'o12', w: 'feedback', ipa: '/ˈfiːdbæk/', pos: 'n', vi: 'góp ý, phản hồi', ex: 'Thank you for your feedback.', exVi: 'Cảm ơn góp ý của bạn.' }
  ]},
  { id: 'meeting', title: 'Họp và thuyết trình', level: 'B1', words: [
    { id: 'm1', w: 'agenda', ipa: '/əˈdʒendə/', pos: 'n', vi: 'chương trình họp', ex: 'The first item on the agenda is the budget.', exVi: 'Mục đầu tiên trong chương trình họp là ngân sách.' },
    { id: 'm2', w: 'propose', ipa: '/prəˈpoʊz/', pos: 'v', vi: 'đề xuất', ex: 'I propose that we start the project in May.', exVi: 'Tôi đề xuất chúng ta bắt đầu dự án vào tháng Năm.' },
    { id: 'm3', w: 'clarify', ipa: '/ˈklærəfaɪ/', pos: 'v', vi: 'làm rõ', ex: 'Could you clarify what you mean?', exVi: 'Bạn làm rõ ý của bạn được không?' },
    { id: 'm4', w: 'agree', ipa: '/əˈɡriː/', pos: 'v', vi: 'đồng ý', ex: 'I agree with you on this point.', exVi: 'Tôi đồng ý với bạn ở điểm này.' },
    { id: 'm5', w: 'concern', ipa: '/kənˈsɜːrn/', pos: 'n', vi: 'mối lo ngại', ex: 'My main concern is the cost.', exVi: 'Mối lo chính của tôi là chi phí.' },
    { id: 'm6', w: 'summarize', ipa: '/ˈsʌməraɪz/', pos: 'v', vi: 'tóm tắt', ex: 'Let me summarize the main points.', exVi: 'Để tôi tóm tắt các ý chính.' },
    { id: 'm7', w: 'follow up', ipa: '/ˈfɑːloʊ ʌp/', pos: 'v', vi: 'theo dõi, liên hệ lại', ex: 'I will follow up with the client next week.', exVi: 'Tuần sau tôi sẽ liên hệ lại khách hàng.' },
    { id: 'm8', w: 'goal', ipa: '/ɡoʊl/', pos: 'n', vi: 'mục tiêu', ex: 'Our goal is to increase sales by ten percent.', exVi: 'Mục tiêu của chúng ta là tăng doanh số 10%.' },
    { id: 'm9', w: 'solution', ipa: '/səˈluːʃn/', pos: 'n', vi: 'giải pháp', ex: 'We need to find a better solution.', exVi: 'Chúng ta cần tìm giải pháp tốt hơn.' },
    { id: 'm10', w: 'priority', ipa: '/praɪˈɔːrəti/', pos: 'n', vi: 'ưu tiên', ex: 'Customer safety is our top priority.', exVi: 'An toàn khách hàng là ưu tiên hàng đầu.' },
    { id: 'm11', w: 'estimate', ipa: '/ˈestɪmeɪt/', pos: 'v/n', vi: 'ước tính', ex: 'We estimate the project will take three months.', exVi: 'Chúng tôi ước tính dự án mất ba tháng.' },
    { id: 'm12', w: 'outcome', ipa: '/ˈaʊtkʌm/', pos: 'n', vi: 'kết quả', ex: 'We are happy with the outcome of the meeting.', exVi: 'Chúng tôi hài lòng với kết quả cuộc họp.' }
  ]},
  { id: 'career', title: 'Sự nghiệp và thăng tiến', level: 'B2', words: [
    { id: 'c1', w: 'promotion', ipa: '/prəˈmoʊʃn/', pos: 'n', vi: 'sự thăng chức', ex: 'She got a promotion after two years.', exVi: 'Cô ấy được thăng chức sau hai năm.' },
    { id: 'c2', w: 'negotiate', ipa: '/nɪˈɡoʊʃieɪt/', pos: 'v', vi: 'đàm phán', ex: 'He negotiated a higher salary.', exVi: 'Anh ấy đã đàm phán mức lương cao hơn.' },
    { id: 'c3', w: 'achievement', ipa: '/əˈtʃiːvmənt/', pos: 'n', vi: 'thành tựu', ex: 'Leading this project was my biggest achievement.', exVi: 'Dẫn dắt dự án này là thành tựu lớn nhất của tôi.' },
    { id: 'c4', w: 'initiative', ipa: '/ɪˈnɪʃətɪv/', pos: 'n', vi: 'sự chủ động; sáng kiến', ex: 'Managers value employees who take initiative.', exVi: 'Quản lý đánh giá cao nhân viên chủ động.' },
    { id: 'c5', w: 'expertise', ipa: '/ˌekspɜːrˈtiːz/', pos: 'n', vi: 'chuyên môn', ex: 'We need someone with expertise in finance.', exVi: 'Chúng tôi cần người có chuyên môn tài chính.' },
    { id: 'c6', w: 'accomplish', ipa: '/əˈkɑːmplɪʃ/', pos: 'v', vi: 'hoàn thành, đạt được', ex: 'We accomplished all our goals this quarter.', exVi: 'Quý này chúng tôi đạt mọi mục tiêu.' },
    { id: 'c7', w: 'reliable', ipa: '/rɪˈlaɪəbl/', pos: 'adj', vi: 'đáng tin cậy', ex: 'He is a reliable team member.', exVi: 'Anh ấy là thành viên đáng tin cậy.' },
    { id: 'c8', w: 'challenge', ipa: '/ˈtʃælɪndʒ/', pos: 'n', vi: 'thử thách', ex: 'Learning English is a challenge, but I enjoy it.', exVi: 'Học tiếng Anh là thử thách nhưng tôi thích.' },
    { id: 'c9', w: 'mentor', ipa: '/ˈmentɔːr/', pos: 'n', vi: 'người hướng dẫn, cố vấn', ex: 'My mentor gave me great career advice.', exVi: 'Người cố vấn cho tôi lời khuyên sự nghiệp rất hay.' },
    { id: 'c10', w: 'leverage', ipa: '/ˈlevərɪdʒ/', pos: 'v', vi: 'tận dụng', ex: 'We can leverage our experience in Asia.', exVi: 'Chúng ta có thể tận dụng kinh nghiệm ở châu Á.' },
    { id: 'c11', w: 'commitment', ipa: '/kəˈmɪtmənt/', pos: 'n', vi: 'sự cam kết, tận tâm', ex: 'Thank you for your commitment to the team.', exVi: 'Cảm ơn sự tận tâm của bạn với đội.' },
    { id: 'c12', w: 'adapt', ipa: '/əˈdæpt/', pos: 'v', vi: 'thích nghi', ex: 'Good leaders adapt quickly to change.', exVi: 'Người lãnh đạo giỏi thích nghi nhanh với thay đổi.' }
  ]},
  { id: 'advanced', title: 'Diễn đạt nâng cao', level: 'C1', words: [
    { id: 'a1', w: 'nuance', ipa: '/ˈnuːɑːns/', pos: 'n', vi: 'sắc thái', ex: 'It takes time to understand the nuances of a language.', exVi: 'Cần thời gian để hiểu sắc thái của một ngôn ngữ.' },
    { id: 'a2', w: 'mitigate', ipa: '/ˈmɪtɪɡeɪt/', pos: 'v', vi: 'giảm nhẹ', ex: 'We took steps to mitigate the risk.', exVi: 'Chúng tôi đã có biện pháp giảm rủi ro.' },
    { id: 'a3', w: 'compelling', ipa: '/kəmˈpelɪŋ/', pos: 'adj', vi: 'thuyết phục, hấp dẫn', ex: 'She made a compelling argument.', exVi: 'Cô ấy đưa ra lập luận rất thuyết phục.' },
    { id: 'a4', w: 'feasible', ipa: '/ˈfiːzəbl/', pos: 'adj', vi: 'khả thi', ex: 'Is this plan financially feasible?', exVi: 'Kế hoạch này có khả thi về tài chính không?' },
    { id: 'a5', w: 'streamline', ipa: '/ˈstriːmlaɪn/', pos: 'v', vi: 'tinh gọn (quy trình)', ex: 'We streamlined the approval process.', exVi: 'Chúng tôi đã tinh gọn quy trình phê duyệt.' },
    { id: 'a6', w: 'albeit', ipa: '/ˌɔːlˈbiːɪt/', pos: 'conj', vi: 'mặc dù', ex: 'The results improved, albeit slowly.', exVi: 'Kết quả đã cải thiện, dù chậm.' },
    { id: 'a7', w: 'pivotal', ipa: '/ˈpɪvətl/', pos: 'adj', vi: 'then chốt', ex: 'She played a pivotal role in the deal.', exVi: 'Cô ấy đóng vai trò then chốt trong thương vụ.' },
    { id: 'a8', w: 'scrutinize', ipa: '/ˈskruːtənaɪz/', pos: 'v', vi: 'xem xét kỹ lưỡng', ex: 'The board will scrutinize every expense.', exVi: 'Hội đồng sẽ xem xét kỹ mọi khoản chi.' },
    { id: 'a9', w: 'consensus', ipa: '/kənˈsensəs/', pos: 'n', vi: 'sự đồng thuận', ex: 'We reached a consensus after a long discussion.', exVi: 'Chúng tôi đạt đồng thuận sau thảo luận dài.' },
    { id: 'a10', w: 'tangible', ipa: '/ˈtændʒəbl/', pos: 'adj', vi: 'hữu hình, cụ thể', ex: 'The training brought tangible results.', exVi: 'Khoá đào tạo mang lại kết quả cụ thể.' }
  ]}
]);
