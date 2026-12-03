// 소개 페이지 하단 Contact 영역: 메일 주소나 복사 버튼을 누르면 주소를 클립보드에 복사
(() => {
  document.querySelectorAll('.contact-mail').forEach(row => {
    const button = row.querySelector('.contact-copy');
    const address = row.querySelector('.contact-address');
    if (!button) return;
    const label = button.querySelector('span');
    const original = label.textContent;
    let timer;
    const copy = async () => {
      const text = button.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const field = Object.assign(document.createElement('textarea'), { value: text });
        document.body.append(field);
        field.select();
        document.execCommand('copy');
        field.remove();
      }
      label.textContent = button.dataset.copiedLabel || original;
      button.classList.add('is-copied');
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = original; button.classList.remove('is-copied'); }, 1600);
    };
    button.addEventListener('click', copy);
    address?.addEventListener('click', copy);
  });
})();

(() => {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => { node.nodeValue = node.nodeValue.replaceAll('UX/UI', 'UX•UI'); });
})();

// ABOUT footer controls: match the work page motion and top-of-page actions.
(() => {
  const footer = document.querySelector('footer');
  if (!footer || footer.querySelector('.about-footer-controls')) return;
  footer.querySelector(':scope > span')?.remove();
  const watermark = document.createElement('span');
  watermark.className = 'about-watermark';
  watermark.textContent = '© 2026 JAY';
  footer.prepend(watermark);
  const controls = document.createElement('div');
  controls.className = 'about-footer-controls';
  const motion = document.createElement('button');
  motion.type = 'button';
  const top = document.createElement('a');
  top.href = '#';
  const korean = document.documentElement.lang === 'ko';
  const update = () => {
    const on = document.documentElement.dataset.motion !== 'false';
    motion.textContent = korean ? `모션 ${on ? '켜짐 ◉' : '꺼짐 ○'}` : `Motion ${on ? 'on ◉' : 'off ○'}`;
    motion.setAttribute('aria-pressed', String(on));
  };
  motion.addEventListener('click', () => {
    document.documentElement.dataset.motion = document.documentElement.dataset.motion === 'false' ? 'true' : 'false';
    update();
    document.dispatchEvent(new Event('motionchange'));
  });
  top.textContent = korean ? '맨 위로 ↑' : 'Back to top ↑';
  top.addEventListener('click', event => { event.preventDefault(); window.scrollTo({top:0, behavior:'smooth'}); });
  controls.append(motion, top);
  footer.append(controls);
  update();
})();
