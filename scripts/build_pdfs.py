"""Build the public Korean downloads with the same Pretendard faces as the site."""
import json
from io import BytesIO
from pathlib import Path

from fontTools.ttLib import TTFont as WebFont
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads"
OUT.mkdir(exist_ok=True)
WEB = "https://jaerrylee.github.io/portfolio/"
MAIL = "jerrylee1516@gmail.com"
BLOG = "https://jaerrylee.github.io/"
INK, TEXT, MUTED = "#101e39", "#263852", "#50617a"
BLUE, LINE = "#174eda", "#dbe3ee"
W, H = A4
L, R = 43, W - 43

for weight in ("Regular", "Bold"):
    src = ROOT / f"node_modules/pretendard/dist/web/static/woff/Pretendard-{weight}.woff"
    buf = BytesIO()
    font = WebFont(src)
    font.flavor = None
    font.save(buf)
    buf.seek(0)
    pdfmetrics.registerFont(TTFont(weight, buf))


def document(name, title):
    pdf = Canvas(str(OUT / f"{name}.pdf"), pagesize=A4, lang="ko-KR")
    pdf.setTitle(f"이정재 | {title}")
    pdf.setAuthor("Jungjae Lee")
    pdf.setCreator("Jungjae Lee")
    pdf.setSubject("AI / Backend Engineer")
    return pdf


def label(x, y, value, size=11, color=TEXT, bold=False, right=False, link=None):
    weight = "Bold" if bold else "Regular"
    width = pdfmetrics.stringWidth(value, weight, size)
    start = x - width if right else x
    assert 0 < y < H and start >= L - 1 and start + width <= R + 1, (value, start + width)
    doc.setFont(weight, size)
    doc.setFillColor(HexColor(color))
    doc.drawString(start, H-y, value)
    if link:
        doc.linkURL(link, (start, H-y-3, start+width, H-y+size), relative=0, thickness=0)
    return start + width


def paragraph(y, value, x=L, end=R, size=11.2, leading=17, limit=2):
    words, lines = value.split(), [""]
    for word in words:
        line = (lines[-1] + " " + word).strip()
        if pdfmetrics.stringWidth(line, "Regular", size) > end-x:
            lines.append(word)
        else:
            lines[-1] = line
    assert len(lines) <= limit, lines
    if len(lines) > 1 and len(lines[-1]) < 9:
        before, _, word = lines[-2].rpartition(" ")
        if before and pdfmetrics.stringWidth(word+" "+lines[-1], "Regular", size) <= end-x:
            lines[-2], lines[-1] = before, word+" "+lines[-1]
    for i, line in enumerate(lines):
        label(x, y+leading*i, line, size)


def rule(y, color=LINE):
    doc.setLineWidth(0.7)
    doc.setStrokeColor(HexColor(color))
    doc.line(L, H-y, R, H-y)


def frame(kind, page, pages):
    label(L, 40, "JUNGJAE LEE", 10, BLUE, True, link=WEB)
    label(R, 40, kind, 9.5, MUTED, True, True)
    rule(53, BLUE)
    rule(784)
    label(L, 806, MAIL, 9.7, MUTED, link="mailto:" + MAIL)
    label(L+145, 806, "jaerrylee.github.io/portfolio/", 9.7, BLUE, link=WEB)
    label(R, 806, f"{page:02d}   /   {pages:02d}", 10, INK, True, True)


def heading(y, title):
    label(L, y, title, 14, BLUE, True)
    rule(y+10)


def entry(y, title, note, date):
    end = label(L, y, title, 13, INK, True)
    note_end = label(end+12, y, note, 10.7, MUTED)
    if date:
        assert note_end + 6 < R - pdfmetrics.stringWidth(date, "Regular", 10.2)
        label(R, y, date, 10.2, MUTED, right=True)


def point(y, text):
    doc.setFillColor(HexColor(BLUE))
    doc.circle(L+3, H-y+3.5, 1.7, stroke=0, fill=1)
    paragraph(y, text, L+13, size=11, limit=1)


PROJECTS = {
    "agp-wiki": "Dainos Wiki",
    "vaetki": "VAETKI Commerce",
    "agp-note": "AGP Note",
    "dainos-finder": "Dainos Finder",
    "dainos": "Agent Platform",
}


def identity():
    label(L, 102, "이정재", 34, INK, True)
    label(L+106, 101, "AI / Backend Engineer", 17, INK, True)


