import { copy } from './projects'

export const background = [
  {
    name: copy('NC AI', 'NC AI'),
    role: copy('AI Platform Engineer · 계약직', 'AI Platform Engineer · Contract'),
    period: '2026.02 – 2026.11',
    details: [
      copy('Agent Tech Center / Agent Platform Team', 'Agent Tech Center / Agent Platform Team'),
      copy(
        'AI 배너 생성·편집 API를 개발하고, 동시 요청과 작업 실패에 대응하는 복구 기능을 구현했습니다.',
        'I built banner generation and editing APIs with concurrency controls and partial-failure recovery.',
      ),
      copy(
        '에이전트가 사용자 승인 후 작업을 재개하도록 구현하고, OpenTelemetry로 모델 호출과 도구 실행을 추적했습니다.',
        'I implemented agent resumption after approval and traced model and tool calls with OpenTelemetry.',
      ),
    ],
  },
  {
    name: copy('LG CNS', 'LG CNS'),
    role: copy('클라우드 아키텍처 인턴', 'Cloud Architecture Intern'),
    period: '2023.06 – 2023.08',
    details: [
      copy(
        '모의 프로젝트에서 Terraform으로 인프라 구성을 자동화했습니다.',
        'I automated infrastructure setup with Terraform in a simulated project.',
      ),
      copy(
        'AWS DMS·RDS로 데이터베이스 이전을 실습하고 데이터 복제와 정합성, 모니터링 구성을 검증했습니다.',
        'I tested a database migration with AWS DMS and RDS and checked replication, consistency and monitoring.',
      ),
    ],
  },
  {
    name: copy('고려대학교', 'Korea University'),
    role: copy('수학과 · 소프트웨어벤처 융합전공', 'Mathematics · Software Venture'),
    period: '2019.03 – 2025.08',
    details: [
      copy(
        '학사 졸업 · 총 146학점 · 전체 평점 3.33 / 4.50',
        'Bachelor’s degree · 146 credits · GPA 3.33 / 4.50',
      ),
      copy(
        '컴퓨터공학 관련 과목 54학점 · 해당 과목 평점 3.75 / 4.50',
        'Computer science coursework · 54 credits · GPA 3.75 / 4.50',
      ),
    ],
  },
]

export const campus = [
  {
    id: 'rendi',
    name: copy('NE:XT Rendi', 'NE:XT Rendi'),
    role: copy('백엔드 개발', 'Backend developer'),
    period: '2025.03 – 2025.05',
    award: copy('NE:XT CONTEST 금상', 'NE:XT CONTEST Gold Award'),
    text: copy(
      '실시간 대화 코칭 서비스입니다. FastAPI에서 WebSocket으로 받은 음성을 Azure Streaming STT로 전사하고, AI 서버에 REST로 분석을 요청해 같은 연결로 코칭 결과를 보냈습니다. 백엔드와 AI 서버를 Docker Compose로 구성해 GCP에 배포했습니다.',
      'I built a live conversation coach backend in FastAPI. It streamed WebSocket audio to Azure Speech, sent transcripts to the AI service over REST and returned feedback over the same socket. I deployed both services to GCP with Docker Compose.',
    ),
    material: 'rendi-cover.png',
    architecture: 'rendi-architecture.png',
  },
  {
    id: 'tiger',
    name: copy('호랑이사진관', 'Tiger Photo Studio'),
    role: copy('백엔드 · 프론트엔드 개발', 'Backend and frontend developer'),
    period: '2024.03 – 2024.09',
    text: copy(
      'Stable Diffusion으로 프로필 사진을 만드는 서비스입니다. NestJS에서 RabbitMQ로 생성 작업을 넘겨 업로드 요청에 먼저 응답했습니다. 작업 상태와 오류는 Firestore에, 원본과 결과 이미지는 Cloud Storage에 저장하고 Next.js 화면 연동과 인증, 배포에 참여했습니다.',
      'For this Stable Diffusion portrait service, I queued jobs through RabbitMQ so NestJS could acknowledge uploads before generation finished. Firestore held job and error records, and Cloud Storage held images. I helped integrate the Next.js UI, authentication and deployment.',
    ),
    material: 'tiger-cover.png',
    architecture: 'tiger-architecture.png',
  },
  {
    id: 'gdg-website',
    name: copy('GDG KU Website', 'GDG KU Website'),
    role: copy('풀스택 개발', 'Full-stack developer'),
    text: copy(
      'React로 만든 회원 활동·일정 화면을 FastAPI에 연결하고, 인증과 권한 검사로 회원과 운영진이 사용할 수 있는 기능을 구분했습니다. 세미나 상세 페이지에서 행사 사진을 볼 수 있도록 갤러리 연동도 개선했습니다.',
      'I connected the React activity calendar and membership views to FastAPI, with separate permissions for members and organizers. I also integrated the photo gallery into seminar detail pages.',
    ),
    material: 'gdg-cover.png',
  },
  {
    id: 'seminars',
    name: copy('클라우드 · AI 세미나', 'Cloud and AI seminars'),
    role: copy('세미나 기획 · 운영', 'Organizer'),
    text: copy(
      'AWS·GCP 실습과 AI Week를 기획하고 운영했습니다. 클라우드 실습에서는 Terraform으로 인프라를 구성하고 빌드와 배포를 자동화하는 과정을, AI Week에서는 Query·Key·Value 계산부터 멀티헤드 어텐션과 트랜스포머 구조까지 다뤘습니다.',
      'I helped plan and run cloud workshops and AI Week. The AWS and GCP labs covered Terraform infrastructure and automated builds and deployments. AI Week traced query, key and value calculations through multi-head attention to the Transformer architecture.',
    ),
    material: 'seminar.png',
  },
]

