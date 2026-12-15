/* Luyện tập: ôn từ (lặp lại ngắt quãng), từ khó, nghe, nói, dịch, viết, sổ tay ngữ pháp. */
(function (App) {
  'use strict';
  const { h } = App;
  App.screens = App.screens || {};

  function grammarBook() {
    const items = App.allLessons().filter((l) => l.tip || l.table);
    const list = h('div', { class: 'grammar-list' });
    items.forEach((l) => {
      const body = h('div', { class: 'gb-body hidden' });
      if (l.tip) body.appendChild(h('div', { class: 'tip-html', html: l.tip }));
      if (l.table) {
        body.appendChild(h('div', { class: 'gtable small' }, l.table.rows.map((r) => h('div', { class: 'gt-row' }, r.map((c, i) => h('span', { class: 'gt-cell c' + i + (i === (l.table.blank == null ? 1 : l.table.blank) ? ' filled' : '') }, c))))));
      }
      list.appendChild(h('div', { class: 'gb-item' },
        h('button', { class: 'gb-head', onclick: () => body.classList.toggle('hidden') }, h('span', { class: 'chip' }, l.level), h('b', null, l.tipTitle || l.title), h('span', { class: 'muted' }, '▾')),
        body));
    });
    App.sheet(h('div', null, h('h3', null, '📐 Sổ tay ngữ pháp'), h('p', { class: 'muted' }, 'Tổng hợp các quy tắc trong các bài học.'), list));
  }

  function writingList() {
    const st = App.store.get();
    const close = App.sheet(h('div', null, h('h3', null, '✍️ Luyện viết đoạn văn'),
      h('p', { class: 'muted' }, 'Chọn một đề, viết bằng tiếng Anh, sau đó so với bài mẫu.'),
      h('div', { class: 'list' }, App.content.writing.map((w) => h('button', { class: 'list-row', onclick: () => {
        close();
        App.play({ title: 'Luyện viết', exercises: [Object.assign({ type: 'write' }, w)], doneTitle: 'Đã lưu bài viết', onFinish: () => App.refresh() });
      } }, h('span', { class: 'chip' }, w.level), h('span', { class: 'grow' }, w.title), st.writing[w.id] ? h('span', { class: 'ok' }, '✓') : null)))));
  }

  App.screens.practice = function (root) {
    const st = App.store.get();
    const due = App.store.dueWords(), hard = App.store.hardWords(), all = App.store.allWords();
    const grammarCount = App.allLessons().filter((l) => st.lessons[l.id] && (l.tip || l.table)).length;
    root.appendChild(h('header', { class: 'top' }, h('h1', null, 'Mài giũa kỹ năng')));

    const card = (cls, icon, title, sub, onclick, disabled) => h('button', { class: 'practice-card ' + cls + (disabled ? ' disabled' : ''), onclick: disabled ? () => App.toast(disabled) : onclick },
      h('span', { class: 'pc-icon' }, icon), h('span', { class: 'pc-text' }, h('b', null, title), h('small', null, sub)));

    root.appendChild(h('div', { class: 'practice-grid' },
      card('c1', '🔁', 'Ôn tập hôm nay', due.length ? `${due.length} từ đến hạn ôn` : 'Không có từ đến hạn', () =>
        App.play({ title: 'Ôn tập', exercises: App.buildReview(App.shuffle(due).slice(0, 12)), doneTitle: 'Ôn tập xong!', onFinish: () => App.refresh() }),
        due.length ? null : (all.length ? 'Hôm nay bạn đã ôn hết rồi 👍' : 'Hãy học một bài để có từ vựng ôn tập')),
      card('c2', '🎯', 'Luyện từ khó', hard.length ? `${hard.length} từ hay sai` : 'Chưa có từ khó', () =>
        App.play({ title: 'Từ khó', exercises: App.buildReview(hard.slice(0, 10)).map((e) => Object.assign(e, { badge: '🎯 LUYỆN TỪ VỰNG KHÓ' })), onFinish: () => App.refresh() }),
        hard.length ? null : 'Từ bạn trả lời sai sẽ xuất hiện ở đây'),
      card('c3', '🎧', 'Luyện nghe', 'Nghe câu và điền / xếp từ', () => App.play({ title: 'Luyện nghe', exercises: App.buildListening(8), onFinish: () => App.refresh() })),
      card('c4', '🎤', 'Luyện nói', App.speech.canListen ? 'Nghe và lặp lại, chấm phát âm' : 'Cần Chrome/Edge để chấm phát âm', () => App.play({ title: 'Luyện nói', exercises: App.buildSpeaking(6), onFinish: () => App.refresh() })),
      card('c5', '🔤', 'Luyện dịch câu', 'Gõ câu tiếng Anh từ tiếng Việt', () => App.play({ title: 'Luyện dịch', exercises: App.buildTranslate(6), onFinish: () => App.refresh() })),
      card('c6', '✍️', 'Luyện viết đoạn văn', `${App.content.writing.length} đề, có bài mẫu`, writingList),
      card('c7', '📐', 'Sổ tay ngữ pháp', 'Xem lại các quy tắc', grammarBook)));

    root.appendChild(h('h3', { class: 'section-title' }, 'Bộ sưu tập của bạn'));
    const lessonsDone = Object.keys(st.lessons).length;
    root.appendChild(h('div', { class: 'stat-row' },
      h('div', { class: 'stat-card' }, h('b', null, all.length), h('small', null, 'từ vựng')),
      h('div', { class: 'stat-card' }, h('b', null, grammarCount), h('small', null, 'quy tắc ngữ pháp')),
      h('div', { class: 'stat-card' }, h('b', null, lessonsDone), h('small', null, 'bài đã học'))));

    root.appendChild(h('h3', { class: 'section-title' }, '7 ngày qua'));
    const days = App.store.lastDays(7), max = Math.max(st.settings.goal, ...days.map((d) => d.min));
    const DOW = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    root.appendChild(h('div', { class: 'card week-chart' }, days.map((d) => h('div', { class: 'wc-col' },
      h('div', { class: 'wc-bar-wrap' }, h('div', { class: 'wc-bar' + (d.min >= st.settings.goal ? ' hit' : ''), style: { height: Math.max(3, d.min / max * 100) + '%' } })),
      h('small', null, d.min), h('small', { class: 'muted' }, DOW[d.dow])))));
    root.appendChild(h('p', { class: 'muted small center' }, `Chuỗi dài nhất: ${st.streak.best} ngày · Tổng XP: ${st.xp}`));
  };
})(window.App);