doc = document("resume", "이력서")
frame("AI / BACKEND ENGINEER     •     RESUME", 1, 1)
identity()
label(L, 131, MAIL, 11, BLUE, link="mailto:"+MAIL)
label(L+153, 131, "GitHub", 11, BLUE, True, link="https://github.com/JaerryLee")
label(L+213, 131, "LinkedIn", 11, BLUE, True, link="https://www.linkedin.com/in/jerrylee1516/")
label(L+280, 131, "기술 블로그", 11, BLUE, True, link=BLOG)
label(L+359, 131, "웹 포트폴리오", 11, BLUE, True, link=WEB)
label(R, 131, "자기소개서", 11, BLUE, True, True, link=WEB+"#about")
paragraph(164, "NC AI에서 문서 검색과 이미지 생성 서비스의 백엔드를 개발했습니다. AI가 인용한 문장을 원문과 대조하고, 작업이 중단돼도 사용자가 완성한 결과를 보존하는 기능을 구현했습니다.", size=12, leading=19)
heading(220, "경력")
entry(255, "NC AI", "AI Platform Engineer   ·   Agent Platform Team   ·   계약직", "2026.02 - 2026.11")
for i, (slug, summary) in enumerate([
    ("agp-wiki", "손상된 수집 큐를 복구하고 원문·사본의 SHA-256과 인용 문장, 날짜를 검증했습니다."),
    ("vaetki", "배너 생성·편집 API를 개발하고 MongoDB 잠금과 버전 검사로 동시 편집을 제어했습니다."),
    ("agp-note", "Tauri와 Rust로 전사·요약과 Jira 게시까지 지원하는 회의록 앱을 단독 개발했습니다."),
    ("dainos-finder", "계약 검토 웹·API를 개발하고 행 잠금과 버전 검사로 오래된 판정을 차단했습니다."),
    ("dainos", "DBOS로 승인과 재개를 구현하고 OpenTelemetry로 모델·도구 호출을 추적했습니다."),
]):
    y = 281 + i*28
    label(L, y, PROJECTS[slug], 11, INK, True, link=WEB+"#project/"+slug)
    paragraph(y, summary, L+112, size=11, limit=1)
    if i < 4:
        rule(y+10, "#e9eef6")
entry(439, "LG CNS", "클라우드 아키텍처 인턴", "2023.06 - 2023.08")
point(464, "모의 프로젝트에서 Terraform으로 인프라 구성을 자동화하고 AWS DMS와 RDS로 데이터 이전을 실습했습니다.")
point(485, "데이터 복제 전후의 정합성과 모니터링 구성을 검증했습니다.")
heading(521, "주요 기술")
for i, (name, items) in enumerate([
    ("백엔드", "Python, FastAPI, TypeScript, Rust, Celery, Redis, WebSocket"),
    ("데이터 · AI", "PostgreSQL, pgvector, MongoDB, SQLite FTS5, Pydantic AI, MCP"),
    ("인프라 · 관측", "Docker, Kubernetes, Jenkins, Helm, Argo CD, OpenTelemetry"),
]):
    label(L, 554 + 21*i, name, 11.2, INK, True)
    label(L+100, 554 + 21*i, items, 11.2)
heading(632, "학력 · 활동 · 자격")
entry(665, "고려대학교", "수학과 학사 · 소프트웨어벤처 융합전공", "2019.03 - 2025.08")
entry(693, "GDGoC 고려대학교", "Backend & AI 운영진", "2022 하반기 - 2025.08")
point(716, "클라우드·AI 세미나 기획, 음성 코칭 서비스 Rendi 백엔드 개발 및 NE:XT CONTEST 팀 금상 수상")
entry(752, "AWS Certified AI Practitioner", "Amazon Web Services", "2026.09 취득")
doc.showPage()
doc.save()


# Keep the public personal statement identical to the Korean web version.
intro = json.loads((ROOT / "src" / "introduction.json").read_text(encoding="utf-8"))
doc = document("introduction", "자기소개서")
frame("AI / BACKEND ENGINEER     •     자기소개서", 1, 1)
identity()
paragraph(148, intro["lead"]["ko"], size=13.5, limit=1)
assert len(intro["sections"]) == 3
for i, section in enumerate(intro["sections"]):
    y = 203 + i*186
    slug = section["project"]
    label(L, y, section["title"]["ko"], 15, INK, True)
    label(R, y, PROJECTS[slug]+"  ↗", 10.5, BLUE, True, True, WEB+"#project/"+slug)
    rule(y+12)
    paragraph(y+39, section["body"]["ko"], size=12, leading=20.5, limit=6)
