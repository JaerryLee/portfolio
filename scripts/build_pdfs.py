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


def web_button(x, y, title, url, *, right=False, color=BLUE):
    text = title + "  ↗"
    width = pdfmetrics.stringWidth(text, "Bold", 11.3) + 24
    left = x - width if right else x
    bottom = H - y - 10
    doc.saveState()
    doc.setLineWidth(0.8)
    doc.setStrokeColor(HexColor(color))
    doc.roundRect(left, bottom, width, 28, 6)
    label(left + 12, y, text, 11.3, color, bold=True)
    doc.linkURL(url, (left, bottom, left + width, bottom + 28), thickness=0)
    doc.restoreState()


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
    ink, body, muted = "#171a20", "#24272d", "#49515c"
    left, right = L + 6, R - 6

    def heading(y, title):
        end = label(left, y, title, 17, ink, bold=True)
        doc.setStrokeColor(HexColor("#aeb5be"))
        doc.setLineWidth(0.65)
        doc.line(end + 13, H - y + 6, right, H - y + 6)

    def entry(y, title, role, dates):
        end = label(left, y, title, 14.5, ink, bold=True)
        if role:
            end = label(end + 12, y, role, 11.8, body, medium=True)
        assert end + 14 < right - pdfmetrics.stringWidth(dates, "Regular", 11.3)
        label(right, y, dates, 11.3, muted, right=True)

    def bullets(y, *sentences, link=None):
        for i, sentence in enumerate(sentences):
            label(left, y + i * 20, "•", 11, muted)
            end = label(left + 13, y + i * 20, sentence, 12.4, body, link=link)
            assert end <= right, sentence
        return y + (len(sentences) - 1) * 20

    def project(y, slug, scope, *sentences):
        end = label(left, y, scope, 12.8, ink, bold=True)
        label(end + 10, y, PROJECTS[slug], 12, muted, link=WEB + "#project/" + slug)
        return bullets(y + 21, *sentences)

    end = label(left, 64, "이정재", 28, ink, bold=True)
    label(end + 16, 63, "백엔드·AI 엔지니어", 16, body, medium=True)
    web_button(right, 60, "웹 포트폴리오 보기", WEB, right=True, color=body)
    x = label(left, 91, MAIL, 11.6, muted, link="mailto:" + MAIL)
    x = label(x + 13, 91, "·", 12, muted) + 13
    label(x, 91, "github.com/JaerryLee", 11.6, muted, link="https://github.com/JaerryLee")
    # Keep the address legible on paper, too.
    label(right, 91, "jaerrylee.github.io/portfolio/", 11.6, muted, right=True, link=WEB)

    heading(130, "경력")
    entry(161, "NC AI", "AI Platform Engineer  ·  Agent Platform Team  ·  계약직", "2026.02 - 2026.11")
    y = project(
        190, "agp-wiki", "문서 수집 및 출처 검증",
        "문서별 처리 이력을 바탕으로 중단된 지점부터 수집을 재개하는 기능을 구현했습니다.",
        "AI가 인용한 문장과 날짜를 원문과 대조해 근거를 확인할 수 없는 링크만 제외했습니다.",
    )
    y = project(
        y + 29, "vaetki", "AI 배너 서비스 백엔드 개발",
        "FastAPI로 배너 생성·편집 API를 개발하고 Celery로 이미지 생성을 비동기 처리했습니다.",
        "시안 저장과 썸네일 생성 상태를 따로 기록해 실패한 단계만 재시도할 수 있게 했습니다.",
        "Jenkins와 Argo CD로 개발 환경과 릴리스 후보 환경의 배포를 자동화했습니다.",
    )
    y = project(
        y + 29, "agp-note", "사내 회의록 앱 단독 개발",
        "Rust로 음성 처리 기능을 구현하고 Whisper 등 오픈소스 음성 인식 모델을 비교했습니다.",
        "회의 요약에서 원래 발언을 확인한 뒤 Jira에 업무를 등록할 수 있도록 했습니다.",
    )

    entry(y + 37, "LG CNS", "클라우드 아키텍처 인턴", "2023.06 - 2023.08")
    y = bullets(
        y + 62,
        "모의 프로젝트에서 Terraform으로 인프라 구성을 자동화했습니다.",
        "AWS DMS로 데이터를 이전하는 실습에서 원본과 복제본이 일치하는지 검증했습니다.",
    )

    y += 43
    heading(y, "기술 스택")
    y += 31
    for area, technologies in [
        ("언어·백엔드", ("Python", "Rust", "FastAPI", "Celery")),
        ("LLM·에이전트", ("LangChain", "LangGraph", "LiteLLM", "MCP")),
        ("데이터·메시징", ("PostgreSQL (pgvector)", "MongoDB", "Redis", "NATS")),
        ("인프라·운영", ("AWS", "Docker", "Kubernetes", "OpenTelemetry")),
    ]:
        label(left, y, area, 12.2, ink, medium=True)
        label(left + 100, y, "  ·  ".join(technologies), 12.4, body)
        y += 22

    y += 21
    heading(y, "학력 · 활동 · 자격")
    entry(y + 32, "고려대학교", "수학과 학사 · 소프트웨어벤처 융합전공", "2019.03 - 2025.08")
    entry(y + 67, "GDGoC 고려대학교", "백엔드·AI 운영진", "2022년 하반기 - 2025.08")
    y = bullets(
        y + 91,
        "실시간 음성 코칭 서비스 Rendi의 백엔드를 개발해 NE:XT CONTEST에서 금상을 받았습니다.",
        link=WEB + "#campus",
    )
    assert y + 38 < H - 45, "Resume exceeds the bottom margin"
    entry(y + 38, "AWS Certified AI Practitioner", None, "2026.09 취득")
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
    web_button(L, 754, "웹에서 자기소개서 읽기", WEB + "#about")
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
