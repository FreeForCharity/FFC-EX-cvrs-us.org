#!/usr/bin/env python3
"""Add the head tags the post-deploy smoke check expects to the cloned pages.

The 702 clone keeps the live WordPress <head>, which has no CSP, theme-color,
Open Graph/Twitter cards, manifest link or referrer policy. This inserts them
right after <meta charset> in every public/**/*.html page. The CSP is
deliberately permissive (the clone runs WordPress/Divi inline scripts and the
ElevenLabs voice widget); it only blocks plugins/objects and foreign <base>.
Idempotent: pages that already carry the marker are skipped.

Usage: python3 scripts/add-clone-head-meta.py [public]
"""
import html
import pathlib
import re
import sys

MARK = '<!-- ffc-clone-head-meta -->'
CSP = ("default-src 'self' https: data: blob:; "
       "script-src 'self' 'unsafe-inline' 'unsafe-eval' https: blob:; "
       "style-src 'self' 'unsafe-inline' https:; img-src 'self' data: blob: https:; "
       "font-src 'self' data: https:; media-src 'self' data: blob: https:; "
       "connect-src 'self' https: wss:; frame-src https:; worker-src 'self' blob:; "
       "object-src 'none'; base-uri 'self'")
THEME = '#000000'
SITE = 'CVRS - Construction Veterans Reducing Suicide'
DESC = 'A peer-to-peer mental health program for military veterans in construction.'


def tags(title: str, depth: int) -> str:
    t = html.escape(title or SITE, quote=True)
    prefix = '../' * depth if depth else './'
    return (
        f'{MARK}<meta http-equiv="Content-Security-Policy" content="{CSP}" />'
        f'<meta name="referrer" content="strict-origin-when-cross-origin" />'
        f'<meta name="theme-color" content="{THEME}" />'
        f'<meta property="og:title" content="{t}" />'
        f'<meta property="og:site_name" content="{SITE}" />'
        f'<meta property="og:type" content="website" />'
        f'<meta name="twitter:card" content="summary" />'
        f'<meta name="twitter:title" content="{t}" />'
        f'<link rel="manifest" href="{prefix}manifest.webmanifest" />'
    )


def main() -> int:
    root = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'public')
    changed = 0
    for f in sorted(root.rglob('*.html')):
        s = f.read_text(encoding='utf-8', errors='surrogateescape')
        if MARK in s:
            continue
        m = re.search(r'<meta\s+charset=[^>]*>', s, re.I)
        if not m:
            continue
        tm = re.search(r'<title>(.*?)</title>', s, re.I | re.S)
        title = html.unescape(tm.group(1).strip()) if tm else ''
        depth = len(f.relative_to(root).parts) - 1
        add = tags(title, depth)
        if re.search(r'property=["\']og:title', s, re.I):
            add = re.sub(r'<meta property="og:title"[^>]*/>', '', add)
        if re.search(r'name=["\']twitter:card', s, re.I):
            add = re.sub(r'<meta name="twitter:(card|title)"[^>]*/>', '', add)
        s = s[:m.end()] + '\n' + add + s[m.end():]
        f.write_text(s, encoding='utf-8', errors='surrogateescape')
        changed += 1
    print(f'add-clone-head-meta: updated {changed} page(s)')
    return 0


if __name__ == '__main__':
    sys.exit(main())
