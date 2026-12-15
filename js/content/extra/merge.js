/*
 * Ghép nội dung bổ sung (vocab.js + grammar.js) vào lộ trình.
 * - Mỗi bộ từ vựng → một bài “Từ vựng chủ đề” (câu ví dụ thành bài luyện câu).
 * - Mỗi bài ngữ pháp → một bài “Ngữ pháp trọng tâm” (quy tắc + ví dụ + câu hỏi trắc nghiệm / điền từ).
 * Các bài này được thêm thành một phần mới ở cuối mỗi cấp độ.
 */
(function (App) {
  'use strict';
  const EA = window.EA && window.EA.content;
  if (!EA) return;
  const EMOJI = { daily: '🏡', office: '🏢', meeting: '🗂️', career: '🚀', advanced: '🎓' };

  function vocabLesson(deck) {
    return {
      id: 'x-vocab-' + deck.id,
      title: 'Từ vựng: ' + deck.title,
      icon: EMOJI[deck.id] || '📚',
      goal: `${deck.words.length} từ chủ đề “${deck.title}”, có phiên âm và câu ví dụ.`,
      words: deck.words.map((w) => ({ en: w.w, vi: w.vi, ipa: w.ipa, pos: w.pos })),
      sentences: deck.words.filter((w) => w.ex).slice(0, 8).map((w) => ({ en: w.ex, vi: w.exVi, focus: w.w.split(' ')[0] }))
    };
  }

  function grammarLesson(g) {
    const tip = '<ul>' + g.rules.map((r) => '<li>' + r + '</li>').join('') + '</ul>' +
      (g.examples || []).map(([en, vi]) => `<div>• <em>${App.esc(en)}</em><br><small>${App.esc(vi)}</small></div>`).join('');
    const quiz = (g.quiz || []).map((q) => q.fill
      ? { type: 'type', fill: true, title: 'Điền vào chỗ trống', prompt: q.q, answer: q.fill, explain: q.explain }
      : { type: 'choose', mode: 'text', title: 'Chọn đáp án đúng', question: q.q, options: q.options, answer: q.options[q.answer], explain: q.explain });
    return {
      id: 'x-' + g.id,
      title: g.title,
      icon: '📐',
      goal: g.summary,
      tipTitle: g.title,
      tip,
      sentences: (g.examples || []).map(([en, vi]) => ({ en, vi })),
      extra: quiz
    };
  }

  const byLevel = {};
  (EA.vocab || []).forEach((d) => (byLevel[d.level] = byLevel[d.level] || []).push(vocabLesson(d)));
  (EA.grammar || []).forEach((g) => (byLevel[g.level] = byLevel[g.level] || []).push(grammarLesson(g)));

  Object.entries(byLevel).forEach(([lv, lessons]) => {
    App.addUnit(lv, { title: 'Ôn luyện chuyên đề', desc: 'Từ vựng theo chủ đề và ngữ pháp trọng tâm', color: '#64748b', lessons });
  });
})(window.App);
