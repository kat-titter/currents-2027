# [s[i/y][k][w]hole: progress

## 2026-12-05: the way out of a heart (branch `claude/way-out-a8e165`)

The way out of a basin was too hard to discover. The gesture is kept (tap in, drain tap falls through to the same basin, pull out, a short pull slips back); what is new, all in `src/index.html`:
- The pull lets go two thirds of the way to the rim (`PULL_OUT`; it needed 0.98 of it). `climb` is 1 at that line, so the stretch there and the rise are the ones the piece had; a short pull shows 1.5 times the stretch for the same hand travel. Measured out at 0.67 of the way, down, up left and right, at 1440x900 (mouse) and 390x844 (touch).
- A pull may begin 0.20 copy sizes from the drain (`PULL_REACH`; the tap keeps 0.16: 255 to 319 px at 1440x900, 200 to 250 at 390x844) and at once after a slide back. Before, the tap's zone waited for `zc < 0.02`, about a second, and a second try in that second was taken for a hold.
- The arc (`arcDraw`, an SVG line like the rim's text): while pulling, one thin line ahead of the hand on the let-go line, +/-0.45 rad, ends fading, half light on a short pull and whole at the line; it fades with the slide back and opens as you rise. Dots were tried first and were lost among the water's own dots.
- Three quiet lines, web only (`WAY_OUT`; none in `sink`, `doc`, `framed`), in the about link's half light. Bottom centre, one place for both: `Can you find your way out of the Synkhole?` on the wall (gone on entering a copy; back only if floated out, not after leaving by your own hand, `grid.found`) and `Pull from the drain toward the rim.` inside (after a first short pull, or `HINT_AFTER` 6 s inside; the 6 s cue stops once a pull has got you out, `grid.learned`). Bottom right, the about link's corner: a `surface` button (a real button, Tab finds it from arrival, Enter and Space press it, focus ring; seen `DOOR_AFTER` 6 s after the hint; out through the drain as Escape). Space reaches a focused button or link now (it was always the plug); leaving by the button hands the focus to the canvas.
- `__basin.way` for the checks. `src/check.mjs` grid check: the question and its fading, both hint triggers, floated out and asked again, the pull at 0.60 (slides back) and 0.70 (out) with the arc on the line, the surface button by a click, Enter and Space.
- Checks, own Chrome on 9441: the two viewports pass all nine flows; `--thirst` PASS on main and branch with identical numbers (wet 0.907 to 0.919). Grid check on this head: exit 1 with the same four FAILs as main's baseline and no other (the wall's level drift 0.1211, limit 0.1; main 0.1216; the odd-height probe, the wall probe, the `?sink` probe), every new assertion passing. Main under the extended check fails the new assertions as it should (no question, no hint, no button, a pull to 0.70 of the way stays in at climb 0.59).
- Clip (kept out of git): the same two pulls on main and on the branch, side by side, 20 fps, stepped clock: on main both slip back, on the branch the second surfaces.
- Open: review-3 not run (skipped for this push, 2026-12-02); the application kit's stills do not show the wall's new line (the bodies themselves are unchanged); the arc's weight (`ARC_LINE` 2 px on `ARC_SHADE` 6 px) and the three lines' wording and place are the artist's to judge.

## 2026-12-02 late night: the about page as six screens, the specimen (branch `about-specimen`)

