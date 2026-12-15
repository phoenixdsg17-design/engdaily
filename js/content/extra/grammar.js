/* NGỮ PHÁP — mỗi bài gồm: lý thuyết ngắn (tiếng Việt), ví dụ, và câu hỏi.
   Câu hỏi trắc nghiệm: { q, options:[...], answer: chỉ số đáp án đúng (0 = đầu tiên), explain }
   Câu hỏi điền từ:    { q (dùng ___ cho chỗ trống), fill:['đáp án 1','đáp án chấp nhận khác'], explain }
   Trong phần "rules" có thể dùng thẻ <b> để in đậm. */
EA.add('grammar', [
  { id: 'g-present-simple', title: 'Thì hiện tại đơn', level: 'A1',
    summary: 'Nói về thói quen, sự thật, lịch cố định.',
    rules: [
      'Khẳng định: <b>S + V(s/es)</b>. Với he/she/it, thêm <b>-s</b> hoặc <b>-es</b> vào động từ.',
      'Phủ định: <b>S + do/does + not + V</b>. Câu hỏi: <b>Do/Does + S + V?</b>',
      'Dấu hiệu: always, usually, often, sometimes, never, every day.'
    ],
    examples: [
      ['She works in a bank.', 'Cô ấy làm việc ở ngân hàng.'],
      ['I don\'t drink coffee.', 'Tôi không uống cà phê.'],
      ['Does he speak English?', 'Anh ấy có nói tiếng Anh không?']
    ],
    quiz: [
      { q: 'My brother ___ in Hanoi.', options: ['live', 'lives', 'living'], answer: 1, explain: 'Chủ ngữ "my brother" là ngôi thứ ba số ít nên thêm -s.' },
      { q: 'They ___ like spicy food.', options: ['doesn\'t', 'don\'t', 'isn\'t'], answer: 1, explain: '"They" đi với "don\'t".' },
      { q: '___ she usually take the bus?', options: ['Do', 'Is', 'Does'], answer: 2, explain: 'Câu hỏi với "she" dùng "Does".' },
      { q: 'The office ___ (open) at 8 am.', fill: ['opens'], explain: '"The office" = it, nên "opens".' },
      { q: 'He ___ (watch) the news every evening.', fill: ['watches'], explain: 'Động từ tận cùng -ch thêm -es.' }
    ]
  },
  { id: 'g-present-continuous', title: 'Thì hiện tại tiếp diễn', level: 'A1',
    summary: 'Việc đang diễn ra lúc nói hoặc kế hoạch gần.',
    rules: [
      'Cấu trúc: <b>S + am/is/are + V-ing</b>.',
      'Dùng cho việc đang xảy ra ngay bây giờ, hoặc kế hoạch đã sắp xếp: <i>I\'m meeting a client tomorrow.</i>',
      'Dấu hiệu: now, right now, at the moment, today, this week.'
    ],
    examples: [
      ['I am reading an email right now.', 'Tôi đang đọc email.'],
      ['We are working on a new project this month.', 'Tháng này chúng tôi đang làm dự án mới.']
    ],
    quiz: [
      { q: 'Please be quiet. The baby ___.', options: ['sleeps', 'is sleeping', 'sleep'], answer: 1, explain: 'Việc đang xảy ra lúc nói.' },
      { q: 'Look! It ___ (rain).', fill: ['is raining', '\'s raining'], explain: 'Đang xảy ra ngay lúc này.' },
      { q: 'I ___ my manager at 3 pm tomorrow. It\'s in the calendar.', options: ['meet', 'am meeting', 'meets'], answer: 1, explain: 'Kế hoạch đã sắp xếp dùng hiện tại tiếp diễn.' },
      { q: 'What ___ you doing?', options: ['do', 'are', 'is'], answer: 1, explain: '"you" đi với "are".' }
    ]
  },
  { id: 'g-past-simple', title: 'Thì quá khứ đơn', level: 'A2',
    summary: 'Việc đã xảy ra và kết thúc trong quá khứ.',
    rules: [
      'Khẳng định: <b>S + V-ed / V cột 2</b> (động từ bất quy tắc: go → went, have → had, see → saw).',
      'Phủ định và câu hỏi dùng <b>did</b> + động từ nguyên mẫu: <i>I didn\'t go. Did you go?</i>',
      'Dấu hiệu: yesterday, last week, ago, in 2020.'
    ],
    examples: [
      ['I sent the report yesterday.', 'Hôm qua tôi đã gửi báo cáo.'],
      ['Did you call the customer?', 'Bạn đã gọi khách hàng chưa?']
    ],
    quiz: [
      { q: 'We ___ a meeting last Monday.', options: ['have', 'had', 'has'], answer: 1, explain: '"last Monday" là quá khứ; have → had.' },
      { q: 'She didn\'t ___ the email.', options: ['read', 'reads', 'readed'], answer: 0, explain: 'Sau "didn\'t" dùng động từ nguyên mẫu.' },
      { q: 'I ___ (go) to Da Nang two years ago.', fill: ['went'], explain: 'go → went (bất quy tắc).' },
      { q: 'They ___ (finish) the project in May.', fill: ['finished'], explain: 'Động từ có quy tắc thêm -ed.' }
    ]
  },
  { id: 'g-present-perfect', title: 'Thì hiện tại hoàn thành', level: 'B1',
    summary: 'Kinh nghiệm, việc vừa xong, việc kéo dài đến nay.',
    rules: [
      'Cấu trúc: <b>S + have/has + V3 (past participle)</b>.',
      'Dùng khi thời điểm không quan trọng hoặc việc còn liên quan đến hiện tại: <i>I have finished the report.</i>',
      '<b>for</b> + khoảng thời gian (for 3 years), <b>since</b> + mốc thời gian (since 2020).',
      'Không dùng với thời điểm quá khứ cụ thể như yesterday, last year — khi đó dùng quá khứ đơn.'
    ],
    examples: [
      ['I have worked here for five years.', 'Tôi đã làm ở đây năm năm (và vẫn đang làm).'],
      ['Have you ever been to Japan?', 'Bạn đã từng đến Nhật chưa?']
    ],
    quiz: [
      { q: 'I ___ here since 2019.', options: ['work', 'have worked', 'worked'], answer: 1, explain: '"since 2019" + kéo dài đến nay.' },
      { q: 'She ___ the report yesterday.', options: ['has sent', 'sent', 'have sent'], answer: 1, explain: '"yesterday" là thời điểm cụ thể nên dùng quá khứ đơn.' },
      { q: 'We have known each other ___ ten years.', options: ['since', 'for', 'from'], answer: 1, explain: '"ten years" là khoảng thời gian, dùng "for".' },
      { q: 'He has just ___ (finish) his presentation.', fill: ['finished'], explain: 'has + V3.' },
      { q: 'Have you ever ___ (eat) sushi?', fill: ['eaten'], explain: 'eat → ate → eaten.' }
    ]
  },
  { id: 'g-modals-polite', title: 'Yêu cầu lịch sự: could, would, may', level: 'A2',
    summary: 'Nhờ vả và xin phép một cách lịch sự trong công việc.',
    rules: [
      '<b>Could you + V...?</b> lịch sự hơn <i>Can you...?</i>',
      '<b>Would you mind + V-ing...?</b> rất lịch sự. Trả lời đồng ý: <i>Not at all.</i>',
      '<b>May I + V...?</b> để xin phép một cách trang trọng.',
      '<b>I would like to...</b> thay cho <i>I want to...</i> khi nói với khách hàng, cấp trên.'
    ],
    examples: [
      ['Could you send me the file, please?', 'Bạn gửi giúp tôi tệp được không?'],
      ['Would you mind closing the door?', 'Phiền bạn đóng cửa giúp được không?']
    ],
    quiz: [
      { q: 'Would you mind ___ the window?', options: ['open', 'opening', 'to open'], answer: 1, explain: '"mind" + V-ing.' },
      { q: 'Which is the most polite?', options: ['Give me the report.', 'I want the report.', 'Could you give me the report, please?'], answer: 2, explain: '"Could you... please?" là lịch sự nhất.' },
      { q: '___ I ask a question?', options: ['May', 'Would', 'Do'], answer: 0, explain: '"May I...?" để xin phép.' },
      { q: 'I would like ___ (book) a meeting room.', fill: ['to book'], explain: '"would like" + to V.' }
    ]
  },
  { id: 'g-conditionals', title: 'Câu điều kiện loại 1 và 2', level: 'B1',
    summary: 'Nói về khả năng thật và tình huống giả định.',
    rules: [
      'Loại 1 (có thể xảy ra): <b>If + hiện tại đơn, will + V</b>. <i>If it rains, I will stay home.</i>',
      'Loại 2 (giả định, không có thật ở hiện tại): <b>If + quá khứ đơn, would + V</b>. <i>If I had more time, I would learn Japanese.</i>',
      'Ở loại 2, dùng <b>were</b> cho mọi ngôi trong văn trang trọng: <i>If I were you...</i>'
    ],
    examples: [
      ['If you finish early, we will leave at five.', 'Nếu bạn xong sớm, chúng ta sẽ về lúc 5 giờ.'],
      ['If I were the manager, I would change the process.', 'Nếu tôi là quản lý, tôi sẽ đổi quy trình.']
    ],
    quiz: [
      { q: 'If it ___ tomorrow, we will cancel the trip.', options: ['rains', 'will rain', 'rained'], answer: 0, explain: 'Loại 1: mệnh đề If dùng hiện tại đơn.' },
      { q: 'If I ___ you, I would accept the offer.', options: ['am', 'were', 'will be'], answer: 1, explain: '"If I were you" — loại 2.' },
      { q: 'If she had a car, she ___ to work.', options: ['will drive', 'would drive', 'drives'], answer: 1, explain: 'Loại 2: would + V.' },
      { q: 'If you study every day, you ___ (improve) quickly.', fill: ['will improve', '\'ll improve'], explain: 'Loại 1: will + V.' }
    ]
  },
  { id: 'g-passive', title: 'Câu bị động', level: 'B2',
    summary: 'Nhấn mạnh hành động hoặc đối tượng, phổ biến trong báo cáo.',
    rules: [
      'Cấu trúc: <b>S + be (chia theo thì) + V3</b> (+ by + người làm).',
      'Hiện tại: <i>The report is checked every week.</i> Quá khứ: <i>The contract was signed yesterday.</i>',
      'Hiện tại hoàn thành: <i>The problem has been solved.</i> Với động từ khuyết thiếu: <i>It must be done today.</i>'
    ],
    examples: [
      ['The meeting was postponed until Friday.', 'Cuộc họp đã bị hoãn đến thứ Sáu.'],
      ['All orders are shipped within two days.', 'Mọi đơn hàng được giao trong hai ngày.']
    ],
    quiz: [
      { q: 'The new office ___ last year.', options: ['built', 'was built', 'is built'], answer: 1, explain: 'Quá khứ bị động: was + V3.' },
      { q: 'The issue has ___ fixed.', options: ['be', 'been', 'being'], answer: 1, explain: 'has been + V3.' },
      { q: 'This form must ___ by Friday.', options: ['complete', 'be completed', 'completed'], answer: 1, explain: 'must + be + V3.' },
      { q: 'English ___ (speak) in many countries.', fill: ['is spoken'], explain: 'Hiện tại bị động: is + V3.' }
    ]
  },
  { id: 'g-reported', title: 'Câu tường thuật', level: 'B2',
    summary: 'Thuật lại lời người khác trong email, báo cáo.',
    rules: [
      'Lùi thì: hiện tại → quá khứ, will → would, can → could, hiện tại hoàn thành → quá khứ hoàn thành.',
      '<b>say</b> không có tân ngữ người: <i>He said (that)...</i>; <b>tell</b> cần tân ngữ: <i>He told me (that)...</i>',
      'Câu hỏi: <i>She asked if/whether I was free.</i> — không đảo ngữ, không dấu hỏi.'
    ],
    examples: [
      ['"I am busy." → She said she was busy.', 'Cô ấy nói cô ấy bận.'],
      ['"Will you join?" → He asked if I would join.', 'Anh ấy hỏi tôi có tham gia không.']
    ],
    quiz: [
      { q: '"I will call you." → He said he ___ call me.', options: ['will', 'would', 'can'], answer: 1, explain: 'will → would.' },
      { q: 'She ___ me that the meeting was cancelled.', options: ['said', 'told', 'asked'], answer: 1, explain: '"tell" + tân ngữ (me).' },
      { q: '"Are you ready?" → They asked if I ___ ready.', options: ['am', 'was', 'were being'], answer: 1, explain: 'am → was.' },
      { q: '"I can help." → She said she ___ (can) help.', fill: ['could'], explain: 'can → could.' }
    ]
  },
  { id: 'g-inversion', title: 'Đảo ngữ để nhấn mạnh', level: 'C1',
    summary: 'Văn phong trang trọng, thuyết trình, viết luận.',
    rules: [
      'Sau trạng từ phủ định đứng đầu câu, đảo trợ động từ lên trước chủ ngữ: <b>Never have I seen...</b>',
      'Các cụm hay gặp: Rarely, Seldom, Not only... but also, No sooner... than, Under no circumstances.',
      'Đảo ngữ điều kiện: <b>Should you need help, ...</b> = If you should need help.'
    ],
    examples: [
      ['Not only did we meet the target, but we also exceeded it.', 'Chúng tôi không chỉ đạt mà còn vượt mục tiêu.'],
      ['Should you have any questions, please contact me.', 'Nếu có câu hỏi, vui lòng liên hệ tôi.']
    ],
    quiz: [
      { q: 'Rarely ___ such a strong candidate.', options: ['we see', 'do we see', 'we do see'], answer: 1, explain: 'Rarely + trợ động từ + S + V.' },
      { q: '___ you need more information, please let me know.', options: ['If', 'Should', 'Would'], answer: 1, explain: 'Đảo ngữ điều kiện với Should.' },
      { q: 'Under no circumstances ___ share your password.', options: ['you should', 'should you', 'you must'], answer: 1, explain: 'Đảo trợ động từ "should".' }
    ]
  }
]);
