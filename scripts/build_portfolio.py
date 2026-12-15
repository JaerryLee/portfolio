"""Export the built Korean portfolio as one scrollable PDF page per web view."""
import argparse
from io import BytesIO
from pathlib import Path
from urllib.parse import unquote, urlsplit

from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter
from pypdf.annotations import Link
from pypdf.generic import ArrayObject, Fit, FloatObject, NameObject, NullObject, TextStringObject

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
OUTPUT = ROOT / "public/downloads/portfolio.pdf"
WEB = "https://jaerrylee.github.io/portfolio/"
# Keep in-document navigation distinct from buttons opening the same routes online.
INTERNAL = WEB + "index.html"
WIDTH, HEIGHT = 1280, 960
PT = 72 / 96


def serve_dist(route):
    """Resolve assets from the local build, never from the live site."""
    url = urlsplit(route.request.url)
    asset = unquote(url.path).removeprefix("/portfolio/")
    file = (DIST / (asset or "index.html")).resolve()
    if url.hostname == "localhost" and file.is_relative_to(DIST) and file.is_file():
        route.fulfill(path=file)
    else:
        route.abort()


def render(page):
    page.route("**/*", serve_dist)
    page.emulate_media(media="screen", reduced_motion="reduce")
    views = []
    routes = [""]
    while len(views) < len(routes):
        index = len(views)
        fragment = routes[index]
        # A distinct document per route avoids stale React state and scroll positions.
        page.goto(f"http://localhost/portfolio/?view={index}{fragment}")
        page.wait_for_selector("#root footer")
        if index == 0:
            projects = page.locator('#projects a[href^="#project/"]').evaluate_all(
                "links => links.map(a => a.hash)"
            )
            if not projects:
                raise ValueError("Missing project links. Build with GITHUB_ACTIONS=true pnpm build")
            routes.extend([*projects, "#campus", "#about"])
        elif fragment.startswith("#project/"):
            # The two case-study links must follow the order on the cover page.
            adjacent = page.locator(".case .next a").evaluate_all("links => links.map(a => a.hash)")
            expected = [routes[i] if routes[i].startswith("#project/") else "#projects"
                        for i in (index - 1, index + 1)]
            if adjacent != expected:
                raise ValueError(f"Project links on {fragment}: {adjacent}, expected {expected}")
        view = page.evaluate("""async ({base, internal}) => {
            const root = document.querySelector('#root')
            root.querySelector('.skip-link')?.remove()
            for (const d of root.querySelectorAll('details')) d.open = true
            for (const im of document.images) im.loading = 'eager'
            for (const a of root.querySelectorAll('a')) {
                const target = a.getAttribute('href')
                a.href = new URL(target, target.startsWith('#') ? internal : base).href
            }

            // The live site still offers the original downloads.
            const arrow = root.querySelector('nav a[href$="#about"] svg')
            function webButton(hash = '') {
                const a = document.createElement('a')
                a.href = base + hash
                a.append(hash === '#about' ? '웹 자기소개서' : '웹 포트폴리오', arrow.cloneNode(true))
                return a
            }
            for (const group of root.querySelectorAll('.downloads')) {
                group.replaceChildren(webButton())
                if (group.closest('.about')) group.append(webButton(location.hash))
            }
            if (root.querySelector('a[download]')) throw new Error('Unexpected download in web export')
            const back = root.querySelector('.case .back, .campus .back')
            if (back) {
                const row = document.createElement('div')
                row.style.cssText = 'display:flex; align-items:center; justify-content:space-between'
                const button = webButton(location.hash)
                button.style.cssText = 'display:inline-flex; align-items:center; gap:7px; font-size:15px; ' +
                    'font-weight:620; color:var(--blue); border:1px solid #cad5e5; border-radius:9px; ' +
                    'padding:0 14px; min-height:40px'
                back.replaceWith(row)
                row.append(back, button)
            }
            await Promise.all([...document.images].map(im => im.decode()))
            root.getBoundingClientRect()
            await document.fonts.ready
            const box = el => el.getBoundingClientRect()
            const y = el => box(el).top - box(root).top
            return {
                html: root.innerHTML, hash: location.hash,
                title: root.querySelector('.campus h1')?.textContent ?? document.title.split(' · ')[0],
                height: Math.ceil(box(root).height) + 2,
                anchors: Object.fromEntries([...root.querySelectorAll('section[id]')].map(s => [s.id, y(s)])),
                controls: [...root.querySelectorAll('summary,.demo-panel .switch')].map(el =>
                    [box(el).left, y(el), box(el).right, y(el) + box(el).height])
            }
        }""", {"base": WEB, "internal": INTERNAL})
        views.append(view)

    # Named pages retain the screen's width and each view's natural height.
    css = ["@page {margin:0}", "html {print-color-adjust:exact}",
           ".sheet {display:flow-root; position:relative; break-after:page}"]
    for i, view in enumerate(views):
        css.append(f"@page view{i} {{size:{WIDTH}px {view['height']}px}}")
    page.add_style_tag(content="\n".join(css))
    page.evaluate("""async views => {
        document.body.replaceChildren(...views.map((view, i) => {
            const sheet = document.createElement('div')
            sheet.className = 'sheet'
            sheet.style.page = 'view' + i
            sheet.innerHTML = view.html
            return sheet
        }))
        await Promise.all([...document.images].map(im => im.decode()))
        await document.fonts.ready
    }""", views)
    raw = page.pdf(width=f"{WIDTH}px", height=f"{HEIGHT}px", prefer_css_page_size=True,
                   print_background=True, tagged=True)
    return PdfWriter(clone_from=BytesIO(raw)), views


