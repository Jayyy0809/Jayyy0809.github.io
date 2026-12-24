// Plain scripts also run when index.html is opened directly (file://).
const projects = window.portfolioProjects;

// Add three standalone Battle Royale portfolio cards after the original card.
const projectGrid = document.querySelector('.grid');
const battleRoyaleCard = projectGrid?.querySelector('[data-project="battle-royale"]');
const firstBattleRoyaleCard = battleRoyaleCard;
if (projectGrid && battleRoyaleCard && !projectGrid.dataset.battleRoyaleCopies) {
  for (let i = 0; i < 3; i += 1) {
    projectGrid.insertBefore(battleRoyaleCard.cloneNode(true), battleRoyaleCard.nextSibling);
  }
  projectGrid.dataset.battleRoyaleCopies = '3';
}
const secondBattleRoyaleCard = projectGrid?.querySelectorAll('[data-project="battle-royale"]')[1];
const thirdBattleRoyaleCard = projectGrid?.querySelectorAll('[data-project="battle-royale"]')[2];
const eighthCard = projectGrid?.querySelectorAll('.project')[7];
if (eighthCard) eighthCard.dataset.project = 'icon-set';
const korean = document.documentElement.lang === 'ko';
const dialog = document.querySelector('#project-dialog');
let opener;
const locale = korean ? 'ko' : 'en';
function normalizeUxText(root = document.body) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => { node.nodeValue = node.nodeValue.replaceAll('UX/UI', 'UX•UI'); });
}
function projectImage(project, media, className) {
  const image = new Image();
  image.className = className;
  image.alt = media.alt?.[locale] || '';
  image.decoding = 'async';
  image.src = new URL(`../projects/${project.id}/${media.src}`, location.href).href;
  return image;
}
// 팝업 좌우 폭: site-config.js의 modal.width 값을 CSS 변수로 전달
{
  const modal = window.siteConfig?.modal || {}, root = document.documentElement.style;
  if (modal.width) root.setProperty('--modal-width', `${modal.width}px`);
  if (modal.background) root.setProperty('--modal-bg', modal.background);
  if (modal.imageGap !== undefined) root.setProperty('--modal-gap', `${modal.imageGap}px`);
}
// One project file supplies both the static card's updated copy and its dialog.
document.querySelectorAll('.project[data-project]').forEach(card => {
  const project = projects.find(item => item.id === card.dataset.project);
  if (!project) return;
  const content = { ...(korean ? project.ko : project) };
  if (card === firstBattleRoyaleCard) {
    content.title = 'SUPER POP! #1';
    content.subtitle = korean ? 'SUPER SEED의 "SUPER POP!" 프로젝트 #1' : 'SUPER SEED’s "SUPER POP!" Project #1';
  }
  if (card === secondBattleRoyaleCard) {
    content.title = 'SUPER POP! #2';
    content.subtitle = korean ? 'SUPER SEED의 "SUPER POP!" 프로젝트 #2' : 'SUPER SEED’s "SUPER POP!" Project #2';
  }
  if (card === thirdBattleRoyaleCard) {
    content.title = 'SUPER POP! #3';
    content.subtitle = korean ? 'SUPER SEED의 "SUPER POP!" 프로젝트 #3' : 'SUPER SEED’s "SUPER POP!" Project #3';
  }
  card.querySelector('h3').textContent = project.title;
  card.querySelector('.project-info p').textContent = content.subtitle.replace(/\./g, '');
  card.querySelector('.meta-cat').textContent = project.category === 'Professional' ? 'professional work' : 'personal projects';
  card.querySelector('.meta-role').textContent = card === firstBattleRoyaleCard || card === secondBattleRoyaleCard || card === thirdBattleRoyaleCard ? 'CEO' : 'UX/UI';
  if (project.year) card.querySelector('.meta-year').textContent = project.year;
  card.querySelector('h3').textContent = content.title || project.title;
  if (card === firstBattleRoyaleCard) {
    card.querySelector('.meta-year').textContent = '2026';
    card.querySelector('.meta-cat').textContent = 'professional work';
  }
  if (card === secondBattleRoyaleCard) {
    card.querySelector('.meta-year').textContent = '2026';
    card.querySelector('.meta-cat').textContent = 'professional work';
  }
  if (card === thirdBattleRoyaleCard) {
    card.querySelector('.meta-year').textContent = '2026';
    card.querySelector('.meta-cat').textContent = 'professional work';
  }
  card.setAttribute('aria-label', korean ? `${content.title || project.title} 살펴보기` : `Explore ${content.title || project.title}`);
  if (project.cover) {
    const image = projectImage(project, project.cover, 'project-cover');
    if (project.cover.position) image.style.objectPosition = project.cover.position; // 카드 썸네일에서 보일 영역
    image.addEventListener('load', () => card.querySelector('.art-object').replaceChildren(image));
  }
});
normalizeUxText();