label(L, 754, "이력서 PDF  ↗", 11, BLUE, True, link=WEB+"downloads/resume.pdf")
label(L+105, 754, "포트폴리오 PDF  ↗", 11, BLUE, True, link=WEB+"downloads/portfolio.pdf")
label(R, 754, "기술 블로그  ↗", 11, BLUE, True, True, BLOG)
doc.showPage()
doc.save()


def portfolio_page(page, role, title, tagline):
    frame("AI / BACKEND ENGINEER     •     PORTFOLIO", page, 4)
    doc.bookmarkPage("page"+str(page))
    doc.addOutlineEntry(title, "page"+str(page))
    label(L, 88, f"이정재     /     {role}", 10.8, BLUE, True)
    label(L, 134, title, 31, INK, True)
    label(L, 168, tagline, 16, INK, True)


def case_links(slug, post=None):
    label(L, 755, "웹에서 프로젝트 보기  ↗", 11, BLUE, True, link=WEB+"#project/"+slug)
    if post:
        label(L+155, 755, "설계 기록 읽기  ↗", 11, BLUE, True, link=BLOG+"posts/"+post+"/")


def decision(i, y, title, body):
    label(L, y, f"{i:02d}", 11.5, BLUE, True)
    label(L+27, y, title, 13, INK, True)
    paragraph(y+22, body, L+27, size=11.3, leading=17.5)


def case(page, slug, role, tagline, question, flow, decisions, result, tech, post=None):
    portfolio_page(page, "NC AI     /     "+role, PROJECTS[slug], tagline)
    paragraph(198, question, size=11.7, leading=18, limit=3)
    doc.setFillColor(HexColor("#edf3ff"))
    doc.roundRect(L, H-322, R-L, 70, 8, fill=1, stroke=0)
    step = (R-L)/4
    for i, (item, note) in enumerate(flow):
        x = L+13+step*i
        label(x, 281, item, 11.7, BLUE, True)
        end = label(x, 301, note, 9.8, MUTED)
        if i != 3:
            assert end < x+step-23
            label(x+step-24, 292, "→", 13, BLUE, True)
    heading(359, "담당한 기능과 설계 판단")
    for i, (name, body) in enumerate(decisions):
        decision(i+1, 396+i*79, name, body)
    heading(635, "구현 결과와 검증 범위" if page == 1 else "시안 복구와 배포 자동화")
    paragraph(670, result, size=11.3, leading=18)
    label(L, 724, tech, 10.8, MUTED, True)
    case_links(slug, post)
    doc.showPage()


doc = document("portfolio", "AI / Backend Engineer 포트폴리오")
case(1, "agp-wiki", "문서 수집·복구와 근거 검증   ·   팀 개발   ·   2026",
     "검색 이후 원문이 바뀌어도 인용을 믿을 수 있을까?",
     "Claude와 Codex의 답변을 로컬 문서에서 확인하는 도구입니다. 팀은 원문을 내용 기반 저장소(CAS)에, 변경 이력을 저널에 보관해 SQLite 검색 인덱스를 다시 만들 수 있게 했습니다.",
     [("원문 보존", "CAS · Journal"), ("후보 검색", "FTS5 · BM25"), ("원문 읽기", "Claude · Codex"), ("인용 검증", "SHA-256 · 문자열")],
     [
         ("손상된 작업 큐에서도 수집을 이어 가기", "LLM이 제안한 문서 분류를 검사하고 수집 진행 상태를 기록했습니다. 작업 큐가 손상되면 기존 큐와 이미 수집한 자료를 보존하고 진행 기록을 바탕으로 남은 작업을 재개하도록 했습니다."),
         ("원문과 사본, 실제로 인용한 문장을 차례로 확인하기", "호스트가 검색한 구간을 인용하면 원문과 사본의 SHA-256을 비교하고 문장과 날짜·시간을 대조했습니다. 파일이 바뀌거나 읽히지 않을 때는 해당 링크만 제외하고 다른 인용은 유지했습니다."),
         ("본문을 기록하지 않고 파일 오류 추적하기", "작업 상태와 민감한 값을 가린 메타데이터만 로그에 남겼습니다. Windows의 폴더 연결 지점과 파일 교체 과정에서 발생하는 예외를 보완하고 Linux와 Windows에서 회귀 테스트를 수행했습니다."),
     ],
     "원문과 인용문의 일치 여부를 검증했습니다. 답변의 의미적 정확성은 별도 평가가 필요합니다. 2026년 10월 코어 개발을 마쳤으며 일부 운영체제와 GUI의 수동 검증은 남아 있었습니다.",
     "Python   /   SQLite FTS5   /   BM25   /   SHA-256   /   Claude · Codex")
