/*
 * LỘ TRÌNH NỀN TẢNG (học trước A1)
 * Dành cho người mất gốc: bảng chữ cái, phát âm, và cách ghép câu đúng trật tự từ tiếng Việt sang tiếng Anh.
 *
 * Câu ghép viết theo dạng "VAI:cụm từ | VAI:cụm từ" (xem js/exercises/order.js):
 *   S Chủ ngữ · V Động từ · O Tân ngữ · C Bổ ngữ · D a/the/my · A Tính từ · N Danh từ
 *   R Trạng từ tần suất · M Cách thức · P Nơi chốn · T Thời gian · X Trợ động từ · Q Từ để hỏi
 * Mỗi câu: [ 'câu tiếng Việt', 'câu tiếng Anh', { alt: ['cách viết khác'], explain: 'giải thích' } ]
 */
(function (App) {
  'use strict';
  const { sample, shuffle } = App;
  const plain = (s) => App.partsText(App.parseParts(s));

  // ---------- Bài chữ cái ----------
  const CONF = ['BPDVEGTCZ', 'AHJK', 'IY', 'FSX', 'MN', 'QUW', 'OR', 'L'];
  function letterDrills(set, n) {
    return sample(set.split(''), n).map((L) => {
      const g = CONF.find((c) => c.includes(L)) || '';
      let others = shuffle(g.replace(L, '').split('')).slice(0, 2);
      if (others.length < 2) others = others.concat(sample('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.replace(L, '').split('').filter((x) => !others.includes(x)), 2 - others.length));
      return { type: 'choose', mode: 'listen', audio: App.letterSay(L), answer: L, options: shuffle([L, ...others]), title: 'Bạn nghe thấy chữ nào?' };
    });
  }
  function letterLesson(title, icon, set, spellWords, note) {
    return {
      title, icon, goal: 'Nghe và nhận ra tên các chữ cái ' + set[0] + ' – ' + set[set.length - 1] + ', đánh vần từ đơn giản.',
      sentences: spellWords.map((w) => [`${w[0]}`, w[1]]),
      seq: () => [
        { type: 'info', variant: 'topic', title, emoji: icon, text: 'Biết đọc tên chữ cái giúp bạn đánh vần tên, email, mã số khi nói chuyện qua điện thoại hay ở công ty.' },
        { type: 'letters', letters: set, vowels: true, note },
        ...letterDrills(set, 8),
        ...spellWords.map((w) => ({ type: 'spell-listen', word: w[0], vi: w[1] }))
      ]
    };
  }

  // ---------- Bài trật tự câu ----------
  function sentenceLesson(o) {
    return {
      title: o.title, icon: o.icon, goal: o.goal, grammar: true,
      sentences: o.items.map((it) => [plain(it[1]), plain(it[0])]),
      seq: () => [].concat(
        o.patterns.map((p) => Object.assign({ type: 'pattern' }, p)),
        App.orderDrills(o.items, o.drill || {}))
    };
  }

  const minimal = (a, b, say) => ({ type: 'choose', mode: 'listen', audio: say, answer: say, options: shuffle([a, b]), title: 'Bạn nghe thấy từ nào?' });

  App.addLevel({
    id: 'F0',
    tab: 'Gốc',
    name: 'Nền tảng',
    desc: 'Dành cho người mất gốc: đọc đúng chữ cái và âm, rồi học cách ghép câu tiếng Anh đúng trật tự (chủ ngữ, động từ, tân ngữ...) khi dịch từ tiếng Việt.',
    units: [
      {
        title: 'Chữ cái và phát âm',
        desc: 'Bảng chữ cái, đánh vần, nguyên âm và các âm khó',
        color: '#14b8a6',
        lessons: [
          letterLesson('Chữ cái A – M', '🔤', 'ABCDEFGHIJKLM', [['cat', 'con mèo'], ['bag', 'cái túi'], ['milk', 'sữa']],
            'Hay nhầm: <b>E</b> đọc là “i”, còn <b>I</b> đọc là “ai”. <b>G</b> đọc là “gi”, <b>J</b> đọc là “giây”. <b>A</b> đọc là “ây”, <b>H</b> đọc là “ếch”.'),
          letterLesson('Chữ cái N – Z', '🔡', 'NOPQRSTUVWXYZ', [['sun', 'mặt trời'], ['box', 'cái hộp'], ['work', 'công việc']],
            'Hay nhầm: <b>R</b> đọc là “a” cong lưỡi, <b>Y</b> đọc là “oai”, <b>W</b> đọc là “đắp-bồ-diu”, <b>Q</b> đọc là “kiu”.'),
          {
            title: 'Đánh vần tên và từ', icon: '📛', goal: 'Nghe người khác đánh vần và tự đánh vần tên, email, từ hay dùng ở công ty.',
            sentences: [['How do you spell your name?', 'Tên bạn đánh vần thế nào?'], ['Can you spell that, please?', 'Bạn đánh vần giúp tôi được không?']],
            seq: () => [
              { type: 'letters', letters: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', vowels: true, title: 'Ôn cả bảng chữ cái',
                note: 'Có 5 nguyên âm: <b>A, E, I, O, U</b> (ô màu vàng). Các chữ còn lại là phụ âm.<br>Khi đánh vần qua điện thoại, người ta hay nói: “<i>B for book, P for pen</i>” để khỏi nhầm.' },
              ...letterDrills('AEIGJHKRYW', 6),
              { type: 'speak', sentence: 'How do you spell your name?', vi: 'Tên bạn đánh vần thế nào?', title: 'Nghe và lặp lại' },
              ...[['name', 'tên'], ['team', 'nhóm'], ['email', 'thư điện tử'], ['phone', 'điện thoại'], ['office', 'văn phòng'], ['money', 'tiền']].map((w) => ({ type: 'spell-listen', word: w[0], vi: w[1] })),
              { type: 'speak', sentence: 'Can you spell that, please?', vi: 'Bạn đánh vần giúp tôi được không?', title: 'Nghe và lặp lại' }
            ]
          },
          {
            title: 'Nguyên âm ngắn và dài', icon: '🗣️', goal: 'Phân biệt âm ngắn và âm dài: sit / seat, ship / sheep, full / fool.',
            words: [
              { en: 'cat', vi: 'con mèo', emoji: '🐱', ipa: '/kæt/' }, { en: 'cake', vi: 'bánh ngọt', emoji: '🍰', ipa: '/keɪk/' },
              { en: 'sit', vi: 'ngồi', emoji: '🪑', ipa: '/sɪt/' }, { en: 'seat', vi: 'chỗ ngồi', emoji: '💺', ipa: '/siːt/' },
              { en: 'ship', vi: 'con tàu', emoji: '🚢', ipa: '/ʃɪp/' }, { en: 'sheep', vi: 'con cừu', emoji: '🐑', ipa: '/ʃiːp/' },
              { en: 'hot', vi: 'nóng', emoji: '🔥', ipa: '/hɒt/' }, { en: 'home', vi: 'nhà', emoji: '🏠', ipa: '/həʊm/' },
              { en: 'cup', vi: 'cái cốc', emoji: '☕', ipa: '/kʌp/' }, { en: 'full', vi: 'đầy, no', emoji: '🍽️', ipa: '/fʊl/' }
            ],
            tipTitle: 'Âm ngắn và âm dài',
            tip: 'Dấu <b>ː</b> trong phiên âm nghĩa là <b>kéo dài</b> âm.<br><table><tr><td><b>sit</b> /sɪt/</td><td>“i” ngắn, gọn</td></tr><tr><td><b>seat</b> /siːt/</td><td>“iii” kéo dài</td></tr><tr><td><b>full</b> /fʊl/</td><td>“u” ngắn</td></tr><tr><td><b>fool</b> /fuːl/</td><td>“uuu” kéo dài</td></tr></table>Mẹo: chữ <b>e</b> câm ở cuối từ thường làm nguyên âm đọc như tên chữ cái: c<b>a</b>t /æ/ → c<b>a</b>k<b>e</b> /eɪ/, h<b>o</b>t → h<b>o</b>m<b>e</b>.',
            extra: [
              minimal('sit', 'seat', 'seat'), minimal('ship', 'sheep', 'ship'), minimal('full', 'fool', 'fool'),
              minimal('cap', 'cup', 'cup'), minimal('live', 'leave', 'leave'), minimal('hat', 'hate', 'hat'),
              { type: 'speak', sentence: 'Please sit in this seat', vi: 'Mời bạn ngồi vào chỗ này', title: 'Nghe và lặp lại' },
              { type: 'speak', sentence: 'The ship has many sheep', vi: 'Con tàu chở nhiều cừu', title: 'Nghe và lặp lại' }
            ]
          },
          {
            title: 'Âm khó với người Việt', icon: '👅', goal: 'Âm th, sh, ch và âm cuối (-s, -t, -k), lỗi phát âm hay gặp của người Việt.',
            words: [
              { en: 'think', vi: 'nghĩ', emoji: '🤔', ipa: '/θɪŋk/' }, { en: 'three', vi: 'số ba', emoji: '3️⃣', ipa: '/θriː/' },
              { en: 'this', vi: 'cái này', emoji: '👉', ipa: '/ðɪs/' }, { en: 'she', vi: 'cô ấy', emoji: '👩', ipa: '/ʃiː/' },
              { en: 'chair', vi: 'cái ghế', emoji: '🪑', ipa: '/tʃeə/' }, { en: 'book', vi: 'quyển sách', emoji: '📘', ipa: '/bʊk/' },
              { en: 'bus', vi: 'xe buýt', emoji: '🚌', ipa: '/bʌs/' }, { en: 'night', vi: 'buổi tối', emoji: '🌙', ipa: '/naɪt/' }
            ],
            tipTitle: 'Âm khó',
            tip: '<b>th</b> /θ/ (think, three): đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi. Đừng đọc thành “t” hay “s”.<br>' +
              '<b>th</b> /ð/ (this, mother): giống trên nhưng rung cổ họng.<br>' +
              '<b>sh</b> /ʃ/ (she, ship): chu môi, như “suỵt”. Khác <b>s</b> (see, sip).<br>' +
              '<b>Âm cuối</b>: người Việt hay nuốt âm cuối. Hãy bật rõ: boo<b>k</b>, bu<b>s</b>, nigh<b>t</b>, work<b>s</b>. Thiếu âm cuối người nghe sẽ hiểu sai: <i>nine</i> (9) ≠ <i>night</i> (tối).',
            extra: [
              minimal('think', 'sink', 'think'), minimal('three', 'tree', 'three'), minimal('she', 'see', 'she'),
              minimal('ship', 'sip', 'ship'), minimal('nine', 'night', 'night'), minimal('bus', 'but', 'bus'), minimal('chair', 'share', 'chair'),
              { type: 'speak', sentence: 'I think she has three books', vi: 'Tôi nghĩ cô ấy có ba quyển sách', title: 'Nghe và lặp lại' },
              { type: 'speak', sentence: 'This bus works at night', vi: 'Xe buýt này chạy vào ban đêm', title: 'Nghe và lặp lại' }
            ]
          }
        ]
      },
      {
        title: 'Câu đơn: đúng trật tự',
        desc: 'Chủ ngữ, động từ, tân ngữ và động từ to be',
        color: '#3b82f6',
        lessons: [
          sentenceLesson({
            title: 'Chủ ngữ + Động từ', icon: '🧱', goal: 'Câu tiếng Anh luôn có chủ ngữ đứng trước động từ.',
            patterns: [{
              title: 'Câu đơn giản nhất', formula: 'S:Chủ ngữ | V:Động từ',
              html: '<b>Chủ ngữ</b> trả lời câu hỏi “<i>ai / cái gì?</i>”. <b>Động từ</b> trả lời “<i>làm gì?</i>”.<br>Câu tiếng Anh <b>luôn</b> phải có chủ ngữ. Tiếng Việt hay bỏ chủ ngữ (“Đi làm đây!”), tiếng Anh thì không: <i><b>I</b> am going to work.</i><br>Chủ ngữ hay gặp: <b>I</b> (tôi), <b>you</b> (bạn), <b>we</b> (chúng tôi), <b>they</b> (họ), <b>he</b> (anh ấy), <b>she</b> (cô ấy), <b>it</b> (nó).',
              examples: [
                { vi: 'S:Tôi | V:làm việc', en: 'S:I | V:work' },
                { vi: 'S:Chúng tôi | V:học | T:mỗi ngày', en: 'S:We | V:study | T:every day', note: 'Phần thời gian (khi nào) thường để ở <b>cuối câu</b>.' }
              ]
            }],
            items: [
              ['S:Tôi | V:làm việc | P:ở văn phòng', 'S:I | V:work | P:in an office'],
              ['S:Chúng tôi | V:học | T:mỗi ngày', 'S:We | V:study | T:every day'],
              ['S:Họ | V:sống | P:ở Hà Nội', 'S:They | V:live | P:in Hanoi'],
              ['S:Bạn | V:đi làm | T:sớm', 'S:You | V:go to work | T:early'],
              ['S:Chúng tôi | V:bắt đầu | T:lúc 8 giờ', "S:We | V:start | T:at 8 o'clock"],
              ['S:Tôi | V:đi bộ | P:đến công ty', 'S:I | V:walk | P:to the office'],
              ['S:Họ | V:nghỉ trưa | T:lúc 12 giờ', 'S:They | V:have lunch | T:at 12 o\'clock'],
              ['S:Tôi | V:ngủ | T:lúc 11 giờ tối', 'S:I | V:sleep | T:at 11 pm']
            ]
          }),
          sentenceLesson({
            title: 'Chủ ngữ + Động từ + Tân ngữ', icon: '🎯', goal: 'Tân ngữ (người / vật bị tác động) đứng ngay sau động từ.',
            patterns: [{
              title: 'Ai làm gì cái gì', formula: 'S:Chủ ngữ | V:Động từ | O:Tân ngữ',
              html: '<b>Tân ngữ</b> trả lời “<i>làm gì <u>cái gì / ai</u>?</i>”. Nó đứng <b>ngay sau</b> động từ, giống tiếng Việt.<br>Sau tân ngữ mới đến cách thức, nơi chốn, thời gian.',
              examples: [
                { vi: 'S:Tôi | V:uống | O:cà phê', en: 'S:I | V:drink | O:coffee' },
                { vi: 'S:Bạn | V:nói | O:tiếng Anh | M:rất tốt', en: 'S:You | V:speak | O:English | M:very well', note: 'Không nói <i>You speak very well English</i>: “very well” phải đứng <b>sau</b> tân ngữ.' }
              ]
            }],
            items: [
              ['S:Tôi | V:uống | O:cà phê | T:mỗi sáng', 'S:I | V:drink | O:coffee | T:every morning'],
              ['S:Chúng tôi | V:cần | O:sự giúp đỡ của bạn', 'S:We | V:need | O:your help'],
              ['S:Họ | V:bán | O:điện thoại', 'S:They | V:sell | O:phones'],
              ['S:Tôi | V:gửi | O:email | T:mỗi ngày', 'S:I | V:send | O:emails | T:every day'],
              ['S:Bạn | V:nói | O:tiếng Anh | M:rất tốt', 'S:You | V:speak | O:English | M:very well'],
              ['S:Chúng tôi | V:có | O:một cuộc họp | T:hôm nay', 'S:We | V:have | O:a meeting | T:today'],
              ['S:Tôi | V:thích | O:công việc của tôi', 'S:I | V:like | O:my job'],
              ['S:Họ | V:xem | O:tin tức | T:mỗi tối', 'S:They | V:watch | O:the news | T:every evening']
            ]
          }),
          sentenceLesson({
            title: 'Động từ to be: am / is / are', icon: '🟰', goal: 'Tiếng Việt hay bỏ chữ “là”, tiếng Anh bắt buộc có am / is / are.',
            patterns: [{
              title: 'To be', formula: 'S:Chủ ngữ | V:am / is / are | C:Bổ ngữ',
              html: '<b>Bổ ngữ</b> nói chủ ngữ <i>là gì / thế nào / ở đâu</i>. Trước nó <b>bắt buộc</b> có <b>am / is / are</b>, kể cả khi tiếng Việt không có chữ “là”.<table><tr><td><b>I</b></td><td><em>am</em></td></tr><tr><td><b>He / She / It</b> (một người, một vật)</td><td><em>is</em></td></tr><tr><td><b>You / We / They</b> (nhiều người)</td><td><em>are</em></td></tr></table>',
              examples: [
                { vi: 'S:Tôi | C:mệt', en: 'S:I | V:am | C:tired', note: 'Tiếng Việt: “Tôi mệt” (không có “là”). Tiếng Anh: <i>I <b>am</b> tired</i>, không nói <i>I tired</i>.' },
                { vi: 'S:Anh ấy | V:là | C:kỹ sư', en: 'S:He | V:is | C:an engineer' },
                { vi: 'S:Họ | V:ở | P:nhà', en: 'S:They | V:are | P:at home', note: '“ở nhà” cũng dùng <b>are</b>.' }
              ]
            }],
            items: [
              ['S:Tôi | C:bận', 'S:I | V:am | C:busy', { alt: ["I'm busy"] }],
              ['S:Cô ấy | V:là | C:giáo viên', 'S:She | V:is | C:a teacher', { alt: ["She's a teacher"] }],
              ['S:Căn phòng | C:rất rộng', 'S:The room | V:is | C:very big'],
              ['S:Chúng tôi | V:ở | P:văn phòng', 'S:We | V:are | P:in the office', { alt: ["We're in the office"] }],
              ['S:Sếp của tôi | C:rất tốt bụng', 'S:My boss | V:is | C:very kind'],
              ['S:Họ | V:là | C:đồng nghiệp của tôi', 'S:They | V:are | C:my colleagues', { alt: ["They're my colleagues"] }],
              ['S:Bữa trưa | C:sẵn sàng rồi', 'S:Lunch | V:is | C:ready'],
              ['S:Tiếng Anh | C:rất quan trọng', 'S:English | V:is | C:very important']
            ]
          }),
          sentenceLesson({
            title: 'He / She / It + động từ thêm -s', icon: '👤', goal: 'Chủ ngữ là một người hoặc một vật thì động từ thêm -s / -es.',
            patterns: [{
              title: 'Ngôi thứ ba số ít', formula: 'S:He / She / It | V:Động từ + s | O:Tân ngữ',
              html: 'Khi chủ ngữ là <b>he, she, it</b> hoặc một người / vật (my mother, the company), động từ ở hiện tại <b>thêm -s</b>:<br><i>I work → He work<b>s</b></i>, <i>I like → She like<b>s</b></i>.<br>Thêm <b>-es</b> sau o, ch, sh, s, x: go → go<b>es</b>, watch → watch<b>es</b>.<br>Phụ âm + y → <b>-ies</b>: study → stud<b>ies</b>. Đặc biệt: have → <b>has</b>.',
              examples: [
                { vi: 'S:Anh ấy | V:làm việc | P:ở ngân hàng', en: 'S:He | V:works | P:at a bank' },
                { vi: 'S:Công ty | V:có | O:50 nhân viên', en: 'S:The company | V:has | O:50 employees' }
              ]
            }],
            items: [
              ['S:Anh ấy | V:làm việc | P:ở ngân hàng', 'S:He | V:works | P:at a bank'],
              ['S:Cô ấy | V:thích | O:âm nhạc', 'S:She | V:likes | O:music'],
              ['S:Mẹ tôi | V:nấu | O:bữa tối | T:mỗi ngày', 'S:My mother | V:cooks | O:dinner | T:every day'],
              ['S:Công ty | V:có | O:50 nhân viên', 'S:The company | V:has | O:50 employees'],
              ['S:Anh ấy | V:đi học | M:bằng xe buýt', 'S:He | V:goes to school | M:by bus'],
              ['S:Cô ấy | V:học | O:tiếng Anh | T:mỗi tối', 'S:She | V:studies | O:English | T:every evening'],
              ['S:Bố tôi | V:xem | O:bóng đá', 'S:My father | V:watches | O:football'],
              ['S:Cái này | V:có giá | O:10 đô la', 'S:This | V:costs | O:10 dollars']
            ]
          })
        ]
      },
      {
        title: 'Mở rộng câu',
        desc: 'Tính từ, nơi chốn, thời gian, trạng từ tần suất',
        color: '#22c55e',
        lessons: [
          sentenceLesson({
            title: 'Tính từ đứng trước danh từ', icon: '🔄', goal: 'Đảo thứ tự so với tiếng Việt: “nhà đẹp” → beautiful house.',
            patterns: [{
              title: 'Cụm danh từ', formula: 'D:a / the / my | A:Tính từ | N:Danh từ',
              html: 'Tiếng Việt: <b>danh từ trước</b>, tính từ sau (nhà <u>đẹp</u>).<br>Tiếng Anh: <b>ngược lại</b>, tính từ đứng <b>trước</b> danh từ (<u>beautiful</u> house).<br>Từ chỉ sở hữu “<i>của tôi</i>” ở cuối tiếng Việt thì chuyển lên <b>đầu</b> cụm: điện thoại mới <u>của tôi</u> → <u>my</u> new phone.',
              examples: [
                { vi: 'D:một | N:ngôi nhà | A:đẹp', en: 'D:a | A:beautiful | N:house' },
                { vi: 'N:điện thoại | A:mới | D:của tôi', en: 'D:my | A:new | N:phone' }
              ]
            }],
            items: [
              ['S:Tôi | V:có | D:một | N:chiếc xe | A:mới', 'S:I | V:have | D:a | A:new | N:car'],
              ['S:Cô ấy | V:là | D:một | N:người quản lý | A:giỏi', 'S:She | V:is | D:a | A:good | N:manager'],
              ['S:Chúng tôi | V:cần | D:một | N:kế hoạch | A:rõ ràng', 'S:We | V:need | D:a | A:clear | N:plan'],
              ['S:Đây | V:là | N:văn phòng | A:mới | D:của tôi', 'S:This | V:is | D:my | A:new | N:office'],
              ['S:Anh ấy | V:lái | D:một | N:chiếc xe | A:màu đỏ', 'S:He | V:drives | D:a | A:red | N:car'],
              ['S:Tôi | V:thích | N:cà phê | A:đen', 'S:I | V:like | A:black | N:coffee'],
              ['S:Họ | V:có | D:một | N:căn nhà | A:nhỏ', 'S:They | V:have | D:a | A:small | N:house'],
              ['S:Đó | V:là | D:một | N:ý tưởng | A:hay', 'S:That | V:is | D:a | A:good | N:idea']
            ]
          }),
          sentenceLesson({
            title: 'Nơi chốn và thời gian', icon: '📍', goal: 'Nơi chốn đứng trước thời gian, cả hai ở cuối câu.',
            patterns: [{
              title: 'Câu đầy đủ', formula: 'S:Ai | V:làm gì | O:cái gì | P:ở đâu | T:khi nào',
              html: 'Tiếng Việt hay nói thời gian <b>trước</b> (“<i>Mỗi ngày tôi...</i>”). Tiếng Anh thường để thời gian ở <b>cuối câu</b>, sau nơi chốn.<br>Nếu muốn đưa thời gian lên đầu thì thêm dấu phẩy: <i><b>Every day,</b> I work at the office.</i>',
              examples: [
                { vi: 'T:Mỗi ngày | S:tôi | V:làm việc | P:ở văn phòng', en: 'S:I | V:work | P:at the office | T:every day' },
                { vi: 'S:Tôi | V:gặp | O:khách hàng | P:ở quán cà phê | T:vào thứ Hai', en: 'S:I | V:meet | O:clients | P:at a cafe | T:on Monday' }
              ]
            }],
            items: [
              ['T:Mỗi ngày | S:tôi | V:làm việc | P:ở văn phòng', 'S:I | V:work | P:at the office | T:every day', { alt: ['Every day, I work at the office'] }],
              ['T:Tối nay | S:chúng tôi | V:ăn tối | P:ở nhà hàng', 'S:We | V:have dinner | P:at a restaurant | T:tonight', { alt: ['Tonight, we have dinner at a restaurant'] }],
              ['S:Tôi | V:gặp | O:khách hàng | P:ở quán cà phê | T:vào thứ Hai', 'S:I | V:meet | O:clients | P:at a cafe | T:on Monday', { alt: ['On Monday, I meet clients at a cafe'] }],
              ['S:Cô ấy | V:học | O:tiếng Anh | P:ở nhà | T:mỗi tối', 'S:She | V:studies | O:English | P:at home | T:every evening', { alt: ['Every evening, she studies English at home'] }],
              ['T:Sáng mai | S:anh ấy | V:bay | P:đến Đà Nẵng', 'S:He | V:flies | P:to Da Nang | T:tomorrow morning', { alt: ['Tomorrow morning, he flies to Da Nang'] }],
              ['S:Chúng tôi | V:có | O:một cuộc họp | P:ở phòng 5 | T:lúc 2 giờ', "S:We | V:have | O:a meeting | P:in room 5 | T:at 2 o'clock", { alt: ["At 2 o'clock, we have a meeting in room 5"] }],
              ['S:Họ | V:chơi | O:bóng đá | P:ở công viên | T:vào cuối tuần', 'S:They | V:play | O:football | P:in the park | T:at the weekend', { alt: ['At the weekend, they play football in the park'] }],
              ['S:Tôi | V:đọc | O:sách | P:trên tàu | T:mỗi sáng', 'S:I | V:read | O:books | P:on the train | T:every morning', { alt: ['Every morning, I read books on the train'] }]
            ]
          }),
          sentenceLesson({
            title: 'Trạng từ tần suất', icon: '🔁', goal: 'always, usually, often, sometimes, never đứng trước động từ thường, sau to be.',
            patterns: [{
              title: 'Bao lâu một lần', formula: 'S:Chủ ngữ | R:always / never... | V:Động từ',
              html: '<table><tr><td><b>always</b></td><td>luôn luôn (100%)</td></tr><tr><td><b>usually</b></td><td>thường xuyên (80%)</td></tr><tr><td><b>often</b></td><td>hay (60%)</td></tr><tr><td><b>sometimes</b></td><td>thỉnh thoảng (40%)</td></tr><tr><td><b>rarely</b></td><td>hiếm khi (10%)</td></tr><tr><td><b>never</b></td><td>không bao giờ (0%)</td></tr></table>Đứng <b>trước</b> động từ thường: <i>I <u>always</u> drink tea.</i><br>Đứng <b>sau</b> am / is / are: <i>I am <u>always</u> busy.</i>',
              examples: [
                { vi: 'S:Tôi | R:luôn luôn | V:uống | O:trà', en: 'S:I | R:always | V:drink | O:tea' },
                { vi: 'S:Tôi | R:luôn | C:bận', en: 'S:I | V:am | R:always | C:busy', note: 'Có to be thì trạng từ tần suất đứng <b>sau</b> am / is / are.' }
              ]
            }],
            items: [
              ['S:Tôi | R:luôn luôn | V:uống | O:trà | T:vào buổi sáng', 'S:I | R:always | V:drink | O:tea | T:in the morning'],
              ['S:Cô ấy | R:thường | V:đi làm | M:bằng xe máy', 'S:She | R:usually | V:goes to work | M:by motorbike'],
              ['S:Chúng tôi | R:không bao giờ | V:làm việc | T:vào Chủ nhật', 'S:We | R:never | V:work | T:on Sundays'],
              ['S:Anh ấy | R:hiếm khi | V:đến | M:muộn', 'S:He | R:rarely | V:arrives | M:late'],
              ['S:Tôi | R:luôn | C:bận | T:vào thứ Hai', 'S:I | V:am | R:always | C:busy | T:on Mondays'],
              ['S:Họ | R:thỉnh thoảng | V:ăn | O:đồ ăn nhanh', 'S:They | R:sometimes | V:eat | O:fast food', { alt: ['Sometimes they eat fast food', 'Sometimes, they eat fast food'] }],
              ['S:Sếp của tôi | R:hay | V:đến | M:sớm', 'S:My boss | R:often | V:arrives | M:early'],
              ['S:Cô ấy | R:hiếm khi | C:mệt', 'S:She | V:is | R:rarely | C:tired']
            ]
          })
        ]
      },
      {
        title: 'Phủ định và câu hỏi',
        desc: 'Không..., có... không?, gì / ở đâu / khi nào?',
        color: '#a855f7',
        lessons: [
          sentenceLesson({
            title: 'Câu phủ định', icon: '🚫', goal: 'Chủ ngữ + don\'t / doesn\'t + động từ; am not / isn\'t / aren\'t.',
            patterns: [{
              title: 'Nói “không”', formula: "S:Chủ ngữ | X:don't / doesn't | V:Động từ",
              html: 'Tiếng Việt chỉ cần thêm “<b>không</b>”. Tiếng Anh cần trợ động từ:<br><b>I / you / we / they</b> + <b>don\'t</b> + động từ.<br><b>He / she / it</b> + <b>doesn\'t</b> + động từ (động từ <b>không</b> thêm -s nữa): <i>He doesn\'t work<s>s</s></i>.<br>Với to be: thêm <b>not</b> sau am / is / are: <i>I am not tired. She isn\'t here.</i>',
              examples: [
                { vi: 'S:Tôi | X:không | V:thích | O:trà', en: "S:I | X:don't | V:like | O:tea" },
                { vi: 'S:Anh ấy | X:không | V:làm việc | T:vào thứ Bảy', en: "S:He | X:doesn't | V:work | T:on Saturdays" },
                { vi: 'S:Tôi | X:không | C:mệt', en: 'S:I | V:am | X:not | C:tired' }
              ]
            }],
            items: [
              ['S:Tôi | X:không | V:thích | O:trà', "S:I | X:don't | V:like | O:tea"],
              ['S:Anh ấy | X:không | V:làm việc | T:vào thứ Bảy', "S:He | X:doesn't | V:work | T:on Saturdays"],
              ['S:Chúng tôi | X:không | V:có | O:nhiều thời gian', "S:We | X:don't | V:have | O:much time"],
              ['S:Cô ấy | X:không | V:uống | O:cà phê', "S:She | X:doesn't | V:drink | O:coffee"],
              ['S:Tôi | X:không | C:mệt', 'S:I | V:am | X:not | C:tired', { alt: ["I'm not tired"] }],
              ['S:Họ | X:không | V:ở | P:nhà', 'S:They | V:are | X:not | P:at home', { alt: ["They aren't at home", "They're not at home"] }],
              ['S:Máy tính này | X:không | V:chạy', "S:This computer | X:doesn't | V:work"],
              ['S:Tôi | X:không | V:hiểu | O:câu hỏi', "S:I | X:don't | V:understand | O:the question"]
            ]
          }),
          sentenceLesson({
            title: 'Câu hỏi Có / Không', icon: '❓', goal: 'Đưa Do / Does / Am / Is / Are lên đầu câu.',
            patterns: [{
              title: 'Hỏi “có... không?”', formula: 'X:Do / Does | S:Chủ ngữ | V:Động từ | O:...?',
              html: 'Tiếng Việt thêm “<b>có... không?</b>” vào câu. Tiếng Anh đưa trợ động từ lên <b>đầu câu</b>:<br><b>Do</b> + I / you / we / they + động từ?<br><b>Does</b> + he / she / it + động từ (không thêm -s)?<br>Với to be: đưa <b>Am / Is / Are</b> lên đầu: <i>Are you tired?</i>',
              examples: [
                { vi: 'S:Bạn | X:có | V:thích | O:cà phê | X:không?', en: 'X:Do | S:you | V:like | O:coffee?' },
                { vi: 'S:Bạn | C:có mệt không?', en: 'V:Are | S:you | C:tired?' }
              ]
            }],
            items: [
              ['S:Bạn | X:có | V:thích | O:cà phê | X:không?', 'X:Do | S:you | V:like | O:coffee?'],
              ['S:Anh ấy | X:có | V:làm việc | P:ở đây | X:không?', 'X:Does | S:he | V:work | P:here?'],
              ['S:Họ | X:có | V:nói | O:tiếng Anh | X:không?', 'X:Do | S:they | V:speak | O:English?'],
              ['S:Cô ấy | X:có | V:có | O:xe hơi | X:không?', 'X:Does | S:she | V:have | O:a car?'],
              ['S:Bạn | C:có mệt không?', 'V:Are | S:you | C:tired?'],
              ['S:Anh ấy | V:có phải là | C:quản lý | X:không?', 'V:Is | S:he | C:the manager?'],
              ['S:Bạn | X:có | V:cần | O:giúp đỡ | X:không?', 'X:Do | S:you | V:need | O:help?'],
              ['S:Cuộc họp | V:có | P:ở phòng 3 | X:không?', 'V:Is | S:the meeting | P:in room 3?']
            ]
          }),
          sentenceLesson({
            title: 'Câu hỏi What, Where, When...', icon: '🔍', goal: 'Từ để hỏi luôn đứng đầu câu, ngược với tiếng Việt.',
            patterns: [{
              title: 'Hỏi thông tin', formula: 'Q:Từ để hỏi | X:do / does | S:Chủ ngữ | V:Động từ?',
              html: 'Tiếng Việt để từ hỏi ở <b>cuối</b> (“Bạn sống <u>ở đâu</u>?”). Tiếng Anh đưa nó lên <b>đầu</b> (“<u>Where</u> do you live?”).<table><tr><td><b>What</b></td><td>gì</td></tr><tr><td><b>Where</b></td><td>ở đâu</td></tr><tr><td><b>When</b></td><td>khi nào</td></tr><tr><td><b>Who</b></td><td>ai</td></tr><tr><td><b>Why</b></td><td>tại sao</td></tr><tr><td><b>How</b></td><td>thế nào, bằng cách nào</td></tr></table>Với to be: <i>Where <b>is</b> the office?</i>',
              examples: [
                { vi: 'S:Bạn | V:sống | Q:ở đâu?', en: 'Q:Where | X:do | S:you | V:live?' },
                { vi: 'S:Tên bạn | V:là | Q:gì?', en: 'Q:What | V:is | S:your name?' }
              ]
            }],
            items: [
              ['S:Bạn | V:làm nghề | Q:gì?', 'Q:What | X:do | S:you | V:do?'],
              ['S:Bạn | V:sống | Q:ở đâu?', 'Q:Where | X:do | S:you | V:live?'],
              ['S:Cuộc họp | V:bắt đầu | Q:khi nào?', 'Q:When | X:does | S:the meeting | V:start?'],
              ['S:Anh ấy | V:làm việc | Q:ở đâu?', 'Q:Where | X:does | S:he | V:work?'],
              ['S:Bạn | V:muốn | Q:gì?', 'Q:What | X:do | S:you | V:want?'],
              ['Q:Tại sao | S:bạn | V:học | O:tiếng Anh?', 'Q:Why | X:do | S:you | V:study | O:English?'],
              ['S:Bạn | V:đi làm | Q:bằng cách nào?', 'Q:How | X:do | S:you | V:go to work?'],
              ['S:Tên bạn | V:là | Q:gì?', 'Q:What | V:is | S:your name?'],
              ['S:Văn phòng | V:ở | Q:đâu?', 'Q:Where | V:is | S:the office?']
            ]
          }),
          sentenceLesson({
            title: 'Tổng ôn: tự viết câu', icon: '✍️', goal: 'Tự viết cả câu tiếng Anh từ tiếng Việt. App chỉ ra phần nào đặt sai chỗ.',
            patterns: [{
              title: 'Nhớ lại các mẫu câu', formula: 'S:Chủ ngữ | V:Động từ | O:Tân ngữ | P:Nơi chốn | T:Thời gian',
              html: 'Trước khi viết, hãy tự hỏi:<br>1. <b>Ai</b> làm? (chủ ngữ, đứng đầu)<br>2. <b>Làm gì?</b> Có cần <b>am / is / are</b>? Chủ ngữ he / she / it thì thêm <b>-s</b>?<br>3. <b>Cái gì?</b> (tân ngữ, ngay sau động từ, tính từ đứng trước danh từ)<br>4. <b>Ở đâu, khi nào?</b> (cuối câu)<br>Câu phủ định cần <b>don\'t / doesn\'t</b>, câu hỏi đưa <b>Do / Does / Is</b> và từ hỏi lên đầu.',
              examples: []
            }],
            drill: { mode: 'type' },
            items: [
              ['S:Tôi | V:là | C:nhân viên văn phòng', 'S:I | V:am | C:an office worker', { alt: ["I'm an office worker"] }],
              ['S:Cô ấy | V:nói | O:tiếng Anh | M:rất tốt', 'S:She | V:speaks | O:English | M:very well'],
              ['S:Chúng tôi | V:có | D:một | N:khách hàng | A:mới', 'S:We | V:have | D:a | A:new | N:client'],
              ['S:Anh ấy | R:thường | V:uống | O:cà phê | T:sau bữa trưa', 'S:He | R:usually | V:drinks | O:coffee | T:after lunch'],
              ['S:Tôi | X:không | V:biết | O:câu trả lời', "S:I | X:don't | V:know | O:the answer"],
              ['S:Bạn | X:có | V:làm việc | T:vào thứ Bảy | X:không?', 'X:Do | S:you | V:work | T:on Saturdays?', { colors: false }],
              ['S:Bạn | V:học | O:tiếng Anh | Q:ở đâu?', 'Q:Where | X:do | S:you | V:study | O:English?', { colors: false }],
              ['S:Căn phòng | X:không | C:sạch', 'S:The room | V:is | X:not | C:clean', { alt: ["The room isn't clean"], colors: false }],
              ['T:Mỗi tối | S:tôi | V:học | O:10 từ mới', 'S:I | V:learn | O:10 new words | T:every evening', { alt: ['Every evening, I learn 10 new words'], colors: false }],
              ['S:Sếp của tôi | X:không | V:thích | O:những cuộc họp dài', "S:My boss | X:doesn't | V:like | O:long meetings", { colors: false }]
            ]
          })
        ]
      }
    ]
  });
})(window.App);
