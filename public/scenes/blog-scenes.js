// Blog stick scenes: one scene per written entry, registered by id.
// Load after stick.js. Use as <stick-scene scene="<id>" play="view"></stick-scene>.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const {
    C, E, P, mix, legs, walkSeg, fig, inkFill, rr, ln, text, seg, breathe, pulse, lp,
    sparks, tickBadge, tick, bubble, words, pill, arrow, arcArrow, circle, poly, plane, floatText,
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

  // 1. TUI vs CLI. One control on the left, a full panel on the right.
  SC['tui-vs-cli'] = {
    dur: 6.4,
    width: 380,
    label: 'A figure presses one button on a CLI bench, then points at a full panel of buttons on a TUI bench.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const X = -130;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.5, this.dur);
      const press = T < 0 ? 0 : E.soft(seg(T, 0.7, 1.1)) * (1 - E.soft(seg(T, 1.3, 1.6)));
      const point = T < 0 ? 0 : E.soft(seg(T, 2.0, 2.4)) * (1 - E.soft(seg(T, 2.7, 3.0)));
      const cheer = T < 0 ? 0 : E.soft(seg(T, 3.4, 3.8)) * (1 - E.soft(seg(T, 4.4, 4.8)));
      const lit = T < 0 ? 0 : seg(T, 1.1, 1.35) * fade;
      const all = T < 0 ? 0 : seg(T, 2.6, 2.95) * fade;

      let pose = breathe(P({ hF: [12, -60], hB: [-4, -52] }), t);
      if (T < 0) {
        pose = mix(pose, P({ hF: [10, -96], head: [7, -116], hB: [-4, -54] }), pulse(t, 5.5, 2, 2.2));
      } else {
        pose = mix(pose, P({ hF: lp([-100, -76], X, 0, 1), hB: [-4, -54], head: [8, -114], chest: [2, -88] }), press);
        pose = mix(pose, P({ hF: [40, -98], hB: [-4, -54], head: [10, -116], chest: [2, -88] }), point);
        pose = mix(pose, P({ hF: [14, -132], hB: [-10, -130], head: [3, -118] }), cheer);
      }
      pose = legs(pose, 0, 0, { arms: false });

      bench(g, -170, 170, -58);
      box(g, -120, -92, 40, 34, C.chip);
      text(g, 'CLI', -100, -100, 8.5, C.muted);
      const btn = lit;
      circle(g, -100, -76, 7);
      inkFill(g, btn > 0.5 ? C.green : C.paper, 1.6, btn > 0.5 ? C.greenInk : C.ink);
      tick(g, -100, -76, lit, 0.7, C.greenInk);

      box(g, 45, -112, 110, 54, C.chip);
      text(g, 'TUI', 100, -120, 8.5, C.muted);
      const cells = [
        [68, -94], [100, -94], [132, -94],
        [68, -70], [100, -70], [132, -70],
      ];
      cells.forEach(([cx, cy], i) => {
        circle(g, cx, cy, 5.5);
        inkFill(g, all > 0.5 ? C.green : C.paper, 1.4, all > 0.5 ? C.greenInk : C.ink);
        if (all > 0.5 && i === 1) {
          tick(g, cx, cy, all, 0.55, C.greenInk);
        }
      });

      fig(g, pose, X, 0, { wave: S.wave, wt: S.wt });
      bubble(g, X + 18, -124, 'one tool', press, { tail: -8, size: 8.5 });
      bubble(g, X + 24, -124, 'all tools', point, { tail: -10, size: 8.5 });
      sparks(g, -100, -76, T < 0 ? 0 : seg(T, 1.1, 1.5) * fade, 10, 5);
      tickBadge(g, 140, -100, all, 7);
    },
  };

  // 2. AI-ready docs. Clip a machine-readable tag to the page, a robot reads it.
  SC['ai-ready-docs'] = {
    dur: 6.4,
    width: 380,
    label: 'A figure clips an llms.txt tag to a documentation page, and a robot reader scans the page.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const X = -72;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.5, this.dur);
      const clip = T < 0 ? 0 : E.soft(seg(T, 0.8, 1.2)) * (1 - E.soft(seg(T, 1.4, 1.7)));
      const tagK = T < 0 ? 0 : E.back(seg(T, 1.2, 1.6)) * fade;
      const glow = T < 0 ? 0 : seg(T, 1.6, 2.2) * fade;
      const scan = T < 0 ? 0 : seg(T, 2.0, 3.0) * fade;
      const done = T < 0 ? 0 : seg(T, 3.2, 3.5) * fade;
      const cheer = T < 0 ? 0 : E.soft(seg(T, 3.5, 3.8)) * (1 - E.soft(seg(T, 4.4, 4.8)));

      let pose = breathe(P(HOME), t);
      if (T < 0) {
        pose = mix(pose, P({ hF: [10, -96], head: [7, -116], hB: [-4, -54] }), pulse(t, 5.5, 2, 2.2));
      } else {
        pose = mix(pose, P({ hF: lp([-48, -100], X, 0, 1), hB: [-4, -54], head: [8, -114], chest: [2, -88] }), clip);
        pose = mix(pose, P({ hF: [42, -104], hB: [-4, -54], head: [12, -116], chest: [3, -88] }), done);
        pose = mix(pose, P({ hF: [14, -132], hB: [-10, -130], head: [3, -118] }), cheer);
      }
      pose = legs(pose, 0, 0, { arms: false });

      // page on an easel
      box(g, -55, -168, 100, 126, C.paper, 5);
      standEasel(g, -55, 45, -42);
      text(g, 'docs page', -5, -154, 8.5, C.muted);
      words(g, -45, -138, 78, 2, '#d6d6d6', 2);
      words(g, -45, -128, 60, 9, '#d6d6d6', 2);
      box(g, -45, -120, 54, 20, '#2b2b2b', 3);
      words(g, -40, -113, 42, 4, '#9a9a9a', 1.8);
      words(g, -45, -90, 72, 6, '#c9c9c9', 2);
      words(g, -45, -80, 50, 7, '#c9c9c9', 2);
      ln(g, -45, -68, -15, -68, 2, BLUE);
      ln(g, -45, -60, 5, -60, 2, BLUE);

      // tag clipped to the page corner
      if (tagK > 0) {
        g.save();
        g.translate(-48, -104);
        g.scale(tagK, tagK);
        pill(g, 0, 0, 'llms.txt', C.butterSoft, C.umber, 8);
        g.restore();
      }

      const botPose = P({ hF: [16, -88], hB: [-4, -52], head: [-6, -116] });
      fig(g, pose, X, 0, { wave: S.wave, wt: S.wt });
      const J = robot(g, 112, botPose, glow, done > 0.5, pulse(t, 4.3, 1.2, 0.16) > 0.5);

      // scan beam from the robot to the page
      if (scan > 0) {
        g.save();
        g.globalAlpha *= 0.55 * (1 - seg(scan, 0.9, 1));
        g.strokeStyle = '#d97757';
        g.lineWidth = 2;
        g.setLineDash([4, 5]);
        g.beginPath();
        g.moveTo(J.w.head[0] - 6, J.w.head[1] + 2);
        g.lineTo(40, -112);
        g.stroke();
        g.restore();
      }
      tickBadge(g, 40, -150, done, 7);
      bubble(g, 130, -128, 'reads it', glow, { tail: -12, size: 8.5 });
    },
  };

  // 3. SearchApi benchmark. Two funnels, a stopwatch, a scale that tips.
  SC['searchapi'] = {
    dur: 6.6,
    width: 380,
    label: 'Result cards fall from two search funnels onto a scale, while a figure times the run and the scale tips toward SearchApi.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const X = 148;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.5, this.dur);
      const drop = T < 0 ? 0 : seg(T, 0.8, 1.7);
      const sweep = T < 0 ? 0 : seg(T, 1.0, 2.6) * fade;
      const tip = T < 0 ? 0 : E.soft(seg(T, 2.0, 2.8)) * fade;
      const done = T < 0 ? 0 : seg(T, 3.0, 3.3) * fade;
      const point = T < 0 ? 0 : E.soft(seg(T, 2.6, 3.0)) * (1 - E.soft(seg(T, 3.2, 3.5)));
      const cheer = T < 0 ? 0 : E.soft(seg(T, 3.6, 3.9)) * (1 - E.soft(seg(T, 4.6, 5.0)));

      let pose = breathe(P(HOME), t);
      if (T < 0) {
        pose = mix(pose, P({ hF: [10, -96], head: [7, -116], hB: [-4, -54] }), pulse(t, 5.5, 2, 2.2));
      } else {
        pose = mix(pose, P({ hF: [40, -100], hB: [-4, -54], head: [10, -116] }), point);
        pose = mix(pose, P({ hF: [14, -132], hB: [-10, -130], head: [3, -118] }), cheer);
      }
      pose = legs(pose, 0, 0, { arms: false });

      // funnels
      function funnel(cx, name) {
        poly(g, [[cx - 16, -175], [cx + 16, -175], [cx + 26, -96], [cx - 26, -96]], true);
        inkFill(g, C.chip, 1.5);
        text(g, name, cx, -181, 8.5, C.muted);
        ln(g, cx - 24, -96, cx + 24, -96, 1.4);
      }
      funnel(-118, 'SearchApi');
      funnel(118, 'SerpApi');

      // scale: beam tips toward SearchApi (left)
      const ang = -0.16 * tip;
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

      fig(g, pose, X, 0, { sx: -1 });
      tickBadge(g, panL[0], panL[1] + 4, done, 7);
      bubble(g, X - 20, -124, 'timed', point, { tail: 8, size: 8.5 });
      sparks(g, panL[0], panL[1] + 4, T < 0 ? 0 : seg(T, 3.0, 3.4) * fade, 14, 6);
    },
  };

  // 4. Revealing module pattern. The outside label changes, the sealed value does not.
  SC['revealing-module'] = {
    dur: 6.2,
    width: 380,
    label: 'A figure turns a handle on a box, the outside label changes to one, but the value behind the glass stays at zero.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const X = -60;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.5, this.dur);
      const turn = T < 0 ? 0 : E.soft(seg(T, 0.8, 1.3)) * (1 - E.soft(seg(T, 1.5, 1.8)));
      const flip = T < 0 ? 0 : seg(T, 1.5, 2.0) * fade;
      const stale = T < 0 ? 0 : seg(T, 2.2, 2.6) * fade;
      const point = T < 0 ? 0 : E.soft(seg(T, 2.8, 3.2)) * (1 - E.soft(seg(T, 3.5, 3.8)));
      const cheer = T < 0 ? 0 : E.soft(seg(T, 3.9, 4.2)) * (1 - E.soft(seg(T, 4.8, 5.1)));

      let pose = breathe(P(HOME), t);
      if (T < 0) {
        pose = mix(pose, P({ hF: [10, -96], head: [7, -116], hB: [-4, -54] }), pulse(t, 5.5, 2, 2.2));
      } else {
        pose = mix(pose, P({ hF: lp([-30, -88], X, 0, 1), hB: [-4, -54], head: [8, -114], chest: [2, -88] }), turn);
        pose = mix(pose, P({ hF: [40, -96], hB: [-4, -54], head: [10, -116], chest: [2, -88] }), point);
        pose = mix(pose, P({ hF: [14, -132], hB: [-10, -130], head: [3, -118] }), cheer);
      }
      pose = legs(pose, 0, 0, { arms: false });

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

      fig(g, pose, X, 0, { wave: S.wave, wt: S.wt });
      bubble(g, X + 16, -124, '0 inside', point, { tail: -8, size: 8.5 });
      bubble(g, X + 12, -124, 'turned', turn, { tail: -6, size: 8.5 });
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

  // 6. Form validation UX. An error fires before touch, then a check appears after blur.
  SC['form-validation'] = {
    dur: 6.2,
    width: 380,
    label: 'A figure points at a form, an error appears before anyone touches a field, then the error clears and a green check appears after the field loses focus.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const X = -100;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.5, this.dur);
      const err = T < 0 ? 0 : E.back(seg(T, 0.6, 1.0)) * (1 - E.soft(seg(T, 2.2, 2.6)));
      const point = T < 0 ? 0 : E.soft(seg(T, 1.2, 1.6)) * (1 - E.soft(seg(T, 1.9, 2.2)));
      const filled = T < 0 ? 0 : seg(T, 1.8, 2.3) * fade;
      const check = T < 0 ? 0 : E.back(seg(T, 2.8, 3.2)) * fade;
      const cheer = T < 0 ? 0 : E.soft(seg(T, 3.5, 3.8)) * (1 - E.soft(seg(T, 4.4, 4.8)));

      let pose = breathe(P(HOME), t);
      if (T < 0) {
        pose = mix(pose, P({ hF: [10, -96], head: [7, -116], hB: [-4, -54] }), pulse(t, 5.5, 2, 2.2));
      } else {
        pose = mix(pose, P({ hF: [42, -98], hB: [-4, -54], head: [10, -116], chest: [2, -88] }), point);
        pose = mix(pose, P({ hF: [14, -132], hB: [-10, -130], head: [3, -118] }), cheer);
      }
      pose = legs(pose, 0, 0, { arms: false });

      // form
      box(g, -55, -172, 165, 127, C.paper, 6);
      text(g, 'Sign up', 27, -156, 10, INK);
      const fields = [-142, -112, -82];
      fields.forEach((fy, i) => {
        box(g, -40, fy, 135, 18, i === 1 && filled > 0.5 ? C.sky : C.paper, 3);
        if (i === 1 && filled > 0.2) {
          words(g, -32, fy + 11, 70 * filled, 12, C.muted, 2);
        }
      });
      if (err > 0) {
        bubble(g, 118, -106, 'required', err, { tail: -26, size: 8.5, fill: '#fdecec', stroke: RED, ink: RED });
      }
      tickBadge(g, 104, -103, check, 8);

      fig(g, pose, X, 0, { wave: S.wave, wt: S.wt });
      bubble(g, X + 14, -124, 'too early', err, { tail: -6, size: 8.5 });
      bubble(g, X + 16, -124, 'after blur', check, { tail: -6, size: 8.5 });
      sparks(g, 104, -103, T < 0 ? 0 : seg(T, 2.8, 3.2) * fade, 12, 5);
    },
  };

  // 7. Never run out of ideas. Turn the valve, the well refills.
  SC['ideas'] = {
    dur: 6.4,
    width: 380,
    label: 'A figure turns a valve fed by a stack of notes, water flows, a basin fills, and an idea bulb lights up.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const X = 2;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.5, this.dur);
      const turn = T < 0 ? 0 : E.soft(seg(T, 0.8, 1.4)) * (1 - E.soft(seg(T, 1.6, 1.9)));
      const flow = T < 0 ? 0 : seg(T, 1.4, 2.2) * fade;
      const fill = T < 0 ? 0 : seg(T, 1.4, 2.8) * fade;
      const bulb = T < 0 ? 0 : E.back(seg(T, 2.8, 3.3)) * fade;
      const cheer = T < 0 ? 0 : E.soft(seg(T, 3.6, 3.9)) * (1 - E.soft(seg(T, 4.6, 5.0)));

      let pose = breathe(P(HOME), t);
      if (T < 0) {
        pose = mix(pose, P({ hF: [10, -96], head: [7, -116], hB: [-4, -54] }), pulse(t, 5.5, 2, 2.2));
      } else {
        pose = mix(pose, P({ hF: lp([30, -88], X, 0, 1), hB: [-4, -54], head: [8, -114], chest: [2, -88] }), turn);
        pose = mix(pose, P({ hF: [14, -132], hB: [-10, -130], head: [3, -118] }), cheer);
      }
      pose = legs(pose, 0, 0, { arms: false });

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

      fig(g, pose, X, 0, { wave: S.wave, wt: S.wt });
      bubble(g, X + 12, -124, 'refill', turn, { tail: -4, size: 8.5 });
      bubble(g, X + 18, -124, 'new idea', bulb, { tail: -8, size: 8.5 });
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
    label: 'A figure drops a question into a vault slot, the vault returns an encrypted answer card to a doctor, and the input stays locked.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.5, this.dur);
      const insert = T < 0 ? 0 : seg(T, 1.0, 1.6);
      const reach = T < 0 ? 0 : E.soft(seg(T, 0.9, 1.3)) * (1 - E.soft(seg(T, 1.6, 1.9)));
      const glow = T < 0 ? 0 : seg(T, 1.6, 2.4) * fade;
      const out = T < 0 ? 0 : seg(T, 2.4, 3.0) * fade;
      const done = T < 0 ? 0 : seg(T, 3.4, 3.7) * fade;

      let x = -72, gait = { ph: 0, amp: 0 };
      let pose = breathe(P(HOME), t);
      if (T < 0) {
        pose = mix(pose, P({ hF: [10, -96], head: [7, -116], hB: [-4, -54] }), pulse(t, 5.5, 2, 2.2));
      } else {
        const ws = T < 3.8 ? walkSeg(T, 0.4, 0.9, -72, -38) : walkSeg(T, 3.8, 4.6, -38, -72);
        x = ws.x;
        gait = T < 3.8 ? ws : { ...ws, ph: -ws.ph };
        pose = mix(pose, P({ hF: lp([-14, -98], x, 0, 1), hB: [-4, -54], head: [8, -114], chest: [2, -88] }), reach);
        pose = mix(pose, P({ hF: [40, -100], hB: [-4, -54], head: [10, -116] }), E.soft(seg(T, 2.6, 3.0)) * (1 - E.soft(seg(T, 3.2, 3.5))));
      }
      pose = legs(pose, gait.ph, gait.amp, { arms: false, stride: gait.stride });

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

      fig(g, pose, x, 0, {
        held: (gg, J) => {
          if (insert < 0.92) {
            const h = J.W(J.handF);
            box(gg, h[0] - 9, h[1] - 6, 18, 12, C.butterSoft, 2);
            text(gg, '?', h[0], h[1] + 3, 9, C.umber);
          }
        },
      });
      text(g, 'you', x, 16, 8, C.muted);

      // the question sits in the slot after the hand leaves
      if (insert >= 0.92) {
        box(g, -19, -101, 7, 6, C.butterSoft, 1.5);
      }

      tickBadge(g, 148, -140, done, 7);
      bubble(g, x + 16, -124, 'sealed', glow, { tail: -6, size: 8.5 });
      sparks(g, 32, -110, T < 0 ? 0 : seg(T, 1.6, 2.2) * fade, 16, 6);
    },
  };
})();
