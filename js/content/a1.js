/*
 * CẤP ĐỘ A1 – CƠ BẢN
 * Xem README.md để biết cách thêm bài. Mỗi bài gồm:
 *   words:     [ ['từ', 'nghĩa', 'emoji'], ... ]
 *   tip:       ghi chú ngữ pháp (HTML)
 *   table:     bảng ngữ pháp chọn dạng đúng
 *   sentences: [ ['câu tiếng Anh', 'nghĩa tiếng Việt', { explain, alt:[cách dịch khác], focus:'từ chính' }], ... ]
 *   dialogs:   hội thoại nghe – trả lời
 *   reading:   đoạn đọc hiểu
 */
App.addLevel({
  id: 'A1',
  name: 'Cơ bản',
  desc: 'Làm quen với tiếng Anh: chào hỏi, giới thiệu bản thân, câu đơn giản ở thì hiện tại và các chủ đề hằng ngày.',
  units: [
    {
      title: 'Xin chào!',
      desc: 'Chào hỏi, giới thiệu bản thân và gia đình',
      color: '#3b82f6',
      lessons: [
        {
          title: 'Chào hỏi',
          icon: '👋',
          goal: 'Chào hỏi, cảm ơn, xin lỗi và động từ to be (am / is / are).',
          intro: { title: 'Lời chào', text: 'Một lời chào đúng lúc giúp bạn tạo thiện cảm ngay từ giây đầu tiên, ở công ty lẫn ngoài đời.' },
          words: [
            ['hello', 'xin chào', '👋'], ['good morning', 'chào buổi sáng', '🌅'], ['goodbye', 'tạm biệt', '🙋'],
            ['thank you', 'cảm ơn', '🙏'], ['sorry', 'xin lỗi', '😔'], ['please', 'làm ơn', '🤲'],
            ['name', 'tên', '📛'], ['nice', 'vui, tốt đẹp', '😊']
          ],
          tip: 'Động từ <b>to be</b> nghĩa là “là / thì / ở”. Nó đổi theo chủ ngữ:<br><table><tr><td><b>I</b></td><td><em>am</em></td></tr><tr><td><b>He / She / It</b></td><td><em>is</em></td></tr><tr><td><b>You / We / They</b></td><td><em>are</em></td></tr></table>Viết tắt: I am = <b>I\'m</b>, you are = <b>you\'re</b>, he is = <b>he\'s</b>.',
          table: {
            title: 'Am, Is hay Are',
            rows: [['I', 'am', 'Lan'], ['You', 'are', 'nice'], ['He', 'is', 'Tom'], ['She', 'is', 'here'], ['We', 'are', 'friends'], ['They', 'are', 'happy']],
            blank: 1, options: ['am', 'is', 'are'],
            explain: '<b>I</b> đi với <b>am</b>. <b>He, She, It</b> (số ít) đi với <b>is</b>. <b>You, We, They</b> đi với <b>are</b>.'
          },
          sentences: [
            ['Hello, my name is Lan', 'Xin chào, tên tôi là Lan', { alt: ["Hello, I'm Lan", 'Hello, I am Lan', 'Hi, my name is Lan'], explain: '<b>My name is ...</b> = Tên tôi là ... Đây là cách giới thiệu tên phổ biến nhất.' }],
            ['Nice to meet you', 'Rất vui được gặp bạn', { explain: 'Câu nói khi gặp ai đó lần đầu. Đáp lại: <b>Nice to meet you too</b>.' }],
            ['Good morning, how are you?', 'Chào buổi sáng, bạn khoẻ không?', { focus: 'morning' }],
            ['I am fine, thank you', 'Tôi khoẻ, cảm ơn bạn', { alt: ["I'm fine, thank you", "I'm fine, thanks", 'I am fine, thanks'], focus: 'fine' }],
            ['I am sorry', 'Tôi xin lỗi', { alt: ["I'm sorry"] }],
            ['Thank you very much', 'Cảm ơn bạn rất nhiều', { alt: ['Thanks a lot', 'Thank you so much'] }]
          ],
          dialogs: [
            { who: 'Anna', line: 'Hi, I am Anna. Nice to meet you!', q: 'Anna đang làm gì?', options: ['Giới thiệu bản thân', 'Nói lời tạm biệt'], answer: 0,
              replies: ['Nice to meet you too. I am Nam.', 'Goodbye, see you tomorrow.'], reply: 0, replyVi: 'Mình cũng rất vui được gặp bạn. Mình là Nam.' }
          ]
        },
        {
          title: 'Nghề nghiệp của tôi',
          icon: '💼',
          goal: 'Nói tên, quê quán, nghề nghiệp. Dùng a / an.',
          words: [
            ['teacher', 'giáo viên', '👩‍🏫'], ['engineer', 'kỹ sư', '👷'], ['doctor', 'bác sĩ', '👨‍⚕️'], ['nurse', 'y tá', '👩‍⚕️'],
            ['student', 'sinh viên', '🎓'], ['accountant', 'kế toán', '🧮'], ['office worker', 'nhân viên văn phòng', '🧑‍💼'], ['from', 'đến từ', '📍']
          ],
          tip: 'Trước danh từ số ít đếm được, dùng <b>a</b> hoặc <b>an</b>:<ul><li><b>a</b> + phụ âm: <em>a teacher, a doctor, a student</em></li><li><b>an</b> + nguyên âm (a, e, i, o, u): <em>an engineer, an accountant, an office worker</em></li></ul>Hỏi nghề: <b>What do you do?</b> → <b>I am a nurse.</b>',
          table: {
            title: 'A hay An',
            rows: [['I am', 'a', 'teacher'], ['She is', 'an', 'engineer'], ['He is', 'a', 'doctor'], ['I am', 'an', 'accountant'], ['You are', 'a', 'student'], ['He is', 'an', 'office worker']],
            blank: 1, options: ['a', 'an'],
            explain: 'Nhìn âm đầu của từ phía sau: nguyên âm (e, a, o...) thì dùng <b>an</b>, còn lại dùng <b>a</b>.'
          },
          sentences: [
            ['I am an engineer', 'Tôi là kỹ sư', { alt: ["I'm an engineer"], explain: '<b>engineer</b> bắt đầu bằng nguyên âm <b>e</b> nên dùng <b>an</b>.' }],
            ['She is a nurse', 'Cô ấy là y tá', { alt: ["She's a nurse"] }],
            ['I am from Vietnam', 'Tôi đến từ Việt Nam', { alt: ["I'm from Vietnam", 'I come from Vietnam'], focus: 'from' }],
            ['What do you do?', 'Bạn làm nghề gì?', { explain: '<b>What do you do?</b> là câu hỏi nghề nghiệp, lịch sự hơn <i>What is your job?</i>' }],
            ['My father is a doctor', 'Bố tôi là bác sĩ', { alt: ['My dad is a doctor'] }],
            ['He is an accountant', 'Anh ấy là kế toán', { alt: ["He's an accountant"] }]
          ],
          dialogs: [
            { who: 'Tom', line: 'What do you do, Mai?', q: 'Tom hỏi Mai về điều gì?', options: ['Nghề nghiệp', 'Quê quán'], answer: 0,
              replies: ['I am an office worker.', 'I am from Hanoi.'], reply: 0, replyVi: 'Tôi là nhân viên văn phòng.' }
          ],
          reading: { emoji: '🧑‍💼', text: 'Hello! My name is Minh. I am from Da Nang. I am an engineer. My wife is a teacher.', vi: 'Xin chào! Tên tôi là Minh. Tôi đến từ Đà Nẵng. Tôi là kỹ sư. Vợ tôi là giáo viên.', q: 'Minh làm nghề gì?', options: ['Giáo viên', 'Kỹ sư', 'Bác sĩ'], answer: 1 }
        },
        {
          title: 'Gia đình',
          icon: '👨‍👩‍👧',
          goal: 'Các thành viên gia đình và tính từ sở hữu my / your / his / her.',
          words: [
            ['mother', 'mẹ', '👩'], ['father', 'bố', '👨'], ['sister', 'chị / em gái', '👧'], ['brother', 'anh / em trai', '👦'],
            ['son', 'con trai', '🧒'], ['daughter', 'con gái', '👧'], ['husband', 'chồng', '🤵'], ['wife', 'vợ', '👰']
          ],
          tip: 'Tính từ sở hữu đứng trước danh từ:<table><tr><td>I → <b>my</b></td><td>you → <b>your</b></td></tr><tr><td>he → <b>his</b></td><td>she → <b>her</b></td></tr><tr><td>we → <b>our</b></td><td>they → <b>their</b></td></tr></table>Ví dụ: <em>his wife</em> (vợ của anh ấy), <em>her son</em> (con trai của cô ấy).',
          table: {
            title: 'His hay Her',
            rows: [['Tom loves', 'his', 'wife'], ['Mai loves', 'her', 'son'], ['He calls', 'his', 'mother'], ['She calls', 'her', 'father'], ['Nam visits', 'his', 'sister'], ['Lan helps', 'her', 'brother']],
            blank: 1, options: ['his', 'her'],
            explain: 'Chọn theo <b>người sở hữu</b>, không theo người được nhắc tới: Tom (nam) → <b>his</b>, Mai (nữ) → <b>her</b>.'
          },
          sentences: [
            ['This is my family', 'Đây là gia đình tôi', { focus: 'family' }],
            ['My mother is a teacher', 'Mẹ tôi là giáo viên', { alt: ['My mom is a teacher'] }],
            ['Her husband is an engineer', 'Chồng cô ấy là kỹ sư', { explain: '<b>Her</b> = của cô ấy. Đặt trước danh từ <b>husband</b>.' }],
            ['I have a brother and a sister', 'Tôi có một anh trai và một chị gái', { alt: ['I have one brother and one sister'] }],
            ['Their daughter is five', 'Con gái của họ năm tuổi', { alt: ['Their daughter is five years old'] }],
            ['What is your name?', 'Tên bạn là gì?', { alt: ["What's your name?"] }]
          ],
          reading: { emoji: '👨‍👩‍👧‍👦', text: 'This is my family. My father is a doctor. My mother is a nurse. I have one brother. His name is Duc. He is a student.', vi: 'Đây là gia đình tôi. Bố tôi là bác sĩ. Mẹ tôi là y tá. Tôi có một anh trai. Tên anh ấy là Đức. Anh ấy là sinh viên.', q: 'Đức là ai?', options: ['Bố của người kể', 'Anh trai của người kể', 'Bác sĩ'], answer: 1 }
        }
      ]
    },
    {
      title: 'Thì hiện tại đơn',
      desc: 'Nói về sở thích, thói quen, sự thật',
      color: '#22c55e',
      lessons: [
        {
          title: 'Want hay Wants',
          icon: '☕',
          goal: 'Câu khẳng định thì hiện tại đơn: thêm -s cho he / she / it.',
          intro: { title: 'Đồ uống yêu thích', text: 'Nếu biết những từ này, bạn sẽ gọi được món đồ uống mình thích ở quán cà phê.' },
          words: [
            ['want', 'muốn', '🙋'], ['like', 'thích', '👍'], ['need', 'cần', '❗'], ['work', 'làm việc', '💻'],
            ['coffee', 'cà phê', '☕'], ['tea', 'trà', '🍵'], ['water', 'nước', '💧'], ['here', 'ở đây', '📍']
          ],
          tip: 'Thì hiện tại đơn: <b>Chủ ngữ + động từ</b>.<br>Với <b>he / she / it</b> (và 1 người/vật), động từ thêm <b>-s</b>:<ul><li>I <em>want</em> coffee → He <em>wants</em> coffee</li><li>They <em>work</em> here → She <em>works</em> here</li></ul>',
          table: {
            title: 'Want hay Wants',
            rows: [['I', 'want', 'coffee'], ['We', 'want', 'coffee'], ['He', 'wants', 'coffee'], ['You', 'want', 'coffee'], ['She', 'wants', 'coffee'], ['They', 'want', 'coffee']],
            blank: 1, options: ['want', 'wants'],
            explain: 'Chỉ <b>he, she, it</b> mới thêm <b>-s</b>: he <b>wants</b>, she <b>wants</b>. Các chủ ngữ còn lại giữ nguyên <b>want</b>.'
          },
          sentences: [
            ['I want tea', 'Tôi muốn uống trà', { focus: 'want', explain: 'Chủ ngữ <b>I</b> nên động từ <b>want</b> giữ nguyên, không thêm -s. “Uống” được lược bớt; nói đầy đủ là <i>I want to drink tea</i>.' }],
            ['He wants tea', 'Anh ấy muốn uống trà', { focus: 'wants', explain: 'Chủ ngữ <b>He</b> là ngôi thứ ba số ít nên <b>want</b> thêm <b>-s</b> thành <b>wants</b>.' }],
            ['They work here', 'Họ làm việc ở đây', { focus: 'work' }],
            ['She works here', 'Cô ấy làm việc ở đây', { focus: 'works', explain: '<b>She</b> → động từ thêm -s: <b>works</b>.' }],
            ['We like coffee', 'Chúng tôi thích cà phê', { focus: 'like' }],
            ['This woman wants coffee', 'Người phụ nữ này muốn uống cà phê', { focus: 'wants', explain: '<b>This woman</b> là một người (số ít) nên động từ thêm <b>-s</b> thành <b>wants</b>.' }],
            ['I need water', 'Tôi cần nước', { focus: 'need' }]
          ],
          dialogs: [
            { who: 'Charlie', line: 'I like chocolate', q: 'Charlie thích gì?', options: ['Trà', 'Sô cô la'], answer: 1,
              replies: ['I work here', 'I like chocolate too'], reply: 1, replyVi: 'Tôi cũng thích sô cô la.', explain: '<b>too</b> = cũng, đặt ở cuối câu để đồng tình.' },
            { who: 'Laura', line: 'I work here', q: 'Laura đang nói về cái gì?', options: ['Về kỳ nghỉ', 'Về công việc'], answer: 1,
              replies: ['He wants coffee', 'I work here too'], reply: 1, replyVi: 'Tôi cũng làm việc ở đây.' }
          ],
          reading: { emoji: '🐱', text: 'I like chocolate. I want it every day. Today my cat Leo wants it too. But cats like fish, not chocolate!', vi: 'Tôi thích sô cô la. Tôi muốn ăn nó mỗi ngày. Hôm nay con mèo Leo của tôi cũng muốn ăn. Nhưng mèo thích cá, không phải sô cô la!', q: 'Leo muốn ăn gì?', options: ['Leo muốn ăn sô cô la', 'Leo muốn ăn cá'], answer: 0, explain: 'Câu “Today my cat Leo <b>wants it</b> too” – <b>it</b> chính là chocolate.' }
        },
        {
          title: 'Danh từ số nhiều',
          icon: '🐶',
          goal: 'Thêm -s / -es cho danh từ số nhiều và các trường hợp đặc biệt.',
          words: [
            ['dog', 'con chó', '🐶'], ['cat', 'con mèo', '🐱'], ['box', 'cái hộp', '📦'], ['food', 'đồ ăn', '🍲'],
            ['man', 'người đàn ông', '👨'], ['woman', 'người phụ nữ', '👩'], ['child', 'đứa trẻ', '🧒'], ['live', 'sống', '🏠']
          ],
          tip: 'Thêm <b>-s</b> hoặc <b>-es</b> sau danh từ số ít để thành số nhiều: <em>cat → cats</em>, <em>box → boxes</em>.<br><br>Các trường hợp ngoại lệ:<ul><li><b>man</b> → <em>men</em> (những người đàn ông)</li><li><b>woman</b> → <em>women</em> (những người phụ nữ)</li><li><b>child</b> → <em>children</em> (những đứa trẻ)</li></ul>Chủ ngữ số nhiều thì động từ <b>không</b> thêm -s: <em>Cats like boxes</em>.',
          table: {
            title: 'Live hay Lives',
            rows: [['Dogs', 'live', 'here'], ['The dog', 'lives', 'here'], ['Children', 'live', 'here'], ['A child', 'lives', 'here'], ['Men', 'live', 'here'], ['The woman', 'lives', 'here']],
            blank: 1, options: ['live', 'lives'],
            explain: 'Chủ ngữ số ít (<b>the dog, a child, the woman</b>) → <b>lives</b>. Chủ ngữ số nhiều (<b>dogs, children, men</b>) → <b>live</b>.'
          },
          sentences: [
            ['I like my cat', 'Tôi thích con mèo của tôi', { explain: 'Câu khẳng định thì hiện tại đơn. Chủ ngữ là <b>I</b>, nên động từ <b>like</b> giữ nguyên.' }],
            ['Cats like boxes', 'Những con mèo thích những chiếc hộp', { focus: 'boxes', explain: '<b>Cats</b> là số nhiều nên <b>like</b> không thêm -s. <b>box</b> tận cùng bằng x nên thêm <b>-es</b> → <b>boxes</b>.' }],
            ['Dogs need food', 'Những chú chó cần thức ăn', { focus: 'need' }],
            ['The man needs food', 'Người đàn ông ấy cần đồ ăn', { focus: 'needs', explain: 'Chủ ngữ <b>The man</b> là ngôi thứ ba số ít nên <b>need</b> thêm -s thành <b>needs</b>.' }],
            ['Women like cats', 'Những người phụ nữ thích những chú mèo', { focus: 'Women' }],
            ['Men live here', 'Những người đàn ông sống ở đây', { focus: 'Men', explain: '<b>Men</b> là số nhiều của man, nên động từ <b>live</b> không thêm -s.' }],
            ['Children like chocolate', 'Những đứa trẻ thích sô cô la', { focus: 'Children', explain: '<b>Children</b> là số nhiều nên động từ không thêm -s.' }],
            ['My child likes cats', 'Con của tôi thích những chú mèo', { focus: 'likes', explain: '<b>My child</b> là ngôi thứ ba số ít nên <b>like</b> thêm -s thành <b>likes</b>. <b>cats</b> là số nhiều.' }]
          ],
          dialogs: [
            { who: 'Laura', line: 'My cat likes boxes', q: 'Laura có loại thú cưng gì?', options: ['Chó', 'Mèo'], answer: 1,
              replies: ['I want coffee', 'My cat likes boxes too'], reply: 1, replyVi: 'Con mèo của tôi cũng thích hộp.' }
          ],
          reading: { emoji: '📦', text: 'I live in a box. I like boxes! I need only food, water and love.', vi: 'Tôi sống trong một cái hộp. Tôi thích những chiếc hộp! Tôi chỉ cần đồ ăn, nước và tình yêu.', q: 'Ai đang kể chuyện?', options: ['Một chú mèo 🐱', 'Một chú chim 🐦'], answer: 0 }
        },
        {
          title: 'Câu phủ định và câu hỏi',
          icon: '❓',
          goal: "Dùng don't / doesn't và Do / Does để phủ định và hỏi.",
          words: [
            ['early', 'sớm', '⏰'], ['late', 'muộn', '🐢'], ['speak', 'nói (ngôn ngữ)', '🗣️'], ['English', 'tiếng Anh', '🇬🇧'],
            ['drive', 'lái xe', '🚗'], ['cook', 'nấu ăn', '🍳'], ['understand', 'hiểu', '💡'], ['every day', 'mỗi ngày', '📅']
          ],
          tip: '<b>Phủ định:</b> I / you / we / they + <em>don\'t</em> + động từ; he / she / it + <em>doesn\'t</em> + động từ (nguyên mẫu, <b>không</b> thêm -s).<br><b>Câu hỏi:</b> <em>Do</em> you ...? / <em>Does</em> he ...?<ul><li>She works → She <em>doesn\'t work</em> → <em>Does</em> she <b>work</b>?</li></ul>',
          table: {
            title: "Don't hay Doesn't",
            rows: [['I', "don't", 'drive'], ['He', "doesn't", 'cook'], ['We', "don't", 'understand'], ['She', "doesn't", 'speak French'], ['They', "don't", 'work late'], ['My boss', "doesn't", 'drink coffee']],
            blank: 1, options: ["don't", "doesn't"],
            explain: "<b>He, She, It</b> và danh từ số ít (my boss) dùng <b>doesn't</b>. Các chủ ngữ khác dùng <b>don't</b>."
          },
          sentences: [
            ["I don't understand", 'Tôi không hiểu', { alt: ['I do not understand'], explain: "Dùng <b>don't</b> + động từ nguyên mẫu để phủ định với chủ ngữ <b>I</b>." }],
            ['Do you speak English?', 'Bạn có nói tiếng Anh không?', { focus: 'speak' }],
            ["She doesn't drive", 'Cô ấy không lái xe', { alt: ['She does not drive'], explain: "Sau <b>doesn't</b>, động từ trở về nguyên mẫu: <b>drive</b>, không phải <i>drives</i>." }],
            ['Does he cook every day?', 'Anh ấy có nấu ăn mỗi ngày không?', { focus: 'cook', explain: 'Câu hỏi với <b>he</b> dùng <b>Does</b>, động từ <b>cook</b> giữ nguyên.' }],
            ["We don't work late", 'Chúng tôi không làm việc muộn', { alt: ['We do not work late'] }],
            ['Please speak slowly', 'Làm ơn nói chậm thôi', { alt: ['Please speak more slowly', 'Speak slowly, please'], explain: 'Câu rất hữu ích khi bạn chưa nghe kịp người bản xứ.' }]
          ],
          dialogs: [
            { who: 'David', line: 'Do you speak English?', q: 'David hỏi gì?', options: ['Bạn có nói tiếng Anh không', 'Bạn có lái xe không'], answer: 0,
              replies: ['Yes, a little.', 'No, I don\'t drive.'], reply: 0, replyVi: 'Có, một chút.' }
          ]
        }
      ]
    },
    {
      title: 'Cuộc sống hằng ngày',
      desc: 'Thói quen, giờ giấc, mua sắm',
      color: '#f59e0b',
      lessons: [
        {
          title: 'Một ngày của tôi',
          icon: '⏰',
          goal: 'Kể thói quen hằng ngày và trạng từ tần suất (always, usually, sometimes, never).',
          words: [
            ['get up', 'thức dậy', '🛏️'], ['breakfast', 'bữa sáng', '🥐'], ['go to work', 'đi làm', '🚌'], ['lunch', 'bữa trưa', '🍱'],
            ['go home', 'về nhà', '🏠'], ['dinner', 'bữa tối', '🍽️'], ['always', 'luôn luôn', '💯'], ['never', 'không bao giờ', '🚫']
          ],
          tip: 'Trạng từ tần suất đứng <b>trước</b> động từ thường, <b>sau</b> động từ to be:<ul><li>I <em>always</em> get up early.</li><li>He <em>usually</em> has lunch at 12.</li><li>She is <em>never</em> late.</li></ul>Mức độ: always (100%) → usually → often → sometimes → never (0%).',
          sentences: [
            ['I get up at six', 'Tôi thức dậy lúc sáu giờ', { alt: ['I get up at 6', "I get up at six o'clock", 'I wake up at six'], focus: 'get' }],
            ['I always have breakfast', 'Tôi luôn ăn sáng', { alt: ['I always eat breakfast'], focus: 'always', explain: '<b>always</b> đứng trước động từ thường <b>have</b>. “have breakfast” = ăn sáng.' }],
            ['She goes to work by bus', 'Cô ấy đi làm bằng xe buýt', { focus: 'goes', explain: '<b>go</b> với she/he/it thêm <b>-es</b>: <b>goes</b>. “by bus” = bằng xe buýt.' }],
            ['We have lunch at noon', 'Chúng tôi ăn trưa vào buổi trưa', { alt: ['We eat lunch at noon', 'We have lunch at 12'] }],
            ['He is never late', 'Anh ấy không bao giờ đến muộn', { focus: 'never', explain: '<b>never</b> đứng <b>sau</b> động từ to be (<b>is</b>).' }],
            ['I go home at five thirty', 'Tôi về nhà lúc năm giờ ba mươi', { alt: ['I go home at 5:30', 'I go home at half past five'] }]
          ],
          reading: { emoji: '🏢', text: 'Linh is an office worker. She gets up at six. She always has breakfast with her family. She goes to work by motorbike. She usually goes home at six in the evening.', vi: 'Linh là nhân viên văn phòng. Cô ấy thức dậy lúc 6 giờ. Cô ấy luôn ăn sáng cùng gia đình. Cô ấy đi làm bằng xe máy. Cô ấy thường về nhà lúc 6 giờ tối.', q: 'Linh đi làm bằng phương tiện gì?', options: ['Xe buýt', 'Xe máy', 'Ô tô'], answer: 1 }
        },
        {
          title: 'Số đếm và giờ',
          icon: '🔢',
          goal: 'Đếm số, hỏi giờ và nói giờ.',
          words: [
            ['one', 'một', '1️⃣'], ['two', 'hai', '2️⃣'], ['three', 'ba', '3️⃣'], ['ten', 'mười', '🔟'],
            ['twenty', 'hai mươi', '2️⃣0️⃣'], ['hundred', 'trăm', '💯'], ['time', 'thời gian, giờ', '🕒'], ['o\'clock', 'giờ đúng', '🕐']
          ],
          tip: 'Hỏi giờ: <b>What time is it?</b><ul><li>7:00 → <em>seven o\'clock</em></li><li>7:30 → <em>seven thirty</em> / <em>half past seven</em></li><li>7:15 → <em>seven fifteen</em> / <em>a quarter past seven</em></li></ul>Giới từ: <b>at</b> + giờ (at 8), <b>in</b> + buổi (in the morning), <b>on</b> + thứ (on Monday).',
          table: {
            title: 'At, In hay On',
            rows: [['The meeting is', 'at', 'nine'], ['I work', 'on', 'Monday'], ['She studies', 'in', 'the evening'], ['We have lunch', 'at', 'noon'], ['He runs', 'in', 'the morning'], ['The party is', 'on', 'Friday']],
            blank: 1, options: ['at', 'in', 'on'],
            explain: '<b>at</b> + giờ cụ thể (nine, noon). <b>in</b> + buổi trong ngày (the morning, the evening). <b>on</b> + thứ (Monday, Friday).'
          },
          sentences: [
            ['What time is it?', 'Mấy giờ rồi?', { explain: 'Câu hỏi giờ thông dụng nhất.' }],
            ["It is eight o'clock", 'Bây giờ là tám giờ đúng', { alt: ["It's eight o'clock", 'It is eight', "It's eight"], focus: 'eight' }],
            ['The meeting is at nine', 'Cuộc họp lúc chín giờ', { alt: ["The meeting is at nine o'clock", 'The meeting is at 9'], focus: 'meeting' }],
            ['I have two children', 'Tôi có hai đứa con', { focus: 'two' }],
            ['It costs twenty dollars', 'Nó giá hai mươi đô la', { alt: ['It costs 20 dollars', 'It is twenty dollars'], focus: 'twenty' }],
            ['I work on Monday', 'Tôi làm việc vào thứ Hai', { focus: 'Monday' }]
          ],
          dialogs: [
            { who: 'Sarah', line: 'What time is the meeting?', q: 'Sarah hỏi về điều gì?', options: ['Giờ họp', 'Giá tiền'], answer: 0,
              replies: ['It is at ten thirty.', 'It costs ten dollars.'], reply: 0, replyVi: 'Lúc mười giờ ba mươi.' }
          ]
        },
        {
          title: 'Đi chợ, mua sắm',
          icon: '🛒',
          goal: 'Tên hoa quả, đồ ăn và cách hỏi giá, mua hàng.',
          intro: { title: 'Trái cây tươi', text: 'Nếu biết rõ những từ này, bạn sẽ có thể gọi loại nước trái cây yêu thích, chứ không phải sinh tố bông cải!' },
          words: [
            ['orange', 'quả cam', '🍊'], ['apple', 'quả táo', '🍎'], ['banana', 'quả chuối', '🍌'], ['pear', 'quả lê', '🍐'],
            ['pineapple', 'quả dứa', '🍍'], ['bread', 'bánh mì', '🍞'], ['rice', 'cơm, gạo', '🍚'], ['how much', 'bao nhiêu (tiền)', '💲']
          ],
          tip: 'Hỏi giá:<ul><li>1 món: <b>How much is</b> this apple?</li><li>Nhiều món: <b>How much are</b> these oranges?</li></ul>Mua hàng lịch sự: <b>I would like</b> (= I\'d like) two bananas, please.<br><b>this / that</b> (số ít) → <b>these / those</b> (số nhiều).',
          sentences: [
            ['How much is this?', 'Cái này bao nhiêu tiền?', { focus: 'much' }],
            ['How much are these apples?', 'Những quả táo này bao nhiêu tiền?', { focus: 'these', explain: '<b>apples</b> số nhiều → dùng <b>are</b> và <b>these</b>.' }],
            ["I would like two bananas, please", 'Làm ơn cho tôi hai quả chuối', { alt: ["I'd like two bananas, please", 'Two bananas, please'], explain: '<b>I would like</b> (I\'d like) là cách gọi món / mua hàng lịch sự hơn <i>I want</i>.' }],
            ['I like orange juice', 'Tôi thích nước cam', { focus: 'juice' }],
            ['We need rice and bread', 'Chúng tôi cần gạo và bánh mì', { focus: 'rice' }],
            ['Can I pay by card?', 'Tôi có thể trả bằng thẻ không?', { focus: 'card', explain: '<b>pay by card</b> = trả bằng thẻ, <b>pay in cash</b> = trả tiền mặt.' }]
          ],
          dialogs: [
            { who: 'Customer', line: 'How much are the oranges?', q: 'Khách hỏi giá loại quả nào?', options: ['Cam', 'Táo'], answer: 0,
              replies: ['They are three dollars a kilo.', 'I like bananas.'], reply: 0, replyVi: 'Ba đô la một ký.' }
          ]
        }
      ]
    }
  ]
});
