"""Build the two public Korean downloads with the same Pretendard faces as the site."""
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
    assert start >= L - 1 and start + width <= R + 1, (value, start + width)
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
    label(end+12, y, note, 10.7, MUTED)
    label(R, y, date, 10.2, MUTED, right=True)


def point(y, text):
    doc.setFillColor(HexColor(BLUE))
    doc.circle(L+3, H-y+3.5, 1.7, stroke=0, fill=1)
    paragraph(y, text, L+13, size=11, limit=1)


doc = document("resume", "이력서")
frame("AI / BACKEND ENGINEER     •     RESUME", 1, 1)
label(L, 102, "이정재", 34, INK, True)
label(L+106, 101, "AI / Backend Engineer", 17, INK, True)
label(L, 131, MAIL, 11, BLUE, link="mailto:"+MAIL)
label(L+153, 131, "GitHub", 11, BLUE, True, link="https://github.com/JaerryLee")
label(L+213, 131, "LinkedIn", 11, BLUE, True, link="https://www.linkedin.com/in/jerrylee1516/")
label(L+280, 131, "기술 블로그", 11, BLUE, True, link=BLOG)
label(L+359, 131, "웹 포트폴리오", 11, BLUE, True, link=WEB)
paragraph(164, "Python으로 AI 서비스의 백엔드와 에이전트 실행 기능을 개발했습니다. 작업이 도중에 멈춰도 사용자가 이미 얻은 결과를 보존하고, AI가 제시한 근거를 원문에서 확인할 수 있도록 구현했습니다.", size=12, leading=19)
heading(223, "경력")
entry(260, "NC AI", "AI Platform Engineer   ·   Agent Platform Team   ·   계약직", "2026.02 - 2026.11")
point(285, "Dainos Wiki의 문서 수집 복구와 원문·인용 검증을 구현하고 Linux와 Windows에서 회귀 테스트를 진행했습니다.")
point(307, "VAETKI Commerce의 배너 생성·편집 API를 개발하고 Celery로 AI 작업을 비동기 처리했습니다.")
point(329, "시안별 잠금과 버전 검사로 동시 편집을 제어하고, 크레딧 처리와 이미지 저장 상태를 구분했습니다.")
point(351, "에이전트 PoC에서 세션 복구와 사용자 승인 기능을 개발하고 OpenTelemetry로 실행 경로를 추적했습니다.")
point(373, "Dainos Finder의 계약 검토 웹과 API를 개발해 초안과 승인 당시 문안을 따로 보존했습니다.")
entry(413, "LG CNS", "클라우드 아키텍처 인턴", "2023.06 - 2023.08")
point(438, "모의 프로젝트에서 Terraform으로 인프라 구성을 자동화하고 AWS DMS와 RDS로 데이터 이전을 실습했습니다.")
point(460, "데이터 복제 전후의 정합성과 모니터링 구성을 검증했습니다.")
heading(504, "주요 기술")
for i, (name, items) in enumerate([
    ("백엔드", "Python, FastAPI, TypeScript, Celery, Redis, WebSocket"),
    ("데이터 · AI", "PostgreSQL, MongoDB, SQLite, Pydantic AI, MCP"),
    ("인프라 · 관측", "Docker, Kubernetes, Helm, Argo CD, OpenTelemetry"),
]):
    label(L, 540 + 23*i, name, 11.2, INK, True)
    label(L+100, 540 + 23*i, items, 11.2)
heading(628, "학력 · 활동 · 자격")
entry(664, "고려대학교", "수학과 학사 · 소프트웨어벤처 융합전공", "2019.03 - 2025.08")
entry(692, "GDGoC 고려대학교", "Backend & AI 운영진", "2022 하반기 - 2025.08")
point(715, "클라우드·AI 세미나 기획, 음성 코칭 서비스 Rendi 백엔드 개발 및 NE:XT CONTEST 팀 금상 수상")
entry(752, "AWS Certified AI Practitioner", "Amazon Web Services", "2026.09 취득")
doc.showPage()
doc.save()


