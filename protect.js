// 우클릭·복사·잘라내기·드래그·텍스트 선택 차단 (모든 페이지에서 불러옴)
(() => {
  // 연락처 '복사' 버튼의 대체 방식(임시 textarea)은 그대로 동작해야 하므로 입력 칸은 제외
  const block = event => {
    if (event.target instanceof Element && event.target.closest('input, textarea')) return;
    event.preventDefault();
  };
  ['contextmenu', 'copy', 'cut', 'dragstart', 'selectstart'].forEach(type => document.addEventListener(type, block, true));
})();
