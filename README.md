# 이정재 · AI / Backend Engineer Portfolio

React, TypeScript, Vite로 만든 개인 포트폴리오입니다.

## Local development

```bash
pnpm install
pnpm dev
```

## Validation

```bash
pnpm lint
pnpm build
pnpm preview
```

## Deployment

실제 공개 주소는 `https://jaerrylee.github.io/portfolio/`입니다. 인접한 블로그 저장소의 `public/portfolio/`에도 빌드 결과를 보관하므로, 포트폴리오 소스만 변경하면 이 스냅샷은 갱신되지 않습니다.

공개 반영 전 두 저장소를 함께 검증합니다.

```bash
pnpm lint
pnpm build
cd ../jaerrylee.github.io
pnpm sync:portfolio
pnpm build
```

`sync:portfolio`는 `/portfolio/` 경로로 다시 빌드해 블로그의 정적 스냅샷을 갱신합니다. 커밋·push·배포는 로컬 검증과 별개입니다. 두 저장소 모두 `main` push 시 Pages workflow가 실행되므로 게시 시점에는 소스와 스냅샷을 함께 확인해야 합니다. Pages 설정과 공개 범위는 저장소별로 별도 관리합니다.

## Tech blog

포트폴리오는 프로젝트의 목적과 역할 중심으로 소개하고, 자세한 설계·구현은 별도 GitHub 블로그에 작성합니다.

- 블로그: `https://jaerrylee.github.io/`
- 로컬 프로젝트: `../jaerrylee.github.io/`
- 원고: 블로그의 `src/content/posts/`
- 포트폴리오의 링크 설정: `src/links.ts`
- 작성 근거와 글 연결: [회사 업무 기록](docs/company-experience.md)

두 사이트를 함께 로컬에서 확인할 때 블로그를 먼저 실행한 뒤
`VITE_BLOG_URL=http://localhost:4321 pnpm dev`로 포트폴리오를 실행할 수 있습니다.
블로그가 별도 저장소이므로 기존 portfolio 저장소의 Pages 설정과 공개 범위는 따로 관리합니다.

## 공개 문서와 화면 관리

- `src/projects.ts`에서 대표작과 기타 실무 프로젝트의 한국어·영어 내용을 함께 관리합니다. 기존 `#project/…` 링크는 유지합니다.
- `src/profileContent.ts`에는 경력·학력과 `#campus` 대학 활동을 정리했습니다. 예전 대학 프로젝트 주소도 한 페이지 안의 각 항목으로 연결됩니다.
- `src/introduction.json`에서 한국어·영어 자기소개서의 소개문과 세 소제목 아래의 문단을 관리합니다. `#about`과 한국어 자기소개서 PDF, 웹 포트폴리오 PDF의 마지막 쪽은 같은 원고를 사용합니다.
- `public/downloads/`의 한국어 PDF 세 개를 정적으로 배포합니다. 첫 화면에서 이력서와 포트폴리오를 받을 수 있습니다. 자기소개서 하단에서는 포트폴리오로 돌아가거나 자기소개서 PDF를 받을 수 있습니다. 자기소개서 원고를 수정하면 자기소개서와 포트폴리오 PDF를 모두 다시 생성한 뒤 각 쪽과 링크를 확인하고 커밋합니다.

### PDF 갱신

이력서는 A4 한 장이고, 포트폴리오는 한국어 웹사이트의 각 화면을 원래 길이대로 담습니다. 홈에서 경력과 학력을 펼치고 프로젝트 카드와 메뉴를 문서 내부 링크로 변환합니다. 경로와 파일명은 그대로 유지합니다.

PDF 다운로드 버튼은 웹사이트에만 표시합니다. 이력서의 ↗ 버튼은 포트폴리오 홈을, 자기소개서의 버튼은 웹 자기소개서를 엽니다. 포트폴리오 PDF에서는 각 프로젝트와 대학 활동의 웹페이지로 바로 이동할 수 있습니다. 포트폴리오를 다시 출력할 때 해당 페이지의 웹 링크가 빠졌거나 PDF 다운로드 링크가 남아 있으면 생성을 중단합니다.

`pnpm install`로 Pretendard를 설치하고 Python 가상 환경에서 필요한 문서만 생성합니다.

```sh
python3 -m pip install reportlab fonttools
python3 scripts/build_pdfs.py resume
# 자기소개서 원고를 변경한 경우
python3 scripts/build_pdfs.py introduction
```

웹 버전 포트폴리오는 별도 명령으로 생성합니다. 먼저 현재 사이트를 실제 배포 경로로 빌드합니다. 렌더링은 로컬 `dist/`의 웹 글꼴, 이미지, 원고만 사용합니다.

```sh
python3 -m pip install playwright "pypdf>=6.0,<7"
python3 -m playwright install chromium
GITHUB_ACTIONS=true pnpm build
python3 scripts/build_portfolio.py
```

설치된 Chrome을 사용하려면 Chromium 설치를 생략하고 `--channel chrome`을 지정합니다. `--output tmp/preview.pdf`로 기존 파일을 보존한 채 시안을 만들 수 있습니다. 공개 PDF를 교체한 뒤에는 다시 빌드하고 블로그 스냅샷도 동기화합니다.

웹과 PDF에 사용하는 Pretendard의 라이선스는 `public/pretendard-license.txt`에 있습니다.

## 대표 프로젝트 자료

- Dainos Wiki의 인용 검증 예시는 가상 워크숍 문서로 구성했습니다. 원문 변경 전후의 동작을 `src/ProjectVisuals.tsx`에서 보여 줍니다.
- VAETKI Commerce의 두 장면은 NC AI의 [공식 기능 소개 영상](https://commerce.vaetki.ai/commerce/static/intro/clip/ko/feature_3.mp4)에서 0.25초와 13.4초에 추출했습니다. 편집 화면은 [공식 배너 제작 가이드](https://commerce.vaetki.ai/ko/blog/guide-banner)의 2절 자료입니다. 출처 확인일은 2026년 12월 14일입니다.
- 서비스 종료 후에도 화면이 표시되도록 위 자료를 `src/art/`에서 제공합니다. 웹사이트의 외부 링크는 [NC AI 공식 출시 자료](https://nc-ai.com/ko/newsroom/press/vaetki-commerce-launch)와 기술 블로그로 연결됩니다.
