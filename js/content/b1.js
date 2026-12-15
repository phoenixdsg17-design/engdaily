/* CẤP ĐỘ B1 – TRUNG CẤP */
App.addLevel({
  id: 'B1',
  name: 'Trung cấp',
  desc: 'Nói về kinh nghiệm, phỏng vấn xin việc, viết email công việc, đưa ra ý kiến trong cuộc họp.',
  units: [
    {
      title: 'Kinh nghiệm và nghề nghiệp',
      desc: 'Hiện tại hoàn thành, phỏng vấn, câu điều kiện',
      color: '#14b8a6',
      lessons: [
        {
          title: 'Hiện tại hoàn thành',
          icon: '🏅',
          goal: 'have / has + V3 để nói về kinh nghiệm và việc vừa hoàn thành.',
          words: [
            ['experience', 'kinh nghiệm', '🧭'], ['ever', 'đã từng (câu hỏi)', '❔'], ['never', 'chưa bao giờ', '🚫'], ['already', 'đã ... rồi', '✅'],
            ['yet', 'chưa (phủ định / câu hỏi)', '⏳'], ['since', 'kể từ', '📍'], ['for', 'trong khoảng', '⏱️'], ['recently', 'gần đây', '🆕']
          ],
          tip: '<b>have / has + V3 (quá khứ phân từ)</b>:<ul><li>Kinh nghiệm: <em>I have worked in sales.</em> / <em>Have you ever been to Japan?</em></li><li>Việc vừa xong, còn ảnh hưởng: <em>I have already sent the email.</em></li><li>Kéo dài đến nay: <em>She has worked here <b>for</b> 5 years / <b>since</b> 2020.</em></li></ul><b>for</b> + khoảng thời gian, <b>since</b> + mốc thời gian.',
          table: {
            title: 'For hay Since',
            rows: [['I have lived here', 'for', 'ten years'], ['She has worked here', 'since', '2019'], ['We have known him', 'for', 'a long time'], ['He has been sick', 'since', 'Monday'], ['They have waited', 'for', 'two hours'], ['I have studied English', 'since', 'last year']],
            blank: 1, options: ['for', 'since'],
            explain: '<b>for</b> + một khoảng thời gian (ten years, two hours). <b>since</b> + mốc thời điểm bắt đầu (2019, Monday, last year).'
          },
          sentences: [
            ['I have worked here for five years', 'Tôi đã làm việc ở đây được năm năm', { alt: ["I've worked here for five years", 'I have worked here for 5 years'], focus: 'worked' }],
            ['Have you ever been to Japan?', 'Bạn đã từng đến Nhật Bản chưa?', { focus: 'ever', explain: '<b>Have you ever + V3</b> dùng để hỏi về trải nghiệm trong đời. <b>been to</b> = đã từng đến.' }],
            ['I have already sent the email', 'Tôi đã gửi email rồi', { alt: ["I've already sent the email"], focus: 'already', explain: '<b>already</b> đứng giữa <b>have</b> và V3. <b>send → sent</b>.' }],
            ["She hasn't finished the report yet", 'Cô ấy vẫn chưa hoàn thành báo cáo', { alt: ['She has not finished the report yet'], focus: 'yet', explain: '<b>yet</b> đặt cuối câu phủ định = vẫn chưa.' }],
            ['We have never used this software', 'Chúng tôi chưa bao giờ dùng phần mềm này', { alt: ["We've never used this software"], focus: 'never' }],
            ['He has been our manager since 2021', 'Anh ấy là quản lý của chúng tôi từ năm 2021', { focus: 'since' }]
          ],
          dialogs: [
            { who: 'David', line: 'Have you ever worked with foreign customers?', q: 'David hỏi về điều gì?', options: ['Kinh nghiệm làm việc với khách nước ngoài', 'Kế hoạch đi nước ngoài'], answer: 0,
              replies: ['Yes, I have worked with customers from Korea and Japan.', 'Yes, I will go to Japan.'], reply: 0, replyVi: 'Có, tôi đã làm việc với khách hàng từ Hàn Quốc và Nhật Bản.' }
          ]
        },
        {
          title: 'Phỏng vấn xin việc',
          icon: '🤝',
          goal: 'Trả lời các câu hỏi phỏng vấn phổ biến một cách tự tin.',
          intro: { title: 'Buổi phỏng vấn', text: 'Ấn tượng đầu tiên rất quan trọng. Hãy chuẩn bị sẵn câu trả lời về điểm mạnh, kinh nghiệm và mục tiêu của bạn.' },
          words: [
            ['strength', 'điểm mạnh', '💪'], ['weakness', 'điểm yếu', '🩹'], ['skill', 'kỹ năng', '🛠️'], ['team player', 'người làm việc nhóm tốt', '🤜🤛'],
            ['responsible for', 'chịu trách nhiệm về', '📋'], ['achieve', 'đạt được', '🎯'], ['apply for', 'ứng tuyển', '📨'], ['salary', 'lương', '💰']
          ],
          tip: 'Câu trả lời mẫu nên theo cấu trúc <b>STAR</b>: <b>S</b>ituation (tình huống) – <b>T</b>ask (nhiệm vụ) – <b>A</b>ction (hành động) – <b>R</b>esult (kết quả).<br>Mẫu câu hay dùng:<ul><li><em>I am responsible for</em> + V-ing / danh từ</li><li><em>My greatest strength is</em> ...</li><li><em>I am applying for</em> the position of ...</li><li><em>In five years, I see myself</em> ...</li></ul>',
          sentences: [
            ['Tell me about yourself', 'Hãy giới thiệu về bản thân bạn', { alt: ['Please tell me about yourself'], focus: 'yourself', explain: 'Câu hỏi mở đầu gần như mọi buổi phỏng vấn. Trả lời ngắn gọn: học vấn, kinh nghiệm, điểm mạnh.' }],
            ['I am applying for the sales manager position', 'Tôi đang ứng tuyển vị trí quản lý bán hàng', { alt: ["I'm applying for the sales manager position", 'I am applying for the position of sales manager'], focus: 'applying' }],
            ['My greatest strength is communication', 'Điểm mạnh lớn nhất của tôi là giao tiếp', { alt: ['My biggest strength is communication'], focus: 'strength' }],
            ['I was responsible for training new staff', 'Tôi chịu trách nhiệm đào tạo nhân viên mới', { alt: ['I was responsible for training new employees'], focus: 'responsible', explain: 'Sau giới từ <b>for</b>, động từ phải ở dạng <b>V-ing</b>: <i>training</i>.' }],
            ['I am a good team player', 'Tôi là người làm việc nhóm tốt', { alt: ["I'm a good team player"], focus: 'team' }],
            ['We achieved our sales target last year', 'Năm ngoái chúng tôi đã đạt mục tiêu doanh số', { alt: ['Last year we achieved our sales target'], focus: 'achieved' }]
          ],
          dialogs: [
            { who: 'Sarah', line: 'What is your greatest weakness?', q: 'Nhà tuyển dụng hỏi gì?', options: ['Điểm yếu lớn nhất', 'Mức lương mong muốn'], answer: 0,
              replies: ['Sometimes I focus too much on details, but I am learning to manage my time better.', 'I have no weaknesses at all.'], reply: 0,
              replyVi: 'Đôi khi tôi quá chú ý vào chi tiết, nhưng tôi đang học cách quản lý thời gian tốt hơn.', explain: 'Câu trả lời tốt nêu một điểm yếu thật nhưng không nghiêm trọng, kèm cách bạn đang cải thiện. Nói “không có điểm yếu” sẽ tạo ấn tượng kém.' }
          ],
          reading: { emoji: '📄', text: 'Dear Hiring Manager, I am writing to apply for the position of marketing assistant. I have two years of experience in digital marketing. I am creative, hard-working and a good team player. I look forward to hearing from you.', vi: 'Kính gửi Quản lý tuyển dụng, tôi viết thư này để ứng tuyển vị trí trợ lý marketing. Tôi có hai năm kinh nghiệm marketing số. Tôi sáng tạo, chăm chỉ và làm việc nhóm tốt. Tôi mong nhận được phản hồi từ anh/chị.', q: 'Người viết có bao nhiêu năm kinh nghiệm?', options: ['Một năm', 'Hai năm', 'Năm năm'], answer: 1 }
        },
        {
          title: 'Câu điều kiện loại 1',
          icon: '🔁',
          goal: 'If + hiện tại đơn, will + động từ: điều có thể xảy ra.',
          words: [
            ['if', 'nếu', '❓'], ['unless', 'trừ khi', '⛔'], ['miss', 'lỡ, nhỡ', '🏃'], ['traffic', 'giao thông', '🚦'],
            ['discount', 'giảm giá', '🏷️'], ['order', 'đặt hàng', '📦'], ['on time', 'đúng giờ', '⏰'], ['problem', 'vấn đề', '⚠️']
          ],
          tip: '<b>If + hiện tại đơn, S + will + V</b> – điều kiện có thật, có thể xảy ra trong tương lai.<ul><li><em>If it <b>rains</b>, we <b>will</b> stay at home.</em></li><li><em>If you <b>order</b> today, you <b>will</b> get a discount.</em></li></ul>Chú ý: <b>không</b> dùng will trong mệnh đề if. <b>unless</b> = if ... not.',
          sentences: [
            ['If you order today, you will get a discount', 'Nếu bạn đặt hàng hôm nay, bạn sẽ được giảm giá', { alt: ["If you order today, you'll get a discount"], focus: 'discount', explain: 'Mệnh đề <b>if</b> dùng hiện tại đơn (<b>order</b>), mệnh đề chính dùng <b>will</b>.' }],
            ['If we leave now, we will be on time', 'Nếu chúng ta đi bây giờ, chúng ta sẽ đến đúng giờ', { alt: ["If we leave now, we'll be on time"], focus: 'leave' }],
            ['If there is a problem, I will call you', 'Nếu có vấn đề, tôi sẽ gọi cho bạn', { alt: ["If there is a problem, I'll call you", "If there's a problem, I'll call you"], focus: 'problem' }],
            ['You will miss the bus if you do not hurry', 'Bạn sẽ lỡ xe buýt nếu bạn không nhanh lên', { alt: ["You'll miss the bus if you don't hurry", "You will miss the bus if you don't hurry"], focus: 'miss' }],
            ['We will not finish on time unless we work harder', 'Chúng ta sẽ không xong đúng hạn trừ khi làm việc chăm hơn', { alt: ["We won't finish on time unless we work harder"], focus: 'unless', explain: '<b>unless</b> = <i>if ... not</i>. “unless we work harder” = “if we don\'t work harder”.' }],
            ['If the traffic is bad, I will be late', 'Nếu giao thông tệ, tôi sẽ bị muộn', { alt: ["If the traffic is bad, I'll be late"], focus: 'traffic' }]
          ]
        }
      ]
    },
    {
      title: 'Giao tiếp công việc',
      desc: 'Email, họp hành, câu bị động',
      color: '#f43f5e',
      lessons: [
        {
          title: 'Viết email công việc',
          icon: '📧',
          goal: 'Các mẫu câu mở đầu, nội dung, kết thúc email trang trọng.',
          words: [
            ['attach', 'đính kèm', '📎'], ['regarding', 'liên quan đến', '🔗'], ['inform', 'thông báo', '📢'], ['request', 'yêu cầu', '🙋'],
            ['appreciate', 'trân trọng, cảm kích', '🙏'], ['look forward to', 'mong đợi', '👀'], ['as soon as possible', 'càng sớm càng tốt', '⏩'], ['sincerely', 'trân trọng (cuối thư)', '✍️']
          ],
          tip: 'Bố cục email:<ul><li><b>Mở đầu:</b> <em>Dear Mr. Smith,</em> / <em>I am writing to</em> + mục đích.</li><li><b>Nội dung:</b> <em>Please find attached</em> ... / <em>Regarding</em> ... / <em>I would like to inform you that</em> ...</li><li><b>Kết:</b> <em>I look forward to hearing from you.</em> / <em>Best regards,</em> / <em>Sincerely,</em></li></ul>Lưu ý: <b>look forward to + V-ing</b> (to là giới từ).',
          sentences: [
            ['I am writing to request more information', 'Tôi viết thư này để yêu cầu thêm thông tin', { alt: ["I'm writing to request more information"], focus: 'request' }],
            ['Please find attached the price list', 'Vui lòng xem bảng giá đính kèm', { alt: ['Please find the price list attached', 'Attached is the price list'], focus: 'attached', explain: '<b>Please find attached ...</b> là cách nói trang trọng chuẩn trong email khi gửi kèm tài liệu.' }],
            ['I would like to inform you that the meeting has been moved', 'Tôi xin thông báo rằng cuộc họp đã được dời lại', { alt: ["I'd like to inform you that the meeting has been moved"], focus: 'inform' }],
            ['Thank you for your quick reply', 'Cảm ơn anh/chị đã phản hồi nhanh', { alt: ['Thank you for your prompt reply', 'Thanks for your quick reply'], focus: 'reply' }],
            ['I would appreciate it if you could reply as soon as possible', 'Tôi sẽ rất cảm kích nếu anh/chị có thể phản hồi sớm nhất có thể', { alt: ["I'd appreciate it if you could reply as soon as possible"], focus: 'appreciate' }],
            ['I look forward to hearing from you', 'Tôi mong nhận được phản hồi từ anh/chị', { focus: 'hearing', explain: '<b>look forward to</b> + <b>V-ing</b> – vì <b>to</b> ở đây là giới từ, nên dùng <i>hearing</i> chứ không phải <i>hear</i>.' }]
          ],
          reading: { emoji: '📨', text: 'Dear Ms. Lan, Regarding your order number 2041, I would like to inform you that the goods will be delivered on Thursday instead of Tuesday. We apologize for the delay. Please find attached the new delivery schedule. Best regards, Tom.', vi: 'Kính gửi chị Lan, Liên quan đến đơn hàng số 2041, tôi xin thông báo hàng sẽ được giao vào thứ Năm thay vì thứ Ba. Chúng tôi xin lỗi vì sự chậm trễ. Vui lòng xem lịch giao hàng mới đính kèm. Trân trọng, Tom.', q: 'Mục đích chính của email là gì?', options: ['Xác nhận đơn hàng mới', 'Thông báo giao hàng trễ', 'Yêu cầu thanh toán'], answer: 1 }
        },
        {
          title: 'Đưa ý kiến trong cuộc họp',
          icon: '🗣️',
          goal: 'Nêu quan điểm, đồng ý, phản đối lịch sự và đề xuất.',
          words: [
            ['opinion', 'ý kiến', '💭'], ['agree', 'đồng ý', '👍'], ['disagree', 'không đồng ý', '👎'], ['suggest', 'đề xuất, gợi ý', '💡'],
            ['point', 'ý, quan điểm', '☝️'], ['option', 'lựa chọn', '🔀'], ['budget', 'ngân sách', '💵'], ['decision', 'quyết định', '⚖️']
          ],
          tip: '<b>Nêu ý kiến:</b> <em>In my opinion,</em> ... / <em>I think</em> ... / <em>From my point of view,</em> ...<br><b>Đồng ý:</b> <em>I completely agree.</em> / <em>That\'s a good point.</em><br><b>Phản đối lịch sự:</b> <em>I see your point, but</em> ... / <em>I\'m not sure I agree.</em><br><b>Đề xuất:</b> <em>I suggest</em> + V-ing / <em>Why don\'t we</em> + V? / <em>How about</em> + V-ing?',
          sentences: [
            ['In my opinion, we should hire more staff', 'Theo ý kiến của tôi, chúng ta nên tuyển thêm nhân viên', { alt: ['In my opinion, we should hire more employees', 'I think we should hire more staff'], focus: 'opinion' }],
            ['That is a good point', 'Đó là một ý hay', { alt: ["That's a good point"], focus: 'point' }],
            ['I see your point, but the budget is limited', 'Tôi hiểu ý bạn, nhưng ngân sách có hạn', { alt: ['I see your point, but our budget is limited'], focus: 'budget', explain: '<b>I see your point, but ...</b> là cách phản đối nhẹ nhàng, thể hiện bạn tôn trọng ý kiến người khác.' }],
            ['I suggest delaying the launch', 'Tôi đề xuất hoãn việc ra mắt', { alt: ['I suggest postponing the launch'], focus: 'suggest', explain: 'Sau <b>suggest</b> dùng <b>V-ing</b> (delaying) hoặc mệnh đề <i>that we delay</i>.' }],
            ['Why don\'t we discuss this tomorrow?', 'Sao chúng ta không thảo luận việc này vào ngày mai?', { alt: ['Why do not we discuss this tomorrow?', "Let's discuss this tomorrow"], focus: 'discuss' }],
            ['I completely agree with you', 'Tôi hoàn toàn đồng ý với bạn', { focus: 'agree' }]
          ],
          dialogs: [
            { who: 'Boss', line: 'I think we should cut the marketing budget.', q: 'Sếp đề xuất điều gì?', options: ['Cắt giảm ngân sách marketing', 'Tuyển thêm nhân viên marketing'], answer: 0,
              replies: ['I see your point, but marketing brings us new customers.', 'Yes, I bought a new laptop.'], reply: 0, replyVi: 'Tôi hiểu ý anh, nhưng marketing mang lại khách hàng mới cho chúng ta.' }
          ]
        },
        {
          title: 'Câu bị động',
          icon: '🏭',
          goal: 'be + V3: nhấn mạnh hành động / sự vật hơn người làm.',
          words: [
            ['produce', 'sản xuất', '🏭'], ['deliver', 'giao (hàng)', '🚚'], ['build', 'xây dựng', '🏗️'], ['invite', 'mời', '💌'],
            ['cancel', 'huỷ', '❌'], ['approve', 'phê duyệt', '🖊️'], ['factory', 'nhà máy', '🏭'], ['goods', 'hàng hoá', '📦']
          ],
          tip: 'Câu bị động: <b>S + be + V3 (+ by ...)</b><ul><li>Hiện tại: <em>These shoes <b>are made</b> in Vietnam.</em></li><li>Quá khứ: <em>The bridge <b>was built</b> in 1990.</em></li><li>Tương lai: <em>The goods <b>will be delivered</b> tomorrow.</em></li></ul>Dùng khi không biết / không cần nói ai làm, hay gặp trong báo cáo, email trang trọng.',
          table: {
            title: 'Is, Are, Was hay Were',
            rows: [['English', 'is', 'spoken here'], ['These phones', 'are', 'made in Vietnam'], ['The meeting', 'was', 'cancelled yesterday'], ['The goods', 'were', 'delivered last week'], ['This office', 'was', 'built in 2015'], ['Our products', 'are', 'sold online']],
            blank: 1, options: ['is', 'are', 'was', 'were'],
            explain: 'Chọn <b>be</b> theo chủ ngữ (số ít / số nhiều) và theo thời gian: hiện tại → <b>is/are</b>; quá khứ (yesterday, last week, in 2015) → <b>was/were</b>.'
          },
          sentences: [
            ['These products are made in Vietnam', 'Những sản phẩm này được sản xuất tại Việt Nam', { focus: 'made', explain: 'Bị động hiện tại: <b>are + made</b>. Chủ ngữ số nhiều nên dùng <b>are</b>.' }],
            ['The meeting was cancelled', 'Cuộc họp đã bị huỷ', { alt: ['The meeting was canceled'], focus: 'cancelled' }],
            ['Your order will be delivered tomorrow', 'Đơn hàng của bạn sẽ được giao vào ngày mai', { focus: 'delivered' }],
            ['The plan was approved by the director', 'Kế hoạch đã được giám đốc phê duyệt', { focus: 'approved', explain: '<b>by</b> + người thực hiện hành động trong câu bị động.' }],
            ['All staff are invited to the party', 'Tất cả nhân viên được mời đến bữa tiệc', { alt: ['All employees are invited to the party'], focus: 'invited' }],
            ['This factory was built ten years ago', 'Nhà máy này được xây dựng cách đây mười năm', { focus: 'built' }]
          ]
        }
      ]
    }
  ]
});
