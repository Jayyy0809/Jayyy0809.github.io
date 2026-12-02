// site-config.js의 nav 설정으로 우측 상단 탭을 그림. HTML에 적힌 기존 링크는 스크립트가 꺼졌을 때의 대비용.
(() => {
  const items = window.siteConfig?.nav;
  const nav = document.querySelector('header nav');
  if (!Array.isArray(items) || !nav) return;
  const lang = document.documentElement.lang === 'ko' ? 'ko' : 'en';
  const projectCount = String(document.querySelectorAll('.project[data-project]').length).padStart(2, '0');
  const links = items.map(item => {
    const link = document.createElement('a');
    link.href = typeof item.href === 'string' ? item.href : (item.href?.[lang] ?? item.href?.en ?? '#');
    const label = typeof item.label === 'string' ? item.label : item.label?.[lang] ?? item.label?.en ?? '';
    link.textContent = label + (item.arrow ? ' ↗' : '');
    if (item.count) {
      const badge = document.createElement('span');
      badge.textContent = projectCount;
      link.append(' ', badge);
    }
    if (item.button) link.className = 'nav-contact';
    if (item.current) link.setAttribute('aria-current', 'page');
    if (item.newTab) { link.target = '_blank'; link.rel = 'noopener'; }
    return link;
  });
  nav.querySelectorAll(':scope > a').forEach(link => link.remove());
  nav.prepend(...links);
})();