def case(page, title, role, tagline, question, flow, decisions, result, tech, slug, post=None):
    frame("AI / BACKEND ENGINEER     •     PORTFOLIO", page, 3)
    label(L, 88, f"이정재     /     NC AI     /     {role}", 10.8, BLUE, True)
    label(L, 134, title, 32, INK, True)
    label(L, 168, tagline, 16, INK, True)
    paragraph(198, question, size=11.7, leading=18, limit=3)
    doc.setFillColor(HexColor("#edf3ff"))
    doc.roundRect(L, H-322, R-L, 70, 8, fill=1, stroke=0)
    step = (R-L)/4
    for i, (item, note) in enumerate(flow):
        x = L+13+step*i
        label(x, 281, item, 11.7, BLUE, True)
        label(x, 301, note, 9.8, MUTED)
        if i != 3:
            label(x+step-24, 292, "→", 13, BLUE, True)
    heading(359, "담당한 기능과 설계 판단")
    for i, (name, body) in enumerate(decisions):
        y = 396 + i*79
        label(L, y, f"0{i+1}", 11.5, BLUE, True)
        label(L+27, y, name, 13, INK, True)
        paragraph(y+22, body, L+27, size=11.3, leading=17.5)
    heading(635, "구현 결과")
    paragraph(670, result, size=11.3, leading=18)
    label(L, 724, tech, 10.8, MUTED, True)
    label(L, 755, "웹에서 프로젝트 보기  ↗", 11, BLUE, True, link=WEB+"#project/"+slug)
    if post:
        label(L+155, 755, "설계 기록 읽기  ↗", 11, BLUE, True, link=BLOG+"posts/"+post+"/")
    doc.showPage()


doc = document("portfolio", "AI / Backend Engineer 포트폴리오")
case(1, "Dainos Wiki", "문서 수집·복구와 근거 검증   ·   팀 개발   ·   2026",
     "AI가 인용한 문장을 원문에서 다시 확인할 수 있게",
     "PC에 흩어진 문서를 주제별로 정리하고 출처와 함께 답변하는 도구입니다. 문서를 수집하다 중단되거나 검색 이후 원본 파일이 바뀌면, 처음 찾은 문장이 실제 파일에도 남아 있는지 확인해야 합니다.",
     [("문서 수집", "원문과 경로 보존"), ("분류와 복구", "진행 상태 확인"), ("검색", "FTS5 · BM25"), ("인용 검증", "파일과 문장 대조")],
     [
         ("중단된 수집 작업을 이어서 처리하기", "문서 분류에 대한 LLM의 제안을 검사하고 수집 진행 상태를 기록했습니다. 작업 큐가 손상됐을 때 기존 문서와 큐를 보존한 뒤 수집을 재개하도록 복구 절차를 구현했습니다."),
         ("검색한 시점과 인용한 시점의 원문 대조하기", "팀의 SQLite 검색 결과에서 해당 문서의 원문과 사본을 SHA-256으로 대조하고 인용 문자열을 확인했습니다. 파일이 바뀌거나 읽히지 않으면 확인할 수 없는 링크를 제외했습니다."),
         ("서로 다른 운영체제에서 같은 동작 확인하기", "Windows에서 파일을 교체하거나 경로를 처리할 때 생기는 예외를 보완했습니다. Linux와 Windows에서 회귀 테스트를 수행하고 로그에는 원문 본문을 남기지 않도록 했습니다."),
     ],
     "수집이 끊겨도 기존 자료를 지키며 작업을 이어 갈 수 있고, 사용자는 검증된 인용 링크를 따라 출처를 확인할 수 있습니다. 검증 범위는 파일과 인용문의 일치 여부입니다.",
     "Python   /   SQLite FTS5   /   BM25   /   SHA-256   /   Claude · Codex", "agp-wiki")
