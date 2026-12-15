/*
 * TRUYỆN SONG NGỮ
 * Mỗi truyện: { id, level, title, emoji, summary, parts:[{ en, vi, who?, note?:{title, html} }], questions:[...] }
 * Câu hỏi:
 *   { type:'tf', q:'Câu khẳng định tiếng Việt', answer:true/false, explain? }
 *   { q:'Câu hỏi', options:[...], answer: chỉ số đáp án đúng, explain? }
 *   { type:'speak', sentence:'Câu cần nói', vi:'Nghĩa' }
 */
App.content.stories.push(
  {
    id: 'st-a1-new-job', level: 'A1', emoji: '🧑‍💻', title: 'Ngày đầu đi làm',
    summary: 'Minh bắt đầu công việc mới ở một công ty phần mềm.',
    parts: [
      { en: 'Today is Monday. It is Minh\'s first day at work.', vi: 'Hôm nay là thứ Hai. Đó là ngày đầu tiên đi làm của Minh.' },
      { en: 'He gets up early and wears a white shirt.', vi: 'Anh ấy dậy sớm và mặc một chiếc áo sơ mi trắng.', note: { title: 'gets up / wears', html: 'Chủ ngữ <b>He</b> nên động từ thêm <b>-s</b>: get → <b>gets</b>, wear → <b>wears</b>.' } },
      { who: 'Anna', en: 'Hello! You must be Minh. I am Anna, your manager.', vi: 'Xin chào! Chắc bạn là Minh. Tôi là Anna, quản lý của bạn.', note: { title: 'You must be...', html: '<b>You must be + tên</b> = Chắc hẳn bạn là... Câu chào thân thiện khi gặp người mới.' } },
      { who: 'Minh', en: 'Nice to meet you, Anna.', vi: 'Rất vui được gặp chị, Anna.' },
      { en: 'Anna shows Minh his desk and his new computer.', vi: 'Anna chỉ cho Minh bàn làm việc và máy tính mới của anh ấy.' },
      { who: 'Anna', en: 'This is Tom. He works in your team.', vi: 'Đây là Tom. Anh ấy làm việc trong nhóm của bạn.' },
      { who: 'Tom', en: 'Hi Minh! Do you like coffee? The coffee here is very good.', vi: 'Chào Minh! Bạn có thích cà phê không? Cà phê ở đây rất ngon.' },
      { who: 'Minh', en: 'Yes, I love coffee. Thank you!', vi: 'Có, tôi rất thích cà phê. Cảm ơn bạn!' },
      { en: 'At five o\'clock, Minh goes home. He is tired but happy.', vi: 'Lúc năm giờ, Minh về nhà. Anh ấy mệt nhưng vui.' }
    ],
    questions: [
      { type: 'tf', q: 'Anna là quản lý của Minh.', answer: true },
      { q: 'Tom mời Minh uống gì?', options: ['Trà', 'Cà phê', 'Nước cam'], answer: 1 },
      { type: 'tf', q: 'Minh về nhà lúc sáu giờ.', answer: false, explain: 'Truyện viết: “At <b>five</b> o\'clock, Minh goes home.”' },
      { type: 'speak', sentence: 'Nice to meet you', vi: 'Rất vui được gặp bạn' }
    ]
  },
  {
    id: 'st-a2-lost-wallet', level: 'A2', emoji: '👛', title: 'Chiếc ví bị mất',
    summary: 'Lan làm mất ví trên đường đi làm. Ai đã tìm thấy nó?',
    parts: [
      { en: 'Last Friday, Lan took the bus to work as usual.', vi: 'Thứ Sáu tuần trước, Lan đi xe buýt đến chỗ làm như thường lệ.', note: { title: 'took', html: '<b>took</b> là quá khứ bất quy tắc của <b>take</b>. “take the bus” = đi xe buýt.' } },
      { en: 'When she arrived at the office, she looked in her bag.', vi: 'Khi đến văn phòng, cô ấy nhìn vào túi xách.' },
      { en: 'Her wallet was not there!', vi: 'Ví của cô ấy không có ở đó!' },
      { who: 'Lan', en: 'Oh no! My money, my bank card and my ID card are in it.', vi: 'Ôi không! Tiền, thẻ ngân hàng và căn cước của tôi đều ở trong đó.' },
      { en: 'She called the bus company, but nobody had found a wallet.', vi: 'Cô ấy gọi cho công ty xe buýt, nhưng không ai tìm thấy chiếc ví nào.', note: { title: 'had found', html: '<b>had + V3</b> (quá khứ hoàn thành) – việc xảy ra trước một việc khác trong quá khứ.' } },
      { en: 'At lunchtime, a young man came to the reception desk.', vi: 'Vào giờ trưa, một chàng trai trẻ đến quầy lễ tân.' },
      { who: 'Young man', en: 'Excuse me, I found this wallet on the bus. The address of this company was on a business card inside.', vi: 'Xin lỗi, tôi nhặt được chiếc ví này trên xe buýt. Địa chỉ công ty này có trên một tấm danh thiếp bên trong.' },
      { who: 'Lan', en: 'Thank you so much! You are very kind. Can I buy you lunch?', vi: 'Cảm ơn anh rất nhiều! Anh thật tốt bụng. Tôi mời anh bữa trưa nhé?' },
      { en: 'They had lunch together, and they became good friends.', vi: 'Họ ăn trưa cùng nhau và trở thành bạn tốt.' }
    ],
    questions: [
      { q: 'Lan làm mất ví ở đâu?', options: ['Ở văn phòng', 'Trên xe buýt', 'Ở nhà hàng'], answer: 1 },
      { q: 'Vì sao chàng trai biết mang ví đến công ty?', options: ['Vì Lan gọi điện cho anh', 'Vì trong ví có danh thiếp ghi địa chỉ công ty', 'Vì anh làm ở công ty đó'], answer: 1 },
      { type: 'tf', q: 'Công ty xe buýt đã trả lại ví cho Lan.', answer: false },
      { type: 'tf', q: 'Cuối cùng Lan mời chàng trai ăn trưa.', answer: true }
    ]
  },
  {
    id: 'st-a2-dinner', level: 'A2', emoji: '🍜', title: 'Mời khách ăn tối',
    summary: 'Nam đưa khách hàng nước ngoài đi ăn món Việt.',
    parts: [
      { en: 'Mr. Brown is a client from Australia. He is visiting Hanoi for the first time.', vi: 'Ông Brown là khách hàng đến từ Úc. Ông ấy đến thăm Hà Nội lần đầu tiên.' },
      { who: 'Nam', en: 'Would you like to try some Vietnamese food tonight?', vi: 'Tối nay ông có muốn thử món ăn Việt Nam không?', note: { title: 'Would you like to...?', html: 'Lời mời lịch sự: <b>Would you like to + V?</b>' } },
      { who: 'Mr. Brown', en: 'I would love to! I have heard that pho is delicious.', vi: 'Tôi rất muốn! Tôi nghe nói phở rất ngon.' },
      { en: 'They went to a small restaurant in the Old Quarter.', vi: 'Họ đến một nhà hàng nhỏ ở Phố Cổ.' },
      { who: 'Nam', en: 'This is bun cha. It is grilled pork with rice noodles. It is more famous than pho in this area.', vi: 'Đây là bún chả. Đó là thịt lợn nướng ăn với bún. Ở khu này nó nổi tiếng hơn cả phở.', note: { title: 'more famous than', html: 'So sánh hơn với tính từ dài: <b>more + adj + than</b>.' } },
      { who: 'Mr. Brown', en: 'Wow, it is the best meal I have had this year!', vi: 'Ồ, đây là bữa ăn ngon nhất tôi được ăn trong năm nay!' },
      { en: 'After dinner, Mr. Brown said he would sign the contract the next day.', vi: 'Sau bữa tối, ông Brown nói rằng ông sẽ ký hợp đồng vào ngày hôm sau.' }
    ],
    questions: [
      { q: 'Ông Brown đến từ đâu?', options: ['Anh', 'Úc', 'Mỹ'], answer: 1 },
      { q: 'Bún chả là gì?', options: ['Thịt lợn nướng ăn với bún', 'Một loại phở bò', 'Gỏi cuốn'], answer: 0 },
      { type: 'tf', q: 'Ông Brown không thích món ăn.', answer: false },
      { type: 'speak', sentence: 'Would you like to try some Vietnamese food?', vi: 'Bạn có muốn thử món ăn Việt Nam không?' }
    ]
  },
  {
    id: 'st-b1-missing-file', level: 'B1', emoji: '🕵️', title: 'Tập tin biến mất',
    summary: 'Bản thuyết trình quan trọng biến mất ngay trước buổi họp với nhà đầu tư. Ai là người chịu trách nhiệm?',
    parts: [
      { en: 'At 8 a.m., the office was quiet. The investors were arriving at ten.', vi: 'Lúc 8 giờ sáng, văn phòng yên tĩnh. Các nhà đầu tư sẽ đến lúc mười giờ.' },
      { who: 'Sarah', en: 'Has anyone seen the presentation file? It is not on the shared drive!', vi: 'Có ai thấy tập tin thuyết trình không? Nó không có trên ổ chung!', note: { title: 'Has anyone seen...?', html: 'Hiện tại hoàn thành <b>has + V3</b> để hỏi về việc đến thời điểm hiện tại.' } },
      { en: 'Everyone stopped working and looked at each other.', vi: 'Mọi người ngừng làm việc và nhìn nhau.' },
      { who: 'Tom', en: 'I worked on it until midnight yesterday. I saved it before I left.', vi: 'Tôi đã làm nó đến nửa đêm hôm qua. Tôi đã lưu nó trước khi về.' },
      { who: 'Linh', en: 'The IT team updated the system last night. Maybe the file was moved.', vi: 'Nhóm IT đã cập nhật hệ thống tối qua. Có lẽ tập tin đã bị di chuyển.', note: { title: 'was moved', html: 'Câu bị động quá khứ: <b>was + V3</b>. Không biết ai đã di chuyển, nên dùng bị động.' } },
      { en: 'Sarah called the IT department. They checked the server carefully.', vi: 'Sarah gọi cho phòng IT. Họ kiểm tra máy chủ cẩn thận.' },
      { who: 'IT staff', en: 'We found it. During the update, some files were copied to a backup folder.', vi: 'Chúng tôi tìm thấy rồi. Trong lúc cập nhật, một số tập tin đã được sao chép vào thư mục sao lưu.' },
      { who: 'Sarah', en: 'Thank goodness! If we had lost it, we would have been in big trouble.', vi: 'Ơn trời! Nếu chúng ta làm mất nó, chúng ta đã gặp rắc rối lớn rồi.', note: { title: 'Câu điều kiện loại 3', html: '<b>If + had + V3, would have + V3</b> – giả định trái với quá khứ (thực tế là đã không mất).' } },
      { en: 'The meeting went well. After that, the team decided to keep two copies of every important file.', vi: 'Cuộc họp diễn ra tốt đẹp. Sau đó, nhóm quyết định lưu hai bản sao cho mọi tập tin quan trọng.' }
    ],
    questions: [
      { type: 'tf', q: 'Tom đã lưu tập tin trước khi về.', answer: true },
      { q: 'Tập tin thực ra ở đâu?', options: ['Trên máy tính của Tom', 'Trong thư mục sao lưu', 'Đã bị xoá vĩnh viễn'], answer: 1 },
      { q: 'Bài học nhóm rút ra là gì?', options: ['Không cập nhật hệ thống nữa', 'Luôn lưu hai bản sao cho tập tin quan trọng', 'Làm việc đến nửa đêm'], answer: 1 },
      { type: 'tf', q: 'Nhà đầu tư đến lúc 8 giờ sáng.', answer: false, explain: '“The investors were arriving at <b>ten</b>.”' }
    ]
  },
  {
    id: 'st-b2-negotiation', level: 'B2', emoji: '💼', title: 'Cuộc đàm phán khó khăn',
    summary: 'Mai phải thuyết phục một nhà cung cấp lớn giảm giá mà không làm hỏng mối quan hệ.',
    parts: [
      { en: 'Mai\'s company needed a new supplier of packaging, and the deadline was tight.', vi: 'Công ty của Mai cần một nhà cung cấp bao bì mới, và thời hạn rất gấp.' },
      { en: 'The best supplier in the region, GreenPack, had quoted a price that was fifteen percent above their budget.', vi: 'Nhà cung cấp tốt nhất trong khu vực, GreenPack, đã báo giá cao hơn ngân sách của họ mười lăm phần trăm.', note: { title: 'quoted a price', html: '<b>quote a price</b> = báo giá. <b>above budget</b> = vượt ngân sách.' } },
      { who: 'Mai', en: 'We really like the quality of your products. However, the price is somewhat higher than we expected.', vi: 'Chúng tôi rất thích chất lượng sản phẩm của các anh. Tuy nhiên, giá hơi cao hơn chúng tôi dự kiến.', note: { title: 'somewhat', html: 'Từ rào đón <b>somewhat</b> (hơi, phần nào) làm lời phàn nàn nhẹ nhàng hơn.' } },
      { who: 'David', en: 'I understand, but our materials are eco-friendly, which makes production more expensive.', vi: 'Tôi hiểu, nhưng nguyên liệu của chúng tôi thân thiện với môi trường, điều này làm sản xuất đắt hơn.' },
      { who: 'Mai', en: 'What if we signed a two-year contract instead of one? Would you be able to lower the price then?', vi: 'Nếu chúng tôi ký hợp đồng hai năm thay vì một năm thì sao? Khi đó anh có thể giảm giá không?', note: { title: 'What if + quá khứ...?', html: 'Đề xuất giả định: <b>What if we signed...?</b> nghe mềm mỏng hơn <i>We will sign...</i>' } },
      { who: 'David', en: 'That could work. If you committed to two years, we could offer an eight percent discount.', vi: 'Điều đó có thể được. Nếu các chị cam kết hai năm, chúng tôi có thể giảm tám phần trăm.' },
      { who: 'Mai', en: 'Could we meet halfway at ten percent, provided that we pay within fifteen days?', vi: 'Chúng ta có thể gặp nhau ở mức mười phần trăm được không, với điều kiện chúng tôi thanh toán trong mười lăm ngày?', note: { title: 'provided that', html: '<b>provided that</b> = với điều kiện là (trang trọng hơn <i>if</i>).' } },
      { who: 'David', en: 'Faster payment would help our cash flow. All right, it\'s a deal.', vi: 'Thanh toán nhanh hơn sẽ giúp dòng tiền của chúng tôi. Được rồi, thoả thuận vậy nhé.' },
      { en: 'Both sides left the meeting satisfied: it was a genuine win-win situation.', vi: 'Cả hai bên rời cuộc họp đều hài lòng: đó thực sự là tình huống đôi bên cùng có lợi.' }
    ],
    questions: [
      { q: 'Vì sao giá của GreenPack cao?', options: ['Vì họ là công ty mới', 'Vì nguyên liệu thân thiện môi trường', 'Vì phí vận chuyển xa'], answer: 1 },
      { q: 'Mai đề nghị gì để đổi lấy mức giảm 10%?', options: ['Đặt hàng gấp đôi', 'Ký hợp đồng 2 năm và thanh toán trong 15 ngày', 'Tự vận chuyển hàng'], answer: 1 },
      { type: 'tf', q: 'Kết quả đàm phán là mức giảm 8%.', answer: false, explain: 'Hai bên “meet halfway at <b>ten</b> percent”.' },
      { type: 'speak', sentence: 'Could we meet halfway?', vi: 'Chúng ta có thể mỗi bên nhượng một chút không?' }
    ]
  },
  {
    id: 'st-c1-crisis', level: 'C1', emoji: '🔥', title: 'Xử lý khủng hoảng truyền thông',
    summary: 'Một bài đăng tiêu cực lan truyền trên mạng xã hội. Đội ngũ của Linh có 24 giờ để phản hồi.',
    parts: [
      { en: 'On Sunday evening, a customer\'s complaint about a faulty product went viral.', vi: 'Tối Chủ nhật, lời phàn nàn của một khách hàng về sản phẩm lỗi đã lan truyền chóng mặt.', note: { title: 'went viral', html: '<b>go viral</b> = lan truyền rộng rãi trên mạng.' } },
      { en: 'By Monday morning, the post had been shared more than fifty thousand times.', vi: 'Đến sáng thứ Hai, bài đăng đã được chia sẻ hơn năm mươi nghìn lần.', note: { title: 'had been shared', html: 'Bị động quá khứ hoàn thành: <b>had been + V3</b>.' } },
      { who: 'Linh', en: 'Under no circumstances should we ignore this. Silence would be interpreted as arrogance.', vi: 'Tuyệt đối không được làm ngơ chuyện này. Im lặng sẽ bị hiểu là kiêu ngạo.', note: { title: 'Đảo ngữ', html: '<b>Under no circumstances should we...</b> – đảo <b>should</b> lên trước chủ ngữ để nhấn mạnh.' } },
      { who: 'David', en: 'Arguably, the complaint is somewhat exaggerated. Should we point that out?', vi: 'Có thể cho rằng lời phàn nàn hơi phóng đại. Chúng ta có nên chỉ ra điều đó không?' },
      { who: 'Linh', en: 'I see your point, but contradicting the customer publicly could backfire. Our priority is to rebuild trust.', vi: 'Tôi hiểu ý anh, nhưng phản bác khách hàng công khai có thể phản tác dụng. Ưu tiên của chúng ta là xây dựng lại niềm tin.', note: { title: 'backfire', html: '<b>backfire</b> = phản tác dụng, gây hậu quả ngược lại.' } },
      { en: 'Within hours, the team published an apology, offered a full refund and announced an independent quality review.', vi: 'Trong vòng vài giờ, nhóm đăng lời xin lỗi, đề nghị hoàn tiền toàn bộ và thông báo một cuộc rà soát chất lượng độc lập.' },
      { en: 'Not only did the response calm the situation, but it also earned praise from many customers.', vi: 'Phản hồi đó không những làm dịu tình hình mà còn nhận được lời khen từ nhiều khách hàng.' },
      { who: 'Linh', en: 'The bottom line is that transparency pays off, even when it is uncomfortable.', vi: 'Điều cốt lõi là sự minh bạch luôn đáng giá, kể cả khi nó không dễ chịu.' }
    ],
    questions: [
      { q: 'Vì sao Linh không muốn phản bác khách hàng?', options: ['Vì khách hàng hoàn toàn đúng', 'Vì có thể phản tác dụng; ưu tiên là lấy lại niềm tin', 'Vì không có thời gian'], answer: 1 },
      { q: 'Đội ngũ đã KHÔNG làm điều nào?', options: ['Đăng lời xin lỗi', 'Hoàn tiền toàn bộ', 'Kiện khách hàng'], answer: 2 },
      { type: 'tf', q: '“Went viral” nghĩa là lan truyền rộng rãi.', answer: true },
      { type: 'speak', sentence: 'The bottom line is that transparency pays off', vi: 'Điều cốt lõi là sự minh bạch luôn đáng giá' }
    ]
  }
);
