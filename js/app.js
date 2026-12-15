/* Khởi động app: điều hướng giữa các tab bằng #hash. */
(function (App) {
  'use strict';
  const { h } = App;
  const TABS = [
    { id: 'home', icon: '🏠', label: 'Học' },
    { id: 'practice', icon: '🏋️', label: 'Luyện tập' },
    { id: 'stories', icon: '📖', label: 'Truyện' },
    { id: 'notebook', icon: '📒', label: 'Sổ tay' },
    { id: 'settings', icon: '⚙️', label: 'Cài đặt' }
  ];

  App.go = (id) => { if (location.hash !== '#' + id) location.hash = id; else route(); };
  App.refresh = () => route();

  function route() {
    const id = (location.hash || '#home').slice(1).split('/')[0];
    const screen = App.screens[id] ? id : 'home';
    // Đổi tab / bấm Back thì đóng bài đang làm và các bảng trượt
    document.querySelectorAll('.player, .sheet-back').forEach((el) => el.remove());
    document.body.classList.remove('no-scroll');
    App.speech.stop();
    const root = document.getElementById('app');
    root.innerHTML = '';
    const main = h('main', { class: 'screen screen-' + screen });
    root.appendChild(main);
    root.appendChild(h('nav', { class: 'tabbar' }, TABS.map((t) =>
      h('a', { href: '#' + t.id, class: 'tab' + (t.id === screen ? ' active' : '') }, h('span', { class: 'tab-ico' }, t.icon), h('span', null, t.label)))));
    App.screens[screen](main);
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', route);
  window.addEventListener('DOMContentLoaded', route);
  if (document.readyState !== 'loading') route();

  // Cài như app (PWA) khi chạy qua http://localhost hoặc https
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})(window.App);
