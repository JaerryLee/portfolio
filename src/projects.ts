export type Locale = 'ko' | 'en'
export type Translation = Record<Locale, string>
export const copy = (ko: string, en: string): Translation => ({ ko, en })

const step = (ko: string, en: string, tool: string, toolEn = tool) => ({
  label: copy(ko, en),
  tool: copy(tool, toolEn),
})

type Point = { title: Translation; text: Translation }

export type Project = {
  id: string
  title: string
  period: string
  description: Translation
  lead: Translation
  role: Translation
  tech: string[]
  notes?: { slug: string; label: Translation }[]
  press?: string
  challenge: Translation
  problem: Translation
  flowTitle: Translation
  steps: ReturnType<typeof step>[]
  focus: { title: Translation; rows: (Point & { model?: Translation })[] }
  decisions: Point[]
  resultTitle: Translation
  result: Translation
  scopeNote?: Translation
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
    lead: copy(
      'PC에 흩어진 문서를 주제별로 정리하고, Claude와 Codex에서 답변의 근거가 된 문장까지 찾아갈 수 있는 도구를 팀과 개발했습니다.',
      'I worked on a tool that organizes local documents by topic and lets Claude and Codex users trace an answer back to the quoted passage.',
    ),
    role: copy(
      '팀 개발 · 문서 수집 복구 및 근거 검증',
      'Team project · Ingestion recovery and citation checks',
    ),
    tech: ['Python', 'SQLite', 'FTS5', 'BM25'],
    challenge: copy('검색 이후에 원문이 바뀐다면?', 'What if a file changes after retrieval?'),
    problem: copy(
      '신청 마감일을 묻는 질문에 답한 뒤 공지의 날짜가 바뀌면, 같은 파일을 열어도 답변을 뒷받침하는 문장은 사라집니다. 저는 검색한 파일의 버전과 인용 구간을 다시 확인하는 절차를 구현했습니다.',
      'If a deadline changes after retrieval, a link can still open the right file but point to text that no longer supports the answer. I added checks for the file version and the exact passage.',
    ),
    flowTitle: copy('문서 수집에서 인용 검증까지', 'From local files to verified quotes'),
    steps: [
      step('원문 보존', 'Store source', 'CAS · Journal'),
      step('후보 검색', 'Rank passages', 'FTS5 · BM25'),
      step('원문 읽기', 'Read passage', 'Claude · Codex'),
      step('인용 검증', 'Verify quote', 'SHA-256 · 문자열', 'SHA-256 · Text'),
    ],
    focus: {
      title: copy(
        '원문과 검색 인덱스를 분리한 구조',
        'How the team separated source files from search',
      ),
      rows: [
        {
          title: copy('원문과 이력', 'Source history'),
          text: copy(
            '내용의 해시를 주소로 쓰는 저장소(CAS)에 원문을 두고, 변경 사항은 순서대로 추가하는 저널에 기록합니다.',
            'A content-addressed store (CAS) holds originals by hash. An append-only journal records changes in order.',
          ),
        },
        {
          title: copy('검색 인덱스', 'Search index'),
          text: copy(
            'SQLite 인덱스는 원문과 이력에서 다시 만들 수 있습니다. 본문을 중복 저장하지 않는 FTS5 인덱스에서 검색어가 포함된 구간을 찾고 BM25로 순위를 매깁니다.',
            'A rebuildable, contentless SQLite FTS5 index finds passages matching the query terms. BM25 ranks the candidates.',
          ),
        },
        {
          title: copy('답변 생성', 'Answer generation'),
          text: copy(
            'Claude와 Codex가 인증과 모델 호출을 맡습니다. 호스트는 검색 결과가 가리키는 버전의 원문 구간을 읽고 답변에 인용합니다.',
            'The host, Claude or Codex, handles authentication and model calls. It reads the indicated passage from the retrieved version and quotes it in the answer.',
          ),
        },
      ],
    },
    decisions: [
      {
        title: copy('손상된 큐에서도 수집을 이어 가기', 'Recovering a damaged import queue'),
        text: copy(
          'LLM이 제안한 분류를 검사하고 문서별 처리 상태를 기록했습니다. 작업 큐를 읽지 못하면 손상된 큐와 이미 수집한 자료를 보존하고, 진행 기록을 기준으로 남은 작업을 재개하도록 했습니다.',
          'I validated classifications suggested by the LLM and recorded import progress. Recovery kept the damaged queue and previously imported files, then used the progress record to resume the remaining work.',
        ),
      },
      {
        title: copy(
          '검증에 실패한 링크만 제외하기',
          'Keeping valid citations when one source fails',
        ),
        text: copy(
          '파일의 변경 여부와 원문·사본의 SHA-256을 확인한 뒤 인용 문자열과 날짜·시간·요일을 대조했습니다. 한 파일이 바뀌거나 읽히지 않아도 다른 문서에서 검증한 인용은 유지했습니다.',
          'I checked file fingerprints, compared SHA-256 hashes of the source and its copy, then checked the quote, date, time and weekday. A changed or unreadable file invalidated only the affected links.',
        ),
      },
      {
        title: copy(
          '본문을 남기지 않고 파일 오류 추적하기',
          'Diagnosing file errors without logging content',
        ),
        text: copy(
          '작업 상태와 민감한 값을 가린 메타데이터만 로그에 남겼습니다. Windows에서 폴더 연결 지점(junction)을 지날 때와 파일을 원자적으로 교체할 때 발생하는 예외를 보완하고 Linux와 Windows에서 회귀 테스트를 수행했습니다.',
          'I logged job state and masked metadata, handled Windows directory junctions and atomic file replacement errors, and ran regression tests on Linux and Windows.',
        ),
      },
    ],
    resultTitle: copy('수집 재개와 인용 검증 결과', 'Testing import recovery and citation checks'),
    result: copy(
      '문서 수집이 중단된 뒤 다시 실행하면 남은 문서부터 수집이 이어지는 것을 확인했습니다. 여러 문서를 인용한 답변에서 원문 하나를 수정하자 해당 인용 링크만 사라지고 다른 문서의 유효한 인용은 유지됐습니다.',
      'I confirmed that an interrupted import resumed with the remaining documents. When I edited one of several sources cited in an answer, only the affected citation disappeared. The other valid citations stayed in place.',
    ),
    scopeNote: copy(
      '인용문이 원문과 일치해도 답변의 의미적 정확성은 별도로 평가해야 합니다. 2026년 10월 코어 개발을 마쳤고 일부 운영체제와 GUI의 수동 검증이 남아 있었습니다.',
      'These checks establish whether a quote matches its source. Evaluating the answer’s accuracy requires a separate review. Core development finished in October 2026, with some manual platform and GUI checks pending.',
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
    lead: copy(
      '상품 사진과 대화형 요청으로 마케팅 배너를 만드는 서비스에서 생성·조회·리사이즈·편집 API와 AI 서비스 연동, 비동기 처리와 결과 알림을 맡았습니다.',
      'I built APIs to generate, retrieve, resize and edit banners from product photos and prompts. I integrated AI services, background processing and result notifications.',
    ),
    role: copy(
      '팀 개발 · 배너 기능 백엔드 및 Dev/RC 배포',
      'Team project · Banner backend and Dev/RC deployments',
    ),
    tech: ['FastAPI', 'Celery', 'Redis', 'MongoDB'],
    notes: [
      {
        slug: 'vaetki-banner-backend',
        label: copy('작업 상태와 크레딧 설계', 'Jobs and credits (KO)'),
      },
      {
        slug: 'mongodb-document-concurrency',
        label: copy('MongoDB 동시 편집 실험', 'MongoDB concurrency experiment (KO)'),
      },
    ],
    press: 'https://nc-ai.com/ko/newsroom/press/vaetki-commerce-launch',
    challenge: copy(
      '시안은 저장됐는데 썸네일 생성만 실패한다면?',
      'What if only the thumbnail fails?',
    ),
    problem: copy(
      '전체 요청을 실패로 표시하면 사용자가 이미 완성된 배너를 다시 만들 수 있습니다. 성공으로 표시하면 복구해야 할 단계가 가려집니다. 시안 저장, 크레딧 확정, 썸네일 처리와 알림의 상태를 따로 추적했습니다.',
      'A single failure flag could lead a user to regenerate a finished design. A single success flag could hide unfinished work. I tracked the design, credit confirmation, thumbnail and notification separately.',
    ),
    flowTitle: copy('배너 백엔드 처리 흐름', 'Banner backend architecture'),
    steps: [
      step('요청 접수', 'Accept request', 'FastAPI'),
      step('AI 생성·편집', 'Run AI job', 'Redis · Celery'),
      step('시안 저장', 'Save design', 'MongoDB'),
      step('결과 알림', 'Notify client', 'Pub/Sub · Socket.IO'),
    ],
    focus: {
      title: copy('실패한 시점에 따라 달라지는 복구 방식', 'Recovery by failure point'),
      rows: [
        {
          title: copy('확정 전 작업 실패', 'Before confirmation'),
          text: copy(
            '생성·편집이 실패하면 예약한 크레딧의 취소를 요청합니다. 취소도 실패하면 거래 ID와 오류를 남깁니다.',
            'A failed generation or edit triggers a cancellation attempt for the reserved credits. If that fails, the transaction ID and error are recorded.',
          ),
        },
        {
          title: copy('확정 응답 누락', 'Missing confirmation'),
          text: copy(
            '외부 API가 이미 크레딧을 확정했을 수 있습니다. 확정 요청을 시작한 뒤에는 자동 취소를 보류하고 해당 거래를 따로 확인할 수 있게 했습니다.',
            'The credit service may have committed the charge. Once confirmation starts, the transaction is recorded for review without automatically cancelling it.',
          ),
        },
        {
          title: copy('저장 후 후처리 실패', 'After saving'),
          text: copy(
            '저장된 시안과 유효한 이미지 경로는 유지합니다. 썸네일 갱신이나 결과 전달 중 실패한 단계만 다시 실행할 수 있습니다.',
            'The saved design and valid image references remain available. Thumbnail generation or delivery can be retried independently.',
          ),
        },
      ],
    },
    decisions: [
      {
        title: copy(
          '요청 접수부터 결과 알림까지 작업 ID로 추적하기',
          'Following a job from request to notification',
        ),
        text: copy(
          'FastAPI가 요청을 접수하면 Celery 워커가 AI 서비스에 이미지 생성과 문구 수정을 요청합니다. 시안과 편집 대상을 작업 ID에 연결하고 MongoDB에 진행 상태를 저장했습니다. Redis Pub/Sub과 Socket.IO를 통해 화면에 결과를 전달했습니다.',
          'FastAPI accepted requests and Celery workers handled image generation and text edits. I associated each job ID with its design and edit target, persisted progress in MongoDB and delivered events via Redis Pub/Sub and Socket.IO.',
        ),
      },
      {
        title: copy(
          '실행할 때는 잠금, 저장할 때는 버전 확인',
          'Locking at execution and checking versions at write time',
        ),
        text: copy(
          'MongoDB에서 시안별 고유 키와 만료 시각으로 동시 작업을 제한했습니다. 잠금이 만료된 뒤 이전 워커가 뒤늦게 끝날 수도 있어, 편집 시작 시 읽은 버전이 현재 버전과 일치할 때만 갱신했습니다.',
          'I used a unique MongoDB lock key and an expiry per design. An earlier worker could still finish after its lock expired, so its write had to match the version read at the start of the edit.',
        ),
      },
      {
        title: copy(
          '새 이미지가 저장된 뒤에 참조 교체하기',
          'Switching image references after a successful save',
        ),
        text: copy(
          '원본·편집본·썸네일은 각각 저장에 성공한 뒤에만 기존 참조를 교체했습니다. 재시도할 때는 큐와 작업 상태, 저장된 결과를 함께 확인해 이미 완료한 단계를 보존했습니다.',
          'I replaced each reference only after saving the corresponding original, edit or thumbnail. Retries checked the queue, job state and stored outputs to preserve completed work.',
        ),
      },
    ],
    resultTitle: copy('부분 실패와 동시 편집 검증', 'Testing recovery and concurrent edits'),
    result: copy(
      '시안을 저장한 뒤 썸네일 생성만 실패하는 상황을 재현했습니다. 저장한 시안은 그대로 남았고 썸네일만 다시 만들 수 있었습니다. 같은 시안을 동시에 편집했을 때도 늦게 끝난 이전 작업이 최신 편집본을 덮어쓰지 않는 것을 확인했습니다.',
      'I reproduced a thumbnail failure after saving a design. The saved design stayed intact, and I could retry just the thumbnail. In a concurrent edit test, I confirmed that an earlier job finishing late could not overwrite the latest edit.',
    ),
    scopeNote: copy(
      'Jenkins·Helm·Argo CD로 개발 및 릴리스 후보 환경(Dev/RC)의 배포를 자동화했습니다. 운영 배포는 별도 팀이 담당했습니다.',
      'I automated deployments to development and release candidate environments with Jenkins, Helm and Argo CD. A separate team handled production.',
    ),
  },
]