def navigation(pdf, views):
    if len(pdf.pages) != len(views):
        raise ValueError("Unexpected page breaks in the web export")
    pdf.add_metadata({"/Author": "이정재 (Jungjae Lee)", "/Title": "이정재 · 이력서 및 포트폴리오",
                      "/Subject": "AI / Backend Engineer", "/Creator": WEB})
    pdf.page_layout = "/OneColumn"
    pdf.page_mode = "/UseNone"
    pdf.create_viewer_preferences()
    pdf.viewer_preferences.display_doctitle = True
    pages = {v["hash"]: i for i, v in enumerate(views)}
    anchors = views[0]["anchors"]

    def top(i, y=0):
        return FloatObject(float(pdf.pages[i].mediabox.height) - PT * max(0, y))

    pdf.root_object[NameObject("/OpenAction")] = ArrayObject([
        pdf.pages[0].indirect_reference, NameObject("/FitH"), top(0)
    ])
    for i, (sheet, view) in enumerate(zip(pdf.pages, views)):
        if abs(float(sheet.mediabox.height) - PT * view["height"]) > 1:
            raise ValueError(f"Unexpected page height for {view['title']}")
        for ref in sheet.get("/Annots", []):
            link = ref.get_object()
            uri = link.get("/A", {}).get("/URI", "")
            if not uri.startswith(INTERNAL + "#"):
                continue
            key = uri[len(INTERNAL):]
            y = 0
            if key == "#top":
                # Footer returns to the current view. The header links home.
                footer = link["/Rect"][3] < top(i) / 2
                if not i and not footer:
                    link["/A"][NameObject("/URI")] = TextStringObject(WEB)
                    continue
                target = i if footer else 0
            elif key[1:] in anchors:
                target, y = 0, anchors[key[1:]] - 28
            else:
                target = pages[key]
            del link["/A"]
            link[NameObject("/Dest")] = ArrayObject([
                pdf.pages[target].indirect_reference, NameObject("/XYZ"),
                FloatObject(0), top(target, y), NullObject()
            ])
        for left, y1, right, y2 in view["controls"]:
            url = WEB + (view["hash"] or "#experience")
            pdf.add_annotation(i, Link(rect=(PT * left, top(i, y2), PT * right, top(i, y1)), url=url))
        title = view["title"] if i else "이정재 · AI / Backend Engineer"
        item = pdf.add_outline_item(title, i, fit=Fit.xyz(0, top(i), None))
        if not i:
            for key, name in [("projects", "프로젝트 목록"), ("experience", "경력 및 학력")]:
                pdf.add_outline_item(name, 0, parent=item, fit=Fit.xyz(0, top(0, anchors[key] - 28), None))


def export(output, channel):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel=channel)
        try:
            pdf, views = render(browser.new_page(viewport={"width": WIDTH, "height": HEIGHT}))
        finally:
            browser.close()
    navigation(pdf, views)
    result = BytesIO()
    pdf.write(result)
    for page, view in zip(PdfReader(result, strict=True).pages, views):
        text = "".join(page.extract_text().split())
        if view["title"].replace(" ", "") not in text:
            raise ValueError(f"Missing text on {view['title']}")
        urls = [a.get_object().get("/A", {}).get("/URI", "") for a in page.get("/Annots", [])]
        if WEB + view["hash"] not in urls or "웹" not in text:
            raise ValueError(f"Missing live page link on {view['title']}")
        if any(urlsplit(url).path.lower().endswith(".pdf") for url in urls):
            raise ValueError(f"Unexpected PDF download on {view['title']}")
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_bytes(result.getvalue())


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=OUTPUT)
    parser.add_argument("--channel", help="Use an installed browser, e.g. chrome")
    args = parser.parse_args()
    export(args.output, args.channel)
