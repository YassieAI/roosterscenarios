"""Bouwt index.html uit src/page.html, src/engine.js en data/proefrooster.json."""
from pathlib import Path
root = Path(__file__).parent
page = (root / "src/page.html").read_text()
page = page.replace("__BASE__", (root / "data/proefrooster.json").read_text())
page = page.replace("__ENGINE__", (root / "src/engine.js").read_text())
(root / "index.html").write_text(page)
print("index.html gebouwd")
