/* Sổ tay từ vựng: tìm kiếm, nghe, xem mức độ nhớ, xoá, thêm từ của riêng bạn. */
(function (App) {
  'use strict';
  const { h } = App;
  App.screens = App.screens || {};
  let filter = 'all', query = '';

  function addWordSheet() {
    const en = h('input', { class: 'field', placeholder: 'Từ tiếng Anh (vd: deadline)' });
    const vi = h('input', { class: 'field', placeholder: 'Nghĩa tiếng Việt (vd: hạn chót)' });
    const close = App.sheet(h('div', null, h('h3', null, 'Thêm từ của bạn'), en, vi,
      h('button', { class: 'btn primary wide', onclick: () => {
        if (!en.value.trim() || !vi.value.trim()) return App.toast('Nhập đủ từ và nghĩa nhé');
        App.store.addWords([{ en: en.value.trim(), vi: vi.value.trim(), emoji: '📝' }]);
        close(); App.refresh(); App.toast('Đã thêm vào Sổ tay');
      } }, 'Lưu')));
    setTimeout(() => en.focus(), 200);
  }

  App.screens.notebook = function (root) {
    const all = App.store.allWords().sort((a, b) => (b.added || '').localeCompare(a.added || '') || a.en.localeCompare(b.en));
    const due = new Set(App.store.dueWords().map((w) => w.en));
    root.appendChild(h('header', { class: 'top' }, h('h1', null, 'Sổ tay'), h('button', { class: 'btn small primary', onclick: addWordSheet }, '+ Thêm từ')));
    if (!all.length) {
      root.appendChild(h('div', { class: 'empty' }, h('div', { class: 'empty-emoji' }, '📒'), h('p', null, 'Sổ tay đang trống. Học một bài để thêm từ vựng mới nhé!'),
        h('button', { class: 'btn primary', onclick: () => App.go('home') }, 'Đi học ngay')));
      return;
    }
    const search = h('input', { class: 'field search', placeholder: '🔍 Tìm từ...', value: query });
    root.appendChild(search);
    const tabs = h('div', { class: 'seg' }, [['all', `Tất cả (${all.length})`], ['due', `Cần ôn (${due.size})`], ['hard', 'Từ khó'], ['known', 'Đã thuộc']].map(([k, label]) =>
      h('button', { class: filter === k ? 'active' : '', onclick: () => { filter = k; App.refresh(); } }, label)));
    root.appendChild(tabs);
    const list = h('div', { class: 'nb-list' });
    root.appendChild(list);

    function draw() {
      list.innerHTML = '';
      const q = query.toLowerCase();
      const items = all.filter((w) => (!q || w.en.toLowerCase().includes(q) || w.vi.toLowerCase().includes(q)) &&
        (filter === 'all' || (filter === 'due' && due.has(w.en)) || (filter === 'hard' && w.wrong > 0) || (filter === 'known' && w.box >= 4)));
      if (!items.length) list.appendChild(h('p', { class: 'muted center' }, 'Không có từ nào.'));
      items.forEach((w) => {
        list.appendChild(h('div', { class: 'nb-row' },
          h('span', { class: 'nb-emoji' }, w.emoji || '🔤'),
          h('div', { class: 'nb-text' }, h('b', null, w.en), h('small', null, w.vi)),
          h('div', { class: 'nb-level', title: 'Mức độ nhớ' }, [1, 2, 3, 4, 5, 6].map((i) => h('i', { class: i <= w.box ? 'on' : '' }))),
          App.speakBtn(w.en),
          h('button', { class: 'icon-btn small', title: 'Xoá', onclick: async () => { if (await App.confirmBox(`Xoá “${w.en}” khỏi Sổ tay?`, 'Xoá')) { App.store.removeWord(w.en); App.refresh(); } } }, '🗑')));
      });
    }
    search.addEventListener('input', () => { query = search.value; draw(); });
    draw();
    root.appendChild(h('div', { class: 'center pad' }, h('button', { class: 'btn primary', onclick: () => {
      const pool = filter === 'due' ? App.store.dueWords() : filter === 'hard' ? App.store.hardWords() : all;
      App.play({ title: 'Ôn Sổ tay', exercises: App.buildReview(App.shuffle(pool).slice(0, 12)), onFinish: () => App.refresh() });
    } }, '🔁 Ôn tập các từ này')));
  };
})(window.App);
