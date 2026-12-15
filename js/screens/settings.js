/* Cài đặt: mục tiêu, giọng đọc, tốc độ, âm thanh, sao lưu / khôi phục tiến độ. */
(function (App) {
  'use strict';
  const { h } = App;
  App.screens = App.screens || {};

  App.screens.settings = function (root) {
    const st = App.store.get(), s = st.settings;
    root.appendChild(h('header', { class: 'top' }, h('h1', null, 'Cài đặt')));

    const row = (label, control, sub) => h('div', { class: 'set-row' }, h('div', null, h('b', null, label), sub ? h('small', { class: 'muted' }, sub) : null), control);

    const voiceSel = h('select', { class: 'field' });
    const fillVoices = () => {
      voiceSel.innerHTML = '';
      voiceSel.appendChild(h('option', { value: '' }, 'Tự động'));
      App.speech.voices.forEach((v) => voiceSel.appendChild(h('option', { value: v.voiceURI, selected: v.voiceURI === s.voice }, `${v.name} (${v.lang})`)));
    };
    fillVoices();
    if (window.speechSynthesis) setTimeout(fillVoices, 600);
    voiceSel.onchange = () => { s.voice = voiceSel.value; App.store.save(); App.speech.speak('Hello! Nice to meet you.'); };

    const rate = h('input', { type: 'range', min: '0.6', max: '1.3', step: '0.05', value: s.rate });
    const rateLbl = h('span', { class: 'muted' }, s.rate + 'x');
    rate.oninput = () => { s.rate = parseFloat(rate.value); rateLbl.textContent = s.rate + 'x'; App.store.save(); };
    rate.onchange = () => App.speech.speak('This is my normal speaking speed.');

    const toggle = (key) => { const t = h('input', { type: 'checkbox', class: 'switch' }); t.checked = !!s[key]; t.onchange = () => { s[key] = t.checked; App.store.save(); }; return t; };

    root.appendChild(h('section', { class: 'card set-card' },
      row('Mục tiêu mỗi ngày', h('button', { class: 'btn small ghost', onclick: () => App.chooseGoal() }, s.goal + ' phút ›')),
      row('Giọng đọc tiếng Anh', voiceSel, App.speech.hasTTS ? '' : 'Trình duyệt không hỗ trợ đọc'),
      row('Tốc độ đọc', h('div', { class: 'row gap' }, rate, rateLbl)),
      row('Âm thanh đúng / sai', toggle('sfx')),
      row('Hiện bản dịch trong truyện', toggle('showVi')),
      row('Nhận giọng nói', h('span', { class: App.speech.canListen ? 'ok' : 'warn' }, App.speech.canListen ? '✓ Hỗ trợ' : '✖ Không hỗ trợ'), 'Dùng Chrome hoặc Edge để luyện nói')));

    const fileIn = h('input', { type: 'file', accept: '.json,application/json', style: { display: 'none' } });
    fileIn.onchange = async () => {
      const f = fileIn.files[0]; if (!f) return;
      try { App.store.importData(await f.text()); App.toast('Đã khôi phục tiến độ', 'good'); App.refresh(); }
      catch (e) { App.toast('File không hợp lệ', 'bad'); }
    };
    root.appendChild(h('h3', { class: 'section-title' }, 'Dữ liệu học tập'));
    root.appendChild(h('section', { class: 'card set-card' },
      h('p', { class: 'muted small' }, 'Tiến độ được lưu trong trình duyệt trên máy này. Hãy sao lưu để chuyển sang máy khác.'),
      h('div', { class: 'row gap wrap' },
        h('button', { class: 'btn ghost', onclick: () => {
          const blob = new Blob([App.store.exportData()], { type: 'application/json' });
          const a = h('a', { href: URL.createObjectURL(blob), download: `engdaily-tien-do-${App.localDate()}.json` });
          document.body.appendChild(a); a.click(); a.remove();
        } }, '⬇ Sao lưu tiến độ'),
        h('button', { class: 'btn ghost', onclick: () => fileIn.click() }, '⬆ Khôi phục'),
        h('button', { class: 'btn danger-ghost', onclick: async () => { if (await App.confirmBox('Xoá toàn bộ tiến độ học? Không thể hoàn tác.', 'Xoá hết')) { App.store.reset(); App.refresh(); } } }, 'Xoá tiến độ')),
      fileIn));

    const nLessons = App.allLessons().length;
    root.appendChild(h('h3', { class: 'section-title' }, 'Giới thiệu'));
    root.appendChild(h('section', { class: 'card set-card' },
      h('p', null, h('b', null, 'EngDaily'), ' – học tiếng Anh mỗi ngày từ cơ bản đến nâng cao.'),
      h('p', { class: 'muted small' }, `${App.content.levels.length} cấp độ · ${nLessons} bài học · ${App.content.stories.length} truyện · ${App.content.writing.length} đề viết`),
      h('p', { class: 'muted small' }, 'Muốn thêm bài học? Mở thư mục js/content và xem hướng dẫn trong README.md.')));
  };
})(window.App);
