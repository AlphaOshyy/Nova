from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlparse

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.anchors = []
        self.assets = []
    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if "id" in d:
            assert d["id"] not in self.ids, ("Duplicate ID", d["id"])
            self.ids.add(d["id"])
        for key in ("href", "src", "data-art"):
            value = d.get(key, "")
            if not value:
                continue
            if value.startswith("#"):
                self.anchors.append(value[1:])
            elif not urlparse(value).scheme and not value.startswith("//"):
                self.assets.append(unquote(urlparse(value).path))
for filename in ("index.html", "artist.html"):
    source = Path(filename).read_text()
    page = Page()
    page.feed(source)
    for anchor in page.anchors:
        assert anchor in page.ids, (filename, "Broken anchor", anchor)
    for asset in page.assets:
        assert Path(asset).is_file(), (filename, "Missing file", asset)
    assert "kyan family" not in source.lower()
    print(filename, "passed")