case(2, "vaetki", "배너 기능 백엔드   ·   팀 개발   ·   2026.02 - 2026.05",
     "시안은 저장됐는데 썸네일 생성만 실패한다면?",
     "상품 이미지와 대화형 요청으로 배너를 생성·편집하는 기능을 개발했습니다. 완성된 시안이 있어도 후처리가 실패할 수 있어 이미지 저장, 크레딧 확정, 썸네일 생성과 알림의 진행 상태를 나눠 관리했습니다.",
     [("요청 접수", "FastAPI · 작업 ID"), ("AI 생성·편집", "Redis · Celery"), ("시안 저장", "MongoDB 버전 확인"), ("결과 알림", "Pub/Sub · Socket.IO")],
     [
         ("생성 요청부터 결과 알림까지 작업 ID로 추적하기", "FastAPI에서 생성·조회·리사이즈·편집 API를 구현하고 긴 AI 호출은 Celery 워커에 맡겼습니다. 작업 상태는 MongoDB에 저장하고 Redis Pub/Sub과 Socket.IO로 화면에 결과를 전달했습니다."),
         ("잠금이 만료된 뒤 도착한 편집 결과 제어하기", "MongoDB에서 시안별로 만료 시각이 있는 잠금을 적용했습니다. 이전 워커가 늦게 끝나더라도 편집을 시작할 때 읽은 버전과 현재 버전이 일치해야 결과를 갱신하도록 했습니다."),
         ("크레딧 확정 응답을 받지 못했을 때 중복 처리 피하기", "확정을 시작하기 전 실패에만 예약 취소를 요청했습니다. 확정 요청을 보낸 뒤 응답이 끊기면 이미 처리됐을 수 있어 자동 취소를 보류하고 거래 ID와 오류를 남겨 확인할 수 있게 했습니다."),
     ],
     "완성된 시안을 유지한 채 썸네일 갱신이나 알림 등 실패한 후속 단계만 다시 실행하도록 했습니다. Jenkins·Helm·Argo CD로 Dev/RC 배포를 자동화했습니다. 운영 배포는 별도 팀이 담당했습니다.",
     "Python   /   FastAPI   /   Celery   /   Redis   /   MongoDB   /   Socket.IO", "vaetki-banner-backend")

portfolio_page(3, "NC AI     /     사내 사이드 프로젝트   ·   단독 개발   ·   2026",
               PROJECTS["agp-note"], "회의 녹음에서 검토 가능한 회의록과 후속 작업까지")
paragraph(198, "Tauri 2와 Svelte로 검토 화면을 만들고 Rust에서 음성 처리를 담당했습니다. 회의와 작업 상태는 SQLite에 저장했습니다. 전사 API와 실험용 로컬 엔진을 연결하고 요약 방식은 따로 선택하도록 했습니다.", size=11.7, leading=18, limit=3)
heading(265, "전사·화자 분석·요약 모델")
for i, (path, model, detail) in enumerate([
    ("GPU 전사·화자 분리", "MOSS Transcribe Diarize 0.9B", "Python/CUDA 실행 팩을 Rust 앱과 분리"),
    ("네이티브 실험", "Whisper Large v3 · NeMo", "Rust에서 CTranslate2와 Candle을 사용한 전사·화자 분석"),
    ("CPU 화자 분석", "pyannote Segmentation 3, CAM++, Whisper Small", "화자별 발언 구간 분석과 전사문 시간 정렬"),
    ("기본 요약", "OpenAI·Claude API 호환 외부 LLM", "결정 사항과 후속 업무를 분리하고 발언에서 확인한 담당자와 기한만 기록"),
    ("로컬 요약 · Labs", "Qwen3 4B Q4_K_M · llama.cpp", "사용자 PC에서 실행하는 선택형 양자화 모델"),
]):
    y = 296 + 39*i
    label(L, y, path, 10.8, BLUE, True)
    label(L+121, y, model, 11.5, INK, True)
    label(L+121, y+15, detail, 10.4, TEXT)
    if i < 4:
        rule(y+24)
heading(502, "교정본 보존과 게시 전 검토")
decision(1, 538, "화자를 다시 분석해도 사용자가 고친 이름 보존하기",
         "전사 원본과 교정본을 구분하고 요약에서 근거 발언으로 돌아갈 수 있게 했습니다. MCP로 전사문을 나눠 읽는 도중 버전이 바뀌면 다시 읽어 한 요약에 서로 다른 버전이 섞이지 않도록 했습니다.")
