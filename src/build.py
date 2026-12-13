"""Builds ../index.html from the parts in this folder:  python3 src/build.py"""
from pathlib import Path
here = Path(__file__).parent
css = (here/'base.css').read_text() + (here/'extra.css').read_text()
html = (here/'head.html').read_text().replace('/*CSS*/', css)
html += ''.join((here/f).read_text() for f in ['a1.js','a2.js','b1.js','b2.js','c1.js','more.js','app.js','games.js','boot.js'])
(here.parent/'index.html').write_text(html)
print('index.html built')