The brief: counting starts at 01 (it started at 2); length set against a benchmark; the theme is AI as a new, thirsty form of life (water scarcity is only the hook); more creative formats; text spacing measured. Decided: structure A (six screens), and theme T2 + T1's last line.
- Benchmark (read this session): CURRENTS 2025 work pages 45-160 words (mean ~120), one block, third person; Vanitas Web doc ~1,600 words; black paper ~4,060. About page before 1,058 words (1,225 with glossary), after 1,339 (1,537).
- 01 hear[t] now has its label, so counting starts at 01 (screen, contents, bar `NN / 06`, PDF page 1). Sink story kept word for word.
- 02 [a]live (new): one body as a specimen, HUD corner marks and three live tags (body frame, heart r and x, thirst dry); the signs of life in the artist's first person ("it has no body, so i gave it one"); a four-row record table (sign / in the machine / in the piece). Print: plus one turn of the body, 8 of 125 frames.
- 03 [l]edge and 04 [w]hole kept; their text column widened (25fr to 30fr) so lines run 42 letters, not 35.
- 05 [t]hirst: a metabolism strip of dots (eats, sweats, drinks, dims) with its numbers: IEA Energy and AI 2025 (415 TWh in 2024, 1.5%; ~945 by 2030), heat, Li et al. (700,000 l; 4.2-6.6 billion m3), the piece's 0.22; closes on "like me at that tap, it doesn't ask whose water it is."
- 06 [c]ode (code / ode): "machines dream. taste chooses. you reach.", the making ledger (every step checked against the code: body, clip, soft light, 48 copies, hearts, rings, thirst, the fall, the dream, the water, the tap, code, words), the hypnosis studies, notes 6 to 14 (sources for each method).
- 07 di[v]e (dive / die): "this basin lives on one breath.", the tuner (a second r dial, one r with screen 03's map), the live piece at your r, "dive back into the water" carrying ?rm, colophon. Print: a still of the wall where the live piece stands, and the glossary.
- Legibility: verse and pull quote lose their negative tracking; phone .say loses -.04em. check.mjs --about now asserts the numbering (01.. on every label, contents, bar) and every passage's size, leading and measure; live main fails both, this branch passes.
- Checks: --about PASS, --thirst PASS (on CHECK_PORT=9398, a fresh Chrome; 9396 held a stale Chrome from the juror-pass session), legibility 1280/400 light/dark: only the known pearl letters. PDF: 6 pages (was 4), black to the edge, each page used.
- At 1280x800: 02 818 px, 05 806, 06 910 (04 872 as before); all six fit at 1440x900 and 1920x1080.

## 2026-12-02 night: the tap (branch `sink-tap`, stacked on `juror-pass`)

The sink needs a tap, and the tap has to read as rendered: the computer world meeting the real one, the interface. Decided: B, the low-poly wireframe (the sharper one, easier to see); C (glass ghost) stays open until B is seen live.
- doc/steel_sink.webp: the photo with a camera-matched wireframe tap (wall plate over both backsplash holes, gooseneck, no handles, dry) and a thin HUD box `tap // rendered`. Camera: least squares on 14 points, 0.41 px mean error. The sink figure is print-only (PDF page 1).
- Making ledger: "the tap, ai-assisted: a low-poly wireframe over the real sink, rendered by code claude wrote".
- To swap in C: the renders and scene live in the session scratchpad faucet/ (steel_sink_faucet_C_hud.png); save it as synkhole/doc/steel_sink.webp (WEBP q88) and rebuild. The scene (faucet.html, fit_camera.py, camera.json) redraws any look.

## 2026-12-02 later: juror pass (branch `juror-pass`, stacked on `about-breaks`)

Scope: bigger edits and revisions, taken from the findings a juror would notice.
- Wall (index.html): ordered hearts fall into step with their neighbours (Kuramoto, `hOrd`, `HEART_SYNC` 2.4), pace spread 15% on the ordered side. Unison by column at r 3.71 (mean pairwise correlation of motion, stepped clock 15 fps): before 0.02 everywhere; after 0.95 0.97 0.88 | edge 0.00 | chaos 0.03.
- Wall: a tap brightens the chosen body (+25% at 0.18 s); the spring poll backs off to every 2 minutes and never gives up, and a pointer that names a new spring resets it at once.
- About: screen 01 opens on the sink in the artist's own words; 04 no longer repeats it; 03 says what the wall does; "hole" no longer alone on a line (`.verse p span` inline on screen); the water number wraps before "billion"; ticks fold to "‹ 1–4"; bracket letters breathe to .38.
- Checks: --about PASS, --thirst PASS, legibility 1280/400 pearl letters only. Grid: drift 0.1221 and three probe FAILs, identical on live 6cee308 in the same long-running Chrome (control), so not from this branch; hearts in step 0.98 / out 0.13.
- Still open: screens 03/04 at 1280x800 are 884/906 px (were 969/991); thirst on the wall still not readable as water without the about page (a visual change, so the artist's call). Title: two lines everywhere (T2, the option picked), print title 30pt so the PDF stays 4 pages. The steady-side rule lives once, in index.html's // <order> block, which deploy.py copies into the about page.

## 2026-12-02: playtest + reviews, then the two about-page breaks (branch `about-breaks`)

Playtest, design and art review of live 6cee308 (findings, proofs and the measured wall clip: side-session notes `playtest-review-2026-12-02.md`). Decided: fix the breaks.
- Private build notes printed above the title (desk, phone, PDF p1): the head comment closed early, and the 12-01 note was written after its `-->`. The `-->` now ends the note.
- Phone and tablet (up to 960 px): the verse ran one word a line (0 px wide at 390, 54 px at 768). `.side1 { grid-column:3 }` (one class) outranks the one-column rule's `section > *` in any order (specificity, not source order; review-3 caught the first wording) and made two implicit tracks; under 961 px it is now column 1.
- With the stray text gone, screen 01 rose 113 to 226 px and the fold cut the verse. `.thesis.scr1` (961 px and up) now takes a margin that puts the lede at the foot of the first view (86 to 90% of its height at 1024 to 1920; live was 87 to 93%), the rest one scroll down. The old min-height assumed a hero ~120 px shorter.
- `check.mjs --about` now fails on text loose in `<body>` and on a paragraph of 8+ words set on 6 lines in 10 or more (print-only `.po` skipped). Live fails on both; the branch passes. `--thirst` PASS; legibility 1280/400: only the known pearl letters.
- check.mjs needs a page tab in its Chrome (`curl -X PUT 127.0.0.1:9396/json/new?about:blank`); without one it crashes reading `webSocketDebuggerUrl` (the "undici" crash noted 12-01).

Open from the review, waiting on the artist's decision: edge of chaos felt on the wall (A1 unison on the steady side / A2 light on skips / A3 leave), where the water story sits (B1 open on the sink / B2 one line on 01 / B3 leave), and the small frictions (fall answers at 0.8 s, ticks pile up at low r, screens 03/04 taller than 800 px, bracket letters fade, widows, tunnel errors).

## 2026-12-01 evening: about page as four screens, branch `about-edge` (worktree .claude/worktrees/edge)

The day's Opus 4.8 sessions had regressed the piece: the about page was too hard to reach and the heart clip was jumpy. The about page has to show where the edge of chaos is, let the viewer play with where they are on it, and dive back into the 48, in 3 to 4 horizontal pages. Decided: 4 screens that stay hypnotic; labels now, renaming later.
Built on PR #43 (seamless 8x6, home portal, now-dot) with main (#44/#45) merged in.

Done (commits 41dfa57, 09c106e):
- GitHub descriptions: currents-2027 = the new piece; vanitas-veritas = the earlier piece's source; veritas = its live pages. No renames (the Pages address is in the application). Rename to `synkhole` + redirect stub only after the application is submitted.
- Wall (src/index.html): no title (not needed); a quiet beating `about` bottom right at half light on a small soft pool, hidden inside a copy or melt (body.deep). rm range now 3 to 4.
- Heart clip: atlas rebuilt from all 125 frames of ~/Claude/Projects/tiat_slop_2026/currents_2027/k_sheets/ref_heartbeat_624.mp4 (12x12 of 416 px, q72 WebP, 1.97 MB). Old atlas = every other frame (corr 0.999), played 6 fps at half pace = the jumpy dissolve. Both pages' N/AN/F0 updated (F0 1.66 -> 3.24). GPU < 4992 px gets a scaled copy.
- About (src/about.html): 3,972 -> ~850 words, 17,816 -> ~3,900 px at 1440x900. 01 hear[t] (thesis, wall label, toc); 02 [l]edge (map + lambda strip + twin-heart strip + 8 column ticks, readout); 03 [w]hole (wall glyph with columns shifted by your r, cols strip, dashed edge line); 04 [t]hirst (story, water numbers, hypnosis kept visible, making, live piece, colophon). One r (RT.r) drives all; dive carries ?rm. Wall glyph at 30 fps (FAST.wall).
- Print: black paper to the edge, 11 x 8.5 in, exactly 4 pages (headless Chrome + PDFKit count). Cover image og.jpg on page 1.

Review fixes (after review-3 on 2db04b0): check.mjs --about floor fits four screens + a dial assertion (PASS); --thirst PASS (they need their own Chrome on 9396, see check.mjs header); print-only figures drawn in the still pose; rViews() is the one redraw path for r; dead drawers, six glyphs, the prints and 80 style rules removed (about.html 1,614 -> ~1,100 lines).

Checks: grid check field matches at 320x480, 960x800, 961x800; drift FAIL 0.110 is pre-existing (main 0.114 per PR #43). `check.mjs --about` and `--thirst` crashed in undici fetch before running: not yet diagnosed.

Done after that (99be4c4, draft PR #46): every printed page used to its foot (sink + three clocks; six small multiples of the dial; the palpitation; thirst a minute apart; the making ledger, on screen too). Still 4 pages.

Was next (2026-12-01): every printed page used to its foot: no big blank (black) space at the bottom, and what fills it is content that supports the piece. Pages 1-4 each leave the bottom third or more empty. Then: before/after motion clips (wall way-out, clip 6 -> 12 fps, about dial), fix the two crashed checks, draft PR, stop before the merge. At 1280x800 screen 3 runs ~150 px over a window.


## 2026-11-21: about page truth pass for the grid (branch `about-truth`)

The about page had fallen out of date. The bar for this pass: honest, accurate and transparent about the methods; shown, not told; every claim true.
Every claim on `src/about.html` checked against `src/index.html` at main `e522104` (line numbers below are that file's; main `20a01d4` since removed the hover label and the soft glow, rows 6 and 36) and the spring's
`code/sink.py` (outside this repo). T = true, S = stale (true of the single basin or of an older plan, not of the grid), F = false now.

### What a visitor gets: stored water, not a live stream

The published piece pours **stored dreams only**. The spring (`code/sink.py`, Stable Diffusion 1.5 + LCM-LoRA on the artist's laptop) is not running,
and the address its pointer names (`vanitas-veritas/verse/spring.json`, a trycloudflare tunnel) does not answer. The refill workflow is off
(`REFILL_EVERY=off`; scheduled runs skip). So the page pours `synkhole/reservoir/`: 60 frames, 6 passages of 10, one in every 2 frames of
one walk (frames 37368 to 37487), made 2026-11-17, 5 s apart, passages in a fresh order each visit (`index.html:689-712`, `reservoir/index.json`).
The live site serves the same `index.json`. The code would still let a woken spring take the tap back (`index.html:60-62, 664-683`); the page says that, no more.

### Claims

| # | Section: claim | Was | Settled by | Page now |
|---|---|---|---|---|
| 1 | hero: "a machine dreams the water" | S | stored frames (`:692`) | "the water is a machine's dream" |
| 2 | hero / thesis: every day it runs dry; one water, one heart, every copy a little off | T | thirst `:957-963`, `GRID_N` `:951` | kept |
| 3 | 01: one heart printed 48 times; one number steps it from steady through doubling into chaos | T | `GRID_RS` `:951`, `gridAssign` `:979` | kept |
| 4 | 01: "once each morning of the festival, it fills. every hand in this room spends it" | F | `dryAt` uses the clock only (`:963`, `:1066`); no hand term | fills at 6 am Santa Fe; wildest dry by late afternoon, steadiest just before dawn, watched or not |
| 5 | 01: SD 1.5 + LCM-LoRA "dreams the water live on its own computer" | F | spring off; reservoir `:692-712` | "dreamed this water on my laptop ... what pours now was stored on 17 nov 2026" |
| 6 | 02 note 1a: bubbles "swell slowly, shine, and pop" | F | nacre finish `:481-485, 512-517, 528` (e522104); whole dots, no soft glow (20a01d4) | nacre, no shine, each dot whole and one flat film colour, in rings, rim in shadow |
| 7 | 02: "2.5 s between frames" | F | `reservoir/index.json` every 5; sink.py CAD 2.5-3.5 s | "5 s between stored frames" |
| 8 | 02: "48 copies of one heart" | T | `:951` | kept |
| 9 | 02: a dot is "as large as its patch of water is bright" | S | in the grid also as the last ring's beat value: `korb` `:558-562` | "size = light × beat"; dots as bright and as the last heartbeat that rolled past |
| 10 | 02: near the hole "every dot's clock runs slow, then stops" (+ clocks figure 1, ½, ¼, ⅛, 0) | S | `bhClock` `:494` still computed, but in the grid it shows as colour (`:529`) and letters (`:520`); the note-value stepping (`tw8` tick, `:504-507`) is replaced by `korb` | clock shown as colour: rose, dim, a letter; figure redrawn from the shader's formula, caption `clock = √(1 − edge/r)` |
| 11 | 02 note 2: slower near the drain, and rose | S | as 10 | "the dots keep that clock and show it as colour" |
| 12 | 02 note 2a: no warm colours, gold went grey | T | `kw:'1'` in LOOK `:54`, `:82` | kept |
| 13 | 02 caption `water = dream()` | S | the line the code writes now is `RES_LINE` `:692` | `water = reservoir.pour()  # stored dreams: the spring is asleep` |
| 14 | 02: tap a copy to fall in, tap again to climb out; press and hold to reach the shared water | T | `gridTap` `:999-1005`, `gridSim` `:998` | kept; added "the same patch moves in all 48" |
| 15 | 02: "for about a second it follows your hand" | T~ | `grip = exp(-held/1.7 s)` `:1095` | caption `grip = exp(−held/1.7 s)` |
| 16 | (missing) the hand's gravity | — | `uHG` `:487-489`, `:1200-1202` | "the dots lean toward your hand as toward a small hole" |
| 17 | 03: "one allocation of dreaming per morning, ten mornings ... every hand opens the tap ... drains to black in under a minute" | F | thirst on the clock `:957-963`; no hand spend; the drain to black runs only if no water arrives at all (`:1083-1088`) | one water a day for all 48, turning at 6 am Santa Fe; chaos drinks most, pace a little; on the copy's beat, in patches |
| 18 | 03: ten-mornings figure (11 to 20 June) | F | as 17 | redrawn: the 48 copies at 6 am, 10 am, 2 pm, 6 pm, 10 pm, 2 am, from the piece's own formula; caption `thirst = 0.85*chaos + 0.15*pace` (`:980`) |
| 19 | 03: water axis 1.00 to None (drain to black) | S | as 17 | one copy drying in patches, axis `dry` 0 to 1, dry dots leave grid points and bracket-word letters (`:566-568`) |
| 20 | 03: "come late and you'll know who spent it" | F | nobody spends it | "come late and the wild copies are already spelling" |
| 21 | 03: "proposed. only the drain is built so far." | F | thirst is built | "hands do not spend it. time does." |
| 22 | 03: 700,000 l; 4.2 to 6.6 billion m³ (Li et al.) | T | arXiv:2304.03271 abstract, read 2026-11-21 | kept |
| 23 | 04: eight Midjourney pictures; 44 subjects, 28 moods, 18 lights | T | sink.py `CORE`+`NOTES` 44, `MOODS` 28, `LIGHT` 18; `source/moodboard/` 8 files | kept |
| 24 | 04: "3 of 10 steps follow the prompt" | T~ | sink.py `STEPS=10`, `DREAM_S=(.34,.44)` | "3 or 4 of 10" |
| 25 | 04: walk; real-esrgan four times larger | T | sink.py header (640×480 to 2560×1920) | kept |
| 26 | 04: (missing) the stored water, the print, thirst | — | `:689-712`, `:947-963` | steps added: store, print, thirst; water "in your browser" |
| 27 | 05: k = 0.25; the six moves (hole in the hole, time stutters, clear on the way out, lost line, face, lens) | T | `k:'0.25'`, `kn`, `kf` in LOOK `:54`; `kOn` `:84`; grid draws each copy with them `:1206, 1016-1029` | kept |
| 28 | 05: "the rim says how long it stayed" | S | the lost line circles the screen's centre at the single basin's drain size (`kRimDraw` `:863-868`), not a copy's drain | "a ring of small type says how long it stayed" |
| 29 | 05: lens "their clocks slowing to a stop" | S | as 10 | "inside it, the basin again, upside down" (`:491`) |
| 30 | 06: "dots, rings, bubbles, glyphs and the twist all step on one heart" | S | each copy has its own heart (`hBeat` `:931-946`); bubbles answer the water's heart `kq` (`:1143`) | "each copy ... steps on that copy's heart. the bubbles keep the water's own." |
| 31 | 06 score: dots ½ ¼ ⅛ rows | F | as 10 | rows now heart, rings, glyphs, twist, thirst, bubbles |
| 32 | 06: "near the hole a dot's clock slows to half time, a quarter, an eighth: note values" | F | as 10 | replaced by the rings: steady = one size, doubling = two, chaos = none alike (+ new rings figure, r = 2.9, 3.2, 3.83, 4.0) |
| 33 | 06: crests at 1.5× ring speed; phrase of 32, every fourth quiet | T | ripples `:543-545` (0.195 vs 0.13); `h.ba` `:937` | kept |
| 34 | 06: Warhol 50 Marilyns, 1962 | T | Tate record (linked) | kept |
| 35 | 06: "across, r climbs ...; down, the pace quickens 6%" | S | r runs along the longer side, pace the shorter (`gridAssign` `:976-981`); on a phone that is down | "along the long side ... along the short side"; added r's wander ±0.006 (`:1066`) |
| 36 | 06: "today's heart down the middle" | S | grid runs r 2.9 to 4.0; shared numbers hz 0.9, ripple 0.13, touch 0.2, hole 0.046 hold for all | "down the middle, the numbers the piece runs, with r at 3.71"; the hover label is gone from the piece (main `20a01d4`: no hover reveals the parameters; the about page describes the axes), so a new axes figure names both axes: r 2.9 to 4.0 along the long side with each copy's loop (1, 2, 4, 8, never, 3, never), pace 0.97 to 1.03 along the short (`gridAssign`) |
| 37 | 06 prints, touch: "letting go lifts it 10%" | F | `kq.touch=0.7` on release, `tq` peaks ≈ 0.51, ×(1 + 0.3 tq) ≈ +15% (`:815, 908, 931`) | 15% |
| 38 | 06: "below 3.57 ... a loop two, four, eight beats long" | T~ | logistic map; below r = 3 one steady gap | "below r = 3 one steady gap; past it two, four, eight" |
| 39 | 06: "a hair apart ... within about 12 beats" at 3.71 | T if a hair = 0.001 | simulated: median 12 beats for 0.001, 18 for 0.0001 | "a thousandth apart" |
| 40 | 06: "across its width, in eight steps from 2.9 to 4.0" | S | 8 columns only on a wide screen; interpolated otherwise (`gridR` `:952`) | "along its long side, from 2.9 to 4.0, through 3.71 and the window of three at 3.83" |
| 41 | 07: lineage marks (built / not built) | T | lag `kLate`, memory `km`, grid, sync concepts | kept |
| 42 | 08: silent, no camera or microphone, no real water, keeps nothing of you | T | `solo` in LOOK: no relays (`:720`); no `camera` flag | kept |
| 43 | 08 timeline: "daily budget" proposed | F | thirst built; hand-spent budget not in the code | built: 48 copies, thirst; proposed: basin on its plinth |
| 44 | 09: "within 40 seconds the page notices and pours stored dreams instead" | S | true mechanism (`STALE` `:646` = 40 s at 5 s frames), but the spring has slept since 17 Nov | "it has slept since 17 nov 2026, so the page pours what it stored that day ... wake the spring and it takes the tap back" |
| 45 | glossary: "when the basin runs dry, its dots spell these" | F | the dry line is `GX_WORDS` (`:118`), 8 of the 13 entries | "a dry copy's dots spell `[s]ink [d]rain s[pace] [k]now [c]lock [h]old pe[a]rl [w]hole`" |
| 46 | small drawn marks (01 basin, 08 plan, 06 prints, hand, pictures) stepped dots at half/quarter/eighth time near the hole | S | as 10 | they step once a beat; the slow clock stays as rose |
| 47 | 02, 06, note 12: "rings" for the wave a beat throws (rows 30-32 quote the old word) | S | on the wall each beat throws a soft crest, no hard ring (`kwave`); the single basin and the tuner keep rings | "crests" in 02's three clocks, 06's parts, score row and caption `crest.height = x`, note 12; "ring" kept for the pearl ring, the lens ring and the tuner |

### Follow-ups for the piece (index.html, not touched here)

- In the grid, the `lost = mm:ss` ring (`kRimDraw`) circles the screen's centre at the single basin's drain size, between copies.

### Done since (2026-11-22, branch `brighter-grid`)

- The thirst's dawn is 6 am in Santa Fe all year (index.html `dawnDay`, `DAWN_H`, America/Denver, daylight time included; was a fixed 13:00 UTC). The page says "six each morning, santa fe time".
- The thirst model lives once, in index.html's `// <thirst>` block; deploy.py puts it in the about page, and `node src/check.mjs --thirst` solves the page's clock times and counts from it.

### Check

`check-page.sh synkhole/about.html` at 1280 and 400 px, light and dark: no overlap, no sideways scroll, no clipped text, no contrast failure
outside the pearl gradient words (`.h`, `.k`, transparent text the checker reads as ratio 1, as before this pass). One tiny run fixed
(the glossary's code line, 8.7 px, now 12 px).