decision(2, 605, "중단된 요청을 확인하고 검토한 내용만 게시하기",
         "작업 ID로 실제 전사 완료 여부를 조회하고 같은 요청 ID에 다른 입력이 오면 충돌로 처리했습니다. 게시 직전 내용과 대상을 재확인한 뒤 Confluence 문서와 Jira 이슈의 원격 ID를 기록했습니다.")
decision(3, 672, "Windows 설치와 업데이트 복구",
         "Velopack과 CI로 Windows 11 x64 패키지를 만들었습니다. 업데이트 메타데이터의 Ed25519 서명과 패키지 해시를 확인하고, 전사 중에는 재시작을 미뤘습니다. 중단된 업데이트의 복구 절차도 구현했습니다.")
case_links("agp-note", "agp-note-workflow")
doc.showPage()

frame("AI / BACKEND ENGINEER     •     PORTFOLIO", 4, 4)
doc.bookmarkPage("page4")
doc.addOutlineEntry("그 외 프로젝트와 대학 활동", "page4")
label(L, 88, "이정재     /     AI · Backend Engineer", 10.8, BLUE, True)
label(L, 133, "그 외 프로젝트와 대학 활동", 28, INK, True)
heading(177, "NC AI")
for i, (slug, role, period, text, result) in enumerate([
    ("dainos-finder", "계약 검토 웹·API   ·   팀 개발", "2026.10",
     "React와 FastAPI로 계약 조항의 충돌 검토부터 승인·반려까지 구현했습니다. PostgreSQL 행 잠금 안에서 사람의 편집 버전과 AI의 판정 입력 버전을 각각 확인했습니다. 팀이 vLLM과 LiteLLM으로 제공한 VAETKI LLM을 연결하고 번역본을 원문과 별도로 저장했습니다.",
     "합성 계약서와 고정 응답으로 회귀 테스트를 진행했습니다. 당시 실제 판정 에이전트 연동 검증은 진행 중이었습니다."),
    ("dainos", "에이전트 PoC · 실행 관측   ·   팀 개발", "2026",
     "Pydantic AI와 DBOS로 도구 실행 전 승인을 기다리고 같은 세션에서 재개하는 기능을 개발했습니다. pgvector 검색에는 사용자와 조직의 접근 범위를 적용했습니다. 문서 작업이 다시 도착하면 반영 이력을 확인하고, 웹 콘솔은 SSE 연결이 끊겨도 최종 상태를 조회할 수 있게 했습니다.",
     "OpenTelemetry로 요청부터 모델과 도구 호출까지 추적하고 목표지향 업무 에이전트 PoC 개발과 인계에 참여했습니다."),
]):
    y = 214 + i*146
    entry(y, PROJECTS[slug], role, period)
    paragraph(y+23, text, size=11, leading=16.2, limit=3)
    paragraph(y+80, result, size=10.8, leading=15.6)
    label(L, y+117, "프로젝트 보기  ↗", 10.5, BLUE, True, link=WEB+"#project/"+slug)
    if slug == "dainos":
        label(L+110, y+117, "실행 관측 기록  ↗", 10.5, BLUE, True, link=BLOG+"posts/llm-ops-opentelemetry/")
heading(515, "GDGoC 고려대학교")
for i, (name, role, date, body) in enumerate([
    ("NE:XT Rendi", "백엔드 개발 · NE:XT CONTEST 팀 금상", "2025.03 - 2025.05",
     "FastAPI에서 WebSocket 음성을 Azure Streaming STT로 전사하고 AI 서버의 코칭 결과를 같은 연결로 전달했습니다. Docker Compose로 백엔드와 AI 서버를 구성해 GCP에 배포했습니다."),
    ("호랑이사진관", "백엔드 · 프론트엔드", "2024.03 - 2024.09",
     "NestJS에서 RabbitMQ로 Stable Diffusion 이미지 생성 작업을 넘겼습니다. Firestore에 작업 상태를 기록하고 Cloud Storage에 결과를 저장했습니다. Next.js 연동과 인증, 배포에도 참여했습니다."),
    ("GDG KU Website", "풀스택 개발 · 운영진", "",
     "React와 FastAPI로 회원 활동과 일정을 연결하고 권한에 따라 운영 기능을 구분했습니다. 운영진으로 AWS·GCP와 Terraform을 활용한 클라우드 실습, AI Week 세션을 기획하고 운영했습니다."),
]):
    y = 549+i*72
    entry(y, name, role, date)
    paragraph(y+22, body)
label(L, 760, "대학 프로젝트와 활동 보기  ↗", 11, BLUE, True, link=WEB+"#campus")
doc.showPage()
doc.save()
