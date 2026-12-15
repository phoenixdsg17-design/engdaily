/*
 * Đọc và trả lời: đoạn văn (bấm từng câu để nghe) + câu hỏi trắc nghiệm.
 * Dữ liệu: { text, vi?, emoji?, q, options:[...], answer: chỉ số đáp án đúng, explain? }
 */
App.exercises.register('read', {
  title: (ex) => ex.title || 'Đọc và trả lời',
  render(ctx) {
    const { h } = App, ex = ctx.ex;
    if (ex.emoji) ctx.body.appendChild(h('div', { class: 'read-emoji' }, ex.emoji));
    const passage = h('div', { class: 'passage' });
    const sentences = ex.text.match(/[^.!?]+[.!?]+["”]?|[^.!?]+$/g) || [ex.text];
    passage.appendChild(App.h('button', { class: 'speak-btn', onclick: () => App.speech.speak(ex.text) }, '🔊'));
    sentences.forEach((s) => {
      passage.appendChild(h('span', { class: 'read-sent', onclick: () => App.speech.speak(s.trim()) }, s.trim() + ' '));
    });
    ctx.body.appendChild(passage);
    if (ex.vi) {
      const vi = h('div', { class: 'passage-vi hidden' }, ex.vi);
      ctx.body.appendChild(h('button', { class: 'link-btn small', onclick: (e) => { vi.classList.toggle('hidden'); e.target.textContent = vi.classList.contains('hidden') ? 'Xem bản dịch' : 'Ẩn bản dịch'; } }, 'Xem bản dịch'));
      ctx.body.appendChild(vi);
    }
    ctx.body.appendChild(h('div', { class: 'question' }, ex.q));
    const opts = h('div', { class: 'options' });
    let chosen = -1;
    ex.options.forEach((o, i) => {
      const b = h('button', { class: 'option' }, h('span', { class: 'radio' }), h('span', null, o));
      b.onclick = () => { opts.querySelectorAll('.option').forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); chosen = i; ctx.ready(true); };
      opts.appendChild(b);
    });
    ctx.body.appendChild(opts);
    ctx.onCheck = () => ({ correct: chosen === ex.answer, answer: ex.options[ex.answer], explain: ex.explain });
    ctx.onLock = () => {
      opts.classList.add('locked');
      [...opts.children].forEach((b, i) => { if (i === ex.answer) b.classList.add('right'); else if (i === chosen) b.classList.add('wrong'); });
    };
  }
});
