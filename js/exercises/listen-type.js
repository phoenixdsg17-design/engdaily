/* Nghe câu và gõ từ còn thiếu vào chỗ trống. */
App.exercises.register('listen-type', {
  title: (ex) => ex.title || 'Bạn nghe thấy gì?',
  render(ctx) {
    const { h } = App, ex = ctx.ex;
    const box = h('div', { class: 'audio-box' }, App.speakBtn(ex.sentence), App.wave(30));
    box.onclick = () => App.speech.speak(ex.sentence);
    ctx.body.appendChild(box);
    setTimeout(() => App.speech.speak(ex.sentence), 300);

    const parts = ex.sentence.split(/(\s+)/);
    let done = false;
    const input = h('input', { class: 'blank-input', autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false', size: Math.max(4, ex.blank.length + 1) });
    const line = h('div', { class: 'blank-line' });
    parts.forEach((p) => {
      if (!done && p.replace(/[.,!?;:"]/g, '') === ex.blank) { done = true; line.appendChild(input); const tail = p.slice(ex.blank.length); if (tail) line.appendChild(document.createTextNode(tail)); }
      else line.appendChild(document.createTextNode(p));
    });
    ctx.body.appendChild(line);
    input.addEventListener('input', () => ctx.ready(input.value.trim().length > 0));
    setTimeout(() => input.focus(), 250);
    ctx.skip('Tôi không thể nghe lúc này', () => {
      // Hiện các lựa chọn thay vì phải gõ
      const pool = App.shuffle([ex.blank].concat(App.words(ex.sentence).filter((w) => w !== ex.blank.toLowerCase()).slice(0, 3)));
      const opts = h('div', { class: 'bank' });
      pool.forEach((w) => opts.appendChild(h('button', { class: 'tile', onclick: () => { input.value = w; ctx.ready(true); } }, w)));
      ctx.body.appendChild(opts);
    });
    ctx.onCheck = () => {
      const ok = App.normalize(input.value) === App.normalize(ex.blank);
      return { correct: ok, answer: ex.sentence, explain: ex.explain, speakText: ex.sentence, note: ex.vi ? 'Nghĩa: ' + ex.vi : '' };
    };
    ctx.onLock = () => { input.disabled = true; };
  }
});
