/*
 * Nền tảng: bảng chữ cái, mẫu câu tô màu theo thành phần và bài ghép câu từ tiếng Việt.
 *
 * Câu được viết theo dạng "VAI:cụm từ | VAI:cụm từ", ví dụ:
 *   vi: 'S:Tôi | V:uống | O:cà phê'      en: 'S:I | V:drink | O:coffee'
 * Các vai (thành phần câu) nằm trong App.ROLES bên dưới.
 */
(function (App) {
  'use strict';
  const { h, shuffle } = App;

  App.ROLES = {
    S: { name: 'Chủ ngữ', short: 'CN', color: '#3b82f6', hint: 'Ai / cái gì' },
    V: { name: 'Động từ', short: 'ĐT', color: '#ef4444', hint: 'Làm gì / là' },
    O: { name: 'Tân ngữ', short: 'TN', color: '#22c55e', hint: 'Ai / cái gì bị tác động' },
    C: { name: 'Bổ ngữ', short: 'BN', color: '#84cc16', hint: 'Là gì / thế nào (sau to be)' },
    D: { name: 'Từ hạn định', short: 'HĐ', color: '#94a3b8', hint: 'a, an, the, my, this...' },
    A: { name: 'Tính từ', short: 'TT', color: '#a855f7', hint: 'Thế nào' },
    N: { name: 'Danh từ', short: 'DT', color: '#14b8a6', hint: 'Người / vật' },
    R: { name: 'Trạng từ tần suất', short: 'TS', color: '#f59e0b', hint: 'always, usually, never...' },
    M: { name: 'Trạng từ cách thức', short: 'CT', color: '#d97706', hint: 'Làm thế nào (quickly, well)' },
    P: { name: 'Nơi chốn', short: 'NC', color: '#ec4899', hint: 'Ở đâu' },
    T: { name: 'Thời gian', short: 'TG', color: '#06b6d4', hint: 'Khi nào' },
    X: { name: 'Trợ động từ', short: 'TĐ', color: '#f97316', hint: 'do, does, don\'t, doesn\'t, not, can...' },
    Q: { name: 'Từ để hỏi', short: 'H', color: '#eab308', hint: 'What, Where, When...' }
  };

  /** 'S:I | V:drink' → [{role:'S', text:'I'}, ...] */
  App.parseParts = function (str) {
    return String(str).split('|').map((p) => p.trim()).filter(Boolean).map((p) => {
      const m = p.match(/^([A-Z]):\s*(.+)$/);
      return m ? { role: m[1], text: m[2].trim() } : { role: '', text: p };
    });
  };
  const plain = (parts) => parts.map((p) => p.text).join(' ').replace(/\s+([?.!,])/g, '$1');
  App.partsText = plain;

  function chip(p, opts = {}) {
    const r = App.ROLES[p.role] || { color: '#64748b', short: '' };
    return h('span', { class: 'pchip' + (opts.bad ? ' bad' : ''), style: { '--rc': r.color } },
      h('span', { class: 'pchip-t' }, p.text), opts.label === false ? null : h('small', null, r.short));
  }
  App.roleChip = chip;
  const line = (parts, opts) => h('div', { class: 'pline' }, parts.map((p, i) => chip(p, Object.assign({}, opts, { bad: opts && opts.bad && opts.bad.has(i) }))));
  App.partsLine = line;

  function legend(roles) {
    return h('div', { class: 'plegend' }, [...new Set(roles)].filter((r) => App.ROLES[r]).map((r) =>
      h('span', { style: { '--rc': App.ROLES[r].color } }, h('i'), App.ROLES[r].name)));
  }

  /* ---------------- Thẻ mẫu câu (không chấm điểm) ---------------- */
  App.exercises.register('pattern', {
    scored: false,
    title: (ex) => ex.title || 'Mẫu câu',
    render(ctx) {
      const ex = ctx.ex;
      const formula = App.parseParts(ex.formula);
      const box = h('div', { class: 'pattern-card' },
        h('div', { class: 'pattern-tag' }, '🧩 Công thức'),
        h('div', { class: 'formula' }, formula.map((p, i) => [i ? h('span', { class: 'plus' }, '+') : null,
          h('span', { class: 'fchip', style: { '--rc': (App.ROLES[p.role] || {}).color || '#64748b' } }, p.text)])),
        ex.html ? h('div', { class: 'tip-html', html: ex.html }) : null);
      ctx.body.appendChild(box);
      (ex.examples || []).forEach((e) => {
        const vi = App.parseParts(e.vi), en = App.parseParts(e.en);
        const row = h('button', { class: 'pattern-ex', onclick: () => App.speech.speak(plain(en)) },
          h('div', { class: 'pe-row' }, h('span', { class: 'pe-flag' }, '🇻🇳'), line(vi, { label: false })),
          h('div', { class: 'pe-row' }, h('span', { class: 'pe-flag' }, '🇬🇧'), line(en), h('span', { class: 'wc-speak' }, '🔊')),
          e.note ? h('div', { class: 'pe-note', html: e.note }) : null);
        ctx.body.appendChild(row);
      });
      ctx.body.appendChild(legend(formula.map((p) => p.role).concat((ex.examples || []).flatMap((e) => App.parseParts(e.en).map((p) => p.role)))));
      ctx.continueOnly('Đã hiểu');
    }
  });

  /* ---------------- Bảng chữ cái (không chấm điểm) ---------------- */
  App.LETTERS = {
    A: ['ây', 'apple', '🍎'], B: ['bi', 'book', '📕'], C: ['xi', 'cat', '🐱'], D: ['đi', 'dog', '🐶'], E: ['i', 'egg', '🥚'],
    F: ['ép', 'fish', '🐟'], G: ['gi', 'girl', '👧'], H: ['ếch', 'house', '🏠'], I: ['ai', 'ice', '🧊'], J: ['giây', 'job', '💼'],
    K: ['kây', 'key', '🔑'], L: ['eo', 'lamp', '💡'], M: ['em', 'milk', '🥛'], N: ['en', 'name', '📛'], O: ['âu', 'orange', '🍊'],
    P: ['pi', 'pen', '🖊️'], Q: ['kiu', 'queen', '👸'], R: ['a (cong lưỡi)', 'red', '🔴'], S: ['ét', 'sun', '☀️'], T: ['ti', 'tea', '🍵'],
    U: ['diu', 'umbrella', '☂️'], V: ['vi', 'van', '🚐'], W: ['đắp-bồ-diu', 'water', '💧'], X: ['éch-x', 'box', '📦'], Y: ['oai', 'yes', '👍'],
    Z: ['zi', 'zoo', '🦁']
  };
  // Đọc tên chữ cái bằng cách viết tiếng Anh của tên chữ, để giọng đọc nào cũng phát âm đúng
  // (đọc trơn chữ “H.” có máy đọc thành “ây”).
  const LETTER_NAMES = {
    A: 'A.', B: 'bee', C: 'see', D: 'dee', E: 'E.', F: 'eff', G: 'gee', H: 'aitch', I: 'eye', J: 'jay', K: 'kay', L: 'el', M: 'em',
    N: 'en', O: 'oh', P: 'pee', Q: 'queue', R: 'are', S: 'ess', T: 'tee', U: 'you', V: 'vee', W: 'double you', X: 'ex', Y: 'why', Z: 'zee'
  };
  App.letterSay = (L) => LETTER_NAMES[L.toUpperCase()] || L;

  App.exercises.register('letters', {
    scored: false,
    title: (ex) => ex.title || 'Bảng chữ cái',
    render(ctx) {
      const ex = ctx.ex, ls = ex.letters.split('');
      ctx.body.appendChild(h('p', { class: 'muted center' }, 'Bấm từng chữ để nghe tên chữ cái và một từ ví dụ. Dòng nhỏ là cách đọc gần đúng bằng tiếng Việt.'));
      const grid = h('div', { class: 'letter-grid' });
      ls.forEach((L) => {
        const d = App.LETTERS[L];
        const b = h('button', { class: 'letter-card' + (ex.vowels && 'AEIOU'.includes(L) ? ' vowel' : '') },
          h('b', null, L, h('span', null, L.toLowerCase())), h('small', null, '“' + d[0] + '”'), h('em', null, d[2] + ' ' + d[1]));
        b.onclick = async () => { b.classList.add('heard'); await App.speech.speak(App.letterSay(L), 0.8); App.speech.speak(d[1], 0.9); };
        grid.appendChild(b);
      });
      ctx.body.appendChild(grid);
      if (ex.note) ctx.body.appendChild(h('div', { class: 'tip-card' }, h('div', { class: 'tip-html', html: ex.note })));
      ctx.continueOnly('Tiếp tục');
    }
  });

  /* ---------------- Nghe đánh vần rồi gõ từ ---------------- */
  App.exercises.register('spell-listen', {
    title: 'Nghe đánh vần và gõ từ',
    render(ctx) {
      const ex = ctx.ex, word = ex.word;
      const say = () => App.speech.speak(word.toUpperCase().split('').map((c) => c === ' ' ? '' : App.letterSay(c).replace(/\.$/, '')).filter(Boolean).join(', ') + '.', 0.75);
      const box = h('div', { class: 'audio-box' }, h('span', { class: 'speak-btn' }, h('span', { class: 'ico' }, '🔊')), App.wave(30));
      box.onclick = () => say();
      ctx.body.appendChild(box);
      if (ex.vi) ctx.body.appendChild(h('p', { class: 'muted center' }, 'Gợi ý nghĩa: ' + ex.vi));
      const input = h('input', { class: 'spell-input', autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false', placeholder: 'Gõ từ bạn nghe được' });
      input.addEventListener('input', () => ctx.ready(input.value.trim().length > 0));
      ctx.body.appendChild(input);
      setTimeout(say, 300);
      ctx.onCheck = () => {
        const ok = App.normalize(input.value) === App.normalize(word);
        return { correct: ok, answer: word.toUpperCase().split('').join(' - ') + '  →  ' + word, speakText: word,
          note: ex.vi ? 'Nghĩa: ' + ex.vi : '' };
      };
      ctx.onLock = () => { input.disabled = true; };
    }
  });

  /* ---------------- Ghép câu từ tiếng Việt, báo sai vị trí thành phần ---------------- */
  // Lời giải thích khi hai thành phần bị đảo. Khoá: vai đúng phải đứng trước + vai đúng đứng sau.
  const RULES = {
    SV: 'Chủ ngữ (ai / cái gì) luôn đứng <b>trước</b> động từ.',
    SO: 'Chủ ngữ đứng đầu câu, tân ngữ đứng <b>sau</b> động từ.',
    VO: 'Tân ngữ (người / vật bị tác động) đứng <b>ngay sau</b> động từ.',
    SC: 'Chủ ngữ đứng đầu, sau đó mới đến <b>am / is / are</b> và bổ ngữ.',
    VC: 'Sau <b>am / is / are</b> mới đến tính từ hoặc danh từ: <i>She <b>is</b> tired.</i>',
    VA: 'Sau <b>am / is / are</b> mới đến tính từ: <i>The room <b>is</b> big.</i>',
    AN: 'Tính từ đứng <b>trước</b> danh từ, ngược với tiếng Việt: “nhà <u>đẹp</u>” → <i><u>beautiful</u> house</i>.',
    DA: '<b>a / an / the / my / this...</b> đứng đầu cụm danh từ, trước cả tính từ: <i>my <u>new</u> phone</i>.',
    DN: '<b>a / an / the / my / this...</b> đứng <b>trước</b> danh từ: <i>my phone</i> (không nói <i>phone my</i>).',
    VP: 'Nơi chốn (ở đâu) đứng <b>sau</b> động từ.',
    OP: 'Nơi chốn đứng <b>sau</b> tân ngữ: <i>I meet <u>clients</u> at the office</i>.',
    PT: 'Nơi chốn đứng <b>trước</b> thời gian: <i>at work every day</i>.',
    VT: 'Thời gian thường đứng <b>cuối câu</b> (hoặc đầu câu), không chen vào giữa câu.',
    OT: 'Thời gian không chen giữa động từ và tân ngữ, hãy đặt ở <b>cuối câu</b>.',
    ST: 'Thời gian đặt ở cuối câu, hoặc đầu câu kèm dấu phẩy.',
    CT: 'Thời gian đặt ở cuối câu.',
    SR: 'Trạng từ tần suất (always, usually...) đứng <b>sau chủ ngữ</b>.',
    RV: 'Trạng từ tần suất (always, usually, never...) đứng <b>trước</b> động từ thường: <i>I <u>always</u> drink tea</i>.',
    VR: 'Với <b>am / is / are</b>, trạng từ tần suất đứng <b>sau</b>: <i>I am <u>always</u> busy</i>.',
    VM: 'Trạng từ cách thức (quickly, well...) đứng <b>sau</b> động từ hoặc sau tân ngữ.',
    OM: 'Trạng từ cách thức đứng <b>sau</b> tân ngữ: <i>She speaks English <u>well</u></i>.',
    SX: 'Câu phủ định: <b>Chủ ngữ + don\'t / doesn\'t / not + động từ</b>.',
    XV: 'Trợ động từ (do, does, don\'t, doesn\'t, can...) đứng <b>trước</b> động từ chính.',
    XS: 'Câu hỏi: đưa trợ động từ (<b>Do / Does / Can...</b>) lên <b>trước</b> chủ ngữ.',
    VS: 'Câu hỏi với to be: đưa <b>Am / Is / Are</b> lên <b>trước</b> chủ ngữ.',
    QX: 'Từ để hỏi (What, Where, When...) luôn đứng <b>đầu câu</b>, rồi mới đến do / does.',
    QS: 'Từ để hỏi luôn đứng <b>đầu câu</b>.',
    QV: 'Từ để hỏi luôn đứng <b>đầu câu</b>.',
    XC: 'Phủ định với to be: <b>am not / isn\'t / aren\'t</b> đứng trước bổ ngữ.',
    XO: 'Trợ động từ đứng trước động từ, tân ngữ ở sau động từ.'
  };

  /** So sánh thứ tự người học với đáp án; trả về {bad:Set(vị trí sai), msgs:[...], roles:[...]} */
  function diagnose(correct, userIdx) {
    const pos = new Map(userIdx.map((ci, p) => [ci, p]));
    const msgs = [], roles = new Set(), bad = new Set();
    for (let i = 0; i < correct.length; i++) {
      for (let j = i + 1; j < correct.length; j++) {
        if (!pos.has(i) || !pos.has(j) || pos.get(i) < pos.get(j)) continue;
        const a = correct[i].role, b = correct[j].role;
        if (a === b) continue;
        const key = a + b, msg = RULES[key] || `<b>${(App.ROLES[a] || {}).name || a}</b> phải đứng trước <b>${(App.ROLES[b] || {}).name || b}</b>.`;
        if (!msgs.includes(msg)) msgs.push(msg);
        roles.add(a); roles.add(b);
      }
    }
    userIdx.forEach((ci, p) => { if (ci !== p) bad.add(p); });
    return { bad, msgs, roles: [...roles] };
  }

  /** Lời giải thích đầy đủ: câu tiếng Việt và tiếng Anh tô màu, kèm ghi chú */
  function explainHtml(ex, vi, en) {
    const chipHtml = (p) => { const r = App.ROLES[p.role] || { color: '#64748b', name: '' };
      return `<span class="pchip" style="--rc:${r.color}"><span class="pchip-t">${App.esc(p.text)}</span><small>${r.short || ''}</small></span>`; };
    const roles = [...new Set(en.map((p) => p.role))].filter((r) => App.ROLES[r]);
    return `<div class="pe-row"><span class="pe-flag">🇻🇳</span><div class="pline">${vi.map(chipHtml).join('')}</div></div>` +
      `<div class="pe-row"><span class="pe-flag">🇬🇧</span><div class="pline">${en.map(chipHtml).join('')}</div></div>` +
      `<p class="small muted">${roles.map((r) => `<b style="color:${App.ROLES[r].color}">${App.ROLES[r].short}</b> = ${App.ROLES[r].name}`).join(' · ')}</p>` +
      (ex.explain ? `<div>${ex.explain}</div>` : '');
  }

  App.exercises.register('order', {
    title: (ex) => ex.title || (ex.mode === 'type' ? 'Viết câu tiếng Anh' : 'Ghép câu đúng thứ tự'),
    render(ctx) {
      const ex = ctx.ex, en = App.parseParts(ex.en), vi = App.parseParts(ex.vi);
      const answers = [plain(en)].concat(ex.alt || []);
      const colors = ex.colors !== false;
      ctx.body.appendChild(h('div', { class: 'prompt' },
        h('div', { class: 'prompt-line' }, h('span', { class: 'vi-dot' }), colors ? line(vi, { label: true }) : h('span', null, plain(vi)))));

      const finish = (userIdx, said) => {
        const ok = answers.some((a) => App.normalize(a) === App.normalize(said));
        const res = { correct: ok, answer: plain(en), speakText: plain(en), explain: explainHtml(ex, vi, en) };
        if (!ok && userIdx) {
          const d = diagnose(en, userIdx);
          const wrongRoles = d.roles.map((r) => (App.ROLES[r] || {}).name).filter(Boolean);
          res.label = wrongRoles.length ? 'Sai vị trí: ' + wrongRoles.join(', ') : 'Chưa đúng thứ tự';
          res.noteHtml = h('div', null,
            h('div', { class: 'fb-mini' }, 'Bạn ghép:'), line(userIdx.map((ci) => en[ci]), { bad: d.bad }),
            h('div', { class: 'fb-mini' }, 'Đúng là:'), line(en),
            d.msgs.slice(0, 2).map((m) => h('div', { class: 'fb-rule', html: '👉 ' + m })));
        }
        return res;
      };

      if (ex.mode === 'type') {
        const input = h('textarea', { class: 'type-input', rows: 2, autocapitalize: 'sentences', spellcheck: 'false', placeholder: 'Viết câu tiếng Anh...' });
        input.addEventListener('input', () => ctx.ready(input.value.trim().length > 0));
        ctx.body.appendChild(input);
        if (colors) ctx.body.appendChild(h('div', { class: 'bank' }, shuffle(en.map((p, i) => i)).map((i) => chip(en[i]))));
        setTimeout(() => input.focus(), 200);
        ctx.onCheck = () => {
          const said = input.value.trim();
          let res = finish(null, said);
          if (!res.correct) {
            // Sai chính tả nhỏ thì cho qua, nhưng thiếu / thừa đuôi -s là lỗi ngữ pháp, không phải chính tả
            const stripS = (x) => App.normalize(x).split(' ').map((w) => w.replace(/(ies|es|s)$/, '')).join(' ');
            const sOnly = answers.some((a) => stripS(a) === stripS(said));
            const typo = !sOnly && answers.some((a) => App.checkTyped && App.checkTyped(said, [a]).ok);
            if (typo) return Object.assign(finish(null, answers[0]), { correct: true, label: 'Gần đúng! Chú ý chính tả', note: 'Bạn viết: ' + said });
            // Tìm vị trí từng cụm trong câu người học viết để chỉ ra phần sai chỗ
            const low = ' ' + App.normalize(said) + ' ';
            const found = en.map((p, i) => ({ i, at: low.indexOf(' ' + App.normalize(p.text) + ' ') }));
            if (found.every((f) => f.at >= 0)) {
              res = finish(found.sort((a, b) => a.at - b.at).map((f) => f.i), said);
            } else {
              const miss = found.filter((f) => f.at < 0).map((f) => en[f.i]);
              res.label = 'Thiếu hoặc sai từ';
              res.noteHtml = h('div', null, h('div', { class: 'fb-mini' }, 'Kiểm tra lại các phần:'), line(miss),
                miss.some((p) => /^(am|is|are)$/i.test(p.text)) ? h('div', { class: 'fb-rule', html: '👉 Tiếng Việt hay bỏ chữ “là”, nhưng tiếng Anh <b>bắt buộc</b> có <b>am / is / are</b> trước tính từ hoặc danh từ.' }) : null,
                miss.some((p) => p.role === 'V' && /s$/i.test(p.text) && low.includes(' ' + App.normalize(p.text).replace(/(ies|es|s)$/, '')))
                  ? h('div', { class: 'fb-rule', html: '👉 Chủ ngữ là <b>he / she / it</b> (một người, một vật) thì động từ phải <b>thêm -s / -es</b>: <i>He work<b>s</b>, she stud<b>ies</b></i>.' }) : null,
                miss.some((p) => p.role === 'V' && low.includes(' ' + App.normalize(p.text) + 's '))
                  ? h('div', { class: 'fb-rule', html: '👉 Sau <b>don’t / doesn’t / do / does</b>, động từ giữ <b>nguyên mẫu</b>, không thêm -s.' }) : null,
                en[0].role === 'Q' && !low.startsWith(' ' + App.normalize(en[0].text) + ' ')
                  ? h('div', { class: 'fb-rule', html: '👉 Từ để hỏi (<b>' + App.esc(en[0].text) + '</b>) phải đứng <b>đầu câu</b>, sau đó là do / does / is... rồi mới đến chủ ngữ.' }) : null,
                en[0].role === 'X' && miss.includes(en[0])
                  ? h('div', { class: 'fb-rule', html: '👉 Câu hỏi có / không cần <b>' + App.esc(en[0].text) + '</b> ở đầu câu.' }) : null,
                miss.some((p) => /^(a|an|the)$/i.test(p.text)) ? h('div', { class: 'fb-rule', html: '👉 Danh từ đếm được số ít cần <b>a / an / the</b> phía trước.' }) : null);
            }
          }
          return res;
        };
        ctx.onLock = () => { input.disabled = true; };
        return;
      }

      // Kiểu ô ghép
      const answer = h('div', { class: 'answer-zone' });
      const bank = h('div', { class: 'bank' });
      let order = shuffle(en.map((p, i) => i));
      if (en.length > 1 && order.every((v, i) => v === i)) order = order.slice(1).concat(order[0]);
      order.forEach((ci) => {
        const p = en[ci];
        const slot = h('span', { class: 'slot' });
        const tile = h('button', { class: 'tile ptile' + (colors ? ' colored' : ''), style: { '--rc': (App.ROLES[p.role] || {}).color || '#64748b' } },
          p.text, colors ? h('small', null, (App.ROLES[p.role] || {}).short || '') : null);
        tile.dataset.ci = ci;
        tile.onclick = () => {
          if (tile.parentNode === slot) { answer.appendChild(tile); App.speech.speak(p.text); }
          else slot.appendChild(tile);
          ctx.ready(answer.children.length === en.length);
        };
        slot.appendChild(tile);
        bank.appendChild(slot);
      });
      ctx.body.appendChild(answer);
      ctx.body.appendChild(bank);
      if (colors) ctx.body.appendChild(legend(en.map((p) => p.role)));
      ctx.onCheck = () => {
        const idx = [...answer.children].map((t) => +t.dataset.ci);
        return finish(idx, plain(idx.map((i) => en[i])));
      };
      ctx.onLock = () => { answer.classList.add('locked'); bank.classList.add('locked'); };
    }
  });

  /** Biến danh sách câu ghép thành chuỗi bài tập: ô ghép, viết lại, nghe nói */
  App.orderDrills = function (items, opts = {}) {
    const out = [];
    items.forEach((it, i) => {
      const o = Array.isArray(it) ? Object.assign({ vi: it[0], en: it[1] }, it[2] || {}) : it;
      const k = opts.mode || (i % 4 === 3 ? 'type' : 'tiles');
      out.push(Object.assign({ type: 'order', mode: k, colors: opts.colors }, o));
      if (opts.speak !== false && i % 4 === 1) out.push({ type: 'speak', sentence: plain(App.parseParts(o.en)), vi: plain(App.parseParts(o.vi)), title: 'Nghe và lặp lại' });
    });
    return out;
  };
})(window.App);
