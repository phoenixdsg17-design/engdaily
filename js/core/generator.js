/*
 * Bộ sinh bài tập tự động.
 * Người soạn bài chỉ cần khai báo từ vựng, câu mẫu, bảng ngữ pháp, hội thoại, bài đọc.
 * Hàm build(lesson) sẽ biến chúng thành một chuỗi bài tập đa dạng.
 */
(function (App) {
  'use strict';
  const { shuffle, sample, words: tokenize } = App;

  App.content = App.content || { levels: [], stories: [], writing: [] };

  /** Đăng ký một cấp độ (gọi từ các file js/content/*.js) */
  App.addLevel = function (level) {
    level.units.forEach((u, ui) => u.lessons.forEach((l, li) => {
      l.level = level.id; l.unit = u;
      l.id = l.id || `${level.id}-${ui + 1}-${li + 1}`.toLowerCase();
    }));
    App.content.levels.push(level);
  };
  /** Thêm một phần (unit) vào cấp độ đã có */
  App.addUnit = function (levelId, unit) {
    const level = App.content.levels.find((l) => l.id === levelId);
    if (!level) return;
    const ui = level.units.length;
    unit.lessons.forEach((l, li) => { l.level = level.id; l.unit = unit; l.id = l.id || `${level.id}-${ui + 1}-${li + 1}`.toLowerCase(); });
    level.units.push(unit);
  };
  App.allLessons = () => App.content.levels.flatMap((lv) => lv.units.flatMap((u) => u.lessons));
  App.findLesson = (id) => App.allLessons().find((l) => l.id === id);

  // Chuẩn hoá dữ liệu gọn của người soạn về dạng object
  const W = (w) => Array.isArray(w) ? { en: w[0], vi: w[1], emoji: w[2] || '' } : w;
  const S = (s) => Array.isArray(s) ? Object.assign({ en: s[0], vi: s[1] }, s[2] || {}) : s;
  App.normWord = W; App.normSentence = S;

  const STOP = new Set(['the', 'a', 'an', 'to', 'of', 'in', 'on', 'at', 'is', 'are', 'i', 'you', 'it', 'and', 'my', 'your', 'he', 'she', 'we', 'they', 'for', 'this', 'that']);

  /** Chọn từ quan trọng để đục lỗ (nghe & điền) */
  function focusWord(s) {
    const toks = s.en.replace(/[.,!?;:"]/g, '').split(/\s+/);
    if (s.focus) { const f = toks.find((t) => t.toLowerCase() === s.focus.toLowerCase()); if (f) return f; }
    const cand = toks.filter((t) => !STOP.has(t.toLowerCase()));
    return (cand.length ? cand : toks).sort((a, b) => b.length - a.length)[0];
  }

  /** Thẻ ô chữ cho bài xếp câu, có thêm từ gây nhiễu */
  function tilesFor(sentence, pool, nDistract = 2) {
    const toks = sentence.replace(/[.,!?;:"]/g, '').split(/\s+/).filter(Boolean);
    const lower = new Set(toks.map((t) => t.toLowerCase()));
    const extra = shuffle([...new Set(pool)].filter((p) => !lower.has(p.toLowerCase()))).slice(0, nDistract);
    return shuffle(toks.concat(extra));
  }

  function wordDrills(ws, allWs) {
    const out = [];
    ws.forEach((w, i) => {
      const others = allWs.filter((x) => x.en !== w.en);
      if (others.length < 1) return;
      const kind = i % 3;
      if (kind === 0) {
        // Thấy nghĩa tiếng Việt → chọn từ tiếng Anh qua audio
        out.push({ type: 'choose', mode: 'audio-options', prompt: w.vi, emoji: w.emoji, answer: w.en,
          options: shuffle([w.en, ...sample(others, 1).map((o) => o.en)]), wordRef: w.en, title: 'Chọn bản dịch' });
      } else if (kind === 1) {
        // Nghe từ → chọn nghĩa
        out.push({ type: 'choose', mode: 'listen', audio: w.en, answer: w.vi,
          options: shuffle([w.vi, ...sample(others, 1).map((o) => o.vi)]), wordRef: w.en, title: 'Bạn nghe thấy gì?' });
      } else {
        // Gõ chính tả từ
        out.push({ type: 'spell', word: w.en, vi: w.vi, emoji: w.emoji, wordRef: w.en });
      }
    });
    return out;
  }

  const SENTENCE_KINDS = ['build', 'listen-type', 'choose-vi', 'speak', 'listen-build', 'type'];

  function sentenceDrill(s, i, ctxPool, allSentences) {
    const kind = s.kind || SENTENCE_KINDS[i % SENTENCE_KINDS.length];
    const base = { explain: s.explain, en: s.en, vi: s.vi };
    switch (kind) {
      case 'build':
        return Object.assign(base, { type: 'build', prompt: s.vi, answer: s.en, alt: s.alt, tiles: tilesFor(s.en, ctxPool), title: 'Xếp thành câu' });
      case 'listen-build':
        return Object.assign(base, { type: 'build', audio: s.en, answer: s.en, alt: s.alt, tiles: tilesFor(s.en, ctxPool, 2), title: 'Nghe và xếp câu' });
      case 'listen-type': {
        const blank = focusWord(s);
        return Object.assign(base, { type: 'listen-type', sentence: s.en, blank, title: 'Bạn nghe thấy gì?' });
      }
      case 'choose-vi': {
        const others = allSentences.filter((x) => x.en !== s.en).map((x) => x.vi);
        if (!others.length) return Object.assign(base, { type: 'build', prompt: s.vi, answer: s.en, tiles: tilesFor(s.en, ctxPool), title: 'Xếp thành câu' });
        return Object.assign(base, { type: 'choose', mode: 'text', promptEn: s.en, answer: s.vi,
          options: shuffle([s.vi, ...sample(others, 2)]), title: 'Chọn nghĩa đúng' });
      }
      case 'speak':
        return Object.assign(base, { type: 'speak', sentence: s.en, vi: s.vi, title: 'Nghe và lặp lại' });
      case 'type':
      default:
        return Object.assign(base, { type: 'type', prompt: s.vi, answer: [s.en].concat(s.alt || []), title: 'Nhập bản dịch' });
    }
  }

  /** Sinh chuỗi bài tập cho một bài học */
  App.buildLesson = function (lesson) {
    if (lesson.seq) return typeof lesson.seq === 'function' ? lesson.seq() : lesson.seq.slice();
    const ws = (lesson.words || []).map(W);
    const ss = (lesson.sentences || []).map(S);
    const seq = [];

    if (lesson.intro) seq.push({ type: 'info', variant: 'topic', title: lesson.intro.title || lesson.title, text: lesson.intro.text, emoji: lesson.icon });

    if (ws.length) {
      seq.push({ type: 'words', words: ws });
      for (let i = 0; i < ws.length; i += 5) seq.push({ type: 'match', pairs: ws.slice(i, i + 5) });
    }

    if (lesson.tip) seq.push({ type: 'info', variant: 'tip', title: lesson.tipTitle || 'Mẹo ngữ pháp', html: lesson.tip });
    if (lesson.table) seq.push(Object.assign({ type: 'grammar-table' }, lesson.table));

    const pool = ss.flatMap((s) => s.en.replace(/[.,!?;:"]/g, '').split(/\s+/)).concat(ws.map((w) => w.en));
    const drills = [];
    drills.push(...wordDrills(ws.slice(0, 6), ws));
    ss.forEach((s, i) => drills.push(sentenceDrill(s, i, pool, ss)));
    // Xen kẽ bài từ vựng và bài câu để đỡ nhàm
    const wd = drills.filter((d) => d.wordRef), sd = drills.filter((d) => !d.wordRef);
    while (wd.length || sd.length) {
      if (wd.length) seq.push(wd.shift());
      if (sd.length) seq.push(sd.shift());
      if (sd.length) seq.push(sd.shift());
    }

    (lesson.dialogs || []).forEach((d) => {
      if (d.q) seq.push({ type: 'choose', mode: 'dialog', who: d.who, line: d.line, question: d.q, options: d.options, answer: d.options[d.answer], title: 'Nghe và trả lời' });
      if (d.replies) seq.push({ type: 'choose', mode: 'dialog-reply', who: d.who, line: d.line, question: 'Chọn câu đáp phù hợp', options: d.replies, answer: d.replies[d.reply], title: 'Nghe và trả lời', explain: d.explain });
      if (d.replies && d.speakReply !== false) seq.push({ type: 'speak', sentence: d.replies[d.reply], vi: d.replyVi || '', who: d.who, line: d.line, title: 'Nói câu trả lời' });
    });

    if (lesson.reading) [].concat(lesson.reading).forEach((r) => seq.push(Object.assign({ type: 'read', title: 'Đọc và trả lời' }, r)));
    if (lesson.extra) seq.push(...lesson.extra);
    return seq;
  };

  /** Bài ôn từ vựng từ Sổ tay */
  App.buildReview = function (list) {
    const ws = list.map((w) => ({ en: w.en, vi: w.vi, emoji: w.emoji }));
    const all = App.store.allWords().map((w) => ({ en: w.en, vi: w.vi, emoji: w.emoji }));
    const seq = [];
    if (ws.length >= 3) seq.push({ type: 'match', pairs: ws.slice(0, 5) });
    ws.forEach((w, i) => {
      const others = all.filter((x) => x.en !== w.en);
      const k = i % 3;
      if (k === 0 && others.length) seq.push({ type: 'choose', mode: 'text', promptEn: w.en, answer: w.vi, options: shuffle([w.vi, ...sample(others, 2).map((o) => o.vi)]), wordRef: w.en, title: 'Chọn nghĩa đúng' });
      else if (k === 1 && others.length) seq.push({ type: 'choose', mode: 'listen', audio: w.en, answer: w.vi, options: shuffle([w.vi, ...sample(others, 2).map((o) => o.vi)]), wordRef: w.en, title: 'Bạn nghe thấy gì?' });
      else seq.push({ type: 'spell', word: w.en, vi: w.vi, emoji: w.emoji, wordRef: w.en });
    });
    return seq;
  };

  /**
   * Ôn bài cũ trước khi học bài mới (mỗi ngày một lần):
   * câu của 2 bài học gần nhất + các từ đến hạn ôn trong Sổ tay.
   */
  App.buildWarmup = function () {
    const st = App.store.get();
    const recent = App.allLessons().filter((l) => st.lessons[l.id])
      .sort((a, b) => (st.lessons[b.id].at || 0) - (st.lessons[a.id].at || 0)).slice(0, 2);
    if (!recent.length) return [];
    const ss = sample(recent.flatMap((l) => (l.sentences || []).map(S)), 4);
    const pool = recent.flatMap((l) => (l.sentences || []).map(S)).flatMap((s) => s.en.replace(/[.,!?;:"]/g, '').split(/\s+/));
    const kinds = ['listen-type', 'build', 'speak', 'type'];
    const drills = ss.map((s, i) => sentenceDrill(Object.assign({}, s, { kind: kinds[i % kinds.length] }), i, pool, ss));
    const due = App.store.dueWords().slice(0, 5);
    const words = due.length ? App.buildReview(due).filter((e) => e.type !== 'match') : [];
    const gap = st.streak.last ? App.daysBetween(st.streak.last, App.localDate()) : 0;
    const intro = {
      type: 'info', variant: 'tip', title: gap > 1 ? 'Chào mừng bạn trở lại!' : 'Ôn bài cũ',
      html: (gap > 1 ? `Bạn đã nghỉ ${gap - 1} ngày, không sao cả! Bài học vẫn được giữ nguyên. ` : '') +
        'Trước khi học bài mới, cùng ôn nhanh: <b>' + recent.map((l) => App.esc(l.title)).join('</b>, <b>') + '</b>' +
        (due.length ? ` và <b>${due.length}</b> từ vựng đến hạn ôn.` : '.')
    };
    const seq = [intro];
    while (drills.length || words.length) {
      if (words.length) seq.push(words.shift());
      if (drills.length) seq.push(drills.shift());
    }
    return seq.map((e, i) => i ? Object.assign(e, { badge: '🔁 ÔN BÀI CŨ' }) : e);
  };

  /** Câu từ các bài đã học (để luyện nghe / nói) */
  App.learnedSentences = function () {
    const done = App.store.get().lessons;
    let ls = App.allLessons().filter((l) => done[l.id]);
    if (!ls.length) ls = App.allLessons().slice(0, 3);
    return ls.flatMap((l) => (l.sentences || []).map(S));
  };
  App.buildListening = function (n = 8) {
    const ss = sample(App.learnedSentences(), n);
    const pool = ss.flatMap((s) => tokenize(s.en));
    return ss.map((s, i) => i % 2 ? sentenceDrill(Object.assign({}, s, { kind: 'listen-build' }), i, pool, ss) : sentenceDrill(Object.assign({}, s, { kind: 'listen-type' }), i, pool, ss));
  };
  App.buildSpeaking = function (n = 6) {
    return sample(App.learnedSentences(), n).map((s) => ({ type: 'speak', sentence: s.en, vi: s.vi, title: 'Nghe và lặp lại' }));
  };
  App.buildTranslate = function (n = 6) {
    const ss = sample(App.learnedSentences(), n);
    return ss.map((s) => ({ type: 'type', prompt: s.vi, answer: [s.en].concat(s.alt || []), explain: s.explain, title: 'Nhập bản dịch' }));
  };
})(window.App);
