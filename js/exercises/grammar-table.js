/*
 * Bảng ngữ pháp: điền lần lượt từng dòng bằng cách bấm các lựa chọn (vd: want / wants).
 * Dữ liệu: { title:'Want hay Wants', rows:[['I','want','coffee'], ...], blank:1, options:['want','wants'], explain }
 */
App.exercises.register('grammar-table', {
  title: (ex) => ex.title || 'Chọn dạng đúng',
  render(ctx) {
    const { h } = App, ex = ctx.ex;
    const blank = ex.blank == null ? 1 : ex.blank;
    let row = 0, mistakes = 0;
    const table = h('div', { class: 'gtable' });
    const cells = ex.rows.map((r) => {
      const tr = h('div', { class: 'gt-row' });
      const tds = r.map((c, i) => h('span', { class: 'gt-cell c' + i + (i === blank ? ' blank' : '') }, i === blank ? '' : c));
      tds.forEach((td) => tr.appendChild(td));
      table.appendChild(tr);
      return { tr, tds };
    });
    function focus() {
      cells.forEach((c, i) => c.tr.classList.toggle('active', i === row));
      if (cells[row]) cells[row].tds[blank].textContent = '…';
    }
    const bar = h('div', { class: 'gt-options' });
    App.shuffle(ex.options).forEach((o) => {
      bar.appendChild(h('button', { class: 'btn primary', onclick: () => choose(o) }, o));
    });
    function choose(o) {
      if (row >= ex.rows.length) return;
      const want = ex.rows[row][blank];
      const td = cells[row].tds[blank];
      if (o === want) {
        td.textContent = want; td.classList.add('filled');
        cells[row].tr.classList.remove('active');
        App.speech.speak(ex.rows[row].join(' '));
        row++;
        if (row >= ex.rows.length) {
          bar.classList.add('locked');
          setTimeout(() => ctx.submit({ correct: mistakes === 0, label: mistakes ? `Xong! Sai ${mistakes} lần` : 'Bạn đã trả lời đúng toàn bộ!', explain: ex.explain }), 600);
        } else focus();
      } else {
        mistakes++; App.beep('bad');
        cells[row].tr.classList.add('shake');
        setTimeout(() => cells[row] && cells[row].tr.classList.remove('shake'), 400);
      }
    }
    ctx.body.appendChild(table);
    if (ex.hint) ctx.body.appendChild(h('div', { class: 'gt-hint', html: ex.hint }));
    ctx.body.appendChild(bar);
    focus();
  }
});
