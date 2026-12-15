/* Viết chính tả một từ: thấy nghĩa tiếng Việt, gõ từ tiếng Anh. Có nút Trợ giúp hiện từng chữ cái. */
App.exercises.register('spell', {
  title: 'Nhập vào bản dịch',
  render(ctx) {
    const { h } = App, ex = ctx.ex, word = ex.word;
    let hints = 1;
    ctx.body.appendChild(h('div', { class: 'prompt' },
      ex.emoji ? h('div', { class: 'prompt-emoji' }, ex.emoji) : null,
      h('div', { class: 'prompt-line' }, h('span', { class: 'vi-dot' }), h('span', null, ex.vi))));
    const letters = h('div', { class: 'letters' });
    const input = h('input', { class: 'spell-input', autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false', placeholder: 'Gõ từ tiếng Anh' });
    function draw() {
      letters.innerHTML = '';
      const typed = input.value;
      [...word].forEach((c, i) => {
        if (c === ' ') { letters.appendChild(h('span', { class: 'gap' })); return; }
        const shown = typed[i] || (i < hints ? word[i] : '');
        letters.appendChild(h('span', { class: 'letter' + (typed[i] ? ' typed' : i < hints ? ' hint' : '') }, shown));
      });
    }
    input.addEventListener('input', () => { draw(); ctx.ready(input.value.trim().length > 0); });
    const help = h('button', { class: 'chip-btn', onclick: () => { if (hints < word.length) { hints++; draw(); } input.focus(); } }, 'Trợ giúp');
    ctx.body.appendChild(letters);
    ctx.body.appendChild(input);
    ctx.body.appendChild(h('div', { class: 'center' }, help));
    draw();
    setTimeout(() => input.focus(), 200);
    ctx.onCheck = () => {
      const ok = App.normalize(input.value) === App.normalize(word);
      return { correct: ok, answer: `${word} – ${ex.vi}`, speakText: word };
    };
    ctx.onLock = () => { input.disabled = true; help.disabled = true; };
  }
});
