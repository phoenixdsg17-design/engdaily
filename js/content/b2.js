/* CẤP ĐỘ B2 – TRUNG CAO CẤP */
App.addLevel({
  id: 'B2',
  name: 'Trung cao cấp',
  desc: 'Diễn đạt giả định, tường thuật, thuyết trình và đàm phán trong môi trường chuyên nghiệp.',
  units: [
    {
      title: 'Ngữ pháp nâng cao',
      desc: 'Câu điều kiện loại 2 & 3, câu tường thuật, mệnh đề quan hệ',
      color: '#f97316',
      lessons: [
        {
          title: 'Điều kiện loại 2 và 3',
          icon: '🌈',
          goal: 'Nói về điều không có thật ở hiện tại và tiếc nuối về quá khứ.',
          words: [
            ['would', 'sẽ (giả định)', '💭'], ['afford', 'có đủ khả năng (chi trả)', '💳'], ['regret', 'hối tiếc', '😞'], ['opportunity', 'cơ hội', '🚪'],
            ['promotion', 'sự thăng chức', '📈'], ['earlier', 'sớm hơn', '⏮️'], ['wish', 'ước', '🌠'], ['situation', 'tình huống', '🧩']
          ],
          tip: '<b>Loại 2</b> – không có thật ở hiện tại: <b>If + quá khứ đơn, would + V</b><br><em>If I <b>had</b> more time, I <b>would learn</b> Japanese.</em> (thực tế: không có thời gian)<br>Với to be dùng <b>were</b> cho mọi ngôi: <em>If I <b>were</b> you, I would accept the offer.</em><br><br><b>Loại 3</b> – không có thật trong quá khứ: <b>If + had + V3, would have + V3</b><br><em>If we <b>had left</b> earlier, we <b>would have caught</b> the train.</em>',
          sentences: [
            ['If I were you, I would accept the offer', 'Nếu tôi là bạn, tôi sẽ nhận lời đề nghị', { alt: ["If I were you, I'd accept the offer"], focus: 'were', explain: 'Câu khuyên quen thuộc. Loại 2 dùng <b>were</b> cho mọi chủ ngữ, kể cả I.' }],
            ['If I had more time, I would learn Japanese', 'Nếu tôi có nhiều thời gian hơn, tôi sẽ học tiếng Nhật', { alt: ["If I had more time, I'd learn Japanese"], focus: 'had' }],
            ['If we had more money, we could open a new branch', 'Nếu có nhiều tiền hơn, chúng tôi có thể mở chi nhánh mới', { focus: 'branch' }],
            ['If she had studied harder, she would have passed the exam', 'Nếu cô ấy đã học chăm hơn, cô ấy đã đỗ kỳ thi', { alt: ["If she had studied harder, she'd have passed the exam"], focus: 'passed', explain: 'Loại 3: <b>had + V3</b> ở mệnh đề if, <b>would have + V3</b> ở mệnh đề chính – điều đã không xảy ra.' }],
            ['If I had known, I would have helped you', 'Nếu tôi biết, tôi đã giúp bạn rồi', { alt: ["If I'd known, I would have helped you", "If I had known, I'd have helped you"], focus: 'known' }],
            ['I wish I could speak English fluently', 'Ước gì tôi có thể nói tiếng Anh trôi chảy', { focus: 'fluently', explain: '<b>wish + quá khứ đơn / could</b> diễn tả mong ước trái với hiện tại.' }]
          ],
          dialogs: [
            { who: 'Linh', line: 'I got a job offer from a company in Singapore, but I am not sure.', q: 'Linh đang phân vân điều gì?', options: ['Nhận lời mời làm việc ở Singapore', 'Đi du lịch Singapore'], answer: 0,
              replies: ['If I were you, I would take it. It is a great opportunity.', 'If I were you, I would have taken it yesterday.'], reply: 0, replyVi: 'Nếu tôi là bạn, tôi sẽ nhận. Đó là một cơ hội tuyệt vời.' }
          ]
        },
        {
          title: 'Câu tường thuật',
          icon: '📣',
          goal: 'Thuật lại lời người khác nói: said, told, asked.',
          words: [
            ['said', 'đã nói', '🗨️'], ['told', 'đã bảo, kể (tell)', '👂'], ['asked', 'đã hỏi', '❓'], ['explained', 'đã giải thích', '🧑‍🏫'],
            ['announced', 'đã thông báo', '📢'], ['mentioned', 'đã đề cập', '🔖'], ['whether', 'liệu ... hay không', '⚖️'], ['client', 'khách hàng', '🧑‍💼']
          ],
          tip: 'Khi tường thuật, thường <b>lùi thì</b> một bậc:<table><tr><td>am / is</td><td>→ was</td></tr><tr><td>will</td><td>→ would</td></tr><tr><td>can</td><td>→ could</td></tr><tr><td>quá khứ đơn</td><td>→ had + V3</td></tr></table><em>"I am busy," she said.</em> → <em>She said (that) she <b>was</b> busy.</em><br><b>told</b> + người: <em>He told <b>me</b> that ...</em> | Câu hỏi Yes/No: <em>She asked <b>if / whether</b> I was ready.</em>',
          sentences: [
            ['She said that she was busy', 'Cô ấy nói rằng cô ấy bận', { alt: ['She said she was busy'], focus: 'was', explain: '“I <b>am</b> busy” → lùi thì: she <b>was</b> busy.' }],
            ['He told me that the client would call back', 'Anh ấy bảo tôi rằng khách hàng sẽ gọi lại', { alt: ['He told me the client would call back'], focus: 'told', explain: '<b>told</b> luôn có tân ngữ chỉ người (<b>me</b>). <b>will</b> lùi thành <b>would</b>.' }],
            ['The manager asked if we had finished the task', 'Quản lý hỏi liệu chúng tôi đã hoàn thành công việc chưa', { alt: ['The manager asked whether we had finished the task'], focus: 'asked' }],
            ['They announced that the price would increase', 'Họ thông báo rằng giá sẽ tăng', { alt: ['They announced the price would increase'], focus: 'announced' }],
            ['She explained why the shipment was late', 'Cô ấy giải thích vì sao lô hàng bị trễ', { focus: 'explained', explain: 'Câu hỏi có từ để hỏi khi tường thuật giữ trật tự câu kể: <i>why the shipment <b>was</b> late</i>, không đảo ngữ.' }],
            ['He mentioned that he could work on Saturday', 'Anh ấy có đề cập rằng anh ấy có thể làm việc vào thứ Bảy', { alt: ['He mentioned he could work on Saturday'], focus: 'could' }]
          ]
        },
        {
          title: 'Mệnh đề quan hệ',
          icon: '🔗',
          goal: 'Nối câu bằng who, which, that, whose, where.',
          words: [
            ['who', 'người mà', '🧑'], ['which', 'cái mà', '📦'], ['whose', 'của người mà', '🔑'], ['where', 'nơi mà', '📍'],
            ['supplier', 'nhà cung cấp', '🚛'], ['candidate', 'ứng viên', '🙋'], ['feature', 'tính năng', '✨'], ['department', 'phòng ban', '🏬']
          ],
          tip: '<ul><li><b>who</b> – thay cho người: <em>The woman <b>who</b> called you is my boss.</em></li><li><b>which</b> – thay cho vật: <em>The laptop <b>which</b> I bought is fast.</em></li><li><b>that</b> – thay cho cả người và vật (mệnh đề xác định).</li><li><b>whose</b> + danh từ – sở hữu: <em>the man <b>whose</b> car was stolen</em></li><li><b>where</b> – nơi chốn: <em>the office <b>where</b> I work</em></li></ul>',
          table: {
            title: 'Who, Which, Whose hay Where',
            rows: [['The candidate', 'who', 'we hired is great'], ['The software', 'which', 'we use is free'], ['The client', 'whose', 'order was late called'], ['This is the office', 'where', 'I work'], ['The supplier', 'who', 'sent the goods is new'], ['The feature', 'which', 'users love is simple']],
            blank: 1, options: ['who', 'which', 'whose', 'where'],
            explain: 'Người → <b>who</b>. Vật → <b>which</b>. Sở hữu (+ danh từ) → <b>whose</b>. Nơi chốn → <b>where</b>.'
          },
          sentences: [
            ['The woman who called you is my manager', 'Người phụ nữ đã gọi cho bạn là quản lý của tôi', { focus: 'who' }],
            ['This is the report which I wrote yesterday', 'Đây là bản báo cáo mà tôi đã viết hôm qua', { alt: ['This is the report that I wrote yesterday', 'This is the report I wrote yesterday'], focus: 'which' }],
            ['We need a supplier that can deliver quickly', 'Chúng tôi cần một nhà cung cấp có thể giao hàng nhanh', { alt: ['We need a supplier who can deliver quickly', 'We need a supplier which can deliver quickly'], focus: 'supplier' }],
            ['He is the candidate whose experience impressed us', 'Anh ấy là ứng viên có kinh nghiệm gây ấn tượng với chúng tôi', { focus: 'whose', explain: '<b>whose experience</b> = kinh nghiệm của người đó.' }],
            ['This is the restaurant where we met the client', 'Đây là nhà hàng nơi chúng tôi đã gặp khách hàng', { focus: 'where' }],
            ['The department which handles complaints is on the second floor', 'Phòng ban xử lý khiếu nại ở tầng hai', { alt: ['The department that handles complaints is on the second floor'], focus: 'department' }]
          ]
        }
      ]
    },
    {
      title: 'Kỹ năng chuyên nghiệp',
      desc: 'Thuyết trình và đàm phán',
      color: '#6366f1',
      lessons: [
        {
          title: 'Thuyết trình',
          icon: '📊',
          goal: 'Mở đầu, chuyển ý, mô tả số liệu và kết thúc bài thuyết trình.',
          words: [
            ['overview', 'cái nhìn tổng quan', '🔭'], ['outline', 'dàn ý', '🗒️'], ['figure', 'con số, số liệu', '🔢'], ['increase', 'tăng', '📈'],
            ['decrease', 'giảm', '📉'], ['highlight', 'nhấn mạnh, điểm nổi bật', '🖍️'], ['to sum up', 'tóm lại', '🧾'], ['question', 'câu hỏi', '🙋']
          ],
          tip: '<b>Mở đầu:</b> <em>Today I\'d like to give you an overview of</em> ... / <em>My presentation is divided into three parts.</em><br><b>Chuyển ý:</b> <em>Moving on to</em> ... / <em>Let\'s now look at</em> ...<br><b>Số liệu:</b> <em>Sales increased <b>by</b> 20%.</em> (tăng thêm) / <em>increased <b>to</b> 2 million</em> (tăng lên mức)<br><b>Kết:</b> <em>To sum up,</em> ... / <em>Thank you for your attention. Are there any questions?</em>',
          sentences: [
            ['Today I would like to give you an overview of our sales', 'Hôm nay tôi muốn trình bày tổng quan về doanh số của chúng ta', { alt: ["Today I'd like to give you an overview of our sales"], focus: 'overview' }],
            ['My presentation is divided into three parts', 'Bài thuyết trình của tôi được chia thành ba phần', { focus: 'divided' }],
            ['Moving on to the next point', 'Chuyển sang ý tiếp theo', { alt: ["Let's move on to the next point"], focus: 'Moving' }],
            ['Sales increased by twenty percent last quarter', 'Doanh số đã tăng hai mươi phần trăm trong quý trước', { alt: ['Sales increased by 20 percent last quarter', 'Sales increased by 20% last quarter'], focus: 'increased', explain: '<b>increase by</b> + mức chênh lệch (20%); <b>increase to</b> + con số cuối cùng.' }],
            ['I would like to highlight one important figure', 'Tôi muốn nhấn mạnh một con số quan trọng', { alt: ["I'd like to highlight one important figure"], focus: 'highlight' }],
            ['To sum up, we need to focus on online customers', 'Tóm lại, chúng ta cần tập trung vào khách hàng trực tuyến', { focus: 'sum' }]
          ],
          reading: { emoji: '📈', text: 'Good morning, everyone. Today I would like to talk about our results for this year. Overall, revenue increased by fifteen percent, mainly thanks to online sales. However, costs also rose, so profit only grew by five percent. Moving on, let us look at our plans for next year.', vi: 'Chào buổi sáng mọi người. Hôm nay tôi muốn nói về kết quả năm nay. Nhìn chung doanh thu tăng 15%, chủ yếu nhờ bán hàng trực tuyến. Tuy nhiên chi phí cũng tăng nên lợi nhuận chỉ tăng 5%. Tiếp theo, chúng ta hãy xem kế hoạch năm sau.', q: 'Vì sao lợi nhuận chỉ tăng 5%?', options: ['Vì doanh thu giảm', 'Vì chi phí cũng tăng', 'Vì bán hàng trực tuyến kém'], answer: 1 }
        },
        {
          title: 'Đàm phán',
          icon: '🤝',
          goal: 'Đưa ra đề nghị, mặc cả, nhượng bộ và chốt thoả thuận.',
          words: [
            ['negotiate', 'đàm phán', '🤝'], ['offer', 'lời đề nghị', '📝'], ['compromise', 'sự thoả hiệp', '⚖️'], ['terms', 'điều khoản', '📜'],
            ['deal', 'thoả thuận', '✅'], ['bulk order', 'đơn hàng số lượng lớn', '📦'], ['flexible', 'linh hoạt', '🤸'], ['in return', 'đổi lại', '🔄']
          ],
          tip: '<b>Đề nghị:</b> <em>We are prepared to offer</em> ... / <em>How about</em> ...?<br><b>Điều kiện:</b> <em>We could lower the price <b>if</b> you increased the order.</em> / <em><b>As long as</b> you pay in advance, ...</em><br><b>Nhượng bộ:</b> <em>We can meet you halfway.</em> / <em>That seems fair.</em><br><b>Từ chối khéo:</b> <em>I\'m afraid that\'s not possible.</em><br><b>Chốt:</b> <em>It\'s a deal.</em> / <em>Let\'s put it in writing.</em>',
          sentences: [
            ['We are prepared to offer a ten percent discount', 'Chúng tôi sẵn sàng giảm giá mười phần trăm', { alt: ["We're prepared to offer a ten percent discount", 'We are prepared to offer a 10 percent discount', 'We are prepared to offer a 10% discount'], focus: 'prepared' }],
            ['We could lower the price if you placed a bulk order', 'Chúng tôi có thể hạ giá nếu bạn đặt đơn hàng số lượng lớn', { focus: 'bulk', explain: 'Dùng cấu trúc giả định (<b>could ... if + quá khứ</b>) giúp đề nghị nghe mềm mỏng, ít áp lực hơn.' }],
            ["I'm afraid that is not possible", 'Tôi e rằng điều đó không thể', { alt: ["I'm afraid that's not possible", 'I am afraid that is not possible'], focus: 'afraid', explain: '<b>I\'m afraid ...</b> là cách từ chối lịch sự, không có nghĩa là “sợ”.' }],
            ['Can we meet halfway?', 'Chúng ta có thể mỗi bên nhượng một nửa không?', { alt: ['Can we meet in the middle?'], focus: 'halfway' }],
            ['In return, we need payment in advance', 'Đổi lại, chúng tôi cần thanh toán trước', { focus: 'return' }],
            ['It is a deal', 'Thoả thuận vậy nhé', { alt: ["It's a deal", 'Deal'], focus: 'deal' }]
          ],
          dialogs: [
            { who: 'Customer', line: 'Your price is too high. Can you give us a better offer?', q: 'Khách hàng muốn gì?', options: ['Giá tốt hơn', 'Giao hàng nhanh hơn'], answer: 0,
              replies: ['We could offer five percent off if you order more than one thousand units.', 'It is a deal, the price is too high.'], reply: 0, replyVi: 'Chúng tôi có thể giảm 5% nếu anh đặt hơn 1000 sản phẩm.' }
          ]
        }
      ]
    }
  ]
});
