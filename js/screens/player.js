/* Màn hình làm bài: chạy một chuỗi bài tập, chấm điểm, hiện phản hồi, tổng kết. */
(function (App) {
  'use strict';
  const { h } = App;

  const PRAISE = ['Tuyệt vời!', 'Chính xác!', 'Giỏi lắm!', 'Rất tốt!', 'Xuất sắc!'];

  /**
   * App.play({ title, exercises, id, onFinish })
   *  - id: mã bài học (để lưu sao); bỏ trống với phiên luyện tập
   */
  App.play = function (opts) {
    const queue = opts.exercises.map((e) => Object.assign({}, e));
    if (!queue.length) { App.toast('Chưa có bài tập nào ở đây.'); return; }
    let total = queue.length, done = 0, idx = 0;
    const stats = { correct: 0, scored: 0, best: 0 };
    let combo = 0;
    const started = Date.now();
    let lastTick = Date.now(), activeSec = 0;
    const tick = () => { const now = Date.now(); activeSec += Math.min(90, (now - lastTick) / 1000); lastTick = now; };

    // ----- Khung giao diện -----
    const bar = h('div', { class: 'progress-fill' });
    const comboEl = h('div', { class: 'combo' });
    const titleEl = h('h2', { class: 'ex-title' });
    const body = h('div', { class: 'ex-body' });
    const feedback = h('div', { class: 'feedback' });
    const skipWrap = h('div', { class: 'skip-wrap' });
    const mainBtn = h('button', { class: 'btn primary main-btn', disabled: true }, 'Kiểm tra');
    const exitBtn = h('button', { class: 'icon-btn', title: 'Thoát', 'aria-label': 'Thoát' }, '✕');
    const root = h('div', { class: 'player' },
      h('div', { class: 'player-top' }, exitBtn, h('div', { class: 'progress' }, bar), comboEl),
      h('div', { class: 'player-main' }, titleEl, body),
      feedback,
      h('div', { class: 'player-bottom' }, skipWrap, mainBtn));
    document.body.appendChild(root);
    document.body.classList.add('no-scroll');

    let phase = 'answer';   // answer | feedback | continue
    let ctx = null;

    function close() {
      App.speech.stop(); App.speech.stopListening();
      document.removeEventListener('keydown', onKey);
      root.remove();
      document.body.classList.remove('no-scroll');
    }

    exitBtn.onclick = async () => {
      if (await App.confirmBox('Bạn muốn dừng bài học? Kết quả bài này sẽ không được lưu.', 'Dừng')) {
        tick(); App.store.addTime(activeSec); close(); opts.onExit && opts.onExit();
      }
    };

    function onKey(e) {
      if (!root.isConnected) { document.removeEventListener('keydown', onKey); return; }
      if (e.key !== 'Enter' || e.shiftKey) return;
      if (document.querySelector('.sheet-back')) return;
      if (!mainBtn.disabled) { e.preventDefault(); mainBtn.click(); }
    }
    document.addEventListener('keydown', onKey);

    function updateBar() { bar.style.width = Math.round((done / total) * 100) + '%'; }

    function render() {
      tick();
      const ex = queue[idx];
      const def = App.exercises.get(ex.type);
      body.innerHTML = ''; skipWrap.innerHTML = ''; feedback.className = 'feedback'; feedback.innerHTML = '';
      body.scrollTop = 0;
      phase = 'answer';
      mainBtn.className = 'btn primary main-btn';
      mainBtn.textContent = 'Kiểm tra';
      mainBtn.disabled = true;
      if (!def) { console.warn('Không có dạng bài', ex.type); next(); return; }
      titleEl.textContent = typeof def.title === 'function' ? def.title(ex) : (ex.title || def.title || '');
      if (ex.badge) titleEl.prepend(h('div', { class: 'badge-line' }, ex.badge));
      ctx = {
        ex, body,
        ready: (b) => { if (phase === 'answer') mainBtn.disabled = !b; },
        onCheck: null, onLock: null,
        submit: (r) => showResult(r),
        speak: (t, r) => App.speech.speak(t, r),
        skip: (label, fn) => {
          skipWrap.innerHTML = '';
          skipWrap.appendChild(h('button', { class: 'link-btn', onclick: () => { fn ? fn() : skipEx(); } }, label));
        },
        continueOnly: (label = 'Tiếp tục') => {
          phase = 'continue'; mainBtn.disabled = false; mainBtn.textContent = label;
        },
        setMain: (label, enabled = true) => { mainBtn.textContent = label; mainBtn.disabled = !enabled; },
        def
      };
      App._current = ctx; // để gỡ lỗi / kiểm thử
      def.render(ctx);
    }

    function skipEx() {
      App.speech.stop(); App.speech.stopListening();
      done++; next();
    }

    function showResult(r) {
      if (phase === 'feedback') return;
      phase = 'feedback';
      const ex = queue[idx], def = App.exercises.get(ex.type);
      ctx.onLock && ctx.onLock();
      skipWrap.innerHTML = '';
      const scored = def.scored !== false && !r.unscored;
      if (scored) {
        stats.scored++;
        if (r.correct) { stats.correct++; combo++; stats.best = Math.max(stats.best, combo); }
        else {
          combo = 0;
          if (!ex._retry) { queue.push(Object.assign({}, ex, { _retry: true })); total++; }
        }
      }
      // Cập nhật ôn tập ngắt quãng cho từ vựng
      const wl = r.words || (ex.wordRef ? [{ en: ex.wordRef, correct: r.correct }] : []);
      wl.forEach((w) => App.store.reviewWord(w.en, w.correct));
      done++; updateBar();

      App.beep(r.correct ? 'ok' : 'bad');
      comboEl.textContent = combo >= 2 ? '🔥 ' + combo : '';

      if (!r.silent) {
        const good = r.correct;
        feedback.className = 'feedback show ' + (good ? 'good' : 'bad');
        const head = good ? (r.label || (r.typo ? 'Gần đúng! Chú ý chính tả' : App.pick(PRAISE))) : (r.label || 'Chưa đúng rồi');
        feedback.appendChild(h('div', { class: 'fb-head' }, h('span', { class: 'fb-ico' }, good ? '✔' : '✖'), head,
          r.speakText ? App.speakBtn(r.speakText) : null));
        if (combo >= 3 && good) feedback.prepend(h('div', { class: 'fb-combo' }, `🔥 ${combo} đáp án đúng liên tiếp!`));
        if (r.answer) feedback.appendChild(h('div', { class: 'fb-answer' }, good ? '' : 'Đáp án đúng: ', h('b', null, r.answer)));
        if (r.note) feedback.appendChild(h('div', { class: 'fb-note' }, r.note));
        if (r.noteHtml) feedback.appendChild(h('div', { class: 'fb-note fb-rich' }, r.noteHtml));
        const explain = r.explain || ex.explain;
        if (explain) {
          feedback.appendChild(h('button', { class: 'btn explain', onclick: () => {
            App.sheet(h('div', { class: 'explain-box' }, h('div', { class: 'explain-tag' }, '✨ Giải thích đáp án'), h('div', { html: explain })));
          } }, good ? '✨ Giải thích đáp án' : '✨ Lỗi sai của tôi là gì?'));
        }
        if (r.speakText && r.autoSpeak !== false) App.speech.speak(r.speakText);
      }
      mainBtn.disabled = false;
      mainBtn.textContent = 'Tiếp theo';
      mainBtn.className = 'btn main-btn ' + (r.correct ? 'success' : 'danger');
      if (r.silent) { next(); }
    }

    function next() {
      App.speech.stop();
      idx++;
      if (idx >= queue.length) finish();
      else render();
    }

    mainBtn.onclick = () => {
      if (phase === 'answer') {
        if (ctx && ctx.onCheck) { const r = ctx.onCheck(); if (r) showResult(r); }
      } else if (phase === 'continue') {
        done++; updateBar(); next();
      } else next();
    };

    function finish() {
      tick();
      const acc = stats.scored ? stats.correct / stats.scored : 1;
      const xp = 5 + stats.correct * 2 + (acc === 1 ? 5 : 0);
      App.store.addTime(activeSec);
      App.store.addXP(xp);
      const newDay = App.store.markStudied();
      let stars = 0;
      if (opts.id) stars = App.store.finishLesson(opts.id, acc);
      App.beep('done'); App.confetti();
      const mins = Math.max(1, Math.round((Date.now() - started) / 60000));
      document.removeEventListener('keydown', onKey);
      root.innerHTML = '';
      const st = App.store.get();
      root.appendChild(h('div', { class: 'finish' },
        h('div', { class: 'finish-emoji' }, acc >= 0.9 ? '🏆' : acc >= 0.7 ? '🎉' : '💪'),
        h('h1', null, opts.doneTitle || 'Hoàn thành!'),
        h('p', { class: 'muted' }, acc >= 0.9 ? 'Bạn đã trả lời gần như đúng hết. Quá giỏi!' : acc >= 0.7 ? 'Làm tốt lắm, tiếp tục phát huy nhé!' : 'Cố lên, ôn lại thêm một lần sẽ nhớ lâu hơn.'),
        stars ? h('div', { class: 'stars big' }, [1, 2, 3].map((i) => h('span', { class: i <= stars ? 'on' : '' }, '★'))) : null,
        h('div', { class: 'stat-row' },
          h('div', { class: 'stat-card xp' }, h('small', null, 'TỔNG XP'), h('b', null, '+' + xp)),
          h('div', { class: 'stat-card time' }, h('small', null, 'THỜI GIAN'), h('b', null, mins + ' phút')),
          h('div', { class: 'stat-card acc' }, h('small', null, acc === 1 ? 'HOÀN HẢO' : 'CHÍNH XÁC'), h('b', null, Math.round(acc * 100) + '%'))),
        newDay ? h('div', { class: 'streak-note' }, `🔥 Chuỗi ${st.streak.count} ngày học liên tiếp!`) : null,
        h('div', { class: 'goal-note' }, `Hôm nay: ${App.store.minutesToday()}/${st.settings.goal} phút`),
        h('button', { class: 'btn primary wide', onclick: () => { close(); opts.onFinish && opts.onFinish({ acc, xp, stars }); } }, 'Tiếp tục')));
    }

    updateBar();
    render();
  };
})(window.App);
