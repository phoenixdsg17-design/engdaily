# EngDaily – Học tiếng Anh mỗi ngày

App học tiếng Anh từ A1 (cơ bản) đến C1 (nâng cao) cho người Việt, mô phỏng cách học của app trong video mẫu:
bài học ngắn nhiều dạng bài tập, nghe – nói – đọc – viết, sổ tay từ vựng, truyện song ngữ, mục tiêu và chuỗi ngày học.

## Cách mở app

**Trên máy tính (khuyên dùng Chrome hoặc Edge):** bấm đúp `run.bat`. Trình duyệt sẽ mở `http://localhost:8765`.
Giữ cửa sổ đen mở trong lúc học. Cách này cần để luyện nói (nhận giọng nói) chạy được.

Có thể mở thẳng `index.html`, nhưng phần luyện nói có thể không hoạt động.

**Trên điện thoại:** đưa cả thư mục `english-app` lên một hosting tĩnh có HTTPS (vd GitHub Pages, Netlify),
mở bằng Chrome rồi chọn *Thêm vào màn hình chính* để dùng như app.

Tiến độ lưu trong trình duyệt. Vào **Cài đặt → Sao lưu tiến độ** để chuyển sang máy khác.

## Có gì trong app

| Màn hình | Nội dung |
|---|---|
| **Học** | Mục tiêu phút/ngày, chuỗi ngày học, kế hoạch hôm nay theo lộ trình, lộ trình bài học A1 → C1 |
| **Luyện tập** | Ôn từ đến hạn (lặp lại ngắt quãng), từ khó, luyện nghe, luyện nói, dịch câu, viết đoạn văn, sổ tay ngữ pháp, biểu đồ 7 ngày |
| **Truyện** | Truyện song ngữ theo cấp độ, nghe từng câu, xem bản dịch, “Tìm hiểu thêm”, câu hỏi cuối truyện |
| **Sổ tay** | Từ đã học, mức độ nhớ, tìm kiếm, thêm từ của riêng bạn |
| **Cài đặt** | Mục tiêu, giọng đọc, tốc độ đọc, âm thanh, sao lưu / khôi phục |

**12 dạng bài tập:** thẻ chủ đề / mẹo, từ vựng mới, ghép cặp, chọn đáp án (chữ, nghe, hội thoại),
xếp chữ thành câu, gõ bản dịch, chính tả từ, nghe điền từ, nghe và lặp lại (chấm phát âm),
bảng ngữ pháp, đọc hiểu, viết tự do có bài mẫu.

**Học đều mỗi ngày nhưng linh hoạt:** ngày nào bận thì hôm sau mở app vẫn học tiếp đúng bài đang dở.
Mỗi ngày, trước khi học bài mới, app cho ôn nhanh 2 bài gần nhất và các từ đến hạn.

## Cấu trúc thư mục

```
english-app/
  index.html            trang chính, nạp tất cả file
  run.bat               mở app trên máy tính
  css/style.css         giao diện
  js/core/              lõi: tiện ích, lưu tiến độ, giọng đọc, bộ sinh bài tập
  js/exercises/         mỗi file là một dạng bài tập
  js/screens/           các màn hình
  js/content/           NỘI DUNG (sửa ở đây để thêm bài)
    a1.js ... c1.js     bài học từng cấp độ
    extra/              bộ từ vựng chủ đề + bài ngữ pháp trọng tâm
    stories.js          truyện
    writing.js          đề viết
    curriculum.js       lộ trình 46 đơn vị + kế hoạch 30 phút/ngày
```

## Thêm bài học mới

Mở file cấp độ (vd `js/content/a2.js`), thêm một object vào mảng `lessons` của một phần (unit):

```js
{
  title: 'Ở nhà hàng',
  icon: '🍽️',
  goal: 'Gọi món và thanh toán.',
  intro: { title: 'Đi ăn', text: 'Câu giới thiệu chủ đề (không bắt buộc)' },
  words: [
    ['menu', 'thực đơn', '📜'],          // [tiếng Anh, tiếng Việt, emoji]
    ['bill', 'hoá đơn', '🧾']
  ],
  tip: 'Ghi chú ngữ pháp, dùng được <b>HTML</b>',
  table: {                               // bảng chọn dạng đúng (không bắt buộc)
    title: 'A hay An',
    rows: [['I want', 'a', 'menu'], ['I want', 'an', 'apple']],
    blank: 1, options: ['a', 'an'],
    explain: 'Giải thích hiện sau khi làm xong'
  },
  sentences: [                           // app tự sinh bài xếp câu, nghe, nói, dịch từ các câu này
    ['Can I see the menu?', 'Cho tôi xem thực đơn được không?', { alt: ['Could I see the menu?'], focus: 'menu', explain: '...' }]
  ],
  dialogs: [{ who: 'Anna', line: 'Are you ready to order?', q: 'Anna hỏi gì?', options: ['Đã sẵn sàng gọi món chưa', 'Muốn thanh toán không'], answer: 0,
              replies: ['Yes, I would like the chicken.', 'No, thank you.'], reply: 0, replyVi: 'Vâng, cho tôi món gà.' }],
  reading: { text: 'Đoạn văn...', vi: 'Bản dịch...', q: 'Câu hỏi?', options: ['A', 'B'], answer: 0 }
}
```

