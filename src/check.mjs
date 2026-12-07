#!/usr/bin/env node
// Two checks of the piece, Node 22+, no packages: the real-time check of the page on any address (a local port, or the public one after a publish), and --thirst (the thirst model, a slow drift over the wall, solved from the piece's own code).
// node src/check.mjs --about <address of about.html>: the about page opens bare and furnishes itself on scroll, no heading runs past two lines, the lede ends at the foot of the first view on a desk with nothing cut off under it, no text sits loose outside an element, no paragraph is set one word a line, and the dial reaches the dive link and the wall.
// It loads the page in a headless Chrome, lets it pour, puts a hand in, drags, lets go, and fails (exit 1) unless:
//   the water runs, the look is the default (k 0.25, no line under the basin, the code on the drain's rim), the reservoir pours when no
//   spring answers, the drag grips, the hand's time is told on the way out, and the page logged no error.
//   On the grid (?r=grid, the bare address) it checks the fall instead: a tap goes in, a drain tap falls through to depth 1, a short pull
//   slides back, a pull to the rim climbs out, a hold grips and the rim tells its time, past 30 s alone (set by __basin.idle(s)) it floats up, two fingers go out;
//   the ways out are shown, not told (2026-12-06): no text on the wall; a glint (a body's bead ring held above a swell's top) and the corner door are lit, the about word is unseen and still a key's to find; the glint goes as you enter a copy
//   and stays away; inside, the arc lights at the let-go line after six seconds or after a first pull let go short; floated out, the corner door is still lit; a pull to 0.60 of the way to the rim slides back and one to 0.70 gets out; the surface button is hidden on the wall, takes a key's focus inside, and a click, Enter or Space on it goes out;
//   a fall is drawn in one pass that matches the copies drawn one by one (under 0.01% of pixels apart, held at four points of a drain fall); a fall held at the singularity and either side of it is never dark (over 0.05 of the frame lit); the look is one all the way in (the body in soft light before the point, after it, inside, and through a drain); inside a copy the picture never leans (no scale on a stumbling clock);
//   the water is worked out only where a dot shows it, and the picture is the same as with it worked out everywhere (one wall frame and one frame held part of the way down a fall, each drawn both ways: within 1 grey level of 255);
//   then the hearts, run 30 minutes ahead: all 48 still beating, neighbours both in step (over 0.55 of pairs) and out of it (under 0.3) at some time;
//   then the way to the about page, the last heart: at rest and under a hand nothing on the wall bends or dims and no melt is under way; Enter on the unseen about link puts the bodies out one by one as a field of dots comes up (no lens; the count of lit bodies only falls, to 1; the one that stays keeps all its light) and reaches about.html, which opens on that body where it stood (within a pixel, at its size) and then grows it to the page's own size and place; so does a tap in the bottom right corner. In the stone (?sink) there is no way out: a tap there leaves the page where it is. Escape part of the way turns the melt round and stays on the page; asked for less motion, Enter goes straight there; the about page's own link home brings the wall's bodies up together out of its field.
//   On the one basin (?r=off) the link is plain: Enter on it opens about.html.
//   1. a headless Chrome:  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --remote-debugging-port=9396 \
//        --user-data-dir=<a temp folder> --window-size=960,720 --hide-scrollbars --enable-gpu --use-angle=metal --ignore-gpu-blocklist about:blank
//   2. node src/check.mjs http://127.0.0.1:8806/            the spring's water if it is awake, else the reservoir
//      node src/check.mjs "http://127.0.0.1:8806/?spring=nofeed/"     no spring: the reservoir must pour
//      node src/check.mjs "http://127.0.0.1:8806/?r=off"         the one basin: the hand in the water and the rim's lost time
//   CHECK_PORT=<port> picks another Chrome; a second argument writes a PNG of the page after the hand has left.
//   node src/check.mjs --thirst [address of synkhole/]     the thirst model instead. With no browser it runs index.html's thirst block (// <thirst> ... </thirst>,
//      which deploy.py also puts in the about page) and solves the drift over two hours on both layouts: 3/4 of the wall wet, no copy over half dry, two thirds of the
//      copies plainly lit, every copy taking its turn. It fails while the about page still tells the daily clock the piece ran before, and names the places.
//      With an address and the Chrome it also loads ?day=0.1 to 0.9 and needs the live page to agree (__basin.thirst.wet at 3/4 or more, GL error 0, nothing logged).
import fs from 'node:fs';
const ARGS = process.argv.slice(2), THIRST = ARGS.includes('--thirst'), ABOUT = ARGS.includes('--about'), [url, png] = ARGS.filter((a) => a !== '--thirst' && a !== '--about');
const PORT = +process.env.CHECK_PORT || 9396, nap = (ms) => new Promise((r) => setTimeout(r, ms));
if (!url && !THIRST) { console.log('usage: node src/check.mjs <address> [out.png]   or   node src/check.mjs --thirst [address]   or   node src/check.mjs --about <address of about.html>'); process.exit(2); }
const fails = [], need = (ok, what) => { if (!ok) fails.push(what); };
if (THIRST) {                                                       // the drift's numbers, solved from the thirst model itself
  const read = (f) => fs.readFileSync(new URL(f, import.meta.url), 'utf8'), idx = read('index.html'), abt = read('about.html');
  const block = (idx.match(/^\/\/ <thirst>[\s\S]*?^\/\/ <\/thirst>.*$/m) || [''])[0], helpers = (idx.match(/^const kss = .*$/m) || [''])[0];   // the model, and the page's kss and kh it uses
  if (!block || !helpers) { console.log('FAIL: index.html has no // <thirst> ... // </thirst> block, or no "const kss = ..." line'); process.exit(1); }
  const { driftDry } = new Function(helpers + '\n' + block + '\nreturn { driftDry };')();
  // the drift, solved from the model itself: two hours of it, every 5 s, on both ways the 48 are laid (8 by 6, 6 by 8). It fails unless 3/4 of the wall stays wet, no copy loses more than half its dots
  // (never black), two thirds of the copies are plainly lit (under a quarter of their dots out) at every moment, and every copy takes its turn (its dryness ranges over 0.2 or more: the dark moves, it does not settle)
  const LIT = 0.25, WET_MIN = 0.75, DRY_MOST = 0.5, LIT_MIN = 32, TURN_MIN = 0.2, SPAN_S = 7200, STEP_S = 5, T0 = 1.7e9, solved = {};   // plainly lit: under a quarter of a copy's dots out; the limits (measured: wet 0.89, lit 36, turn 0.5); two hours every 5 s from an arbitrary moment
  for (const [c, rows] of [[8, 6], [6, 8]]) { let wet = 1, most = 0, lit = 48, thin = 0, n = 0; const lo = Array(48).fill(1), hi = Array(48).fill(0);
    for (let t = 0; t < SPAN_S; t += STEP_S, n++) { let sum = 0, l = 0; for (let i = 0; i < 48; i++) { const d = driftDry(i % c, Math.floor(i/c), c, rows, T0 + t); sum += d; if (d < LIT) l++; most = Math.max(most, d); lo[i] = Math.min(lo[i], d); hi[i] = Math.max(hi[i], d); }
      wet = Math.min(wet, 1 - sum/48); lit = Math.min(lit, l); thin += 48 - l; }
    const turn = Math.min(...hi.map((h, i) => h - lo[i])); solved[`${c}x${rows}`] = { minWet:+wet.toFixed(3), most:+most.toFixed(3), fewestLit:lit, thinnedOnAverage:+(thin/n).toFixed(1), leastTurn:+turn.toFixed(2) };
    need(wet >= WET_MIN, `${c}x${rows}: the wet share falls to ${wet.toFixed(3)}, under 3/4`); need(most <= DRY_MOST, `${c}x${rows}: a copy loses ${most.toFixed(2)} of its dots, over half`);
    need(lit >= LIT_MIN, `${c}x${rows}: only ${lit} of 48 copies plainly lit at some moment, under two thirds`); need(turn >= TURN_MIN, `${c}x${rows}: a copy's dryness moves only ${turn.toFixed(2)}: the dark has settled on some copies`); }
  console.log('solved  ', JSON.stringify(solved));
  // the about page must not tell the daily clock the piece ran until 29 Nov 2026: while one of these phrases stands, the page says what the piece does not do, and this check fails (the words are the author's to change)
  const OLD = ['every day, each copy runs dry', 'the dry passes over it', 'each copy dry once', 'half past eight and the thirstiest copy', 'dry, a copy is black glass'].filter((w) => abt.replace(/<!--[\s\S]*?-->/g, '').includes(w));   // the page's words, not its dated notes to itself
  // the clip's numbers live in both pages (index.html HEART_* and HSTEEL, about.html HEART): the about page's figures draw the wall from its copy, so the two must agree
  const hrt = (abt.match(/^const HEART = \{.*$/m) || [''])[0], pick = (src, re) => { const m = src.match(re); return m ? m[1].replace(/\s/g, '') : null; };
  for (const [k, name] of [['N', 'NF'], ['AN', 'AN'], ['PX', 'PX'], ['LOOP', 'LOOP'], ['BL', 'BL'], ['DIA', 'DIA'], ['FILL', 'FILL'], ['DIM', 'DIM'], ['PACE', 'PACE'], ['SLIP', 'SLIP'], ['HURRY', 'HURRY'], ['SLIP_S', 'SLIP_S'], ['PAL_S', 'PAL_S'], ['GLOW', 'GLOW'], ['SHADE', 'SHADE'], ['REST', 'REST'], ['F0', 'F0'], ['BODY', 'BODY']]) {
    const a = pick(hrt, new RegExp(`\\b${k}:([\\d.]+)`)), b = pick(idx, new RegExp(`\\bHEART_${name} = ([\\d.]+)`)); need(a !== null && a === b, `the clip's ${name}: about.html HEART.${k} is ${a}, index.html HEART_${name} is ${b}`); }
  // the soft light's numbers too (index.html SOFT_*, about.html SOFT): the about page's figures draw each body in the wall's light from its copy
  const sft = (abt.match(/^const SOFT = \{.*$/m) || [''])[0];
  for (const k of ['RISE', 'THIN', 'ROOM0', 'ROOM1', 'FILM', 'SOFT', 'CAP', 'RIP', 'KR', 'VOICE', 'GRAIN']) {
    const a = pick(sft, new RegExp(`\\b${k}:(\\[[^\\]]*\\]|[\\d.]+)`)), b = pick(idx, new RegExp(`\\bSOFT_${k} = '?(\\[[^\\]]*\\]|[\\d.]+)'?`)); need(a !== null && a === b, `the soft light's ${k}: about.html SOFT.${k} is ${a}, index.html SOFT_${k} is ${b}`); }
  { const a = pick(hrt, /STEEL:\[([^\]]+)\]/), b = pick(idx, /HSTEEL = vec3\(([^)]+)\)/); need(a !== null && a === b, `the body's steel: about.html has ${a}, index.html ${b}`); }
  need(!OLD.length, `about.html still tells the daily thirst in ${OLD.length} places the drift has made untrue: ${OLD.map((w) => `"${w}"`).join(', ')}`);
  if (!url) { console.log(fails.length ? 'FAIL: ' + fails.join('; ') : 'PASS: the drift keeps 3/4 of the wall wet, two thirds of the copies plainly lit, no copy over half dry, and every copy takes its turn'); process.exit(fails.length ? 1 : 0); }
}
const page = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl), wait = new Map(), errors = []; let id = 0;
await new Promise((r, j) => { ws.onopen = r; ws.onerror = () => j(new Error('no Chrome on port ' + PORT)); });
ws.onmessage = (m) => { const d = JSON.parse(m.data), p = wait.get(d.id);
  if (p) { wait.delete(d.id); d.error ? p.j(new Error(d.error.message)) : p.r(d.result); }
  else if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
  else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push(d.params.args.map((a) => a.value ?? a.description).join(' '));
  else if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error' && !/favicon/.test(d.params.entry.url || '')) errors.push(`${d.params.entry.text} ${d.params.entry.url || ''}`); };
const send = (method, params = {}) => new Promise((r, j) => { wait.set(++id, { r, j }); ws.send(JSON.stringify({ id, method, params })); });
const js = async (expression) => { const r = await send('Runtime.evaluate', { expression, awaitPromise:true, returnByValue:true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
if (ABOUT) {                                                        // node src/check.mjs --about <address of about.html>: the first screen is bare, and the bar comes back once you scroll
  await send('Page.enable'); await send('Runtime.enable'); await send('Page.navigate', { url }); await nap(4000);
  const look = () => js(`JSON.stringify({ bare:document.body.classList.contains('at-top'), bar:+getComputedStyle(document.querySelector('.bar')).opacity, clock:+getComputedStyle(document.getElementById('lost')).opacity, cue:document.querySelector('.hero .cue').textContent.length, wide:document.documentElement.scrollWidth - innerWidth })`).then(JSON.parse);
  const top = await look(); await js('scrollTo(0, innerHeight), 1'); await nap(2500); const down = await look();
  console.log('about   ', JSON.stringify({ top, down }));
  need(top.bare && top.bar === 0 && top.clock === 0, `the first screen is not bare: bar ${top.bar}, clock ${top.clock}`);
  need(!down.bare && down.bar === 1 && down.clock === 1, `a screen down, the bar or the clock has not come back: bar ${down.bar}, clock ${down.clock}`);
  need(top.cue === 0 && top.wide <= 0, `the first screen carries a line of text under the title (${top.cue} characters; it shows, it does not tell), or the page is ${top.wide} px wider than the window`);
  // no stray text on the page: words straight in <body> are a note to self that slipped out of a comment (2026-12-02: a comment closed early and the build notes printed above the title, on screen and in the PDF)
  const stray = await js(`[...document.querySelectorAll('body, main, section')].flatMap((e) => [...e.childNodes]).filter((n) => n.nodeType === 3 && n.textContent.trim()).map((n) => n.textContent.trim().slice(0, 60)).join(' | ')`);
  need(!stray, `text sits loose in <body>, <main> or a <section>, outside every element (a comment closed early?): "${stray}"`);
  // no heading runs past two lines, on a desk or a phone. A heading: the title, a section's kick, a step's h3, a .say line.
  // Lines are counted from the boxes the text is set in: a box that starts below the bottom of the line before it begins a new line (a raised note mark does not).
  const NLINES = `((e) => { const r = document.createRange(); r.selectNodeContents(e);
    const b = [...r.getClientRects()].filter((q) => q.width > 1 && q.height > 1).sort((x, y) => x.top - y.top); let n = 0, foot = -1e9;
    for (const q of b) { if (q.top > foot - 0.35*q.height) n++; foot = Math.max(foot, q.bottom); } return n; })`;   // one line counter for the heading and paragraph checks
  const LINES = `JSON.stringify([...document.querySelectorAll('h1, h2, h3, p.say')].map((e) => { const n = ${NLINES}(e);
    return [n, e.tagName.toLowerCase() + (e.className ? '.' + e.className.split(' ')[0] : ''), e.textContent.trim().replace(/\\s+/g, ' ').slice(0, 60)]; }))`;
  const long = {};
  const SIZES = [[1280, 800], [1920, 1080], [375, 812]];   // the --about widths, named once: the loop and the PASS line both read them
  for (const [w, h] of SIZES) { await send('Emulation.setDeviceMetricsOverride', { width:w, height:h, deviceScaleFactor:1, mobile:w < 600 }); await nap(1200);
    const all = JSON.parse(await js(LINES)); long[w] = all.filter((x) => x[0] > 2); if (process.env.HEADINGS) console.log(w, JSON.stringify(all));
    need(all.length >= 8, `only ${all.length} headings found at ${w} px: the heading check is reading the wrong page`);
    // a big line breaks between its phrases, never inside one, on a desk: each phrase (.phrase) of the lede and the .say lines sits on one line, and a line that wraps ends each row on a phrase's last word.
    // (on a phone a phrase can be wider than the column, and the line wraps as plain text.) And a heading at rest is its number and its word: no ring, no label that repeats the word
    if (w > 960) { const br = JSON.parse(await js(`JSON.stringify([...new Set([...document.querySelectorAll('.phrase')].map((e) => e.parentElement))].map((p) => [p.textContent.trim().slice(0, 40), p.classList.contains('phr'),
        [...p.querySelectorAll(':scope > .phrase')].every((e) => e.offsetHeight < 1.6*parseFloat(getComputedStyle(e).lineHeight))]))`));
      need(br.length >= 6, `only ${br.length} lines carry phrases at ${w} px: the phrase check is reading the wrong page`);
      for (const [t, on, whole] of br) need(on && whole, `at ${w} px a line breaks inside a phrase: "${t}"`); }
    const kicks = JSON.parse(await js(`JSON.stringify([...document.querySelectorAll('.kick')].map((k) => [k.textContent.trim().slice(0, 24), k.querySelectorAll('.ring, .alt .one').length, [...k.querySelectorAll('.alt > span')].filter((e) => +getComputedStyle(e).opacity > 0).length]))`));
    for (const [t, extra, shown] of kicks) need(!extra && !shown, `at ${w} px the heading "${t}" shows more than its number and its word at rest`);   // six screens since 2026-12-02: the title, six kicks, the .say lines
    // every passage easy to read (the text spacing was hard to read in places): running text 16 px or more on a leading of 1.4 or more, 38 to 78 letters a line on a desk (mono, 0.6 em a letter);
    // labels, notes and table cells 12 px or more on 1.35; no negative tracking on text that runs two lines or more. Print-only figures and the shut glossary are skipped
    const read = JSON.parse(await js(`JSON.stringify([...document.querySelectorAll('main p, main li, main td, main th, main dd, main figcaption, main .note, main caption, .mk span')].filter((e) => e.checkVisibility() && !e.closest('.po, .gloss') && e.textContent.trim()).map((e) => {
      const cs = getComputedStyle(e), fs = parseFloat(cs.fontSize), lh = cs.lineHeight === 'normal' ? 1.2 : parseFloat(cs.lineHeight)/fs, r = e.getBoundingClientRect(), ls = parseFloat(cs.letterSpacing) || 0;
      return { t:e.textContent.trim().slice(0, 40), fs, lh, ch:r.width/(0.6*fs + ls), lines:Math.round(r.height/(lh*fs)), ls, run:e.tagName === 'P' && !/\\b(say|mono|pull|label|homecue|dive-r|quiet)\\b/.test(e.className) && !e.closest('.verse, .colo, .mk, .note') }; }))`));
    for (const q of read) { if (q.fs < 12 || (q.lh < 1.35 && q.fs < 24)) need(false, `at ${w} px "${q.t}" is set ${q.fs.toFixed(1)} px on ${q.lh.toFixed(2)}`);
      if (q.ls < -0.2 && q.lines >= 2) need(false, `at ${w} px "${q.t}" runs ${q.lines} lines with negative tracking (${q.ls} px)`);
      if (q.run && (q.fs < 16 || q.lh < 1.4 || (w > 960 && q.lines >= 2 && (q.ch < 38 || q.ch > 78)))) need(false, `at ${w} px the passage "${q.t}" is ${q.fs.toFixed(1)} px on ${q.lh.toFixed(2)}, ${Math.round(q.ch)} letters a line`); }
    for (const [n, tag, text] of long[w]) need(false, `at ${w} px a heading runs to ${n} lines: ${tag} "${text}"`);
    // no paragraph squeezed into a sliver: one of 8 words or more set on as many lines as 6 in 10 of its words reads one word a line (2026-12-02: the phone's verse sat in a 0 px grid column, 15 words on 15 lines; the print-only figures (.po, parked off screen) are skipped)
    const thin = JSON.parse(await js(`JSON.stringify([...document.querySelectorAll('p, li, .verse span')].filter((e) => e.checkVisibility() && !e.closest('.po')).map((e) => [e.textContent.trim().split(/\\s+/).length, ${NLINES}(e),
      Math.round(e.getBoundingClientRect().width), e.textContent.trim().slice(0, 40)]).filter(([n, lines]) => n >= 8 && lines >= 0.6*n))`));
    for (const [n, lines, px, text] of thin.slice(0, 3)) need(false, `at ${w} px a paragraph of ${n} words runs to ${lines} lines (${px} px wide): "${text}"`);
    // on a desk the first view is the title, the heart and the lede at its foot: the lede ends between 0.8 and 0.95 of the window (2026-12-02: a margin summed from the hero's sizes put it there, and a min-height summed the same way had drifted)
    if (w > 960) { const foot = await js(`scrollTo(0, 0), (() => { const r = document.createRange(); r.selectNodeContents(document.querySelector('.thesis p')); return (Math.max(...[...r.getClientRects()].map((q) => q.bottom)) + scrollY)/innerHeight; })()`);   // the lede's last line of text, not its box: the box keeps the foot of the view to itself (min-height) so nothing follows it there need(foot > 0.8 && foot < 0.95, `at ${w} px the lede ends at ${foot.toFixed(2)} of the first view, not between 0.8 and 0.95`);
      // and nothing else straggles in under it, cut by the window's foot: the second paragraph and the sink start below the fold
      const under = JSON.parse(await js(`scrollTo(0, 0), JSON.stringify(['.thesis.scr1 .verse > p:nth-child(2)', '.thesis.scr1 .p1fill', '.thesis.scr1 .side1'].map((q) => [q, Math.round(document.querySelector(q).getBoundingClientRect().top + scrollY - innerHeight)]))`));   // + scrollY: the page scrolls smoothly, so scrollTo has not landed yet
      for (const [q, d] of under) need(d >= 0, `at ${w} px ${q} starts ${-d} px above the fold: it shows cut off in the first view`); } }
  await send('Emulation.clearDeviceMetricsOverride');
  // the counting starts at 1 wherever the reader sees it (2026-12-02: screen 01 had no number, so the first a reader met was 02): each screen's label carries its own number, 01, 02, ... in order; the contents list the same screens; the bar's count ends on their total
  const num = JSON.parse(await js(`JSON.stringify({ secs:[...document.querySelectorAll('section[data-n]')].map((s) => [s.dataset.n, (s.querySelector('.kick > .mono') || {}).textContent || null]),
    toc:[...document.querySelectorAll('.toc .n')].map((e) => e.textContent), count:document.getElementById('count').textContent })`));
  const want = num.secs.map((_, i) => String(i + 1).padStart(2, '0'));
  need(num.secs.every(([n, k], i) => n === want[i] && k === want[i]), `the screens' numbers do not run 01, 02, ... with a label on each: ${JSON.stringify(num.secs)}`);
  need(JSON.stringify(num.toc) === JSON.stringify(want), `the contents number ${JSON.stringify(num.toc)}, the screens ${JSON.stringify(want)}`);
  need(num.count.endsWith('/ ' + want[want.length - 1]), `the bar counts "${num.count}" for ${want.length} screens`);
  // one r for the page: the dial at 3.2 reaches the dive link, the dive label and the wall's columns
  const dial = JSON.parse(await js(`(() => { const i = document.querySelector('figure.edge .drag'); i.value = 3.2; i.dispatchEvent(new Event('input', { bubbles:true })); const a = document.querySelector('a[data-piece="home"]');
    return JSON.stringify({ href:a && a.getAttribute('href'), rv:(document.querySelector('.rv-r') || {}).textContent, cols:(document.querySelector('.wallmap .cols') || {}).textContent }); })()`));
  need(dial.href && dial.href.endsWith('?rm=3.20') && dial.rv === '3.20' && /3\.20/.test(dial.cols || ''), `the dial at 3.2 did not reach the dive link, its label and the wall's columns: ${JSON.stringify(dial)}`);
  console.log(fails.length ? 'FAIL: ' + fails.join('; ') : 'PASS: the dial reaches the dive link and the wall; the about page opens bare and furnishes itself on scroll; no heading runs past two lines and no paragraph is set one word a line at ' + SIZES.map(([w]) => w).join(', ') + ' px; the lede ends at the foot of the first view on a desk, and nothing under it is cut by the fold; big lines break between their phrases on a desk and a heading at rest is its number and its word; no text sits loose outside an element; the screens count from 01 with a label on each; every passage reads at its size, leading and measure'); ws.close(); process.exit(fails.length ? 1 : 0);
}
const STATE = `(() => { const b = window.__basin, q = b.kq, code = document.getElementById('code'), rim = document.querySelector('svg text'), about = document.getElementById('about');
  return { water:+b.water.toFixed(3), k:b.k, grip:+b.grip.toFixed(3), soft:+q.soft.toFixed(2), clear:+q.clear.toFixed(2), lost:q.lost, clock:+q.w.toFixed(2), seq:b.seq, prompt:b.prompt.slice(0, 40),
    res:b.res, line:getComputedStyle(code).display, rim:rim ? rim.textContent : null, rimOpacity:rim ? +rim.ownerSVGElement.style.opacity : null,
    about:about ? about.getAttribute('href') + ' ' + getComputedStyle(about).display : null, title:document.title, t:+b.t.toFixed(1) }; })()`;
const HAND = (type, u, v) => `(() => { const w = innerWidth, h = innerHeight, S = Math.min((w < 600 ? 0.94 : 0.80)*w/0.92, (w < 600 ? 0.62 : 0.74)*h/0.69);
  document.querySelector('canvas').dispatchEvent(new PointerEvent('${type}', { clientX:w/2 + (${u} - 0.5)*S, clientY:h/2 - (${v} - 0.5)*S, pointerId:1, pointerType:'mouse', bubbles:true })); })()`;
try {
  if (THIRST) {                                                     // the wall at five times of day, from the page itself
    await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
    for (const d of [0.1, 0.3, 0.5, 0.7, 0.9]) {
      await send('Page.navigate', { url:url + (url.includes('?') ? '&' : '?') + 'solo&day=' + d }); errors.length = 0; let t = null;
      for (let i = 0; i < 30 && !t; i++) { await nap(500); t = await js(`window.__basin && __basin.thirst && __basin.thirst.cols ? JSON.stringify({ ...__basin.thirst, gl:document.querySelector('canvas').getContext('webgl2').getError() }) : null`).catch(() => null); }
      t = t && JSON.parse(t); console.log('day', d, JSON.stringify(t));
      need(t && t.wet >= 0.75, `day ${d}: wet ${t && t.wet}, under 0.75`); need(t && t.gl === 0, `day ${d}: GL error ${t && t.gl}`); need(errors.length === 0, `day ${d}: ${errors.slice(0, 2).join(' | ')}`); }
    console.log(fails.length ? 'FAIL: ' + fails.join('; ') : 'PASS: the drift holds its bounds over two hours; the live page keeps 3/4 of the wall wet at five moments, GL error 0');
    ws.close(); process.exit(fails.length ? 1 : 0); }
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable'); await send('Page.navigate', { url }); errors.length = 0;   // what the page before this one logged is not this page's
  const end = Date.now() + 45000; let s = null;                     // a sleeping spring is given up on after 20 s; then the reservoir pours
  while (Date.now() < end) { await nap(1000); s = await js(`window.__basin ? ${STATE} : null`).catch(() => null); if (s && s.water > 0.9) break; }
  if (!s) throw new Error('the page never set window.__basin: ' + url);
  console.log('pouring ', JSON.stringify(s));
  need(s.water > 0.9, `water ${s.water}, not above 0.9 within 45 s`); need(s.k === 0.25, `k is ${s.k}, not 0.25`);
  need(s.line === 'none', 'the line under the basin is showing'); need(s.rim !== null, 'no line on the drain\'s rim');
  need(s.about && s.about.startsWith('about.html') && !s.about.endsWith('none'), 'no about link');
  need(/^\[s\[i\|y\]n\[k\]\[w\]hole/.test(s.title), `title is "${s.title}"`);
  if (/spring=nofeed/.test(url)) need(s.res && s.res.on && s.res.runs > 0, 'no spring, and the reservoir is not pouring');
  const handIn = (held) => { console.log('hand in ', JSON.stringify(held)); need(held.grip > 0.3, `the drag did not grip (${held.grip})`); need(held.soft > 0.3, `the water did not go soft under the hand (${held.soft})`); };
  const handOut = (out) => { console.log('hand out', JSON.stringify(out));   // both modes: the hand's time told on the rim, in a clear breath
    need(/^lost = \d\d:\d\d$/.test(out.lost) && out.rim === out.lost, `the rim does not tell the hand's time ("${out.rim}")`); need(out.clear > 0.5, `no clear breath (${out.clear})`);
    need(out.rimOpacity > 0.4, `the rim's line is not showing in the clear breath (${out.rimOpacity})`); };
  const isGrid = await js('!!(window.__basin.hearts && window.__basin.hearts.grid)');
  const WAVE_LO = 0.05, WAVE_HI = 3, WAVE_LEVEL = 0.1;                  // the wall's water: a crest at least this high, never this far from rest, the level this close to rest
  if (isGrid) {   // ?r=grid, the default: the fall's flows, by real pointer events on the canvas
    const P = (t, x, y, id) => js(`document.querySelector('canvas').dispatchEvent(new PointerEvent('${t}', { clientX:${x}, clientY:${y}, pointerId:${id || 1}, pointerType:'mouse', isPrimary:true, bubbles:true, buttons:${t === 'pointerup' ? 0 : 1} })), 1`);
    const F = () => js('JSON.stringify(window.__basin.fall)').then(JSON.parse), W = await js('innerWidth'), H = await js('innerHeight'), cx = W/2, cy = H/2;
    const until = async (test, ms) => { const end = Date.now() + ms; let f = await F(); while (!test(f) && Date.now() < end) { await nap(100); f = await F(); } return f; };   // poll the page's own state, never its timings
    const expect = async (test, ms, what) => { const f = await until(test, ms); need(test(f), `${what} (${JSON.stringify(f)})`); return f; };   // poll, and fail out loud on a timeout
    const tap = async (x, y) => { await P('pointerdown', x, y); await P('pointerup', x, y); };
    const goIn = async () => { await expect((f) => f.z === 0 && f.in === null && f.f === null, 14000, 'never back on the wall'); await tap(0.3*W, 0.3*H); await expect((f) => f.f !== null, 2000, 'a tap on the wall did not start a fall into the copy (going in must be a fall, never a zoom)'); return expect((f) => f.in !== null && f.z === 1 && f.f === null, 14000, 'a tap on the wall did not fall into the copy and arrive'); };   // going in and out are falls through the drain: wait for each to end
    const drag = async (x0, y0, x1, y1) => { await P('pointerdown', x0, y0); for (let i = 1; i <= 15; i++) { await P('pointermove', x0 + (x1 - x0)*i/15, y0 + (y1 - y0)*i/15); await nap(40); } };
    // the wall's water (index.html FS.wave, waveStep): one sheet the hearts push on. Over 3 s of beats it must rise, stay finite and bounded, and keep its level (a push that made water once
    // lifted the whole wall, second by second); then, with the hearts' pushes held off for 4 s, its waves must die down by their own drag: how rough the sheet is about its own level (the level itself sinks a little when the hearts stop and comes back over 8 s: measured with it, main passed at 0.28 of a 0.30 limit and a lower crest failed)
    const wv = await js(`(async () => { const nap = (ms) => new Promise((r) => setTimeout(r, ms)), ok = (w) => w && [w.lo, w.hi, w.mean, w.rms].every(Number.isFinite); let hi = 0, top = 0, level = 0;
      for (let i = 0; i < 12; i++) { await nap(250); const w = __basin.wave; if (!ok(w)) return { bad:w }; hi = Math.max(hi, w.hi); top = Math.max(top, w.hi, -w.lo); level = Math.max(level, Math.abs(w.mean)); }
      const rough = (w) => Math.sqrt(Math.max(0, w.rms*w.rms - w.mean*w.mean)), r0 = rough(__basin.wave), id = setInterval(() => __basin.hearts.grid.hearts.forEach((h) => { h.wv.length = 0; }), 4); await nap(4000); const w1 = __basin.wave; clearInterval(id);
      return ok(w1) ? { hi, top, level, r0:+r0.toFixed(4), r1:+rough(w1).toFixed(4) } : { bad:w1 }; })()`);
    console.log('wave    ', JSON.stringify(wv));
    need(!wv.bad, `the wall's sheet of water is not there or not finite (${JSON.stringify(wv.bad)})`);
    if (!wv.bad) { need(wv.hi > WAVE_LO && wv.top < WAVE_HI, `the wall's water does not rise under the hearts, or runs away: its highest ${wv.hi}, its furthest from rest ${wv.top} (wanted above ${WAVE_LO}, under ${WAVE_HI})`);
      need(wv.level < WAVE_LEVEL, `the wall's level drifts: ${wv.level} from rest (under ${WAVE_LEVEL} wanted: a heart moves water, it makes none)`);
      need(wv.r1 < 0.3*wv.r0, `with no heart pushing the wall's water did not die down in 4 s: ${wv.r0} to ${wv.r1}`); }
    // the water after the dots (index.html, the kNeed reorder of FS.display): one frame drawn as it is and again with the water worked out at every pixel (__basin.same). The two must be one picture
    const SAME_MAX = 1, SAME_LIT = 0.02, FALL_AT = 0.3;                 // grey levels of 255 the two frames may part by; the share of the frame that must show something, so two black frames do not pass; how far into the fall (0 to 1; the singularity begins at 0.46) the second frame is held
    const FALL_LIT = 0.05, [F1, F2] = await js('__basin.fallSpan'), FALL_HOLDS = [F1 - 0.06, F1 + 0.01, 0.5, F2 - 0.01, F2 + 0.06];   // the never-dark check below: the share of a held frame that must show something, and where the fall is held: before, just inside, at the middle of, just inside and after the singularity (the page's own F1 and F2)
    const shot = () => js('Promise.race([__basin.same(), new Promise((r) => setTimeout(() => r(null), 8000))])');   // one frame read back: how far its two drawings part, how much of it is lit, whether a fall is under way
    const same = async (what) => { const r = await shot(); console.log('same    ', what, JSON.stringify(r));
      need(r && r.worst <= SAME_MAX && r.lit > SAME_LIT, `${what}: with the water worked out only under the dots the picture is not the same as with it everywhere (${JSON.stringify(r)}; at most ${SAME_MAX} of 255 apart, more than ${SAME_LIT} of the frame lit)`); return r; };
    await same('the wall');
    // the fall never goes dark, never entirely to black: held either side of the singularity and in it (index.html F1 0.46 to F2 0.54), where no copy is large enough to draw, the far field's dots (the uFar pass) still light the frame.
    // Both kinds of fall: in from the wall, whose point drifts to the far side's drain and whose layout changes at the middle (a hold past 0.5 makes that change, as the fall would), and through the drain inside a copy
    const dark = async (what) => { for (const at of FALL_HOLDS) { await js(`__basin.fallHold(${at}), 1`); await nap(200); const r = await shot(); if (at === 0.5) console.log('dark    ', what + ', at the singularity', JSON.stringify(r));
      need(r && r.fall && r.lit > FALL_LIT, `${what}, held at ${at}, is dark: ${JSON.stringify(r)} (more than ${FALL_LIT} of the frame must show something)`); } await js('__basin.fallHold(), 1'); };
    // the way out, told quietly (index.html PULL_OUT, HINT_AFTER, .say and #surface; 2026-12-05: it was too hard to find). What the visitor sees is read from the page's own styles, what the piece holds from __basin.way
    const WAY = () => js(`(() => { const look = (id) => { const e = document.getElementById(id); if (!e) return null; const c = getComputedStyle(e); return { op:+(+c.opacity).toFixed(2), vis:c.visibility, disp:c.display, text:e.textContent.trim() }; };
      return JSON.stringify({ way:window.__basin.way || null, ask:look('ask'), hint:look('hint'), surface:look('surface'), about:look('about') }); })()`).then(JSON.parse);
    const wayUntil = async (test, ms) => { const end = Date.now() + ms; let w = await WAY(); while (!test(w) && Date.now() < end) { await nap(120); w = await WAY(); } return w; };
    const seen = (e) => !!e && e.op > 0.9 && e.vis === 'visible' && e.disp !== 'none', gone = (e) => !!e && (e.op < 0.05 || e.vis === 'hidden');
    const HINT_S = 6;                                               // index.html HINT_AFTER: seconds inside before the hint comes up by itself
    await expect((f) => f.z === 0 && f.in === null && f.f === null, 14000, 'never back on the wall');
    const lit = (w, i) => w.way && i >= 0 ? w.way.lit[i] : 0, rimAt = (th) => 0.92*Math.min(W/2/Math.max(1e-3, Math.abs(Math.cos(th))), H/2/Math.max(1e-3, Math.abs(Math.sin(th))));   // a body's light from a way shown (1 is a swell's top); the rim that way (index.html rimAt)
    const arcOn = (w) => w.way && w.way.arc.a > 0.3 && Math.abs(w.way.arc.r - w.way.out*rimAt(w.way.arc.th)) <= 2;   // the arc lit, on the let-go line
    { let w = await wayUntil((w) => lit(w, w.way.glint) > 1 && lit(w, w.way.corner) > 1, 8000); console.log('way     ', 'on the wall', JSON.stringify({ glint:w.way.glint, corner:w.way.corner, lit:[lit(w, w.way.glint), lit(w, w.way.corner)], about:w.about }));
      need(w.ask === null && w.hint === null, `the wall still tells its ways out in text (${JSON.stringify({ ask:w.ask, hint:w.hint })})`);
      need(lit(w, w.way.glint) > 1 && lit(w, w.way.corner) > 1 && w.way.glint !== w.way.corner, `the wall does not show its ways: the glint (${w.way.glint}) and the corner door (${w.way.corner}) are not both lit above a swell's top (${JSON.stringify(w.way.lit)})`);
      need(w.about && w.about.op < 0.05 && w.about.vis === 'visible' && w.about.disp !== 'none', `on the wall the about word shows, or is out of a key's reach (${JSON.stringify(w.about)})`);
      need(w.surface && w.surface.vis === 'hidden', `the surface button is not hidden on the wall (${JSON.stringify(w.surface)})`);
      const g = w.way.glint; await tap(0.3*W, 0.3*H); w = await wayUntil((w) => w.way && w.way.glint === -1 && lit(w, g) < 0.1, 4000); need(w.way && w.way.glint === -1 && lit(w, g) < 0.1, `the glint did not go on entering a copy (${JSON.stringify(w.way)})`);
      await expect((f) => f.in !== null && f.z === 1 && f.f === null, 14000, 'a tap on the wall did not fall into the copy and arrive');
      w = await wayUntil((w) => !w.way || w.way.hint || w.way.inT > HINT_S - 2, 8000); need(w.way && !w.way.hint && w.way.arc.a < 0.05, `the arc is lit ${w.way && w.way.inT} s after arriving, with no pull made (${JSON.stringify(w.way)})`);
      w = await wayUntil((w) => !w.way || w.way.hint, 6000); console.log('way     ', 'the hint by itself', JSON.stringify(w.way));
      need(w.way && w.way.hint && w.way.inT >= HINT_S && w.way.inT < HINT_S + 1.5, `left alone inside, the hint did not come up at about ${HINT_S} s (${JSON.stringify(w.way)})`);
      w = await wayUntil(arcOn, 4000); need(arcOn(w), `the arc does not light on the let-go line (${JSON.stringify(w.way && w.way.arc)})`);
      need(w.about && w.about.vis === 'hidden', `inside a copy the unseen about link is still a key's next stop (${JSON.stringify(w.about)})`);
      await js('window.__basin.idle(30.1), 1'); await expect((f) => f.z === 0 && f.in === null && f.f === null, 16000, 'floated out, never back on the wall');
      w = await wayUntil((w) => lit(w, w.way.corner) > 1, 6000); need(w.way && !w.way.found && lit(w, w.way.corner) > 1 && w.way.glint === -1, `floated out (not by your own hand), the corner door is not lit, or the glint is back (${JSON.stringify(w.way)})`); }
    await tap(0.3*W, 0.3*H); await expect((f) => f.f !== null, 2000, 'a tap on the wall did not start a fall into the copy (going in must be a fall, never a zoom)');
    // one look all the way in (2026-12-05: inside a copy was a second style, the dotted water): the body in soft light before the point, after it and inside, never giving way to the dotted water. Held just outside the fall's middle on either side
    const [FAR0, FAR1] = await js('__basin.farSpan'), bodyAt = async (at) => { await js(`__basin.fallHold(${at}), 1`); await nap(120); return (await F()).body; };
    const bodyNear = await bodyAt(FAR0 - 0.02);
    await dark('the fall in from the wall');
    { const bodyFar = await bodyAt(FAR1 + 0.02); await js('__basin.fallHold(), 1'); console.log('look    ', 'in from the wall: the body showing before the point, after it', bodyNear, bodyFar);
      need(bodyNear === 1 && bodyFar === 1, `falling in from the wall, the body does not show all the way: ${bodyNear} of it at ${FAR0 - 0.02}, ${bodyFar} at ${FAR1 + 0.02}`); }
    let f = await expect((f) => f.in !== null && f.z === 1 && f.f === null, 14000, 'a tap on the wall did not fall into the copy and arrive');
    await tap(cx, cy); await expect((f) => f.f !== null, 2000, 'a tap on the drain did not start a fall');
    await js(`__basin.fallHold(${FALL_AT}), 1`); await nap(300); need((await same('a fall, held')).fall, 'the held frame was not drawn in a fall');
    for (const at of [0.1, 0.4, 0.6, 0.9]) {   // a fall is drawn in one pass (index.html oneDraw, displayOne): the same picture as every copy drawn by itself, but for a few pixels in millions that rounding gives another copy at a dot's edge
      await js(`__basin.fallHold(${at}), 1`); await nap(150); const r = await js('Promise.race([__basin.oneSame(), new Promise((r) => setTimeout(() => r(null), 8000))])');
      if (at === 0.4) console.log('one     ', 'a fall in one pass against the copies one by one, held at 0.4:', JSON.stringify(r));
      need(r && r.off < 1e-4, `held at ${at} of a fall through the drain, the one pass and the copies drawn one by one part on more than 0.01% of the pixels: ${JSON.stringify(r)}`); }
    await js(`__basin.fallHold(${FALL_AT}), 1`); await nap(150);
    { const b = (await F()).body; need(b === 1, `a fall through a copy's own drain does not keep the body (${b} of it shows)`); }   // inside, the look stays the body all the way through
    await dark('a fall through the drain');
    await expect((f) => f.f === null && f.depth === 1 && f.in !== null, 20000, 'the fall did not come back to the same basin, one ring deeper');
    await drag(cx, cy, cx, cy + 0.2*H); await expect((f) => f.climb > 0.1, 3000, 'a pull from the drain did not grip');
    await P('pointerup', cx, cy + 0.2*H); await expect((f) => f.in !== null && f.climb === 0, 5000, 'a short pull did not slide back in');
    // the pull lets go two thirds of the way to the rim (index.html PULL_OUT; the rim is 0.92 of the way to the screen's edge): from the drain, 0.60 of the way and let go slides back in; 0.70 gets out
    { const RIM = 0.92*H/2; await drag(cx, cy, cx, cy + 0.60*RIM); const held = await expect((f) => f.climb > 0.5, 3000, 'a pull to 0.60 of the way to the rim did not stretch the basin'); const arc = (await WAY()).way;
      need(held.in !== null, `a pull to 0.60 of the way to the rim got out (${JSON.stringify(held)})`); need(arc && arc.arc.a > 0.5 && Math.abs(arc.arc.r - RIM*2/3) <= 2, `the pull's arc is not lit on the let-go line, ${Math.round(RIM*2/3)} px out (${JSON.stringify(arc && arc.arc)})`);
      await P('pointerup', cx, cy + 0.60*RIM); await expect((f) => f.in !== null && f.climb === 0, 5000, 'a pull to 0.60 of the way to the rim, let go, did not slide back in');
      await drag(cx, cy, cx, cy + 0.70*RIM); await expect((f) => f.in === null, 6000, 'a pull to 0.70 of the way to the rim did not get out'); await P('pointerup', cx, cy + 0.70*RIM);
      await expect((f) => f.z === 0 && f.in === null && f.f === null, 14000, 'never back on the wall'); await nap(2500); const w = await WAY(); console.log('way     ', 'out by a pull', JSON.stringify(w.way));
      need(w.way && w.way.found && w.way.learned && w.way.glint === -1 && w.way.arc.a < 0.05, `out by your own hand, the glint is back or the arc still lit (${JSON.stringify(w.way)})`); }
    await goIn();
    { let w = await WAY(); need(w.way && !w.way.hint, `back in a copy the hint is up before any pull (${JSON.stringify(w.way)})`);   // the hint's other way up: a first pull let go short, well inside the six seconds
      await drag(cx, cy, cx, cy + 0.15*H); await P('pointerup', cx, cy + 0.15*H); w = await wayUntil((w) => !w.way || w.way.hint, 2000); console.log('way     ', 'the hint by a short pull', JSON.stringify(w.way));
      need(w.way && w.way.hint && w.way.inT < HINT_S, `a pull let go short did not bring the hint up (${JSON.stringify(w.way)})`); w = await wayUntil(arcOn, 4000); need(arcOn(w), `the arc does not light after a short pull (${JSON.stringify(w.way && w.way.arc)})`);
      await expect((f) => f.in !== null && f.climb === 0, 5000, 'the short pull did not slide back in'); }
    // inside a copy nothing zooms (2026-11-30: the zoom in and out did not work): the picture took a scale from the copy's clock (kq.lean, up to 7.5% each way when a heart skipped). Read until the clock has strayed from 1 by 0.3 and for a second more (the lean followed it within 0.25 s), 25 s at most; a clock that never strays in that time leaves this test unable to fail, and the line printed says so
    { let lean = 0, lo = 9, hi = -9, left = 250; for (let i = 0; i < left; i++) { if (left === 250 && Math.max(1 - lo, hi - 1) > 0.3 && lo < 9) left = i + 10; const q = await js('({ lean:__basin.kq.lean, w:__basin.kq.w })'); lean = Math.max(lean, Math.abs(q.lean)); lo = Math.min(lo, q.w); hi = Math.max(hi, q.w); await nap(100); }
      console.log('lean    ', lean, 'clock', +lo.toFixed(2), 'to', +hi.toFixed(2), Math.max(1 - lo, hi - 1) > 0.3 ? '' : '(the clock never strayed: not tested this run)'); need(lean === 0, `inside a copy the picture leans to the hole with its clock: a scale of up to ${lean.toFixed(3)}`); }
    await drag(0.25*W, 0.3*H, 0.2*W, 0.25*H); await nap(1200); handIn(await js(STATE)); f = await F(); await P('pointerup', 0.2*W, 0.25*H);
    need(f.in !== null, `a hold away from the drain did not stay in (${JSON.stringify(f)})`); await nap(1500); handOut(await js(STATE));
    await js('window.__basin.idle(30.1), 1'); await expect((f) => f.f !== null, 2000, 'past 30 s alone, no fall out began'); await expect((f) => f.in === null, 12000, 'past 30 s alone, the fall did not come out on the wall');
    await goIn(); await P('pointerdown', 0.2*W, 0.2*H, 1); await P('pointerdown', 0.8*W, 0.8*H, 2); await P('pointerup', 0.2*W, 0.2*H, 1); await P('pointerup', 0.8*W, 0.8*H, 2);
    await expect((f) => f.f !== null, 2000, 'two fingers did not start a fall out'); await expect((f) => f.in === null, 12000, 'two fingers did not go out');
    // the surface button: a real button in the about link's corner. Up for the eye a while after arriving, a click on it goes out; a key finds it from the start (Tab), shows it, and Enter or Space goes out
    { const KEY = async (key, code, vk, text) => { for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key, code, windowsVirtualKeyCode:vk, nativeVirtualKeyCode:vk, ...(type === 'keyDown' && text ? { text } : {}) }); };
      const esc = () => js(`dispatchEvent(new KeyboardEvent('keydown', { key:'Escape', bubbles:true })), 1`);   // where the button is not there to press, out by Escape, so what follows starts from the wall
      const out = async (what) => { await expect((f) => f.f !== null || f.in === null, 2500, `${what} did not start a fall out`); await expect((f) => f.in === null, 12000, `${what} did not go out`); };
      await goIn(); let w = await wayUntil((w) => !w.way || (w.way.door && seen(w.surface)), 16000); console.log('way     ', 'the surface button', JSON.stringify({ way:w.way, surface:w.surface }));
      need(w.way && w.way.door && seen(w.surface), `inside a copy the surface button never came up (${JSON.stringify({ way:w.way, surface:w.surface })})`);
      const b = await js(`(() => { const e = document.getElementById('surface'); if (!e) return null; const r = e.getBoundingClientRect(); return { x:r.left + r.width/2, y:r.top + r.height/2, w:r.width, h:r.height, tag:e.tagName, name:e.getAttribute('aria-label') || e.textContent }; })()`);
      need(b && b.tag === 'BUTTON' && /surface/i.test(b.name) && b.h >= 44 && b.w >= 44, `the surface control is not a named button 44 px or more each way (${JSON.stringify(b)})`);
      if (b) { for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x:b.x, y:b.y, button:'left', clickCount:1 }); await out('a click on the surface button'); } else await esc();
      for (const [key, code, vk, text] of b ? [['Enter', 'Enter', 13, '\r'], [' ', 'Space', 32, ' ']] : []) { await goIn(); await KEY('Tab', 'Tab', 9);   /* no button, no keys to press: its absence has failed above already, and each key would cost a visit into a copy and out again */
        const f = await js(`(() => { const e = document.activeElement, c = getComputedStyle(e); return { id:e.id, ring:e.matches(':focus-visible') && c.outlineStyle !== 'none', op:+c.opacity > 0 || c.transitionDuration !== '0s' }; })()`);
        need(f.id === 'surface' && f.ring, `inside a copy Tab does not land on the surface button with a ring round it (${JSON.stringify(f)})`); if (f.id !== 'surface') { await js('document.activeElement.blur(), 1'); await esc(); continue; }   // a key pressed on whatever else has the focus would act on that (the about link: away from the page)
        await KEY(key, code, vk, text); await out(`${code} on the surface button`); } }
    // the hearts: 30 minutes run ahead (__basin.beats). Neighbours must fall into step and slip out of it, and every heart must keep beating at about its own pace
    // no borders: every dot of the wall's lattice drawn by exactly one copy. One probe frame, each kept dot half grey and the copies added: 128 everywhere, never 0 (a gap) or 255 (drawn twice)
    const own = await js('__basin.own()');
    need(own.lens === false, 'the probe frame on the wall was drawn through a lens: at rest nothing bends the wall');
    await send('Emulation.setDeviceMetricsOverride', { width:960, height:721, deviceScaleFactor:1, mobile:false }); await nap(900);   // an odd height: a cell edge on a row of pixel centres, where one row was once drawn twice or not at all
    const odd = await js('__basin.own()'); await send('Emulation.clearDeviceMetricsOverride'); await nap(900);
    need(odd.gaps === 0 && odd.twice === 0 && own.gaps === 0 && own.twice === 0, `a row of the wall is drawn by no copy or by two: at an odd height ${odd.gaps} gaps, ${odd.twice} twice, in ${JSON.stringify(odd.box)}`);
    need(own.lo >= 126 && own.hi <= 130, `on the wall a dot is drawn ${own.lo < 126 ? 'by no copy' : 'by two copies'}: probe pixels run ${own.lo} to ${own.hi}, not 128`);
    await js('__basin.tap(innerWidth*0.3, innerHeight*0.3)'); const mid = await js('__basin.own(true)');   // going in, the copy you enter takes dots over: still never two copies on one dot (the drain's lens may leave gaps)
    need(mid.twice <= 16, `on the way into a copy ${mid.twice} pixels are drawn by two copies at ${mid.kin} of the way (up to 16 of ${mid.of} are let pass: through the lens the bent lattice can land on a pixel's centre, and rounding gives that pixel to both)`);
    console.log('borders ', JSON.stringify({ wall:own, goingIn:mid }));
    // the hearts: 30 minutes run ahead (__basin.beats; it moves the page's clock, so it stays last). Neighbours must fall into step and then slip out of it again, and every heart must keep beating
    const STALL = 1200;                                              // beats in 30 minutes below which a heart has stalled: 0.67 a second, where the slowest rests near 0.77
    const hs = await js(`(() => { const g = __basin.hearts.grid, n0 = g.hearts.map((h) => h.nb), s = __basin.beats(1800), nb = g.hearts.map((h, i) => h.nb - n0[i]), up = s.findIndex((v) => v > 0.55);
      let lockings = 0, on = false; for (const v of s) { if (!on && v > 0.55) { on = true; lockings++; } else if (on && v < 0.3) on = false; }
      return { lo:Math.min(...s), hi:Math.max(...s), slipsAfterLock:up >= 0 && s.slice(up).some((v) => v < 0.3), lockings, least:Math.min(...nb), most:Math.max(...nb), alive:__basin.thirst.beating,
        order:(() => { const by = {}; for (const h of g.hearts) (by[h.r0.toFixed(3)] ||= []).push(h.hb); return Object.entries(by).map(([r, hb]) => [+r, +(Math.hypot(hb.reduce((a, v) => a + Math.cos(6.28318*v), 0), hb.reduce((a, v) => a + Math.sin(6.28318*v), 0))/hb.length).toFixed(2)]).sort((p, q) => p[0] - q[0]); })() }; })()`);
    console.log('hearts  ', JSON.stringify(hs));
    // the steady side beats as one, chaos keeps each its own: per column of one r, how aligned its bodies' clip phases are (|mean of e^(2 pi i hb)|, 1 = one beat), the <order> block's headline (2026-12-02)
    { const st = hs.order.filter(([r]) => r <= 3.2).map(([, R]) => R), ch = hs.order.filter(([r]) => r >= 3.71).map(([, R]) => R), mean = (v) => v.reduce((a, x) => a + x, 0)/v.length; console.log('order   ', JSON.stringify(hs.order));
      need(st.length && Math.min(...st) >= 0.8 && ch.length && mean(ch) <= 0.6, `the steady columns do not beat as one, or chaos does: steady ${JSON.stringify(st)}, chaos ${JSON.stringify(ch)} (want every steady column 0.8 or more, chaos 0.6 or less on average)`); }
    need(hs.alive === 48 && hs.least > STALL, `a heart stopped or stalled in 30 minutes: ${hs.alive} of 48 beating, the slowest ${hs.least} beats`);
    need(hs.hi > 0.55, `the hearts never fall into step: the share of neighbours in step never passes ${hs.hi}`);
    // the wall's body: the clip must be in, every pace a number. The palpitation is one body at a time (2026-11-30: five at once, each a third of a second, could not be found): watched for 6 s and more (until the wall is free), never more than one body
    // off its pace or lit; then one body is given a palpitation (__basin.palpNow, once the wall is free) and within 9 s it alone must slip back under 0, grow lighter, and hurry past its pace; and no pace may move faster than 2.5 a second (nothing sudden)
    const pal = await js(`new Promise((done) => { let n = 0, bad = 0, most = 0, mn = 9, mx = 0, lit = 0, fast = 0, given = -1, others = 0, prev = null; const id = setInterval(() => { const s = __basin.stumble, p = __basin.palp;
      for (const v of s) if (!Number.isFinite(v)) bad++; if (given < 0) most = Math.max(most, s.filter((v) => Math.abs(v - 1) > 0.25).length, p.light.filter((v) => v > 0.3).length);
      if (prev) s.forEach((v, i) => { fast = Math.max(fast, Math.abs(v - prev[i])/0.1); }); prev = s;
      if (n >= 60 && given < 0 && p.body < 0) { given = 7; if (!__basin.palpNow(7)) given = -1; }
      if (given >= 0) { mn = Math.min(mn, s[given]); mx = Math.max(mx, s[given]); lit = Math.max(lit, p.light[given]); others = Math.max(others, s.filter((v, i) => i !== given && Math.abs(v - 1) > 0.25).length); }
      if (++n >= 260 || (given >= 0 && mn < 0 && mx > 1.3 && lit > 0.6 && p.body < 0)) { clearInterval(id); done({ clip:__basin.heart, bad, most, given, min:mn, max:mx, lit, others, fast:+fast.toFixed(2) }); } }, 100); })`);
    console.log('body    ', JSON.stringify(pal));
    need(pal.clip, 'the clip (heart.webp) is not in: the wall is still its water'); need(pal.bad === 0, `${pal.bad} body paces are not numbers`); need(pal.most <= 1, `${pal.most} bodies were off their pace or lit at once: the palpitation is one body at a time`);
    need(pal.given >= 0 && pal.min < 0 && pal.max > 1.3 && pal.lit > 0.6 && pal.others <= 1, `the body given a palpitation did not slip back, hurry and grow lighter alone: ${JSON.stringify(pal)}`); need(pal.fast <= 2.5, `a body's pace moved by ${pal.fast} a second: sudden`);
    need(hs.slipsAfterLock && hs.lockings >= 2, `the hearts lock and never slip: after first falling into step the share never drops under 0.3 and rises again (${hs.lockings} lockings)`);
  } else {                                                         // one basin: a hand in the water, then the rim tells its time
    await js(HAND('pointermove', 0.62, 0.60)); await js(HAND('pointerdown', 0.62, 0.60));
    for (let i = 1; i <= 30; i++) { await js(HAND('pointermove', 0.62 - 0.004*i, 0.60 - 0.002*i)); await nap(33); }
    handIn(await js(STATE));
    await nap(1200); await js(HAND('pointerup', 0.50, 0.54)); await nap(1500);
    handOut(await js(STATE));
  }
  // the way to the about page, last (it leaves the page): by a key on both addresses; on the wall a plain melt, by a key and by a tap in the bottom right corner
  let feedFrom = Infinity;
  const there = async (what) => { const end = Date.now() + 12000; let at = ''; while (Date.now() < end && !/about\.html$/.test(at)) { await nap(150); at = await js('location.pathname').catch(() => ''); }
    need(/about\.html$/.test(at), `${what} did not reach about.html (at ${at})`); await nap(400); need(/hole/.test(await js('document.title').catch(() => '')), `${what}: the about page did not load`); };
  const enter = async () => { need(await js(`(() => { const a = document.getElementById('about'); a.focus(); return document.activeElement === a && getComputedStyle(a).display !== 'none' && getComputedStyle(a).visibility !== 'hidden'; })()`), 'the about link does not take focus');
    for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key:'Enter', code:'Enter', windowsVirtualKeyCode:13, nativeVirtualKeyCode:13, ...(type === 'keyDown' ? { text:'\r' } : {}) }); };
  if (isGrid) {
    const MELT = 'window.__basin && __basin.heart && __basin.fall.z === 0 && __basin.fall.f === null ? __basin.melt : null';   // the wall, its clip in, no fall under way
    const wall = async () => { await send('Page.navigate', { url }); let c = null; for (let i = 0; i < 100 && !(c && c.p === null); i++) { await nap(200); c = await js(MELT).catch(() => null); } return c; };
    const melting = async (what) => { let c = null; for (let i = 0; i < 20 && !(c && c.p > 0); i++) { await nap(100); c = await js('window.__basin ? __basin.melt : null').catch(() => null); if (!c) break; }   // no __basin: already through
      need(!c || c.p > 0, `${what} did not start the melt to the about page (${JSON.stringify(c)})`); return c; };
    { await send('Page.navigate', { url:url + (url.includes('?') ? '&' : '?') + 'sink&r=grid' });   // where the page has no way out (the stone; a document and a frame go by the same value) a tap in the corner does nothing
      let s = null; for (let i = 0; i < 100 && !s; i++) { await nap(200); s = await js('window.__basin && __basin.fall.z === 0 && __basin.fall.f === null ? __basin.melt : null').catch(() => null); }
      need(s && s.hole === null && s.bent === false, `in the stone the wall has a way out or is bent (${JSON.stringify(s)})`);
      const so = await js('Promise.race([__basin.own(), new Promise((r) => setTimeout(() => r(null), 8000))])'); need(so && so.lens === false && so.gaps === 0 && so.twice === 0, `in the stone the wall's probe did not come back unbent, every dot drawn once (${JSON.stringify(so)})`);
      const sw = await js('innerWidth'), sh = await js('innerHeight');
      for (const t of ['pointerdown', 'pointerup']) await js(`document.querySelector('canvas').dispatchEvent(new PointerEvent('${t}', { clientX:${sw - 14}, clientY:${sh - 14}, pointerId:1, pointerType:'mouse', isPrimary:true, bubbles:true, buttons:${t === 'pointerup' ? 0 : 1} })), 1`);
      await nap(700); s = await js('__basin.melt'); const sf = await js('__basin.fall');
      need(s.p === null && !/about\.html$/.test(await js('location.pathname')), `in the stone a tap in the corner started a melt to the about page (${JSON.stringify(s)})`);
      need(sf.f !== null || sf.in !== null, `in the stone a tap in the corner did not fall into the copy there, as a tap anywhere does (${JSON.stringify(sf)})`); }
    let c = await wall(); console.log('melt    ', 'at rest', JSON.stringify(c));
    // at rest the corner is the wall like any other part of it (2026-11-30: the lens there made a round body an oval and warped the grid): no lens, every body's light whole, no field. And a hand by the corner wakes nothing
    need(c && c.p === null && c.bent === false && c.bodies === 1 && c.field === 0, `at rest the wall is bent or dimmed, or a melt is under way (${JSON.stringify(c)})`);
    { const cw = await js('innerWidth'), ch = await js('innerHeight');
      await js(`document.querySelector('canvas').dispatchEvent(new PointerEvent('pointermove', { clientX:${cw - 30}, clientY:${ch - 30}, pointerId:1, pointerType:'mouse', isPrimary:true, bubbles:true, buttons:0 })), 1`); await nap(1200);
      const near = await js('__basin.melt'), cur = await js(`getComputedStyle(document.querySelector('canvas')).cursor`);
      need(near.p === null && near.bent === false && near.bodies === 1 && near.field === 0, `a hand by the corner bent or dimmed the wall (${JSON.stringify(near)})`);
      need(cur === 'pointer', `a hand in the corner is not told it leads somewhere: the cursor there is ${cur}`); }
    // the crossing itself: the bodies go out one by one (the count of those over half lit only falls, and ends at 1), the one that stays keeps all its light and its place, nothing bends, and it is no blink (a third of them still lit 600 ms in)
    { const t0 = Date.now(); await enter(); await melting('Enter on the about link'); let keep = null, last = 48, rose = false, bent = false, dimmed = 1, moved = 0, early = null, end = null;
      for (let i = 0; i < 120; i++) { const m = await js('window.__basin ? __basin.melt : null').catch(() => null); if (!m || m.p === null || !m.keep) break; if (m.lit > last) rose = true; last = m.lit; bent = bent || m.bent; dimmed = Math.min(dimmed, m.keep.lit);
        if (keep) moved = Math.max(moved, Math.abs(m.keep.x - keep.x), Math.abs(m.keep.y - keep.y), Math.abs(m.keep.i - keep.i)); keep = m.keep; if (early === null && Date.now() - t0 >= 600) early = m.lit; end = m; await nap(40); }
      console.log('melt    ', 'lit 600 ms in', early, '; at the end', end && end.lit, 'lit, field', end && end.field, '; the one that stays', JSON.stringify(keep));
      need(keep && !rose && !bent && dimmed === 1 && moved === 0, `leaving the wall, a body came back on, a lens bent the wall, or the body that stays dimmed or moved (came back ${rose}, bent ${bent}, its least light ${dimmed}, moved ${moved})`);
      need(end && end.lit === 1 && end.field > 0.9, `at the end of the crossing ${end && end.lit} bodies are lit, not the one, or the field is not up (${JSON.stringify(end)})`); need(early === null || early >= 16, `600 ms after the key only ${early} of 48 bodies are lit: they went out together, not one by one`);
      await there('Enter on the about link');
      // the about page opens on that body where it stood, and then grows it to its own size and place (about.html FROM): the hand-over within a pixel, then settled, larger, on the page's own hole
      let f0 = null; for (let i = 0; i < 40 && !f0; i++) { f0 = await js('window.__field || null').catch(() => null); if (!f0) await nap(50); }   // the page's first frame sets it: read it there, waiting up to 2 s (a single read 400 ms in lost the race when that frame came late; timed alone, it came 124 to 603 ms after arrival, on main as on this branch) need(f0 && f0.from && keep && Math.abs(f0.from.x - keep.x) <= 1 && Math.abs(f0.from.y - keep.y) <= 1 && Math.abs(f0.from.r - keep.r) <= 0.5, `the about page did not open on the body the wall left lit: the wall's ${JSON.stringify(keep)}, the page's ${JSON.stringify(f0 && f0.from)}`);
      need(f0 && f0.left > 0.5 && Math.abs(f0.x - keep.x) < 6 && Math.abs(f0.r - keep.r) < 2, `half a second after arriving the body has already left its place in the grid (${JSON.stringify(f0)})`);
      let f1 = null; for (let i = 0; i < 100 && !(f1 && f1.left === 0); i++) { await nap(100); f1 = await js('window.__field || null'); }
      console.log('grown   ', JSON.stringify({ from:f0 && f0.from, to:f1 })); need(f1 && f1.left === 0 && f1.r > keep.r && f1.r === (await js('innerWidth < 760 ? 22 : 32')), `the body did not grow to the about page's own size (${JSON.stringify(f1)})`); }
    await wall(); const W = await js('innerWidth'), H = await js('innerHeight');
    const cornerTap = async () => { for (const t of ['pointerdown', 'pointerup']) await js(`document.querySelector('canvas').dispatchEvent(new PointerEvent('${t}', { clientX:${W - 14}, clientY:${H - 14}, pointerId:1, pointerType:'mouse', isPrimary:true, bubbles:true, buttons:${t === 'pointerup' ? 0 : 1} })), 1`); };
    const settle = async (what) => { let c = null; for (let i = 0; i < 120 && !(c && c.p === null && c.bodies === 1); i++) { await nap(100); c = await js('window.__basin ? __basin.melt : null').catch(() => null); }   // a melt turned round, or the way back: over, and the wall as it was (the bodies ease back on for a second after the melt itself has ended)
      need(c && c.p === null && c.bodies === 1 && c.field === 0 && /\/$|index\.html$/.test(await js('location.pathname')), `${what}: the melt did not end on the wall, its bodies whole (${JSON.stringify(c)})`); };
    await cornerTap(); await melting('a tap in the bottom right corner'); await nap(500);   // Escape part of the way: back, and still on this page
    await js(`dispatchEvent(new KeyboardEvent('keydown', { key:'Escape', bubbles:true })), 1`);   // made in the page, as the taps are: a real Escape through the debugger hides a headless tab, and a hidden tab draws no frames
    { const m = await js('__basin.melt'); need(m.p !== null && m.v < 0, `Escape part of the way through the melt did not turn it round (${JSON.stringify(m)})`); }
    await settle('Escape during the melt');
    // the field the melt brings up is the about page's own, drawn a second time by the piece (index.html aboutHole, the uBk pass): the two must put the hole and the dots in one place, at every window size.
    // The piece sums the about page's title from its .hero rules; each size here stands on another branch of that sum
    const SIZES = [[W, H], [390, 844], [700, 800], [1280, 800], [560, 500], [320, 480], [960, 800], [961, 800]];   // this window; a phone (the lede in 3 lines); the middle layout; the wide one; narrow and short (the lede in 2 lines, once summed as 3); small enough that the hole rests on its floor; and either side of the desk layout's start, 961 px
    const atSize = async ([w, h], read) => { await send('Emulation.setDeviceMetricsOverride', { width:w, height:h, deviceScaleFactor:1, mobile:false }); let v = null; for (let i = 0; i < 30 && !v; i++) { await nap(150); v = await js(`innerWidth === ${w} && innerHeight === ${h} ? (${read}) : null`).catch(() => null); } return v; };
    const holes = []; for (const s of SIZES) holes.push(await atSize(s, 'window.__basin && __basin.melt.hole'));
    await send('Emulation.clearDeviceMetricsOverride'); await nap(900); await settle('back at the first window size');
    // asked for less motion: straight there, no melt (the page changes well inside the melt's own 1.8 s)
    { await send('Emulation.setEmulatedMedia', { features:[{ name:'prefers-reduced-motion', value:'reduce' }] }); const t0 = Date.now(); await enter(); let at = '', saw = 0; while (Date.now() - t0 < 4000 && !/about\.html$/.test(at)) { const m = await js('window.__basin ? __basin.melt.p : null').catch(() => null); if (m > 0) saw = m; await nap(50); at = await js('location.pathname').catch(() => ''); }
      need(/about\.html$/.test(at) && saw === 0, `asked for less motion, Enter on the about link did not go straight there (at ${at}, a melt seen at ${saw})`); await send('Emulation.setEmulatedMedia', { features:[] }); await nap(300); await wall(); }
    await cornerTap(); await melting('a tap in the bottom right corner'); await there('a tap in the bottom right corner');
    for (let i = 0, l = 1; i < 100 && l !== 0; i++) { await nap(100); l = await js('window.__field ? __field.left : 1').catch(() => 1); }   // the body grown and home: the settled field is what the six sizes compare
    for (const [i, s] of SIZES.entries()) { const hole = holes[i], fld = await atSize(s, 'scrollY === 0 && window.__field && __field.sized === innerWidth + "x" + innerHeight ? __field : null'); console.log('field   ', s.join('x'), JSON.stringify({ piece:hole, about:fld }));
      need(hole && fld && ['x', 'y', 'r', 'E', 'P'].every((k) => Math.abs(hole[k] - fld[k]) <= (k === 'x' || k === 'y' ? 1 : 0)), `at ${s.join(' x ')} the melt's field and the about page's do not agree: the piece draws ${JSON.stringify(hole)}, the about page ${JSON.stringify(fld)} (index.html aboutHole against about.html field())`); }
    await send('Emulation.clearDeviceMetricsOverride'); await nap(600);
    // the way back: the about page's own link (pointed at this build, where it names the live one), its words sinking into its dots, and the wall's bodies coming up out of that field: the melt, reversed
    feedFrom = errors.length;                                    // from here the about page's live frame may ask the real spring
    let home = false; for (let i = 0; i < 40 && !home; i++) { await js('scrollTo(0, document.documentElement.scrollHeight), 1'); await nap(150); home = await js(`!!document.querySelector('a[data-piece="home"]')`); }   // the page furnishes itself on a scroll: its links are there after one
    need(home, 'the about page has no way back to the piece');
    if (home) await js(`document.querySelectorAll('a[data-piece="home"]').forEach((a) => { a.href = ${JSON.stringify(url)}; }), document.querySelector('a[data-piece="home"]').click(), 1`);
    let back = null; for (let i = 0; i < 80 && !(back && back.p > 0); i++) { await nap(100); back = await js('window.__basin ? __basin.melt : null').catch(() => null); }
    need(back && back.p > 0.3 && back.v < 0 && back.field > 0.1 && back.bodies < 0.9, `back from the about page the wall did not open on that page's field with its bodies still to come up (${JSON.stringify(back)})`);
    await settle('the way back from the about page');
  } else { await enter(); await there('Enter on the about link'); }
  if (png) { const { data } = await send('Page.captureScreenshot', { format:'png' }); fs.writeFileSync(png, Buffer.from(data, 'base64')); console.log('wrote', png); }
  const bad = errors.filter((e, i) => !/\/nofeed\//.test(e) && !(i >= feedFrom && /\/feed\/now\.json/.test(e)));   // and once the about page is scrolled its live frame asks the real spring, which may be down: not this build's error, and excused only from then on          // ?spring=nofeed/ is a spring that is not there on purpose: its 404 is the test, not an error
  need(bad.length === 0, `${bad.length} errors logged: ${bad.slice(0, 3).join(' | ')}`);
  console.log(fails.length ? 'FAIL: ' + fails.join('; ') : isGrid ? 'PASS: water, the grid: in, through, back, a hold, out, alone, two fingers; the way out told quietly (the question, the hint both ways, the pull at two thirds, the surface button by a click and by a key); every dot drawn once; hearts in and out of step; one change of look in a fall and no lean inside; nothing bent at rest; the corner and the about link both leave the wall one body at a time for the about page, which opens on the one that stayed and grows it; Escape turns that round, less motion goes straight there, and the way back comes up out of its field; no errors' : 'PASS: water, the default look, the hand, the rim, the about link by a key, no errors');
} finally { ws.close(); }
process.exit(fails.length ? 1 : 0);
