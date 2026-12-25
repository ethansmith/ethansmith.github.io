/*!
 * flow-lines
 * Animated ribbons of fine lines for a web page background. Canvas, no
 * dependencies. It drifts slowly all the time, surges with scroll speed, and
 * parts gently around the mouse.
 *
 * This comment is the complete manual, for people and for AI coding tools.
 *
 * CONTENTS
 *   1. Files    2. Add it to a page    3. Colours and line width (CSS)
 *   4. Options (JavaScript)    5. Bounds: keep lines clear of your copy
 *   6. Change or remove it while running    7. If you can't see it
 *   8. Behaviour and browser support
 *
 * ---------------------------------------------------------------------------
 * 1. FILES
 *   flow-lines.js    for a plain <script> tag; starts by itself
 *   flow-lines.mjs   for import, in Vite, Next.js, Astro, Svelte, Vue...
 *   react.mjs        a React component; needs flow-lines.mjs beside it
 *   *.d.mts          optional TypeScript types for the two .mjs files
 * The first two hold the same code. Use one or the other, not both.
 *
 * ---------------------------------------------------------------------------
 * 2. ADD IT TO A PAGE
 * Add it once per site. It sits behind the whole page, takes no space in the
 * layout, and never blocks clicks.
 *
 * Script tag:
 *   <script>
 *     window.flowLinesOptions = { direction: 'vertical' };   // optional
 *   </script>
 *   <script src="flow-lines.js" defer></script>
 *
 *   To start it yourself, add data-manual to the tag, then call:
 *   const bg = FlowLines({ direction: 'vertical' });
 *
 * npm or any bundler, in code that runs in the browser:
 *   import { createFlowLines } from 'flow-lines';
 *   const bg = createFlowLines({ direction: 'vertical' });
 *
 * React and Next.js, once in the root layout or App component:
 *   import { FlowLines } from 'flow-lines/react';
 *   <FlowLines direction="vertical" />
 *   Every option below is a prop. Change a prop and the lines glide to it.
 *
 * Without npm: copy flow-lines.mjs (and react.mjs for React) into your project
 * and import them by path, such as './lib/flow-lines.mjs'.
 *
 * Inside one section instead of the whole page:
 *   createFlowLines({ target: document.querySelector('.hero') });
 *   React: put <FlowLines fill /> directly inside the section.
 *   The section is given position: relative (if it has no position of its own)
 *   and isolation: isolate, so the lines stay behind its content and above
 *   its background.
 *
 * ---------------------------------------------------------------------------
 * 3. COLOURS AND LINE WIDTH (CSS)
 * Set these CSS variables on :root, or on any parent of the canvas. All are
 * optional. They are live: change one, or switch theme, and the lines follow.
 *
 *   --flow-bg              background colour. Default: transparent, so the
 *                          page's own background shows through
 *   --flow-bg-end          second background colour, for a gradient.
 *                          Default: same as --flow-bg
 *   --flow-bg-angle        gradient angle. Default: 160deg
 *   --flow-line            colour of the first line in each ribbon. Default: a
 *                          grey for light or dark, following color-scheme
 *   --flow-line-end        colour of the last line; those between grade evenly.
 *                          Default: same as --flow-line
 *   --flow-line-width      width of the first line. Default: 0.9px
 *   --flow-line-width-end  width of the last line; those between grade evenly.
 *                          Default: same as --flow-line-width
 *
 * Colours take any CSS format: hex, rgb(), oklch(), color-mix(), var(--brand).
 * For fainter lines, add transparency: rgb(92 98 108 / 0.5).
 * Widths need a unit (2pt, 1.5px, 0.1rem). A bare 2 draws no lines.
 *
 * Light and dark, following the visitor's system setting:
 *   :root {
 *     color-scheme: light dark;
 *     --flow-bg:             light-dark(#f4f7ff, #0c1a4d);
 *     --flow-bg-end:         light-dark(#c9d7ff, #060c26);
 *     --flow-line:           light-dark(#1f47d6, #8fabff);
 *     --flow-line-end:       light-dark(#c2269a, #ff8fdc);
 *     --flow-line-width:     2pt;
 *     --flow-line-width-end: 1pt;
 *   }
 *
 * Light and dark, with a class (Tailwind, shadcn/ui, next-themes):
 *   :root { --flow-bg: #ffffff; --flow-line: #5c626c; }
 *   .dark { --flow-bg: #1b1d21; --flow-line: #b0b8c4; }
 *
 * ---------------------------------------------------------------------------
 * 4. OPTIONS (JAVASCRIPT)
 *   direction       'horizontal' (default) or 'vertical': how the lines run
 *   bounds          where the lines gather as the page scrolls; see part 5.
 *                   Default: none
 *   boundsMinWidth  ignore bounds when the canvas is narrower than this many
 *                   px. Default: 0. Try 700, as copy usually fills a phone
 *   opacity         strength of the lines. Default: 1
 *   speed           speed of the constant drift. Default: 1; 0 = still
 *   scrollStrength  reaction to scroll speed. Default: 1; 0 = off
 *   mouseStrength   reaction to the mouse. Default: 1; 0 = off
 *   target          element to fill. Default: none, the whole page
 *   scroller        element whose scrolling drives the lines, for apps that
 *                   scroll inside a container. Default: none, the window
 *
 * These override the CSS variables. Prefer the variables, which can follow
 * your theme:
 *   color, colorEnd          any CSS colour. color alone sets both ends
 *   background               one flat background colour
 *   lineWidth, lineWidthEnd  a number in px, or text with a unit such as
 *                            '2pt'. lineWidth alone sets both ends
 *
 * ---------------------------------------------------------------------------
 * 5. BOUNDS: KEEP LINES CLEAR OF YOUR COPY
 * A list of [scroll depth, min, max], all in percent:
 *
 *   createFlowLines({
 *     direction: 'vertical',
 *     bounds: [
 *       [0,   50, 95],    // top of the page: lines on the right
 *       [25,   5, 40],    // 25% down: lines on the left
 *       [100, 50, 95]     // bottom: right again
 *     ],
 *     boundsMinWidth: 700
 *   });
 *
 * Scroll depth  0 is the top of the page, 100 is scrolled to the bottom.
 * Min and max   vertical lines: x, from the left edge of the canvas.
 *               horizontal lines: y, from the top edge of the canvas.
 *
 * - Positions between entries blend smoothly, and the lines always glide.
 * - To hold a position through a long section, repeat its min and max at two
 *   depths: [20, 5, 40], [35, 5, 40].
 * - Ribbons shrink to fit, so the whole wave shape stays visible.
 * - Vertical lines bend between sections: each point uses the bounds for the
 *   part of the page beside it. An entry applies exactly at mid-screen.
 * - Bounds are where lines gather, not a hard edge. A fast scroll or the mouse
 *   can push some lines past them for a moment.
 * - Depths are shares of the whole page, so check them after adding content.
 *   To find one, scroll to the section and run this in the browser console:
 *   Math.round(scrollY / (document.documentElement.scrollHeight - innerHeight) * 100)
 *
 * ---------------------------------------------------------------------------
 * 6. CHANGE OR REMOVE IT WHILE RUNNING
 *   const bg = createFlowLines({ ... });
 *   bg.update({ bounds: [[0, 5, 40]] });  // changes only what you pass
 *   bg.update({ bounds: null });          // null puts back the default
 *   bg.destroy();                         // removes it and its listeners
 *   bg.canvas                             // the canvas element
 * update() cannot change target or scroller: destroy it and create a new one.
 * With the script tag, the running background is window.flowLines.
 *
 * ---------------------------------------------------------------------------
 * 7. IF YOU CAN'T SEE IT
 * - Something is covering it. It sits at z-index -1, so a full-page wrapper
 *   with its own background hides it (common: <div class="min-h-screen
 *   bg-white">). Remove that background, and set --flow-bg instead.
 * - Both html and body have a background. Keep it on one of them only.
 * - The lines are the same colour as the background: set --flow-line.
 * - The line width has no unit: use 2px, not 2.
 * - Next.js: createFlowLines must run in the browser, inside useEffect. The
 *   React component already does this.
 * - It ignores scrolling: the page scrolls inside an element. Pass that
 *   element as scroller.
 *
 * ---------------------------------------------------------------------------
 * 8. BEHAVIOUR AND BROWSER SUPPORT
 * - Visitors who ask for reduced motion get a still image. With bounds set, it
 *   shifts as they scroll so it stays clear of the copy.
 * - It pauses in background tabs, and is hidden from screen readers.
 * - Touch does not trigger the mouse effect.
 * - Works in current Chrome, Edge, Firefox and Safari. light-dark() needs a
 *   browser from about mid-2024; for older ones, set plain colours per theme.
 *   Without light-dark(), the default line colour is the page's text colour.
 */
