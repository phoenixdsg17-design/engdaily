/* Nghe và lặp lại: người học nói vào micro, app so từng từ và chấm điểm phát âm. */
App.exercises.register('speak', {
  title: (ex) => ex.title || 'Nghe và lặp lại',
  render(ctx) {
    const { h } = App, ex = ctx.ex;
    let attempts = 0, last = null;

    if (ex.line) {
      ctx.body.appendChild(h('div', { class: 'chat' },
        h('div', { class: 'chat-row' }, h('div', { class: 'avatar' }, window.avatarFor(ex.who)),
          h('div', { class: 'chat-bubble' }, App.speakBtn(ex.line), h('b', null, ex.line)))));
    }
    const words = h('div', { class: 'speak-words' });
    ex.sentence.split(/\s+/).forEach((w) => words.appendChild(h('span', { class: 'sw' }, w)));
    const card = h('div', { class: 'speak-card' + (ex.line ? ' reply' : '') }, App.speakBtn(ex.sentence), words,
      ex.vi ? h('div', { class: 'speak-vi' }, ex.vi) : null);
    ctx.body.appendChild(card);
    setTimeout(() => App.speech.speak(ex.sentence), 300);

    const heard = h('div', { class: 'heard' });
    const status = h('div', { class: 'speak-status' });
    ctx.body.appendChild(heard);

    if (!App.speech.canListen) {
      ctx.body.appendChild(h('div', { class: 'notice' }, '🎤 Trình duyệt này chưa hỗ trợ nhận giọng nói. Hãy mở app bằng Chrome hoặc Edge (qua file run.bat). Bây giờ bạn hãy tự đọc to câu trên 3 lần rồi bấm Tiếp tục.'));
      ctx.continueOnly('Tiếp tục');
      return;
    }

    const mic = h('button', { class: 'mic-btn' }, h('span', null, '🎤'), h('span', { class: 'mic-label' }, 'Ấn và nói'));
    ctx.body.appendChild(h('div', { class: 'mic-wrap' }, status, mic));
    ctx.skip('Tôi không thể nói lúc này', () => ctx.submit({ correct: true, unscored: true, silent: true }));

    let listening = false;
    mic.onclick = async () => {
      if (listening) { App.speech.stopListening(); return; }
      listening = true;
      mic.classList.add('on'); mic.querySelector('.mic-label').textContent = 'Đang nghe... (bấm để dừng)';
      status.textContent = ''; status.className = 'speak-status';
      heard.textContent = '';
      let said = '';
      try {
        said = await App.speech.listen({ onInterim: (t) => { heard.textContent = '“' + t + '”'; } });
      } catch (e) {
        listening = false; mic.classList.remove('on'); mic.querySelector('.mic-label').textContent = 'Ấn và nói';
        status.textContent = e.message === 'not-allowed' ? 'Bạn cần cho phép dùng micro (biểu tượng ổ khoá trên thanh địa chỉ).' : 'Không nghe được (' + e.message + '). Thử lại nhé.';
        status.className = 'speak-status warn';
        return;
      }
      listening = false;
      mic.classList.remove('on'); mic.querySelector('.mic-label').textContent = 'Nói lại';
      attempts++;
      if (!said) { status.textContent = 'Mình chưa nghe thấy gì. Nói to và rõ hơn nhé.'; status.className = 'speak-status warn'; return; }
      heard.textContent = '“' + said + '”';
      const r = App.compareWords(ex.sentence, said);
      last = r;
      [...words.children].forEach((el, i) => { el.className = 'sw ' + (r.marks[i] && r.marks[i].ok ? 'ok' : 'miss'); });
      if (r.ratio >= 0.85) {
        status.textContent = 'Hoàn hảo!'; status.className = 'speak-status good';
        ctx.submit({ correct: true, label: attempts > 1 ? `Diễn giả xuất sắc! Bạn đã luyện ${attempts} lần` : 'Hoàn hảo!', speakText: null });
      } else if (r.ratio >= 0.5) {
        status.innerHTML = '<b>Gần đúng rồi!</b> Thử lần nữa nhé, hoặc bấm Tiếp tục.'; status.className = 'speak-status close';
        ctx.ready(true);
      } else {
        status.textContent = attempts >= 3 ? 'Chưa khớp lắm. Bạn có thể tạm bỏ qua.' : 'Chưa khớp lắm, nghe lại rồi thử lần nữa nhé.';
        status.className = 'speak-status warn';
        if (attempts >= 3) ctx.skip('Tạm thời bỏ qua', () => ctx.submit({ correct: false, unscored: true, silent: true }));
      }
    };
    ctx.onCheck = () => ({ correct: true, label: 'Gần đúng! Cố gắng phát âm rõ các từ màu đỏ', speakText: ex.sentence, autoSpeak: false });
    ctx.onLock = () => { mic.disabled = true; };
  }
});
