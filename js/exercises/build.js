/* Xếp các ô chữ thành câu đúng (đề tiếng Việt hoặc nghe audio). */
App.exercises.register('build', {
  title: (ex) => ex.title || 'Xếp thành câu',
  render(ctx) {
    const { h } = App, ex = ctx.ex;
    if (ex.audio) {
      ctx.body.appendChild(h('div', { class: 'audio-box' }, App.speakBtn(ex.audio, { big: false }), App.wave(30)));
      ctx.body.querySelector('.audio-box').onclick = () => App.speech.speak(ex.audio);
      setTimeout(() => App.speech.speak(ex.audio), 300);
    } else {
      ctx.body.appendChild(h('div', { class: 'prompt' }, h('div', { class: 'prompt-line' }, h('span', { class: 'vi-dot' }), h('span', null, ex.prompt))));
    }
    const answer = h('div', { class: 'answer-zone' });
    const bank = h('div', { class: 'bank' });
    ex.tiles.forEach((t, i) => {
      const slot = h('span', { class: 'slot' });
      const tile = h('button', { class: 'tile' }, t);
      tile.onclick = () => {
        if (tile.parentNode === slot) { answer.appendChild(tile); if (/^[A-Za-z]/.test(t)) App.speech.speak(t); }
        else { slot.appendChild(tile); }
        ctx.ready(answer.children.length > 0);
      };
      slot.appendChild(tile);
      bank.appendChild(slot);
    });
    ctx.body.appendChild(answer);
    ctx.body.appendChild(bank);

    ctx.onCheck = () => {
      const said = [...answer.children].map((t) => t.textContent).join(' ');
      const ok = [ex.answer].concat(ex.alt || []).some((a) => App.normalize(a) === App.normalize(said));
      return { correct: ok, answer: ex.answer, explain: ex.explain, speakText: ex.answer,
        note: ex.audio && ex.vi ? 'Nghĩa: ' + ex.vi : (ex.prompt ? '' : '') };
    };
    ctx.onLock = () => { answer.classList.add('locked'); bank.classList.add('locked'); };
  }
});
