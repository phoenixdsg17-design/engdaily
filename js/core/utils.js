/* Tiện ích dùng chung. Mọi thứ nằm trong window.App để các file khác dùng. */
window.App = window.App || {};
(function (App) {
  'use strict';

  /** Tạo phần tử DOM: h('div', {class:'x', onclick:fn}, 'text', child) */
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'html') el.innerHTML = v;
        else if (k === 'style' && typeof v === 'object') {
          for (const [sk, sv] of Object.entries(v)) sk.startsWith('--') ? el.style.setProperty(sk, sv) : (el.style[sk] = sv);
        }
        else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v === true ? '' : v);
      }
    }
    for (const c of children.flat(Infinity)) {
      if (c == null || c === false) continue;
      el.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return el;
  }

  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const sample = (arr, n) => shuffle(arr).slice(0, n);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  /** Chuẩn hoá câu để so sánh: chữ thường, bỏ dấu câu, gộp khoảng trắng, mở rộng viết tắt phổ biến */
  const CONTRACTIONS = {
    "i'm": 'i am', "you're": 'you are', "he's": 'he is', "she's": 'she is', "it's": 'it is',
    "we're": 'we are', "they're": 'they are', "isn't": 'is not', "aren't": 'are not',
    "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'cannot',
    "won't": 'will not', "i've": 'i have', "we've": 'we have', "they've": 'they have',
    "i'll": 'i will', "you'll": 'you will', "we'll": 'we will', "wasn't": 'was not',
    "weren't": 'were not', "haven't": 'have not', "hasn't": 'has not', "i'd": 'i would',
    "shouldn't": 'should not', "couldn't": 'could not', "wouldn't": 'would not', "let's": 'let us',
    "that's": 'that is', "there's": 'there is', "what's": 'what is'
  };
  function normalize(s) {
    s = String(s || '').toLowerCase().replace(/[’‘`]/g, "'");
    s = s.replace(/[.,!?;:"“”()\[\]…]/g, ' ').replace(/\s+/g, ' ').trim();
    return s.split(' ').map((w) => CONTRACTIONS[w] || w).join(' ').replace(/can not/g, 'cannot');
  }
  const words = (s) => normalize(s).split(' ').filter(Boolean);

  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
    for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++)
      for (let j = 1; j <= n; j++)
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }

  /** So từng từ của câu mẫu với câu người học nói/gõ. Trả về {ratio, marks:[{w, ok}]} */
  function compareWords(target, said) {
    const t = words(target), s = words(said);
    const used = new Array(s.length).fill(false);
    const marks = t.map((w) => {
      let ok = false;
      for (let i = 0; i < s.length; i++) {
        if (used[i]) continue;
        if (s[i] === w || (w.length > 3 && levenshtein(s[i], w) <= 1)) { used[i] = true; ok = true; break; }
      }
      return { w, ok };
    });
    const ratio = t.length ? marks.filter((m) => m.ok).length / t.length : 0;
    return { ratio, marks };
  }

  /** Kiểm tra câu gõ: đúng hoàn toàn, gần đúng (sai chính tả nhẹ) hay sai */
  function checkTyped(input, answers) {
    const list = Array.isArray(answers) ? answers : [answers];
    const ni = normalize(input);
    for (const a of list) if (normalize(a) === ni) return { ok: true, typo: false, best: a };
    for (const a of list) {
      const na = normalize(a);
      const dist = levenshtein(na, ni);
      if (na.length > 6 && dist <= Math.max(1, Math.floor(na.length / 12))) return { ok: true, typo: true, best: a };
    }
    return { ok: false, best: list[0] };
  }

  function localDate(d = new Date()) {
    const p = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function daysBetween(a, b) {
    return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000);
  }

  function toast(msg, kind = '') {
    const t = h('div', { class: 'toast ' + kind }, msg);
    document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2200);
  }

  /** Bảng trượt từ dưới lên. Trả về hàm close() */
  function sheet(content, { onClose } = {}) {
    const back = h('div', { class: 'sheet-back' });
    const box = h('div', { class: 'sheet' }, h('div', { class: 'sheet-handle' }), content);
    back.appendChild(box);
    const close = () => { back.classList.remove('show'); setTimeout(() => back.remove(), 250); onClose && onClose(); };
    back.addEventListener('click', (e) => { if (e.target === back) close(); });
    document.body.appendChild(back);
    requestAnimationFrame(() => back.classList.add('show'));
    return close;
  }

  function confirmBox(message, okText = 'Đồng ý') {
    return new Promise((resolve) => {
      let done = false;
      const finish = (v) => { if (!done) { done = true; resolve(v); close(); } };
      const close = sheet(h('div', { class: 'confirm' },
        h('p', null, message),
        h('div', { class: 'row gap' },
          h('button', { class: 'btn ghost grow', onclick: () => finish(false) }, 'Huỷ'),
          h('button', { class: 'btn primary grow', onclick: () => finish(true) }, okText))
      ), { onClose: () => finish(false) });
    });
  }

  function confetti() {
    const wrap = h('div', { class: 'confetti' });
    const colors = ['#4ade80', '#60a5fa', '#facc15', '#f472b6', '#a78bfa'];
    for (let i = 0; i < 40; i++) {
      wrap.appendChild(h('i', { style: {
        left: Math.random() * 100 + '%', background: pick(colors),
        animationDelay: Math.random() * 0.4 + 's', transform: `rotate(${Math.random() * 360}deg)`
      } }));
    }
    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 2200);
  }

  /** Âm báo đúng/sai bằng WebAudio (không cần file âm thanh) */
  let actx;
  function beep(kind) {
    if (!App.store || !App.store.get().settings.sfx) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = kind === 'ok' ? [660, 880] : kind === 'done' ? [523, 659, 784, 1046] : [220, 180];
      notes.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = kind === 'bad' ? 'sawtooth' : 'sine';
        o.frequency.value = f;
        const t0 = actx.currentTime + i * 0.09;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.12, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.18);
        o.connect(g).connect(actx.destination);
        o.start(t0); o.stop(t0 + 0.2);
      });
    } catch (e) { /* bỏ qua */ }
  }

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /** Sóng âm giả để trang trí nút nghe */
  function wave(n = 22) {
    const w = h('span', { class: 'wave' });
    for (let i = 0; i < n; i++) w.appendChild(h('i', { style: { height: 20 + Math.round(Math.random() * 80) + '%' } }));
    return w;
  }

  Object.assign(App, { h, shuffle, sample, pick, normalize, words, levenshtein, compareWords, checkTyped,
    localDate, daysBetween, toast, sheet, confirmBox, confetti, beep, esc, wave });
})(window.App);
