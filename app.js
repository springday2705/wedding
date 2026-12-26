// 금의 밝은 면과 그늘을 강조색에서 만든다
const root = document.documentElement;
const probe = document.body.appendChild(W.el('i'));
probe.style.color = 'var(--key)';
const key = getComputedStyle(probe).color.match(/[\d.]+/g).slice(0, 3).map(Number);
probe.remove();
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const rgb = (c, a = 1) => `rgb(${c.join(' ')} / ${a})`;
root.style.setProperty('--lite', rgb(mix(key, [255, 246, 214], 0.68)));
root.style.setProperty('--deep', rgb(mix(key, [20, 10, 0], 0.38)));

W.fill();
W.$('#album')?.append(...W.images.gallery.map((_, i) => W.photo(i)));
W.$('#big').textContent = [W.text.month, W.text.day].map((n) => String(n).padStart(2, '0')).join('.');

// 이름에 빛이 지나가면 사진이 떠오른다
W.openWhen((pause) => pause(900), W.$('.open'));

// 스크롤하면 금박에 비친 빛이 글자를 따라 움직인다
if (!W.calm) {
  W.$$('.foil').forEach((n) => {
    let queued = false;
    const draw = () => {
      queued = false;
      const r = n.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      n.style.backgroundPosition = `${Math.round((r.top / innerHeight) * 1000) / 10}% 0`;
    };
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(draw); } }, { passive: true });
  });
}

// 글을 줄마다 나누고, 떠오를 것들을 표시한다
W.$$('[data-t="greeting"], [data-t="story"]').forEach((p) => {
  const lines = p.textContent.split('\n').map((line) => W.el('span', '', line || '\u00a0'));
  p.classList.add('lines');
  p.replaceChildren(...lines);
});
W.$$('section:not(.open) > :not(.lines, .parents, .duo, .album), .lines span, .parents p, .duo button, .album button, footer p').forEach((n) => { n.dataset.in = ''; });
// 함께 보이는 줄과 나란한 사진은 조금씩 늦게 나온다
W.$$('.lines span, .parents p').forEach((n) => n.style.setProperty('--i', [...n.parentNode.children].indexOf(n) % 5));
W.$$('.album button:nth-child(3n)').forEach((n) => n.style.setProperty('--i', 2));
W.reveal();
