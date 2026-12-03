(() => {
  const supported = ['ko', 'en'];
  const localFile = location.protocol === 'file:';
  // 공개 주소에서는 .html 을 숨김: /ko/index.html → /ko/, /ko/about.html → /ko/about
  if (!localFile && /\.html$/.test(location.pathname)) {
    history.replaceState(null, '', location.pathname.replace(/(index)?\.html$/, '') + location.search + location.hash);
  }
  // 파일을 직접 열어 미리볼 때(file://)는 .html 없는 링크에 .html 을 붙여야 열림
  if (localFile) {
    document.querySelectorAll('a[href]').forEach(link => {
      const raw = link.getAttribute('href');
      if (/^([a-z]+:|#|\/\/)/i.test(raw)) return;
      const destination = new URL(raw, location.href);
      if (destination.protocol !== 'file:') return;
      if (destination.pathname.endsWith('/')) destination.pathname += 'index.html';
      else if (!/\.[a-z0-9]+$/i.test(destination.pathname)) destination.pathname += '.html';
      link.href = destination.href;
    });
  }
  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  if (document.documentElement.dataset.entry === 'true') {
    const config = window.siteConfig || {};
    const saved = read('jay.language');
    const detected = config.detectBrowserLanguage ? (navigator.language.startsWith('ko') ? 'ko' : 'en') : null;
    const lang = supported.includes(saved) ? saved : detected || (supported.includes(config.defaultLanguage) ? config.defaultLanguage : 'ko');
    location.replace(new URL(`${lang}/${localFile ? 'index.html' : ''}${location.search}${location.hash}`, location.href));
    return;
  }
  document.querySelectorAll('[data-language]').forEach(link => {
    link.addEventListener('click', () => {
      try { localStorage.setItem('jay.language', link.dataset.language); } catch { /* Storage may be blocked. */ }
      const destination = new URL(link.href);
      destination.hash = location.hash;
      link.href = destination.href;
    });
  });
})();
