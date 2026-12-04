# 최민 포트폴리오 웹사이트

Astro로 만든 정적 사이트입니다. GitHub Pages(아이디.github.io)에 올릴 예정입니다.

## 구조
- `src/data/projects.js`: 모든 글과 이미지 목록. 프로젝트를 고칠 때는 이 파일만 고칩니다.
- `src/pages/`: 홈(소개 + 연도별 작업 목록 + 경력 + CONTACT), 작업 상세(`work/[slug]`)
- 작업 추가·수정: `projects.js`에서 항목을 고치고 `date`(예: 2024.06)를 적으면 홈 목록과 상세 페이지 좌우 넘기기 순서가 최신순으로 자동 정렬됩니다.
- 이미지 교체: `public/img/`에 `이름-800.webp`, `이름-1600.webp` 두 벌을 넣고 `shots`의 `img: ['이름', 가로, 세로]`를 바꿉니다.
- `src/styles/global.css`: 색, 서체, 그리드
- `public/img/`: 이미지(가로 800·1600px webp 두 벌)
- `public/fonts/`: Pretendard Variable (npm 패키지에서 복사, 동적 서브셋)

다른 홈페이지를 만들 때는 이 폴더를 복사해 `global.css`의 색·서체와 `projects.js`의 내용만 바꿉니다.

## 디자인 기준 (2026.12.04 개편)
구조는 benji.org(이름 → 업데이트 날짜 → 소개 → 연도별 목록), 색과 글꼴은 ryo.lu를 참고했습니다. 값은 `global.css` 맨 위에 적었습니다.

## 출처
- 글: `case-studies/기존작업_케이스스터디_초안.md`(확인 3), 소개 페이지 경력은 이력서 PDF
- 이미지: 원본 포트폴리오 PDF(MinChoi_Portfolio_2026)에서 잘라 냄. AI 이미지 없음
- 뺀 정보: 전화번호, 나이, 주소, 연주자 실명

## 실행
```
npm install
npm run build   # dist/ 에 결과
npm run preview # http://localhost:4321
```
