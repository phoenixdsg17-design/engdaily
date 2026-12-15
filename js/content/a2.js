/* CẤP ĐỘ A2 – SƠ CẤP */
App.addLevel({
  id: 'A2',
  name: 'Sơ cấp',
  desc: 'Kể chuyện quá khứ, nói kế hoạch tương lai, giao tiếp cơ bản ở văn phòng và so sánh.',
  units: [
    {
      title: 'Quá khứ và tương lai',
      desc: 'Hôm qua bạn làm gì? Ngày mai bạn sẽ làm gì?',
      color: '#8b5cf6',
      lessons: [
        {
          title: 'Quá khứ đơn: có quy tắc',
          icon: '⏪',
          goal: 'Thêm -ed cho động từ để nói việc đã xảy ra.',
          words: [
            ['yesterday', 'hôm qua', '📆'], ['last week', 'tuần trước', '🗓️'], ['ago', 'cách đây', '⌛'], ['visit', 'thăm', '🧳'],
            ['watch', 'xem', '📺'], ['call', 'gọi điện', '📞'], ['finish', 'hoàn thành', '✅'], ['start', 'bắt đầu', '🚦']
          ],
          tip: 'Quá khứ đơn diễn tả việc đã xong trong quá khứ. Động từ có quy tắc thêm <b>-ed</b>: <em>work → worked</em>, <em>call → called</em>, <em>finish → finished</em>.<br>Động từ tận cùng bằng <b>e</b> chỉ thêm <b>-d</b>: <em>live → lived</em>.<br>Phủ định: <b>didn\'t</b> + nguyên mẫu: <em>I didn\'t call</em>. Câu hỏi: <b>Did</b> you call?',
          table: {
            title: 'Hiện tại hay Quá khứ',
            rows: [['Yesterday I', 'worked', 'late'], ['Every day I', 'work', 'late'], ['Last week she', 'visited', 'Hue'], ['He usually', 'visits', 'Hue'], ['Two days ago we', 'finished', 'the report'], ['We always', 'finish', 'on time']],
            blank: 1, options: ['worked', 'work', 'visited', 'visits', 'finished', 'finish'],
            explain: 'Có dấu hiệu quá khứ (<b>yesterday, last week, ago</b>) → dùng dạng <b>-ed</b>. Có dấu hiệu thói quen (<b>every day, usually, always</b>) → thì hiện tại.'
          },
          sentences: [
            ['I worked late yesterday', 'Hôm qua tôi làm việc muộn', { alt: ['Yesterday I worked late'], focus: 'worked', explain: '<b>yesterday</b> là dấu hiệu quá khứ nên <b>work</b> → <b>worked</b>.' }],
            ['She called me last night', 'Cô ấy đã gọi cho tôi tối qua', { focus: 'called' }],
            ['We finished the project last week', 'Chúng tôi đã hoàn thành dự án tuần trước', { alt: ['Last week we finished the project'], focus: 'finished' }],
            ['They visited Hanoi two years ago', 'Họ đã đến thăm Hà Nội cách đây hai năm', { focus: 'visited', explain: '<b>ago</b> đứng sau khoảng thời gian: <i>two years ago</i> = cách đây hai năm.' }],
            ["I didn't watch TV", 'Tôi đã không xem TV', { alt: ['I did not watch TV'], explain: "Sau <b>didn't</b>, động từ ở dạng nguyên mẫu: <b>watch</b>, không phải <i>watched</i>." }],
            ['Did you call the customer?', 'Bạn đã gọi cho khách hàng chưa?', { focus: 'customer' }]
          ],
          dialogs: [
            { who: 'Boss', line: 'Did you finish the report?', q: 'Sếp hỏi về điều gì?', options: ['Bản báo cáo', 'Kỳ nghỉ'], answer: 0,
              replies: ['Yes, I finished it this morning.', 'I like reports.'], reply: 0, replyVi: 'Vâng, tôi đã hoàn thành sáng nay.' }
          ]
        },
        {
          title: 'Quá khứ: bất quy tắc',
          icon: '🔀',
          goal: 'Các động từ bất quy tắc thường gặp nhất.',
          words: [
            ['went', 'đã đi (go)', '🚶'], ['had', 'đã có / đã ăn (have)', '🍽️'], ['saw', 'đã thấy (see)', '👀'], ['ate', 'đã ăn (eat)', '🍜'],
            ['bought', 'đã mua (buy)', '🛍️'], ['made', 'đã làm (make)', '🛠️'], ['met', 'đã gặp (meet)', '🤝'], ['took', 'đã lấy / đi (take)', '🚕']
          ],
          tip: 'Nhiều động từ thông dụng <b>không</b> thêm -ed mà đổi hẳn dạng:<table><tr><td>go → <b>went</b></td><td>have → <b>had</b></td></tr><tr><td>see → <b>saw</b></td><td>eat → <b>ate</b></td></tr><tr><td>buy → <b>bought</b></td><td>make → <b>made</b></td></tr><tr><td>meet → <b>met</b></td><td>take → <b>took</b></td></tr></table>Mẹo: học thuộc 3–4 động từ mỗi ngày.',
          sentences: [
            ['I went to the office early', 'Tôi đã đến văn phòng sớm', { focus: 'went', explain: '<b>go</b> là động từ bất quy tắc, quá khứ là <b>went</b>.' }],
            ['We had a meeting yesterday', 'Hôm qua chúng tôi đã có một cuộc họp', { focus: 'had' }],
            ['She bought a new laptop', 'Cô ấy đã mua một chiếc laptop mới', { alt: ['She bought a new computer'], focus: 'bought' }],
            ['I met my manager this morning', 'Sáng nay tôi đã gặp quản lý của tôi', { focus: 'met' }],
            ['He took a taxi to the airport', 'Anh ấy đã đi taxi ra sân bay', { focus: 'took' }],
            ['They ate pho for breakfast', 'Họ đã ăn phở vào bữa sáng', { focus: 'ate' }]
          ],
          reading: { emoji: '✈️', text: 'Last month I went to Singapore for work. I met many new customers. I had a lot of meetings, but I also saw the beautiful city. I bought some gifts for my family.', vi: 'Tháng trước tôi đi Singapore công tác. Tôi gặp nhiều khách hàng mới. Tôi có rất nhiều cuộc họp, nhưng tôi cũng được ngắm thành phố xinh đẹp. Tôi mua vài món quà cho gia đình.', q: 'Người viết đến Singapore để làm gì?', options: ['Đi du lịch cùng gia đình', 'Đi công tác', 'Đi học'], answer: 1 }
        },
        {
          title: 'Tương lai: will và going to',
          icon: '🔮',
          goal: 'Nói kế hoạch, dự định và quyết định tức thì.',
          words: [
            ['tomorrow', 'ngày mai', '🌄'], ['next week', 'tuần sau', '➡️'], ['plan', 'kế hoạch', '📝'], ['travel', 'đi du lịch', '🧳'],
            ['probably', 'có lẽ', '🤔'], ['soon', 'sớm, chẳng bao lâu', '⏳'], ['help', 'giúp đỡ', '🆘'], ['later', 'sau, lát nữa', '🕘']
          ],
          tip: '<b>be going to</b> + động từ: kế hoạch đã định trước.<br><em>I am going to visit my parents next week.</em><br><br><b>will</b> + động từ: quyết định ngay lúc nói, lời hứa, dự đoán.<br><em>The phone is ringing. I will answer it.</em><br><em>I think it will rain.</em>',
          sentences: [
            ['I am going to travel next week', 'Tuần sau tôi sẽ đi du lịch', { alt: ["I'm going to travel next week"], focus: 'going', explain: 'Kế hoạch đã định trước → dùng <b>am going to</b>.' }],
            ['I will call you later', 'Tôi sẽ gọi cho bạn sau', { alt: ["I'll call you later"], focus: 'later', explain: 'Lời hứa / quyết định tức thì → dùng <b>will</b>.' }],
            ['She is going to start a new job', 'Cô ấy sắp bắt đầu một công việc mới', { alt: ["She's going to start a new job"], focus: 'start' }],
            ['It will probably rain tomorrow', 'Ngày mai có lẽ trời sẽ mưa', { focus: 'probably', explain: '<b>probably</b> đứng sau <b>will</b>.' }],
            ['Don\'t worry, I will help you', 'Đừng lo, tôi sẽ giúp bạn', { alt: ["Don't worry, I'll help you"], focus: 'help' }],
            ['What are you going to do tomorrow?', 'Ngày mai bạn định làm gì?', { focus: 'tomorrow' }]
          ],
          dialogs: [
            { who: 'Mike', line: 'This box is very heavy!', q: 'Mike gặp vấn đề gì?', options: ['Cái hộp rất nặng', 'Anh ấy bị muộn'], answer: 0,
              replies: ['I will help you.', 'I am going to travel.'], reply: 0, replyVi: 'Tôi sẽ giúp bạn.', explain: 'Quyết định giúp ngay lúc đó → dùng <b>will</b>.' }
          ]
        }
      ]
    },
    {
      title: 'Ở nơi làm việc',
      desc: 'Từ vựng văn phòng, gọi điện, so sánh',
      color: '#0ea5e9',
      lessons: [
        {
          title: 'Ở văn phòng',
          icon: '🏢',
          goal: 'Từ vựng văn phòng và thì hiện tại tiếp diễn (đang làm gì).',
          words: [
            ['meeting', 'cuộc họp', '👥'], ['email', 'thư điện tử', '📧'], ['deadline', 'hạn chót', '⏰'], ['colleague', 'đồng nghiệp', '🧑‍🤝‍🧑'],
            ['manager', 'quản lý', '🧑‍💼'], ['report', 'báo cáo', '📊'], ['project', 'dự án', '📁'], ['busy', 'bận', '🏃']
          ],
          tip: 'Hiện tại tiếp diễn: <b>am / is / are + V-ing</b> – việc đang xảy ra lúc nói.<ul><li>I <em>am writing</em> an email.</li><li>She <em>is talking</em> to a customer.</li><li>They <em>are having</em> a meeting.</li></ul>Dấu hiệu: <b>now, right now, at the moment</b>.',
          table: {
            title: 'Am, Is hay Are + V-ing',
            rows: [['I', 'am', 'writing a report'], ['My manager', 'is', 'busy now'], ['We', 'are', 'having a meeting'], ['She', 'is', 'calling a customer'], ['They', 'are', 'working on a project'], ['The printer', 'is', 'not working']],
            blank: 1, options: ['am', 'is', 'are'],
            explain: 'Thì hiện tại tiếp diễn dùng <b>am/is/are</b> giống động từ to be: I → am, số ít → is, số nhiều → are.'
          },
          sentences: [
            ['I am writing an email', 'Tôi đang viết email', { alt: ["I'm writing an email"], focus: 'writing' }],
            ['My manager is in a meeting', 'Quản lý của tôi đang họp', { alt: ['My manager is in a meeting now'], focus: 'meeting', explain: '<b>in a meeting</b> = đang họp.' }],
            ['The deadline is on Friday', 'Hạn chót là vào thứ Sáu', { focus: 'deadline' }],
            ['We are working on a new project', 'Chúng tôi đang làm một dự án mới', { alt: ["We're working on a new project"], focus: 'project', explain: '<b>work on</b> + dự án/việc = làm, xử lý việc gì.' }],
            ['Sorry, I am busy right now', 'Xin lỗi, bây giờ tôi đang bận', { alt: ["Sorry, I'm busy right now", "Sorry, I'm busy now"], focus: 'busy' }],
            ['Can you send me the report?', 'Bạn có thể gửi cho tôi bản báo cáo không?', { alt: ['Could you send me the report?'], focus: 'report' }]
          ],
          reading: { emoji: '💻', text: 'It is Monday morning. Nam is reading his emails. His colleagues are preparing for a big meeting. The manager is talking on the phone. Everyone is busy because the deadline is tomorrow.', vi: 'Đó là sáng thứ Hai. Nam đang đọc email. Các đồng nghiệp của anh đang chuẩn bị cho một cuộc họp lớn. Quản lý đang nói chuyện điện thoại. Mọi người đều bận vì hạn chót là ngày mai.', q: 'Vì sao mọi người bận?', options: ['Vì hôm nay là thứ Hai', 'Vì hạn chót là ngày mai', 'Vì quản lý đi vắng'], answer: 1 }
        },
        {
          title: 'Gọi điện và hẹn lịch',
          icon: '📞',
          goal: 'Lời đề nghị lịch sự với Could / Would và đặt lịch hẹn.',
          words: [
            ['appointment', 'cuộc hẹn', '📅'], ['available', 'rảnh, có thể', '🟢'], ['message', 'tin nhắn', '💬'], ['speak to', 'nói chuyện với', '🗣️'],
            ['hold on', 'giữ máy', '⏸️'], ['call back', 'gọi lại', '🔁'], ['confirm', 'xác nhận', '✔️'], ['schedule', 'lịch trình', '🗓️']
          ],
          tip: 'Đề nghị lịch sự:<ul><li><b>Could you</b> + động từ...? (Bạn có thể... được không?)</li><li><b>Would you like</b> + danh từ / to + động từ...? (Bạn có muốn...?)</li><li><b>May I</b> speak to Mr. Nam? (Tôi có thể nói chuyện với ông Nam không?)</li></ul>Trên điện thoại: <em>This is Lan speaking</em> = Tôi là Lan đây.',
          sentences: [
            ['May I speak to Mr. Nam, please?', 'Tôi có thể nói chuyện với ông Nam được không?', { alt: ['Can I speak to Mr. Nam, please?', 'Could I speak to Mr. Nam, please?'], focus: 'speak' }],
            ['Please hold on a moment', 'Vui lòng giữ máy một chút', { alt: ['Hold on a moment, please', 'Please hold on'], focus: 'hold' }],
            ['Could you call me back later?', 'Bạn có thể gọi lại cho tôi sau không?', { alt: ['Can you call me back later?'], focus: 'back' }],
            ['Are you available on Tuesday?', 'Bạn có rảnh vào thứ Ba không?', { alt: ['Are you free on Tuesday?'], focus: 'available' }],
            ['Would you like to leave a message?', 'Bạn có muốn để lại lời nhắn không?', { focus: 'message' }],
            ['I would like to confirm my appointment', 'Tôi muốn xác nhận lịch hẹn của tôi', { alt: ["I'd like to confirm my appointment"], focus: 'confirm' }]
          ],
          dialogs: [
            { who: 'Sarah', line: 'Good morning, ABC Company. How can I help you?', q: 'Sarah làm gì?', options: ['Trả lời điện thoại công ty', 'Gọi đặt đồ ăn'], answer: 0,
              replies: ['May I speak to the manager, please?', 'I went to Singapore.'], reply: 0, replyVi: 'Tôi có thể nói chuyện với quản lý được không?' },
            { who: 'Sarah', line: 'He is not available right now. Would you like to leave a message?', q: 'Người quản lý thế nào?', options: ['Đang không thể nghe máy', 'Đang ở ngay đó'], answer: 0,
              replies: ['Yes, please ask him to call me back.', 'No, I like coffee.'], reply: 0, replyVi: 'Vâng, nhờ anh ấy gọi lại cho tôi.' }
          ]
        },
        {
          title: 'So sánh',
          icon: '⚖️',
          goal: 'So sánh hơn (-er / more) và so sánh nhất (-est / the most).',
          words: [
            ['cheap', 'rẻ', '🏷️'], ['expensive', 'đắt', '💎'], ['big', 'to, lớn', '🐘'], ['small', 'nhỏ', '🐭'],
            ['fast', 'nhanh', '⚡'], ['good', 'tốt', '👍'], ['better', 'tốt hơn', '🔝'], ['the best', 'tốt nhất', '🏆']
          ],
          tip: '<b>Tính từ ngắn</b> (1 âm tiết): thêm <b>-er</b> / <b>-est</b>: cheap → <em>cheaper</em> → <em>the cheapest</em>. (big → <em>bigger</em>, gấp đôi phụ âm)<br><b>Tính từ dài</b>: <b>more</b> / <b>the most</b>: expensive → <em>more expensive</em> → <em>the most expensive</em>.<br><b>Bất quy tắc</b>: good → <em>better</em> → <em>the best</em>; bad → <em>worse</em> → <em>the worst</em>.<br>So sánh hơn dùng <b>than</b>: <em>This phone is cheaper than that one.</em>',
          table: {
            title: 'Dạng so sánh đúng',
            rows: [['This laptop is', 'cheaper', 'than that one'], ['A car is', 'more expensive', 'than a bike'], ['My new job is', 'better', 'than my old job'], ['Hanoi is', 'bigger', 'than Hue'], ['This is', 'the best', 'restaurant in town'], ['Trains are', 'faster', 'than buses']],
            blank: 1, options: ['cheaper', 'more expensive', 'better', 'bigger', 'the best', 'faster'],
            explain: 'Tính từ ngắn thêm <b>-er</b>, tính từ dài dùng <b>more</b>. <b>good</b> là bất quy tắc: <b>better</b> / <b>the best</b>.'
          },
          sentences: [
            ['This phone is cheaper than that one', 'Điện thoại này rẻ hơn cái kia', { focus: 'cheaper', explain: '<b>cheap</b> là tính từ ngắn → <b>cheaper than</b>. <b>that one</b> = cái kia (tránh lặp lại “phone”).' }],
            ['A taxi is more expensive than a bus', 'Đi taxi đắt hơn đi xe buýt', { focus: 'expensive' }],
            ['My English is better now', 'Tiếng Anh của tôi bây giờ tốt hơn rồi', { alt: ['My English is better than before'], focus: 'better' }],
            ['This is the best coffee in Hanoi', 'Đây là cà phê ngon nhất Hà Nội', { focus: 'best', explain: 'So sánh nhất của <b>good</b> là <b>the best</b>.' }],
            ['The new office is bigger', 'Văn phòng mới rộng hơn', { focus: 'bigger', explain: '<b>big</b> → gấp đôi g rồi thêm -er: <b>bigger</b>.' }],
            ['Which one is faster?', 'Cái nào nhanh hơn?', { focus: 'faster' }]
          ]
        }
      ]
    }
  ]
});
