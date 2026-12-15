/* Màn hình chính: mục tiêu ngày, chuỗi ngày học, lộ trình bài học theo cấp độ. */
(function (App) {
  'use strict';
  const { h } = App;
  App.screens = App.screens || {};

  const LEVEL_INFO = {
    F0: 'Nền tảng', A1: 'Cơ bản', A2: 'Sơ cấp', B1: 'Trung cấp', B2: 'Trung cao cấp', C1: 'Nâng cao'
  };

  function ring(value, max) {
    const pct = Math.min(1, max ? value / max : 0), r = 34, c = 2 * Math.PI * r;
    const svg = `<svg viewBox="0 0 80 80" class="ring"><circle cx="40" cy="40" r="${r}" class="ring-bg"/>` +
      `<circle cx="40" cy="40" r="${r}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct)}"/></svg>`;
    return h('div', { class: 'ring-wrap', html: svg }, h('div', { class: 'ring-text' }, h('b', null, value), h('small', null, '/' + max + ' phút')));
  }

  App.chooseGoal = function (after) {
    const st = App.store.get();
    const close = App.sheet(h('div', null,
      h('h3', null, 'Mục tiêu học mỗi ngày'),
      h('p', { class: 'muted' }, 'Học đều đặn mỗi ngày hiệu quả hơn học dồn.'),
      h('div', { class: 'goal-grid' }, [5, 10, 15, 20, 30, 45].map((m) =>
        h('button', { class: 'goal-opt' + (st.settings.goal === m ? ' sel' : ''), onclick: () => {
          st.settings.goal = m; App.store.save(); close(); after ? after() : App.refresh();
        } }, h('b', null, m), h('small', null, m <= 5 ? 'Nhẹ nhàng' : m <= 10 ? 'Bình thường' : m <= 20 ? 'Nghiêm túc' : 'Chăm chỉ'))))));
  };

  function nextLesson() {
    const done = App.store.get().lessons;
    const lv = App.content.levels.find((l) => l.id === App.store.get().level) || App.content.levels[0];
    const inLevel = lv.units.flatMap((u) => u.lessons);
    return inLevel.find((l) => !done[l.id]) || App.allLessons().find((l) => !done[l.id]) || inLevel[0];
  }

  App.startLesson = function (lesson) {
    const st = App.store.get(), today = App.localDate();
    // Học bài MỚI lần đầu trong ngày → ôn bài cũ trước
    if (!st.lessons[lesson.id] && st.warmup !== today) {
      const warm = App.buildWarmup();
      if (warm.length) {
        App.play({ title: 'Ôn bài cũ', exercises: warm, doneTitle: 'Ôn xong! Giờ học bài mới nhé',
          onFinish: () => { st.warmup = today; App.store.save(); playLesson(lesson); } });
        return;
      }
    }
    playLesson(lesson);
  };
  function playLesson(lesson) {
    App.play({ id: lesson.id, title: lesson.title, exercises: App.buildLesson(lesson), onFinish: () => App.refresh() });
  }

  function lessonSheet(lesson) {
    const st = App.store.get(), rec = st.lessons[lesson.id];
    const ws = (lesson.words || []).map(App.normWord);
    const close = App.sheet(h('div', { class: 'lesson-sheet' },
      h('div', { class: 'ls-icon' }, lesson.icon || '📘'),
      h('div', { class: 'muted small' }, lesson.level + ' · ' + lesson.unit.title),
      h('h3', null, lesson.title),
      lesson.goal ? h('p', null, lesson.goal) : null,
      ws.length ? h('div', { class: 'chips' }, ws.slice(0, 10).map((w) => h('span', { class: 'chip' }, (w.emoji ? w.emoji + ' ' : '') + w.en))) : null,
      rec ? h('div', { class: 'stars' }, [1, 2, 3].map((i) => h('span', { class: i <= rec.stars ? 'on' : '' }, '★')), h('small', { class: 'muted' }, ` Đã học ${rec.times} lần · ${Math.round(rec.acc * 100)}%`)) : null,
      h('button', { class: 'btn primary wide', onclick: () => { close(); App.startLesson(lesson); } }, rec ? 'Học lại' : 'Bắt đầu')));
  }

  App.screens.home = function (root) {
    const st = App.store.get();
    const today = App.store.minutesToday();
    const goal = st.settings.goal;

    // ----- Đầu trang -----
    root.appendChild(h('header', { class: 'top' },
      h('div', { class: 'brand' }, h('span', { class: 'logo' }, 'E'), h('span', null, 'EngDaily')),
      h('div', { class: 'top-stats' },
        h('span', { class: 'pill fire', title: 'Chuỗi ngày học' }, '🔥 ' + st.streak.count),
        h('span', { class: 'pill xp', title: 'Điểm kinh nghiệm' }, '⚡ ' + st.xp))));

    // ----- Chào mừng trở lại sau những ngày bận -----
    const gap = st.streak.last ? App.daysBetween(st.streak.last, App.localDate()) : 0;
    if (gap > 1) {
      root.appendChild(h('section', { class: 'card welcome-back' },
        h('b', null, '👋 Chào mừng bạn trở lại!'),
        h('p', null, `Bạn đã nghỉ ${gap - 1} ngày. Không sao, bài học vẫn giữ nguyên. Bấm “Học tiếp” để ôn nhanh bài cũ rồi học tiếp bài mới.`)));
    }

    // ----- Mục tiêu ngày -----
    root.appendChild(h('section', { class: 'card goal-card' },
      ring(today, goal),
      h('div', { class: 'goal-info' },
        h('h3', null, today >= goal ? '🎯 Đã đạt mục tiêu hôm nay!' : `Học ${goal} phút mỗi ngày`),
        h('div', { class: 'goal-stats' },
          h('div', null, h('small', null, 'Hôm nay'), h('b', null, today + ' phút'), h('small', { class: 'muted' }, 'Hôm qua: ' + App.store.minutesYesterday())),
          h('div', null, h('small', null, 'Tuần này'), h('b', null, App.store.minutesWeek() + ' phút'), h('small', { class: 'muted' }, 'Tuần trước: ' + App.store.minutesWeek(1)))),
        h('button', { class: 'link-btn', onclick: () => App.chooseGoal() }, 'Thay đổi mục tiêu'))));

    // ----- Hôm nay học gì (theo lộ trình) -----
    const tc = App.todayCard && App.todayCard();
    if (tc) root.appendChild(tc);

    // ----- Học tiếp -----
    const nl = nextLesson();
    if (nl) {
      root.appendChild(h('button', { class: 'card continue-card', onclick: () => App.startLesson(nl) },
        h('span', { class: 'cc-icon' }, nl.icon || '📘'),
        h('span', { class: 'cc-text' }, h('small', null, st.lessons[nl.id] ? 'Ôn lại' :
          (Object.keys(st.lessons).length && st.warmup !== App.localDate() ? 'Ôn bài cũ → bài tiếp theo · ' : 'Bài tiếp theo · ') + (nl.level === 'F0' ? 'Nền tảng' : nl.level)), h('b', null, nl.title)),
        h('span', { class: 'cc-go' }, '▶')));
    }

    // ----- Gợi ý lộ trình Nền tảng cho người mất gốc -----
    if (st.level !== 'F0' && !App.allLessons().some((l) => l.level === 'F0' && st.lessons[l.id])) {
      root.appendChild(h('button', { class: 'card f0-card', onclick: () => { st.level = 'F0'; App.store.save(); App.refresh(); } },
        h('span', { class: 'cc-icon' }, '🌱'),
        h('span', { class: 'cc-text' }, h('b', null, 'Mất gốc? Bắt đầu từ Nền tảng'),
          h('small', null, 'Chữ cái, phát âm và cách ghép câu đúng thứ tự chủ ngữ, động từ, tân ngữ.')),
        h('span', { class: 'cc-go' }, '›')));
    }

    // ----- Chọn cấp độ -----
    const levels = App.content.levels;
    root.appendChild(h('div', { class: 'level-tabs' }, levels.map((lv) => {
      const all = lv.units.flatMap((u) => u.lessons), done = all.filter((l) => st.lessons[l.id]).length;
      return h('button', { class: 'level-tab' + (lv.id === st.level ? ' active' : ''), onclick: () => { st.level = lv.id; App.store.save(); App.refresh(); } },
        h('b', null, lv.tab || lv.id), h('small', null, LEVEL_INFO[lv.id] || lv.name || ''), h('i', { style: { width: (all.length ? done / all.length * 100 : 0) + '%' } }));
    })));

    // ----- Lộ trình -----
    const lv = levels.find((l) => l.id === st.level) || levels[0];
    if (!lv) return;
    root.appendChild(h('p', { class: 'level-desc muted' }, lv.desc || ''));
    lv.units.forEach((u, ui) => {
      root.appendChild(h('div', { class: 'unit-head', style: { '--uc': u.color || '#3b82f6' } },
        h('small', null, `PHẦN ${ui + 1}`), h('h3', null, u.title), u.desc ? h('p', null, u.desc) : null));
      const path = h('div', { class: 'path' });
      u.lessons.forEach((l, li) => {
        const rec = st.lessons[l.id];
        const isNext = nl && nl.id === l.id;
        const offset = [0, 60, 90, 60, 0, -60, -90, -60][li % 8];
        path.appendChild(h('div', { class: 'node-wrap', style: { transform: `translateX(${offset}px)` } },
          h('button', { class: 'node' + (rec ? ' done' : '') + (isNext ? ' next' : ''), style: { '--uc': u.color || '#3b82f6' }, onclick: () => lessonSheet(l), title: l.title },
            h('span', { class: 'node-ico' }, rec ? '✓' : (l.icon || '★'))),
          rec ? h('div', { class: 'node-stars' }, [1, 2, 3].map((i) => h('span', { class: i <= rec.stars ? 'on' : '' }, '★'))) : null,
          h('div', { class: 'node-label' }, l.title)));
      });
      root.appendChild(path);
    });
  };
})(window.App);
