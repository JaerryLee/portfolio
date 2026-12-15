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
        'ArcadeDB를 활용한 온톨로지 기반 지식베이스의 문서 수집·검색 기능을 개발했습니다.',
        'I worked on document ingestion and search for an ontology-based knowledge base using ArcadeDB.',
      ),
      copy(
        'LangGraph와 LangChain으로 업무 에이전트를 개발하고, LiteLLM을 통한 모델 호출과 도구 실행을 OpenTelemetry로 추적했습니다.',
        'I built agents with LangGraph and LangChain, called models through LiteLLM and traced model and tool calls with OpenTelemetry.',
      ),
    ],
  },
  {
    name: copy('LG CNS', 'LG CNS'),
    role: copy('클라우드 아키텍처 인턴', 'Cloud Architecture Intern'),
    period: '2023.06 – 2023.08',
    details: [
      copy(
        'Terraform을 활용해 클라우드 인프라 구성 자동화 PoC를 수행했습니다.',
        'I built a proof of concept for automating cloud infrastructure provisioning with Terraform.',
      ),
      copy(
        'AWS DMS와 Amazon RDS를 활용한 데이터 이전 PoC에서 데이터 복제와 정합성, 모니터링 구성을 검증했습니다.',
        'In a migration proof of concept using AWS DMS and Amazon RDS, I verified replication, data consistency and monitoring.',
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
