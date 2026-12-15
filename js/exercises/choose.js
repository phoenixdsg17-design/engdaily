/*
 * Chọn đáp án. Các chế độ (ex.mode):
 *  text          : đề là chữ (prompt tiếng Việt hoặc promptEn tiếng Anh), đáp án là chữ
 *  audio-options : đề tiếng Việt, đáp án là các nút nghe (phải nghe để chọn)
 *  listen        : nghe audio rồi chọn nghĩa
 *  dialog        : nhân vật nói một câu, trả lời câu hỏi hiểu
 *  dialog-reply  : chọn câu đáp lại phù hợp
 */
App.exercises.register('choose', {
  title: (ex) => ex.title || 'Chọn đáp án đúng',
  render(ctx) {
    const { h } = App, ex = ctx.ex, body = ctx.body;
    const mode = ex.mode || 'text';
    let chosen = null;

    // ----- Phần đề -----
    if (mode === 'dialog' || mode === 'dialog-reply') {
      body.appendChild(h('div', { class: 'chat' },
        h('div', { class: 'chat-row' }, h('div', { class: 'avatar' }, avatarFor(ex.who)),
          h('div', { class: 'chat-bubble' }, App.speakBtn(ex.line), h('b', null, App.tapSentence(ex.line))))));
      setTimeout(() => App.speech.speak(ex.line), 300);
    } else if (mode === 'listen') {
      body.appendChild(h('div', { class: 'center pad' }, App.speakBtn(ex.audio, { big: true })));
      setTimeout(() => App.speech.speak(ex.audio), 300);
      ctx.skip('Tôi không thể nghe lúc này', () => {
        body.querySelector('.center').appendChild(h('div', { class: 'reveal' }, ex.audio));
        skipWrap();
      });
    } else {
      const head = h('div', { class: 'prompt' });
      if (ex.emoji) head.appendChild(h('div', { class: 'prompt-emoji' }, ex.emoji));
      if (ex.promptEn) head.appendChild(h('div', { class: 'prompt-line' }, App.speakBtn(ex.promptEn), h('span', { class: 'en' }, App.tapSentence(ex.promptEn))));
      if (ex.prompt) head.appendChild(h('div', { class: 'prompt-line' }, h('span', { class: 'vi-dot' }), h('span', null, ex.prompt)));
      if (ex.image) head.appendChild(h('img', { class: 'prompt-img', src: ex.image, alt: '' }));
      body.appendChild(head);
      if (ex.promptEn && ex.autoplay !== false) setTimeout(() => App.speech.speak(ex.promptEn), 300);
    }
    function skipWrap() { /* đã hiện chữ, người học vẫn chọn tiếp */ }

    if (ex.question) body.appendChild(h('div', { class: 'question' }, ex.question));

    // ----- Các lựa chọn -----
    const opts = h('div', { class: 'options' + (mode === 'audio-options' ? ' audio' : '') });
    ex.options.forEach((o) => {
      let b;
      if (mode === 'audio-options') {
        b = h('button', { class: 'option audio-opt' }, h('span', { class: 'ico' }, '🔊'), App.wave(), h('span', { class: 'opt-text' }, o));
        b.onclick = () => { App.speech.speak(o); select(b, o); };
      } else {
        b = h('button', { class: 'option' }, h('span', { class: 'radio' }), h('span', null, o));
        b.onclick = () => { select(b, o); if (/^[A-Za-z]/.test(o) && mode !== 'text') App.speech.speak(o); };
      }
      b.dataset.value = o;
      opts.appendChild(b);
    });
    body.appendChild(opts);

    function select(b, o) {
      opts.querySelectorAll('.option').forEach((x) => x.classList.remove('sel'));
      b.classList.add('sel'); chosen = o; ctx.ready(true);
    }

    ctx.onCheck = () => {
      const correct = chosen === ex.answer;
      const isEn = /^[A-Za-z]/.test(ex.answer);
      return { correct, answer: ex.answer, explain: ex.explain,
        speakText: mode === 'dialog-reply' ? ex.answer : (isEn ? ex.answer : (ex.audio || ex.promptEn || null)) };
    };
    ctx.onLock = () => {
      opts.classList.add('locked');
      opts.querySelectorAll('.option').forEach((x) => {
        if (x.dataset.value === ex.answer) x.classList.add('right');
        else if (x.classList.contains('sel')) x.classList.add('wrong');
      });
    };
  }
});

/** Ảnh đại diện nhân vật theo tên */
function avatarFor(name) {
  const map = { Laura: '👩🏽', Charlie: '🧑🏼', Anna: '👩🏻', Tom: '👨🏻', Mai: '👩🏻‍💼', Nam: '👨🏻‍💼', Linh: '👧🏻', David: '👨🏽‍💼', Sarah: '👩🏼‍💼', Mike: '🧔🏻', Boss: '🧑🏻‍💼', Customer: '🧑🏽' };
  return map[name] || '🙂';
}
window.avatarFor = avatarFor;