Chỉ cần `title`, `words` hoặc `sentences` là đủ. Các phần khác thêm khi cần.

- **Thêm phần (unit) mới:** thêm object `{ title, desc, color, lessons: [...] }` vào mảng `units`.
- **Thêm truyện:** xem mẫu trong `js/content/stories.js`.
- **Thêm đề viết:** xem mẫu trong `js/content/writing.js`.
- **Thêm dạng bài tập mới:** tạo file trong `js/exercises/` gọi `App.exercises.register('ten', {...})`
  (xem chú thích trong `js/core/registry.js`) và thêm 1 dòng `<script>` trong `index.html`.

Sau khi sửa, tăng số `?v=...` trong `index.html` (vd `?v=7` → `?v=8`) để trình duyệt tải bản mới.

## Ý tưởng mở rộng sau này

- Nhận xét bài viết và giải thích lỗi bằng AI (cần khoá API).
- Đóng gói thành app Android (vd bằng Capacitor) để cài từ file APK.
- Đồng bộ tiến độ giữa điện thoại và máy tính qua tài khoản.
- Thêm bài học cho các đơn vị còn lại của lộ trình 46 đơn vị.

## Dùng trên điện thoại (Android)

App đã có trên mạng tại: **https://phoenixdsg17-design.github.io/engdaily/**

1. Mở link trên bằng **Chrome** trên điện thoại.
2. Bấm nút **⋮** (góc trên bên phải), chọn **Cài đặt ứng dụng** (hoặc **Thêm vào màn hình chính** → **Cài đặt**).
3. Mở app EngDaily từ biểu tượng trên màn hình chính. Lần đầu dùng phần Nói, bấm **Cho phép** khi Chrome hỏi dùng micro.

Tiến độ học lưu riêng trên từng máy. Muốn chuyển tiến độ giữa máy tính và điện thoại thì dùng **Cài đặt → Sao lưu / Khôi phục**.

### Cập nhật bản trên mạng sau khi sửa app
1. Sửa code hoặc nội dung, tăng số `?v=` trong `index.html` và số `VERSION` trong `sw.js`.
2. Chạy trong thư mục app:
   ```
   git add -A
   git commit -m "Cập nhật bài học"
   git push
   ```
3. Chờ 1–2 phút là điện thoại thấy bản mới (mở lại app).

`run-phone.bat`: thử nhanh qua Wi-Fi cùng mạng với máy tính (không dùng được micro, không cài được lên màn hình chính).

## Lộ trình Nền tảng (cho người mất gốc)

File `js/content/foundation.js`, hiện ở tab **Gốc** và là lộ trình đầu tiên cho người mới:
- **Chữ cái và phát âm:** bảng chữ cái có tiếng đọc, nghe chọn chữ, nghe đánh vần rồi gõ từ, nguyên âm ngắn / dài, âm khó (th, sh, âm cuối).
- **Câu đơn, mở rộng câu, phủ định và câu hỏi:** mỗi bài có thẻ công thức tô màu theo thành phần câu, rồi bài ghép câu từ tiếng Việt. Khi sai, app chỉ ra phần nào đặt sai chỗ và nhắc quy tắc.

Thêm câu ghép mới: mỗi câu viết theo dạng `VAI:cụm từ | VAI:cụm từ`, ví dụ:
```js
['S:Tôi | V:uống | O:cà phê', 'S:I | V:drink | O:coffee', { alt: ['cách viết đúng khác'] }]
```
Các vai: S chủ ngữ, V động từ, O tân ngữ, C bổ ngữ, D a/the/my, A tính từ, N danh từ, R trạng từ tần suất, M cách thức, P nơi chốn, T thời gian, X trợ động từ, Q từ để hỏi. Màu và lời nhắc của từng vai nằm trong `js/exercises/order.js`.