// Generated from flow-lines.mjs by build.mjs. Edit that file instead.
(() => {
const script = document.currentScript;

const DEFAULTS = {
  target: null,
  scroller: null,
  direction: 'horizontal',
  bounds: null,
  boundsMinWidth: 0,
  opacity: 1,
  speed: 1,
  scrollStrength: 1,
  mouseStrength: 1,
  color: null,
  colorEnd: null,
  background: null,
  lineWidth: null,
  lineWidthEnd: null
};

// Described for horizontal lines; vertical ones swap the axes.
// y, amp, spread: fractions of height. k: waves across the reference width.
// rate: phase speed. lag: how far scrolling drags it. depth: pointer parallax.
const RIBBONS = [
  { y: .34, amp: .13, spread: .17, k: .80, twist: .62, rate: .10, phase: 0.4, lines: 34, alpha: .30, lag: .6, depth: .5 },
  { y: .56, amp: .17, spread: .24, k: .95, twist: .78, rate: .14, phase: 2.3, lines: 52, alpha: .52, lag: 1, depth: 1 },
  { y: .74, amp: .11, spread: .15, k: 1.15, twist: .55, rate: .12, phase: 4.6, lines: 30, alpha: .34, lag: 1.5, depth: 1.6 }
];

const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// Frame-rate independent smoothing.
const ease = (from, to, rate, dt) => from + (to - from) * (1 - Math.exp(-rate * dt));

// OKLab, so evenly spaced steps between two colours also look even.
const toLab = rgb => {
  const [r, g, b] = rgb.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b);
  const m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b);
  const s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
  return [
    .2104542553 * l + .7936177850 * m - .0040720468 * s,
    1.9779984951 * l - 2.4285922050 * m + .4505937099 * s,
    .0259040371 * l + .7827717662 * m - .8086757660 * s
  ];
};
const fromLab = ([L, a, b]) => {
  const l = (L + .3963377774 * a + .2158037573 * b) ** 3;
  const m = (L - .1055613458 * a - .0638541728 * b) ** 3;
  const s = (L - .0894841775 * a - 1.2914855480 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + .2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s,
    -.0041960863 * l - .7034186147 * m + 1.7076147010 * s
  ].map(v => Math.round(255 * clamp(v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055, 0, 1)));
};

