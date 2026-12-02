#!/usr/bin/env python3
# Build [s[i|y]n[k][w]hole from src/ (its source) into synkhole/ (the built pages) of this repo, served at HOME.
# The site's root index.html only sends a visitor on to synkhole/. src/ is never published (the refill workflow leaves it out).
# It only writes files. It never commits and never pushes: publishing is Kat's, by hand.
#   python3 src/deploy.py                 every page
#   python3 src/deploy.py index.html      the piece only (about.html left as it is, e.g. while the about page is being edited)
#   python3 src/deploy.py --icon > /tmp/icon.svg && sips -s format png -z 180 180 /tmp/icon.svg --out synkhole/apple-touch-icon.png
#                                         redraws the home-screen icon after the icon changes (sips is macOS's)
# Writes synkhole/index.html (the piece), synkhole/about.html (the page about the piece, with index.html's thirst model put in at its // <thirst> line), and at the root index.html (sends a visitor
# on to synkhole/) and .nojekyll. README.md is written by hand; this only checks that it still names HOME.
# Binaries live once, in the built folder, never in src/: the about page's pictures in synkhole/doc/ (here only checked: every picture
# about.html names is there), the reservoir in synkhole/reservoir/ (stored dreams for when the spring sleeps, made by src/reservoir.py
# or by the refill; here only checked: whole, and 6 MB at most; no reservoir, nothing written: without it the basin is dry), and a link
# preview picture, synkhole/og.jpg (1200 x 630, the piece itself with its title), whose tags are added when it is there. The tab icon is
# no file: icon() below draws its SVG, inline in each page's <head>; synkhole/apple-touch-icon.png is that SVG at 180 px, full bleed.
# Vanitas Veritas is a separate piece with its own script (verse/deploy_verse.py) and its own address; nothing here writes to it.
import json, math, pathlib, re, sys

HERE = pathlib.Path(__file__).resolve().parent                # src/: the source
DEST = HERE.parent                                             # the repo, which is the site (Kat, 2026-11-17: "Yes, currents-2027")
SITE = DEST / 'synkhole'                                       # the piece inside it
HOME = 'https://kat-titter.github.io/currents-2027/synkhole/'  # the piece's public address: change it here and in the veritas forwarding pages

STEEL = '#d6e2ed'                             # the wall's steel white, (0.84, 0.885, 0.93) in index.html, on pure black
NET = 'M-2.9 35.1L2.0 49.8M56.5 57.7L42.3 63.9M65.5 29.0L65.7 44.7M56.5 57.7L57.5 49.1M65.7 44.7L57.5 49.1M36.9 -3.4L22.8 3.5M8.0 6.8L22.4 4.4M22.8 3.5L22.4 4.4M12.3 61.7L27.1 67.9M42.3 63.9L35.8 60.4M27.1 67.9L35.8 60.4M57.5 49.1L54.9 47.3M54.9 47.3L33.4 50.2M35.8 60.4L33.4 50.2M-0.5 19.7L3.2 17.6M-0.5 19.7L-1.6 33.5M3.2 17.6L11.7 22.5M11.7 22.5L11.1 33.9M-1.6 33.5L11.1 33.9M8.0 6.8L3.2 17.6M-2.9 35.1L-1.6 33.5M50.6 3.9L48.5 4.6M50.6 3.9L63.9 13.0M48.5 4.6L43.9 14.5M63.9 13.0L61.2 25.7M43.9 20.6L43.9 14.5M43.9 20.6L56.3 26.5M61.2 25.7L56.3 26.5M36.9 -3.4L48.5 4.6M23.3 6.6L43.9 14.5M22.4 4.4L23.3 6.6M65.5 29.0L61.2 25.7M50.1 38.2L56.3 26.5M40.7 37.8L50.1 38.2M40.7 37.8L40.5 23.1M40.5 23.1L43.9 20.6M54.9 47.3L50.1 38.2M12.3 61.7L11.3 53.3M33.4 50.2L32.5 48.9M32.5 48.9L11.3 53.3M11.1 33.9L15.0 36.7M2.0 49.8L9.9 51.9M15.0 36.7L9.9 51.9M9.9 51.9L11.3 53.3M11.7 22.5L23.6 21.1M23.3 6.6L24.1 20.5M23.6 21.1L24.1 20.5M40.5 23.1L37.0 23.4M24.1 20.5L37.0 23.4M21.3 35.1L32.5 48.1M21.3 35.1L22.7 32.0M22.7 32.0L32.0 32.0M32.0 32.0L37.1 40.8M37.1 40.8L32.5 48.1M32.5 48.9L32.5 48.1M15.0 36.7L21.3 35.1M23.6 21.1L22.7 32.0M37.0 23.4L32.0 32.0M40.7 37.8L37.1 40.8'   # the body's membranes: the edges of a foam of 13 cells in two rings round the hole, worked out once (a Voronoi net of jittered points) and kept as a path
def icon(bleed=False):                        # the tab icon, the body: one round foam net of white membranes round the black hole, beads on its collar, in a squircle
    beads = ''.join(f"<circle cx='{32 + 9.6*math.cos(math.tau*k/11):.1f}' cy='{32 + 9.6*math.sin(math.tau*k/11):.1f}' r='1.9'/>" for k in range(11))
    corner = '' if bleed else " rx='14'"      # full bleed for the home screen, whose corners iOS rounds itself
    return (f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64'{corner} fill='#000'/><clipPath id='b'><circle cx='32' cy='32' r='25.5'/></clipPath>"
            f"<g fill='none' stroke='{STEEL}' stroke-linecap='round'><path clip-path='url(#b)' stroke-width='3.2' d='{NET}'/><circle cx='32' cy='32' r='24.6' stroke-width='3.4'/></g>"
            f"<circle cx='32' cy='32' r='10.6' fill='#000'/><g fill='{STEEL}'>{beads}</g></svg>")
