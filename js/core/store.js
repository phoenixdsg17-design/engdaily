/* Lưu tiến độ học trong localStorage của trình duyệt. */
(function (App) {
  'use strict';
  const KEY = 'engdaily.v1';
  // Khoảng ôn lại (ngày) theo hộp Leitner 0..6
  const INTERVALS = [0, 1, 2, 4, 7, 15, 30];

  const defaults = () => ({
    settings: { goal: 10, rate: 0.95, voice: '', sfx: true, showVi: true, name: '' },
    level: 'F0',
    xp: 0,
    streak: { count: 0, best: 0, last: null },
    daily: {},          // { '2026-12-15': giây đã học }
    lessons: {},        // { lessonId: { stars, acc, times, last } }
    notebook: {},       // { 'apple': { en, vi, emoji, box, due, seen, wrong, added } }
    stories: {},        // { storyId: { done, score } }
    writing: {},        // { promptId: { text, date } }
    grammarSeen: {},    // { lessonId: true }
    warmup: null        // ngày gần nhất đã ôn bài cũ trước khi học bài mới
  });

  let state;
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      const saved = raw ? JSON.parse(raw) : {};
      const d = defaults();
      state = Object.assign(d, saved);
      state.settings = Object.assign(defaults().settings, saved.settings || {});
      state.streak = Object.assign(defaults().streak, saved.streak || {});
      // Lộ trình Nền tảng mới: người chưa học bài nào thì bắt đầu từ đây
      if (!state.f0seen) { state.f0seen = true; if (!Object.keys(state.lessons).length) state.level = 'F0'; }
    } catch (e) { state = defaults(); }
    checkStreak();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  const get = () => state;

  /** Nếu bỏ lỡ hơn 1 ngày thì chuỗi về 0 */
  function checkStreak() {
    const s = state.streak;
    if (s.last && App.daysBetween(s.last, App.localDate()) > 1) { s.count = 0; save(); }
  }
  /** Gọi khi người học hoàn thành một phiên học trong ngày */
  function markStudied() {
    const today = App.localDate(), s = state.streak;
    if (s.last === today) return false;
    s.count = s.last && App.daysBetween(s.last, today) === 1 ? s.count + 1 : 1;
    s.best = Math.max(s.best, s.count);
    s.last = today;
    save();
    return true;
  }

  function addTime(seconds) {
    const k = App.localDate();
    state.daily[k] = (state.daily[k] || 0) + Math.round(seconds);
    save();
  }
  const minutesOn = (dateStr) => Math.floor((state.daily[dateStr] || 0) / 60);
  function minutesToday() { return minutesOn(App.localDate()); }
  function minutesYesterday() { const d = new Date(); d.setDate(d.getDate() - 1); return minutesOn(App.localDate(d)); }
  function minutesWeek(offsetWeeks = 0) {
    const now = new Date(); const day = (now.getDay() + 6) % 7; // thứ 2 = 0
    let total = 0;
    for (let i = 0; i < 7; i++) {
      const d = new Date(now); d.setDate(now.getDate() - day + i - offsetWeeks * 7);
      total += state.daily[App.localDate(d)] || 0;
    }
    return Math.floor(total / 60);
  }
  /** 7 ngày gần nhất (để vẽ biểu đồ nhỏ) */
  function lastDays(n = 7) {
    const out = [];
    for (let i = n - 1; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const k = App.localDate(d);
      out.push({ date: k, min: Math.floor((state.daily[k] || 0) / 60), dow: d.getDay() });
    }
    return out;
  }

  function addXP(n) { state.xp += n; save(); }

  function finishLesson(id, acc) {
    const stars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
    const prev = state.lessons[id] || { stars: 0, acc: 0, times: 0 };
    state.lessons[id] = { stars: Math.max(prev.stars, stars), acc: Math.max(prev.acc, acc), times: prev.times + 1, last: App.localDate(), at: Date.now() };
    save();
    return stars;
  }

  // ---------- Sổ tay từ vựng + ôn tập ngắt quãng ----------
  function addWords(list) {
    let added = 0;
    for (const w of list) {
      const key = w.en.toLowerCase();
      if (!state.notebook[key]) {
        state.notebook[key] = { en: w.en, vi: w.vi, emoji: w.emoji || '', box: 0, due: App.localDate(), seen: 0, wrong: 0, added: App.localDate() };
        added++;
      }
    }
    save();
    return added;
  }
  function reviewWord(en, correct) {
    const w = state.notebook[String(en).toLowerCase()];
    if (!w) return;
    w.seen++;
    if (correct) w.box = Math.min(w.box + 1, INTERVALS.length - 1);
    else { w.box = Math.max(0, w.box - 2); w.wrong++; }
    const d = new Date(); d.setDate(d.getDate() + INTERVALS[w.box]);
    w.due = App.localDate(d);
    save();
  }
  function removeWord(en) { delete state.notebook[String(en).toLowerCase()]; save(); }
  const allWords = () => Object.values(state.notebook);
  const dueWords = () => allWords().filter((w) => w.due <= App.localDate());
  const hardWords = () => allWords().filter((w) => w.wrong > 0 && w.box < 4).sort((a, b) => b.wrong - a.wrong);

  function exportData() { return JSON.stringify(state, null, 2); }
  function importData(json) { const data = JSON.parse(json); localStorage.setItem(KEY, JSON.stringify(data)); load(); }
  function reset() { state = defaults(); save(); }

  load();
  App.store = { get, save, markStudied, addTime, minutesToday, minutesYesterday, minutesWeek, lastDays, addXP,
    finishLesson, addWords, reviewWord, removeWord, allWords, dueWords, hardWords, exportData, importData, reset };
})(window.App);