case(2, "VAETKI Commerce", "배너 기능 백엔드   ·   팀 개발   ·   2026.02 - 2026.05",
     "배너 편집이 끝난 뒤 썸네일 생성만 실패하면 어떻게 할까?",
     "상품 이미지와 대화형 요청으로 배너를 만들고 편집하는 기능을 개발했습니다. 생성 시간이 긴 작업이라 여러 요청의 완료 순서가 달라질 수 있고, 이미지를 저장한 뒤에도 후속 단계에서 오류가 날 수 있었습니다.",
     [("요청 접수", "FastAPI · 작업 ID"), ("비동기 실행", "Redis · Celery"), ("시안 저장", "MongoDB 버전 확인"), ("결과 알림", "Socket.IO")],
     [
         ("요청과 이미지 생성 분리하기", "FastAPI에서 요청을 받고 Celery 워커에서 AI 호출과 결과 처리를 수행했습니다. 작업 ID로 진행 상태를 추적하고 Socket.IO로 화면에 결과를 전달했습니다."),
         ("늦게 도착한 결과가 새 시안을 덮어쓰지 않도록 제어하기", "시안별로 작업 잠금을 적용하고 MongoDB에서 버전이 일치할 때만 결과를 갱신했습니다. 새 이미지가 정상적으로 저장된 후에만 화면에서 참조하는 경로를 바꿨습니다."),
         ("이미지 저장과 크레딧 처리의 실패 구분하기", "크레딧 예약 후 확정을 시작하기 전에 작업이 실패한 경우에만 취소를 시도했습니다. 확정 이후의 오류와 취소 실패는 따로 기록해 후속 확인이 가능하도록 했습니다."),
     ],
     "썸네일 처리에 실패해도 저장을 마친 시안과 기존 이미지 경로를 보존했습니다. 실패 이력을 확인하고 필요한 후속 작업을 다시 실행할 수 있도록 구현했습니다.",
     "Python   /   FastAPI   /   Celery   /   Redis   /   MongoDB   /   Socket.IO", "vaetki", "vaetki-banner-backend")
frame("AI / BACKEND ENGINEER     •     PORTFOLIO", 3, 3)
label(L, 88, "이정재     /     AI · Backend Engineer", 10.8, BLUE, True)
label(L, 133, "기타 프로젝트와 대학 활동", 28, INK, True)
heading(178, "NC AI")
for i, (name, role, body, slug) in enumerate([
    ("Dainos Finder", "계약 검토 웹·API", "여러 계약 문서의 충돌을 확인하고 검토자가 문안을 승인하는 화면과 API를 개발했습니다. PostgreSQL 행 잠금과 입력 버전 검사로 오래된 판정 결과를 차단하고 승인 시점의 문안을 보존했습니다.", "dainos-finder"),
    ("AGP Note", "사내 사이드 프로젝트 · 단독 개발", "회의 원문과 교정본을 로컬에 보관하는 데스크톱 앱을 Tauri와 Rust로 개발했습니다. 사용자가 요약의 근거를 확인한 뒤 회의록과 후속 업무를 Confluence와 Jira에 게시할 수 있도록 했습니다.", "agp-note"),
    ("Agent Platform", "에이전트 PoC · 실행 관측", "실행 도중 사용자의 승인을 기다리는 에이전트가 세션을 복구하고 작업을 재개하도록 구현했습니다. OpenTelemetry로 같은 요청에서 발생한 모델 호출과 도구 실행을 연결해 추적했습니다.", "dainos"),
]):
    y = 217+i*94
    entry(y, name, role, "2026")
    paragraph(y+24, body)
    label(L, y+61, "프로젝트 보기  ↗", 10, BLUE, True, link=WEB+"#project/"+slug)
heading(509, "GDGoC 고려대학교")
for i, (name, role, date, body) in enumerate([
    ("NE:XT Rendi", "백엔드 개발 · NE:XT CONTEST 팀 금상", "2025.03 - 2025.05", "WebSocket으로 전달받은 음성을 텍스트로 변환하고 AI 코칭을 돌려주는 백엔드를 개발했습니다. Docker Compose로 백엔드와 AI 서버를 구성하고 GCP에 배포했습니다."),
    ("호랑이사진관", "백엔드 · 프론트엔드", "2024.03 - 2024.09", "AI 프로필 생성 요청을 NestJS에서 받고 RabbitMQ로 이미지 작업을 전달했습니다. 사용자가 사진을 올리고 결과를 확인하는 화면 연동과 인증·배포에도 참여했습니다."),
    ("GDG KU Website", "풀스택 개발 · 운영진", "", "회원 활동과 행사 일정을 관리하는 커뮤니티 웹사이트를 개발했습니다. 운영진으로 AWS·GCP 인프라 실습과 AI 세미나를 기획하고 진행했습니다."),
]):
    y = 548+i*73
    entry(y, name, role, date)
    paragraph(y+22, body)
label(L, 758, "대학 프로젝트와 활동 보기  ↗", 11, BLUE, True, link=WEB+"#campus")
doc.showPage()
doc.save()
