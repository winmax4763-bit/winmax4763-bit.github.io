# 한국미용예술진흥협회 홈페이지

Korea Beauty Arts Promotion Association — 공식 홈페이지 정적 웹 패키지입니다.
빌드 도구 없이 그대로 올리면 동작합니다.

## 파일 구성

| 파일 | 설명 |
|---|---|
| `index.html` | 전체 페이지 (모든 섹션) |
| `styles.css` | 디자인·반응형 스타일 |
| `script.js` | 스크롤 헤더, 모바일 메뉴, 섹션 페이드인, 내비게이션 활성 표시, 회원가입 신청 폼·학교·기관 특강·MOU 문의 폼(검증·전송) |
| `docs/` | 자료실 PDF — 정관, 회원가입 안내, 민간자격 7종 안내, 관리·운영규정 7종, **표준이론교재 7종**, 학교·기관 특강 제안서·꿈길 진로체험 운영계획서 2종 |
| `logo.png` | 협회 공식 로고(투명 PNG, 512×512) — 헤더·푸터·히어로 인장에 사용 |
| `favicon.png` | 브라우저 탭 아이콘(투명 PNG, 128×128) |

외부 의존성은 Google Fonts(Inter, Noto Sans KR, Noto Serif KR)와 다음(카카오) 우편번호 검색 스크립트(`t1.kakaocdn.net`) 두 가지입니다.
회원가입 신청 접수는 Web3Forms(`api.web3forms.com`)를 거쳐 `myljb@naver.com`으로 전달됩니다.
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

## 검색엔진 최적화(SEO) — 2026-12-04

도메인 `https://kbapa.kr/` 기준으로 아래를 넣어 두었습니다.

| 파일·설정 | 내용 |
|---|---|
| `robots.txt` | `User-agent: *`, `Googlebot`, `Yeti` 모두 `Allow: /`, `Sitemap: https://kbapa.kr/sitemap.xml` |
| `sitemap.xml` | `https://kbapa.kr/` 1개 URL (lastmod 2026-12-04, priority 1.0) |
| `index.html` | `<link rel="canonical" href="https://kbapa.kr/">`, `og:url`·`og:image`를 `https://kbapa.kr/...`로, `description`·`keywords`·`robots`·twitter 카드, Organization·WebSite 구조화 데이터(JSON-LD) |
| `CNAME` | `kbapa.kr` — **지우면 도메인 연결이 끊깁니다.** |
| `googleeaad7f1ad687bffa.html` | Google Search Console 소유 확인 파일 — **지우면 구글 소유 확인이 해제됩니다.** |
| `index.html`의 `<meta name="naver-site-verification">` | 네이버 서치어드바이저 소유 확인 메타태그 — **지우면 네이버 소유 확인이 해제됩니다.** |

검색 등록 상태는 `SEO_등록_기록.md`를 봅니다. 도메인은 비아웹(viaweb)에서 등록했고, DNS는 A레코드 4개(GitHub Pages) + `www` CNAME 방식입니다.

## 자주 바꾸는 값

- 회원가입 링크: `index.html` 안의 `#join` — 히어로·헤더·회원 안내 배너·오시는 길·푸터의 모든 버튼이 사이트 안 가입 신청서(`#join`)로 연결됩니다.
- 회원가입 신청서 접수: Web3Forms 액세스 키 `402ff8d5-8d6b-4a6d-a628-6f88477540e4` (`#joinForm`의 hidden `access_key`). 수신 메일·제목·발신자 이름은 Web3Forms 대시보드에서 바꾸고, 제출 내역은 대시보드 Submissions에서도 볼 수 있습니다.
- 학교·기관 특강·MOU 문의서: 같은 Web3Forms 액세스 키를 쓰는 `#inquiryForm`입니다. hidden `subject`는 `[한국미용예술진흥협회] 학교·기관 특강 및 MOU 문의`, `from_name`은 `KBAPA 홈페이지 특강·MOU 문의`로 고정되어 있어 회원가입 신청과 메일함에서 구분됩니다. 문의 유형은 `#inquiryType`의 `<option>`을 고치면 됩니다.
- 활동 갤러리(`#activities`): `index.html`의 `<!-- 활동 카드 추가 방법 -->` 주석대로 `.act` 카드를 복사해 날짜·장소·제목·요약·참여 인원을 바꾸고, `.act__media` 안의 자리표시를 `<img src="images/activities/…" alt="…" loading="lazy">`로 교체합니다. **사진·확인서가 없는 활동은 자리표시를 그대로 두고 실적으로 올리지 않습니다.**
- 모바일 빠른 이동 바(`#quickbar`): 768px 이하에서만 보입니다. 카카오 오픈채팅방 URL이 생기면 `index.html`의 주석 처리된 세 번째 버튼을 풀고 `styles.css`의 `.quickbar { grid-template-columns }`를 3열로 바꿉니다.
- 학교·기관 특강 제안서·꿈길 운영계획서 PDF는 `../학교연계/`의 원본을 영문 파일명(`docs/kbapa-school-mou-proposal.pdf`, `docs/kbapa-ggoomgil-plan.pdf`)으로 복사해 올렸습니다. 원본을 고치면 같은 이름으로 다시 복사합니다.
- 기존 네이버 폼(`https://naver.me/Fc6DTe6p`)은 블로그·클립에 걸린 링크용으로 그대로 둡니다.
- 고유번호: `141-80-21841` (2026-12-04 금정세무서 발급) — 상단 바, 오시는 길 정보, 푸터에 들어 있습니다.
- 이메일: `myljb@naver.com`
- 주사무소: `부산광역시 기장군 일광읍 해빛6로 85-16, 2층 202호`
- 색상: `styles.css` 맨 위 `:root`의 `--ink-800`(딥 잉크 네이비), `--cobalt`(코발트 블루), `--paper`/`--off`(화이트·쿨 오프화이트), `--line`(헤어라인) 값
- 캐시 버스팅: `index.html`의 `<link ... href="styles.css?v=20261212">`·`<script ... src="script.js?v=20261212">`처럼 버전 쿼리가 붙어 있습니다. GitHub Pages가 CSS·JS를 10분 캐시하므로, **`styles.css`나 `script.js`를 고쳐 올릴 때는 두 곳의 `?v=` 값을 같은 날짜·번호로 올려 주세요**(예: `?v=20261220`). 값을 올리지 않으면 방문자 브라우저가 예전 파일을 계속 씁니다. `index.html` 자체도 10분 캐시되므로 반영 확인은 새로고침 후 최대 10분 뒤에 합니다.

