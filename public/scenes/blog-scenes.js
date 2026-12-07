// Blog stick scenes: one scene per written entry, registered by id.
// Load after stick.js. Use as <stick-scene scene="<id>" play="view"></stick-scene>.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const {
    C, E, P, mix, legs, walkSeg, fig, inkFill, rr, ln, text, seg, breathe, pulse, lp,
    sparks, tickBadge, tick, bubble, words, pill, arrow, arcArrow, circle, poly, plane, floatText, win, term,
  } = R;

  const INK = '#141414';
  const RED = '#c0392b';
  const BLUE = '#3b6fa0';
  const TEAL = '#3d7a8c';
  const TEAL_FAR = '#a9c9d1';
  const HOME = { hF: [12, -60], hB: [-4, -52] };

  function box(g, x, y, w, h, fill, r, lw, col) {
    rr(g, x, y, w, h, r == null ? 4 : r);
    inkFill(g, fill || C.paper, lw == null ? 1.4 : lw, col);
  }

  function line(g, x0, y0, x1, y1, lw, col) {
    ln(g, x0, y0, x1, y1, lw || 1.6, col || C.ink);
  }

  const PURPLE = '#7c5cbf';
  const GREEN = '#2f855a';
  const GREEN_SOFT = '#eef7f0';
  const RED_SOFT = '#fdecec';
  const CONSOLE = '#2b2b2b';
  const CREAM = '#fffaf0';
  const BUTTER = '#fdf0cf';

  function dashed(g, x, y, w, h, r, col) {
    g.save();
    g.strokeStyle = col || C.faint;
    g.lineWidth = 1.2;
    g.setLineDash([4, 3]);
    rr(g, x, y, w, h, r);
    g.stroke();
    g.restore();
  }

  function typeOf(s, k) {
    return s.slice(0, Math.round(Math.max(0, Math.min(1, k)) * s.length));
  }

  const lerp = (a, b, k) => a + (b - a) * k;

  // ---------- the beat clock, shared by every option ----------
  function beats(T) {
    const at = (a, b) => (T < 0 ? 0 : seg(T, a, b));
    const pop = (a, b) => (T < 0 ? 0 : E.back(seg(T, a, b)));
    return {
      press: T < 0 ? 0 : E.in(seg(T, 0.48, 0.6)) * (1 - E.out(seg(T, 0.62, 0.8))),
      directK: at(0.82, 1.3),
      blockK: pop(1.28, 1.6),
      consoleK: at(1.42, 1.78),
      directOut: at(3.85, 4.15),
      curlK: at(2.15, 2.6),
      curlOk: pop(2.62, 2.82),
      nodeK: at(2.98, 3.5),
      nodeOk: pop(3.52, 3.72),
      proxyK: at(4.05, 4.45),
      upK: at(4.45, 4.8),
      ytOk: pop(4.82, 5.05),
      fillK: at(5.05, 5.95),
      appOk: pop(5.88, 6.12),
      capA: T < 0 ? 1 : 1 - seg(T, 2.85, 3.15),
      capB: at(5.7, 6.0),
    };
  }

  function captions(g, b, capY) {
    g.save();
    if (b.capA > 0.02) {
      g.save();
      g.globalAlpha *= b.capA;
      text(g, 'blocked in the browser', 0, capY, 10.5, C.muted);
      g.restore();
    }
    if (b.capB > 0.02) {
      g.save();
      g.globalAlpha *= b.capB;
      text(g, 'the proxy fetches it', 0, capY, 10.5, INK);
      g.restore();
    }
    g.restore();
  }

  function drawBrowserMini(g, r, o) {
    win(g, r.x, r.y, r.w, r.h, 'browser', C.paper);
    box(g, r.x + 6, r.y + 18, r.w - 12, 11, C.chip, 3, 0);
    text(g, '127.0.0.1:5500', r.x + 10, r.y + 26.5, 6.4, C.muted, 'left');
    box(g, r.x + 6, r.y + 36, r.w - 40, 16, C.paper, 3, 1.1, C.faint);
    text(g, 'youtube.com/watch', r.x + 10, r.y + 47, 6.4, C.muted, 'left');
    box(g, r.x + r.w - 32, r.y + 36 + o.press * 1.2, 26, 16, INK, 3, 0);
    text(g, 'Fetch', r.x + r.w - 19, r.y + 47 + o.press * 1.2, 6.8, C.paper);
  }

  function drawPage(g, r, o) {
    const failA = 1 - Math.min(1, o.fillK * 3);
    win(g, r.x, r.y, r.w, r.h, 'youtube.com', C.paper);
    box(g, r.x + 6, r.y + 18, r.w - 12, 11, C.chip, 3, 0);
    text(g, 'youtube.com/watch', r.x + 10, r.y + 26.5, 6.4, C.muted, 'left');
    const bx = r.x + 6, by = r.y + 34, bw = r.w - 12, bh = r.h - 40;

    if (failA > 0.02) {
      g.save();
      g.globalAlpha *= failA;
      dashed(g, bx, by, bw, bh, 4, o.blockK > 0.02 ? '#e3b0b0' : C.faint);
      if (o.blockK < 0.02) {
        text(g, 'no page yet', bx + bw / 2, by + bh / 2 + 2, 6.6, C.faint);
      } else {
        g.save();
        g.globalAlpha *= Math.min(1, o.blockK);
        g.translate(bx + bw / 2, by + 14);
        g.scale(o.blockK, o.blockK);
        ln(g, -4, -4, 4, 4, 2, RED);
        ln(g, -4, 4, 4, -4, 2, RED);
        g.restore();
        text(g, 'CORS blocked', bx + bw / 2, by + 29, 7.2, RED);
        text(g, 'the browser cannot read this page', bx + bw / 2, by + 39, 5.6, C.muted);
      }
      g.restore();
    }

    if (o.fillK > 0.02) {
      g.save();
      g.globalAlpha *= Math.min(1, o.fillK);
      box(g, bx, by, bw, bh, '#f5faf6', 4, 1.2, '#a8cdb4');
      box(g, bx + 5, by + 5, 34, 24, CONSOLE, 3, 0);
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.moveTo(bx + 17, by + 10);
      g.lineTo(bx + 17, by + 24);
      g.lineTo(bx + 27, by + 17);
      g.closePath();
      g.fill();
      text(g, 'video title', bx + 46, by + 14, 7.6, INK, 'left');
      g.fillStyle = C.soft;
      g.fillRect(bx + 46, by + 21, bw - 56, 2.2);
      g.fillRect(bx + 46, by + 27, bw - 70, 2.2);
      g.fillRect(bx + 46, by + 33, bw - 62, 2.2);
      if (o.appOk > 0.02) {
        g.save();
        g.globalAlpha *= Math.min(1, o.appOk);
        pill(g, bx + bw - 16, by + 10, '200', C.green, C.greenInk, 7.5);
        g.restore();
      }
      g.restore();
    }
  }

  function drawWideTerminal(g, r, o) {
    term(g, r.x, r.y, r.w, r.h, 'terminal');
    if (o.nodeOk > 0.02) {
      g.save();
      g.globalAlpha *= Math.min(1, o.nodeOk);
      circle(g, r.x + r.w - 12, r.y + 6.5, 2.6);
      inkFill(g, '#7fce8f', 0.8);
      g.restore();
    }
    const rows = [r.y + 30, r.y + 52, r.y + 74];
    const lx = r.x + 12, rx = r.x + r.w - 12;
    if (o.curlK > 0.01) {
      text(g, typeOf('$ curl youtube.com', o.curlK), lx, rows[0], 9, '#e8e8e8', 'left');
    }
    if (o.curlOk > 0.02) {
      g.save();
      g.globalAlpha *= Math.min(1, o.curlOk);
      text(g, '200', rx, rows[0], 9, '#7fce8f', 'right');
      g.restore();
    }
    if (o.nodeK > 0.01) {
      text(g, typeOf('$ node server.js', o.nodeK), lx, rows[1], 9, '#e8e8e8', 'left');
    }
    if (o.nodeOk > 0.02) {
      g.save();
      g.globalAlpha *= Math.min(1, o.nodeOk);
      text(g, 'listening :3000', rx, rows[1], 9, '#7fce8f', 'right');
      g.restore();
    }
    if (o.upK > 0.02) {
      text(g, 'GET /fetch', lx, rows[2], 9, '#e8e8e8', 'left');
    }
    if (o.ytOk > 0.02) {
      g.save();
      g.globalAlpha *= Math.min(1, o.ytOk);
      text(g, '200', rx, rows[2], 9, '#7fce8f', 'right');
      g.restore();
    }
  }

  // a padlock, open or shut
  function lock(g, x, y, s, open, col) {
    g.save();
    g.translate(x, y);
    g.scale(s || 1, s || 1);
    g.strokeStyle = col || INK;
    g.lineWidth = 1.6;
    g.lineCap = 'round';
    rr(g, -6, -1, 12, 9, 2);
    inkFill(g, C.paper, 1.6, col || INK);
    g.beginPath();
    if (open) {
      g.arc(3, -4, 3.6, Math.PI * 0.9, Math.PI * 2.05);
    } else {
      g.arc(0, -4, 3.6, Math.PI, Math.PI * 2);
    }
    g.stroke();
    g.restore();
  }

  // a chest x-ray thumbnail
  function scan(g, x, y, w, h) {
    box(g, x, y, w, h, '#1d1d1d', 3, 0, '#1d1d1d');
    g.save();
    g.strokeStyle = 'rgba(255,255,255,0.72)';
    g.lineWidth = 1.1;
    g.beginPath();
    g.ellipse(x + w / 2, y + h / 2, w * 0.16, h * 0.42, 0, 0, Math.PI * 2);
    g.stroke();
    for (let i = 0; i < 4; i++) {
      const ry = y + h * 0.24 + i * h * 0.14;
      g.beginPath();
      g.moveTo(x + w * 0.22, ry);
      g.quadraticCurveTo(x + w * 0.5, ry - h * 0.06, x + w * 0.78, ry);
      g.stroke();
      g.beginPath();
      g.moveTo(x + w * 0.22, ry + 2);
      g.quadraticCurveTo(x + w * 0.5, ry + h * 0.06, x + w * 0.78, ry + 2);
      g.stroke();
    }
    g.restore();
    box(g, x + w / 2 - 1.2, y + 4, 2.4, h - 8, 'rgba(255,255,255,0.35)', 0, 0, 'rgba(255,255,255,0.35)');
  }

  // an arrow-shaped sign board; dir 1 points right, dir -1 points left
  function sign(g, x, y, w, h, label, dir) {
    g.save();
    g.beginPath();
    if (dir === -1) {
      g.moveTo(x + w, y);
      g.lineTo(x + 12, y);
      g.lineTo(x, y + h / 2);
      g.lineTo(x + 12, y + h);
      g.lineTo(x + w, y + h);
    } else {
      g.moveTo(x, y);
      g.lineTo(x + w - 12, y);
      g.lineTo(x + w, y + h / 2);
      g.lineTo(x + w - 12, y + h);
      g.lineTo(x, y + h);
    }
    g.closePath();
    inkFill(g, C.butterSoft, 1.6, INK);
    text(g, label, x + (dir === -1 ? 18 : 10), y + h / 2 + 3, 8.2, INK, 'left');
    g.restore();
  }

  // one grey person in the crowd
  function crowdPerson(g, x, top, s, alpha) {
    g.save();
    g.globalAlpha *= alpha;
    g.fillStyle = C.soft;
    g.beginPath();
    g.arc(x, top + 8 * s, 6.4 * s, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.moveTo(x - 11 * s, 0);
    g.quadraticCurveTo(x - 10 * s, top + 13 * s, x, top + 14 * s);
    g.quadraticCurveTo(x + 10 * s, top + 13 * s, x + 11 * s, 0);
    g.closePath();
    g.fill();
    g.restore();
  }

  // tiny icons, drawn in local coordinates around 0,0
  function icBook(g, s) {
    const z = (s || 12) / 12;
    g.save();
    g.scale(z, z);
    g.strokeStyle = INK;
    g.lineWidth = 1.5;
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(-7, -5);
    g.quadraticCurveTo(-3.5, -6.5, 0, -4);
    g.quadraticCurveTo(3.5, -6.5, 7, -5);
    g.lineTo(7, 5);
    g.quadraticCurveTo(3.5, 3.5, 0, 6);
    g.quadraticCurveTo(-3.5, 3.5, -7, 5);
    g.closePath();
    g.stroke();
    ln(g, 0, -4, 0, 6, 1.4, INK);
    g.restore();
  }

  function icChat(g, s) {
    const z = (s || 12) / 12;
    g.save();
    g.scale(z, z);
    g.strokeStyle = INK;
    g.lineWidth = 1.5;
    g.lineJoin = 'round';
    rr(g, -7, -6, 14, 10, 3);
    g.stroke();
    g.beginPath();
    g.moveTo(-2.5, 4);
    g.lineTo(-3.5, 7.2);
    g.lineTo(1.2, 4);
    g.stroke();
    g.restore();
  }

  function icSpark(g, s) {
    const z = (s || 14) / 14;
    g.save();
    g.scale(z, z);
    g.strokeStyle = INK;
    g.lineWidth = 1.4;
    g.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.26;
      ln(g, Math.cos(a) * 6.2, Math.sin(a) * 6.2, Math.cos(a) * 8.6, Math.sin(a) * 8.6, 1.3, INK);
    }
    g.restore();
  }

  function icGlobe(g, s) {
    const z = (s || 12) / 12;
    g.save();
    g.scale(z, z);
    g.strokeStyle = C.greenInk;
    g.lineWidth = 1.3;
    circle(g, 0, 0, 5.6);
    g.stroke();
    g.beginPath();
    g.ellipse(0, 0, 2.4, 5.6, 0, 0, Math.PI * 2);
    g.stroke();
    ln(g, -5.6, 0, 5.6, 0, 1.2, C.greenInk);
    g.restore();
  }

  function walker(g, k, t) {
    const ph = (t * 1.37 + 0.18) % 1;
    const sw = Math.sin(ph * Math.PI * 2);
    const sc = k || 1;
    g.save();
    g.scale(sc, sc);
    g.strokeStyle = INK;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    circle(g, 0, -38, 4);
    g.lineWidth = 1.9;
    g.stroke();
    g.lineWidth = 2.4;
    ln(g, 0, -33, 0, -16, 2.4, INK);
    // arms, opposite to the legs
    ln(g, 0, -29, -7 * sw, -20, 1.8, INK);
    ln(g, 0, -29, 7 * sw, -20, 1.8, INK);
    // legs
    const f = sw * 8;
    ln(g, 0, -16, f, -2 - Math.max(0, f) * 0.45, 2.2, INK);
    ln(g, 0, -16, -f, -2 - Math.max(0, -f) * 0.45, 2.2, INK);
    g.restore();
  }

  function bench(g, x0, x1, top) {
    box(g, x0, top, x1 - x0, 6, C.wood, 2);
    ln(g, x0 + 12, top + 6, x0 + 8, 0, 2.2);
    ln(g, x1 - 12, top + 6, x1 - 8, 0, 2.2);
  }

  function standEasel(g, x0, x1, yb) {
    ln(g, x0, yb, x0 - 8, 0, 2.2);
    ln(g, x1, yb, x1 + 8, 0, 2.2);
  }

  function robot(g, x, pose, glow, happy, blink) {
    return fig(g, pose, x, 0, {
      bot: { col: '#d97757', dark: '#a8553a', glow, blink, happy },
      far: '#e8b7a3',
    });
  }

  // 1. TUI vs CLI. The same repository task in both interfaces: the CLI takes a typed command and
  // prints text, the TUI shows the same information as panels navigated with keys.
  SC['tui-vs-cli'] = {
    dur: 6.6,
    width: 380,
    label: 'A CLI terminal receives a typed git status command and prints its text output, while a TUI shows the same repository as panels navigated with keys.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const fade = T < 0 ? 0 : 1 - seg(T, this.dur - 0.5, this.dur);
      const typeK = T < 0 ? 0 : seg(T, 0.5, 1.3);
      const outK = T < 0 ? 0 : seg(T, 1.3, 2.3);
      const navK = T < 0 ? 0 : seg(T, 2.2, 4.0);

      // Two windows, same size, one per interface.
      const LW = { x: -178, y: -178, w: 168, h: 150 };
      const RW = { x: 10, y: -178, w: 168, h: 150 };

      term(g, LW.x, LW.y, LW.w, LW.h, 'CLI');
      win(g, RW.x, RW.y, RW.w, RW.h, 'TUI');

      // CLI: a prompt that types, a cursor, then a text stream.
      const cmd = 'git status';
      const shown = cmd.slice(0, Math.round(typeK * cmd.length));
      const promptX = LW.x + 10;
      const promptY = LW.y + 30;
      text(g, '$ ' + shown, promptX, promptY, 8.5, '#e6e6e6', 'left');
      const caret = pulse(t, 1.1, 0, 0.55);
      if (caret > 0.35) {
        const cx = promptX + 10 + shown.length * 4.35;
        g.fillStyle = '#e6e6e6';
        g.fillRect(cx, promptY - 7.5, 4, 9);
      }

      const lines = [
        ['On branch main', '#cfcfcf'],
        ['Changes not staged for commit:', '#cfcfcf'],
        ['  modified: index.md', '#e8c07d'],
        ['  modified: about.md', '#e8c07d'],
        ['no changes added to commit', '#8f8f8f'],
      ];
      lines.forEach(([s, col], i) => {
        const k = seg(outK, i * 0.13, i * 0.13 + 0.35) * fade;
        if (k > 0) {
          g.save();
          g.globalAlpha *= k;
          text(g, s, LW.x + 10, LW.y + 47 + i * 13, 7.8, col, 'left');
          g.restore();
        }
      });

      // TUI: the same repository as a panel layout.
      const px = RW.x + 6;
      const py = RW.y + 21;
      const sideW = 52;
      const mainX = px + sideW + 4;
      const mainW = RW.w - sideW - 16;
      const paneH = 104;

      // sidebar
      box(g, px, py, sideW, paneH, C.paper, 2);
      text(g, 'files', px + sideW / 2, py + 11, 7.5, C.muted);
      ln(g, px, py + 15, px + sideW, py + 15, 1, C.faint);
      const rows = [
        ['M', 'index.md'],
        ['M', 'about.md'],
      ];
      const sel = T < 0 ? 0 : navK * (rows.length - 1);
      rows.forEach(([tag, name], i) => {
        const ry = py + 30 + i * 16;
        const near = 1 - Math.min(1, Math.abs(sel - i));
        if (near > 0) {
          g.save();
          g.globalAlpha *= 0.14 * near * (T < 0 ? 1 : 1);
          g.fillStyle = C.ink;
          g.fillRect(px + 2, ry - 9, sideW - 4, 13);
          g.restore();
        }
        text(g, tag, px + 7, ry, 7.5, C.amber, 'left');
        text(g, name, px + 16, ry, 7.5, C.ink, 'left');
      });

      // main pane, content depends on the selected file
      box(g, mainX, py, mainW, paneH, C.paper, 2);
      text(g, sel < 0.5 ? 'index.md' : 'about.md', mainX + mainW / 2, py + 11, 7.5, C.muted);
      ln(g, mainX, py + 15, mainX + mainW, py + 15, 1, C.faint);
      for (let i = 0; i < 5; i++) {
        const y = py + 26 + i * 11;
        const add = (i + (sel < 0.5 ? 0 : 2)) % 3 !== 0;
        g.fillStyle = add ? C.green : C.red;
        g.fillRect(mainX + 5, y - 5, mainW - 10, 7);
        ln(g, mainX + 8, y - 1.5, mainX + mainW - 8 - ((i * 17) % 24), y - 1.5, 1.2, add ? C.greenInk : C.redInk);
      }

      // status bar
      box(g, px, py + paneH + 4, RW.w - 16, 15, C.chip, 2);
      text(g, 'main', px + 8, py + paneH + 14, 7, C.ink, 'left');
      text(g, '2 modified', px + sideW + 8, py + paneH + 14, 7, C.muted, 'left');
      text(g, '↑↓ move   enter open', px + RW.w - 28, py + paneH + 14, 7, C.muted, 'right');

      // captions under each window
      const capA = T < 0 ? 1 : fade;
      g.save();
      g.globalAlpha *= capA;
      text(g, 'type the command', LW.x + LW.w / 2, -12, 8.5, C.muted);
      text(g, 'pick from panels', RW.x + RW.w / 2, -12, 8.5, C.muted);
      g.restore();
    },
  };


  // 2. AI-ready docs, following the storyboard: the doc catches the eye, the agent slides in,
  // its eyes scan the marked line, the information flows into the agent, and it understands.
  SC['ai-ready-docs'] = {
    dur: 5.2,
    width: 380,
    label: 'A documentation page marks an important line, an agent slides in, scans that line, pulls the information into itself, and understands it.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const out = T < 0 ? 0 : 1 - seg(T, this.dur - 0.5, this.dur);
      const focus = T < 0 ? 0 : E.soft(seg(T, 0.0, 0.9)) * out;
      const agent = T < 0 ? 0 : E.soft(seg(T, 1.0, 1.8));
      const scan = T < 0 ? 0 : seg(T, 2.0, 2.7) * out;
      const info = T < 0 ? 0 : seg(T, 3.0, 3.9) * out;
      const done = T < 0 ? 0 : E.back(seg(T, 4.0, 4.4)) * out;

      const ax = -100 - 60 * (1 - agent);
      const targetY = -120;

      // the page, drawn as a real docs interface
      win(g, 8, -178, 150, 146, 'docs.example');

      // sidebar
      text(g, 'Docs', 18, -150, 8, C.ink, 'left');
      ['Overview', 'Guides', 'Agents', 'API'].forEach((s, i) => {
        const y = -134 + i * 14;
        if (i === 2) {
          g.fillStyle = 'rgba(23,21,18,0.08)';
          g.fillRect(14, y - 8, 38, 11);
        }
        text(g, s, 18, y, 6.5, i === 2 ? C.ink : C.muted, 'left');
      });
      ln(g, 56, -160, 56, -42, 1, C.faint);

      // main column
      text(g, 'Guides / Agents', 62, -152, 6, C.muted, 'left');
      text(g, 'Agent-ready docs', 62, -140, 8.5, C.ink, 'left');
      ln(g, 62, -130, 142, -130, 2, '#d6d6d6');

      // the line worth reading
      if (focus > 0) {
        g.save();
        g.globalAlpha *= focus;
        rr(g, 60, targetY - 5, 86, 10, 2);
        g.fillStyle = 'rgba(253, 230, 138, 0.55)';
        g.fill();
        g.strokeStyle = C.amber;
        g.lineWidth = 1.4;
        g.stroke();
        g.restore();
      }
      ln(g, 62, targetY, 124, targetY, 2, '#b8b0a4');

      // code block
      rr(g, 62, -110, 86, 27, 3);
      inkFill(g, '#2b2b2b', 1.2);
      ln(g, 67, -101, 122, -101, 1.6, '#8f8f8f');
      ln(g, 67, -93, 108, -93, 1.6, '#8f8f8f');

      // package tabs
      ['npm', 'pnpm', 'yarn'].forEach((s, i) => {
        const tx = 62 + i * 26;
        rr(g, tx, -76, 22, 11, 2);
        inkFill(g, i === 0 ? C.butterSoft : C.paper, 1, i === 0 ? C.umber : C.faint);
        text(g, s, tx + 11, -68, 6, i === 0 ? C.umber : C.muted);
      });

      // footer chips
      pill(g, 78, -50, 'llms.txt', C.chip, C.muted, 6);
      pill(g, 118, -50, 'markdown', C.chip, C.muted, 6);

      // the agent
      function agentRobot(x, k, glowK, happy) {
        if (k <= 0) {
          return;
        }
        g.save();
        g.globalAlpha *= k;
        g.fillStyle = 'rgba(0,0,0,0.08)';
        g.beginPath();
        g.ellipse(x, 1.2, 30, 3, 0, 0, Math.PI * 2);
        g.fill();
        if (glowK > 0) {
          g.save();
          g.globalAlpha *= 0.4 * glowK;
          circle(g, x, -112, 32 + 8 * glowK);
          inkFill(g, C.butter, 0);
          g.restore();
        }
        // body
        rr(g, x - 15, -84, 30, 16, 8);
        inkFill(g, C.paper, 1.6);
        // head
        rr(g, x - 25, -132, 50, 42, 9);
        inkFill(g, happy ? '#e8f6ee' : C.paper, 1.8, happy ? C.greenInk : C.ink);
        // antenna
        ln(g, x, -132, x, -143, 2);
        circle(g, x, -146, 4);
        inkFill(g, glowK > 0.5 ? C.amber : C.paper, 1.6);
        // eyes and mouth
        circle(g, x - 10, -114, 3.2);
        inkFill(g, glowK > 0.5 ? C.amber : C.ink, 1);
        circle(g, x + 10, -114, 3.2);
        inkFill(g, glowK > 0.5 ? C.amber : C.ink, 1);
        ln(g, x - 6, -102, x + 6, -102, 1.6, C.faint);
        g.restore();
      }
      agentRobot(ax, agent, info, done > 0.5);
      if (agent > 0) {
        text(g, 'agent', ax, 16, 8, C.muted);
      }

      // eyes scan the marked line
      if (scan > 0) {
        const ex = ax + 26 + (44 - ax - 26) * scan;
        const ey = -114 + (targetY - 1 + 114) * scan;
        g.save();
        g.globalAlpha *= 0.7 * scan;
        g.strokeStyle = C.amber;
        g.lineWidth = 1.8;
        g.setLineDash([4, 5]);
        g.beginPath();
        g.moveTo(ax + 26, -114);
        g.lineTo(ex, ey);
        g.stroke();
        g.restore();
      }

      // the information comes back with the agent
      for (let i = 0; i < 3; i++) {
        const k = E.soft(seg(info, i * 0.16, 0.55 + i * 0.16));
        if (k > 0 && k < 1) {
          const dx = 44 + (ax + 30 - 44) * k;
          const dy = targetY - 1 + (-114 - (targetY - 1)) * k;
          circle(g, dx, dy, 2.6);
          inkFill(g, C.amber, 1);
        }
      }

      // understood
      if (done > 0) {
        tickBadge(g, ax + 36, -142, done, 8);
      }
    },
  };


  // 3. SearchApi benchmark. Two funnels, a stopwatch, a scale that tips.
  SC['searchapi'] = {
    dur: 7,
    width: 380,
    label: 'One query forks to two providers. Result slots drop into each lane: SerpApi fills all six, SearchApi fills three and leaves three empty. Time bars show the latency gap, price tags close it, and no side wins everything.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.3, this.dur);
      const at = (a, b) => (T < 0 ? 0 : seg(T, a, b));
      const pop = (a, b) => (T < 0 ? 0 : E.back(seg(T, a, b)));

      const queryK = pop(0.15, 0.45);
      const forkK = at(0.35, 0.7);
      const dropK = at(0.75, 1.9);
      const emptyK = at(2.0, 2.5);
      const timeK = at(2.5, 3.4);
      const priceK = pop(3.3, 3.7);

      const LANE = { l: -150, r: 30, w: 120 };
      const trayTop = -122, trayH = 100, cardH = 13, gap = 2.7;

      g.save();
      g.globalAlpha *= fade;

      // query chip and fork
      g.save();
      g.globalAlpha *= Math.min(1, queryK);
      g.translate(0, -178);
      g.scale(queryK, queryK);
      box(g, -38, -10, 76, 20, C.chip, 5);
      text(g, 'query', 0, 4, 8.5, INK);
      g.restore();
      if (forkK > 0.02) {
        g.save();
        g.globalAlpha *= forkK;
        ln(g, 0, -158, 0, -150, 1.5, C.faint);
        ln(g, -90, -150, 90, -150, 1.5, C.faint);
        ln(g, -90, -150, -90, -144, 1.5, C.faint);
        ln(g, 90, -150, 90, -144, 1.5, C.faint);
        g.restore();
      }

      // lane headers
      for (const side of ['l', 'r']) {
        const x = side === 'l' ? -90 : 90;
        const k = pop(side === 'l' ? 0.5 : 0.6, side === 'l' ? 0.8 : 0.9);
        if (k > 0.01) {
          g.save();
          g.globalAlpha *= Math.min(1, k);
          text(g, side === 'l' ? 'A' : 'B', x, -134, 9, INK);
          g.restore();
        }
      }

      // trays and cards
      for (const side of ['l', 'r']) {
        const x = side === 'l' ? LANE.l : LANE.r;
        dashed(g, x, trayTop, LANE.w, trayH, 6, C.line);
        const filled = side === 'l' ? 3 : 6;
        for (let i = 0; i < 6; i++) {
          const k = E.out3(seg(dropK, i * 0.1, 0.55 + i * 0.1));
          if (k <= 0.01) {
            continue;
          }
          const cy = trayTop + 7 + i * (cardH + gap) + (1 - k) * -18;
          const isFilled = i < filled;
          const eK = isFilled ? 0 : emptyK;
          g.save();
          g.globalAlpha *= Math.min(1, k);
          if (isFilled) {
            box(g, x + 8, cy, LANE.w - 16, cardH, C.paper, 3, 1.1, C.faint);
            ln(g, x + 14, cy + 4.5, x + LANE.w - 22, cy + 4.5, 1.1, C.soft);
            ln(g, x + 14, cy + 8.5, x + LANE.w - 40, cy + 8.5, 1.1, C.faint);
          } else {
            if (eK < 0.02) {
              box(g, x + 8, cy, LANE.w - 16, cardH, C.paper, 3, 1.1, C.faint);
            } else {
              g.save();
              g.globalAlpha *= eK;
              dashed(g, x + 8, cy, LANE.w - 16, cardH, 3, '#d9b0b0');
              text(g, 'empty', x + LANE.w / 2, cy + 9.5, 6, '#c58a8a');
              g.restore();
            }
          }
          g.restore();
        }
      }

      // time bars
      if (timeK > 0.02) {
        const bars = [
          { x: -150, len: 100, v: '4.44s' },
          { x: 30, len: 26, v: '0.63s' },
        ];
        bars.forEach((bar, i) => {
          const k = E.out3(seg(timeK, i * 0.12, 0.6 + i * 0.12));
          g.save();
          g.globalAlpha *= Math.min(1, k * 2);
          g.fillStyle = i === 0 ? '#e8c9c9' : '#c6ebc9';
          g.fillRect(bar.x, -14, bar.len * k, 6);
          text(g, bar.v, bar.x + bar.len * k + 6, -9, 6.8, C.muted, 'left');
          g.restore();
        });
        text(g, 'time', -150, -20, 6.4, C.faint, 'left');
      }

      // price tags
      if (priceK > 0.02) {
        const tags = [
          { x: -90, v: '$4', good: true },
          { x: 90, v: '$15', good: false },
        ];
        tags.forEach((tag) => {
          g.save();
          g.globalAlpha *= Math.min(1, priceK);
          g.translate(tag.x, 8);
          g.scale(priceK, priceK);
          g.rotate(-0.06);
          box(g, -26, -10, 52, 20, tag.good ? '#fdf0cf' : C.paper, 3, 1.2, tag.good ? '#dfc58b' : C.line);
          circle(g, -19, 0, 2);
          inkFill(g, C.paper, 1, tag.good ? '#dfc58b' : C.line);
          text(g, tag.v, 4, 3.5, 8.5, INK);
          g.restore();
        });
      }

      g.restore();
    },
  };

  // 4. Revealing module pattern. The outside label changes, the sealed value does not.
  SC['revealing-module'] = {
    dur: 7,
    width: 380,
    label: 'A code editor shows the return statement with lastResult copied into the object, and the console prints 8 then 0. The return line changes to getLastResult, and the console prints 8 then 8.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.3, this.dur);
      const at = (a, b) => (T < 0 ? 0 : seg(T, a, b));
      const pop = (a, b) => (T < 0 ? 0 : E.back(seg(T, a, b)));
      const typeK = at(0.2, 0.9);
      const runK = pop(1.2, 1.5);
      const staleK = pop(2.2, 2.5);
      const fixK = at(3.2, 3.9);
      const run2K = pop(4.2, 4.5);
      const goodK = pop(4.6, 4.9);

      const CW = { x: -180, y: -170, w: 360, h: 96 };
      const CO = { x: -180, y: -64, w: 360, h: 56 };

      g.save();
      g.globalAlpha *= fade;

      win(g, CW.x, CW.y, CW.w, CW.h, 'calculator.js', C.paper);
      const lx = CW.x + 12;
      const lines = [
        ['const calculator = (() => {', 30, C.muted],
        ['  let lastResult = 0;', 43, C.muted],
      ];
      lines.forEach(([s, dy, col]) => {
        if (typeK > dy / 100) {
          text(g, s, lx, CW.y + dy, 8, col, 'left');
        }
      });
      // line 3: the comment becomes the getter
      if (typeK > 0.56) {
        if (fixK < 0.5) {
          text(g, '  // ...add, subtract, multiply, divide', lx, CW.y + 56, 8, C.soft, 'left');
        } else {
          g.save();
          g.globalAlpha *= fixK;
          text(g, '  const getLastResult = () => lastResult;', lx, CW.y + 56, 8, GREEN, 'left');
          g.restore();
        }
      }
      // line 4 and the returned property
      if (typeK > 0.69) {
        text(g, '  return { add, subtract, multiply, divide,', lx, CW.y + 69, 8, INK, 'left');
      }
      if (typeK > 0.82) {
        if (fixK < 0.5) {
          text(g, 'lastResult };', lx + 48, CW.y + 82, 8, staleK > 0.5 ? RED : INK, 'left');
          if (staleK > 0.5) {
            g.save();
            g.strokeStyle = RED;
            g.lineWidth = 1.2;
            g.setLineDash([3, 2]);
            g.beginPath();
            g.moveTo(lx + 48, CW.y + 86);
            g.lineTo(lx + 86, CW.y + 86);
            g.stroke();
            g.restore();
          }
        } else {
          g.save();
          g.globalAlpha *= fixK;
          text(g, 'getLastResult };', lx + 48, CW.y + 82, 8, GREEN, 'left');
          g.restore();
        }
      }

      // console
      box(g, CO.x, CO.y, CO.w, CO.h, CONSOLE, 4, 0);
      text(g, 'console', CO.x + 10, CO.y + 13, 6.2, '#a3a3a3', 'left');
      if (runK > 0.02) {
        g.save();
        g.globalAlpha *= Math.min(1, runK);
        text(g, '> add(3, 5)  →  8', CO.x + 10, CO.y + 30, 8, '#e8e8e8', 'left');
        g.restore();
      }
      if (staleK > 0.02 && goodK < 0.5) {
        g.save();
        g.globalAlpha *= Math.min(1, staleK);
        text(g, '> lastResult  →  0', CO.x + 10, CO.y + 44, 8, '#f08a8a', 'left');
        g.restore();
      }
      if (goodK > 0.02) {
        g.save();
        g.globalAlpha *= Math.min(1, goodK);
        text(g, '> getLastResult()  →  8', CO.x + 10, CO.y + 44, 8, '#7fce8f', 'left');
        g.restore();
      }

      g.restore();
    },
  };

  // 5. CORS. A courier with a parcel is stopped, the guard checks the origin, the gate lifts.
  SC['cors'] = {
    dur: 7,
    width: 380,
    label: 'Two equal screens above the terminal. The browser holds only an input and a button. The page screen is the output: the direct call is blocked with a CORS error, then the browser calls the terminal, the terminal fetches the page, and the page shows the video title.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const b = beats(T);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.3, this.dur);
      const BW = { x: -140, y: -186, w: 120, h: 84 };
      const PG = { x: 20, y: -186, w: 120, h: 84 };
      const TW = { x: -100, y: -76, w: 200, h: 88 };

      g.save();
      g.globalAlpha *= fade;
      drawBrowserMini(g, BW, b);
      drawPage(g, PG, b);
      drawWideTerminal(g, TW, b);

      // the direct call, from the browser to the page, blocked
      if (b.directK > 0 && b.directOut < 0.98) {
        g.save();
        g.globalAlpha *= 1 - b.directOut;
        arrow(g, [[-20, -170], [12, -170]], { lw: 1.9, col: C.muted, head: 6, k: b.directK });
        if (b.blockK > 0.02) {
          g.save();
          g.globalAlpha *= Math.min(1, b.blockK);
          g.translate(12, -170);
          g.scale(b.blockK, b.blockK);
          ln(g, -4, -4, 4, 4, 2.4, RED);
          ln(g, -4, 4, 4, -4, 2.4, RED);
          g.restore();
        }
        g.restore();
      }

      // the fix: browser to terminal, then terminal to the page
      if (b.proxyK > 0.02) {
        arrow(g, [[-90, -102], [-90, -76]], { lw: 2.1, col: C.greenInk, head: 6, k: b.proxyK });
        g.save();
        g.globalAlpha *= Math.min(1, b.proxyK * 2);
        text(g, '/fetch', -76, -88, 6.6, C.greenInk, 'left');
        g.restore();
      }
      if (b.upK > 0.02) {
        arrow(g, [[60, -76], [60, -102]], { lw: 2.1, col: C.greenInk, head: 6, k: b.upK });
        if (b.ytOk > 0.02) {
          g.save();
          g.globalAlpha *= Math.min(1, b.ytOk);
          pill(g, 84, -88, '200', C.green, C.greenInk, 7.5);
          g.restore();
        }
      }

      g.restore();
      captions(g, b, 30);
    },
  };

  // 6. Form validation UX. The same form under :invalid and :user-invalid: the first cries
  // wolf on load, the second waits until the field is touched, then clears when it is fixed.
  SC['form-validation'] = {
    dur: 6.6,
    width: 380,
    label: 'The invalid form shows a required error on load. An arrow points to the same form done right: it stays quiet, shows the error only after the user interacts with the field, then turns green when the email is fixed.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.5, this.dur);
      const early = T < 0 ? 0 : E.back(seg(T, 0.4, 0.8)) * fade;
      const handover = T < 0 ? 0 : E.soft(seg(T, 0.9, 1.5)) * (1 - seg(T, this.dur - 0.5, this.dur));
      const typeK = T < 0 ? 0 : seg(T, 1.6, 2.3);
      const blurErr = T < 0 ? 0 : E.back(seg(T, 2.4, 2.7)) * (1 - seg(T, 3.5, 3.7));
      const fixK = T < 0 ? 0 : seg(T, 3.3, 3.9);
      const okK = T < 0 ? 0 : E.back(seg(T, 4.0, 4.3)) * fade;

      const LW = -178;
      const RW = 28;
      const W = 150;

      function field(x, y, w, value, state, typed, ok) {
        rr(g, x, y, w, 16, 3);
        inkFill(
          g,
          state === 1 ? '#fdecec' : state === 2 ? '#e8f6ee' : C.paper,
          1.4,
          state === 1 ? RED : state === 2 ? C.greenInk : C.faint,
        );
        text(g, value, x + 6, y + 11, 7, typed ? C.ink : C.faint, 'left');
        if (state === 1) {
          text(g, '!', x + w - 9, y + 12, 8, RED);
        }
        if (state === 2) {
          tick(g, x + w - 10, y + 8, ok, 0.8, C.greenInk);
        }
      }

      function form(x0, title, email, errK, ok, typed) {
        win(g, x0, -180, W, 156, title);
        const x = x0 + 10;
        box(g, x, -162, W - 20, 128, C.paper, 6);
        text(g, 'Create account', x + (W - 20) / 2, -150, 8.5, C.ink);

        text(g, 'Name', x + 8, -138, 6.5, C.muted, 'left');
        field(x + 8, -134, W - 36, 'Ada Lovelace', 0, true, 0);

        text(g, 'Email', x + 8, -112, 6.5, C.muted, 'left');
        field(x + 8, -108, W - 36, email || 'you@example.com', errK > 0.5 ? 1 : ok > 0.5 ? 2 : 0, typed, ok);

        if (errK > 0.05) {
          g.save();
          g.globalAlpha *= errK;
          circle(g, x + 12, -89, 2);
          inkFill(g, RED, 0);
          text(g, 'Enter a valid email', x + 18, -86, 6.5, RED, 'left');
          g.restore();
        }

        text(g, 'Password', x + 8, -76, 6.5, C.muted, 'left');
        field(x + 8, -72, W - 36, '••••••••', 0, true, 0);

        rr(g, x + 8, -50, W - 36, 15, 3);
        inkFill(g, C.ink, 0);
        text(g, 'Create account', x + (W - 20) / 2, -40, 7, C.paper);
      }

      const typedEmail = 'ada@'.slice(0, Math.round(typeK * 4));
      const fixedEmail = typedEmail + 'mail.co'.slice(0, Math.round(fixK * 7));

      form(LW, ':invalid', '', early, 0, false);

      // the better form waits its turn, dimmed, until the handover
      g.save();
      g.globalAlpha *= 0.32 + 0.68 * handover;
      form(RW, ':user-invalid', fixedEmail, blurErr, okK, true);
      g.restore();

      // the handover from the problem form to the better one
      if (handover > 0) {
        arrow(g, [[-24, -100], [24, -100]], { lw: 2, col: C.muted, head: 7, k: handover });
      }

      const cap = T < 0 ? 1 : fade;
      g.save();
      g.globalAlpha *= cap;
      text(g, 'error on load', LW + W / 2, -10, 8.5, RED);
      text(g, 'error after interaction', RW + W / 2, -10, 8.5, C.muted);
      g.restore();
    },
  };


  // 7. Never run out of ideas. Turn the valve, the well refills.
  SC['ideas'] = {
    dur: 7.0,
    width: 380,
    label: 'Three activities sit on the left: reading a book, walking, and talking. An idea travels from them into a phone note. The note opens, is published as New article, and returns to the notes list.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.3, this.dur);
      const caret = pulse(t, 1.0, 0.1, 0.5);

      const actK = [0.55, 0.9, 1.25].map((s) => (T < 0 ? 0 : E.back(seg(T, s, s + 0.42))));
      const pulseK = T < 0 ? 0 : Math.sin(Math.PI * seg(T, 1.9, 2.3));
      const sparkK = T < 0 ? 0 : seg(T, 2.12, 2.42);
      const arrowK = T < 0 ? 0 : E.io(seg(T, 2.2, 2.7));
      const chipK = T < 0 ? 0 : E.io(seg(T, 2.62, 3.0));
      const writeK = T < 0 ? 0 : seg(T, 2.94, 3.36);
      const pinK = T < 0 ? 0 : E.back(seg(T, 3.3, 3.58));
      const closeK = T < 0 ? 0 : E.io(seg(T, 5.5, 5.85));
      const openK = T < 0 ? 0 : E.io(seg(T, 3.6, 4.0)) * (1 - closeK);
      const linesK = T < 0 ? 0 : seg(T, 3.95, 4.9);
      const pressK = T < 0 ? 0 : E.in(seg(T, 4.92, 5.1)) * (1 - E.out(seg(T, 5.15, 5.3)));
      const pubK = T < 0 ? 0 : E.back(seg(T, 5.12, 5.4));
      const backK = closeK;
      const actDim = 1 - 0.42 * seg(T, 3.95, 4.35) * (1 - seg(T, 6.05, 6.4));
      const capA = T < 0 ? 1 : 1 - seg(T, 0.9, 1.15);
      const capB = T < 0 ? 0 : seg(T, 6.05, 6.4);

      const PH = { x: -22, y: -152, w: 150, h: 180 };
      const SX = -15, SY = -143, SW = 136, SH = 162;
      const TOP_ROW_Y = SY + 57;

      g.save();
      g.globalAlpha *= fade;

      // ---- activities, left of the app ----
      const ROWS = [-122, -84, -46];
      const AXX = -150;
      const pulseAt = (k) => 1 + 0.09 * pulseK * k;
      const enter = (i) => ({
        a: Math.min(1, actK[i] * 1.6),
        dx: -26 * (1 - actK[i]),
        sc: 0.82 + 0.18 * actK[i],
      });

      // reading
      {
        const e = enter(0);
        if (e.a > 0.01) {
          g.save();
          g.globalAlpha *= e.a * actDim;
          g.translate(AXX + e.dx, ROWS[0]);
          g.scale(e.sc * pulseAt(1), e.sc * pulseAt(1));
          icBook(g, 24);
          g.restore();
          g.save();
          g.globalAlpha *= e.a * actDim;
          text(g, 'read', -123 + e.dx * 0.5, ROWS[0] + 3, 8.5, C.muted, 'left');
          g.restore();
        }
      }
      // walking, a small figure that keeps a stride
      {
        const e = enter(1);
        if (e.a > 0.01) {
          g.save();
          g.globalAlpha *= e.a * actDim;
          g.translate(AXX + e.dx, ROWS[1] + 24);
          g.rotate((-4 * Math.PI) / 180);
          g.scale(e.sc, e.sc);
          walker(g, pulseAt(0.4), t);
          g.restore();
          g.save();
          g.globalAlpha *= e.a * actDim;
          text(g, 'walk', -123 + e.dx * 0.5, ROWS[1] + 3, 8.5, C.muted, 'left');
          g.restore();
        }
      }
      // talking
      {
        const e = enter(2);
        if (e.a > 0.01) {
          g.save();
          g.globalAlpha *= e.a * actDim;
          g.translate(AXX + e.dx, ROWS[2]);
          g.scale(e.sc * pulseAt(1), e.sc * pulseAt(1));
          icChat(g, 24);
          g.restore();
          g.save();
          g.globalAlpha *= e.a * actDim;
          text(g, 'talk', -123 + e.dx * 0.5, ROWS[2] + 3, 8.5, C.muted, 'left');
          g.restore();
        }
      }

      // a spark where the three meet
      if (sparkK > 0 && sparkK < 1) {
        sparks(g, -84, ROWS[1], sparkK, 15, 5, C.muted);
      }

      // ---- the phone ----
      box(g, PH.x, PH.y, PH.w, PH.h, '#f4f4f2', 17, 2.3);
      box(g, PH.x + 4, PH.y + 4, PH.w - 8, PH.h - 8, '#ffffff', 13, 1.1, C.faint);
      box(g, 53, PH.y + 3, 16, 4.5, '#e6e6e3', 3, 0);

      g.save();
      g.beginPath();
      rr(g, SX, SY, SW, SH, 6);
      g.clip();

      text(g, '9:41', SX + 7, SY + 12, 6.5, C.muted, 'left');
      g.fillStyle = C.soft;
      g.fillRect(SX + SW - 20, SY + 7, 10, 5.5);
      g.strokeStyle = C.soft;
      g.lineWidth = 1;
      g.strokeRect(SX + SW - 20, SY + 7, 10, 5.5);

      // Clean handoff: the list clears before the note fades in, so the two never
      // draw at the same time and their text does not overlap.
      const listA = 1 - seg(openK, 0, 0.5);
      const noteA = seg(openK, 0.5, 1);
      if (listA > 0.01) {
        g.save();
        g.globalAlpha *= listA;

        text(g, 'Notes', SX + 8, SY + 32, 11.5, INK, 'left');
        circle(g, SX + SW - 12, SY + 28, 6.5);
        inkFill(g, BUTTER, 1.2);
        ln(g, SX + SW - 15, SY + 28, SX + SW - 9, SY + 28, 1.4, INK);
        ln(g, SX + SW - 12, SY + 25, SX + SW - 12, SY + 31, 1.4, INK);
        g.fillStyle = C.line;
        g.fillRect(SX + 6, SY + 39, SW - 12, 1);

        const TOP = SY + 46;
        const RH = 22;

        // the top row, empty at first
        const typed = 'idea'.slice(0, Math.round(writeK * 4));
        if (writeK <= 0.01) {
          dashed(g, SX + 5, TOP, SW - 10, RH, 4, C.faint);
          if (caret > 0.4) {
            g.fillStyle = C.soft;
            g.fillRect(SX + 12, TOP + 6, 1.6, 10);
          }
          text(g, 'new note', SX + 24, TOP + 15, 8.5, C.faint, 'left');
        } else if (backK <= 0.02) {
          box(g, SX + 5, TOP, SW - 10, RH, CREAM, 4, 1.3, '#dfc58b');
          g.save();
          g.translate(SX + 15, TOP + RH / 2);
          icSpark(g, 9);
          g.restore();
          text(g, typed, SX + 26, TOP + 15, 10, INK, 'left');
          if (caret > 0.4 && writeK < 1) {
            g.fillStyle = C.soft;
            g.fillRect(SX + 27 + typed.length * 4.8, TOP + 5, 1.6, 11);
          }
          if (pinK > 0.02) {
            g.save();
            g.translate(SX + SW - 15, TOP + 9);
            g.scale(pinK, pinK);
            ln(g, 0, 0, 3.4, 5, 1.5, INK);
            circle(g, 0, 0, 3.2);
            inkFill(g, '#e05d5d', 1.3, INK);
            g.restore();
          }
        }

        // after publishing the row is the finished article
        if (backK > 0.02) {
          g.save();
          g.globalAlpha *= backK;
          box(g, SX + 5, TOP, SW - 10, RH, '#f1f8f3', 4, 1.3, '#a8cdb4');
          g.save();
          g.translate(SX + 15, TOP + RH / 2);
          icGlobe(g, 10);
          g.restore();
          text(g, 'New article', SX + 27, TOP + 15, 9, INK, 'left');
          g.restore();
        }

        g.restore();
      }

      // note view
      if (noteA > 0.01) {
        g.save();
        g.globalAlpha *= noteA;
        g.fillStyle = '#ffffff';
        g.fillRect(SX, SY, SW, SH);
        text(g, '<', SX + 8, SY + 30, 9.5, '#3b6fa0', 'left');
        text(g, 'idea', SX + SW / 2, SY + 30, 9, INK);
        g.fillStyle = C.line;
        g.fillRect(SX + 6, SY + 37, SW - 12, 1);

        text(g, 'New article', SX + 8, SY + 56, 11, INK, 'left');
        const n = Math.round(linesK * 6);
        for (let i = 0; i < n; i++) {
          const ly = SY + 69 + i * 9;
          const w = (SW - 18) * (i === n - 1 ? 0.5 : 0.95 - ((i * 7) % 3) * 0.09);
          g.fillStyle = C.soft;
          g.fillRect(SX + 8, ly, w, 2.4);
        }
        const bw = SW - 26, bh = 20, bx = SX + 13, by = SY + SH - 32;
        if (pubK > 0.5) {
          box(g, bx, by, bw, bh, C.ink, 5, 0);
          text(g, 'Published', SX + SW / 2, by + 13, 8.5, C.paper);
          tick(g, SX + SW - 20, by + 10, 1, 0.75, C.green);
        } else {
          box(g, bx, by + pressK * 1.5, bw, bh, INK, 5, 0);
          text(g, 'Publish', SX + SW / 2, by + 13 + pressK * 1.5, 8.5, C.paper);
        }
        g.restore();
      }

      g.restore(); // clip

      // ---- the idea arrow into the app ----
      g.save();
      g.globalAlpha *= actDim;
      if (arrowK > 0) {
        arrow(g, [[-88, ROWS[1]], [-38, TOP_ROW_Y]], {
          lw: 1.8,
          col: C.muted,
          head: 6,
          k: arrowK,
        });
      }
      if (chipK > 0 && chipK < 1) {
        const cx = lerp(-86, -44, chipK);
        const cy = lerp(ROWS[1], TOP_ROW_Y, chipK);
        g.save();
        g.globalAlpha *= Math.min(1, chipK * 4) * (1 - E.in(seg(chipK, 0.82, 1)));
        g.translate(cx, cy);
        g.rotate(-0.06);
        box(g, -16, -9, 32, 18, CREAM, 4, 1.4, '#dfc58b');
        text(g, 'idea', 0, 4, 8.5, INK);
        g.restore();
      }
      g.restore();

      g.restore(); // fade

      // captions
      g.save();
      g.globalAlpha *= fade;
      if (capA > 0.02) {
        g.save();
        g.globalAlpha *= capA;
        text(g, 'waiting for an idea', -18, -170, 10.5, C.muted);
        g.restore();
      }
      if (capB > 0.02) {
        g.save();
        g.globalAlpha *= capB;
        text(g, 'output becomes input', -18, -170, 10.5, INK);
        g.restore();
      }
      g.restore();
    },
  };

  // 8. SEDA. A runner hands price data to a desk, the chart updates.
  SC['seda'] = {
    dur: 7,
    width: 380,
    label: 'A perps trading window for BAT-PERP opens with no price feed and an estimated wait of months. The SEDA feed goes live from Jupiter in seconds, the chart and price fill in, and a Pyth badge adds confidence.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.3, this.dur);
      const at = (a, b) => (T < 0 ? 0 : seg(T, a, b));
      const pop = (a, b) => (T < 0 ? 0 : E.back(seg(T, a, b)));
      const openK = at(0.2, 0.5);
      const liveK = pop(1.05, 1.35);
      const chartK = at(1.2, 2.3);
      const priceK = at(1.3, 1.8);
      const pythK = pop(4.3, 4.6);

      const W = { x: -180, y: -186, w: 360, h: 212 };
      const CH = { x: -168, y: -150, w: 208, h: 158 };
      const RP = { x: 52, y: -150, w: 116, h: 158 };

      g.save();
      g.globalAlpha *= fade;
      g.save();
      g.globalAlpha *= Math.min(1, openK);
      win(g, W.x, W.y, W.w, W.h, 'perps.exchange', C.paper);

      // header
      text(g, 'BAT-PERP', W.x + 14, W.y + 30, 10, INK, 'left');
      text(g, 'perpetual', W.x + 78, W.y + 30, 6.6, C.muted, 'left');
      const live = liveK > 0.5;
      pill(g, 100, W.y + 26, 'SEDA', live ? '#fdf0cf' : C.chip, live ? C.umber : C.muted, 7);
      pill(g, W.x + W.w - 46, W.y + 26, live ? 'live' : 'no feed', live ? '#dafbe1' : RED_SOFT, live ? GREEN : RED, 7.5);

      // chart panel
      box(g, CH.x, CH.y, CH.w, CH.h, '#fdfdfc', 4, 1.2, C.line);
      g.save();
      g.strokeStyle = C.line;
      g.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        const gy = CH.y + 18 + i * 24;
        ln(g, CH.x + 6, gy, CH.x + CH.w - 6, gy, 1, C.line);
      }
      g.restore();
      if (chartK < 0.05) {
        dashed(g, CH.x + 18, CH.y + 22, CH.w - 36, CH.h - 44, 4, C.faint);
        text(g, 'waiting for price feed', CH.x + CH.w / 2, CH.y + CH.h / 2 + 2, 7.4, C.faint);
      } else {
        const bars = 9;
        for (let i = 0; i < bars; i++) {
          const k = E.out3(seg(chartK, i / bars * 0.7, i / bars * 0.7 + 0.3));
          if (k <= 0.01) {
            continue;
          }
          const bx = CH.x + 16 + i * ((CH.w - 32) / bars);
          const base = CH.y + CH.h - 30;
          const hh = (14 + ((i * 13) % 26) + i * 3) * k;
          const up = i % 3 !== 1;
          g.fillStyle = up ? C.greenInk : C.redInk;
          g.fillRect(bx, base - hh, 7, hh);
          ln(g, bx + 3.5, base - hh - 5, bx + 3.5, base + 4, 1, up ? C.greenInk : C.redInk);
          g.fillStyle = C.paper;
          g.fillRect(bx + 1.5, base - hh + 2, 4, 2.4);
        }
      }

      // right panel
      const rows = [
        ['price', priceK > 0.5 ? '$0.0421' : '--'],
        ['24h', priceK > 0.5 ? '+12.4%' : '--'],
        ['funding', priceK > 0.5 ? '0.011%' : '--'],
        ['feed ETA', live ? 'live' : '3-4 months'],
        ['source', live ? 'jupiter' : '--'],
      ];
      rows.forEach(([k, v], i) => {
        const ry = RP.y + 18 + i * 26;
        text(g, k, RP.x, ry, 6.2, C.muted, 'left');
        text(g, v, RP.x + RP.w, ry, 8.2, i === 3 ? (live ? GREEN : '#c58a8a') : i === 4 ? (live ? GREEN : C.muted) : INK, 'right');
        ln(g, RP.x, ry + 7, RP.x + RP.w, ry + 7, 1, C.line);
      });
      if (pythK > 0.02) {
        g.save();
        g.globalAlpha *= Math.min(1, pythK);
        g.translate(CH.x + CH.w - 30, CH.y + 12);
        g.scale(pythK, pythK);
        box(g, -22, -8, 44, 16, '#eef2f6', 4, 1.1, '#b9c6d2');
        text(g, 'Pyth', -4, 3.5, 6.6, INK);
        g.restore();
      }

      g.restore();
      g.restore();
    },
  };

  // 9. Arcium. Drop a question in, get an encrypted answer, the inputs stay sealed.
  SC['arcium'] = {
    dur: 6,
    width: 380,
    label: 'A centered chest x-ray fades into a purple padlock that snaps shut, showing that the scan is sealed before the model sees it.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.3, this.dur);
      const swapK = T < 0 ? 0 : E.io(seg(T, 1.0, 1.8));
      const snapK = T < 0 ? 0 : E.back(seg(T, 1.5, 1.9));

      g.save();
      g.globalAlpha *= fade;
      // the frame is 380x230 with the origin at the ground line, so the true
      // centre of the canvas is world y = -77
      g.translate(0, -77);

      if (swapK < 0.99) {
        g.save();
        g.globalAlpha *= 1 - swapK;
        scan(g, -110, -75, 220, 150);
        g.restore();
      }
      if (swapK > 0.01) {
        g.save();
        g.globalAlpha *= swapK;
        lock(g, 0, 0, 4.2, snapK < 0.6, PURPLE);
        g.restore();
      }

      g.restore();
    },
  };

  SC['mercenaries'] = {
    dur: 6.5,
    width: 380,
    label: 'A person paces forward, turns, paces to the other side, then stops and thinks between a Mercenaries sign and a Missionaries sign, with a crowd on both sides.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.3, this.dur);
      const at = (a, b) => (T < 0 ? 0 : seg(T, a, b));

      const raiseK = at(3.0, 3.5);
      const chinK = at(3.5, 4.0);
      const tiltK = at(4.0, 4.5);
      const blinkK = T < 0 ? 0 : Math.sin(Math.PI * seg(T, 4.5, 4.75));
      const relaxK = at(5.4, 6.2);

      // pace forward, turn, pace to the other side, then stop
      let ws = { x: -40, ph: 0, amp: 0 };
      let facing = 1;
      if (T > 0.3 && T < 1.3) {
        ws = walkSeg(T, 0.3, 1.3, -40, 40);
      } else if (T >= 1.3 && T < 1.6) {
        ws = { x: 40, ph: 0, amp: 0 };
        facing = T < 1.45 ? 1 : -1;
      } else if (T >= 1.6 && T < 2.6) {
        ws = walkSeg(T, 1.6, 2.6, 40, -80);
        facing = -1;
      } else if (T >= 2.6) {
        ws = { x: -80, ph: 0, amp: 0 };
        facing = -1;
      }
      const px = ws.x;

      let pose = breathe(P({ hF: [10, -56], hB: [-5, -54] }), t, 1);
      pose = mix(pose, P({ hF: [8, -80], ef: 0.9 }), raiseK);
      pose = mix(pose, P({ hF: [5, -104], ef: 0.85 }), chinK);
      pose = mix(pose, P({ head: [3, -113], chest: [1, -89], hF: [4, -105] }), tiltK);
      pose = mix(pose, P({ hF: [10, -56], head: [0, -116], chest: [0, -90], ef: 1 }), relaxK);

      g.save();
      g.globalAlpha *= fade;

      // crowd, on both sides, behind everything
      const crowdA = Math.min(1, at(0.1, 0.5));
      crowdPerson(g, -168, -30, 0.95, 0.4 * crowdA);
      crowdPerson(g, -140, -38, 1.05, 0.45 * crowdA);
      crowdPerson(g, -112, -26, 0.9, 0.35 * crowdA);
      crowdPerson(g, 92, -34, 1.0, 0.45 * crowdA);
      crowdPerson(g, 120, -26, 0.9, 0.35 * crowdA);
      crowdPerson(g, 150, -38, 1.05, 0.45 * crowdA);
      crowdPerson(g, 176, -30, 0.95, 0.4 * crowdA);

      // signpost with one arm each way
      ln(g, 0, 0, 0, -180, 5.4, INK);
      circle(g, 0, -180, 3);
      inkFill(g, INK, 0.9);
      sign(g, 8, -178, 124, 26, 'Mercenaries', 1);
      sign(g, -132, -148, 124, 26, 'Missionaries', -1);

      // the person
      pose = legs(pose, ws.ph, ws.amp, { arms: true });
      const J = fig(g, pose, px, 0, { s: 0.8, sx: facing, ink: INK, far: C.far });

      // the face, drawn on the head
      const hx = J.w.head[0], hy = J.w.head[1];
      g.save();
      g.strokeStyle = INK;
      g.fillStyle = INK;
      g.lineCap = 'round';
      const eyeShift = Math.sin(seg(T, 4.2, 5.5) * Math.PI * 2) * 1.4;
      const f = facing;
      if (blinkK > 0.5) {
        ln(g, hx + f * -1.5, hy - 0.5, hx + f * 0.5, hy - 0.5, 1.2, INK);
        ln(g, hx + f * 2.5, hy - 0.5, hx + f * 4.5, hy - 0.5, 1.2, INK);
      } else {
        circle(g, hx + f * (-0.5 + eyeShift * 0.4), hy - 0.8, 1.1);
        g.fill();
        circle(g, hx + f * (3.5 + eyeShift * 0.4), hy - 0.8, 1.1);
        g.fill();
      }
      const browT = tiltK * (1 - relaxK);
      ln(g, hx + f * -2.2, hy - 3.6 - browT * 0.6, hx + f * 0.2, hy - 4.2 + browT * 0.4, 1.1, INK);
      ln(g, hx + f * 2.8, hy - 4.2 + browT * 0.4, hx + f * 5.2, hy - 3.6 - browT * 0.6, 1.1, INK);
      ln(g, hx + f * 1.2, hy + 4.2, hx + f * 4.0, hy + 4.2 - browT * 0.4, 1.1, INK);
      g.restore();

      // question mark
      g.save();
      g.globalAlpha *= Math.min(1, at(3.8, 4.2));
      const wob = Math.sin(t * 2.2) * 0.8;
      text(g, '?', px + wob, -112, 16, INK);
      ln(g, px + 12, -116, px + 17, -119, 1.6, INK);
      ln(g, px + 12, -110, px + 18, -110, 1.6, INK);
      g.restore();

      // small motion strokes by the rising hand
      const moveK = Math.sin(Math.PI * Math.min(1, raiseK));
      if (moveK > 0.05) {
        g.save();
        g.globalAlpha *= moveK;
        ln(g, px + 22, -70, px + 27, -66, 1.3, C.faint);
        ln(g, px + 19, -64, px + 24, -60, 1.3, C.faint);
        g.restore();
      }

      g.restore();
    },
  };
})();
