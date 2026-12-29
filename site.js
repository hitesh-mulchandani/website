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

// Cloudflare Web Analytics. Counts visits without cookies, on the live site only.
if (/(^|\.)hiteshmulchandani\.com$/.test(location.hostname)) {
  const s = document.createElement('script');
  s.type = 'module';
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', '{"token": "213f453ba160432d94b9bdad56608cf5"}');
  document.body.append(s);
}
