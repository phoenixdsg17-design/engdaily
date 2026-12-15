/* Gõ bản dịch tiếng Anh cho câu tiếng Việt. Chấp nhận lỗi chính tả nhỏ và các đáp án thay thế. */
App.exercises.register('type', {
  title: (ex) => ex.title || 'Nhập bản dịch',
  render(ctx) {
    const { h } = App, ex = ctx.ex;
    if (ex.fill) ctx.body.appendChild(h('div', { class: 'blank-line' }, ex.prompt));
    else ctx.body.appendChild(h('div', { class: 'prompt' }, h('div', { class: 'prompt-line' }, h('span', { class: 'vi-dot' }), h('span', null, ex.prompt))));
    const ta = h(ex.fill ? 'input' : 'textarea', { class: ex.fill ? 'spell-input' : 'type-area', placeholder: ex.fill ? 'Gõ từ cần điền...' : 'Gõ câu tiếng Anh...', autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false', rows: 3 });
    ta.addEventListener('input', () => ctx.ready(ta.value.trim().length > 0));
    ta.addEventListener('keydown', (e) => { if (e.key === 'Enter') e.preventDefault(); });
    ctx.body.appendChild(ta);
    setTimeout(() => ta.focus(), 200);
    ctx.onCheck = () => {
      const r = App.checkTyped(ta.value, ex.answer);
      const main = Array.isArray(ex.answer) ? ex.answer[0] : ex.answer;
      return { correct: r.ok, typo: r.typo, answer: r.ok ? r.best : main, explain: ex.explain, speakText: r.ok ? r.best : main };
    };
    ctx.onLock = () => { ta.disabled = true; };
  }
});
