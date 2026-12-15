// Editorial preview scene: a man pushes a cube, shaves it into a sphere, and rolls it away.
// Draws in a 380x230 logical space. The host sets the canvas resolution and scale.
(function () {
  const W = 380;
  const H = 230;
  const DUR = 15.0;
  const GROUND = 176;

  const T_PUSH_END = 2.6;
  const T_TRIM_START = 3.3;
  const T_TRIM_END = 9.4;
  const T_ROLL_START = 11.4;
  const T_ROLL_END = 14.1;

  const C = {
    creamLight: "#F9F4E9",
    creamDark: "#F1EADB",
    shirt: "#8E8E8E",
    shirtLight: "#9C9C9C",
    shirtDark: "#777777",
    jeans: "#3A3A3A",
    jeansLight: "#484848",
    shoe: "#232323",
    skin: "#C99775",
    skinDark: "#AE7D5D",
    hair: "#2A2A2A",
    orange: "#F26B21",
    shadow: "43, 37, 29",
  };

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }
  function smooth(a, b, x) {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  }
  function easeInOut(x) {
    x = clamp(x, 0, 1);
    return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  }
  function mixPoint(a, b, t) {
    return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function capsule(ctx, a, b, width, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.stroke();
    ctx.restore();
  }

  function limb(ctx, points, widths, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (let i = 0; i < points.length - 1; i++) {
      ctx.lineWidth = widths[i];
      ctx.beginPath();
      ctx.moveTo(points[i][0], points[i][1]);
      ctx.lineTo(points[i + 1][0], points[i + 1][1]);
      ctx.stroke();
    }
    ctx.restore();
  }

  function softShadow(ctx, x, y, rx, ry, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(${C.shadow}, ${alpha})`);
    g.addColorStop(0.45, `rgba(${C.shadow}, ${alpha * 0.55})`);
    g.addColorStop(1, `rgba(${C.shadow}, 0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function background(ctx) {
    const g = ctx.createRadialGradient(W * 0.42, H * 0.36, 20, W * 0.42, H * 0.36, W * 0.82);
    g.addColorStop(0, C.creamLight);
    g.addColorStop(1, C.creamDark);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  function drawEffort(ctx, origin, effort, t, dirX) {
    if (effort <= 0.001) return;
    const pulse = 0.84 + 0.16 * Math.sin(t * 8.5);
    const lengths = [8, 13, 10];
    ctx.save();
    ctx.strokeStyle = C.orange;
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.globalAlpha = effort * pulse;
    for (let i = 0; i < 3; i++) {
      const a = 196 * Math.PI / 180;
      const len = lengths[i] * (0.88 + 0.12 * pulse);
      const y = origin[1] + (i - 1) * 7;
      const dx = Math.cos(a) * len * (dirX || 1);
      ctx.beginPath();
      ctx.moveTo(origin[0], y);
      ctx.lineTo(origin[0] + dx, y + Math.sin(a) * len * 0.5 + len * 0.35);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawFootEffort(ctx, origin, effort, t) {
    if (effort <= 0.001) return;
    const pulse = 0.8 + 0.2 * Math.sin(t * 9.2);
    ctx.save();
    ctx.strokeStyle = C.orange;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.globalAlpha = effort * pulse;
    for (let i = 0; i < 2; i++) {
      const y = origin[1] - 6 - i * 5;
      ctx.beginPath();
      ctx.moveTo(origin[0] - 4, y);
      ctx.lineTo(origin[0] - 12 - i * 2, y + 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawTool(ctx, hand, angle, alpha) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.translate(hand[0], hand[1]);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;
    // Handle toward the body.
    ctx.fillStyle = "#3B3B3B";
    roundRectPath(ctx, -17, -4, 13, 8, 2.8);
    ctx.fill();
    // Metal rasp.
    const g = ctx.createLinearGradient(0, -3, 0, 3);
    g.addColorStop(0, "#C4C4C4");
    g.addColorStop(1, "#8E8E8E");
    ctx.fillStyle = g;
    roundRectPath(ctx, -4, -3.4, 22, 6.8, 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(30, 30, 30, 0.45)";
    ctx.lineWidth = 0.7;
    ctx.stroke();
    // Teeth.
    ctx.strokeStyle = "rgba(40, 40, 40, 0.45)";
    ctx.lineWidth = 0.7;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(1 + i * 3.0, -2.8);
      ctx.lineTo(1.8 + i * 3.0, 2.8);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawShavings(ctx, origin, progress, t) {
    if (progress <= 0.01 || progress >= 0.995) return;
    ctx.save();
    ctx.strokeStyle = "#8C8C8C";
    ctx.lineWidth = 1.4;
    ctx.lineCap = "round";
    for (let i = 0; i < 28; i++) {
      const seed = (i * 0.6180339887) % 1;
      const phase = (progress * 2.1 + seed) % 1;
      const x = origin[0] + (seed - 0.5) * 40 + phase * 10 - 6;
      const y = origin[1] + phase * phase * 70;
      const a = (1 - phase) * 0.8 * clamp(progress * 6, 0, 1);
      ctx.strokeStyle = i % 3 === 0 ? "#A6A6A6" : "#6E6E6E";
      ctx.globalAlpha = a;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 3, y + 2.8, x + 1.4, y + 5.4);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawObject(ctx, cx, cy, morph, roll) {
    const half = 48;
    const size = half * 2;
    const x0 = cx - half;
    const y0 = cy - half;
    const x1 = cx + half;
    const y1 = cy + half;

    // Front face, rounded continuously into a circle.
    const radius = half * smooth(0, 1, morph);

    // Soft shadow under the object.
    const shadowRx = 54 - 10 * smooth(0, 1, morph);
    const fade = clamp((W + 80 - cx) / 90, 0, 1);
    softShadow(ctx, cx + 2, GROUND + 3, shadowRx, 7.5, 0.24 * fade);

    // Top and side faces of the cube, behind the front face. They shrink as
    // the front face rounds, so the solid stays one connected object.
    const facetAlpha = 1 - smooth(2, 13, radius);
    const topSpan = half - radius;
    if (facetAlpha > 0.004 && topSpan > 0.6) {
      const dx = 9 * (1 - smooth(0.1, 0.72, morph));
      const dy = -dx;
      ctx.save();
      ctx.globalAlpha = facetAlpha;

      ctx.beginPath();
      ctx.moveTo(x0 + radius, y0);
      ctx.lineTo(x1 - radius, y0);
      ctx.lineTo(x1 - radius + dx, y0 + dy);
      ctx.lineTo(x0 + radius + dx, y0 + dy);
      ctx.closePath();
      const topG = ctx.createLinearGradient(x0, y0 + dy, x1 + dx, y0);
      topG.addColorStop(0, "#D2D2D2");
      topG.addColorStop(1, "#B4B4B4");
      ctx.fillStyle = topG;
      ctx.fill();
      ctx.strokeStyle = "rgba(30, 30, 30, 0.12)";
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x1, y0 + radius);
      ctx.lineTo(x1 + dx, y0 + radius + dy);
      ctx.lineTo(x1 + dx, y1 - radius + dy);
      ctx.lineTo(x1, y1 - radius);
      ctx.closePath();
      const sideG = ctx.createLinearGradient(x1, y0, x1 + dx, y1);
      sideG.addColorStop(0, "#7E7E7E");
      sideG.addColorStop(1, "#5D5D5D");
      ctx.fillStyle = sideG;
      ctx.fill();
      ctx.strokeStyle = "rgba(20, 20, 20, 0.16)";
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.restore();
    }

    ctx.save();
    roundRectPath(ctx, x0, y0, size, size, radius);
    const frontG = ctx.createLinearGradient(x0, y0, x1, y1);
    frontG.addColorStop(0, "#BFBFBF");
    frontG.addColorStop(1, "#868686");
    ctx.fillStyle = frontG;
    ctx.fill();

    // Sphere shading fades in over the flat face. The highlight orbits as the
    // ball rolls, which makes the spin readable.
    const sphereAlpha = smooth(0.1, 0.92, morph);
    if (sphereAlpha > 0.004) {
      ctx.save();
      ctx.clip();
      const ang = -2.35 + (roll || 0);
      const sx = cx + Math.cos(ang) * size * 0.24;
      const sy = cy + Math.sin(ang) * size * 0.24;
      const rg = ctx.createRadialGradient(sx, sy, 2, sx, sy, size * 0.8);
      rg.addColorStop(0, "#D9D9D9");
      rg.addColorStop(0.22, "#B4B4B4");
      rg.addColorStop(0.52, "#8A8A8A");
      rg.addColorStop(0.8, "#696969");
      rg.addColorStop(1, "#525252");
      ctx.globalAlpha = sphereAlpha;
      ctx.fillStyle = rg;
      ctx.fillRect(x0 - 2, y0 - 2, size + 4, size + 4);
      ctx.restore();
    }

    // A soft rim keeps the object separate from the cream background.
    ctx.strokeStyle = "rgba(30, 30, 30, 0.12)";
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
  }

  const POSE_HARD = {
    hip: [88, 130],
    shoulder: [114, 94],
    head: [127, 79],
    backKnee: [67, 147],
    backAnkle: [49, 168],
    backFoot: [38, 172],
    frontKnee: [80, 150],
    frontAnkle: [75, 168],
    frontFoot: [86, 172],
  };

  const POSE_TRIM = {
    hip: [92, 130],
    shoulder: [94, 94],
    head: [102, 79],
    backKnee: [88, 149],
    backAnkle: [86, 168],
    backFoot: [76, 172],
    frontKnee: [98, 149],
    frontAnkle: [98, 168],
    frontFoot: [109, 172],
  };

  const POSE_STAND = {
    hip: [68, 130],
    shoulder: [68, 94],
    head: [76, 79],
    backKnee: [63, 147],
    backAnkle: [58, 168],
    backFoot: [50, 172],
    frontKnee: [76, 150],
    frontAnkle: [76, 168],
    frontFoot: [87, 172],
  };

  const POSE_FINAL = {
    hip: [86, 130],
    shoulder: [108, 98],
    head: [121, 83],
    backKnee: [70, 147],
    backAnkle: [56, 168],
    backFoot: [46, 172],
    frontKnee: [84, 150],
    frontAnkle: [80, 168],
    frontFoot: [90, 172],
  };

  const POSE_KEYS = Object.keys(POSE_HARD);

  function blendPose(a, b, u) {
    const out = {};
    for (const key of POSE_KEYS) out[key] = mixPoint(a[key], b[key], u);
    return out;
  }

  function poseAt(t) {
    let p = blendPose(POSE_HARD, POSE_TRIM, smooth(2.7, 3.3, t));
    p = blendPose(p, POSE_STAND, smooth(9.5, 10.3, t));
    p = blendPose(p, POSE_FINAL, smooth(10.6, 11.0, t));
    p = blendPose(p, POSE_STAND, smooth(11.9, 12.8, t));

    // Push cycle. The body surges into the object and the back heel lifts.
    const pushActive = smooth(0.05, 0.4, t) * (1 - smooth(2.4, 2.95, t));
    const surge = Math.pow((Math.sin(t * 9.5 - Math.PI / 2) + 1) / 2, 1.35);
    p.hip[0] += 3.6 * surge * pushActive;
    p.shoulder[0] += 6.2 * surge * pushActive;
    p.head[0] += 3.0 * surge * pushActive;
    p.head[1] -= 1.6 * surge * pushActive;
    p.frontKnee[1] += 3.0 * (1 - surge) * pushActive;
    p.backKnee[0] -= 2.0 * surge * pushActive;
    p.backAnkle[1] -= 6.0 * surge * pushActive;
    p.backFoot[1] -= 6.0 * surge * pushActive;

    // Trim cycle. The shoulder and head work with the rasp.
    const trimActive = smooth(3.2, 3.5, t) * (1 - smooth(9.3, 9.7, t));
    const stroke = Math.sin((t - 3.2) * 6.1);
    p.shoulder[0] += 2.2 * stroke * trimActive;
    p.head[0] += 1.4 * stroke * trimActive;
    p.head[1] += 0.5 * Math.abs(stroke) * trimActive;

    return p;
  }

  function drawMan(ctx, t, cx, p, manDx, hand, backHand, toolAlpha, effort, footEffort) {
    const local = {};
    for (const key of POSE_KEYS) local[key] = [p[key][0] + manDx, p[key][1]];

    const half = 48;
    const contactHand = [cx - half + 2, 116];
    const relaxedHand = [local.shoulder[0] + 4, local.shoulder[1] + 40];
    const handPoint = hand || contactHand;
    const backPoint = backHand || [handPoint[0], handPoint[1] - 7];

    function armPoints(s, h) {
      const mid = [(s[0] + h[0]) / 2, (s[1] + h[1]) / 2];
      const elbow = [mid[0] - 1, mid[1] + 5];
      return [s, elbow, h];
    }

    const backShoulder = [local.shoulder[0] - 1, local.shoulder[1] - 2];
    const backArm = armPoints(backShoulder, backPoint);
    const frontArm = armPoints(local.shoulder, handPoint);

    drawEffort(ctx, [local.shoulder[0] - 16, local.shoulder[1] + 2], effort, t);
    drawFootEffort(ctx, [local.backFoot[0] - 2, local.backFoot[1]], footEffort, t);

    softShadow(ctx, 70 + manDx, GROUND + 3, 39, 5.5, 0.16);

    limb(ctx, backArm, [6.2, 5.8], C.skinDark);

    limb(ctx, [local.hip, local.backKnee, [local.backAnkle[0], 169]], [12, 10], C.jeans);
    drawShoe(ctx, local.backFoot, false);

    limb(ctx, [local.hip, local.frontKnee, [local.frontAnkle[0], 169]], [12.5, 10.5], C.jeansLight);
    drawShoe(ctx, local.frontFoot, true);

    const hip = local.hip;
    const sh = local.shoulder;
    const dx = sh[0] - hip[0];
    const dy = sh[1] - hip[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const hipW = 8.5;
    const shW = 11;
    ctx.save();
    const tg = ctx.createLinearGradient(hip[0] - nx * 11, hip[1] - ny * 11, hip[0] + nx * 11, hip[1] + ny * 11);
    tg.addColorStop(0, C.shirtLight);
    tg.addColorStop(1, C.shirtDark);
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.moveTo(hip[0] - nx * hipW, hip[1] - ny * hipW);
    ctx.lineTo(sh[0] - nx * shW, sh[1] - ny * shW);
    ctx.lineTo(sh[0] + nx * shW, sh[1] + ny * shW);
    ctx.lineTo(hip[0] + nx * hipW, hip[1] + ny * hipW);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(hip[0], hip[1], hipW, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(sh[0], sh[1], shW, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = C.shirtDark;
    ctx.lineWidth = 9.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(backShoulder[0], backShoulder[1]);
    ctx.lineTo(backArm[1][0], backArm[1][1]);
    ctx.stroke();
    ctx.restore();

    const neck = [local.shoulder[0] + (local.head[0] - local.shoulder[0]) * 0.55, local.shoulder[1] + (local.head[1] - local.shoulder[1]) * 0.55];
    capsule(ctx, [local.shoulder[0] + 1, local.shoulder[1] - 3], neck, 7, C.skinDark);

    drawHead(ctx, local.head);

    limb(ctx, frontArm, [6.5, 6.2], C.skin);
    ctx.save();
    ctx.strokeStyle = C.shirt;
    ctx.lineWidth = 9.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(local.shoulder[0], local.shoulder[1]);
    ctx.lineTo(frontArm[1][0], frontArm[1][1]);
    ctx.stroke();
    ctx.restore();

    drawHand(ctx, backPoint, C.skinDark);

    if (toolAlpha > 0.01) {
      const ang = Math.atan2(handPoint[1] - local.shoulder[1], handPoint[0] - local.shoulder[0]) + 0.75 + 0.1 * Math.sin((t - 3.2) * 6.1);
      drawTool(ctx, handPoint, ang, toolAlpha);
    }

    drawHand(ctx, handPoint, C.skin);
  }

  function drawShoe(ctx, foot, front) {
    ctx.save();
    ctx.fillStyle = C.shoe;
    const lift = clamp(172 - foot[1], 0, 8);
    roundRectPath(ctx, foot[0] - 6, GROUND - 8 - lift, 18, 8, 3.5);
    ctx.fill();
    ctx.restore();
  }

  function drawHand(ctx, point, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(point[0], point[1], 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawHead(ctx, head) {
    const [hx, hy] = head;
    ctx.save();
    ctx.fillStyle = C.hair;
    ctx.beginPath();
    ctx.arc(hx - 1.5, hy - 2, 10.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = C.skin;
    ctx.beginPath();
    ctx.arc(hx + 2.2, hy + 1, 8.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(hx + 10, hy + 2.2, 2.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = C.skinDark;
    ctx.beginPath();
    ctx.arc(hx - 2, hy + 1.5, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(40, 32, 26, 0.65)";
    ctx.lineWidth = 1.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(hx + 5.4, hy - 0.6);
    ctx.lineTo(hx + 8.2, hy - 0.1);
    ctx.stroke();
    ctx.restore();
  }

  function drawScene(ctx, t) {
    background(ctx);

    const pushU = smooth(0, 1, clamp(t / T_PUSH_END, 0, 1));
    const morph = smooth(0, 1, clamp((t - T_TRIM_START) / (T_TRIM_END - T_TRIM_START), 0, 1));

    const pushDx = 14 * pushU;
    const finalDx = 8 * smooth(10.7, 11.3, t);
    const rollU = clamp((t - T_ROLL_START) / (T_ROLL_END - T_ROLL_START), 0, 1);
    const rollDx = t > T_ROLL_START ? 252 * Math.pow(rollU, 1.9) : 0;

    const cx = 202 + pushDx + finalDx + rollDx;
    const cy = GROUND - 48;
    const roll = rollDx / 48;

    const p = poseAt(t);
    const manDx = 28 * smooth(2.7, 3.3, t)
      - 8 * smooth(9.5, 10.3, t)
      + 7 * smooth(10.6, 11.0, t)
      - 7 * smooth(11.9, 12.6, t);

    const stroke = Math.sin((t - 3.2) * 6.1);
    const contactHand = [cx - 48 + 2, 116];
    const trimHand = [cx - 56, 100 + 8 * stroke];
    const sideHand = [p.shoulder[0] + manDx + 5, p.shoulder[1] + 40];

    let hand = mixPoint(contactHand, trimHand, smooth(2.9, 3.4, t));
    hand = mixPoint(hand, sideHand, smooth(9.4, 10.1, t));
    hand = mixPoint(hand, contactHand, smooth(10.6, 11.0, t));

    // The ball leaves his hands when it rolls away.
    const release = smooth(11.2, 11.9, t);
    hand = mixPoint(hand, sideHand, release);

    const trimBack = smooth(2.9, 3.4, t) * (1 - smooth(9.4, 10.1, t));
    let backHand = mixPoint([hand[0], hand[1] - 7], [p.hip[0] + manDx - 13, p.hip[1] + 4], trimBack);
    backHand = mixPoint(backHand, [p.shoulder[0] + manDx + 9, p.shoulder[1] + 33], release);

    const pushEffort = 1 - smooth(2.3, 2.9, t);
    const trimEffort = 0.8 * smooth(3.2, 3.6, t) * (1 - smooth(9.2, 9.6, t));
    const finalEffort = 0.7 * smooth(10.7, 11.1, t) * (1 - smooth(11.6, 12.2, t));
    const effort = Math.max(pushEffort, trimEffort, finalEffort);
    const footEffort = pushEffort * 0.8;

    // Gentle tremble while straining.
    const strain = 1 - smooth(2.2, 3.0, t);
    const tremble = Math.sin(t * 8.5) * 0.55 * strain;

    // Shavings fall from the top-left corner while he works.
    const trimProgress = clamp((t - T_TRIM_START) / (T_TRIM_END - T_TRIM_START), 0, 1);
    drawShavings(ctx, [cx - 40, 106], trimProgress, t);

    if (cx - 48 < W + 10) {
      drawObject(ctx, cx + tremble, cy, morph, roll);
    }

    const toolAlpha = smooth(2.7, 3.0, t) * (1 - smooth(9.3, 9.7, t));
    drawMan(ctx, t, cx + tremble, p, manDx, hand, backHand, toolAlpha, effort, footEffort);
  }

  const scene = {
    width: W,
    height: H,
    duration: DUR,
    draw(ctx, time) {
      const t = ((time % DUR) + DUR) % DUR;
      ctx.save();
      drawScene(ctx, t);
      ctx.restore();
    },
  };

  window.CUBE_PUSH_SCENE = scene;
})();
