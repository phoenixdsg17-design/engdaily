/* CẤP ĐỘ C1 – NÂNG CAO */
App.addLevel({
  id: 'C1',
  name: 'Nâng cao',
  desc: 'Diễn đạt tinh tế, trang trọng: đảo ngữ, thành ngữ công sở, ngôn ngữ rào đón và lập luận học thuật.',
  units: [
    {
      title: 'Diễn đạt tinh tế',
      desc: 'Đảo ngữ và cách nói rào đón (hedging)',
      color: '#ef4444',
      lessons: [
        {
          title: 'Đảo ngữ để nhấn mạnh',
          icon: '🔄',
          goal: 'Not only..., Never have I..., Rarely..., Only when... – dùng trong văn trang trọng.',
          words: [
            ['not only ... but also', 'không những ... mà còn', '➕'], ['rarely', 'hiếm khi', '🦄'], ['seldom', 'ít khi', '🌘'], ['under no circumstances', 'không đời nào, tuyệt đối không', '⛔'],
            ['no sooner ... than', 'vừa mới ... thì', '⚡'], ['hardly', 'hầu như không', '🤏'], ['only when', 'chỉ khi', '🔐'], ['remarkable', 'đáng chú ý', '🌟']
          ],
          tip: 'Đưa trạng từ phủ định / hạn chế lên đầu câu → <b>đảo trợ động từ lên trước chủ ngữ</b>:<ul><li><em>I have never seen such a result.</em> → <em><b>Never have I</b> seen such a result.</em></li><li><em>He rarely makes mistakes.</em> → <em><b>Rarely does he</b> make mistakes.</em></li><li><em><b>Not only did</b> she lead the team, <b>but</b> she <b>also</b> doubled sales.</em></li><li><em><b>Under no circumstances should</b> you share your password.</em></li></ul>',
          sentences: [
            ['Never have I seen such a remarkable result', 'Chưa bao giờ tôi thấy một kết quả đáng chú ý như vậy', { focus: 'Never', explain: '<b>Never</b> đứng đầu câu → đảo <b>have</b> lên trước <b>I</b>.' }],
            ['Rarely does he make mistakes', 'Hiếm khi anh ấy mắc lỗi', { focus: 'Rarely', explain: 'Hiện tại đơn khi đảo ngữ cần mượn trợ động từ <b>does</b>, động từ chính trở về nguyên mẫu <b>make</b>.' }],
            ['Not only did she lead the team, but she also doubled sales', 'Cô ấy không những dẫn dắt đội mà còn tăng gấp đôi doanh số', { focus: 'only' }],
            ['Under no circumstances should you share your password', 'Tuyệt đối không được chia sẻ mật khẩu của bạn', { focus: 'circumstances' }],
            ['Only when the contract is signed will we start production', 'Chỉ khi hợp đồng được ký chúng tôi mới bắt đầu sản xuất', { focus: 'signed', explain: 'Với <b>Only when + mệnh đề</b>, đảo ngữ xảy ra ở mệnh đề chính: <b>will we</b> start.' }],
            ['No sooner had we arrived than the meeting began', 'Chúng tôi vừa mới đến thì cuộc họp bắt đầu', { focus: 'sooner' }]
          ]
        },
        {
          title: 'Ngôn ngữ rào đón',
          icon: '🎩',
          goal: 'Nói giảm, nói tránh, thể hiện sự thận trọng và lịch sự trong công việc.',
          words: [
            ['arguably', 'có thể cho rằng', '🧐'], ['to some extent', 'ở một mức độ nào đó', '📏'], ['tend to', 'có xu hướng', '↗️'], ['it seems that', 'có vẻ như', '🌫️'],
            ['inclined to', 'nghiêng về, có xu hướng', '⤵️'], ['potentially', 'có khả năng', '🌱'], ['somewhat', 'hơi, phần nào', '🤏'], ['concern', 'mối lo ngại', '😟']
          ],
          tip: '<b>Hedging</b> giúp câu nói bớt tuyệt đối, tránh gây mất lòng:<ul><li><em>This is wrong.</em> → <em>This <b>might not be</b> entirely accurate.</em></li><li><em>The plan will fail.</em> → <em><b>There is a risk that</b> the plan <b>may not</b> succeed.</em></li><li><em>You are late.</em> → <em><b>It seems that</b> we\'re running a bit behind schedule.</em></li></ul>Từ hay dùng: <b>may, might, could, appear, seem, tend to, somewhat, arguably, to some extent</b>.',
          sentences: [
            ['It seems that there may be a problem with the data', 'Có vẻ như có thể có vấn đề với dữ liệu', { focus: 'seems' }],
            ['This approach is arguably more effective', 'Có thể cho rằng cách tiếp cận này hiệu quả hơn', { focus: 'arguably' }],
            ['I agree with you to some extent', 'Tôi đồng ý với bạn ở một mức độ nào đó', { focus: 'extent' }],
            ['Customers tend to prefer faster delivery', 'Khách hàng có xu hướng thích giao hàng nhanh hơn', { focus: 'tend' }],
            ["I'd be inclined to postpone the decision", 'Tôi nghiêng về việc hoãn quyết định lại', { alt: ['I would be inclined to postpone the decision'], focus: 'inclined' }],
            ['One concern is that costs could potentially rise', 'Một mối lo ngại là chi phí có khả năng tăng', { focus: 'potentially' }]
          ],
          dialogs: [
            { who: 'David', line: 'Your report has several mistakes.', q: 'Câu nói của David thế nào?', options: ['Khá thẳng thắn, có thể gây mất lòng', 'Rất rào đón, lịch sự'], answer: 0,
              replies: ['Thanks for pointing that out. It seems I may have missed a few details, so I will revise it today.', 'No, it does not.'], reply: 0,
              replyVi: 'Cảm ơn anh đã chỉ ra. Có vẻ tôi đã bỏ sót vài chi tiết, tôi sẽ sửa lại trong hôm nay.' }
          ]
        }
      ]
    },
    {
      title: 'Thành thạo chuyên môn',
      desc: 'Thành ngữ công sở và văn lập luận',
      color: '#a855f7',
      lessons: [
        {
          title: 'Thành ngữ nơi công sở',
          icon: '💡',
          goal: 'Các thành ngữ người bản xứ dùng hằng ngày ở văn phòng.',
          words: [
            ['think outside the box', 'suy nghĩ sáng tạo, khác lối mòn', '📦'], ['get the ball rolling', 'bắt đầu triển khai', '⚽'], ['on the same page', 'cùng chung hiểu biết', '📄'], ['touch base', 'liên lạc, trao đổi nhanh', '📲'],
            ['a win-win situation', 'đôi bên cùng có lợi', '🏆'], ['cut corners', 'làm ẩu, đi tắt', '✂️'], ['back to square one', 'quay về vạch xuất phát', '🔙'], ['the bottom line', 'điều cốt lõi, kết quả cuối cùng', '📌']
          ],
          tip: 'Thành ngữ không dịch từng chữ. Ví dụ:<ul><li><em>Let\'s <b>get the ball rolling</b>.</em> = Bắt đầu thôi.</li><li><em>Are we all <b>on the same page</b>?</em> = Mọi người hiểu giống nhau chưa?</li><li><em>I\'ll <b>touch base</b> with you next week.</em> = Tuần sau tôi sẽ liên lạc lại.</li><li><em>Don\'t <b>cut corners</b> on safety.</em> = Đừng làm ẩu phần an toàn.</li></ul>',
          sentences: [
            ["Let's get the ball rolling on this project", 'Hãy bắt đầu triển khai dự án này thôi', { alt: ['Let us get the ball rolling on this project'], focus: 'rolling' }],
            ['We need to think outside the box', 'Chúng ta cần suy nghĩ sáng tạo hơn', { focus: 'outside' }],
            ['Are we all on the same page?', 'Tất cả chúng ta đã hiểu giống nhau chưa?', { focus: 'page' }],
            ["I'll touch base with you next week", 'Tuần sau tôi sẽ liên lạc lại với bạn', { alt: ['I will touch base with you next week'], focus: 'touch' }],
            ['This is a win-win situation for both companies', 'Đây là tình huống đôi bên cùng có lợi cho cả hai công ty', { focus: 'situation' }],
            ['The bottom line is that we must reduce costs', 'Điều cốt lõi là chúng ta phải giảm chi phí', { focus: 'bottom' }]
          ],
          dialogs: [
            { who: 'Boss', line: 'The client rejected our design, so we are back to square one.', q: 'Tình hình dự án thế nào?', options: ['Phải làm lại từ đầu', 'Đã hoàn thành'], answer: 0,
              replies: ['Then let us think outside the box this time.', 'Great, it is a win-win situation.'], reply: 0, replyVi: 'Vậy lần này chúng ta hãy nghĩ sáng tạo hơn.' }
          ]
        },
        {
          title: 'Lập luận và viết báo cáo',
          icon: '📝',
          goal: 'Từ nối học thuật để trình bày lập luận chặt chẽ.',
          words: [
            ['furthermore', 'hơn nữa', '➕'], ['nevertheless', 'tuy nhiên, dù vậy', '↩️'], ['consequently', 'do đó, kết quả là', '➡️'], ['whereas', 'trong khi (đối lập)', '↔️'],
            ['in contrast', 'ngược lại', '🔃'], ['significant', 'đáng kể', '📊'], ['evidence', 'bằng chứng', '🔍'], ['conclude', 'kết luận', '🏁']
          ],
          tip: '<b>Thêm ý:</b> furthermore, moreover, in addition<br><b>Đối lập:</b> however, nevertheless, whereas, in contrast<br><b>Kết quả:</b> therefore, consequently, as a result<br><b>Kết luận:</b> in conclusion, overall, it can be concluded that<br><br>Chú ý dấu câu: <em>Sales fell. <b>Nevertheless,</b> profit increased.</em> | <em>Sales fell, <b>whereas</b> profit increased.</em>',
          sentences: [
            ['Furthermore, the new system saves time', 'Hơn nữa, hệ thống mới giúp tiết kiệm thời gian', { alt: ['Moreover, the new system saves time'], focus: 'Furthermore' }],
            ['Sales fell. Nevertheless, profit increased', 'Doanh số giảm. Tuy vậy, lợi nhuận lại tăng', { alt: ['Sales fell. However, profit increased'], focus: 'Nevertheless' }],
            ['Costs rose significantly; consequently, prices went up', 'Chi phí tăng đáng kể; do đó, giá đã tăng', { alt: ['Costs rose significantly; as a result, prices went up', 'Costs rose significantly, consequently prices went up'], focus: 'consequently' }],
            ['Young people shop online, whereas older people prefer stores', 'Người trẻ mua sắm trực tuyến, trong khi người lớn tuổi thích cửa hàng hơn', { focus: 'whereas' }],
            ['There is strong evidence that training improves performance', 'Có bằng chứng rõ ràng rằng đào tạo cải thiện hiệu suất', { focus: 'evidence' }],
            ['In conclusion, the project was a success', 'Tóm lại, dự án đã thành công', { alt: ['Overall, the project was a success'], focus: 'conclusion' }]
          ],
          reading: { emoji: '📑', text: 'Remote work has become increasingly common. On the one hand, it allows employees to save commuting time and work more flexibly. Furthermore, companies can reduce office costs. On the other hand, it may weaken team communication. Consequently, many firms are adopting a hybrid model, whereby staff work from home two or three days a week.', vi: 'Làm việc từ xa ngày càng phổ biến. Một mặt, nó giúp nhân viên tiết kiệm thời gian đi lại và làm việc linh hoạt hơn. Hơn nữa, công ty có thể giảm chi phí văn phòng. Mặt khác, nó có thể làm giảm giao tiếp trong nhóm. Do đó, nhiều công ty áp dụng mô hình kết hợp, theo đó nhân viên làm việc tại nhà hai hoặc ba ngày mỗi tuần.', q: 'Theo bài, vì sao nhiều công ty chọn mô hình kết hợp (hybrid)?', options: ['Vì văn phòng quá đắt', 'Để cân bằng lợi ích và hạn chế giao tiếp nhóm', 'Vì nhân viên không thích đi làm'], answer: 1 }
        }
      ]
    }
  ]
});