export const other: Project[] = [
  {
    id: 'dainos',
    title: 'Agent Platform',
    period: '2026',
    description: copy(
      '온톨로지 기반 지식베이스와 업무 에이전트 개발',
      'An ontology-based knowledge base and AI agents for everyday work',
    ),
    lead: copy(
      '메일과 문서에서 관련 업무를 찾고 판단의 근거가 된 원문을 확인하는 플랫폼을 팀과 개발했습니다. 지식베이스의 문서 수집·검색과 업무 에이전트 개발에 참여하고, 모델 호출과 도구 실행을 추적할 수 있게 했습니다.',
      'I helped build a platform that connects tasks to the emails and documents behind them. I worked on document ingestion and search, developed AI agents, and traced model and tool calls across a request.',
    ),
    role: copy(
      '팀 개발 · 지식베이스 연동, 업무 에이전트 개발, 실행 추적',
      'Team project · Knowledge base integration, agent development and tracing',
    ),
    tech: ['ArcadeDB', 'LangGraph', 'LangChain', 'LiteLLM', 'OpenTelemetry', 'FastAPI', 'NATS', 'PostgreSQL'],
    notes: [
      {
        slug: 'dainos-agentic-platform',
        label: copy('지식베이스와 에이전트 설계', 'Knowledge base and agents (KO)'),
      },
      {
        slug: 'llm-ops-opentelemetry',
        label: copy('모델·도구 호출 추적', 'Model and tool tracing (KO)'),
      },
    ],
    challenge: copy(
      '업무의 근거가 된 메일과 문서를 어떻게 찾을까?',
      'Which emails and documents explain a task?',
    ),
    problem: copy(
      '예를 들어 일정이 바뀐 이유를 확인하려면 변경을 논의한 메일과 최종 일정을 담은 문서를 함께 살펴봐야 합니다. 업무와 관련 자료의 관계를 온톨로지로 정의한 지식베이스(KB)를 연동해, 사용자가 열람할 수 있는 원문을 답변과 함께 제공했습니다.',
      'To understand a schedule change, someone might need both the email discussing the change and the document recording the final date. I integrated a knowledge base (KB) whose ontology relates tasks to source material. The console returns answers with sources the user has permission to read.',
    ),
    flowTitle: copy('문서 질의와 출처 확인', 'From a question to its sources'),
    steps: [
      step('질문 접수', 'Receive query', 'FastAPI BFF'),
      step('접근 권한 확인', 'Check access', 'KB Service'),
      step('관련 자료 조회', 'Find sources', 'KB Core · ArcadeDB'),
      step('답변·출처 표시', 'Show evidence', '웹 콘솔', 'Web console'),
    ],
    focus: {
      title: copy('지식베이스와 업무 에이전트의 역할', 'How retrieval, agents and tracing fit together'),
      rows: [
        {
          title: copy('온톨로지 기반 KB', 'Knowledge base'),
          model: copy('ArcadeDB · NATS', 'ArcadeDB · NATS'),
          text: copy(
            '지식베이스는 ArcadeDB에 업무와 메일·문서 사이의 관계를 저장합니다. 저는 NATS로 전달된 문서 수집 작업의 상태를 관리하고, 지식 서비스에서 권한을 확인한 뒤 KB Core에 질의하는 API를 구현했습니다.',
            'The knowledge base stores relationships between tasks, emails and documents in ArcadeDB. I tracked ingestion jobs delivered through NATS and implemented the service API that checks access before querying KB Core.',
          ),
        },
        {
          title: copy('업무 에이전트', 'AI agents'),
          model: copy('LangGraph · LangChain · LiteLLM', 'LangGraph · LangChain · LiteLLM'),
          text: copy(
            'LangGraph와 LangChain을 활용해 메일 검색·요약 등 업무를 처리하는 에이전트를 개발했습니다. 모델 호출에는 팀에서 운영하는 LiteLLM을 사용하고, 도구를 실행하기 전에 사용자 권한과 승인 여부를 확인했습니다.',
            'I used LangGraph and LangChain to build agents for tasks such as searching and summarizing email. Model calls went through the team’s LiteLLM gateway. I checked permissions and any required approvals before running tools.',
          ),
        },
        {
          title: copy('실행 추적', 'Tracing'),
          model: copy('OpenTelemetry · ClickHouse · HyperDX', 'OpenTelemetry · ClickHouse · HyperDX'),
          text: copy(
            'OpenTelemetry로 API 요청과 세션 정보를 모델 호출과 도구 실행에 연결했습니다. OTLP Collector를 통해 수집한 로그와 트레이스를 ClickHouse에 저장하고 HyperDX에서 요청별로 조회할 수 있게 했습니다.',
            'I used OpenTelemetry to carry request and session identifiers into model and tool spans. I connected the OTLP Collector to ClickHouse so logs and traces for the same request could be inspected together in HyperDX.',
          ),
        },
      ],
    },
    decisions: [
      {
        title: copy('중복 수집을 막기 위해 처리 이력 확인하기', 'Checking prior work on redelivery'),
        text: copy(
          '문서 반영 직후에 연결이 끊기면 같은 작업이 다시 전달될 수 있습니다. 작업을 처리 중인 실행 주체와 이미 반영한 단계를 기록해, 재전달 시 남은 작업을 판단할 수 있게 했습니다.',
          'If a connection drops after a document update, the same job can arrive again. I recorded worker ownership and a journal of applied steps so a worker could determine what remained to be done.',
        ),
      },
      {
        title: copy('브라우저를 닫아도 승인한 작업 이어 가기', 'Resuming a run after approval'),
        text: copy(
          '도구 실행이 승인을 기다리는 동안 연결이 끊겨도 작업을 이어 갈 수 있도록 DBOS와 PostgreSQL에 실행 상태를 저장했습니다. 사용자가 돌아오면 세션 소유권과 승인 결과를 확인하고 해당 작업을 재개했습니다.',
          'I used DBOS and PostgreSQL to preserve pending runs across disconnects. When a user returned, I checked session ownership and the approval decision before resuming the run.',
        ),
      },
      {
        title: copy('응답 지연이 발생한 구간 찾기', 'Locating a slow step'),
        text: copy(
          '같은 요청에서 모델과 도구를 여러 번 호출하면 전체 응답 시간만으로는 지연 원인을 알기 어렵습니다. 각 호출의 시작과 종료 시점을 한 트레이스에서 비교하고, 모델의 첫 응답까지 걸린 시간과 전체 실행 시간을 구분해 볼 수 있게 했습니다.',
          'A single request can involve several model and tool calls. I made their timings visible in one trace so we could compare time to the first model output with total runtime and see which calls contributed to a delay.',
        ),
      },
    ],
    resultTitle: copy('검증과 PoC 인계', 'Testing and handoff'),
    result: copy(
      '회귀 테스트에서 사용자가 다른 사람의 세션에 접근할 수 없는지, 승인을 기다리던 작업이 중단된 지점부터 재개되는지 확인했습니다. 웹 콘솔에서 문서 처리 상태와 답변의 출처를 조회할 수 있도록 연결하고, 팀과 함께 업무 자동화 에이전트 PoC를 인계했습니다.',
      'I ran regression tests to check that users could access only their own sessions and that paused runs resumed after approval. I added document status and source lookups to the web console and helped the team hand off the agent proof of concept.',
    ),
  },
  {
    id: 'agp-note',
    title: 'AGP Note',
    period: '2026',
    description: copy(
      '사내 회의에 사용한 AI 회의록 앱 단독 개발',
      'An AI meeting notes app I built for colleagues and myself',
    ),
    lead: copy(
      '동료들과 실제 사내 회의에서 사용한 데스크톱 앱을 개발했습니다. 회의 녹음을 발언자별로 전사하고, 요약의 근거가 된 발언을 확인한 뒤 Confluence에 회의록을 게시하고 Jira에 후속 작업을 등록할 수 있습니다.',
      'I built a desktop app that my colleagues and I used in meetings. It transcribes conversations by speaker, links summaries to the original remarks and lets users publish minutes to Confluence and tasks to Jira.',
    ),
    role: copy(
      '사내 사이드 프로젝트 · 약 4주간 단독 개발',
      'Internal side project · Built independently in about four weeks',
    ),
    tech: ['Tauri 2', 'Svelte', 'Rust', 'SQLite', 'MCP', 'Velopack'],
    notes: [
      {
        slug: 'agp-note-workflow',
        label: copy('전사와 게시 흐름 설계', 'Transcription and publishing (KO)'),
      },
    ],
    challenge: copy('회의 기록은 로컬에, AI 처리는 어디서?', 'Where does the meeting data go?'),
    problem: copy(
      'Tauri 2와 Svelte로 검토 화면을 만들고 Rust에서 음성 처리와 작업 실행을 관리했습니다. 회의 기록과 작업 상태는 SQLite에 저장했습니다. 전사 API와 실험용 로컬 음성 엔진을 연결하고, 전사와 요약의 실행 방식을 따로 선택할 수 있게 했습니다. 로컬에서 전사해도 기본 요약은 외부 API를 사용합니다.',
      'I built the review UI with Tauri 2 and Svelte, managed audio and jobs in Rust and stored meeting records and job state in SQLite. Users can choose an API or an experimental local engine for transcription. Even with local transcription, the default summary path sends text to an external API.',
    ),
    flowTitle: copy('녹음부터 업무 등록까지', 'From recording to follow-up'),
    steps: [
      step('전사·화자 분리', 'Transcribe', '전사 API 또는 로컬', 'API or local engine'),
      step('발언 교정', 'Review speakers', '원본 · 교정본', 'Original and edits'),
      step('요약·근거 확인', 'Summarize', '발언 구간 · 버전', 'Segments · Revision'),
      step('확인 후 게시', 'Review and post', 'Confluence · Jira'),
    ],
    focus: {
      title: copy('전사·화자 분석·요약 모델', 'Speech, speaker and summary models'),
      rows: [
        {
          title: copy('로컬 전사 · GPU', 'Local speech · GPU'),
          model: copy('MOSS Transcribe Diarize 0.9B', 'MOSS Transcribe Diarize 0.9B'),
          text: copy(
            '전사와 화자 분리를 함께 처리합니다. Python과 CUDA 의존성은 Rust 앱과 분리한 실행 팩에 담았습니다.',
            'This option transcribes speech and identifies speaker turns together. A separate runtime pack isolates Python and CUDA dependencies from the Rust app.',
          ),
        },
        {
          title: copy('네이티브 · 실험', 'Native · Experimental'),
          model: copy('Whisper Large v3 · NeMo', 'Whisper Large v3 · NeMo'),
          text: copy(
            'Rust에서 CTranslate2와 Candle을 사용해 전사와 화자 분석을 실행하는 경로를 실험했습니다.',
            'I tested a native path for transcription and speaker analysis in Rust with CTranslate2 and Candle.',
          ),
        },
        {
          title: copy('화자 분석 · CPU', 'Speaker analysis · CPU'),
          model: copy(
            'pyannote Segmentation 3, CAM++, Whisper Small',
            'pyannote Segmentation 3, CAM++, Whisper Small',
          ),
          text: copy(
            '세 모델을 조합해 CPU에서 화자별 발언 구간을 분석하고 전사문을 음성의 해당 시점에 맞췄습니다.',
            'I combined these models to analyze speaker turns and align the transcript with the audio on CPU.',
          ),
        },
        {
          title: copy('기본 요약', 'Default summary'),
          model: copy(
            'OpenAI·Claude API 호환 외부 LLM',
            'External LLM via OpenAI- or Claude-compatible APIs',
          ),
          text: copy(
            '결정 사항, 후속 작업, 미해결 질문을 구분하고 발언에서 확인할 수 없는 담당자와 기한은 비워 두도록 했습니다.',
            'Summaries separate decisions, follow-up tasks and open questions. Owners and deadlines stay blank unless the speakers specified them.',
          ),
        },
        {
          title: copy('로컬 요약 · Labs', 'Local summary · Labs'),
          model: copy('Qwen3 4B Q4_K_M · llama.cpp', 'Qwen3 4B Q4_K_M · llama.cpp'),
          text: copy(
            'Labs에서 선택하면 양자화한 모델을 사용자 PC에서 실행해 회의 내용을 요약합니다.',
            'Users can opt into Labs to summarize the meeting on their computer with the quantized model.',
          ),
        },
      ],
    },
    decisions: [
      {
        title: copy(
          '화자를 다시 분석해도 교정본 유지하기',
          'Keeping human edits across speaker analysis runs',
        ),
        text: copy(
          '화자 이름을 고친 뒤 분석을 다시 실행해도 교정 내용을 잃지 않도록 원본 음성, 최초 전사, 사용자 교정본을 구분했습니다. 요약에서 발언 구간으로 돌아가 앞뒤 대화를 확인할 수 있게 했습니다.',
          'I kept the recording, first transcript and user corrections separate so a new speaker analysis could preserve corrected names. A summary links back to its supporting segment and surrounding conversation.',
        ),
      },
      {
        title: copy(
          '요약 도중 전사문이 바뀌면 다시 읽기',
          'Keeping a summary on one transcript revision',
        ),
        text: copy(
          'MCP 도구로 긴 전사문을 나눠 읽을 때마다 버전을 비교했습니다. 중간에 발언이 수정되면 처음부터 다시 읽고, 이미 저장한 요약도 원문 변경 여부를 확인한 뒤에만 게시하도록 했습니다.',
          'I checked the revision on each chunk read through MCP. If someone edited the transcript mid-read, the client had to restart. Saved summaries were checked against the current transcript before publication.',
        ),
      },
      {
        title: copy('MCP 재연결 시 중복 전사 방지하기', 'Handling an interrupted MCP request'),
        text: copy(
          'MCP가 전사 명령을 접수하면 작업 ID를 반환하고, 클라이언트는 이 ID로 완료 여부를 조회합니다. SQLite에 요청과 결과를 기록해 같은 요청 ID와 입력으로 재시도할 수 있게 했습니다. 입력이 달라지면 충돌로 처리하고, 비용이 발생할 수 있는 중단 작업은 자동 재실행하지 않았습니다.',
          'The MCP client receives a job ID and uses it to check completion after reconnecting. SQLite stores requests and results. Retrying with the same request ID requires identical input. I disabled automatic replay of interrupted calls that might incur charges.',
        ),
      },
      {
        title: copy(
          '게시 직전에 내용과 대상 다시 확인하기',
          'Publishing exactly what the user reviewed',
        ),
        text: copy(
          'MCP 도구를 실행할 때 프로젝트 권한을 확인하고 외부 AI로 보낼 데이터 범위를 제한했습니다. 미리보기 뒤 요약이나 게시 대상이 바뀌면 다시 확인을 받습니다. 게시 결과와 원격 ID를 회의별로 남겨 제목이 같은 다른 문서를 덮어쓰지 않도록 했습니다.',
          'I checked project permissions when an MCP tool ran and limited the data sent to external AI. A change in the summary or destination after preview required renewed confirmation. I saved remote IDs with each meeting to avoid overwriting unrelated pages with the same title.',
        ),
      },
    ],
    resultTitle: copy('Windows 패키징과 업데이트 복구', 'Windows packaging and update recovery'),
    result: copy(
      '모델 버전과 파일 크기, SHA-256을 고정하고 Velopack과 CI로 Windows 11 x64 내부 배포용 패키지를 만들었습니다. 업데이트 메타데이터의 Ed25519 서명과 패키지 해시를 검증하고, 전사 중에는 재시작을 제한했습니다. 업데이트가 중단되면 복구할 수 있도록 구현했습니다.',
      'I pinned model revisions, file sizes and SHA-256 hashes and built internal Windows 11 x64 packages with Velopack and CI. The updater verifies Ed25519 signatures on metadata and checks package hashes. It defers restarts during transcription and can recover from interrupted updates.',
    ),
  },
  {
    id: 'dainos-finder',
    title: 'Dainos Finder',
    period: '2026.10',
    description: copy('계약서 검토부터 승인 이력 관리까지', 'Contract review and approval history'),
    lead: copy(
      '여러 계약서에서 충돌하는 조항을 찾아 적용할 문안을 정하고, AI의 판정 근거와 검토자의 최종 결정을 함께 확인하는 웹 화면과 API를 개발했습니다.',
      'I built the web app and API for resolving conflicting clauses across contracts, checking the evidence behind AI findings and recording the reviewer’s final decision.',
    ),
    role: copy('팀 개발 · 계약 검토 웹 및 API', 'Team project · Review interface and API'),
    tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SSE'],
    challenge: copy(
      'AI가 검토하는 동안 조항을 수정하면?',
      'What if a reviewer edits a clause mid-analysis?',
    ),
    problem: copy(
      '검토자가 충돌을 해소해 적용 문안을 바꿔도, 에이전트는 그 전에 읽은 조항으로 판정을 마칠 수 있습니다. 판정이 어떤 입력을 사용했는지 확인하고 현재 문안에 유효한 결과만 반영하도록 했습니다.',
      'An agent might finish analyzing a clause after a reviewer has resolved a conflict and changed the wording. I tied each finding to the input it analyzed so only applicable results could be recorded.',
    ),
    flowTitle: copy('계약 검토와 승인 절차', 'Contract review and approval'),
    steps: [
      step('문서 등록', 'Register', '조항 · 원문 위치', 'Clauses · Sources'),
      step('충돌 해소', 'Resolve conflicts', '우선순위 · 태그', 'Priority · Tags'),
      step('판정 검토', 'Check findings', '근거 · 입력 버전', 'Evidence · Revision'),
      step('대응안 승인', 'Review draft', '승인 · 반려 이력', 'Decision history'),
    ],
    focus: {
      title: copy('검토 화면과 판정 에이전트의 역할', 'Where review state lives'),
      rows: [
        {
          title: copy('검토 화면', 'Review interface'),
          text: copy(
            'React와 TypeScript로 조항과 원문 위치를 연결했습니다. 사용자가 충돌을 해소하고 태그를 확정하면 HTTP로 실행을 요청하고 SSE로 진행 상황을 받습니다. 취소와 오류도 화면에서 처리했습니다.',
            'I linked each clause to its source in React and TypeScript. Once reviewers resolve conflicts and confirm tags, the UI starts a run over HTTP and consumes SSE progress, including cancellation and error handling.',
          ),
        },
        {
          title: copy('검토 상태와 API', 'Review API'),
          text: copy(
            'FastAPI와 PostgreSQL에서 검토 단계와 판정 입력을 관리했습니다. 팀의 판정 에이전트가 기준 상태를 읽고 근거와 결과를 제출하면 API에서 반영 조건을 검사합니다.',
            'I managed stages and inputs in FastAPI and PostgreSQL. The team’s assessment agent reads that state and submits findings with evidence. The API decides whether to accept them.',
          ),
        },
        {
          title: copy('모델과 번역', 'Model integration'),
          text: copy(
            '팀은 사내 VAETKI LLM을 vLLM으로 서빙하고 LiteLLM으로 요청을 라우팅했습니다. 저는 페이지별 번역을 별도로 저장하고 재사용해 번역문을 열어도 원문과 판정 입력이 유지되도록 했습니다.',
            'The team served the internal VAETKI LLM with vLLM and routed calls through LiteLLM. I stored and reused page translations separately so viewing a translation left the source and assessment input intact.',
          ),
        },
      ],
    },
    decisions: [
      {
        title: copy(
          '사람의 편집과 AI 판정에 각각 맞는 버전 검사',
          'Checking the right revision for each writer',
        ),
        text: copy(
          'PostgreSQL 행 잠금을 획득한 뒤 현재 단계를 다시 읽었습니다. 사람의 수정에는 화면에서 읽은 실행 버전을, 에이전트의 판정에는 분석에 사용한 입력 버전을 대조했습니다. 재전송된 요청은 중복 키와 입력값을 함께 비교했습니다.',
          'Under a PostgreSQL row lock, I rechecked the stage. Human edits had to match the run revision shown in the UI. Agent writes had to match the analyzed input revision. Retries were checked against both the idempotency key and the payload.',
        ),
      },
      {
        title: copy(
          '근거와 미결 항목을 확인한 뒤 다음 단계로',
          'Checking evidence before advancing',
        ),
        text: copy(
          '판정 근거가 가리키는 원문 위치를 확인하고 미해결 충돌, 보류 항목, 누락된 대응안이 남아 있으면 해당 단계를 완료할 수 없도록 API에서 검사했습니다.',
          'I checked the source location behind each finding. The API blocked progression at the relevant stage if conflicts, deferred items or missing responses remained.',
        ),
      },
      {
        title: copy(
          '반려된 초안과 승인 당시 문안 보존하기',
          'Preserving drafts and the exact text approved',
        ),
        text: copy(
          '반려하면 작성 중이던 대응안을 유지해 다시 수정할 수 있게 했습니다. 승인할 때는 그 시점의 문안을 이력에 따로 남겨 나중에도 어떤 내용에 동의했는지 확인할 수 있게 했습니다.',
          'A rejected response stayed editable. On approval, I saved the wording in the decision history so a later reader could see exactly what the reviewer accepted.',
        ),
      },
    ],
    resultTitle: copy('검토 단계별 회귀 테스트', 'Testing review state transitions'),
    result: copy(
      '합성 계약서와 미리 정한 에이전트 응답으로 검토 절차를 반복하며 단계가 바뀔 때마다 PostgreSQL에 올바른 상태가 저장되는지 확인했습니다. API는 pytest로, 웹은 Vitest와 Playwright로 회귀 테스트했습니다.',
      'I repeated the review flow with synthetic contracts and fixed agent replies, checking the state stored in PostgreSQL at each transition. I used pytest for API regression tests and Vitest and Playwright for the web app.',
    ),
    scopeNote: copy(
      '2026년 10월 22일 기준으로 웹과 API 구현을 마쳤고, 실제 판정 에이전트 연동과 사용자 인수 테스트는 진행 중이었습니다.',
      'As of October 22, 2026, the web app and API were complete. Integration with the live agent and user acceptance testing were still in progress.',
    ),
  },
]

export const projects = [...featured, ...other]
