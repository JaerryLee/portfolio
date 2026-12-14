export type Locale = 'ko' | 'en'
export type Translation = Record<Locale, string>
export const copy = (ko: string, en: string): Translation => ({ ko, en })

export type Project = {
  id: string
  title: string
  period: string
  description: Translation
  role: Translation
  tech: string[]
  blogPost?: string
  press?: string
  problem: Translation
  steps: (Translation & { tool?: string })[]
  decisions: { title: Translation; text: Translation }[]
  result: Translation
}

export const featured: Project[] = [
  {
    id: 'agp-wiki',
    title: 'Dainos Wiki',
    period: '2026',
    description: copy(
      '중단된 문서 수집을 복구하고 AI 답변에 인용된 문장을 원문과 대조하는 기능을 개발했습니다.',
      'I built recovery for interrupted document imports and checked AI citations against their original sources.',
    ),
    role: copy(
      '팀 개발 · 문서 수집 복구 및 근거 검증',
      'Team project · Ingestion recovery and citation checks',
    ),
    tech: ['Python', 'SQLite', 'FTS5', 'BM25'],
    problem: copy(
      'PC에 흩어진 문서를 주제별로 정리하고 출처와 함께 답변하는 도구입니다. 문서 수집이 중간에 멈추면 이전 작업을 어디서부터 이어 갈 수 있을까요? 검색 후 파일이 바뀌어도 인용문이 여전히 원문과 일치할까요?',
      'Dainos Wiki organizes local documents by topic and links answers to their sources. How should an interrupted import resume? If a file changes after retrieval, can a reader still trace a quote back to it?',
    ),
    steps: [
      copy('문서 수집', 'Import'),
      copy('분류·복구', 'Validate and resume'),
      copy('원문 검색', 'Retrieve'),
      copy('인용 대조', 'Check citations'),
    ],
    decisions: [
      {
        title: copy(
          '작업 큐가 손상됐을 때 기존 문서 보존하기',
          'Preserving documents through a damaged queue',
        ),
        text: copy(
          'LLM이 제안한 문서 분류를 검사하고 수집 진행 상태를 기록했습니다. 작업 큐가 손상돼도 원래 큐와 이미 수집한 자료를 보존하고, 중단한 지점부터 처리를 이어 가도록 복구 절차를 구현했습니다.',
          'I validated LLM classification suggestions and recorded import progress. When a queue was damaged, the recovery path kept the original queue and existing documents so processing could resume.',
        ),
      },
      {
        title: copy('검색한 문서와 실제 인용문을 따로 확인하기', 'Checking quotes after retrieval'),
        text: copy(
          '팀에서 SQLite FTS5와 BM25로 원문 후보를 찾는 검색 기능을 개발했습니다. 저는 원문과 사본의 SHA-256 해시를 대조하고 인용 문자열과 날짜를 확인했습니다. 파일이 바뀌거나 읽히지 않으면 검증할 수 없는 링크를 제외했습니다.',
          'The team used SQLite FTS5 and BM25 to retrieve likely passages. I compared SHA-256 hashes, checked the quoted text and dates, and excluded links I could no longer verify after a file changed or became unreadable.',
        ),
      },
      {
        title: copy('운영체제에 따른 파일 처리 차이 검증하기', 'Testing file handling across platforms'),
        text: copy(
          'Windows의 경로 처리와 파일 교체 과정에서 생기는 예외를 보완하고 Linux와 Windows에서 회귀 테스트를 수행했습니다. 로그에는 원문을 남기지 않고 문제를 찾는 데 필요한 정보만 기록했습니다.',
          'I handled Windows path and file-replacement edge cases and ran regressions on Linux and Windows. Diagnostics kept limited metadata and omitted document text.',
        ),
      },
    ],
    result: copy(
      '중단된 수집을 재개하고 검증된 인용 링크로 출처를 확인할 수 있게 했습니다. 검증 범위는 파일과 인용문의 일치 여부입니다. 2026년 10월 코어 개발을 마쳤고, 일부 환경의 수동 검증은 남아 있었습니다.',
      'Users could resume imports and follow verified quotes to their sources. These checks cover source integrity and quoted text. Core development finished in October 2026 with some manual platform checks still pending.',
    ),
  },
  {
    id: 'vaetki',
    title: 'VAETKI Commerce',
    period: '2026.02 – 2026.05',
    description: copy(
      'AI 배너 생성·편집 백엔드를 개발하고, 후속 작업이 실패해도 완성된 시안을 보존하도록 구현했습니다.',
      'I built the AI banner backend so completed designs survive failures in later processing steps.',
    ),
    role: copy('팀 개발 · 배너 기능 백엔드', 'Team project · Banner generation and editing backend'),
    tech: ['FastAPI', 'Celery', 'Redis', 'MongoDB'],
    blogPost: 'vaetki-banner-backend',
    press: 'https://nc-ai.com/ko/newsroom/press/vaetki-commerce-launch',
    problem: copy(
      '상품 이미지와 대화형 요청으로 마케팅 배너를 만들고 편집하는 기능입니다. 같은 시안을 두 번 편집했는데 첫 번째 요청이 늦게 끝나면 어떤 결과를 보여줘야 할까요? 배너는 저장됐는데 썸네일만 실패하면 어디서부터 다시 시작해야 할까요?',
      'This feature turns product images and prompts into editable banners. If the first of two edits finishes last, which design should the user see? If a thumbnail fails after the banner was saved, which step should run again?',
    ),
    steps: [
      { ...copy('요청 접수', 'Accept request'), tool: 'FastAPI' },
      { ...copy('비동기 생성', 'Run AI job'), tool: 'Redis · Celery' },
      { ...copy('시안 저장', 'Save design'), tool: 'MongoDB' },
      { ...copy('결과 알림', 'Notify client'), tool: 'Socket.IO' },
    ],
    decisions: [
      {
        title: copy('긴 AI 작업을 요청 처리와 분리하기', 'Moving image generation off the request path'),
        text: copy(
          'FastAPI에서 요청을 받은 뒤 Redis와 Celery를 통해 워커에 이미지 생성을 맡겼습니다. 작업 ID로 진행 상태를 추적하고 Socket.IO로 사용자 화면에 결과를 전달했습니다.',
          'FastAPI accepted the request and dispatched generation to a Celery worker through Redis. I tracked progress by job ID and sent results to the client over Socket.IO.',
        ),
      },
      {
        title: copy(
          '늦게 도착한 결과가 새 시안을 덮어쓰지 않게 하기',
          'Keeping a late response from overwriting a newer edit',
        ),
        text: copy(
          '시안별로 작업 잠금을 적용하고 MongoDB에서 버전이 일치할 때만 결과를 갱신했습니다. 새 이미지가 정상적으로 저장된 뒤에만 화면에서 참조하는 이미지 경로를 바꿨습니다.',
          'I locked each design separately and made MongoDB updates conditional on its version. The image reference changed only after a valid replacement had been saved.',
        ),
      },
      {
        title: copy(
          '크레딧을 취소할 수 있는 시점 구분하기',
          'Deciding when a credit reservation can be cancelled',
        ),
        text: copy(
          '크레딧을 예약하고 확정 절차를 시작하기 전에 실패한 경우에만 예약 취소를 시도했습니다. 확정을 시작한 후의 오류와 예약 취소 실패는 따로 기록해 확인할 수 있게 했습니다.',
          'I attempted cancellation only for failures before credit confirmation began. I recorded later errors and failed cancellations separately so they could be reviewed.',
        ),
      },
    ],
    result: copy(
      '썸네일 처리에 실패해도 저장한 시안과 유효한 기존 이미지 경로를 보존했습니다. 실패 이력을 확인하고 필요한 후속 작업을 다시 실행할 수 있도록 구현했습니다.',
      'Saved designs and valid image references survived thumbnail failures. The system recorded failed steps and supported retrying the remaining work.',
    ),
  },
]

