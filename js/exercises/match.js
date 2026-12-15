/* Ghép từ tiếng Anh với nghĩa tiếng Việt. Tự chấm khi ghép xong. */
App.exercises.register('match', {
  title: 'Ghép từ tương ứng',
  render(ctx) {
    const { h, shuffle } = App, pairs = ctx.ex.pairs;
    const left = shuffle(pairs), right = shuffle(pairs);
    let selL = null, selR = null, matched = 0;
    const wrong = new Set();
    const colL = h('div', { class: 'match-col' }), colR = h('div', { class: 'match-col' });

    function tryMatch() {
      if (!selL || !selR) return;
      const a = selL, b = selR; selL = selR = null;
      if (a.dataset.en === b.dataset.en) {
        a.classList.add('ok'); b.classList.add('ok'); App.beep('ok');
        setTimeout(() => { a.classList.add('gone'); b.classList.add('gone'); a.disabled = b.disabled = true; }, 350);
        a.classList.remove('sel'); b.classList.remove('sel');
        if (++matched === pairs.length) {
          setTimeout(() => ctx.submit({
            correct: wrong.size === 0,
            label: wrong.size === 0 ? 'Ghép đúng hết!' : 'Đã ghép xong',
            note: wrong.size ? 'Từ cần ôn thêm: ' + [...wrong].join(', ') : '',
            words: pairs.map((p) => ({ en: p.en, correct: !wrong.has(p.en) }))
          }), 450);
        }
      } else {
        wrong.add(a.dataset.en); wrong.add(b.dataset.en);
        a.classList.add('bad'); b.classList.add('bad'); App.beep('bad');
        setTimeout(() => { a.classList.remove('bad', 'sel'); b.classList.remove('bad', 'sel'); }, 500);
      }
    }
    left.forEach((p) => {
      const b = h('button', { class: 'tile match', 'data-en': p.en }, p.en);
      b.onclick = () => { colL.querySelectorAll('.sel').forEach((x) => x.classList.remove('sel')); selL = b; b.classList.add('sel'); App.speech.speak(p.en); tryMatch(); };
      colL.appendChild(b);
    });
    right.forEach((p) => {
      const b = h('button', { class: 'tile match', 'data-en': p.en }, p.vi);
      b.onclick = () => { colR.querySelectorAll('.sel').forEach((x) => x.classList.remove('sel')); selR = b; b.classList.add('sel'); tryMatch(); };
      colR.appendChild(b);
    });
    ctx.body.appendChild(h('div', { class: 'match-grid' }, colL, colR));
  }
});
