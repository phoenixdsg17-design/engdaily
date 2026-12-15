/* Thẻ thông tin: giới thiệu chủ đề bài học hoặc mẹo ngữ pháp. Không chấm điểm. */
App.exercises.register('info', {
  scored: false,
  title: (ex) => ex.variant === 'tip' ? '' : '',
  render(ctx) {
    const { h } = App, ex = ctx.ex;
    if (ex.variant === 'tip') {
      ctx.body.appendChild(h('div', { class: 'tip-card' },
        h('div', { class: 'tip-tag' }, '💡 ' + (ex.title || 'Mẹo ngữ pháp')),
        h('div', { class: 'tip-html', html: ex.html })));
    } else {
      ctx.body.appendChild(h('div', { class: 'topic-card' },
        h('div', { class: 'topic-emoji' }, ex.emoji || '📘'),
        h('div', { class: 'bubble' },
          h('div', { class: 'bubble-tag' }, 'Chủ đề hôm nay:'),
          h('div', { class: 'bubble-title' }, '«' + ex.title + '»'),
          h('p', null, ex.text || ''))));
    }
    ctx.continueOnly(ex.variant === 'tip' ? 'Đã hiểu' : 'Học các từ vựng');
  }
});
