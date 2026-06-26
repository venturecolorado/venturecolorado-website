window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 10);
});

// Active nav link — matches current filename to nav href
(function () {
  const file = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href') || '';
    const hfile = href.split('/').pop().split('#')[0] || 'index.html';
    if (hfile === file) a.classList.add('active');
  });
})();

const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// Smooth scroll: handles both #hash and index.html#hash when on index.html
document.querySelectorAll('a[href*="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href') || '';
    let hash = null;
    if (href.startsWith('#')) {
      hash = href;
    } else if (href.startsWith('index.html#')) {
      const onIndex = ['', 'index.html'].includes(window.location.pathname.split('/').pop());
      if (onIndex) hash = '#' + href.split('#')[1];
    }
    if (hash) {
      const t = document.querySelector(hash);
      if (t) {
        e.preventDefault();
        t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        document.querySelector('.nav-links').classList.remove('open');
      }
    }
  });
});