function createFlowLines(options) {
  // Server rendering: nothing to draw on, so do nothing.
  if (typeof document === 'undefined') return { canvas: null, update() {}, destroy() {} };

  const o = { ...DEFAULTS };
  const merge = given => {
    for (const key in DEFAULTS) {
      if (given && given[key] !== undefined) o[key] = given[key] ?? DEFAULTS[key];
    }
  };
  merge(options);
  let vertical, stops;
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  // lvh keeps the size steady while a phone's address bar slides away.
  canvas.style.cssText = o.target
    ? 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1'
    : 'position:fixed;top:0;left:0;width:100%;height:100vh;height:100lvh;pointer-events:none;z-index:-1';
  const css = canvas.style;
  css.background = 'linear-gradient(var(--flow-bg-angle, 160deg), var(--flow-bg, transparent), var(--flow-bg-end, var(--flow-bg, transparent)))';
  const line = 'var(--flow-line, light-dark(rgb(92 98 108), rgb(176 184 196)))';
  css.color = line;
  // Never painted (there is no outline); it just resolves the second colour.
  css.outlineColor = `var(--flow-line-end, ${line})`;
  // There is no text here to style; these just resolve any unit to px.
  const thick = 'var(--flow-line-width, .9px)';
  css.textIndent = thick;
  css.letterSpacing = `var(--flow-line-width-end, ${thick})`;
  // The near-instant transition exists only to fire an event when a value changes.
  css.transition = 'color 1ms, outline-color 1ms, text-indent 1ms, letter-spacing 1ms';

  const setVar = (name, value) => {
    if (value == null || value === '') css.removeProperty(name);
    else css.setProperty(name, value);
  };
  const asColor = c => (/^\s*\d+\s*,/.test(c) ? `rgb(${c})` : c); // "92, 98, 108" works too
  const asWidth = v => (typeof v === 'number' ? `${v}px` : v);

  // Turns the options into the state that drawing uses. Runs again on update().
  function configure() {
    vertical = o.direction === 'vertical';
    setVar('--flow-line', asColor(o.color));
    setVar('--flow-line-end', asColor(o.colorEnd ?? o.color));
    setVar('--flow-line-width', asWidth(o.lineWidth));
    setVar('--flow-line-width-end', asWidth(o.lineWidthEnd ?? o.lineWidth));
    setVar('--flow-bg', o.background);
    setVar('--flow-bg-end', o.background);
    stops = (o.bounds || [])
      .map(b => b.map(v => parseFloat(v) / 100))
      .filter(b => b.length === 3 && b.every(Number.isFinite))
      .map(([d, a, b]) => [d, Math.min(a, b), Math.max(a, b)])
      .sort((a, b) => a[0] - b[0]);
  }
  configure();

  if (o.target) {
    // Keep the canvas behind the target's content but above its background.
    if (getComputedStyle(o.target).position === 'static') o.target.style.position = 'relative';
    o.target.style.isolation = 'isolate';
  }
  (o.target || document.body).prepend(canvas);
  const computed = getComputedStyle(canvas);
  const ctx = canvas.getContext('2d');

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const scrollPos = () => (o.scroller ? o.scroller.scrollTop : window.scrollY);
  const scrollRange = () => {
    const el = o.scroller || document.documentElement;
    return Math.max(1, el.scrollHeight - el.clientHeight);
  };
  const scrollDepth = () => clamp(scrollPos() / scrollRange(), 0, 1);

  // [min, max] at a scroll depth, easing in and out of every stop.
  function boundsAt(d) {
    if (!stops.length) return [0, 1];
    const n = stops.findIndex(s => s[0] > d);
    if (n === 0) return [stops[0][1], stops[0][2]];
    if (n < 0) return stops[stops.length - 1].slice(1);
    const a = stops[n - 1], b = stops[n];
    let t = (d - a[0]) / (b[0] - a[0]);
    t = t * t * (3 - 2 * t);
    return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  }

  // Paints one pixel to turn any CSS colour (oklch, color-mix...) into r, g, b, a.
  const swatch = document.createElement('canvas');
  swatch.width = swatch.height = 1;
  const sctx = swatch.getContext('2d', { willReadFrequently: true });
  function toRGBA(color) {
    sctx.clearRect(0, 0, 1, 1);
    sctx.fillStyle = color;
    sctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = sctx.getImageData(0, 0, 1, 1).data;
    return { lab: toLab([r, g, b]), a: a / 255 };
  }

  const lineStyle = () => [computed.color, computed.outlineColor,
    computed.textIndent, computed.letterSpacing].join('|');
  const lineCount = r => Math.round(r.lines * (w < 700 ? .7 : 1));

  let lineKey = '', graded = false, widths = [0, 0];
  let w = 0, h = 0, fades = [], raf = 0, last = 0;
  let flow = 0;                    // accumulated travel; scrolling adds to it
  let lastScroll = scrollPos();
  let bands = [];                  // where the lines gather, per point along them
  let vel = 0, energy = 0;         // smoothed velocity (-1..1) and agitation (0..1)
  let drag = 0, dragV = 0;         // springy vertical displacement
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, on: 0, ton: 0 };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    if (!w || !h) return;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bands = [];
    if (stops.length) glide();
    tint();
    draw();
  }

  function tint() {
    lineKey = lineStyle();
    widths = [computed.textIndent, computed.letterSpacing].map(v => parseFloat(v) || 0);
    graded = computed.color !== computed.outlineColor || widths[0] !== widths[1];
    const from = toRGBA(computed.color), to = toRGBA(computed.outlineColor);
    const mix = (a, b, t) => a + (b - a) * t;
    // One stroke per line: its own colour, fading towards both ends.
    fades = RIBBONS.map((r, i) => {
      const count = lineCount(r);
      const peak = [.68, .42, .30][i];
      return Array.from({ length: count }, (_, j) => {
        const t = count > 1 ? j / (count - 1) : 0;
        const rgb = fromLab(from.lab.map((v, n) => mix(v, to.lab[n], t))).join(', ');
        const a = r.alpha * o.opacity * mix(from.a, to.a, t);
        const g = ctx.createLinearGradient(0, 0, vertical ? 0 : w, vertical ? h : 0);
        g.addColorStop(0, `rgba(${rgb}, ${a * .25})`);
        g.addColorStop(peak, `rgba(${rgb}, ${a})`);
        g.addColorStop(1, `rgba(${rgb}, ${a * .2})`);
        return g;
      });
    });
  }

  // "len" runs along the lines and "across" runs over them.
  const geometry = () => {
    const len = vertical ? h : w;
    return { len, across: vertical ? w : h, dx: Math.max(8, len / 180) };
  };

  // Moves each point's band straight to its new place, in two stages so it
  // starts and ends softly. Without dt, it is placed there at once.
  function glide(dt) {
    const { len, dx } = geometry();
    const on = w >= o.boundsMinWidth;
    const depth = scrollDepth(), range = scrollRange();
    for (let x = -dx, n = 0; x <= len + dx; x += dx, n++) {
      // Vertical lines run down the page, so each point uses the depth of the
      // content beside it; mid-screen is exactly the current scroll depth.
      const [min, max] = on ? boundsAt(depth + (vertical ? (x - len / 2) / range : 0)) : [0, 1];
      const b = bands[n];
      if (!dt || !b) {
        bands[n] = { leadMin: min, leadMax: max, min, max };
      } else {
        b.leadMin = ease(b.leadMin, min, 7, dt);
        b.leadMax = ease(b.leadMax, max, 7, dt);
        b.min = ease(b.min, b.leadMin, 7, dt);
        b.max = ease(b.max, b.leadMax, 7, dt);
      }
    }
  }

  // Bounds added later glide in from the full width.
  function startBandsFull() {
    const { len, dx } = geometry();
    for (let x = -dx, n = 0; x <= len + dx; x += dx, n++) {
      bands[n] = { leadMin: 0, leadMax: 1, min: 0, max: 1 };
    }
  }

  function step(dt) {
    const pos = scrollPos();
    // 2400 px/s counts as a full-strength scroll.
    const target = clamp((pos - lastScroll) / dt / 2400, -1, 1) * o.scrollStrength;
    lastScroll = pos;

    if (stops.length || bands.length) glide(dt); // glides back if bounds are removed

    vel = ease(vel, target, Math.abs(target) > Math.abs(vel) ? 9 : 2.4, dt);
    const push = Math.min(Math.abs(target), 1.5);
    energy = ease(energy, push, push > energy ? 7 : 1.1, dt);

    // Underdamped spring: the ribbons trail the scroll, then settle.
    dragV += ((-vel - drag) * 38 - dragV * 6.5) * dt;
    drag += dragV * dt;

    flow += dt * (o.speed * .42 + vel * 9);

    mouse.x = ease(mouse.x, mouse.tx, 3, dt);
    mouse.y = ease(mouse.y, mouse.ty, 3, dt);
    mouse.on = ease(mouse.on, mouse.ton, 2.5, dt);
  }

  function draw() {
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);
    ctx.lineJoin = 'round';

    // Narrow screens show a crop of the wave, not a squashed one.
    const { len, across, dx } = geometry();
    const ref = Math.max(len, 1000);
    const size = vertical ? clamp(w, 560, Math.max(h, 560)) : h;
    const m = mouse.on * o.mouseStrength;
    const mx = vertical ? mouse.y : mouse.x, my = vertical ? mouse.x : mouse.y;
    const px = (mx / len - .5) * m, py = (my / across - .5) * m;
    const reach = clamp(w * .16, 110, 240);

    // Per point along the lines: where the band starts, how wide it is, and how
    // much to shrink the waves so they fit in it. Without bounds: 0, 1, 1.
    const lo = [], wide = [], fit = [];
    for (let x = -dx, n = 0; x <= len + dx; x += dx, n++) {
      const b = bands[n] || { min: 0, max: 1 };
      lo[n] = b.min * across;
      wide[n] = (b.max - b.min) * across;
      fit[n] = Math.min(1, wide[n] / Math.min(size, across));
    }

    RIBBONS.forEach((r, i) => {
      const count = lineCount(r);
      const t = flow * r.rate * TAU * .55 + r.phase;
      const amp = r.amp * size * (1 + energy * .55);
      const spread = r.spread * size * (1 + energy * .7);
      const sway = drag * r.lag * size * .10 + py * 22 * r.depth;
      const shift = px * .22 * r.depth;

      for (let j = 0; j < count; j++) {
        const u = count > 1 ? (j / (count - 1)) * 2 - 1 : 0;
        ctx.strokeStyle = fades[i][j];
        const thickness = widths[0] + (widths[1] - widths[0]) * (u + 1) / 2;
        if (!(thickness > 0)) continue;
        ctx.lineWidth = thickness;
        // When graded, keep the outer lines strong enough to show it.
        ctx.globalAlpha = 1 - (graded ? .25 : .6) * Math.abs(u);
        ctx.beginPath();
        for (let x = -dx, n = 0; x <= len + dx; x += dx, n++) {
          const s = (x / ref) * TAU;
          const wave =
            Math.sin(s * r.k + t + shift + u * .55) +
            .42 * Math.sin(s * r.k * 1.9 - t * .7 + u * .9 + r.phase) +
            energy * .16 * Math.sin(s * 3.1 + t * 1.6 + u * 1.7);
          // The fan passes through zero, which is where a ribbon folds over.
          const fan = Math.sin(s * r.twist + t * .8 + r.phase * 1.7 + shift);
          let y = lo[n] + r.y * wide[n] +
            fit[n] * (sway + wave * amp + u * spread * (.12 + .88 * fan));
          if (m > .002) {
            const gx = (x - mx) / reach, gy = (y - my) / reach;
            const d = gx * gx + gy * gy;
            if (d < 6) y += gy * Math.exp(-d) * 34 * m; // lines part gently
          }
          const X = vertical ? y : x, Y = vertical ? x : y;
          if (x < 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
        }
        ctx.stroke();
      }
    });
    ctx.globalAlpha = 1;
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, .05);
    last = now;
    if (dt <= 0) return;
    step(dt);
    if (lineStyle() !== lineKey) tint();
    draw();
  }

  function start() {
    cancelAnimationFrame(raf);
    lastScroll = scrollPos();
    last = performance.now();
    if (still.matches) draw(); // reduced motion: one still frame
    else raf = requestAnimationFrame(frame);
  }

  function onMove(e) {
    if (e.pointerType === 'touch') return;
    const b = canvas.getBoundingClientRect();
    mouse.tx = e.clientX - b.left;
    mouse.ty = e.clientY - b.top;
    if (mouse.on < .01) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
    mouse.ton = 1;
  }
  const onLeave = () => { mouse.ton = 0; };

  // Covers reduced motion, where no frames are running to notice a change.
  const onColor = () => { if (w && h) { tint(); draw(); } };
  canvas.addEventListener('transitionend', onColor);

  // Reduced motion has no running frames, but the lines must still keep clear
  // of the copy, so they are redrawn in place as the page scrolls.
  const onScroll = () => {
    if (!still.matches || !stops.length) return;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => { glide(); draw(); });
  };
  (o.scroller || window).addEventListener('scroll', onScroll, { passive: true });

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  window.addEventListener('pointermove', onMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);
  still.addEventListener('change', start);
  resize();
  start();

  return {
    canvas,
    update(changes) {
      const { target, scroller } = o;
      const wasVertical = vertical;
      merge(changes);
      Object.assign(o, { target, scroller });
      configure();
      if (vertical !== wasVertical) resize();
      if (!w || !h) return;
      // Bounds glide to their new place, unless the visitor wants no motion.
      if (still.matches) glide();
      else if (stops.length && !bands.length) startBandsFull();
      tint();
      draw();
    },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      (o.scroller || window).removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      still.removeEventListener('change', start);
      canvas.remove();
    }
  };
}

window.FlowLines = createFlowLines;
if (!script || !('manual' in script.dataset)) {
  const go = () => { window.flowLines = createFlowLines(window.flowLinesOptions); };
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
}
})();