// Use the Super Pop cover only for the first Battle Royale card.
if (firstBattleRoyaleCard) {
  const superPopCover = new Image();
  superPopCover.className = 'project-cover';
  superPopCover.alt = korean ? 'SUPER POP 프로젝트 커버' : 'SUPER POP project cover';
  superPopCover.src = new URL('../projects/battle-royale/images/cover-superpop.png', location.href).href;
  superPopCover.addEventListener('load', () => firstBattleRoyaleCard.querySelector('.art-object')?.replaceChildren(superPopCover));
}
if (secondBattleRoyaleCard) {
  const superPopCover02 = new Image();
  superPopCover02.className = 'project-cover';
  superPopCover02.alt = korean ? 'SUPER POP 프로젝트 2 커버' : 'SUPER POP project 2 cover';
  superPopCover02.src = new URL('../projects/battle-royale/images/cover-superpop-02.png', location.href).href;
  superPopCover02.addEventListener('load', () => secondBattleRoyaleCard.querySelector('.art-object')?.replaceChildren(superPopCover02));
}
if (thirdBattleRoyaleCard) {
  const superPopCover03 = new Image();
  superPopCover03.className = 'project-cover';
  superPopCover03.alt = korean ? 'SUPER POP 프로젝트 3 커버' : 'SUPER POP project 3 cover';
  superPopCover03.src = new URL('../projects/battle-royale/images/cover-superpop-03.png', location.href).href;
  superPopCover03.addEventListener('load', () => thirdBattleRoyaleCard.querySelector('.art-object')?.replaceChildren(superPopCover03));
}
const iconSetCard = eighthCard;
if (iconSetCard) {
  const iconSetCover = new Image();
  iconSetCover.className = 'project-cover';
  iconSetCover.alt = korean ? 'Skills & Status Icon Set 커버' : 'Skills & Status Icon Set cover';
  iconSetCover.src = new URL('../projects/icon-set/images/cover-icon-001-v3.png', location.href).href;
  iconSetCard.querySelector('h3').textContent = 'Skills & Status Icon Set';
  iconSetCard.querySelector('.art-object')?.replaceChildren(iconSetCover);
}
function renderGallery(project) {
  let gallery = dialog.querySelector('.project-gallery');
  if (!gallery) {
    gallery = document.createElement('div');
    gallery.className = 'project-gallery';
    document.querySelector('#project-description').after(gallery);
  }
  gallery.replaceChildren();
  dialog.querySelector('.project-link')?.remove();
  if (project.link) {
    const link = document.createElement('a');
    link.className = 'project-link';
    link.href = project.link;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = korean ? 'Behance에서 보기 ↗' : 'View on Behance ↗';
    gallery.after(link);
  }
  const galleryItems = opener === firstBattleRoyaleCard && project.id === 'battle-royale'
    ? [{
      src: 'images/superpop-portfolio-set-001.png',
      alt: { ko: 'SUPER POP 포트폴리오 상세 이미지', en: 'SUPER POP portfolio detail image' }
    }]
    : opener === secondBattleRoyaleCard && project.id === 'battle-royale'
      ? [
        {
          src: 'images/superpop-portfolio-set-012.png',
          alt: { ko: 'SUPER POP 프로젝트 2 상세 이미지', en: 'SUPER POP project 2 detail image' }
        },
        {
          row: [
            {
              src: 'images/gameplay.gif',
              alt: { ko: '게임플레이 GIF', en: 'Gameplay GIF' }
            },
            {
              src: 'images/gameplay_success.gif',
              alt: { ko: '게임플레이 성공 GIF', en: 'Gameplay success GIF' }
            },
            {
              src: 'images/gameplay_fail.gif',
              alt: { ko: '게임플레이 실패 GIF', en: 'Gameplay failure GIF' }
            }
          ]
        },
        {
          src: 'images/superpop-portfolio-set-022.png',
          alt: { ko: 'SUPER POP 프로젝트 2 추가 상세 이미지', en: 'Additional SUPER POP project 2 detail image' }
        }
      ]
    : opener === thirdBattleRoyaleCard && project.id === 'battle-royale'
      ? [
        {
          src: 'images/superpop-portfolio-set-013.png',
          alt: { ko: 'SUPER POP 프로젝트 3 상세 이미지', en: 'SUPER POP project 3 detail image' }
        },
        {
          row: [
            {
              src: 'images/luckyspin.gif',
              alt: { ko: '럭키 스핀 GIF', en: 'Lucky spin GIF' }
            },
            {
              src: 'images/mission.gif',
              alt: { ko: '미션 GIF', en: 'Mission GIF' }
            },
            {
              src: 'images/stagepass.gif',
              alt: { ko: '스테이지 패스 GIF', en: 'Stage pass GIF' }
            },
            {
              src: 'images/challenge.gif',
              alt: { ko: '챌린지 GIF', en: 'Challenge GIF' }
            }
          ]
        },
        {
          src: 'images/superpop-portfolio-set-023.png',
          alt: { ko: 'SUPER POP 프로젝트 3 추가 상세 이미지', en: 'Additional SUPER POP project 3 detail image' }
        },
        {
          row: [
            {
              src: 'images/loading.gif',
              alt: { ko: '로딩 GIF', en: 'Loading GIF' }
            },
            {
              src: 'images/mail.gif',
              alt: { ko: '메일 GIF', en: 'Mail GIF' }
            },
            {
              src: 'images/setting.gif',
              alt: { ko: '설정 GIF', en: 'Setting GIF' }
            }
          ]
        },
        {
          src: 'images/superpop-portfolio-set-033.png',
          alt: { ko: 'SUPER POP 프로젝트 3 마무리 이미지', en: 'SUPER POP project 3 closing image' }
        }
      ]
    : opener === eighthCard && project.id === 'icon-set'
      ? [{
        src: 'images/icon-buff.png',
        alt: { ko: 'Skills & Status Icon Set 상세 이미지', en: 'Skills & Status Icon Set detail image' }
      }]
    : (project.gallery || []);
  for (const media of galleryItems) gallery.append(renderMedia(project, media));
}
// 팝업 갤러리 항목 하나: 이미지 / Vimeo / 기타 영상(embed) / 가로 나열(row)
function renderMedia(project, media) {
  const figure = document.createElement('figure');
  if (media.row) {
    // "row": [항목, 항목, ...] → 가로로 나란히 배치 (Behance 그리드와 동일)
    figure.className = 'media-row';
    for (const item of media.row) figure.append(renderMedia(project, item));
  } else if (media.vimeo || media.embed) {
    // "vimeo": 영상 번호, "embed": 영상 주소, "ratio": 가로 / 세로 비율
    const frame = document.createElement('iframe');
    frame.src = media.vimeo ? `https://player.vimeo.com/video/${media.vimeo}?badge=0&autopause=0&transparent=0` : media.embed;
    frame.title = media.alt?.[locale] || '';
    frame.loading = 'lazy';
    frame.allow = 'autoplay; fullscreen; picture-in-picture';
    frame.allowFullscreen = true;
    frame.className = 'project-video';
    frame.style.aspectRatio = media.ratio || '16 / 9';
    if (media.maxWidth) frame.style.maxWidth = `${media.maxWidth}px`;
    figure.append(frame);
    // "padBottom": 영상 아래 여백. 폭 대비 % (예: 20 → 폭의 20%)
    // "padBackground": 여백 색 (CSS 값, 그라데이션 가능). 생략 시 검정
    if (media.padBottom) {
      const pad = document.createElement('div');
      pad.style.paddingTop = `${media.padBottom}%`; // %는 폭 기준이라 화면 크기에 맞춰 함께 줄어듦
      pad.style.background = media.padBackground || '#000';
      figure.append(pad);
    }
  } else {
    const image = projectImage(project, media, '');
    image.loading = 'lazy';
    image.addEventListener('error', () => figure.remove());
    // 가로 나열 안에서는 이미지 비율대로 폭을 나눠 높이를 맞춤
    image.addEventListener('load', () => { figure.style.flex = `${image.naturalWidth / image.naturalHeight} 1 0`; });
    figure.append(image);
  }
  if (media.caption?.[locale]) {
    const caption = document.createElement('figcaption');
    caption.textContent = media.caption[locale];
    figure.append(caption);
  }
  return figure;
}
document.querySelectorAll('.project[data-project]').forEach(card => {
  card.addEventListener('click', () => {
    const project = projects.find(item => item.id === card.dataset.project);
    const content = { ...(korean ? project.ko : project) };
    opener = card;
    const isSuperPop = card === firstBattleRoyaleCard && project.id === 'battle-royale';
    if (isSuperPop) {
      content.title = 'SUPER POP! #1';
      content.category = 'professional work';
      content.subtitle = korean ? 'SUPER SEED의 "SUPER POP!" 프로젝트 #1' : 'SUPER SEED’s "SUPER POP!" Project #1';
      content.description = content.subtitle;
    }
    if (card === secondBattleRoyaleCard && project.id === 'battle-royale') {
      content.title = 'SUPER POP! #2';
      content.category = 'professional work';
      content.subtitle = korean ? 'SUPER SEED의 "SUPER POP!" 프로젝트 #2' : 'SUPER SEED’s "SUPER POP!" Project #2';
      content.description = content.subtitle;
    }
    if (card === thirdBattleRoyaleCard && project.id === 'battle-royale') {
      content.title = 'SUPER POP! #3';
      content.category = 'professional work';
      content.subtitle = korean ? 'SUPER SEED의 "SUPER POP!" 프로젝트 #3' : 'SUPER SEED’s "SUPER POP!" Project #3';
      content.description = content.subtitle;
    }
    const prefix = project.demo ? (korean ? '예시 콘셉트 / ' : 'CONCEPT STUDY / ') : '';
    document.querySelector('#project-category').textContent = `${prefix}${content.category}${project.demo ? '' : ` / ${project.year}`}`;
    dialog.querySelector('.placeholder-note').hidden = !project.demo;
    document.querySelector('#project-about').textContent = project.demo ? (korean ? '콘셉트 소개' : 'About this concept') : (korean ? '프로젝트 소개' : 'About this project');
    document.querySelector('#project-title').textContent = content.title || project.title;
    document.querySelector('#project-subtitle').textContent = content.subtitle;
    document.querySelector('#project-description').textContent = content.description;
    const art = document.querySelector('#project-art');
    art.className = `modal-art art ${project.theme}`;
    const fallback = document.createElement('span');
    fallback.textContent = content.title || project.title;
    art.replaceChildren(fallback);
    // 팝업 상단 대표 이미지: 카드 썸네일과 겹치지 않도록 기본은 숨김. cover.showInDetail: true면 표시
    art.hidden = !(project.cover?.showInDetail) && !!project.cover;
    if (project.cover?.showInDetail) {
      const image = projectImage(project, project.cover, '');
      image.addEventListener('load', () => { if (dialog.dataset.project === project.id) art.replaceChildren(image); });
    }
    dialog.dataset.project = project.id;
    renderGallery(project);
    normalizeUxText(dialog);
    dialog.showModal();
    dialog.scrollTop = 0; requestAnimationFrame(window.updateModalThumb);
    document.body.style.overflow = 'hidden';
  });
});
// 팝업 스크롤 포인터: 콘텐츠 양과 상관없이 항상 같은 세로 길이 (site-config.js modal.scrollThumbLength)
{
  const modal = window.siteConfig?.modal || {};
  const fixedLength = modal.scrollThumbLength ?? 80;
  if (modal.scrollThumbWidth) document.documentElement.style.setProperty('--thumb-width', `${modal.scrollThumbWidth}px`);
  const thumb = document.createElement('div');
  thumb.className = 'modal-thumb';
  dialog.append(thumb);
  const update = () => {
    const rect = dialog.getBoundingClientRect();
    const max = dialog.scrollHeight - dialog.clientHeight;
    thumb.hidden = max <= 0;
    if (max <= 0) return;
    const length = Math.min(fixedLength, rect.height);
    thumb.style.height = `${length}px`;
    thumb.style.top = `${rect.top + (rect.height - length) * (dialog.scrollTop / max)}px`;
    thumb.style.left = `${rect.right + 6}px`;
  };
  dialog.addEventListener('scroll', update, {passive: true});
  addEventListener('resize', update);
  new ResizeObserver(update).observe(dialog);
  dialog.addEventListener('load', update, true);
  let start = null;
  thumb.addEventListener('pointerdown', event => {
    start = {y: event.clientY, scroll: dialog.scrollTop};
    thumb.setPointerCapture(event.pointerId); thumb.classList.add('dragging');
  });
  thumb.addEventListener('pointermove', event => {
    if (!start) return;
    const rect = dialog.getBoundingClientRect();
    const max = dialog.scrollHeight - dialog.clientHeight;
    dialog.scrollTop = start.scroll + (event.clientY - start.y) * max / (rect.height - thumb.offsetHeight);
  });
  const stop = () => { start = null; thumb.classList.remove('dragging'); };
  thumb.addEventListener('pointerup', stop);
  thumb.addEventListener('pointercancel', stop);
  window.updateModalThumb = update;
}
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
// 이미지·영상 바깥의 빈 영역을 눌러도 닫힘. 팝업 배경이 투명해 좁은 이미지 양옆도 바깥으로 취급
{
  const isOutside = target => target === dialog || target.matches('.project-gallery, .project-gallery figure');
  let pressedOutside = false; // 안에서 누르고 밖에서 뗀 경우에는 닫지 않음
  dialog.addEventListener('pointerdown', event => { pressedOutside = isOutside(event.target); });
  dialog.addEventListener('click', event => { if (pressedOutside && isOutside(event.target)) dialog.close(); });
}
dialog.addEventListener('close', () => {
  document.body.style.overflow = '';
  dialog.querySelector('.project-gallery')?.replaceChildren(); // 창을 닫으면 재생 중인 영상도 정지
  opener?.focus();
});
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let preference;
try { preference = localStorage.getItem('jay.motion'); } catch { /* File or private storage may be blocked. */ }
let motion = preference !== 'off' && !reducedMotion.matches;
const motionToggle = document.querySelector('#motion-toggle');
function updateMotion() {
  document.documentElement.dataset.motion = String(motion);
  motionToggle.setAttribute('aria-pressed', String(motion));
  motionToggle.textContent = korean ? `모션 ${motion ? '켜짐 ◉' : '꺼짐 ○'}` : `Motion ${motion ? 'on ◉' : 'off ○'}`;
  document.dispatchEvent(new Event('motionchange'));
}
motionToggle.addEventListener('click', () => {
  if (reducedMotion.matches) return;
  motion = !motion;
  preference = motion ? 'on' : 'off';
  try { localStorage.setItem('jay.motion', preference); } catch { /* Optional persistence. */ }
  updateMotion();
});
function syncSystemMotion() {
  motionToggle.disabled = reducedMotion.matches;
  motionToggle.title = reducedMotion.matches ? (korean ? '기기의 동작 줄이기 설정이 적용 중입니다.' : 'Your system reduced-motion setting is active.') : '';
  motion = preference !== 'off' && !reducedMotion.matches;
  updateMotion();
}
reducedMotion.addEventListener('change', syncSystemMotion);
syncSystemMotion();
updateMotion();
document.querySelector('#year').textContent = new Date().getFullYear();
