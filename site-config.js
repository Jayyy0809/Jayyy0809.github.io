// 사이트 전체 설정. 값은 이 파일에서만 수정합니다. (루트, ko, en 페이지 모두 이 파일을 불러옴)
window.siteConfig = {
  // 저장된 언어 선택이 없는 방문자의 기본 언어. 'ko' 또는 'en'
  defaultLanguage: 'ko',
  // true면 저장된 선택 → 브라우저 언어 → 기본 언어 순서로 결정
  detectBrowserLanguage: false,

  // 우측 상단 탭. 배열 순서대로 왼쪽부터 표시되며, KR / EN 전환은 항상 맨 뒤에 붙음
  // label:  언어별 표시 텍스트
  // href:   페이지 내 섹션은 '#섹션id', 외부 링크는 전체 URL
  // count:  true면 프로젝트 카드 개수를 작은 숫자로 표시 (예: 04)
  // arrow:  true면 뒤에 ' ↗' 표시
  // newTab: true면 새 탭에서 열기
  // current: true면 홈페이지에서 현재 메뉴로 표시 (밑줄)
  // button: true면 테두리 버튼으로 표시 (hover 시 글로우)
  nav: [
    { label: { ko: 'Work', en: 'Work' }, href: '#work', current: true },
    { label: { ko: 'About', en: 'About' }, href: { ko: 'about.html', en: 'about.html' } },
    { label: { ko: 'Contact', en: 'Contact' }, href: { ko: 'about.html#contact', en: 'about.html#contact' }, button: true }
  ],

  // 프로젝트 카드 클릭 시 뜨는 팝업
  modal: {
    width: 1200,               // 팝업 최대 좌우 폭(px). 화면이 더 좁으면 화면 폭에 맞춤. 이전 값 800
    background: 'transparent', // 팝업 배경색. 'transparent'=배경 없음, 예전 초록 배경은 '#19221c'
    imageGap: 0,               // 팝업 이미지 사이 간격(px). 0이면 Behance처럼 이어 붙음
    scrollThumbLength: 80,     // 스크롤 포인터 세로 길이(px). 콘텐츠 양과 상관없이 항상 동일
    scrollThumbWidth: 5        // 스크롤 포인터 좌우 폭(px)
  },

  // 배경 도트 (dots.js에서 사용)
  dots: {
    shape: 'square',     // 도트 모양: 'square'(네모) 또는 'circle'(원)
    spacing: 20,         // 도트 사이 간격(px)
    size: 2,             // 기본 도트 크기(px)

    // 마우스 호버 효과
    hoverRadius: 100,    // 볼록해지는 영역의 반경(px)
    hoverPush: 8,        // 도트가 밀려나는 거리(px) = 볼록함의 세기

    // 클릭·터치 웨이브 효과
    waveRadius: 300,     // 웨이브가 퍼져나가 끝나는 반경(px)
    waveDuration: 900,  // 웨이브가 끝까지 퍼지는 데 걸리는 시간(ms)
    waveWidth: 42,       // 웨이브 링의 두께(px)
    wavePush: 32         // 웨이브가 도트를 밀어내는 거리(px)
  }
};