export const introduction = [
  {
    title: copy(
      '완성된 배너를 다시 만들 필요가 있을까요?',
      'Should a finished banner need to be generated again?',
    ),
    body: copy(
      'NC AI에서 배너 생성 백엔드를 개발하며 마주한 문제입니다. AI가 이미지를 완성하고 저장까지 마친 뒤에도 썸네일 생성이 실패할 수 있습니다. 이때 전체 작업을 실패로 기록하면 사용자는 이미 얻은 결과를 놓칠 수 있습니다. 저는 원본 시안의 저장과 썸네일 처리를 분리해, 시안은 그대로 두고 필요한 단계만 다시 실행할 수 있게 했습니다.',
      'While building the banner backend at NC AI, I had to account for thumbnail generation failing after a finished image was saved. Marking the entire job as failed could hide work the user already had. I separated those two steps so the saved design survived and the remaining work could be retried.',
    ),
  },
  {
    title: copy(
      '답변을 읽는 사람의 다음 행동을 생각합니다',
      'I think about what the reader will do next',
    ),
    body: copy(
      'Dainos Wiki에서는 답변을 읽은 사람이 출처를 열어보는 순간에 집중했습니다. 검색한 뒤 파일이 바뀌면 링크가 가리키는 문장도 달라질 수 있습니다. 그래서 인용한 문장을 원문과 다시 대조하고, 확인할 수 없는 링크는 걸러내도록 구현했습니다. 사용자가 결과를 직접 확인할 수 있어야 다음 판단을 내릴 수 있다고 생각합니다.',
      'On Dainos Wiki, I focused on the moment a reader opens a citation. A document can change after retrieval. I checked quotes against the original and removed unverifiable links so readers could inspect the evidence before deciding what to do next.',
    ),
  },
  {
    title: copy('다른 사람이 이어서 작업할 수 있도록', 'Making work easier to pick up'),
    body: copy(
      '에이전트 개발에 참여하면서 하나의 요청이 여러 서비스와 모델 호출을 거쳐 가는 과정을 추적했습니다. OpenTelemetry로 실행 기록을 연결해 어느 단계에서 작업이 멈췄는지 확인할 수 있게 했습니다. 앞으로도 사용자는 안심하고 작업을 이어 가고, 동료는 문제의 원인을 따라갈 수 있는 백엔드를 만들고 싶습니다.',
      'On our agent team I used OpenTelemetry to connect a request across services and model calls, making it possible to see where it stopped. I want to build backends that let users continue their work and help teammates understand why a job failed.',
    ),
  },
]
