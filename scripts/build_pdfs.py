"""Build the two Korean text documents. The website export has its own renderer."""
import argparse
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

for weight in ("Regular", "Medium", "Bold"):
    src = ROOT / f"node_modules/pretendard/dist/web/static/woff/Pretendard-{weight}.woff"
    buf = BytesIO()
    font = WebFont(src)
    font.flavor = None
    font.save(buf)
    buf.seek(0)
    pdfmetrics.registerFont(TTFont(weight, buf))


def document(name, title):
    pdf = Canvas(str(OUT / f"{name}.pdf"), pagesize=A4, lang="ko-KR", invariant=True)
    pdf.setTitle(f"이정재 | {title}")
    pdf.setAuthor("Jungjae Lee")
    pdf.setCreator("Jungjae Lee")
    pdf.setSubject("AI / Backend Engineer")
    return pdf


def label(x, y, value, size=11, color=TEXT, bold=False, right=False, link=None, *, medium=False):
    weight = "Bold" if bold else "Medium" if medium else "Regular"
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


def resume():
    global doc
    doc = document("resume", "이력서")

    def section(y, title):
        label(L, y, title, 16.5, INK, True)
        rule(y + 10, "#aab9cd")

    def entry(y, title, role, dates):
        end = label(L, y, title, 13.5, INK, True)
        end = label(end + 12, y, role, 11.3, TEXT, medium=True)
        assert end + 12 < R - pdfmetrics.stringWidth(dates, "Regular", 10.8)
        label(R, y, dates, 10.8, MUTED, right=True)

    def project(y, slug, first, second):
        label(L, y, PROJECTS[slug], 12.2, BLUE, True, link=WEB + "#project/" + slug)
        label(L, y + 19, first, 11.5)
        label(L, y + 37, second, 11.5)

    # Keep the address visible when the document is printed.
    label(L, 66, "이정재", 32, INK, True)
    label(L, 91, "AI / Backend Engineer", 15.5, BLUE, True)
    label(R, 49, MAIL, 11.3, TEXT, right=True, link="mailto:" + MAIL)
    label(R, 70, "jaerrylee.github.io/portfolio/", 11.3, BLUE, right=True, link=WEB, medium=True)
    x = R
    for title, url in reversed([
        ("GitHub", "https://github.com/JaerryLee"),
        ("LinkedIn", "https://www.linkedin.com/in/jerrylee1516/"),
        ("기술 블로그", BLOG),
        ("자기소개서", WEB + "#about"),
    ]):
        label(x, 91, title, 10.6, MUTED, right=True, link=url, medium=True)
        x -= pdfmetrics.stringWidth(title, "Medium", 10.6) + 14

    label(L, 125, "NC AI에서 문서 검색 도구와 이미지 생성 서비스의 백엔드를 개발했습니다.", 12, TEXT)
    label(L, 145, "사용자가 AI 답변의 근거를 직접 확인하고, 작업이 중단돼도 이어서 진행할 수 있도록 설계합니다.", 12, TEXT)

    section(185, "경력")
    entry(222, "NC AI", "AI Platform Engineer  ·  Agent Platform Team  ·  계약직", "2026.02 – 2026.11")
    project(249, "agp-wiki",
            "문서별 처리 이력을 기록해 작업 큐가 손상돼도 중단된 지점부터 수집을 재개할 수 있게 했습니다.",
            "원문과 사본의 해시를 비교하고 인용 문장과 날짜를 대조해 검증에 실패한 링크만 제외했습니다.")
    project(311, "vaetki",
            "FastAPI로 배너 생성·편집 API를 개발하고 Celery와 Redis로 이미지 생성을 비동기 처리했습니다.",
            "썸네일 생성에 실패해도 완성된 시안을 보존하고 실패한 단계만 재시도할 수 있게 했습니다.")

    for i, (slug, detail) in enumerate([
        ("agp-note", "회의 녹음부터 요약 검토와 Jira 업무 등록까지 지원하는 앱을 혼자 개발했습니다."),
        ("dainos-finder", "계약 검토 화면과 API에서 문서 버전을 대조해 오래된 AI 판정의 반영을 막았습니다."),
        ("dainos", "DBOS로 승인 후 작업을 재개하고 OpenTelemetry로 모델과 도구 호출을 추적했습니다."),
    ]):
        y = 374 + 21 * i
        label(L, y, PROJECTS[slug], 11.3, INK, True, link=WEB + "#project/" + slug)
        paragraph(y, detail, L + 99, size=11.2, limit=1)

    entry(455, "LG CNS", "클라우드 아키텍처 인턴", "2023.06 – 2023.08")
    label(L, 476, "클라우드 아키텍처 모의 프로젝트에서 Terraform으로 인프라 구성을 자동화했습니다.", 11.5)
    label(L, 494, "AWS DMS와 RDS로 데이터베이스를 이전하는 실습에서 데이터 정합성과 모니터링 구성을 검증했습니다.", 11.5)

    section(534, "주요 기술")
    for i, (name, items) in enumerate([
        ("언어 및 프레임워크", "Python, FastAPI, TypeScript, React, Rust"),
        ("AI 및 검색", "Pydantic AI, MCP, pgvector, SQLite FTS5"),
        ("데이터 및 비동기 처리", "PostgreSQL, MongoDB, Redis, Celery, NATS, WebSocket"),
        ("인프라 및 관측", "Docker, Kubernetes, Jenkins, Helm, Argo CD, OpenTelemetry"),
    ]):
        y = 569 + 20 * i
        label(L, y, name, 11.3, INK, True)
        label(L + 130, y, items, 11.5)

    section(665, "학력 · 활동 · 자격")
    entry(700, "고려대학교", "수학과 학사 · 소프트웨어벤처 융합전공", "2019.03 – 2025.08")
    entry(731, "GDGoC 고려대학교", "Backend & AI 운영진", "2022년 하반기 – 2025.08")
    label(L, 751, "클라우드·AI 세미나를 기획하고, 음성 코칭 서비스 Rendi(NE:XT CONTEST 금상)의 백엔드를 개발했습니다.",
          11, TEXT, link=WEB + "#campus")
    entry(790, "AWS Certified AI Practitioner", "Amazon Web Services", "2026.09 취득")
    doc.showPage()
    doc.save()


def introduction():
    global doc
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


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("document", choices=("resume", "introduction", "both"), nargs="?", default="both")
    target = parser.parse_args().document
    if target in ("resume", "both"):
        resume()
    if target in ("introduction", "both"):
        introduction()
