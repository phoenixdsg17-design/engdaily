/*
 * Sổ đăng ký các dạng bài tập.
 *
 * Mỗi dạng bài là một object:
 *   App.exercises.register('ten-dang', {
 *     title: (ex) => 'Tiêu đề hiển thị',
 *     scored: true,               // có tính vào điểm chính xác không (mặc định true)
 *     render(ctx) { ... }         // vẽ bài tập vào ctx.body
 *   });
 *
 * ctx do màn hình làm bài (player) cung cấp:
 *   ctx.ex          dữ liệu bài tập
 *   ctx.body        phần tử để vẽ
 *   ctx.ready(b)    bật/tắt nút "Kiểm tra"
 *   ctx.onCheck = () => ({ correct, answer, explain, words })   // gọi khi bấm Kiểm tra
 *   ctx.submit(result)   tự nộp kết quả (dùng cho bài tự chấm như ghép cặp, nói)
 *   ctx.skip(label)      thêm nút bỏ qua (vd "Tôi không thể nghe lúc này")
 *   ctx.continueOnly(label)  đổi nút chính thành "Tiếp tục" (bài không chấm điểm)
 *   ctx.speak(text, rate)    đọc to
 *   ctx.onLock = () => {}    gọi sau khi đã chấm, để khoá thao tác
 */
(function (App) {
  'use strict';
  const types = {};
  App.exercises = {
    register(name, def) { types[name] = Object.assign({ scored: true }, def); },
    get(name) { return types[name]; },
    list() { return Object.keys(types); }
  };

  /** Nút loa dùng chung */
  App.speakBtn = function (text, { big = false, slow = false, label = '' } = {}) {
    const btn = App.h('button', { class: 'speak-btn' + (big ? ' big' : ''), title: 'Nghe', 'aria-label': 'Nghe' },
      App.h('span', { class: 'ico' }, '🔊'), label ? App.h('span', null, label) : null);
    let slowNext = false;
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      btn.classList.add('playing');
      await App.speech.speak(text, slow || slowNext ? 0.7 : 1);
      slowNext = !slowNext; // bấm lần 2 sẽ đọc chậm
      btn.classList.remove('playing');
    });
    return btn;
  };

  /** Câu tiếng Anh có thể bấm từng từ để nghe */
  App.tapSentence = function (text) {
    const wrap = App.h('span', { class: 'tap-sentence' });
    text.split(/(\s+)/).forEach((part) => {
      if (/^\s+$/.test(part)) wrap.appendChild(document.createTextNode(part));
      else wrap.appendChild(App.h('span', { class: 'tap-word', onclick: () => App.speech.speak(part.replace(/[.,!?;:"]/g, '')) }, part));
    });
    return wrap;
  };
})(window.App);
