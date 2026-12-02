# 한국미용예술진흥협회 홈페이지

Korea Beauty Arts Promotion Association — 공식 홈페이지 정적 웹 패키지입니다.
빌드 도구 없이 그대로 올리면 동작합니다.

## 파일 구성

| 파일 | 설명 |
|---|---|
| `index.html` | 전체 페이지 (모든 섹션) |
| `styles.css` | 디자인·반응형 스타일 |
| `script.js` | 스크롤 헤더, 모바일 메뉴, 섹션 페이드인, 내비게이션 활성 표시 |
| `logo.png` | 협회 공식 로고(투명 PNG, 512×512) — 헤더·푸터·히어로 인장에 사용 |
| `favicon.png` | 브라우저 탭 아이콘(투명 PNG, 128×128) |

외부 의존성은 Google Fonts(Inter, Noto Sans KR, Noto Serif KR) 하나뿐입니다.
로고·파비콘 외의 이미지는 모두 페이지 안의 SVG/CSS로 그려서 이미지 파일이 없습니다.

## 무료 호스팅에 올리기

### GitHub Pages
1. GitHub에서 새 저장소를 만듭니다(공개 저장소).
2. 이 폴더의 파일 3개(`index.html`, `styles.css`, `script.js`)를 저장소 최상위에 올립니다.
3. 저장소 → **Settings → Pages** → Source를 `Deploy from a branch`로 두고, Branch `main` / 폴더 `/ (root)`를 선택해 저장합니다.
4. 1~2분 뒤 `https://<아이디>.github.io/<저장소 이름>/` 에서 열립니다.

### Cloudflare Pages
1. Cloudflare 대시보드 → **Workers & Pages → Create → Pages → Upload assets**.
2. 이 폴더의 파일 3개를 그대로 업로드합니다. (빌드 명령 없음, 출력 디렉터리 `.`)
3. 발급되는 `*.pages.dev` 주소로 바로 열립니다. 나중에 도메인을 붙일 수 있습니다.

두 방법 모두 `index.html`이 최상위에 있어야 첫 화면으로 열립니다.

## 자주 바꾸는 값

- 회원가입 링크(네이버 폼): `index.html` 안의 `https://naver.me/Fc6DTe6p` — 모두 같은 주소로 연결되어 있습니다.
- 이메일: `myljb@naver.com`
- 주사무소: `부산광역시 기장군 일광읍 해빛6로 85-16, 2층 202호`
- 색상: `styles.css` 맨 위 `:root`의 `--ink-800`(딥 잉크 네이비), `--cobalt`(코발트 블루), `--paper`/`--off`(화이트·쿨 오프화이트), `--line`(헤어라인) 값

## 현재 상태에 대한 안내

- 협회는 **비영리 임의단체**로 설립을 추진 중이며, 고유번호증 발급 전입니다. 그래서 사이트 어디에도 고유번호·등록번호를 적지 않았습니다.
- 자격·교육 과정은 "준비 중"으로 표시했습니다. 민간자격 등록 완료 후 자격 명칭과 일정으로 바꿔 주세요.
- 설립 추진 현황(2026. 11 정관 제정 → 2026. 12 창립총회·고유번호 신청)은 실제 진행 상황에 맞춰 `index.html`의 `.timeline` 부분을 수정하면 됩니다.
- 조직도(`#organization`)는 정관 제3조·제13조의 정원과 직무를 기준으로 그린 것입니다. 창립총회에서 임원(부회장·이사·감사·분과위원장)이 선임되면 `.org-node` 안의 이름·직책을 실제 내용으로 바꾸고, `.org__note`의 "선임 예정" 문구를 수정하세요.
- 초대 회장 프로필은 `.leader` 블록입니다. 이력이 늘어나면 `.leader__facts`에 `<li>`를 추가하면 됩니다.
