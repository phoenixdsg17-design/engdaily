/*
 * Lộ trình A1–C1 và kế hoạch 30 phút mỗi ngày (dữ liệu: js/content/curriculum.js).
 * - Thẻ "Hôm nay học gì" trên trang chủ theo thứ trong tuần.
 * - Bảng lộ trình: mục tiêu từng cấp, các đơn vị, từ vựng mẫu, kỹ năng; học nhanh từ vựng của đơn vị.
 */
(function (App) {
  'use strict';
  const { h } = App;

  /** Kế hoạch của hôm nay theo chu kỳ tuần (Thứ Hai = 1 ... Chủ Nhật = 7) */
  App.todayPlan = function () {
    const c = App.curriculum; if (!c) return null;
    const d = new Date().getDay(), day = d === 0 ? 7 : d;
    return { day: c.daily_plan.weekly_cycle.find((x) => x.day === day), blocks: c.daily_plan.fixed_blocks };
  };

  /** Bấm vào trọng tâm hôm nay → mở đúng phần luyện tập */
  const FOCUS_ACTION = {
    vocabulary: () => App.go('home'),
    grammar: () => {
      // Bài ngữ pháp chưa học của cấp hiện tại (ưu tiên bài “Ngữ pháp trọng tâm”)
      const st = App.store.get();
      const ls = App.allLessons().filter((l) => l.level === st.level && (l.tip || l.table || l.grammar));
      const l = ls.find((x) => x.id.startsWith('x-g-') && !st.lessons[x.id]) || ls.find((x) => !st.lessons[x.id]) || ls[0];
      if (l) App.startLesson(l); else App.go('practice');
    }, listening: () => App.play({ title: 'Luyện nghe', exercises: App.buildListening(8), onFinish: () => App.refresh() }),
    reading: () => App.go('stories'), speaking: () => App.play({ title: 'Luyện nói', exercises: App.buildSpeaking(6), onFinish: () => App.refresh() }),
    writing: () => App.go('practice'), rest: () => App.go('stories')
  };

  App.todayCard = function () {
    const p = App.todayPlan(); if (!p || !p.day) return null;
    const total = p.blocks.reduce((s, b) => s + b.minutes, 0);
    return h('section', { class: 'card today-card' },
      h('div', { class: 'row', style: { justifyContent: 'space-between' } },
        h('b', null, `📅 ${p.day.day_vi}: ${p.day.focus === 'rest' ? 'ngày nghỉ nhẹ' : 'trọng tâm ' + focusVi(p.day.focus)}`),
        h('button', { class: 'link-btn small', onclick: openRoadmap }, 'Lộ trình ›')),
      h('p', { class: 'muted small' }, p.day.main_vi + (p.day.practice_vi ? '. Luyện: ' + p.day.practice_vi : '')),
      p.day.focus === 'rest' ? null : h('div', { class: 'plan-blocks' }, p.blocks.map((b) => h('span', { class: 'plan-block', title: b.description_vi }, h('b', null, b.minutes + "'"), ' ' + b.title_vi))),
      p.day.focus === 'rest' ? null : h('small', { class: 'muted' }, `Tổng ${total} phút. Mục tiêu tối thiểu của bạn: ${App.store.get().settings.goal} phút.`),
      FOCUS_ACTION[p.day.focus] && p.day.focus !== 'vocabulary' ? h('button', { class: 'btn small ghost', style: { marginTop: '8px' }, onclick: FOCUS_ACTION[p.day.focus] }, 'Luyện ' + focusVi(p.day.focus) + ' ngay') : null);
  };

  function focusVi(f) {
    return { vocabulary: 'từ vựng', grammar: 'ngữ pháp', listening: 'nghe', reading: 'đọc', speaking: 'nói', writing: 'viết', rest: 'nghỉ' }[f] || f;
  }

  function unitWordsLesson(u) {
    const ws = (u.vocabulary && u.vocabulary.sample_words || []).map((w) => ({ en: w.en, vi: w.vi }));
    if (ws.length < 2) return App.toast('Đơn vị này chưa có từ mẫu');
    App.play({ title: u.title_vi, exercises: App.buildLesson({ words: ws }), doneTitle: 'Đã học từ vựng của đơn vị!', onFinish: () => App.refresh() });
  }

  function openRoadmap() {
    const c = App.curriculum, st = App.store.get();
    let lvId = st.level;
    const body = h('div');
    const tabs = h('div', { class: 'seg' });
    function draw() {
      tabs.innerHTML = ''; body.innerHTML = '';
      c.levels.forEach((l) => tabs.appendChild(h('button', { class: l.id === lvId ? 'active' : '', onclick: () => { lvId = l.id; draw(); } }, l.id)));
      const l = c.levels.find((x) => x.id === lvId) || c.levels[0];
      body.appendChild(h('h3', null, l.title_vi));
      body.appendChild(h('p', { class: 'muted small' }, `${l.description_vi} Khoảng ${l.estimated_weeks} tuần · mục tiêu ${l.vocab_target_cumulative} từ.`));
      const can = l.can_do || {};
      const SK = { listening: '🎧 Nghe', speaking: '🗣️ Nói', reading: '📖 Đọc', writing: '✍️ Viết' };
      body.appendChild(h('details', { class: 'sl-note' }, h('summary', null, 'Sau cấp này bạn có thể...'),
        Object.entries(can).map(([k, arr]) => h('div', null, h('b', null, SK[k] || k), h('ul', null, arr.map((x) => h('li', null, x)))))));
      l.units.forEach((u) => {
        const words = (u.vocabulary && u.vocabulary.sample_words) || [];
        const sk = u.skills || {};
        body.appendChild(h('div', { class: 'rm-unit' },
          h('div', { class: 'row gap' }, h('span', { class: 'chip' }, u.id), h('b', { class: 'grow' }, u.title_vi), h('small', { class: 'muted' }, u.weeks + ' tuần')),
          u.vocabulary ? h('div', { class: 'muted small' }, 'Từ vựng: ' + u.vocabulary.theme_vi) : null,
          words.length ? h('div', { class: 'chips left' }, words.map((w) => h('span', { class: 'chip', title: w.vi }, w.en))) : null,
          h('details', null, h('summary', { class: 'small' }, 'Kỹ năng của đơn vị'),
            h('ul', { class: 'small' }, Object.entries(sk).map(([k, v]) => h('li', null, h('b', null, (SK[k] || k) + ': '), v)))),
          words.length ? h('button', { class: 'btn small primary', onclick: () => { close(); unitWordsLesson(u); } }, 'Học từ vựng đơn vị này') : null));
      });
    }
    const plan = c.daily_plan;
    const close = App.sheet(h('div', null,
      h('h3', null, '📍 Lộ trình A1 → C1'),
      h('p', { class: 'muted small' }, `${c.meta.total_units} đơn vị · khoảng ${c.meta.total_weeks} tuần · ${plan.minutes_per_day} phút/ngày, ${plan.days_per_week} ngày/tuần.`),
      h('details', { class: 'sl-note' }, h('summary', null, 'Kế hoạch 30 phút mỗi ngày'),
        h('ul', null, plan.fixed_blocks.map((b) => h('li', null, h('b', null, `${b.minutes} phút – ${b.title_vi}: `), b.description_vi))),
        h('ul', null, plan.weekly_cycle.map((d) => h('li', null, h('b', null, d.day_vi + ': '), d.main_vi)))),
      tabs, body));
    draw();
  }
  App.openRoadmap = openRoadmap;
})(window.App);
