/* Giới thiệu từ vựng mới: bấm để nghe, sau đó lưu vào Sổ tay. Không chấm điểm. */
App.exercises.register('words', {
  scored: false,
  title: 'Từ vựng mới',
  render(ctx) {
    const { h } = App, ws = ctx.ex.words;
    const heard = new Set();
    const list = h('div', { class: 'word-list' });
    ws.forEach((w, i) => {
      const card = h('button', { class: 'word-card', style: { animationDelay: i * 0.08 + 's' } },
        h('span', { class: 'wc-emoji' }, w.emoji || '🔤'),
        h('span', { class: 'wc-text' }, h('b', null, w.en, w.ipa ? h('span', { class: 'ipa' }, ' ' + w.ipa) : null), h('small', null, (w.pos ? '(' + w.pos + ') ' : '') + w.vi)),
        h('span', { class: 'wc-speak' }, '🔊'));
      card.onclick = () => { App.speech.speak(w.en); heard.add(w.en); card.classList.add('heard'); };
      list.appendChild(card);
    });
    ctx.body.appendChild(h('p', { class: 'muted center' }, 'Bấm vào từng từ để nghe phát âm'));
    ctx.body.appendChild(list);
    ctx.continueOnly('Lưu vào Sổ tay & tiếp tục');
    const n = App.store.addWords(ws);
    if (n) setTimeout(() => App.toast(`📒 Đã thêm ${n} từ mới vào Sổ tay`), 400);
  }
});
