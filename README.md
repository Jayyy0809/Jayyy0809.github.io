# Jay — Portfolio

HTML + CSS + JavaScript만 사용하는 정적 포트폴리오입니다. 설치나 빌드가 필요 없습니다.

## 로컬 확인
index.html을 더블클릭해 브라우저에서 엽니다. 기본 언어 페이지로 이동합니다. 수정 후 새로고침하면 반영됩니다. Google Fonts는 인터넷 연결이 필요하며 오프라인에서는 기본 폰트를 사용합니다.

## 수정 위치
- ko/index.html, en/index.html: 언어별 소개, About, 링크, 프로젝트 카드의 제목과 설명
- projects/<id>/project.js: 프로젝트별 카드·상세 내용, 번역, 이미지 목록
- projects/<id>/images/: 프로젝트별 대표·상세 이미지
- theme.css: 강조색·아웃라인·도트 색상
- style.css: 색상, 배치, 모바일 화면, 애니메이션
- script.js: 필터, 상세 창, 모션 토글
- site-config.js: 기본 언어, 우측 상단 탭, 프로젝트 팝업 폭, 배경 도트 수치 (아래 참고)
- nav.js: site-config.js의 탭 설정으로 상단 메뉴를 그림 (수정 불필요)

프로젝트별 파일을 수정하면 카드와 상세 창에 함께 반영됩니다. 현재 프로젝트 11개는 모두 Behance(https://www.behance.net/kimmmjay0809)에서 옮긴 작업이며 카드 순서도 Behance와 같습니다. 개인 작업 8개, 실무(데스티니 차일드) 3개로 필터가 나뉩니다. 이미지는 Behance 원본과 같은 해상도로 화질 손실 없이(무손실 WebP, 애니메이션은 GIF 그대로) 저장했습니다. **폴더 구조·이미지 네이밍·교체·추가·삭제 방법은 [콘텐츠 관리 기준](docs/CONTENT_GUIDE.md)을 참고하세요.**

## 언어 설정
site-config.js의 defaultLanguage를 'ko' 또는 'en'으로 지정합니다. 루트 방문 시 저장된 사용자 선택 → 기본 언어 순서로 이동합니다. detectBrowserLanguage를 true로 변경하면 저장된 선택 → 브라우저 언어 → 기본 언어 순서입니다. 브라우저 언어가 한국어가 아니면 영어를 선택합니다.

/ko/와 /en/은 해당 언어를 직접 표시합니다. 상단 KR / EN 링크는 현재 섹션을 유지하며 전환합니다. 파일을 직접 여는 경우에도 동작하도록 상대 경로를 사용합니다. 저장소 접근이 차단된 환경에서는 언어·모션 설정 저장 없이 작동합니다.

## 우측 상단 탭 설정
site-config.js의 `nav` 배열을 수정합니다. 배열 순서대로 왼쪽부터 표시되며, KR / EN 전환은 항상 맨 뒤에 붙습니다.

```js
nav: [
  { label: { ko: '작업', en: 'Work' }, href: '#work', count: true },
  { label: { ko: '소개', en: 'About' }, href: '#about', arrow: true },
  { label: { ko: 'GitHub', en: 'GitHub' }, href: 'https://github.com/Jayyy0809', arrow: true }
]
```

| 항목 | 설명 |
| --- | --- |
| `label` | 언어별 표시 텍스트 `{ ko, en }` |
| `href` | 페이지 내 섹션은 `#id`, 외부 링크는 전체 URL |
| `count` | `true`면 프로젝트 카드 수를 작은 숫자로 표시 (예: 04) |
| `arrow` | `true`면 뒤에 ` ↗` 표시 |
| `newTab` | `true`면 새 탭에서 열기 |

탭 추가는 항목을 한 줄 추가, 삭제는 해당 줄 삭제, 순서 변경은 줄 순서를 바꾸면 됩니다. 새 섹션으로 연결하려면 HTML에 해당 `id`가 있어야 합니다. ko/en HTML에 남아 있는 기존 메뉴 링크는 스크립트가 꺼진 경우의 대비용이며, 설정이 적용되면 대체됩니다.

## 프로젝트 팝업 폭
프로젝트 카드를 클릭하면 뜨는 팝업의 좌우 폭은 site-config.js의 `modal.width`에서 수정합니다.

| 항목 | 현재 값 | 설명 |
| --- | --- | --- |
| `width` | `1200` | 팝업 최대 좌우 폭(px). 화면이 더 좁으면 화면 폭에 맞춤. 이전 값 800 |
| `background` | `'transparent'` | 팝업 배경색. `'transparent'`는 배경 없음, 예전 초록 배경은 `'#19221c'` |
| `imageGap` | `0` | 팝업 이미지 사이 간격(px). 0이면 Behance처럼 이어 붙음 |
| `scrollThumbLength` | `80` | 스크롤 포인터 세로 길이(px). 콘텐츠 양과 상관없이 항상 동일 |
| `scrollThumbWidth` | `5` | 스크롤 포인터 좌우 폭(px) |

팝업에는 이미지·영상만 표시합니다. 제목·설명·Behance 링크 텍스트는 theme.css의 '팝업: 텍스트 없이 이미지만 표시' 규칙으로 숨겨 두었고, 각 `project.js`의 문구는 그대로 남아 있어 규칙을 지우면 다시 보입니다. 닫기(✕)는 화면 우상단, 스크롤바는 배경·화살표 없이 포인터만 표시합니다.

## 배경 도트 설정
site-config.js의 `dots`에서 수치를 조절합니다.

| 항목 | 현재 값 | 설명 |
| --- | --- | --- |
| `shape` | `'square'` | 도트 모양. `'square'`(네모) 또는 `'circle'`(원) |
| `spacing` | `15` | 도트 사이 간격(px). 이전 값 30 |
| `size` | `2` | 기본 도트 크기(px). 반응 시 최대 약 1.8px 커짐 |
| `hoverRadius` | `100` | 마우스 주변 볼록해지는 영역의 반경(px) |
| `hoverPush` | `14` | 마우스 주변 도트가 밀려나는 거리(px), 볼록함의 세기. 이전 값 28 |
| `waveRadius` | `300` | 클릭·터치 웨이브가 퍼져나가 끝나는 반경(px) |
| `waveDuration` | `900` | 웨이브가 끝까지 퍼지는 데 걸리는 시간(ms). 값이 작을수록 빠름 |
| `waveWidth` | `42` | 웨이브 링의 두께(px) |
| `wavePush` | `32` | 웨이브가 도트를 밀어내는 거리(px) |

간격을 줄이면 도트 수가 늘어 배경이 더 밝아 보일 수 있습니다. 도트 색과 투명도는 theme.css의 도트 색상과 dots.js의 기본 투명도 `.17`로 조절합니다.

## 배경과 모션
다크 테마가 기본입니다. dots.js는 마우스 주변 도트가 밀려났다가 복귀하는 효과와 클릭·터치 시 방사형 파동을 그립니다. 모션을 끄면 모든 도트 반응, 장식 회전, 호버 확대와 부드러운 스크롤을 중지하고 선택을 저장합니다. OS의 동작 줄이기가 활성화된 경우 모션을 강제로 끄고 토글을 비활성화합니다. 필터와 상세 창 기능은 유지됩니다.

## 배포
Jay 계정에서 Settings → Pages → Source를 GitHub Actions로 지정합니다. main에 push하면 빌드 없이 정적 파일을 배포합니다.
https://jayyy0809.github.io

이전 React 버전은 커밋 b7c779c에 보존되어 있습니다.
