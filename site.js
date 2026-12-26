// Blog filters. Topic and format buttons are built from the posts, so a new
// data-format ("Listen" or "Watch") gets its own button by itself.
{
  const bar = document.getElementById('filters');
  if (bar) {
    const posts = [...document.querySelectorAll('.post[data-topic]')];
    const formats = [...new Set(posts.map(p => p.dataset.format))];
    const names = ['All', ...new Set(posts.map(p => p.dataset.topic)), ...(formats.length > 1 ? formats : [])];
    names.forEach((n, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = n; b.setAttribute('aria-pressed', i === 0);
      b.addEventListener('click', () => {
        bar.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', o === b));
        posts.forEach(p => { p.hidden = n !== 'All' && p.dataset.topic !== n && p.dataset.format !== n; });
      });
      bar.append(b);
    });
  }
}
// Home page lift panel: lights the button for the floor in view.
{
  const lift = document.querySelector('.lift');
  if (lift) {
    const floors = [...document.querySelectorAll('.floor')];
    const mark = () => {
      const mid = innerHeight / 2;
      const now = floors.find(f => { const b = f.getBoundingClientRect(); return b.top <= mid && b.bottom > mid; });
      lift.classList.toggle('on', !!now);
      lift.querySelectorAll('a').forEach(a => {
        if (now && a.hash === '#' + now.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    };
    addEventListener('scroll', mark, { passive: true }); addEventListener('resize', mark); mark();
  }
}
