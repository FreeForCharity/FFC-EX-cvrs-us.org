#!/usr/bin/env python3
"""Put the Veterans Crisis Line and peer support bar at the top of every page.

Edit BAR below (or public/_ffc-assets/crisis-bar.css for how it looks), run this
script, and every page gets the new version. The policy and not-found pages take
their header from the home page at build time, so they follow by themselves.

The bar goes inside Divi's #top-header because the theme measures that element
to place its fixed menu and the page below it. The crisis line wording, numbers
and links are the ones published on https://www.veteranscrisisline.net/.

Usage: python3 scripts/add-crisis-bar.py [public]
"""
import pathlib
import re
import sys

START, END = '<!-- crisis-bar -->', '<!-- /crisis-bar -->'
HEADER = '<div id="top-header">'
PEER_PAGE = 'pathfinders-2/index.html'

BAR = f"""{START}<div id="crisis-bar" role="region" aria-label="Veterans Crisis Line and peer support">
<p class="crisis-bar-name"><strong>Veterans Crisis Line</strong> <span>Free, confidential, 24/7</span></p>
<ul class="crisis-bar-ways">
<li><a href="tel:988">Dial 988 then Press 1</a></li>
<li><a href="sms:838255">Text 838255</a></li>
<li><a href="https://www.veteranscrisisline.net/get-help-now/chat/" rel="noopener noreferrer">Chat online</a></li>
</ul>
<p class="crisis-bar-peer">Peer support: <a href="{{up}}{PEER_PAGE}">CVRS Pathfinders</a></p>
</div>{END}"""
CSS = '<link rel="stylesheet" id="crisis-bar-css" href="{up}_ffc-assets/crisis-bar.css" />'


def main() -> int:
    root = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'public')
    done = 0
    for f in sorted(root.rglob('*.html')):
        s = f.read_bytes().decode('utf-8', 'surrogateescape')
        if HEADER not in s:
            continue  # HTTrack redirect stubs have no header and leave at once
        up = '../' * (len(f.relative_to(root).parts) - 1) or './'
        s = re.sub(re.escape(START) + r'.*?' + re.escape(END) + r'\n?', '', s, flags=re.S)
        s = re.sub(r'<link rel="stylesheet" id="crisis-bar-css"[^>]*>\n?', '', s)
        s = s.replace(HEADER, HEADER + BAR.replace('{up}', up) + '\n', 1)
        s = s.replace('</head>', CSS.replace('{up}', up) + '\n</head>', 1)
        f.write_bytes(s.encode('utf-8', 'surrogateescape'))
        done += 1
    print(f'add-crisis-bar: {done} page(s)')
    return 0


if __name__ == '__main__':
    sys.exit(main())
