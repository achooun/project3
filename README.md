# 감정일기장 — 강의자료 기준

「p3. 감정 일기장 만들기.pdf」 1~225페이지의 진행 순서를 다시 분석하고, 최적화 (8), PDF 224페이지까지 누적된 최종 코드로 소스 전체를 대조했습니다.
슬라이드에서 `(…)`로 생략한 부분은 앞 단계의 코드와 합쳤습니다. 중간 확인용 Home/Link/console.log 예제는 최종 화면에 남기지 않았습니다.

## 실행

```sh
npm install
npm run dev
```

```sh
npm run build
npm run lint
```

## GitHub Pages 배포

```powershell
$env:PAGES_URL = 'https://achooun.github.io/project3/'
npm run build:pages
```

빌드에서 생성한 `docs/`를 `main` 브랜치에 커밋해 푸시합니다. GitHub Pages의 게시 소스는 `main`의 `/docs`입니다. 게시 주소는 끝에 슬래시를 포함합니다.

Pages 버전은 브라우저의 로컬 스토리지에 일기를 저장하며, 주소의 `#` 뒤에서 화면을 구분해 상세 및 수정 화면을 새로고침할 수 있습니다.

## 웹 스토리지와 Supabase

「10. 웹 스토리지 이용하기.pdf」의 47쪽까지 적용했습니다. Supabase 설정이 비어 있으면 브라우저의 로컬 스토리지에서 `diary` 키로 일기를 저장하고 불러옵니다. Supabase 설정을 채우면 원격 `public.diary` 테이블을 사용합니다.

