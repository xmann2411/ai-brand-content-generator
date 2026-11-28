"""Phase 2: crawls the brand website (BASE, start URLs in queue, /hr/ path filter, SKIP).

Saves crawl/html/, crawl/txt/ and crawl/pages.json. Run from the project root:
    python crawl/scripts/crawl.py
"""
import re, os, json, time, urllib.request, urllib.parse
from html.parser import HTMLParser

BASE = "https://www.didaboza.hr"
OUT = os.path.join(os.getcwd(), "crawl")
os.makedirs(os.path.join(OUT, "html"), exist_ok=True)
os.makedirs(os.path.join(OUT, "txt"), exist_ok=True)

SKIP = ("/webshop/kosarica", "/webshop/registracija", "/zaboravili-ste-zaporku", "/kolacici-cookies")


class Extract(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links, self.imgs, self.text = [], [], []
        self.skip = 0
        self.title = ""
        self._in_title = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ("script", "style", "noscript"):
            self.skip += 1
        if tag == "title":
            self._in_title = True
        if tag == "a" and a.get("href"):
            self.links.append(a["href"])
        if tag == "img":
            self.imgs.append((a.get("src") or a.get("data-src"), a.get("alt", "")))
        if tag in ("p", "br", "div", "li", "h1", "h2", "h3", "h4", "tr", "section", "article"):
            self.text.append("\n")
        if tag in ("h1", "h2", "h3", "h4"):
            self.text.append("#" * int(tag[1]) + " ")
        if tag == "li":
            self.text.append("- ")

    def handle_endtag(self, tag):
        if tag in ("script", "style", "noscript"):
            self.skip -= 1
        if tag == "title":
            self._in_title = False

    def handle_data(self, d):
        if self._in_title:
            self.title += d
        if not self.skip:
            self.text.append(d)


def norm(href):
    if not href or href.startswith(("javascript", "mailto", "tel", "#")):
        return None
    u = urllib.parse.urljoin(BASE + "/", href).split("#")[0].split("?")[0]
    p = urllib.parse.urlparse(u)
    if p.netloc not in ("www.didaboza.hr", "didaboza.hr"):
        return None
    if not p.path.startswith("/hr/") or re.search(r"\.(pdf|jpg|png|svg|css|js)$", p.path, re.I):
        return None
    if any(s in p.path for s in SKIP):
        return None
    return BASE + p.path


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (research crawl)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "replace")


queue = [BASE + "/hr/naslovna/", BASE + "/hr/o-dida-bozi/prica-o-dida-bozi/"]
seen, pages = set(), {}
while queue and len(seen) < 250:
    url = queue.pop(0)
    if url in seen:
        continue
    seen.add(url)
    try:
        html = fetch(url)
    except Exception as e:
        pages[url] = {"error": str(e)}
        continue
    ex = Extract()
    ex.feed(html)
    txt = re.sub(r"[ \t\r\f\v]+", " ", "".join(ex.text))
    txt = re.sub(r"\n\s*\n+", "\n\n", txt).strip()
    slug = "%03d" % len(pages)
    open(os.path.join(OUT, "html", slug + ".html"), "w", encoding="utf-8").write(html)
    open(os.path.join(OUT, "txt", slug + ".txt"), "w", encoding="utf-8").write(url + "\n" + ex.title.strip() + "\n\n" + txt)
    pages[url] = {"title": ex.title.strip(), "slug": slug, "imgs": ex.imgs}
    for h in ex.links:
        n = norm(h)
        if n and n not in seen:
            queue.append(n)
    time.sleep(0.3)

json.dump(pages, open(os.path.join(OUT, "pages.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(pages), "pages")
