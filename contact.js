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
