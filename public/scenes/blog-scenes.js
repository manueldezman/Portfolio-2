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

  function box(g, x, y, w, h, fill, r) {
    rr(g, x, y, w, h, r == null ? 4 : r);
    inkFill(g, fill || C.paper, 1.4);
  }

  function line(g, x0, y0, x1, y1, lw, col) {
    ln(g, x0, y0, x1, y1, lw || 1.6, col || C.ink);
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
    dur: 6.6,
    width: 380,
    label: 'Result cards fall from two search funnels onto a scale, the stopwatch times the run, and the scale tips toward SearchApi.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.5, this.dur);
      const drop = T < 0 ? 0 : seg(T, 0.8, 1.7);
      const sweep = T < 0 ? 0 : seg(T, 1.0, 2.6) * fade;

      // funnels
      function funnel(cx, name) {
        poly(g, [[cx - 16, -175], [cx + 16, -175], [cx + 26, -96], [cx - 26, -96]], true);
        inkFill(g, C.chip, 1.5);
        text(g, name, cx, -181, 8.5, C.muted);
        ln(g, cx - 24, -96, cx + 24, -96, 1.4);
      }
      funnel(-118, 'SearchApi');
      funnel(118, 'SerpApi');

      // scale: balanced, this is a comparison and not a ranking
      const ang = 0;
      g.save();
      g.translate(0, -46);
      g.rotate(ang);
      ln(g, -82, 0, 82, 0, 3);
      g.restore();
      line(g, 0, -46, 0, 0, 3);
      line(g, -14, 0, 14, 0, 3);
      const panL = [-82 * Math.cos(ang), -46 + -82 * Math.sin(ang)];
      const panR = [82 * Math.cos(ang), -46 + 82 * Math.sin(ang)];
      line(g, panL[0], panL[1], panL[0], panL[1] + 14, 1.4);
      line(g, panR[0], panR[1], panR[0], panR[1] + 14, 1.4);
      box(g, panL[0] - 24, panL[1] + 14, 48, 12, C.chip, 3);
      box(g, panR[0] - 24, panR[1] + 14, 48, 12, C.chip, 3);
      ln(g, -118, -96, panL[0], panL[1] - 2, 1.2, C.faint);
      ln(g, 118, -96, panR[0], panR[1] - 2, 1.2, C.faint);

      // result cards slide down the chutes into the pans
      for (let i = 0; i < 3; i++) {
        const k = E.out3(seg(drop, i * 0.12, 0.55 + i * 0.12));
        const xL = -118 + 36 * k;
        const xR = 118 - 36 * k;
        const y = -90 + 52 * k;
        box(g, xL - 9, y, 18, 12, C.paper, 2);
        box(g, xR - 9, y, 18, 12, C.paper, 2);
      }

      // stopwatch on a stand
      line(g, 26, -92, 26, -60, 2);
      circle(g, 26, -104, 12);
      inkFill(g, C.paper, 1.6);
      const a = -Math.PI / 2 + sweep * Math.PI * 1.7;
      line(g, 26, -104, 26 + Math.cos(a) * 8, -104 + Math.sin(a) * 8, 1.6, RED);
      circle(g, 26, -104, 1.6);
      inkFill(g, INK, 0.8);

    },
  };

  // 4. Revealing module pattern. The outside label changes, the sealed value does not.
  SC['revealing-module'] = {
    dur: 6.2,
    width: 380,
    label: 'A handle on a box turns, the outside label changes to one, but the value behind the glass stays at zero.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.5, this.dur);
      const turn = T < 0 ? 0 : E.soft(seg(T, 0.8, 1.3)) * (1 - E.soft(seg(T, 1.5, 1.8)));
      const flip = T < 0 ? 0 : seg(T, 1.5, 2.0) * fade;
      const stale = T < 0 ? 0 : seg(T, 2.2, 2.6) * fade;

      // box with a glass window
      box(g, -35, -150, 100, 95, C.paper, 5);
      box(g, -20, -125, 60, 45, stale > 0.5 ? '#fdecec' : C.sky, 3);
      text(g, '0', 10, -96, 20, stale > 0.5 ? RED : INK);

      // handle on the left face
      g.save();
      g.translate(-35, -88);
      g.rotate(turn * 0.9);
      circle(g, 0, 0, 6);
      inkFill(g, C.chip, 1.4);
      ln(g, 0, 0, 0, -13, 3);
      g.restore();

      // outside label flips
      const tagFill = flip > 0.5 ? '#dafbe1' : C.butterSoft;
      const tagText = flip > 0.5 ? 'count = 1' : 'count';
      pill(g, 15, -162, tagText, tagFill, flip > 0.5 ? C.greenInk : C.umber, 8);

      if (stale > 0) {
        pill(g, 58, -66, 'stale', '#fdecec', RED, 7.5);
      }

      tickBadge(g, 58, -146, flip, 7);
    },
  };

  // 5. CORS. A courier with a parcel is stopped, the guard checks the origin, the gate lifts.
  SC['cors'] = {
    dur: 6.4,
    width: 380,
    label: 'A courier carries a parcel from a browser to a gate, a guard checks the origin badge, and the gate opens to the server.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.5, this.dur);
      const gate = T < 0 ? 0 : E.soft(seg(T, 1.8, 2.4)) * fade;
      const greenArrow = T < 0 ? 0 : seg(T, 3.4, 4.0) * fade;
      const done = T < 0 ? 0 : seg(T, 4.0, 4.3) * fade;

      let x = -50, gait = { ph: 0, amp: 0 };
      let pose = breathe(P(HOME), t);
      if (T < 0) {
        pose = mix(pose, P({ hF: [10, -96], head: [7, -116], hB: [-4, -54] }), pulse(t, 5.5, 2, 2.2));
      } else {
        const ws = T < 3.4 ? walkSeg(T, 0.4, 1.6, -50, 38) : walkSeg(T, 4.2, 5.4, 38, -50);
        x = ws.x;
        gait = T < 3.4 ? ws : { ...ws, ph: -ws.ph };
        const guardArm = E.soft(seg(T, 1.2, 1.7)) * (1 - E.soft(seg(T, 1.9, 2.2)));
        pose = mix(pose, P({ hF: [16, -90], hB: [-4, -52], head: [6, -114], chest: [1, -88] }), guardArm);
      }
      pose = legs(pose, gait.ph, gait.amp, { arms: false, stride: gait.stride });

      // browser
      box(g, -170, -155, 85, 90, C.paper, 5);
      ln(g, -170, -142, -85, -142, 1.2);
      text(g, 'browser', -128, -145, 8.5, C.muted);
      words(g, -160, -125, 62, 2, '#cfcfcf', 2);
      box(g, -160, -112, 52, 16, C.chip, 3);
      text(g, 'fetch', -134, -101, 8, C.muted);

      // server rack
      box(g, 95, -155, 80, 105, C.chip, 5);
      text(g, 'server', 135, -145, 8.5, C.muted);
      for (let i = 0; i < 4; i++) {
        box(g, 105, -130 + i * 20, 60, 13, C.paper, 2);
        circle(g, 112, -123 + i * 20, 2);
        inkFill(g, i < 2 ? C.greenInk : C.faint, 0.8);
      }

      // gate post and arm
      line(g, 5, -95, 5, 0, 4);
      g.save();
      g.translate(5, -92);
      g.rotate(-gate * 1.15);
      ln(g, 0, 0, 46, 0, 4, RED);
      g.restore();
      text(g, gate > 0.5 ? '200' : '403', 26, -72, 8.5, gate > 0.5 ? C.greenInk : RED);

      // guard
      const guardPose = P({ hF: [30, -96], hB: [-4, -52], head: [8, -116] });
      fig(g, guardPose, 72, 0, { sx: -1, ink: INK });
      text(g, 'guard', 72, 16, 8, C.muted);
      if (T >= 1.2 && T < 2.2) {
        pill(g, 52, -116, 'origin', C.butterSoft, C.umber, 7.5);
      }

      // courier carrying a parcel
      fig(g, pose, x, 0, {
        held: (gg, J) => {
          const h = J.W(J.handF);
          box(gg, h[0] - 8, h[1] - 6, 16, 13, C.butter, 2);
          ln(gg, h[0] - 8, h[1] - 1, h[0] + 8, h[1] - 1, 1.2);
        },
      });
      text(g, 'you', x, 16, 8, C.muted);

      if (greenArrow > 0) {
        arrow(g, [[-70, -128], [40, -128], [90, -128]], { lw: 2.4, col: C.greenInk, head: 8, k: greenArrow });
      }
      tickBadge(g, 96, -100, done, 7);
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
    dur: 6.4,
    width: 380,
    label: 'A valve fed by a stack of notes turns, water flows, a basin fills, and an idea bulb lights up.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.5, this.dur);
      const turn = T < 0 ? 0 : E.soft(seg(T, 0.8, 1.4)) * (1 - E.soft(seg(T, 1.6, 1.9)));
      const flow = T < 0 ? 0 : seg(T, 1.4, 2.2) * fade;
      const fill = T < 0 ? 0 : seg(T, 1.4, 2.8) * fade;
      const bulb = T < 0 ? 0 : E.back(seg(T, 2.8, 3.3)) * fade;

      // note stack feeding the pipe
      for (let i = 0; i < 4; i++) {
        box(g, -172 + i * 3, -84 + i * 4, 54, 12, C.paper, 2);
        ln(g, -164 + i * 3, -76 + i * 4, -128 + i * 3, -76 + i * 4, 1.4, C.faint);
      }
      text(g, 'notes', -145, -50, 8.5, C.muted);

      // pipe
      g.save();
      g.strokeStyle = C.steel;
      g.lineWidth = 7;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-115, -66);
      g.lineTo(-62, -66);
      g.lineTo(-62, -96);
      g.lineTo(44, -96);
      g.stroke();
      g.strokeStyle = C.paper;
      g.lineWidth = 3;
      g.stroke();
      g.restore();
      if (flow > 0) {
        g.save();
        g.strokeStyle = BLUE;
        g.lineWidth = 2.2;
        g.setLineDash([5, 6]);
        g.lineDashOffset = -flow * 40;
        g.beginPath();
        g.moveTo(-111, -66);
        g.lineTo(-62, -66);
        g.lineTo(-62, -96);
        g.lineTo(40, -96);
        g.stroke();
        g.restore();
      }

      // tank, valve, spout, basin
      box(g, 45, -155, 80, 100, C.paper, 5);
      text(g, 'ideas', 85, -142, 9, C.muted);
      circle(g, 30, -88, 10);
      inkFill(g, C.chip, 1.5);
      g.save();
      g.translate(30, -88);
      g.rotate(turn * 1.6);
      ln(g, -8, 0, 8, 0, 2);
      ln(g, 0, -8, 0, 8, 2);
      g.restore();
      ln(g, 30, -88, 45, -88, 3);
      ln(g, 100, -92, 100, -36, 4);
      box(g, 70, -35, 72, 26, C.chip, 4);
      if (fill > 0) {
        g.save();
        g.globalAlpha *= 0.7;
        g.fillStyle = BLUE;
        g.fillRect(73, -12 - 20 * fill, 66, 20 * fill);
        g.restore();
      }

      // bulb above the tank
      if (bulb > 0) {
        g.save();
        g.translate(85, -172);
        g.scale(bulb, bulb);
        circle(g, 0, 0, 9);
        inkFill(g, C.butter, 1.5, C.umber);
        ln(g, -4, 8, 4, 8, 1.8, C.umber);
        ln(g, -3, 11, 3, 11, 1.6, C.umber);
        for (let i = 0; i < 5; i++) {
          const a = -Math.PI / 2 + (i - 2) * 0.55;
          ln(g, Math.cos(a) * 12, Math.sin(a) * 12, Math.cos(a) * 18, Math.sin(a) * 18, 1.4, C.amber);
        }
        g.restore();
      }

      sparks(g, 85, -172, T < 0 ? 0 : seg(T, 2.8, 3.3) * fade, 14, 6);
    },
  };

  // 8. SEDA. A runner hands price data to a desk, the chart updates.
  SC['seda'] = {
    dur: 6.4,
    width: 380,
    label: 'A runner carries a price baton from a data tower to a trading desk, plugs it in, and the perps chart updates.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.5, this.dur);
      const runK = E.soft(seg(T, 0.5, 1.7));
      const handoff = T < 0 ? 0 : seg(T, 1.7, 2.1);
      const plug = T < 0 ? 0 : seg(T, 2.1, 2.5) * fade;
      const chart = T < 0 ? 0 : seg(T, 2.5, 3.3) * fade;
      const up = T < 0 ? 0 : seg(T, 3.3, 3.9) * fade;
      const done = T < 0 ? 0 : seg(T, 3.9, 4.2) * fade;
      const cheer = T < 0 ? 0 : E.soft(seg(T, 3.6, 3.9)) * (1 - E.soft(seg(T, 4.4, 4.8)));

      let x = -95, gait = { ph: 0, amp: 0 };
      let pose = breathe(P(HOME), t);
      if (T < 0) {
        pose = mix(pose, P({ hF: [10, -96], head: [7, -116], hB: [-4, -54] }), pulse(t, 5.5, 2, 2.2));
      } else {
        const ws = T < 4.4 ? walkSeg(T, 0.5, 1.7, -95, 20) : walkSeg(T, 4.4, 5.6, 20, -95);
        x = ws.x;
        gait = T < 4.4 ? ws : { ...ws, ph: -ws.ph };
        pose = mix(pose, P({ hF: [14, -132], hB: [-10, -130], head: [3, -118] }), cheer);
      }
      pose = legs(pose, gait.ph, gait.amp, { arms: false, stride: gait.stride });

      // data tower
      box(g, -172, -165, 46, 125, C.chip, 5);
      text(g, 'SEDA', -149, -152, 8.5, C.muted);
      for (let i = 0; i < 4; i++) {
        ln(g, -164, -130 + i * 22, -134, -130 + i * 22, 2, C.faint);
      }
      for (let i = 0; i < 3; i++) {
        arcArrow(g, -149, -156, 10 + i * 5, -2.4, -0.7, { lw: 1.6, col: C.amber });
      }

      // desk and monitor
      box(g, 58, -78, 120, 7, C.wood, 2);
      ln(g, 68, -71, 64, 0, 2.2);
      ln(g, 168, -71, 172, 0, 2.2);
      box(g, 78, -155, 90, 70, C.paper, 4);
      text(g, 'SOL perps', 123, -143, 8.5, C.muted);
      const candles = [-128, -118, -108, -98];
      candles.forEach((cy, i) => {
        const h = 6 + chart * (6 + i * 3);
        ln(g, 92 + i * 16, cy - 12, 92 + i * 16, cy + 10, 1.2, C.faint);
        g.fillStyle = i % 2 ? C.redInk : C.greenInk;
        g.fillRect(89 + i * 16, cy - h / 2, 6, h);
      });
      if (up > 0) {
        arrow(g, [[110, -92], [130, -100], [150, -128]], { lw: 2, col: C.greenInk, head: 7, k: up });
      }

      // operator at the desk
      const opPose = P({ hF: [26, -92], hB: [-4, -52], head: [-6, -116] });
      fig(g, opPose, 150, 0, { sx: -1, ink: TEAL, far: TEAL_FAR });
      text(g, 'desk', 150, 16, 8, C.muted);

      // runner with the baton
      fig(g, pose, x, 0, {
        held: (gg, J) => {
          if (handoff < 1) {
            const h = J.W(J.handF);
            box(gg, h[0] - 7, h[1] - 3, 14, 6, C.butter, 2);
            ln(gg, h[0] - 4, h[1], h[0] + 4, h[1], 1, C.umber);
          }
        },
      });
      text(g, 'you', x, 16, 8, C.muted);

      // baton lands on the desk
      if (handoff >= 1) {
        box(g, 54, -84, 14, 6, C.butter, 2);
      }
      tickBadge(g, 168, -150, done, 7);
      bubble(g, x + 16, -124, 'live', done, { tail: -6, size: 8.5 });
      sparks(g, 60, -84, T < 0 ? 0 : seg(T, 2.1, 2.5) * fade, 12, 5);
    },
  };

  // 9. Arcium. Drop a question in, get an encrypted answer, the inputs stay sealed.
  SC['arcium'] = {
    dur: 6.4,
    width: 380,
    label: 'A question slides into a vault slot, the vault returns an encrypted answer card to a doctor, and the input stays locked.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.5, this.dur);
      const insert = T < 0 ? 0 : seg(T, 1.0, 1.6);
      const glow = T < 0 ? 0 : seg(T, 1.6, 2.4) * fade;
      const out = T < 0 ? 0 : seg(T, 2.4, 3.0) * fade;
      const done = T < 0 ? 0 : seg(T, 3.4, 3.7) * fade;

      // vault with a round door
      box(g, -20, -168, 105, 118, C.chip, 6);
      circle(g, 32, -110, 30);
      inkFill(g, C.steel, 2);
      circle(g, 32, -110, 21);
      inkFill(g, glow > 0.5 ? '#e8f6ee' : C.paper, 1.4, glow > 0.5 ? C.greenInk : C.ink);
      box(g, 22, -118, 20, 16, C.paper, 2);
      g.strokeStyle = C.ink;
      g.lineWidth = 2;
      g.beginPath();
      g.arc(32, -120, 6, Math.PI, 0);
      g.stroke();
      circle(g, 32, -110, 2);
      inkFill(g, INK, 0.8);
      text(g, 'encrypted', 32, -66, 7.5, C.muted);

      // input slot on the left face and output slot on the right face
      box(g, -22, -102, 12, 8, C.paper, 2);
      text(g, 'in', -16, -86, 7.5, C.muted);
      box(g, 85, -82, 12, 8, C.paper, 2);
      text(g, 'out', 91, -66, 7.5, C.muted);

      // doctor
      const docPose = P({ hF: [30, -92], hB: [-4, -52], head: [8, -116] });
      fig(g, docPose, 148, 0, { sx: -1, ink: TEAL, far: TEAL_FAR });
      text(g, 'doctor', 148, 16, 8, C.muted);

      // answer card slides out to the doctor
      if (out > 0) {
        const cx = 96 + 30 * E.out3(out);
        box(g, cx - 12, -80, 24, 16, C.paper, 2);
        text(g, 'answer', cx, -69, 7, C.greenInk);
      }

      // the question card slides into the vault slot
      if (insert < 1) {
        const k = E.soft(insert);
        const cx = -120 + 100 * k;
        g.save();
        g.globalAlpha *= 1 - seg(insert, 0.8, 1);
        box(g, cx - 9, -104, 18, 12, C.butterSoft, 2);
        text(g, '?', cx, -95, 9, C.umber);
        g.restore();
      }

      // the question sits in the slot after it enters
      if (insert >= 0.92) {
        box(g, -19, -101, 7, 6, C.butterSoft, 1.5);
      }

      tickBadge(g, 148, -140, done, 7);
      bubble(g, 126, -108, 'sealed', glow, { tail: 0, size: 8.5 });
      sparks(g, 32, -110, T < 0 ? 0 : seg(T, 1.6, 2.2) * fade, 16, 6);
    },
  };
})();
