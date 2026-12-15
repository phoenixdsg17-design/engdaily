/*
 * Viết tự do: đề bài + từ gợi ý + số từ tối thiểu. Sau khi nộp sẽ hiện bài mẫu và bảng tự kiểm tra.
 * Dữ liệu: { id, prompt, promptEn?, hints:[...], min: 30, sample, checklist:[...] }
 */
App.exercises.register('write', {
  scored: false,
  title: (ex) => ex.title || 'Luyện viết',
  render(ctx) {
    const { h } = App, ex = ctx.ex;
    const saved = (App.store.get().writing[ex.id] || {}).text || '';
    ctx.body.appendChild(h('div', { class: 'write-prompt' },
      h('div', { class: 'wp-vi' }, ex.prompt),
      ex.promptEn ? h('div', { class: 'wp-en' }, App.speakBtn(ex.promptEn), ex.promptEn) : null));
    if (ex.hints && ex.hints.length) {
      ctx.body.appendChild(h('div', { class: 'hint-chips' }, h('small', null, 'Gợi ý dùng: '),
        ex.hints.map((t) => h('span', { class: 'hint-chip', onclick: () => { ta.value += (ta.value && !/\s$/.test(ta.value) ? ' ' : '') + t; update(); ta.focus(); } }, t))));
    }
    const ta = h('textarea', { class: 'type-area tall', placeholder: 'Viết bằng tiếng Anh ở đây...', spellcheck: 'true' });
    ta.value = saved;
    const count = h('div', { class: 'word-count' });
    const min = ex.min || 20;
    function update() {
      const n = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
      count.textContent = `${n}/${min} từ`;
      count.classList.toggle('ok', n >= min);
      ctx.ready(n >= Math.min(min, 5));
    }
    ta.addEventListener('input', update);
    ctx.body.appendChild(ta);
    ctx.body.appendChild(count);
    update();
    ctx.onCheck = () => {
      const st = App.store.get();
      st.writing[ex.id] = { text: ta.value, date: App.localDate() };
      App.store.save();
      const html = '<b>Bài mẫu:</b><br>' + App.esc(ex.sample || '') +
        (ex.checklist ? '<br><br><b>Tự kiểm tra bài của bạn:</b><ul>' + ex.checklist.map((c) => '<li>' + App.esc(c) + '</li>').join('') + '</ul>' : '');
      return { correct: true, label: 'Đã lưu bài viết!', note: 'Bấm “Giải thích” để xem bài mẫu và tự sửa bài.', explain: html };
    };
    ctx.onLock = () => { ta.disabled = true; };
  }
});
