// 소개 페이지 하단 Contact 영역: 메일 주소나 복사 버튼을 누르면 주소를 클립보드에 복사
(() => {
  document.querySelectorAll('.contact-mail').forEach(row => {
    const button = row.querySelector('.contact-copy');
    const address = row.querySelector('.contact-address');
    if (!button) return;
    const email = 'zlspfmqk33@gmail.com';
    button.dataset.copy = email;
    const addressText = address?.querySelector('span');
    if (addressText) addressText.textContent = email;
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

// The first experience entry is shown as CEO only.
document.querySelector('.career-list .career-card .career-title span')?.replaceChildren('CEO');

const firstCareerPoints = document.querySelector('.career-list .career-card .career-points');
if (firstCareerPoints) {
  const firstPoint = firstCareerPoints.querySelector('li');
  const isKorean = document.documentElement.lang.toLowerCase().startsWith('ko');
  if (firstPoint && isKorean) firstPoint.textContent = '2인 개발팀에서 Unity 기반 3매치 퍼즐 게임의 기획과 개발을 주도';
  if (!firstCareerPoints.querySelector('.launch-point')) {
    const launchPoint = document.createElement('li');
    launchPoint.className = 'launch-point';
    launchPoint.textContent = isKorean
      ? '2026년 10월 Google Play 및 App Store 정식 출시 완료'
      : 'Officially launched on Google Play and the App Store in October 2026.';
    firstCareerPoints.insertBefore(launchPoint, firstCareerPoints.children[1] || null);
  }
}

const contactSection = document.querySelector('.contact-section');
if (contactSection) {
  const contactTitle = contactSection.querySelector('h2');
  const contactCopy = contactSection.querySelector('p');
  const isKorean = document.documentElement.lang.toLowerCase().startsWith('ko');
  if (contactTitle) contactTitle.textContent = isKorean
    ? '플레이어의 다음 행동까지 설계합니다.'
    : 'I design the player’s next move.';
  if (contactCopy) {
    if (isKorean) {
      contactCopy.innerHTML = '게임의 의도를 즐거운 경험으로 바꾸고, 유저가 느끼는 즐거움의 가치가 분명하게 전달되도록 UX/UI를 설계합니다.<br>플레이어가 오래 기억하고 다시 찾는 경험을 만들어 가고자 합니다.';
    } else {
      contactCopy.innerHTML = 'I turn game intent into clear, engaging experiences that guide players naturally through every moment.<br>Let’s create a better player experience together.';
    }
  }
}

const superSeedLogo = document.querySelector('.career-list .career-card .career-logo');
if (superSeedLogo) {
  superSeedLogo.replaceChildren(Object.assign(new Image(), {
    src: '../assets/logos/Logo_SuperSeed.png',
    alt: 'Super Seed logo'
  }));
  superSeedLogo.classList.add('career-logo--image');
}

const ncsoftLogo = document.querySelectorAll('.career-list .career-card .career-logo')[1];
if (ncsoftLogo) {
  ncsoftLogo.replaceChildren(Object.assign(new Image(), {
    src: '../assets/logos/Logo_NCSOFT.png',
    alt: 'NCSOFT logo'
  }));
  ncsoftLogo.classList.add('career-logo--image');
}

const npixelLogo = document.querySelectorAll('.career-list .career-card .career-logo')[2];
if (npixelLogo) {
  npixelLogo.replaceChildren(Object.assign(new Image(), {
    src: '../assets/logos/Logo_NPIXEL.png',
    alt: 'NPIXEL logo'
  }));
  npixelLogo.classList.add('career-logo--image');
}

const kraftonLogo = document.querySelectorAll('.career-list .career-card .career-logo')[3];
if (kraftonLogo) {
  kraftonLogo.replaceChildren(Object.assign(new Image(), {
    src: '../assets/logos/Logo_KRAFTON.png',
    alt: 'KRAFTON logo'
  }));
  kraftonLogo.classList.add('career-logo--image');
}

const fifthCareerLogo = document.querySelectorAll('.career-list .career-card .career-logo')[4];
if (fifthCareerLogo) {
  fifthCareerLogo.replaceChildren(Object.assign(new Image(), {
    src: '../assets/logos/Logo_Card5.png',
    alt: 'Career card 5 logo'
  }));
  fifthCareerLogo.classList.add('career-logo--image');
}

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
