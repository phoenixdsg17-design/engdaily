/* LỘ TRÌNH A1–C1 (46 đơn vị) + kế hoạch học 30 phút mỗi ngày.
   Dữ liệu gốc: curriculum_a1_c1.json. Sửa trực tiếp object này để đổi lộ trình. */
App.curriculum = {
  "schema_version": "1.1",
  "meta": {
    "title_vi": "Lộ trình học tiếng Anh A1 đến C1 cho công việc và cuộc sống",
    "learner": "Người Việt, mục tiêu công việc và đời sống",
    "language_ui": "vi",
    "target_language": "en-US",
    "created": "2026-12-15",
    "total_units": 46,
    "total_weeks": 132,
    "industry_pack": {
      "id": "design-engineering",
      "title_vi": "Thiết kế, kiến trúc, kỹ thuật"
    },
    "context_values": {
      "life": "Đời sống",
      "work": "Công việc",
      "both": "Cả hai"
    },
    "how_to_extend_vi": "Thêm cấp mới vào levels, thêm bài vào units (id dạng <cấp>-U<số>), thêm ngữ pháp vào grammar rồi tham chiếu qua grammar_ids. Tăng schema_version khi đổi cấu trúc."
  },
  "assumptions": [
    {
      "id": "start-level",
      "vi": "Giả định bạn bắt đầu từ A1; nên làm bài kiểm tra xếp lớp để bỏ qua cấp đã biết.",
      "confirmed": false
    },
    {
      "id": "job-field",
      "vi": "Ngành: thiết kế, kiến trúc, kỹ thuật. Các bài công việc có thêm 8 từ chuyên ngành và một bài tập theo ngành.",
      "confirmed": true
    },
    {
      "id": "schedule",
      "vi": "Học 30 phút, 6 ngày mỗi tuần, Chủ Nhật nghỉ.",
      "confirmed": false
    },
    {
      "id": "accent",
      "vi": "Dùng tiếng Anh Mỹ cho phát âm và chính tả.",
      "confirmed": false
    },
    {
      "id": "duration",
      "vi": "Tổng khoảng 132 tuần (khoảng 2,5 năm) nếu chỉ học 30 phút/ngày. Các khung tham khảo thường cần nhiều giờ hơn để đạt C1, nên nghe/đọc thêm ngoài giờ sẽ giúp tiến nhanh hơn.",
      "confirmed": false
    },
    {
      "id": "sample-words",
      "vi": "Mỗi bài có 8 từ mẫu; app sẽ bổ sung đủ số từ mục tiêu sau.",
      "confirmed": false
    }
  ],
  "daily_plan": {
    "minutes_per_day": 30,
    "days_per_week": 6,
    "note_vi": "Mỗi buổi 30 phút gồm 4 khối cố định. Khối 2 và 3 đổi theo thứ trong tuần. Chủ nhật nghỉ hoặc nghe/xem tự do.",
    "fixed_blocks": [
      {
        "id": "warmup-srs",
        "minutes": 5,
        "skill": "vocabulary",
        "title_vi": "Ôn từ vựng (lặp lại ngắt quãng)",
        "description_vi": "Ôn thẻ từ đến hạn trong app, nói to từng từ."
      },
      {
        "id": "main",
        "minutes": 12,
        "skill": "by_day",
        "title_vi": "Bài chính theo ngày",
        "description_vi": "Nội dung chính của bài học, đổi theo thứ."
      },
      {
        "id": "practice",
        "minutes": 10,
        "skill": "by_day",
        "title_vi": "Luyện tập",
        "description_vi": "Bài tập áp dụng ngay nội dung khối chính."
      },
      {
        "id": "output",
        "minutes": 3,
        "skill": "speaking_writing",
        "title_vi": "Nói hoặc viết 3 câu",
        "description_vi": "Nói to hoặc viết 3 câu dùng từ/ngữ pháp mới, ghi âm lại nếu được."
      }
    ],
    "weekly_cycle": [
      {
        "day": 1,
        "day_vi": "Thứ Hai",
        "focus": "vocabulary",
        "main_vi": "Học 8 đến 10 từ mới của bài (nghĩa, phát âm, ví dụ)",
        "practice_vi": "Nối từ, điền từ, đặt câu"
      },
      {
        "day": 2,
        "day_vi": "Thứ Ba",
        "focus": "grammar",
        "main_vi": "Học điểm ngữ pháp của bài (giải thích tiếng Việt và ví dụ)",
        "practice_vi": "Bài tập trắc nghiệm, sửa lỗi câu"
      },
      {
        "day": 3,
        "day_vi": "Thứ Tư",
        "focus": "listening",
        "main_vi": "Nghe bài nghe của bài học 2 đến 3 lần",
        "practice_vi": "Trả lời câu hỏi, nghe chép chính tả, shadowing (nhại theo)"
      },
      {
        "day": 4,
        "day_vi": "Thứ Năm",
        "focus": "reading",
        "main_vi": "Đọc bài đọc của bài học",
        "practice_vi": "Câu hỏi đọc hiểu, gạch chân từ mới thêm vào thẻ ôn"
      },
      {
        "day": 5,
        "day_vi": "Thứ Sáu",
        "focus": "speaking",
        "main_vi": "Luyện mẫu câu nói, đóng vai tình huống",
        "practice_vi": "Ghi âm câu trả lời, nghe lại và tự chấm"
      },
      {
        "day": 6,
        "day_vi": "Thứ Bảy",
        "focus": "writing",
        "main_vi": "Viết bài theo đề của bài học",
        "practice_vi": "Tự sửa theo checklist hoặc nhờ AI góp ý"
      },
      {
        "day": 7,
        "day_vi": "Chủ Nhật",
        "focus": "rest",
        "main_vi": "Nghỉ, hoặc 15 đến 30 phút nghe nhạc, xem phim, podcast tiếng Anh tùy thích",
        "practice_vi": "",
        "optional": true
      }
    ],
    "unit_rhythm_vi": [
      "Tuần đầu của mỗi bài: chạy chu kỳ thứ Hai đến thứ Bảy như trên (học mới).",
      "Các tuần giữa (B1 trở lên): lặp lại chu kỳ với tài liệu bổ sung cùng chủ đề.",
      "Tuần cuối của mỗi bài: thứ Hai đến thứ Năm luyện lại phần yếu nhất, thứ Sáu nói tổng hợp, thứ Bảy làm bài kiểm tra nhỏ của bài."
    ],
    "level_adjustments": {
      "A1": {
        "main_split_vi": "Ưu tiên từ vựng và nghe, có phụ đề tiếng Việt",
        "new_words_per_week": 30
      },
      "A2": {
        "main_split_vi": "Ưu tiên từ vựng, nghe và nói mẫu câu",
        "new_words_per_week": 35
      },
      "B1": {
        "main_split_vi": "Cân bằng 4 kỹ năng, bắt đầu nghe không phụ đề tiếng Việt",
        "new_words_per_week": 40
      },
      "B2": {
        "main_split_vi": "Ưu tiên nói và viết, tài liệu thật (báo, podcast)",
        "new_words_per_week": 40
      },
      "C1": {
        "main_split_vi": "Ưu tiên nói, viết nâng cao và tài liệu chuyên ngành",
        "new_words_per_week": 40
      }
    }
  },
  "levels": [
    {
      "id": "A1",
      "order": 1,
      "cefr": "A1",
      "title_vi": "Sơ cấp 1: Làm quen",
      "description_vi": "Giao tiếp rất cơ bản: giới thiệu bản thân, hỏi đáp thông tin đơn giản, hiểu câu ngắn nói chậm và rõ.",
      "vocab_target_cumulative": 600,
      "estimated_weeks": 16,
      "can_do": {
        "listening": [
          "Hiểu câu chào hỏi, số đếm, giờ giấc, giá tiền khi nói chậm, rõ",
          "Hiểu chỉ dẫn ngắn đơn giản (Turn left, Sit down)"
        ],
        "speaking": [
          "Giới thiệu bản thân, gia đình, công việc bằng câu đơn",
          "Hỏi và trả lời câu hỏi đơn giản về thông tin cá nhân",
          "Phát âm đúng bảng chữ cái, số, các âm cơ bản"
        ],
        "reading": [
          "Đọc hiểu biển báo, thực đơn, tin nhắn và form ngắn",
          "Đọc đoạn văn 50 đến 80 từ về chủ đề quen thuộc"
        ],
        "writing": [
          "Điền form thông tin cá nhân",
          "Viết 3 đến 5 câu đơn về bản thân, thói quen hằng ngày"
        ]
      },
      "grammar": [
        {
          "id": "a1-be",
          "title_en": "Verb to be (am/is/are)",
          "title_vi": "Động từ to be",
          "example": "I am a designer. They are at work."
        },
        {
          "id": "a1-pronouns",
          "title_en": "Pronouns & possessive adjectives",
          "title_vi": "Đại từ và tính từ sở hữu",
          "example": "She is my manager. This is her desk."
        },
        {
          "id": "a1-articles",
          "title_en": "Articles a/an/the",
          "title_vi": "Mạo từ a/an/the",
          "example": "I have a laptop. The laptop is new."
        },
        {
          "id": "a1-plurals",
          "title_en": "Plural nouns & this/that/these/those",
          "title_vi": "Danh từ số nhiều, this/that",
          "example": "These files are mine."
        },
        {
          "id": "a1-present-simple",
          "title_en": "Present simple",
          "title_vi": "Thì hiện tại đơn",
          "example": "I start work at 8. He doesn't drink coffee."
        },
        {
          "id": "a1-wh-questions",
          "title_en": "Wh- questions",
          "title_vi": "Câu hỏi Wh-",
          "example": "Where do you work? What time is it?"
        },
        {
          "id": "a1-prep-time",
          "title_en": "Prepositions of time (in/on/at)",
          "title_vi": "Giới từ chỉ thời gian",
          "example": "at 9 o'clock, on Monday, in May"
        },
        {
          "id": "a1-prep-place",
          "title_en": "Prepositions of place",
          "title_vi": "Giới từ chỉ nơi chốn",
          "example": "The printer is next to the door."
        },
        {
          "id": "a1-there-is",
          "title_en": "There is / There are",
          "title_vi": "There is / There are",
          "example": "There are two meeting rooms."
        },
        {
          "id": "a1-can",
          "title_en": "Can / can't (ability, requests)",
          "title_vi": "Can: khả năng, yêu cầu",
          "example": "Can I have a coffee, please?"
        },
        {
          "id": "a1-countable",
          "title_en": "Countable/uncountable, some/any",
          "title_vi": "Danh từ đếm được/không đếm được",
          "example": "Is there any milk? I need some eggs."
        },
        {
          "id": "a1-imperatives",
          "title_en": "Imperatives",
          "title_vi": "Câu mệnh lệnh",
          "example": "Turn left. Please sit down."
        },
        {
          "id": "a1-present-continuous",
          "title_en": "Present continuous",
          "title_vi": "Thì hiện tại tiếp diễn",
          "example": "I'm working on a report now."
        },
        {
          "id": "a1-was-were",
          "title_en": "Past of be (was/were)",
          "title_vi": "Quá khứ của to be",
          "example": "I was at home yesterday."
        }
      ],
      "units": [
        {
          "id": "A1-U01",
          "order": 1,
          "title_en": "Hello! Nice to meet you",
          "title_vi": "Chào hỏi và giới thiệu",
          "context": "life",
          "weeks": 2,
          "vocabulary": {
            "theme_vi": "Chào hỏi, quốc tịch, nghề nghiệp",
            "sample_words": [
              {
                "en": "hello",
                "vi": "xin chào"
              },
              {
                "en": "name",
                "vi": "tên"
              },
              {
                "en": "country",
                "vi": "đất nước"
              },
              {
                "en": "job",
                "vi": "công việc"
              },
              {
                "en": "nice to meet you",
                "vi": "rất vui được gặp"
              },
              {
                "en": "goodbye",
                "vi": "tạm biệt"
              },
              {
                "en": "from",
                "vi": "đến từ"
              },
              {
                "en": "spell",
                "vi": "đánh vần"
              }
            ]
          },
          "grammar_ids": [
            "a1-be",
            "a1-pronouns"
          ],
          "skills": {
            "listening": "Nghe hội thoại chào hỏi, điền tên và quốc tịch",
            "speaking": "Tự giới thiệu 30 giây: tên, quê, công việc",
            "reading": "Đọc thẻ hồ sơ cá nhân ngắn",
            "writing": "Điền form đăng ký và viết 3 câu giới thiệu"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "A1-U02",
          "order": 2,
          "title_en": "My family and friends",
          "title_vi": "Gia đình và bạn bè",
          "context": "life",
          "weeks": 2,
          "vocabulary": {
            "theme_vi": "Thành viên gia đình, tính từ miêu tả người",
            "sample_words": [
              {
                "en": "mother",
                "vi": "mẹ"
              },
              {
                "en": "father",
                "vi": "bố"
              },
              {
                "en": "brother",
                "vi": "anh/em trai"
              },
              {
                "en": "sister",
                "vi": "chị/em gái"
              },
              {
                "en": "husband",
                "vi": "chồng"
              },
              {
                "en": "wife",
                "vi": "vợ"
              },
              {
                "en": "tall",
                "vi": "cao"
              },
              {
                "en": "friendly",
                "vi": "thân thiện"
              }
            ]
          },
          "grammar_ids": [
            "a1-pronouns",
            "a1-plurals",
            "a1-articles"
          ],
          "skills": {
            "listening": "Nghe người khác mô tả gia đình, chọn ảnh đúng",
            "speaking": "Giới thiệu gia đình qua một tấm ảnh",
            "reading": "Đọc đoạn văn về gia đình một người bạn",
            "writing": "Viết 5 câu về gia đình mình"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "A1-U03",
          "order": 3,
          "title_en": "Numbers, time and dates",
          "title_vi": "Số đếm, giờ và ngày tháng",
          "context": "both",
          "weeks": 2,
          "vocabulary": {
            "theme_vi": "Số, giờ, thứ, tháng",
            "sample_words": [
              {
                "en": "o'clock",
                "vi": "giờ đúng"
              },
              {
                "en": "half past",
                "vi": "rưỡi"
              },
              {
                "en": "Monday",
                "vi": "thứ Hai"
              },
              {
                "en": "weekend",
                "vi": "cuối tuần"
              },
              {
                "en": "month",
                "vi": "tháng"
              },
              {
                "en": "birthday",
                "vi": "sinh nhật"
              },
              {
                "en": "phone number",
                "vi": "số điện thoại"
              },
              {
                "en": "date",
                "vi": "ngày tháng"
              }
            ]
          },
          "grammar_ids": [
            "a1-prep-time",
            "a1-wh-questions"
          ],
          "skills": {
            "listening": "Nghe và ghi số điện thoại, giờ hẹn",
            "speaking": "Hỏi và trả lời giờ, ngày sinh, số điện thoại",
            "reading": "Đọc lịch làm việc một tuần",
            "writing": "Viết lịch hẹn và tin nhắn hẹn giờ"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "A1-U04",
          "order": 4,
          "title_en": "My daily routine",
          "title_vi": "Thói quen hằng ngày",
          "context": "life",
          "weeks": 2,
          "vocabulary": {
            "theme_vi": "Hoạt động hằng ngày",
            "sample_words": [
              {
                "en": "get up",
                "vi": "thức dậy"
              },
              {
                "en": "have breakfast",
                "vi": "ăn sáng"
              },
              {
                "en": "go to work",
                "vi": "đi làm"
              },
              {
                "en": "finish",
                "vi": "kết thúc"
              },
              {
                "en": "cook",
                "vi": "nấu ăn"
              },
              {
                "en": "watch TV",
                "vi": "xem TV"
              },
              {
                "en": "go to bed",
                "vi": "đi ngủ"
              },
              {
                "en": "every day",
                "vi": "mỗi ngày"
              }
            ]
          },
          "grammar_ids": [
            "a1-present-simple",
            "a1-prep-time"
          ],
          "skills": {
            "listening": "Nghe một người kể ngày làm việc, sắp xếp thứ tự",
            "speaking": "Kể một ngày của mình từ sáng đến tối",
            "reading": "Đọc bài 'A day in the life of...'",
            "writing": "Viết đoạn 5 đến 6 câu về một ngày của bạn"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "A1-U05",
          "order": 5,
          "title_en": "Food and drinks",
          "title_vi": "Đồ ăn và đồ uống",
          "context": "life",
          "weeks": 2,
          "vocabulary": {
            "theme_vi": "Món ăn, đồ uống, gọi món",
            "sample_words": [
              {
                "en": "rice",
                "vi": "cơm/gạo"
              },
              {
                "en": "chicken",
                "vi": "thịt gà"
              },
              {
                "en": "vegetables",
                "vi": "rau"
              },
              {
                "en": "water",
                "vi": "nước"
              },
              {
                "en": "menu",
                "vi": "thực đơn"
              },
              {
                "en": "bill",
                "vi": "hóa đơn"
              },
              {
                "en": "order",
                "vi": "gọi món"
              },
              {
                "en": "delicious",
                "vi": "ngon"
              }
            ]
          },
          "grammar_ids": [
            "a1-countable",
            "a1-can"
          ],
          "skills": {
            "listening": "Nghe hội thoại gọi món ở quán cà phê",
            "speaking": "Đóng vai gọi đồ ăn: Can I have...?",
            "reading": "Đọc thực đơn và trả lời câu hỏi giá",
            "writing": "Viết danh sách đi chợ và món ăn yêu thích"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "A1-U06",
          "order": 6,
          "title_en": "Home and town",
          "title_vi": "Nhà cửa và khu phố",
          "context": "life",
          "weeks": 2,
          "vocabulary": {
            "theme_vi": "Phòng trong nhà, địa điểm trong thành phố",
            "sample_words": [
              {
                "en": "kitchen",
                "vi": "nhà bếp"
              },
              {
                "en": "bedroom",
                "vi": "phòng ngủ"
              },
              {
                "en": "bank",
                "vi": "ngân hàng"
              },
              {
                "en": "hospital",
                "vi": "bệnh viện"
              },
              {
                "en": "supermarket",
                "vi": "siêu thị"
              },
              {
                "en": "near",
                "vi": "gần"
              },
              {
                "en": "turn left",
                "vi": "rẽ trái"
              },
              {
                "en": "go straight",
                "vi": "đi thẳng"
              }
            ]
          },
          "grammar_ids": [
            "a1-there-is",
            "a1-prep-place",
            "a1-imperatives"
          ],
          "skills": {
            "listening": "Nghe chỉ đường, vẽ đường đi trên bản đồ",
            "speaking": "Hỏi và chỉ đường đến một địa điểm",
            "reading": "Đọc quảng cáo cho thuê nhà",
            "writing": "Viết đoạn mô tả nhà hoặc khu phố của bạn"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "A1-U07",
          "order": 7,
          "title_en": "At the office",
          "title_vi": "Ở văn phòng",
          "context": "work",
          "weeks": 2,
          "vocabulary": {
            "theme_vi": "Nghề nghiệp, đồ dùng văn phòng, việc đang làm",
            "sample_words": [
              {
                "en": "colleague",
                "vi": "đồng nghiệp"
              },
              {
                "en": "manager",
                "vi": "quản lý"
              },
              {
                "en": "desk",
                "vi": "bàn làm việc"
              },
              {
                "en": "computer",
                "vi": "máy tính"
              },
              {
                "en": "meeting",
                "vi": "cuộc họp"
              },
              {
                "en": "email",
                "vi": "thư điện tử"
              },
              {
                "en": "busy",
                "vi": "bận"
              },
              {
                "en": "work on",
                "vi": "làm (dự án)"
              }
            ]
          },
          "grammar_ids": [
            "a1-articles",
            "a1-present-continuous"
          ],
          "skills": {
            "listening": "Nghe đồng nghiệp nói đang làm gì, nối người với việc",
            "speaking": "Giới thiệu nơi làm việc và việc bạn đang làm",
            "reading": "Đọc sơ đồ văn phòng và tin nhắn nội bộ",
            "writing": "Viết tin nhắn ngắn cho đồng nghiệp"
          },
          "has_unit_test": true,
          "is_level_review": false,
          "industry": {
            "pack_id": "design-engineering",
            "words": [
              {
                "en": "drawing",
                "vi": "bản vẽ"
              },
              {
                "en": "plan",
                "vi": "mặt bằng"
              },
              {
                "en": "ruler",
                "vi": "thước"
              },
              {
                "en": "printer",
                "vi": "máy in"
              },
              {
                "en": "site",
                "vi": "công trường"
              },
              {
                "en": "architect",
                "vi": "kiến trúc sư"
              },
              {
                "en": "engineer",
                "vi": "kỹ sư"
              },
              {
                "en": "model",
                "vi": "mô hình"
              }
            ],
            "task_vi": "Giới thiệu chỗ làm: I'm an architect. I'm working on a drawing."
          }
        },
        {
          "id": "A1-U08",
          "order": 8,
          "title_en": "Shopping and the weekend",
          "title_vi": "Mua sắm và cuối tuần",
          "context": "life",
          "weeks": 2,
          "vocabulary": {
            "theme_vi": "Quần áo, màu sắc, giá cả",
            "sample_words": [
              {
                "en": "shirt",
                "vi": "áo sơ mi"
              },
              {
                "en": "shoes",
                "vi": "giày"
              },
              {
                "en": "size",
                "vi": "cỡ"
              },
              {
                "en": "price",
                "vi": "giá"
              },
              {
                "en": "cheap",
                "vi": "rẻ"
              },
              {
                "en": "expensive",
                "vi": "đắt"
              },
              {
                "en": "yesterday",
                "vi": "hôm qua"
              },
              {
                "en": "try on",
                "vi": "thử (đồ)"
              }
            ]
          },
          "grammar_ids": [
            "a1-can",
            "a1-was-were"
          ],
          "skills": {
            "listening": "Nghe hội thoại mua đồ, ghi giá và cỡ",
            "speaking": "Đóng vai mua quần áo; kể cuối tuần trước (was/were)",
            "reading": "Đọc tin khuyến mãi",
            "writing": "Viết 5 câu về cuối tuần trước. Ôn tập và kiểm tra cấp A1"
          },
          "has_unit_test": true,
          "is_level_review": true
        }
      ]
    },
    {
      "id": "A2",
      "order": 2,
      "cefr": "A2",
      "title_vi": "Sơ cấp 2: Giao tiếp cơ bản",
      "description_vi": "Xử lý tình huống hằng ngày và công việc đơn giản: kể chuyện quá khứ, nói về kế hoạch, viết email ngắn.",
      "vocab_target_cumulative": 1200,
      "estimated_weeks": 16,
      "can_do": {
        "listening": [
          "Hiểu ý chính của hội thoại ngắn về chủ đề quen thuộc",
          "Hiểu thông báo, tin nhắn thoại đơn giản"
        ],
        "speaking": [
          "Kể lại việc đã làm (cuối tuần, chuyến đi)",
          "Gọi món, mua sắm, hỏi đường, đặt lịch hẹn",
          "Nói chuyện điện thoại công việc đơn giản"
        ],
        "reading": [
          "Đọc email, quảng cáo, lịch trình ngắn",
          "Đọc đoạn 150 đến 200 từ và tìm thông tin cụ thể"
        ],
        "writing": [
          "Viết email ngắn 50 đến 80 từ (xin nghỉ, hẹn lịch, cảm ơn)",
          "Viết đoạn văn ngắn kể chuyện quá khứ"
        ]
      },
      "grammar": [
        {
          "id": "a2-past-simple",
          "title_en": "Past simple (regular & irregular)",
          "title_vi": "Thì quá khứ đơn",
          "example": "I sent the email yesterday."
        },
        {
          "id": "a2-past-continuous",
          "title_en": "Past continuous",
          "title_vi": "Thì quá khứ tiếp diễn",
          "example": "I was driving when you called."
        },
        {
          "id": "a2-going-to",
          "title_en": "Be going to (plans)",
          "title_vi": "Be going to: kế hoạch",
          "example": "We're going to visit Da Nang."
        },
        {
          "id": "a2-will",
          "title_en": "Will (offers, decisions, predictions)",
          "title_vi": "Will: đề nghị, quyết định",
          "example": "I'll call him back."
        },
        {
          "id": "a2-comparatives",
          "title_en": "Comparatives",
          "title_vi": "So sánh hơn",
          "example": "This plan is cheaper than that one."
        },
        {
          "id": "a2-superlatives",
          "title_en": "Superlatives",
          "title_vi": "So sánh nhất",
          "example": "It's the best option."
        },
        {
          "id": "a2-adverbs-frequency",
          "title_en": "Adverbs of frequency",
          "title_vi": "Trạng từ tần suất",
          "example": "I usually check email first."
        },
        {
          "id": "a2-obligation",
          "title_en": "Have to / must / should",
          "title_vi": "Diễn tả bắt buộc, lời khuyên",
          "example": "You should rest. We have to finish today."
        },
        {
          "id": "a2-quantifiers",
          "title_en": "Much/many/a lot of/a few/a little",
          "title_vi": "Từ chỉ số lượng",
          "example": "I don't have much time."
        },
        {
          "id": "a2-verb-patterns",
          "title_en": "Like/want/need + -ing / to-infinitive",
          "title_vi": "Động từ + V-ing / to V",
          "example": "I enjoy reading. I want to learn."
        },
        {
          "id": "a2-present-perfect-intro",
          "title_en": "Present perfect (ever/never/just)",
          "title_vi": "Hiện tại hoàn thành cơ bản",
          "example": "Have you ever been to Japan?"
        },
        {
          "id": "a2-first-conditional",
          "title_en": "First conditional",
          "title_vi": "Câu điều kiện loại 1",
          "example": "If it rains, we'll stay inside."
        },
        {
          "id": "a2-conjunctions",
          "title_en": "And / but / because / so",
          "title_vi": "Liên từ cơ bản",
          "example": "I was tired, so I went home."
        }
      ],
      "units": [
        {
          "id": "A2-U01",
          "order": 1,
          "title_en": "Past experiences",
          "title_vi": "Kể chuyện đã qua",
          "context": "life",
          "weeks": 2,
          "vocabulary": {
            "theme_vi": "Hoạt động cuối tuần, sự kiện",
            "sample_words": [
              {
                "en": "visit",
                "vi": "thăm"
              },
              {
                "en": "travel",
                "vi": "đi du lịch"
              },
              {
                "en": "meet",
                "vi": "gặp"
              },
              {
                "en": "enjoy",
                "vi": "thích thú"
              },
              {
                "en": "last week",
                "vi": "tuần trước"
              },
              {
                "en": "ago",
                "vi": "cách đây"
              },
              {
                "en": "festival",
                "vi": "lễ hội"
              },
              {
                "en": "memorable",
                "vi": "đáng nhớ"
              }
            ]
          },
          "grammar_ids": [
            "a2-past-simple",
            "a2-conjunctions"
          ],
          "skills": {
            "listening": "Nghe câu chuyện cuối tuần, trả lời đúng/sai",
            "speaking": "Kể lại kỳ nghỉ gần nhất 1 phút",
            "reading": "Đọc blog du lịch ngắn",
            "writing": "Viết đoạn 80 từ về một ngày đáng nhớ"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "A2-U02",
          "order": 2,
          "title_en": "Travel and transport",
          "title_vi": "Du lịch và đi lại",
          "context": "life",
          "weeks": 2,
          "vocabulary": {
            "theme_vi": "Phương tiện, sân bay, khách sạn",
            "sample_words": [
              {
                "en": "flight",
                "vi": "chuyến bay"
              },
              {
                "en": "ticket",
                "vi": "vé"
              },
              {
                "en": "book",
                "vi": "đặt chỗ"
              },
              {
                "en": "check in",
                "vi": "làm thủ tục"
              },
              {
                "en": "luggage",
                "vi": "hành lý"
              },
              {
                "en": "delay",
                "vi": "trễ"
              },
              {
                "en": "passport",
                "vi": "hộ chiếu"
              },
              {
                "en": "reception",
                "vi": "lễ tân"
              }
            ]
          },
          "grammar_ids": [
            "a2-going-to",
            "a2-past-continuous"
          ],
          "skills": {
            "listening": "Nghe thông báo sân bay, ghi số cổng và giờ",
            "speaking": "Đóng vai đặt phòng khách sạn",
            "reading": "Đọc lịch trình chuyến đi",
            "writing": "Viết email đặt phòng khách sạn"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "A2-U03",
          "order": 3,
          "title_en": "Health and the body",
          "title_vi": "Sức khỏe và cơ thể",
          "context": "life",
          "weeks": 2,
          "vocabulary": {
            "theme_vi": "Bộ phận cơ thể, triệu chứng, lời khuyên",
            "sample_words": [
              {
                "en": "headache",
                "vi": "đau đầu"
              },
              {
                "en": "fever",
                "vi": "sốt"
              },
              {
                "en": "medicine",
                "vi": "thuốc"
              },
              {
                "en": "appointment",
                "vi": "cuộc hẹn"
              },
              {
                "en": "pharmacy",
                "vi": "nhà thuốc"
              },
              {
                "en": "rest",
                "vi": "nghỉ ngơi"
              },
              {
                "en": "exercise",
                "vi": "tập thể dục"
              },
              {
                "en": "healthy",
                "vi": "khỏe mạnh"
              }
            ]
          },
          "grammar_ids": [
            "a2-obligation"
          ],
          "skills": {
            "listening": "Nghe hội thoại ở phòng khám",
            "speaking": "Mô tả triệu chứng và đưa lời khuyên (should)",
            "reading": "Đọc hướng dẫn dùng thuốc",
            "writing": "Viết email xin nghỉ ốm"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "A2-U04",
          "order": 4,
          "title_en": "Work tasks and schedules",
          "title_vi": "Công việc và lịch trình",
          "context": "work",
          "weeks": 2,
          "vocabulary": {
            "theme_vi": "Nhiệm vụ, lịch, hạn chót",
            "sample_words": [
              {
                "en": "task",
                "vi": "nhiệm vụ"
              },
              {
                "en": "deadline",
                "vi": "hạn chót"
              },
              {
                "en": "schedule",
                "vi": "lịch trình"
              },
              {
                "en": "report",
                "vi": "báo cáo"
              },
              {
                "en": "usually",
                "vi": "thường"
              },
              {
                "en": "in charge of",
                "vi": "phụ trách"
              },
              {
                "en": "department",
                "vi": "phòng ban"
              },
              {
                "en": "team",
                "vi": "nhóm"
              }
            ]
          },
          "grammar_ids": [
            "a2-adverbs-frequency",
            "a2-will"
          ],
          "skills": {
            "listening": "Nghe đồng nghiệp mô tả tuần làm việc",
            "speaking": "Mô tả công việc và trách nhiệm của bạn",
            "reading": "Đọc bản mô tả công việc (job description)",
            "writing": "Viết đoạn mô tả công việc hằng ngày"
          },
          "has_unit_test": true,
          "is_level_review": false,
          "industry": {
            "pack_id": "design-engineering",
            "words": [
              {
                "en": "design",
                "vi": "thiết kế"
              },
              {
                "en": "revise",
                "vi": "chỉnh sửa"
              },
              {
                "en": "draft",
                "vi": "bản nháp"
              },
              {
                "en": "layout",
                "vi": "bố cục"
              },
              {
                "en": "measure",
                "vi": "đo đạc"
              },
              {
                "en": "scale",
                "vi": "tỷ lệ"
              },
              {
                "en": "submit",
                "vi": "nộp"
              },
              {
                "en": "approve",
                "vi": "phê duyệt"
              }
            ],
            "task_vi": "Kể lịch làm việc một tuần: lúc nào vẽ, lúc nào đi công trường, lúc nào nộp bản vẽ."
          }
        },
        {
          "id": "A2-U05",
          "order": 5,
          "title_en": "Emails and phone calls",
          "title_vi": "Email và điện thoại công việc",
          "context": "work",
          "weeks": 2,
          "vocabulary": {
            "theme_vi": "Cụm từ email, điện thoại",
            "sample_words": [
              {
                "en": "attach",
                "vi": "đính kèm"
              },
              {
                "en": "reply",
                "vi": "trả lời"
              },
              {
                "en": "call back",
                "vi": "gọi lại"
              },
              {
                "en": "leave a message",
                "vi": "để lại lời nhắn"
              },
              {
                "en": "confirm",
                "vi": "xác nhận"
              },
              {
                "en": "available",
                "vi": "rảnh/có mặt"
              },
              {
                "en": "regarding",
                "vi": "liên quan đến"
              },
              {
                "en": "Best regards",
                "vi": "Trân trọng"
              }
            ]
          },
          "grammar_ids": [
            "a2-will",
            "a2-verb-patterns"
          ],
          "skills": {
            "listening": "Nghe tin nhắn thoại, ghi tên, số, yêu cầu",
            "speaking": "Đóng vai cuộc gọi: hẹn lịch, để lại lời nhắn",
            "reading": "Đọc và phân loại email công việc",
            "writing": "Viết email hẹn lịch họp 60 đến 80 từ"
          },
          "has_unit_test": true,
          "is_level_review": false,
          "industry": {
            "pack_id": "design-engineering",
            "words": [
              {
                "en": "file",
                "vi": "tệp"
              },
              {
                "en": "revision",
                "vi": "bản sửa đổi"
              },
              {
                "en": "feedback",
                "vi": "góp ý"
              },
              {
                "en": "mark up",
                "vi": "ghi chú sửa lên bản vẽ"
              },
              {
                "en": "PDF",
                "vi": "tệp PDF"
              },
              {
                "en": "version",
                "vi": "phiên bản"
              },
              {
                "en": "send over",
                "vi": "gửi qua"
              },
              {
                "en": "due",
                "vi": "đến hạn"
              }
            ],
            "task_vi": "Viết email gửi bản vẽ đã sửa cho khách, đính kèm file và xin góp ý."
          }
        },
        {
          "id": "A2-U06",
          "order": 6,
          "title_en": "Comparing products and services",
          "title_vi": "So sánh sản phẩm, dịch vụ",
          "context": "both",
          "weeks": 2,
          "vocabulary": {
            "theme_vi": "Tính từ mô tả sản phẩm",
            "sample_words": [
              {
                "en": "quality",
                "vi": "chất lượng"
              },
              {
                "en": "reliable",
                "vi": "đáng tin cậy"
              },
              {
                "en": "convenient",
                "vi": "tiện lợi"
              },
              {
                "en": "modern",
                "vi": "hiện đại"
              },
              {
                "en": "feature",
                "vi": "tính năng"
              },
              {
                "en": "customer",
                "vi": "khách hàng"
              },
              {
                "en": "discount",
                "vi": "giảm giá"
              },
              {
                "en": "compare",
                "vi": "so sánh"
              }
            ]
          },
          "grammar_ids": [
            "a2-comparatives",
            "a2-superlatives"
          ],
          "skills": {
            "listening": "Nghe quảng cáo, chọn sản phẩm phù hợp",
            "speaking": "So sánh 2 điện thoại hoặc 2 quán ăn",
            "reading": "Đọc đánh giá sản phẩm online",
            "writing": "Viết đánh giá ngắn về một sản phẩm"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "A2-U07",
          "order": 7,
          "title_en": "Hobbies and free time",
          "title_vi": "Sở thích và thời gian rảnh",
          "context": "life",
          "weeks": 2,
          "vocabulary": {
            "theme_vi": "Sở thích, thể thao, giải trí",
            "sample_words": [
              {
                "en": "hobby",
                "vi": "sở thích"
              },
              {
                "en": "photography",
                "vi": "nhiếp ảnh"
              },
              {
                "en": "gym",
                "vi": "phòng tập"
              },
              {
                "en": "be interested in",
                "vi": "quan tâm đến"
              },
              {
                "en": "go hiking",
                "vi": "đi bộ đường dài"
              },
              {
                "en": "never",
                "vi": "chưa bao giờ"
              },
              {
                "en": "ever",
                "vi": "đã từng"
              },
              {
                "en": "relax",
                "vi": "thư giãn"
              }
            ]
          },
          "grammar_ids": [
            "a2-verb-patterns",
            "a2-present-perfect-intro"
          ],
          "skills": {
            "listening": "Nghe phỏng vấn ngắn về sở thích",
            "speaking": "Hỏi bạn: Have you ever...?",
            "reading": "Đọc bài về câu lạc bộ sở thích",
            "writing": "Viết đoạn văn về sở thích của bạn"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "A2-U08",
          "order": 8,
          "title_en": "Plans, weather and invitations",
          "title_vi": "Kế hoạch, thời tiết, lời mời",
          "context": "life",
          "weeks": 2,
          "vocabulary": {
            "theme_vi": "Thời tiết, lời mời, hẹn hò",
            "sample_words": [
              {
                "en": "sunny",
                "vi": "nắng"
              },
              {
                "en": "rainy",
                "vi": "mưa"
              },
              {
                "en": "forecast",
                "vi": "dự báo"
              },
              {
                "en": "invite",
                "vi": "mời"
              },
              {
                "en": "accept",
                "vi": "nhận lời"
              },
              {
                "en": "decline",
                "vi": "từ chối"
              },
              {
                "en": "free",
                "vi": "rảnh"
              },
              {
                "en": "maybe",
                "vi": "có lẽ"
              }
            ]
          },
          "grammar_ids": [
            "a2-first-conditional",
            "a2-quantifiers"
          ],
          "skills": {
            "listening": "Nghe dự báo thời tiết",
            "speaking": "Mời, nhận lời, từ chối lời mời lịch sự",
            "reading": "Đọc thiệp mời sự kiện",
            "writing": "Viết tin nhắn mời và trả lời lời mời. Ôn tập và kiểm tra cấp A2"
          },
          "has_unit_test": true,
          "is_level_review": true
        }
      ]
    },
    {
      "id": "B1",
      "order": 3,
      "cefr": "B1",
      "title_vi": "Trung cấp: Tự tin trong công việc",
      "description_vi": "Tự xoay xở đa số tình huống công việc và đời sống: họp, phỏng vấn, xử lý khiếu nại, trình bày ý kiến có lý do.",
      "vocab_target_cumulative": 2500,
      "estimated_weeks": 30,
      "can_do": {
        "listening": [
          "Hiểu ý chính cuộc họp, podcast, bản tin nói ở tốc độ vừa",
          "Nghe ghi chú được các chi tiết chính"
        ],
        "speaking": [
          "Tham gia cuộc họp: đưa ý kiến, đồng ý, phản đối lịch sự",
          "Trả lời phỏng vấn xin việc",
          "Thuyết trình ngắn 3 đến 5 phút có chuẩn bị"
        ],
        "reading": [
          "Đọc bài báo, tài liệu công việc 300 đến 500 từ",
          "Phân biệt ý chính và chi tiết, đoán nghĩa từ ngữ cảnh"
        ],
        "writing": [
          "Viết email công việc 120 đến 150 từ đúng giọng điệu",
          "Viết CV, thư xin việc, đoạn văn nêu quan điểm"
        ]
      },
      "grammar": [
        {
          "id": "b1-pp-vs-past",
          "title_en": "Present perfect vs past simple",
          "title_vi": "HTHT và quá khứ đơn",
          "example": "I've worked here for 3 years. I joined in 2023."
        },
        {
          "id": "b1-pp-continuous",
          "title_en": "Present perfect continuous",
          "title_vi": "HTHT tiếp diễn",
          "example": "I've been waiting for an hour."
        },
        {
          "id": "b1-past-perfect",
          "title_en": "Past perfect",
          "title_vi": "Quá khứ hoàn thành",
          "example": "The meeting had started when I arrived."
        },
        {
          "id": "b1-used-to",
          "title_en": "Used to / be used to",
          "title_vi": "Used to / be used to",
          "example": "I used to live in Hue."
        },
        {
          "id": "b1-future-forms",
          "title_en": "Future forms (present continuous for arrangements)",
          "title_vi": "Các cách nói tương lai",
          "example": "I'm meeting the client on Friday."
        },
        {
          "id": "b1-second-conditional",
          "title_en": "Second conditional",
          "title_vi": "Câu điều kiện loại 2",
          "example": "If I had more time, I would study more."
        },
        {
          "id": "b1-passive",
          "title_en": "Passive voice (present & past)",
          "title_vi": "Câu bị động cơ bản",
          "example": "The report was sent yesterday."
        },
        {
          "id": "b1-relative-defining",
          "title_en": "Defining relative clauses",
          "title_vi": "Mệnh đề quan hệ xác định",
          "example": "The person who called is our client."
        },
        {
          "id": "b1-reported-speech",
          "title_en": "Reported speech (statements & questions)",
          "title_vi": "Câu tường thuật cơ bản",
          "example": "She said she was busy."
        },
        {
          "id": "b1-deduction",
          "title_en": "Modals of deduction (must/might/can't)",
          "title_vi": "Động từ khuyết thiếu suy đoán",
          "example": "He must be in a meeting."
        },
        {
          "id": "b1-gerund-infinitive",
          "title_en": "Gerunds and infinitives",
          "title_vi": "Danh động từ và động từ nguyên mẫu",
          "example": "I stopped smoking. I stopped to rest."
        },
        {
          "id": "b1-phrasal-verbs",
          "title_en": "Common phrasal verbs",
          "title_vi": "Cụm động từ thông dụng",
          "example": "Can you look into this? Let's set up a call."
        },
        {
          "id": "b1-question-tags",
          "title_en": "Question tags",
          "title_vi": "Câu hỏi đuôi",
          "example": "It's due tomorrow, isn't it?"
        }
      ],
      "units": [
        {
          "id": "B1-U01",
          "order": 1,
          "title_en": "Life stories",
          "title_vi": "Trải nghiệm cuộc sống",
          "context": "life",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Cột mốc cuộc đời, trải nghiệm",
            "sample_words": [
              {
                "en": "achievement",
                "vi": "thành tựu"
              },
              {
                "en": "experience",
                "vi": "kinh nghiệm/trải nghiệm"
              },
              {
                "en": "graduate",
                "vi": "tốt nghiệp"
              },
              {
                "en": "move",
                "vi": "chuyển (nhà)"
              },
              {
                "en": "since",
                "vi": "từ khi"
              },
              {
                "en": "challenge",
                "vi": "thử thách"
              },
              {
                "en": "proud",
                "vi": "tự hào"
              },
              {
                "en": "so far",
                "vi": "cho đến nay"
              }
            ]
          },
          "grammar_ids": [
            "b1-pp-vs-past"
          ],
          "skills": {
            "listening": "Nghe podcast kể chuyện đời một người",
            "speaking": "Kể 3 cột mốc quan trọng của bạn",
            "reading": "Đọc bài tiểu sử ngắn",
            "writing": "Viết đoạn 120 từ về một trải nghiệm thay đổi bạn"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "B1-U02",
          "order": 2,
          "title_en": "Jobs, CVs and interviews",
          "title_vi": "Nghề nghiệp, CV, phỏng vấn",
          "context": "work",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Kỹ năng, kinh nghiệm, phỏng vấn",
            "sample_words": [
              {
                "en": "apply for",
                "vi": "ứng tuyển"
              },
              {
                "en": "candidate",
                "vi": "ứng viên"
              },
              {
                "en": "strength",
                "vi": "điểm mạnh"
              },
              {
                "en": "weakness",
                "vi": "điểm yếu"
              },
              {
                "en": "responsible for",
                "vi": "chịu trách nhiệm"
              },
              {
                "en": "salary",
                "vi": "lương"
              },
              {
                "en": "qualification",
                "vi": "bằng cấp"
              },
              {
                "en": "hire",
                "vi": "tuyển dụng"
              }
            ]
          },
          "grammar_ids": [
            "b1-pp-continuous",
            "b1-used-to"
          ],
          "skills": {
            "listening": "Nghe một buổi phỏng vấn mẫu, ghi câu hỏi",
            "speaking": "Luyện trả lời 'Tell me about yourself' và 5 câu hỏi phổ biến",
            "reading": "Đọc tin tuyển dụng, so sánh yêu cầu",
            "writing": "Viết CV tiếng Anh và thư xin việc ngắn"
          },
          "has_unit_test": true,
          "is_level_review": false,
          "industry": {
            "pack_id": "design-engineering",
            "words": [
              {
                "en": "portfolio",
                "vi": "hồ sơ năng lực"
              },
              {
                "en": "AutoCAD",
                "vi": "phần mềm AutoCAD"
              },
              {
                "en": "3D modeling",
                "vi": "dựng hình 3D"
              },
              {
                "en": "rendering",
                "vi": "phối cảnh/render"
              },
              {
                "en": "Revit",
                "vi": "phần mềm Revit"
              },
              {
                "en": "license",
                "vi": "chứng chỉ hành nghề"
              },
              {
                "en": "internship",
                "vi": "thực tập"
              },
              {
                "en": "proficient in",
                "vi": "thành thạo"
              }
            ],
            "task_vi": "Giới thiệu portfolio 2 phút: một dự án, vai trò của bạn, phần mềm đã dùng."
          }
        },
        {
          "id": "B1-U03",
          "order": 3,
          "title_en": "Meetings and teamwork",
          "title_vi": "Họp và làm việc nhóm",
          "context": "work",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Cụm từ họp, đồng ý, phản đối",
            "sample_words": [
              {
                "en": "agenda",
                "vi": "chương trình họp"
              },
              {
                "en": "suggest",
                "vi": "đề xuất"
              },
              {
                "en": "agree",
                "vi": "đồng ý"
              },
              {
                "en": "point of view",
                "vi": "quan điểm"
              },
              {
                "en": "action item",
                "vi": "đầu việc"
              },
              {
                "en": "follow up",
                "vi": "theo dõi tiếp"
              },
              {
                "en": "deadline",
                "vi": "hạn chót"
              },
              {
                "en": "brainstorm",
                "vi": "động não"
              }
            ]
          },
          "grammar_ids": [
            "b1-question-tags",
            "b1-phrasal-verbs"
          ],
          "skills": {
            "listening": "Nghe đoạn họp, ghi các quyết định chính",
            "speaking": "Đóng vai họp: đưa ý kiến, đồng ý, phản đối lịch sự",
            "reading": "Đọc biên bản họp",
            "writing": "Viết biên bản họp và email tóm tắt đầu việc"
          },
          "has_unit_test": true,
          "is_level_review": false,
          "industry": {
            "pack_id": "design-engineering",
            "words": [
              {
                "en": "design review",
                "vi": "buổi duyệt thiết kế"
              },
              {
                "en": "client brief",
                "vi": "yêu cầu của khách"
              },
              {
                "en": "concept",
                "vi": "ý tưởng"
              },
              {
                "en": "option",
                "vi": "phương án"
              },
              {
                "en": "sketch",
                "vi": "phác thảo"
              },
              {
                "en": "dimension",
                "vi": "kích thước"
              },
              {
                "en": "constraint",
                "vi": "ràng buộc"
              },
              {
                "en": "sign off",
                "vi": "duyệt chốt"
              }
            ],
            "task_vi": "Đóng vai buổi duyệt thiết kế: trình bày 2 phương án và hỏi ý kiến."
          }
        },
        {
          "id": "B1-U04",
          "order": 4,
          "title_en": "Customer service and complaints",
          "title_vi": "Chăm sóc khách hàng, khiếu nại",
          "context": "work",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Vấn đề, xin lỗi, giải pháp",
            "sample_words": [
              {
                "en": "complaint",
                "vi": "khiếu nại"
              },
              {
                "en": "refund",
                "vi": "hoàn tiền"
              },
              {
                "en": "apologize",
                "vi": "xin lỗi"
              },
              {
                "en": "issue",
                "vi": "vấn đề"
              },
              {
                "en": "solve",
                "vi": "giải quyết"
              },
              {
                "en": "replace",
                "vi": "thay thế"
              },
              {
                "en": "inconvenience",
                "vi": "sự bất tiện"
              },
              {
                "en": "satisfied",
                "vi": "hài lòng"
              }
            ]
          },
          "grammar_ids": [
            "b1-reported-speech"
          ],
          "skills": {
            "listening": "Nghe cuộc gọi khiếu nại, xác định vấn đề",
            "speaking": "Đóng vai xử lý khiếu nại của khách",
            "reading": "Đọc thư khiếu nại và thư trả lời",
            "writing": "Viết email trả lời khiếu nại 120 từ"
          },
          "has_unit_test": true,
          "is_level_review": false,
          "industry": {
            "pack_id": "design-engineering",
            "words": [
              {
                "en": "defect",
                "vi": "lỗi/khuyết tật"
              },
              {
                "en": "crack",
                "vi": "vết nứt"
              },
              {
                "en": "leak",
                "vi": "rò rỉ"
              },
              {
                "en": "warranty",
                "vi": "bảo hành"
              },
              {
                "en": "inspect",
                "vi": "kiểm tra"
              },
              {
                "en": "fix",
                "vi": "sửa"
              },
              {
                "en": "contractor",
                "vi": "nhà thầu"
              },
              {
                "en": "site visit",
                "vi": "chuyến khảo sát hiện trường"
              }
            ],
            "task_vi": "Xử lý cuộc gọi khách phàn nàn về vết nứt tường sau khi bàn giao."
          }
        },
        {
          "id": "B1-U05",
          "order": 5,
          "title_en": "Technology and the internet",
          "title_vi": "Công nghệ và Internet",
          "context": "both",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Thiết bị, phần mềm, mạng xã hội",
            "sample_words": [
              {
                "en": "device",
                "vi": "thiết bị"
              },
              {
                "en": "software",
                "vi": "phần mềm"
              },
              {
                "en": "update",
                "vi": "cập nhật"
              },
              {
                "en": "download",
                "vi": "tải xuống"
              },
              {
                "en": "password",
                "vi": "mật khẩu"
              },
              {
                "en": "online",
                "vi": "trực tuyến"
              },
              {
                "en": "social media",
                "vi": "mạng xã hội"
              },
              {
                "en": "security",
                "vi": "bảo mật"
              }
            ]
          },
          "grammar_ids": [
            "b1-passive",
            "b1-relative-defining"
          ],
          "skills": {
            "listening": "Nghe hướng dẫn cài đặt phần mềm",
            "speaking": "Giải thích cách dùng một ứng dụng bạn thích",
            "reading": "Đọc bài báo về công nghệ mới",
            "writing": "Viết hướng dẫn từng bước dùng một công cụ"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "B1-U06",
          "order": 6,
          "title_en": "Money and shopping online",
          "title_vi": "Tiền bạc và mua sắm online",
          "context": "life",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Ngân hàng, chi tiêu, tiết kiệm",
            "sample_words": [
              {
                "en": "save",
                "vi": "tiết kiệm"
              },
              {
                "en": "spend",
                "vi": "tiêu"
              },
              {
                "en": "budget",
                "vi": "ngân sách"
              },
              {
                "en": "account",
                "vi": "tài khoản"
              },
              {
                "en": "transfer",
                "vi": "chuyển khoản"
              },
              {
                "en": "afford",
                "vi": "đủ khả năng chi trả"
              },
              {
                "en": "invest",
                "vi": "đầu tư"
              },
              {
                "en": "delivery",
                "vi": "giao hàng"
              }
            ]
          },
          "grammar_ids": [
            "b1-second-conditional"
          ],
          "skills": {
            "listening": "Nghe lời khuyên quản lý tài chính",
            "speaking": "Thảo luận: If I won the lottery, I would...",
            "reading": "Đọc điều khoản giao hàng, đổi trả",
            "writing": "Viết đoạn nêu ý kiến về mua sắm online"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "B1-U07",
          "order": 7,
          "title_en": "Health and lifestyle",
          "title_vi": "Sức khỏe và lối sống",
          "context": "life",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Lối sống lành mạnh, thói quen",
            "sample_words": [
              {
                "en": "diet",
                "vi": "chế độ ăn"
              },
              {
                "en": "stress",
                "vi": "căng thẳng"
              },
              {
                "en": "habit",
                "vi": "thói quen"
              },
              {
                "en": "give up",
                "vi": "từ bỏ"
              },
              {
                "en": "sleep well",
                "vi": "ngủ ngon"
              },
              {
                "en": "balance",
                "vi": "cân bằng"
              },
              {
                "en": "work-life balance",
                "vi": "cân bằng công việc và cuộc sống"
              },
              {
                "en": "avoid",
                "vi": "tránh"
              }
            ]
          },
          "grammar_ids": [
            "b1-gerund-infinitive",
            "b1-used-to"
          ],
          "skills": {
            "listening": "Nghe chuyên gia nói về giấc ngủ",
            "speaking": "So sánh lối sống trước đây và bây giờ",
            "reading": "Đọc bài về cân bằng công việc",
            "writing": "Viết lời khuyên cho người bị stress công việc"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "B1-U08",
          "order": 8,
          "title_en": "Travel problems",
          "title_vi": "Sự cố khi đi du lịch",
          "context": "life",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Sự cố, giải pháp, suy đoán",
            "sample_words": [
              {
                "en": "cancel",
                "vi": "hủy"
              },
              {
                "en": "lost",
                "vi": "bị mất"
              },
              {
                "en": "miss",
                "vi": "lỡ"
              },
              {
                "en": "insurance",
                "vi": "bảo hiểm"
              },
              {
                "en": "embassy",
                "vi": "đại sứ quán"
              },
              {
                "en": "report",
                "vi": "trình báo"
              },
              {
                "en": "unexpected",
                "vi": "bất ngờ"
              },
              {
                "en": "solution",
                "vi": "giải pháp"
              }
            ]
          },
          "grammar_ids": [
            "b1-past-perfect",
            "b1-deduction"
          ],
          "skills": {
            "listening": "Nghe khách gặp sự cố ở sân bay",
            "speaking": "Kể lại một sự cố khi đi du lịch và cách giải quyết",
            "reading": "Đọc câu chuyện du lịch có sự cố",
            "writing": "Viết email khiếu nại hãng hàng không"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "B1-U09",
          "order": 9,
          "title_en": "News and current events",
          "title_vi": "Tin tức thời sự",
          "context": "life",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Từ vựng bản tin",
            "sample_words": [
              {
                "en": "headline",
                "vi": "tiêu đề"
              },
              {
                "en": "according to",
                "vi": "theo như"
              },
              {
                "en": "government",
                "vi": "chính phủ"
              },
              {
                "en": "increase",
                "vi": "tăng"
              },
              {
                "en": "decrease",
                "vi": "giảm"
              },
              {
                "en": "announce",
                "vi": "thông báo"
              },
              {
                "en": "survey",
                "vi": "khảo sát"
              },
              {
                "en": "affect",
                "vi": "ảnh hưởng"
              }
            ]
          },
          "grammar_ids": [
            "b1-reported-speech",
            "b1-passive"
          ],
          "skills": {
            "listening": "Nghe bản tin ngắn (VOA Learning English)",
            "speaking": "Tóm tắt một tin tức bạn đọc hôm nay",
            "reading": "Đọc bản tin đơn giản hóa",
            "writing": "Viết tóm tắt tin tức 100 từ"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "B1-U10",
          "order": 10,
          "title_en": "Presentation basics",
          "title_vi": "Thuyết trình cơ bản",
          "context": "work",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Cụm từ mở đầu, chuyển ý, kết thúc",
            "sample_words": [
              {
                "en": "introduce",
                "vi": "giới thiệu"
              },
              {
                "en": "outline",
                "vi": "dàn ý"
              },
              {
                "en": "first of all",
                "vi": "trước hết"
              },
              {
                "en": "move on to",
                "vi": "chuyển sang"
              },
              {
                "en": "in conclusion",
                "vi": "tóm lại"
              },
              {
                "en": "slide",
                "vi": "trang chiếu"
              },
              {
                "en": "question",
                "vi": "câu hỏi"
              },
              {
                "en": "highlight",
                "vi": "nhấn mạnh"
              }
            ]
          },
          "grammar_ids": [
            "b1-future-forms",
            "b1-phrasal-verbs"
          ],
          "skills": {
            "listening": "Nghe bài thuyết trình mẫu, ghi dàn ý",
            "speaking": "Thuyết trình 3 phút về công ty hoặc dự án của bạn",
            "reading": "Đọc slide mẫu và ghi chú người nói",
            "writing": "Viết dàn ý và kịch bản thuyết trình. Ôn tập và kiểm tra cấp B1"
          },
          "has_unit_test": true,
          "is_level_review": true,
          "industry": {
            "pack_id": "design-engineering",
            "words": [
              {
                "en": "elevation",
                "vi": "mặt đứng"
              },
              {
                "en": "section",
                "vi": "mặt cắt"
              },
              {
                "en": "floor plan",
                "vi": "mặt bằng tầng"
              },
              {
                "en": "perspective",
                "vi": "phối cảnh"
              },
              {
                "en": "material",
                "vi": "vật liệu"
              },
              {
                "en": "natural light",
                "vi": "ánh sáng tự nhiên"
              },
              {
                "en": "walk through",
                "vi": "dẫn đi xem (trình bày)"
              },
              {
                "en": "feature",
                "vi": "điểm nổi bật"
              }
            ],
            "task_vi": "Thuyết trình 3 phút một dự án bằng mặt bằng, mặt đứng và phối cảnh."
          }
        }
      ]
    },
    {
      "id": "B2",
      "order": 4,
      "cefr": "B2",
      "title_vi": "Trung cao cấp: Lưu loát chuyên nghiệp",
      "description_vi": "Giao tiếp lưu loát với người bản ngữ, đàm phán, viết báo cáo, hiểu nội dung phức tạp trong lĩnh vực của mình.",
      "vocab_target_cumulative": 4000,
      "estimated_weeks": 30,
      "can_do": {
        "listening": [
          "Hiểu bài nói, phim, bản tin ở tốc độ tự nhiên",
          "Hiểu lập luận và quan điểm của người nói"
        ],
        "speaking": [
          "Đàm phán, thuyết phục, xử lý câu hỏi khó",
          "Trình bày dữ liệu, biểu đồ, xu hướng",
          "Thảo luận chủ đề trừu tượng có lập luận"
        ],
        "reading": [
          "Đọc báo cáo, bài phân tích, hợp đồng đơn giản",
          "Đọc nhanh (skim, scan) tài liệu dài"
        ],
        "writing": [
          "Viết báo cáo, đề xuất 250 đến 300 từ",
          "Viết bài luận nêu quan điểm, so sánh ưu nhược điểm"
        ]
      },
      "grammar": [
        {
          "id": "b2-future-perf-cont",
          "title_en": "Future continuous & future perfect",
          "title_vi": "Tương lai tiếp diễn, tương lai hoàn thành",
          "example": "By June, I'll have finished the project."
        },
        {
          "id": "b2-third-conditional",
          "title_en": "Third conditional",
          "title_vi": "Câu điều kiện loại 3",
          "example": "If we had tested it, we wouldn't have lost data."
        },
        {
          "id": "b2-mixed-conditionals",
          "title_en": "Mixed conditionals",
          "title_vi": "Câu điều kiện hỗn hợp",
          "example": "If I had studied IT, I would be a developer now."
        },
        {
          "id": "b2-wish",
          "title_en": "Wish / if only",
          "title_vi": "Câu ước",
          "example": "I wish I spoke English fluently."
        },
        {
          "id": "b2-past-modals",
          "title_en": "Past modals (should have, might have)",
          "title_vi": "Động từ khuyết thiếu ở quá khứ",
          "example": "We should have asked earlier."
        },
        {
          "id": "b2-passive-advanced",
          "title_en": "Passive (all tenses, with modals)",
          "title_vi": "Bị động nâng cao",
          "example": "The issue will have been fixed by Monday."
        },
        {
          "id": "b2-causative",
          "title_en": "Causative have/get something done",
          "title_vi": "Thể nhờ bảo",
          "example": "We had the system upgraded."
        },
        {
          "id": "b2-relative-nondefining",
          "title_en": "Non-defining relative clauses",
          "title_vi": "Mệnh đề quan hệ không xác định",
          "example": "Mr Lam, who leads the team, agreed."
        },
        {
          "id": "b2-participle-clauses",
          "title_en": "Participle clauses",
          "title_vi": "Mệnh đề phân từ",
          "example": "Having checked the data, we sent the report."
        },
        {
          "id": "b2-reported-advanced",
          "title_en": "Reporting verbs (advise, suggest, deny...)",
          "title_vi": "Động từ tường thuật nâng cao",
          "example": "She suggested postponing the launch."
        },
        {
          "id": "b2-linkers",
          "title_en": "Contrast & cause linkers (although, despite, whereas, due to)",
          "title_vi": "Từ nối tương phản, nguyên nhân",
          "example": "Despite the delay, we met the deadline."
        },
        {
          "id": "b2-articles-advanced",
          "title_en": "Articles & determiners (advanced use)",
          "title_vi": "Mạo từ nâng cao",
          "example": "The rich, the environment, a number of"
        }
      ],
      "units": [
        {
          "id": "B2-U01",
          "order": 1,
          "title_en": "Career development",
          "title_vi": "Phát triển sự nghiệp",
          "context": "work",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Mục tiêu, thăng tiến, kỹ năng",
            "sample_words": [
              {
                "en": "promotion",
                "vi": "thăng chức"
              },
              {
                "en": "career path",
                "vi": "lộ trình sự nghiệp"
              },
              {
                "en": "skill set",
                "vi": "bộ kỹ năng"
              },
              {
                "en": "mentor",
                "vi": "người hướng dẫn"
              },
              {
                "en": "ambitious",
                "vi": "tham vọng"
              },
              {
                "en": "performance review",
                "vi": "đánh giá hiệu suất"
              },
              {
                "en": "long-term",
                "vi": "dài hạn"
              },
              {
                "en": "upskill",
                "vi": "nâng cao kỹ năng"
              }
            ]
          },
          "grammar_ids": [
            "b2-future-perf-cont"
          ],
          "skills": {
            "listening": "Nghe TED talk về sự nghiệp",
            "speaking": "Trình bày mục tiêu nghề nghiệp 5 năm tới",
            "reading": "Đọc bài về kỹ năng tương lai",
            "writing": "Viết bản tự đánh giá hiệu suất công việc"
          },
          "has_unit_test": true,
          "is_level_review": false,
          "industry": {
            "pack_id": "design-engineering",
            "words": [
              {
                "en": "chartered",
                "vi": "được cấp phép hành nghề"
              },
              {
                "en": "specialize in",
                "vi": "chuyên về"
              },
              {
                "en": "BIM",
                "vi": "mô hình thông tin công trình"
              },
              {
                "en": "senior designer",
                "vi": "thiết kế viên chính"
              },
              {
                "en": "CPD",
                "vi": "đào tạo nghề liên tục"
              },
              {
                "en": "competition",
                "vi": "cuộc thi thiết kế"
              },
              {
                "en": "firm",
                "vi": "công ty/văn phòng"
              },
              {
                "en": "freelance",
                "vi": "làm tự do"
              }
            ],
            "task_vi": "Nói về lộ trình nghề trong ngành thiết kế, kỹ thuật của bạn."
          }
        },
        {
          "id": "B2-U02",
          "order": 2,
          "title_en": "Negotiation and persuasion",
          "title_vi": "Đàm phán và thuyết phục",
          "context": "work",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Cụm từ đàm phán",
            "sample_words": [
              {
                "en": "negotiate",
                "vi": "đàm phán"
              },
              {
                "en": "offer",
                "vi": "đề nghị"
              },
              {
                "en": "compromise",
                "vi": "thỏa hiệp"
              },
              {
                "en": "terms",
                "vi": "điều khoản"
              },
              {
                "en": "counter-offer",
                "vi": "đề nghị ngược lại"
              },
              {
                "en": "deal",
                "vi": "thỏa thuận"
              },
              {
                "en": "concession",
                "vi": "nhượng bộ"
              },
              {
                "en": "win-win",
                "vi": "đôi bên cùng có lợi"
              }
            ]
          },
          "grammar_ids": [
            "b2-mixed-conditionals",
            "b2-linkers"
          ],
          "skills": {
            "listening": "Nghe cuộc đàm phán mẫu, xác định chiến thuật",
            "speaking": "Đóng vai đàm phán giá với nhà cung cấp",
            "reading": "Đọc bài về kỹ năng đàm phán",
            "writing": "Viết email đề xuất điều khoản hợp tác"
          },
          "has_unit_test": true,
          "is_level_review": false,
          "industry": {
            "pack_id": "design-engineering",
            "words": [
              {
                "en": "fee",
                "vi": "phí thiết kế"
              },
              {
                "en": "quotation",
                "vi": "báo giá"
              },
              {
                "en": "scope of work",
                "vi": "phạm vi công việc"
              },
              {
                "en": "variation",
                "vi": "phát sinh"
              },
              {
                "en": "lump sum",
                "vi": "trọn gói"
              },
              {
                "en": "payment stage",
                "vi": "đợt thanh toán"
              },
              {
                "en": "deliverable",
                "vi": "sản phẩm bàn giao"
              },
              {
                "en": "tender",
                "vi": "đấu thầu"
              }
            ],
            "task_vi": "Đàm phán phí thiết kế và số lần sửa bản vẽ với khách."
          }
        },
        {
          "id": "B2-U03",
          "order": 3,
          "title_en": "Project management",
          "title_vi": "Quản lý dự án",
          "context": "work",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Giai đoạn, rủi ro, nguồn lực",
            "sample_words": [
              {
                "en": "milestone",
                "vi": "cột mốc"
              },
              {
                "en": "stakeholder",
                "vi": "bên liên quan"
              },
              {
                "en": "scope",
                "vi": "phạm vi"
              },
              {
                "en": "risk",
                "vi": "rủi ro"
              },
              {
                "en": "resource",
                "vi": "nguồn lực"
              },
              {
                "en": "on track",
                "vi": "đúng tiến độ"
              },
              {
                "en": "behind schedule",
                "vi": "chậm tiến độ"
              },
              {
                "en": "delegate",
                "vi": "giao việc"
              }
            ]
          },
          "grammar_ids": [
            "b2-causative",
            "b2-passive-advanced"
          ],
          "skills": {
            "listening": "Nghe cập nhật tiến độ dự án",
            "speaking": "Báo cáo tiến độ dự án trong cuộc họp",
            "reading": "Đọc kế hoạch dự án",
            "writing": "Viết báo cáo tiến độ hằng tuần"
          },
          "has_unit_test": true,
          "is_level_review": false,
          "industry": {
            "pack_id": "design-engineering",
            "words": [
              {
                "en": "schedule of works",
                "vi": "tiến độ thi công"
              },
              {
                "en": "foundation",
                "vi": "móng"
              },
              {
                "en": "structure",
                "vi": "kết cấu"
              },
              {
                "en": "subcontractor",
                "vi": "nhà thầu phụ"
              },
              {
                "en": "handover",
                "vi": "bàn giao"
              },
              {
                "en": "snag list",
                "vi": "danh sách lỗi cần sửa"
              },
              {
                "en": "permit",
                "vi": "giấy phép"
              },
              {
                "en": "as-built drawing",
                "vi": "bản vẽ hoàn công"
              }
            ],
            "task_vi": "Báo cáo tiến độ công trình: phần nào xong, phần nào chậm, vì sao."
          }
        },
        {
          "id": "B2-U04",
          "order": 4,
          "title_en": "Business writing: reports and proposals",
          "title_vi": "Viết báo cáo và đề xuất",
          "context": "work",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Văn phong trang trọng",
            "sample_words": [
              {
                "en": "purpose",
                "vi": "mục đích"
              },
              {
                "en": "findings",
                "vi": "kết quả tìm được"
              },
              {
                "en": "recommend",
                "vi": "khuyến nghị"
              },
              {
                "en": "propose",
                "vi": "đề xuất"
              },
              {
                "en": "in addition",
                "vi": "thêm vào đó"
              },
              {
                "en": "furthermore",
                "vi": "hơn nữa"
              },
              {
                "en": "therefore",
                "vi": "vì vậy"
              },
              {
                "en": "summary",
                "vi": "tóm tắt"
              }
            ]
          },
          "grammar_ids": [
            "b2-participle-clauses",
            "b2-relative-nondefining"
          ],
          "skills": {
            "listening": "Nghe hướng dẫn viết báo cáo",
            "speaking": "Trình bày tóm tắt một báo cáo trong 2 phút",
            "reading": "Đọc và phân tích cấu trúc báo cáo mẫu",
            "writing": "Viết đề xuất 250 từ cho sếp"
          },
          "has_unit_test": true,
          "is_level_review": false,
          "industry": {
            "pack_id": "design-engineering",
            "words": [
              {
                "en": "specification",
                "vi": "thông số kỹ thuật"
              },
              {
                "en": "feasibility study",
                "vi": "nghiên cứu khả thi"
              },
              {
                "en": "site analysis",
                "vi": "phân tích hiện trạng"
              },
              {
                "en": "load",
                "vi": "tải trọng"
              },
              {
                "en": "compliance",
                "vi": "sự tuân thủ"
              },
              {
                "en": "building code",
                "vi": "quy chuẩn xây dựng"
              },
              {
                "en": "cost estimate",
                "vi": "dự toán"
              },
              {
                "en": "appendix",
                "vi": "phụ lục"
              }
            ],
            "task_vi": "Viết đề xuất thiết kế 250 từ: hiện trạng, phương án, chi phí."
          }
        },
        {
          "id": "B2-U05",
          "order": 5,
          "title_en": "Environment and society",
          "title_vi": "Môi trường và xã hội",
          "context": "life",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Môi trường, vấn đề xã hội",
            "sample_words": [
              {
                "en": "pollution",
                "vi": "ô nhiễm"
              },
              {
                "en": "climate change",
                "vi": "biến đổi khí hậu"
              },
              {
                "en": "sustainable",
                "vi": "bền vững"
              },
              {
                "en": "recycle",
                "vi": "tái chế"
              },
              {
                "en": "community",
                "vi": "cộng đồng"
              },
              {
                "en": "impact",
                "vi": "tác động"
              },
              {
                "en": "renewable",
                "vi": "tái tạo"
              },
              {
                "en": "awareness",
                "vi": "nhận thức"
              }
            ]
          },
          "grammar_ids": [
            "b2-linkers",
            "b2-articles-advanced"
          ],
          "skills": {
            "listening": "Nghe phóng sự về ô nhiễm đô thị",
            "speaking": "Thảo luận giải pháp cho ô nhiễm ở thành phố bạn",
            "reading": "Đọc bài báo phân tích",
            "writing": "Viết bài luận quan điểm 250 từ"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "B2-U06",
          "order": 6,
          "title_en": "Media and advertising",
          "title_vi": "Truyền thông và quảng cáo",
          "context": "both",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Quảng cáo, thương hiệu",
            "sample_words": [
              {
                "en": "brand",
                "vi": "thương hiệu"
              },
              {
                "en": "target audience",
                "vi": "khách hàng mục tiêu"
              },
              {
                "en": "campaign",
                "vi": "chiến dịch"
              },
              {
                "en": "influence",
                "vi": "ảnh hưởng"
              },
              {
                "en": "misleading",
                "vi": "gây hiểu lầm"
              },
              {
                "en": "viral",
                "vi": "lan truyền"
              },
              {
                "en": "sponsor",
                "vi": "tài trợ"
              },
              {
                "en": "trend",
                "vi": "xu hướng"
              }
            ]
          },
          "grammar_ids": [
            "b2-reported-advanced"
          ],
          "skills": {
            "listening": "Nghe phân tích một chiến dịch quảng cáo",
            "speaking": "Phân tích một quảng cáo bạn thích",
            "reading": "Đọc bài về đạo đức quảng cáo",
            "writing": "Viết tường thuật lại một cuộc phỏng vấn"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "B2-U07",
          "order": 7,
          "title_en": "Decisions and regrets",
          "title_vi": "Quyết định và tiếc nuối",
          "context": "life",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Lựa chọn, hậu quả",
            "sample_words": [
              {
                "en": "decision",
                "vi": "quyết định"
              },
              {
                "en": "consequence",
                "vi": "hậu quả"
              },
              {
                "en": "regret",
                "vi": "hối tiếc"
              },
              {
                "en": "opportunity",
                "vi": "cơ hội"
              },
              {
                "en": "turning point",
                "vi": "bước ngoặt"
              },
              {
                "en": "hindsight",
                "vi": "nhìn lại"
              },
              {
                "en": "weigh up",
                "vi": "cân nhắc"
              },
              {
                "en": "in retrospect",
                "vi": "nhìn lại thì"
              }
            ]
          },
          "grammar_ids": [
            "b2-third-conditional",
            "b2-wish",
            "b2-past-modals"
          ],
          "skills": {
            "listening": "Nghe câu chuyện về một quyết định sai lầm",
            "speaking": "Kể về một quyết định bạn muốn làm khác đi",
            "reading": "Đọc truyện ngắn",
            "writing": "Viết đoạn: If I had..., I would have..."
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "B2-U08",
          "order": 8,
          "title_en": "Cross-cultural communication",
          "title_vi": "Giao tiếp đa văn hóa",
          "context": "work",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Văn hóa, phép lịch sự",
            "sample_words": [
              {
                "en": "custom",
                "vi": "phong tục"
              },
              {
                "en": "etiquette",
                "vi": "phép xã giao"
              },
              {
                "en": "misunderstanding",
                "vi": "hiểu lầm"
              },
              {
                "en": "direct",
                "vi": "thẳng thắn"
              },
              {
                "en": "respect",
                "vi": "tôn trọng"
              },
              {
                "en": "small talk",
                "vi": "chuyện phiếm"
              },
              {
                "en": "background",
                "vi": "xuất thân"
              },
              {
                "en": "adapt",
                "vi": "thích nghi"
              }
            ]
          },
          "grammar_ids": [
            "b2-relative-nondefining",
            "b2-linkers"
          ],
          "skills": {
            "listening": "Nghe chia sẻ của người làm việc ở nước ngoài",
            "speaking": "Luyện small talk với đối tác nước ngoài",
            "reading": "Đọc bài về khác biệt văn hóa công sở",
            "writing": "Viết so sánh văn hóa làm việc Việt Nam và một nước khác"
          },
          "has_unit_test": true,
          "is_level_review": false,
          "industry": {
            "pack_id": "design-engineering",
            "words": [
              {
                "en": "overseas client",
                "vi": "khách nước ngoài"
              },
              {
                "en": "time zone",
                "vi": "múi giờ"
              },
              {
                "en": "video call",
                "vi": "gọi video"
              },
              {
                "en": "metric",
                "vi": "hệ mét"
              },
              {
                "en": "imperial",
                "vi": "hệ inch/feet"
              },
              {
                "en": "local regulation",
                "vi": "quy định địa phương"
              },
              {
                "en": "expectation",
                "vi": "kỳ vọng"
              },
              {
                "en": "clarify",
                "vi": "làm rõ"
              }
            ],
            "task_vi": "Small talk và làm rõ yêu cầu với khách nước ngoài qua video call."
          }
        },
        {
          "id": "B2-U09",
          "order": 9,
          "title_en": "Science, innovation and AI",
          "title_vi": "Khoa học, đổi mới, AI",
          "context": "both",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Công nghệ, đổi mới",
            "sample_words": [
              {
                "en": "innovation",
                "vi": "đổi mới"
              },
              {
                "en": "artificial intelligence",
                "vi": "trí tuệ nhân tạo"
              },
              {
                "en": "automation",
                "vi": "tự động hóa"
              },
              {
                "en": "data",
                "vi": "dữ liệu"
              },
              {
                "en": "breakthrough",
                "vi": "đột phá"
              },
              {
                "en": "ethical",
                "vi": "có đạo đức"
              },
              {
                "en": "efficient",
                "vi": "hiệu quả"
              },
              {
                "en": "replace",
                "vi": "thay thế"
              }
            ]
          },
          "grammar_ids": [
            "b2-passive-advanced",
            "b2-future-perf-cont"
          ],
          "skills": {
            "listening": "Nghe podcast về AI trong công việc",
            "speaking": "Tranh luận: AI giúp hay đe dọa công việc?",
            "reading": "Đọc bài phân tích công nghệ",
            "writing": "Viết bài luận ưu nhược điểm 250 từ"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "B2-U10",
          "order": 10,
          "title_en": "Presenting data and trends",
          "title_vi": "Trình bày số liệu, xu hướng",
          "context": "work",
          "weeks": 3,
          "vocabulary": {
            "theme_vi": "Mô tả biểu đồ",
            "sample_words": [
              {
                "en": "rise",
                "vi": "tăng"
              },
              {
                "en": "fall",
                "vi": "giảm"
              },
              {
                "en": "fluctuate",
                "vi": "dao động"
              },
              {
                "en": "peak",
                "vi": "đạt đỉnh"
              },
              {
                "en": "steadily",
                "vi": "đều đặn"
              },
              {
                "en": "sharply",
                "vi": "mạnh"
              },
              {
                "en": "account for",
                "vi": "chiếm"
              },
              {
                "en": "compared to",
                "vi": "so với"
              }
            ]
          },
          "grammar_ids": [
            "b2-linkers",
            "b2-participle-clauses"
          ],
          "skills": {
            "listening": "Nghe báo cáo doanh số, vẽ lại biểu đồ",
            "speaking": "Trình bày một biểu đồ 2 phút",
            "reading": "Đọc báo cáo có số liệu",
            "writing": "Mô tả biểu đồ 150 đến 200 từ. Ôn tập và kiểm tra cấp B2"
          },
          "has_unit_test": true,
          "is_level_review": true,
          "industry": {
            "pack_id": "design-engineering",
            "words": [
              {
                "en": "floor area",
                "vi": "diện tích sàn"
              },
              {
                "en": "square meter",
                "vi": "mét vuông"
              },
              {
                "en": "budget overrun",
                "vi": "vượt ngân sách"
              },
              {
                "en": "energy consumption",
                "vi": "tiêu thụ năng lượng"
              },
              {
                "en": "ratio",
                "vi": "tỷ lệ"
              },
              {
                "en": "cost per square meter",
                "vi": "giá mỗi mét vuông"
              },
              {
                "en": "benchmark",
                "vi": "chuẩn so sánh"
              },
              {
                "en": "projection",
                "vi": "dự báo"
              }
            ],
            "task_vi": "Trình bày biểu đồ chi phí và diện tích của một dự án."
          }
        }
      ]
    },
    {
      "id": "C1",
      "order": 5,
      "cefr": "C1",
      "title_vi": "Cao cấp: Thành thạo",
      "description_vi": "Dùng tiếng Anh linh hoạt, chính xác cho công việc cấp cao: lãnh đạo, viết văn bản trang trọng, nói trước công chúng.",
      "vocab_target_cumulative": 6000,
      "estimated_weeks": 40,
      "can_do": {
        "listening": [
          "Hiểu bài giảng, hội thảo, hội thoại nhanh có thành ngữ",
          "Nhận ra ý ngầm, thái độ, giọng điệu"
        ],
        "speaking": [
          "Dẫn dắt cuộc họp, tranh luận, ngoại giao khéo léo",
          "Nói trước công chúng, kể chuyện thu hút",
          "Diễn đạt tự nhiên, ít phải tìm từ"
        ],
        "reading": [
          "Đọc tài liệu chuyên ngành, văn bản học thuật, văn học",
          "Đánh giá phê phán lập luận của tác giả"
        ],
        "writing": [
          "Viết văn bản trang trọng, học thuật có cấu trúc chặt chẽ",
          "Điều chỉnh văn phong theo người đọc"
        ]
      },
      "grammar": [
        {
          "id": "c1-inversion",
          "title_en": "Inversion for emphasis",
          "title_vi": "Đảo ngữ",
          "example": "Not only did we cut costs, but we also improved quality."
        },
        {
          "id": "c1-cleft",
          "title_en": "Cleft sentences",
          "title_vi": "Câu chẻ",
          "example": "What we need is a clear plan. It was Lan who solved it."
        },
        {
          "id": "c1-advanced-conditionals",
          "title_en": "Advanced conditionals (were to, should, but for)",
          "title_vi": "Điều kiện nâng cao",
          "example": "Should you have any questions, let me know."
        },
        {
          "id": "c1-nominalisation",
          "title_en": "Nominalisation",
          "title_vi": "Danh từ hóa",
          "example": "The implementation of the policy led to an increase in sales."
        },
        {
          "id": "c1-hedging",
          "title_en": "Hedging & softening",
          "title_vi": "Nói giảm, rào đón",
          "example": "It would appear that the figures are somewhat lower."
        },
        {
          "id": "c1-complex-passive",
          "title_en": "Complex passives (It is said that / is thought to)",
          "title_vi": "Bị động phức",
          "example": "The company is thought to be expanding."
        },
        {
          "id": "c1-subjunctive",
          "title_en": "Subjunctive & formal structures",
          "title_vi": "Thể giả định",
          "example": "It is essential that he be informed."
        },
        {
          "id": "c1-advanced-modals",
          "title_en": "Advanced modals (needn't have, be bound to)",
          "title_vi": "Động từ khuyết thiếu nâng cao",
          "example": "You needn't have waited. It's bound to rain."
        },
        {
          "id": "c1-ellipsis",
          "title_en": "Ellipsis & substitution",
          "title_vi": "Tỉnh lược và thay thế",
          "example": "I hoped to finish, but I couldn't."
        },
        {
          "id": "c1-discourse-markers",
          "title_en": "Discourse markers",
          "title_vi": "Từ dẫn dắt diễn ngôn",
          "example": "Having said that, ... / By the same token, ..."
        },
        {
          "id": "c1-emphasis",
          "title_en": "Emphasis (do/does, intensifiers, fronting)",
          "title_vi": "Nhấn mạnh",
          "example": "I do understand your concern."
        },
        {
          "id": "c1-collocations-idioms",
          "title_en": "Collocations & idioms",
          "title_vi": "Kết hợp từ và thành ngữ",
          "example": "meet a deadline, a steep learning curve"
        }
      ],
      "units": [
        {
          "id": "C1-U01",
          "order": 1,
          "title_en": "Leadership and management",
          "title_vi": "Lãnh đạo và quản lý",
          "context": "work",
          "weeks": 4,
          "vocabulary": {
            "theme_vi": "Phong cách lãnh đạo",
            "sample_words": [
              {
                "en": "empower",
                "vi": "trao quyền"
              },
              {
                "en": "accountability",
                "vi": "trách nhiệm giải trình"
              },
              {
                "en": "vision",
                "vi": "tầm nhìn"
              },
              {
                "en": "motivate",
                "vi": "tạo động lực"
              },
              {
                "en": "foster",
                "vi": "nuôi dưỡng"
              },
              {
                "en": "decisive",
                "vi": "quyết đoán"
              },
              {
                "en": "streamline",
                "vi": "tinh gọn"
              },
              {
                "en": "buy-in",
                "vi": "sự đồng thuận"
              }
            ]
          },
          "grammar_ids": [
            "c1-nominalisation",
            "c1-emphasis"
          ],
          "skills": {
            "listening": "Nghe phỏng vấn CEO",
            "speaking": "Trình bày phong cách lãnh đạo của bạn",
            "reading": "Đọc bài Harvard Business Review",
            "writing": "Viết bài phân tích phong cách lãnh đạo 300 từ"
          },
          "has_unit_test": true,
          "is_level_review": false,
          "industry": {
            "pack_id": "design-engineering",
            "words": [
              {
                "en": "design lead",
                "vi": "trưởng nhóm thiết kế"
              },
              {
                "en": "design language",
                "vi": "ngôn ngữ thiết kế"
              },
              {
                "en": "quality control",
                "vi": "kiểm soát chất lượng"
              },
              {
                "en": "workflow",
                "vi": "quy trình làm việc"
              },
              {
                "en": "coordination",
                "vi": "phối hợp"
              },
              {
                "en": "multidisciplinary",
                "vi": "đa ngành"
              },
              {
                "en": "standards",
                "vi": "tiêu chuẩn"
              },
              {
                "en": "critique",
                "vi": "góp ý chuyên môn"
              }
            ],
            "task_vi": "Trình bày cách bạn dẫn dắt nhóm thiết kế đa ngành."
          }
        },
        {
          "id": "C1-U02",
          "order": 2,
          "title_en": "Diplomacy in meetings",
          "title_vi": "Ngoại giao trong cuộc họp",
          "context": "work",
          "weeks": 4,
          "vocabulary": {
            "theme_vi": "Ngôn ngữ khéo léo",
            "sample_words": [
              {
                "en": "tactful",
                "vi": "khéo léo"
              },
              {
                "en": "raise a concern",
                "vi": "nêu lo ngại"
              },
              {
                "en": "reservation",
                "vi": "sự e ngại"
              },
              {
                "en": "constructive",
                "vi": "mang tính xây dựng"
              },
              {
                "en": "common ground",
                "vi": "điểm chung"
              },
              {
                "en": "defuse",
                "vi": "xoa dịu"
              },
              {
                "en": "tentatively",
                "vi": "dè dặt"
              },
              {
                "en": "reconsider",
                "vi": "xem xét lại"
              }
            ]
          },
          "grammar_ids": [
            "c1-hedging",
            "c1-advanced-conditionals"
          ],
          "skills": {
            "listening": "Nghe cuộc họp căng thẳng, nhận diện cách nói giảm",
            "speaking": "Dẫn dắt cuộc họp, xử lý bất đồng",
            "reading": "Đọc email nhạy cảm và phân tích giọng điệu",
            "writing": "Viết email từ chối hoặc góp ý tế nhị"
          },
          "has_unit_test": true,
          "is_level_review": false,
          "industry": {
            "pack_id": "design-engineering",
            "words": [
              {
                "en": "clash",
                "vi": "xung đột (bản vẽ, hệ thống)"
              },
              {
                "en": "design intent",
                "vi": "ý đồ thiết kế"
              },
              {
                "en": "trade-off",
                "vi": "sự đánh đổi"
              },
              {
                "en": "value engineering",
                "vi": "tối ưu chi phí"
              },
              {
                "en": "liability",
                "vi": "trách nhiệm pháp lý"
              },
              {
                "en": "push back",
                "vi": "phản đối khéo"
              },
              {
                "en": "alternative",
                "vi": "giải pháp thay thế"
              },
              {
                "en": "concession",
                "vi": "nhượng bộ"
              }
            ],
            "task_vi": "Họp với chủ đầu tư muốn cắt giảm chi phí mà vẫn giữ ý đồ thiết kế."
          }
        },
        {
          "id": "C1-U03",
          "order": 3,
          "title_en": "Academic and professional writing",
          "title_vi": "Viết học thuật và chuyên nghiệp",
          "context": "work",
          "weeks": 4,
          "vocabulary": {
            "theme_vi": "Từ vựng học thuật",
            "sample_words": [
              {
                "en": "hypothesis",
                "vi": "giả thuyết"
              },
              {
                "en": "evidence",
                "vi": "bằng chứng"
              },
              {
                "en": "significant",
                "vi": "đáng kể"
              },
              {
                "en": "framework",
                "vi": "khung"
              },
              {
                "en": "methodology",
                "vi": "phương pháp luận"
              },
              {
                "en": "imply",
                "vi": "hàm ý"
              },
              {
                "en": "conclude",
                "vi": "kết luận"
              },
              {
                "en": "whereby",
                "vi": "nhờ đó"
              }
            ]
          },
          "grammar_ids": [
            "c1-nominalisation",
            "c1-complex-passive"
          ],
          "skills": {
            "listening": "Nghe bài giảng ngắn, ghi chú theo cấu trúc",
            "speaking": "Tóm tắt miệng một bài nghiên cứu",
            "reading": "Đọc bài báo khoa học phổ thông",
            "writing": "Viết bản tóm tắt (executive summary) 300 từ"
          },
          "has_unit_test": true,
          "is_level_review": false,
          "industry": {
            "pack_id": "design-engineering",
            "words": [
              {
                "en": "design statement",
                "vi": "thuyết minh thiết kế"
              },
              {
                "en": "precedent",
                "vi": "công trình tham khảo"
              },
              {
                "en": "context",
                "vi": "bối cảnh"
              },
              {
                "en": "sustainability",
                "vi": "tính bền vững"
              },
              {
                "en": "massing",
                "vi": "khối tổng thể"
              },
              {
                "en": "circulation",
                "vi": "giao thông nội bộ"
              },
              {
                "en": "rationale",
                "vi": "lý do, cơ sở"
              },
              {
                "en": "articulate",
                "vi": "diễn đạt rõ"
              }
            ],
            "task_vi": "Viết thuyết minh thiết kế 300 từ cho một dự án."
          }
        },
        {
          "id": "C1-U04",
          "order": 4,
          "title_en": "Debate and persuasive speaking",
          "title_vi": "Tranh biện và thuyết phục",
          "context": "both",
          "weeks": 4,
          "vocabulary": {
            "theme_vi": "Lập luận, phản bác",
            "sample_words": [
              {
                "en": "argue",
                "vi": "lập luận"
              },
              {
                "en": "counterargument",
                "vi": "lập luận phản bác"
              },
              {
                "en": "compelling",
                "vi": "thuyết phục"
              },
              {
                "en": "fallacy",
                "vi": "ngụy biện"
              },
              {
                "en": "undermine",
                "vi": "làm suy yếu"
              },
              {
                "en": "concede",
                "vi": "thừa nhận"
              },
              {
                "en": "rebut",
                "vi": "bác bỏ"
              },
              {
                "en": "stance",
                "vi": "lập trường"
              }
            ]
          },
          "grammar_ids": [
            "c1-cleft",
            "c1-discourse-markers"
          ],
          "skills": {
            "listening": "Nghe một cuộc tranh biện, tóm tắt lập luận hai bên",
            "speaking": "Tranh biện 3 phút về một chủ đề gây tranh cãi",
            "reading": "Đọc bài xã luận",
            "writing": "Viết bài luận lập luận 350 từ"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "C1-U05",
          "order": 5,
          "title_en": "Economics and globalisation",
          "title_vi": "Kinh tế và toàn cầu hóa",
          "context": "both",
          "weeks": 4,
          "vocabulary": {
            "theme_vi": "Kinh tế, thương mại",
            "sample_words": [
              {
                "en": "inflation",
                "vi": "lạm phát"
              },
              {
                "en": "recession",
                "vi": "suy thoái"
              },
              {
                "en": "supply chain",
                "vi": "chuỗi cung ứng"
              },
              {
                "en": "tariff",
                "vi": "thuế quan"
              },
              {
                "en": "emerging market",
                "vi": "thị trường mới nổi"
              },
              {
                "en": "outsource",
                "vi": "thuê ngoài"
              },
              {
                "en": "fiscal",
                "vi": "tài khóa"
              },
              {
                "en": "volatile",
                "vi": "biến động"
              }
            ]
          },
          "grammar_ids": [
            "c1-advanced-conditionals",
            "c1-complex-passive"
          ],
          "skills": {
            "listening": "Nghe bản tin kinh tế (BBC, Bloomberg)",
            "speaking": "Phân tích tác động một sự kiện kinh tế đến ngành bạn",
            "reading": "Đọc bài The Economist",
            "writing": "Viết bài bình luận kinh tế 300 từ"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "C1-U06",
          "order": 6,
          "title_en": "Ethics and law",
          "title_vi": "Đạo đức và pháp luật",
          "context": "both",
          "weeks": 4,
          "vocabulary": {
            "theme_vi": "Pháp lý, đạo đức",
            "sample_words": [
              {
                "en": "contract",
                "vi": "hợp đồng"
              },
              {
                "en": "clause",
                "vi": "điều khoản"
              },
              {
                "en": "liable",
                "vi": "chịu trách nhiệm pháp lý"
              },
              {
                "en": "comply",
                "vi": "tuân thủ"
              },
              {
                "en": "breach",
                "vi": "vi phạm"
              },
              {
                "en": "confidential",
                "vi": "bảo mật"
              },
              {
                "en": "integrity",
                "vi": "chính trực"
              },
              {
                "en": "dilemma",
                "vi": "tình huống khó xử"
              }
            ]
          },
          "grammar_ids": [
            "c1-subjunctive",
            "c1-advanced-modals"
          ],
          "skills": {
            "listening": "Nghe thảo luận về tình huống đạo đức kinh doanh",
            "speaking": "Thảo luận một tình huống khó xử ở công sở",
            "reading": "Đọc trích đoạn hợp đồng",
            "writing": "Viết quy định hoặc chính sách nội bộ ngắn"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "C1-U07",
          "order": 7,
          "title_en": "Psychology and human behaviour",
          "title_vi": "Tâm lý và hành vi con người",
          "context": "life",
          "weeks": 4,
          "vocabulary": {
            "theme_vi": "Tâm lý, cảm xúc",
            "sample_words": [
              {
                "en": "resilience",
                "vi": "khả năng phục hồi"
              },
              {
                "en": "bias",
                "vi": "thiên kiến"
              },
              {
                "en": "perception",
                "vi": "nhận thức"
              },
              {
                "en": "procrastinate",
                "vi": "trì hoãn"
              },
              {
                "en": "mindset",
                "vi": "tư duy"
              },
              {
                "en": "empathy",
                "vi": "sự thấu cảm"
              },
              {
                "en": "cope with",
                "vi": "đối phó với"
              },
              {
                "en": "intrinsic",
                "vi": "nội tại"
              }
            ]
          },
          "grammar_ids": [
            "c1-advanced-modals",
            "c1-ellipsis"
          ],
          "skills": {
            "listening": "Nghe TED talk về tâm lý học",
            "speaking": "Chia sẻ cách bạn vượt qua khó khăn",
            "reading": "Đọc bài tâm lý học phổ thông",
            "writing": "Viết bài phản hồi (response essay) 300 từ"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "C1-U08",
          "order": 8,
          "title_en": "Idioms and natural conversation",
          "title_vi": "Thành ngữ và hội thoại tự nhiên",
          "context": "life",
          "weeks": 4,
          "vocabulary": {
            "theme_vi": "Thành ngữ, tiếng lóng thông dụng",
            "sample_words": [
              {
                "en": "on the same page",
                "vi": "cùng quan điểm"
              },
              {
                "en": "touch base",
                "vi": "liên lạc"
              },
              {
                "en": "the ball is in your court",
                "vi": "đến lượt bạn quyết"
              },
              {
                "en": "cut corners",
                "vi": "làm ẩu"
              },
              {
                "en": "a long shot",
                "vi": "khả năng thấp"
              },
              {
                "en": "get the hang of",
                "vi": "quen tay"
              },
              {
                "en": "off the top of my head",
                "vi": "nghĩ ngay lúc này"
              },
              {
                "en": "call it a day",
                "vi": "nghỉ thôi"
              }
            ]
          },
          "grammar_ids": [
            "c1-collocations-idioms",
            "c1-ellipsis"
          ],
          "skills": {
            "listening": "Nghe phim, sitcom, nhận diện thành ngữ",
            "speaking": "Hội thoại tự do 5 phút dùng thành ngữ",
            "reading": "Đọc hội thoại tự nhiên, phân tích",
            "writing": "Viết lại email trang trọng thành thân mật và ngược lại"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "C1-U09",
          "order": 9,
          "title_en": "Arts, literature and reviews",
          "title_vi": "Nghệ thuật, văn học, bình luận",
          "context": "life",
          "weeks": 4,
          "vocabulary": {
            "theme_vi": "Bình luận, phê bình",
            "sample_words": [
              {
                "en": "plot",
                "vi": "cốt truyện"
              },
              {
                "en": "portray",
                "vi": "khắc họa"
              },
              {
                "en": "thought-provoking",
                "vi": "gợi suy nghĩ"
              },
              {
                "en": "masterpiece",
                "vi": "kiệt tác"
              },
              {
                "en": "critique",
                "vi": "phê bình"
              },
              {
                "en": "aesthetic",
                "vi": "thẩm mỹ"
              },
              {
                "en": "narrative",
                "vi": "câu chuyện kể"
              },
              {
                "en": "evocative",
                "vi": "gợi cảm xúc"
              }
            ]
          },
          "grammar_ids": [
            "c1-inversion",
            "c1-emphasis"
          ],
          "skills": {
            "listening": "Nghe bình luận phim, sách",
            "speaking": "Giới thiệu và phê bình một cuốn sách hoặc bộ phim",
            "reading": "Đọc truyện ngắn hoặc trích đoạn tiểu thuyết",
            "writing": "Viết bài phê bình 300 từ"
          },
          "has_unit_test": true,
          "is_level_review": false
        },
        {
          "id": "C1-U10",
          "order": 10,
          "title_en": "Public speaking and storytelling",
          "title_vi": "Nói trước công chúng, kể chuyện",
          "context": "work",
          "weeks": 4,
          "vocabulary": {
            "theme_vi": "Kỹ thuật thuyết trình",
            "sample_words": [
              {
                "en": "engage",
                "vi": "thu hút"
              },
              {
                "en": "anecdote",
                "vi": "giai thoại"
              },
              {
                "en": "pause",
                "vi": "ngắt nghỉ"
              },
              {
                "en": "rhetorical question",
                "vi": "câu hỏi tu từ"
              },
              {
                "en": "call to action",
                "vi": "lời kêu gọi hành động"
              },
              {
                "en": "captivate",
                "vi": "cuốn hút"
              },
              {
                "en": "takeaway",
                "vi": "điều rút ra"
              },
              {
                "en": "deliver",
                "vi": "trình bày"
              }
            ]
          },
          "grammar_ids": [
            "c1-inversion",
            "c1-cleft",
            "c1-discourse-markers"
          ],
          "skills": {
            "listening": "Phân tích một bài TED talk nổi tiếng",
            "speaking": "Thuyết trình 5 đến 7 phút có kể chuyện",
            "reading": "Đọc bài phát biểu nổi tiếng",
            "writing": "Viết bài phát biểu hoàn chỉnh. Ôn tập tổng hợp và kiểm tra cấp C1"
          },
          "has_unit_test": true,
          "is_level_review": true,
          "industry": {
            "pack_id": "design-engineering",
            "words": [
              {
                "en": "pitch",
                "vi": "thuyết trình chào thầu"
              },
              {
                "en": "design story",
                "vi": "câu chuyện thiết kế"
              },
              {
                "en": "jury",
                "vi": "ban giám khảo"
              },
              {
                "en": "visual",
                "vi": "hình ảnh minh họa"
              },
              {
                "en": "narrative",
                "vi": "mạch kể"
              },
              {
                "en": "vision",
                "vi": "tầm nhìn"
              },
              {
                "en": "impact",
                "vi": "tác động"
              },
              {
                "en": "legacy",
                "vi": "giá trị lâu dài"
              }
            ],
            "task_vi": "Thuyết trình chào thầu 5 đến 7 phút kể câu chuyện thiết kế."
          }
        }
      ]
    }
  ]
};