## 현재 상태에 대한 안내

- 협회는 **비영리 임의단체**이고, 2026-12-04 금정세무서에서 고유번호증(고유번호 `141-80-21841`)을 발급받았습니다. 고유번호는 상단 바·오시는 길·푸터 세 곳에 표기되어 있습니다.
- 자격·교육: 민간자격 7종(AI살롱마케팅지도사·시니어뷰티케어지도사·모발·피부·네일·메이크업케어리스트·AI뷰티숏폼크리에이터)의 3급·2급·1급·마스터(강사) 4단계와 시술 제외 직무 범위를 2026-12-12에 반영했고, 2026-12-14에 7종 표준이론교재(제1판)를 만들어 자료실에 올렸습니다. **PQI 등록 전이므로 등록번호를 쓰지 않고 “등록 추진 중(2026년 12월 신청 예정)”으로만 표기합니다.** 등록이 끝나면 이 문구와 공지사항을 바꿉니다.
- 자료실(`#resources`)의 PDF는 `docs/`에 있습니다. 정관·회원가입 안내·민간자격 7종 안내는 `민간자격등록/_build/make_public_docs.py`로 만들고, 규정 7종은 `민간자격등록/_build/build_regs.py` 결과물을, **표준이론교재 7종은 `민간자격등록/_build/build_theory.py` 결과물**을 같은 이름으로 복사합니다(파일명은 영문, 내려받기 이름은 한글로 지정). 개인정보가 든 서류는 올리지 않습니다.
- 표준이론교재는 종목별 본문을 `민간자격등록/_build/textbook/01.py`~`07.py`에 두고 `build_theory.py`가 표지·자격 개요·법적 한계·등급별 출제 중점·체크리스트·예시 문항과 함께 조판합니다. 원본은 `이론교재/0N_*_표준이론교재.pdf`에 있고, 웹 배포본은 `docs/theory-0N-*.pdf`입니다. 내용을 고칠 때는 `textbook/0N.py`를 고친 뒤 `python3 build_theory.py`를 다시 실행하고, 자료실의 쪽수·용량 표시를 새 파일 기준으로 고칩니다.
- 공지·소식(`#news`)은 새 소식이 생기면 `.news__item`을 복사해 날짜·분류·제목·내용을 바꾸어 위에 추가합니다.
- 활동 갤러리(`#activities`)·특강 문의(`#inquiry`)·모바일 빠른 이동 바는 2026-12-12에 추가했습니다. 자세한 수정 방법은 위 `자주 바꾸는 값`을 봅니다.
- 설립 현황(2026. 11 정관 제정 → 2026. 12 창립총회·고유번호증 발급)은 실제 진행 상황에 맞춰 `index.html`의 `.timeline` 부분을 수정하면 됩니다.
- 조직도(`#organization`)는 정관 제3조·제13조의 정원과 직무를 기준으로 그리고, 2026-12-04에 선임된 임원(회장 이제빈·이사 구선화·감사 구영화)을 반영했습니다. 부회장·추가 이사·분과위원장이 선임되면 `.org-roles`의 `<li>`와 `.org__note` 문구를 실제 내용으로 바꾸세요. 임원 현황은 `../06_임원_선임_현황.md`와 맞춰 둡니다.
- 초대 회장 프로필은 `.leader` 블록입니다. 이력이 늘어나면 `.leader__facts`에 `<li>`를 추가하면 됩니다.