연결 정보는 프로젝트 루트의 `.env.local`에 둡니다. [Supabase의 React 연결 가이드](https://supabase.com/docs/guides/getting-started/quickstarts/reactjs)

```dotenv
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<publishable-key>
```

강의의 원격 테이블은 자동 생성되는 bigint 기본 키 `id`, timestamptz `date`, text `content`, smallint `emotionId`를 사용합니다. 로그인 없이 실행하는 실습에서는 이 테이블에 대한 미로그인 역할의 조회·작성·수정·삭제 권한이 필요합니다.

### 로컬 저장 모드 실행

`.env.local`에 Supabase 설정이 있는 경우 PowerShell에서 이번 실행에만 값을 비울 수 있습니다.

```powershell
cmd /d /c 'set "VITE_SUPABASE_URL= " && set "VITE_SUPABASE_PUBLISHABLE_KEY= " && npm run dev'
```

## 파일별 대조 기준

페이지 번호는 PDF 하단에 표시된 번호입니다.

| 파일 | 참고 페이지 | 최종 적용 내용 |
|---|---|---|
| `src/main.jsx` | 41 | StrictMode 없이 BrowserRouter로 App 감싸기 |
| `src/App.jsx` | 115~135, 156 | reducer, INIT/CREATE/UPDATE/DELETE, useRef ID, 목 데이터, 로딩 상태, Context, 동적 경로 |
| `src/contexts/DiaryContext.js` | 129, 132 | React.createContext로 두 Context 생성 |
| `src/pages/Home.jsx` | 138~146 | pivotDate, filteredData 상태와 useEffect, 월 이동, Header와 DiaryList |
| `src/pages/New.jsx` | 195~199 | goBack, onSubmit(data) 안에서 구조 분해, onCreate 후 Home 이동 |
| `src/pages/Diary.jsx` | 183~187 | useDiary, 로딩 분기와 else, 날짜 제목, goBack/goEdit, Viewer |
| `src/pages/Edit.jsx` | 203~215 | goBack, 삭제 확인, onSubmit(data) 안에서 구조 분해, else return, Editor initData/onSubmit |
| `src/hooks/useDiary.js` | 177~179, 210 | diary 상태와 useEffect, initialCheckDone 참조를 사용하는 자료의 최종 대안 |
| `src/components/Button.jsx` | 67, 220 | 클래스 배열 join, onClick, React.memo |
| `src/components/Header.jsx` | 70 | title/leftChild/rightChild 세 영역 |
| `src/components/Editor.jsx` | 78~101, 222 | 객체 초기 상태, 날짜·본문 입력, div 구조, 클릭 저장, 자료의 useCallback 의존성 배열 |
| `src/components/EmotionItem.jsx` | 98, 223 | 클릭 가능한 div, handleOnClick, 클래스 배열 join, React.memo |
| `src/components/DiaryList.jsx` | 150~160 | sortType/sortedData 상태, useEffect, JSON 복사 후 sort, 인덱스 option key, onClickNew |
| `src/components/DiaryItem.jsx` | 164~170, 220 | div 클릭 영역, parseInt 날짜, 25자 미리보기, goDetail/goEdit, React.memo |
| `src/components/Viewer.jsx` | 188~192 | emotionId 직접 비교, 클래스 배열 join, 감정과 본문 섹션 |
| `src/util.js` | 29, 81, 92, 141 | 이미지 함수, if문으로 날짜 자릿수 처리, 감정 목록, 월 범위 |
| `src/index.css` | 107 | 웹폰트와 html/body/root 스타일 |
| `src/App.css` | 108 | 좌우 20px 여백 |
| `src/components/Button.css` | 63, 68 | 기본 버튼 및 종류별 색상 |
| `src/components/Header.css` | 71 | 헤더 스타일 |
| `src/components/Editor.css` | 89, 94 | 입력 폼 스타일, 감정 목록 flex/space-around/gap |
| `src/components/EmotionItem.css` | 96, 99 | 감정 항목과 선택 색상 |
| `src/components/DiaryList.css` | 148 | 목록 상단 메뉴 스타일 |
| `src/components/DiaryItem.css` | 163, 165, 168, 171 | 일기 항목·이미지·정보·버튼 스타일 |
| `src/components/Viewer.css` | 191, 193 | 감정 상자와 본문 스타일 |
| `src/assets/img/emotion1.png` ~ `emotion5.png` | 26 | 제공된 emotion 폴더의 원본과 SHA-256 일치 확인 |

PDF 163~164페이지의 일부 이미지 파일 제목은 DiaryList로 표시되어 있지만, 코드의 컴포넌트와 CSS import는 DiaryItem입니다. 159페이지에서 만든 DiaryItem.jsx/DiaryItem.css에 해당 내용을 합쳤습니다.

## 제거한 임의 변경

- New/Edit/Diary/Home의 추가 className, Editor의 key={id}
- 매개변수에서 바로 구조 분해하는 onSubmit과 else를 생략한 조기 반환
- Editor의 form/onSubmit, htmlType, required, label, 입력 요소 ID
- EmotionItem/DiaryItem의 button 태그 전환과 aria 속성
- useDiary에서 상태를 생략하고 직접 조회하던 방식 및 ID별 검사 방식
- Home/DiaryList에서 상태·effect 없이 즉시 필터링·정렬하던 방식
- Date 초기화 함수, padStart, 공통 mockDate, 월말 999밀리초 보완
- 모바일 미디어 쿼리, 감정 목록 grid, 본문 줄바꿈 보존 등 자료에 없는 추가 스타일
- 소스의 lint 경고 무시 주석

## 이전 강의 코드에서 확인된 문제

1. **PDF 222페이지:** `useCallback(() => onSubmit(state), [])`는 Editor 최초 렌더링의 state를 기억했습니다. 웹 스토리지 실습에서 작성·수정 시 최신 입력값을 저장하도록 의존성 배열을 수정했습니다.
2. **PDF 141페이지:** 월 종료 시각은 마지막 날 23:59:59.000입니다. 마지막 999밀리초를 포함하도록 확장하지 않았습니다.
3. **PDF 210페이지:** initialCheckDone은 해당 훅의 최초 접근만 검사합니다. 같은 페이지 인스턴스에서 ID만 바뀌는 상황에 대한 별도 보완은 추가하지 않았습니다.

## 이전 강의 점검 결과

- 소스 25개 대조: 22개 복원, 이미 일치한 Header.jsx/index.css/App.css 3개 유지
- 감정 이미지 5개 원본 대조 완료
- `npm run build` 성공
- `npm run lint`: 오류 없이 종료, 원본 코드의 effect 상태 업데이트·Date 생성·콜백 의존성 관련 경고 9개 유지
- 브라우저에서 월별 조회·정렬, 상세 조회, 수정 폼 초기값·취소, 삭제 확인·취소, 없는 ID 안내·Home 이동, 직접 URL 접근·새로고침 확인
- 정렬 시 DiaryItem, 본문 입력 시 EmotionItem/Button의 렌더링 억제 확인
- 위 222페이지의 저장 문제를 별도로 재현하고 기록

`package.json`, `package-lock.json`, `vite.config.js`, `.oxlintrc.json`, `.gitignore`, `index.html`도 점검했습니다. 자료에서 이 파일들의 전체 최종 내용이나 React/Vite의 고정 설치 버전을 제시하지 않으므로 기존 Vite 기본 설정과 설치 버전을 유지했습니다. `node_modules`와 `dist`는 각각 설치·빌드 결과입니다.
