/*
 * Truyện: đọc - nghe truyện theo cấp độ, từng câu có audio, bản dịch, ghi chú "Tìm hiểu thêm",
 * cuối truyện có câu hỏi kiểm tra.
 */
(function (App) {
  'use strict';
  const { h } = App;
  App.screens = App.screens || {};
  const LEVEL_NAMES = { A1: 'Dành cho người mới', A2: 'Bắt đầu tự tin', B1: 'Thử thách hơn nữa', B2: 'Trình độ Pro', C1: 'Dành cho cao thủ' };

  function questionsToExercises(story) {
    return (story.questions || []).map((q) => {
      if (q.type === 'tf') return { type: 'choose', mode: 'text', title: 'Đúng hay sai?', prompt: q.q, options: ['✔ Đúng', '✖ Sai'], answer: q.answer ? '✔ Đúng' : '✖ Sai', explain: q.explain };
      if (q.type === 'speak') return { type: 'speak', sentence: q.sentence, vi: q.vi, title: 'Nói theo nhân vật' };
      return { type: 'choose', mode: q.en ? 'text' : 'text', title: 'Câu hỏi', promptEn: q.en, prompt: q.en ? null : null, question: q.q, options: q.options, answer: q.options[q.answer], explain: q.explain, autoplay: false };
    });
  }

  function openStory(story) {
    const st = App.store.get();
    let i = 0, rate = 1, showVi = st.settings.showVi;
    const root = h('div', { class: 'player story-player' });
    const list = h('div', { class: 'story-lines' });
    const bar = h('div', { class: 'progress-fill' });
    const nextBtn = h('button', { class: 'btn primary main-btn' }, 'Bắt đầu');
    const rateBtn = h('button', { class: 'chip-btn', onclick: () => { rate = rate === 1 ? 0.75 : rate === 0.75 ? 0.6 : 1; rateBtn.textContent = rate + 'x'; } }, '1x');
    const viBtn = h('button', { class: 'chip-btn' + (showVi ? ' on' : ''), onclick: () => { showVi = !showVi; viBtn.classList.toggle('on', showVi); root.classList.toggle('hide-vi', !showVi); } }, 'VI');
    const close = () => { App.speech.stop(); root.remove(); document.body.classList.remove('no-scroll'); };
    root.appendChild(h('div', { class: 'player-top' }, h('button', { class: 'icon-btn', onclick: close }, '✕'), h('div', { class: 'progress' }, bar), rateBtn, viBtn));
    root.appendChild(h('div', { class: 'player-main' },
      h('div', { class: 'story-cover' }, h('div', { class: 'sc-emoji' }, story.emoji || '📖'), h('h2', null, story.title), h('p', { class: 'muted' }, story.summary || '')),
      list));
    root.appendChild(h('div', { class: 'player-bottom' }, nextBtn));
    if (!showVi) root.classList.add('hide-vi');
    document.body.appendChild(root);
    document.body.classList.add('no-scroll');

    function showLine() {
      const p = story.parts[i];
      const line = h('div', { class: 'story-line' + (p.who ? ' said' : '') },
        p.who ? h('div', { class: 'sl-who' }, window.avatarFor(p.who) + ' ' + p.who) : null,
        h('div', { class: 'sl-row' }, h('button', { class: 'speak-btn', onclick: () => App.speech.speak(p.en, rate) }, '🔊'), h('div', { class: 'sl-en' }, App.tapSentence(p.en))),
        p.vi ? h('div', { class: 'sl-vi' }, p.vi) : null,
        p.note ? h('details', { class: 'sl-note' }, h('summary', null, '💡 Tìm hiểu thêm' + (p.note.title ? ': ' + p.note.title : '')), h('div', { html: p.note.html })) : null);
      list.querySelectorAll('.story-line').forEach((x) => x.classList.add('past'));
      list.appendChild(line);
      line.scrollIntoView({ behavior: 'smooth', block: 'center' });
      App.speech.speak(p.en, rate);
      i++;
      bar.style.width = (i / story.parts.length * 100) + '%';
      nextBtn.textContent = i >= story.parts.length ? 'Trả lời câu hỏi' : 'Tiếp theo';
    }
    nextBtn.onclick = () => {
      if (i < story.parts.length) showLine();
      else {
        close();
        const ex = questionsToExercises(story);
        if (!ex.length) { st.stories[story.id] = { done: true }; App.store.save(); App.refresh(); return; }
        App.play({ title: story.title, exercises: ex, doneTitle: 'Hoàn thành truyện!', onFinish: (r) => {
          st.stories[story.id] = { done: true, score: Math.round(r.acc * 100) }; App.store.save(); App.refresh();
        } });
      }
    };
  }
  App.openStory = openStory;

  App.screens.stories = function (root) {
    const st = App.store.get();
    root.appendChild(h('header', { class: 'top hero-head' },
      h('div', null, h('h1', null, 'Truyện song ngữ'), h('p', { class: 'muted' }, 'Đọc, nghe và trả lời câu hỏi để luyện kỹ năng đọc – nghe.')),
      h('div', { class: 'hero-emoji' }, '🕵️')));
    const byLevel = {};
    App.content.stories.forEach((s) => (byLevel[s.level] = byLevel[s.level] || []).push(s));
    Object.keys(byLevel).sort().forEach((lv) => {
      const items = byLevel[lv], solved = items.filter((s) => st.stories[s.id]).length;
      root.appendChild(h('div', { class: 'story-sec-head' }, h('div', null, h('h3', null, LEVEL_NAMES[lv] || lv), h('small', { class: 'muted' }, `ĐÃ ĐỌC ${solved}/${items.length}`)), h('span', { class: 'lv-badge lv-' + lv }, lv)));
      root.appendChild(h('div', { class: 'story-grid' }, items.map((s) => h('button', { class: 'story-card' + (st.stories[s.id] ? ' done' : ''), onclick: () => openStory(s) },
        h('span', { class: 'sc-emoji' }, s.emoji || '📖'), h('b', null, s.title), st.stories[s.id] ? h('small', { class: 'ok' }, '✓ ' + (st.stories[s.id].score != null ? st.stories[s.id].score + '%' : 'Đã đọc')) : h('small', { class: 'muted' }, s.parts.length + ' câu')))));
    });
  };
})(window.App);