ICON = ('<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,' + icon().replace('#', '%23').replace('<', '%3C').replace('>', '%3E') + '">\n'
        f'<link rel="apple-touch-icon" href="{HOME}apple-touch-icon.png">\n')   # that SVG at 180 px, drawn by the --icon recipe at the top

def reservoir():                                          # the stored dreams: checked, never built here
    res = SITE / 'reservoir'
    if not (res / 'index.json').exists(): sys.exit(f'no reservoir in {SITE}: fill it with synkhole/reservoir.py first; nothing written')
    runs = json.loads((res / 'index.json').read_text())['runs']; total = sum(f.stat().st_size for f in res.iterdir())
    missing = [f for r in runs for f in r if not (res / f).exists()]
    if missing or total > 6_000_000: sys.exit(f'reservoir: {len(missing)} listed frames missing, {total} bytes (6,000,000 at most); nothing written')
    return f'reservoir: {len(runs)} dreams, {sum(len(r) for r in runs)} frames, {total} bytes'

def preview(html, name):                                  # what a shared link unfurls with, and the tab's icon
    title = re.search(r'<title>(.*?)</title>', html).group(1); desc = re.search(r'<meta name="description" content="([^"]*)">', html)
    tags = (f'<meta property="og:title" content="{title}">\n' + (f'<meta property="og:description" content="{desc.group(1)}">\n' if desc else '')
            + f'<meta property="og:type" content="website">\n<meta property="og:url" content="{HOME}{"" if name == "index.html" else name}">\n')
    if (SITE / 'og.jpg').exists():
        tags += (f'<meta property="og:image" content="{HOME}og.jpg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
                 f'<meta name="twitter:image" content="{HOME}og.jpg">\n<meta name="twitter:card" content="summary_large_image">\n')
    tags += ICON
    if '<meta charset="utf-8">\n' not in html: sys.exit(f'{name}: no <meta charset="utf-8"> line to put the preview tags after; nothing written')
    return html.replace('<meta charset="utf-8">\n', '<meta charset="utf-8">\n' + tags, 1)

FORWARD = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CURRENTS 2027, Kat Titterton</title>
<meta http-equiv="refresh" content="0; url=synkhole/">
<style>body{margin:0;background:#030304} a{color:#8a8d93;font:12px ui-monospace,Menlo,monospace;padding:20px;display:block}</style>
</head>
<body><a href="synkhole/">[s[i|y]n[k][w]hole</a></body>
</html>
"""

if '--icon' in sys.argv: print(icon(bleed=True)); sys.exit()
NAMES = [a for a in sys.argv[1:] if a in ('index.html', 'about.html')] or ['index.html', 'about.html']
if 'about.html' in NAMES and not (HERE / 'about.html').exists(): sys.exit('src/about.html is missing and the piece links to it; nothing written')
SITE.mkdir(parents=True, exist_ok=True)
print(reservoir())
pages = {name: (HERE / name).read_text() for name in NAMES}
for BLOCK in ('thirst', 'order'):                             # code with one home in index.html that the about page runs too: the thirst model, and the order block (the steady side beats as one)
    found = re.search(rf'^// <{BLOCK}>.*?^// </{BLOCK}>[^\n]*$', (HERE / 'index.html').read_text(), re.S | re.M)
    if not found: sys.exit(f'src/index.html has no // <{BLOCK}> ... // </{BLOCK}> block; nothing written')
    if 'about.html' in pages:                                 # it goes in at the about page's own // <BLOCK> line
        marks = re.findall(rf'^// <{BLOCK}>[^\n]*$', pages['about.html'], re.M)
        if len(marks) != 1 or f'// </{BLOCK}>' in pages['about.html']: sys.exit(f'src/about.html needs one // <{BLOCK}> line, where that block goes, and no copy of its own; nothing written')
        pages['about.html'] = pages['about.html'].replace(marks[0], found.group(0), 1)
stale = [w for w in ['sync.html?', 'dry_season.html', 'github.io/veritas/about'] if w in pages.get('about.html', '')]     # addresses the piece had under veritas on 2026-11-17
if stale: sys.exit(f'about.html still points at {", ".join(stale)}: the old addresses; nothing written')
lost = sorted({p for p in re.findall(r'\bdoc/[\w.-]+\.webp', pages.get('about.html', '')) if not (SITE / p).exists()})   # pictures live in synkhole/doc/ only
if lost: sys.exit(f'about.html names {len(lost)} pictures missing from {SITE / "doc"}: {", ".join(lost)}; nothing written')
for name, html in pages.items(): (SITE / name).write_text(preview(html, name))
(DEST / 'index.html').write_text(preview(FORWARD, 'index.html'))   # the root unfurls as the piece
(DEST / '.nojekyll').write_text('')
if HOME not in (DEST / 'README.md').read_text(): print('README.md does not name', HOME, '- update its links by hand')
print('wrote', ', '.join('synkhole/' + n for n in pages) + ', and index.html at the root of', DEST)
print('not committed, not pushed: that is done by hand in', DEST)