export const other: Project[] = [
  {
    id: 'dainos-finder',
    title: 'Dainos Finder',
    period: '2026.10',
    description: copy('계약서 검토부터 승인 이력 관리까지', 'Contract review and approval history'),
    role: copy('팀 개발 · 계약 검토 웹 및 API', 'Team project · Web app and API'),
    tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SSE'],
    problem: copy(
      '여러 계약서에서 충돌하는 조항을 확인한 뒤, 검토자가 어떤 근거로 문안을 수정하고 승인했는지 추적할 수 있어야 했습니다.',
      'Reviewers needed to resolve conflicting clauses across contracts and trace the evidence behind each edit and approval.',
    ),
    steps: [
      copy('문서 등록', 'Register'),
      copy('충돌 검토', 'Resolve conflicts'),
      copy('판정 기록', 'Record findings'),
      copy('승인', 'Approve'),
    ],
    decisions: [
      {
        title: copy('오래된 판정 결과 차단', 'Rejecting stale results'),
        text: copy(
          'PostgreSQL 행 잠금 안에서 현재 검토 단계와 입력 버전을 확인했습니다. 사용자가 내용을 수정한 뒤 이전 입력으로 생성된 판정이 도착해도 새 문안을 덮어쓰지 않게 했습니다.',
          'I checked review stages and input revisions under a PostgreSQL row lock so that a stale agent result could not overwrite a newer edit.',
        ),
      },
      {
        title: copy('반려된 초안과 승인 당시 문안 보존', 'Keeping drafts and approval records'),
        text: copy(
          'React와 FastAPI로 검토 화면과 API를 개발했습니다. 반려 시 초안을 유지하고 승인 시점의 문안은 별도로 남겼습니다. SSE 스트림 취소와 오류 처리도 구현했습니다.',
          'I built the React and FastAPI workflow, saved rejected drafts, preserved the wording at approval, and handled SSE cancellation and errors.',
        ),
      },
    ],
    result: copy(
      '검토 웹과 API를 구현하고 합성 문서와 고정된 에이전트 응답으로 회귀 테스트를 진행했습니다. 2026년 10월 당시 실제 판정 에이전트와의 통합 검증은 진행 중이었습니다.',
      'I tested the web app and API with synthetic documents and fixed agent responses. Live integration checks were still in progress in October 2026.',
    ),
  },
  {
    id: 'agp-note',
    title: 'AGP Note',
    period: '2026',
    description: copy(
      'AI 회의록 데스크톱 앱 단독 개발',
      'AI meeting notes desktop app, built independently',
    ),
    role: copy('사내 사이드 프로젝트 · 단독 개발', 'Internal side project · Solo developer'),
    tech: ['Tauri', 'Svelte', 'Rust', 'SQLite', 'MCP'],
    blogPost: 'agp-note-workflow',
    problem: copy(
      '회의 내용을 요약해 공유할 때 참석자가 원문을 확인하고 후속 업무를 게시하기 전에 수정할 수 있어야 했습니다.',
      'Meeting participants needed to check summaries against the transcript and review follow-up work before publishing.',
    ),
    steps: [
      copy('전사', 'Transcribe'),
      copy('원문 연결', 'Link source'),
      copy('검토', 'Review'),
      copy('게시', 'Publish'),
    ],
    decisions: [
      {
        title: copy('요약에서 원문으로 돌아가기', 'Tracing a summary to its source'),
        text: copy(
          'Tauri와 Svelte로 검토 화면을 만들고 Rust와 SQLite로 원문과 교정본을 보존했습니다. 요약을 확인할 때 해당 발언과 주변 맥락을 함께 볼 수 있게 했습니다.',
          'I built the review UI in Tauri and Svelte, kept both original and corrected transcripts with Rust and SQLite, and linked summaries to the surrounding conversation.',
        ),
      },
      {
        title: copy('외부로 전달할 내용 검토', 'Controlling external actions'),
        text: copy(
          '외부 AI에 전달할 데이터의 범위와 MCP 작업 권한을 나누고, 게시 전 내용을 확인할 수 있도록 했습니다.',
          'I scoped data transfers to external AI services and MCP permissions, then added a review step before publication.',
        ),
      },
    ],
    result: copy(
      '로컬 기록을 보존하면서 사용자가 검토한 회의록과 후속 업무를 Confluence와 Jira에 게시할 수 있게 했습니다.',
      'Users could publish reviewed notes and follow-up tasks to Confluence and Jira while retaining their local records.',
    ),
  },
  {
    id: 'dainos',
    title: 'Agent Platform',
    period: '2026',
    description: copy('에이전트 실행·승인과 요청 추적', 'Agent execution, approvals and request tracing'),
    role: copy(
      '팀 개발 · 에이전트 PoC 및 관측',
      'Team project · Agent proofs of concept and observability',
    ),
    tech: ['Pydantic AI', 'DBOS', 'PostgreSQL', 'pgvector', 'OpenTelemetry'],
    blogPost: 'dainos-agentic-platform',
    problem: copy(
      '사용자의 승인을 기다리는 에이전트는 중단된 작업을 다시 이어 가야 합니다. 실행이 여러 서비스에 걸쳐 있어 어느 단계에서 멈췄는지 찾기도 어려웠습니다.',
      'An agent waiting for approval must be able to resume. With execution spanning multiple services, it was hard to tell where a request had stalled.',
    ),
    steps: [
      copy('요청', 'Request'),
      copy('사용자 승인', 'Approval'),
      copy('실행 재개', 'Resume'),
      copy('결과 확인', 'Result'),
    ],
    decisions: [
      {
        title: copy('세션과 사용자별 접근 범위 관리', 'Managing sessions and user access'),
        text: copy(
          '실행 API와 DBOS 세션에 승인·재개 절차를 연결했습니다. 메모리와 문서 검색에서는 사용자별 접근 범위를 구분했습니다.',
          'I connected approval and resume paths to the execution API and DBOS sessions, and scoped memory and document access by user.',
        ),
      },
      {
        title: copy(
          '모델 호출과 도구 실행을 같은 요청에서 추적',
          'Following one request across model and tool calls',
        ),
        text: copy(
          'FastAPI와 Pydantic AI에 OpenTelemetry를 적용해 상위 요청부터 모델 호출과 도구 실행까지 추적할 수 있도록 했습니다.',
          'I instrumented FastAPI and Pydantic AI with OpenTelemetry and propagated request context through model and tool calls.',
        ),
      },
    ],
    result: copy(
      '사용자가 중단된 작업을 재개하고 결과를 확인하는 기능을 구현했습니다. 팀의 목표지향 업무 에이전트 PoC 개발과 인계에 참여했습니다.',
      'Users could resume work and inspect results. I contributed to development and handoff of a goal-oriented agent proof of concept.',
    ),
  },
]
