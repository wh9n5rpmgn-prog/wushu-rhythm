// Wushu Rhythm pose rules. Works in the browser (window.WP) and in node (module.exports) for tests.
// Input: 33 MediaPipe pose landmarks (normalized camera coords, x right, y down, NOT mirrored).
// "Left" means the player's own left. On the mirrored screen it shows on the screen's left.
(function (root) {
  const I = { nose: 0, ls: 11, rs: 12, le: 13, re: 14, lw: 15, rw: 16, lh: 23, rh: 24, lk: 25, rk: 26, la: 27, ra: 28 };

  // Thresholds in torso lengths (T = shoulder-middle to hip-middle) and degrees.
  const TH = {
    normal: { hold: 0.3, horseSpread: 1.05, horseKnee: 158, bowSpread: 0.95, bowBent: 150, bowStraight: 158,
      punchElbow: 145, punchReach: 0.75, punchLevel: 0.45, craneKnee: 0.35, craneLift: 0.45, salute: 0.45, up: 0 },
    easy: { hold: 0.2, horseSpread: 0.85, horseKnee: 166, bowSpread: 0.8, bowBent: 158, bowStraight: 148,
      punchElbow: 128, punchReach: 0.6, punchLevel: 0.6, craneKnee: 0.5, craneLift: 0.3, salute: 0.5, up: 0.12 }
  };

  // Cards. fig = stick figure as the kid sees it on the mirrored screen, in a 100x100 box.
  // Joint order: nose ls rs le re lw rw lh rh lk rk la ra (player's left is on screen-left).
  const P = (s) => s.trim().split(/\s+/).map(Number);
  const POSES = {
    horse:  { name: 'Horse Stance', cue: 'Feet wide, sit low!', color: '#e63946',
      fig: P('50 18  42 30 58 30  36 44 64 44  42 50 58 50  44 54 56 54  28 64 72 64  30 84 70 84') },
    bow:    { name: 'Bow Stance', cue: 'Big step, bend the front knee!', color: '#f4a300',
      fig: P('50 16  42 28 58 28  36 42 64 42  42 48 58 48  46 52 54 52  30 64 66 68  28 84 80 84') },
    punchL: { name: 'Punch', cue: 'Punch out this way!', color: '#2a9d8f', arrow: -1,
      fig: P('50 14  42 26 58 26  30 26 64 40  18 26 58 48  45 50 55 50  40 68 60 68  38 86 62 86') },
    punchR: { name: 'Punch', cue: 'Punch out this way!', color: '#2a9d8f', arrow: 1,
      fig: P('50 14  42 26 58 26  36 40 70 26  42 48 82 26  45 50 55 50  40 68 60 68  38 86 62 86') },
    crane:  { name: 'Crane', cue: 'Knee up, stand on one leg!', color: '#7b5cd6',
      fig: P('50 14  42 26 58 26  36 40 64 40  42 48 58 48  45 50 55 50  36 52 56 68  42 68 56 86') },
    salute: { name: 'Salute', cue: 'Fist and palm together!', color: '#1d6fd1',
      fig: P('50 14  42 26 58 26  36 40 64 40  48 36 52 36  45 50 55 50  44 68 56 68  44 86 56 86') },
    up:     { name: 'Sky Reach', cue: 'Both hands up high!', color: '#e85d9a',
      fig: P('50 14  42 26 58 26  40 14 60 14  40 4 60 4  45 50 55 50  44 68 56 68  44 86 56 86') }
  };
  const FIG_KEYS = ['nose', 'ls', 'rs', 'le', 're', 'lw', 'rw', 'lh', 'rh', 'lk', 'rk', 'la', 'ra'];

  // Turn a card figure into fake landmarks (used by tests and the title-screen demo).
  function figToLandmarks(fig) {
    const lms = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, visibility: 0 }));
    FIG_KEYS.forEach((k, i) => { lms[I[k]] = { x: 1 - fig[i * 2] / 100, y: fig[i * 2 + 1] / 100, visibility: 0.99 }; });
    return lms;
  }

  function ang(a, b, c) {
    const x1 = a.x - b.x, y1 = a.y - b.y, x2 = c.x - b.x, y2 = c.y - b.y;
    const d = Math.hypot(x1, y1) * Math.hypot(x2, y2) || 1;
    return Math.acos(Math.max(-1, Math.min(1, (x1 * x2 + y1 * y2) / d))) * 180 / Math.PI;
  }

  function measure(lms, aspect) {
    const p = {};
    for (const k in I) { const l = lms[I[k]]; p[k] = { x: l.x * (aspect || 1), y: l.y, v: l.visibility == null ? 1 : l.visibility }; }
    const sm = { x: (p.ls.x + p.rs.x) / 2, y: (p.ls.y + p.rs.y) / 2 };
    const hm = { x: (p.lh.x + p.rh.x) / 2, y: (p.lh.y + p.rh.y) / 2 };
    const T = Math.hypot(sm.x - hm.x, sm.y - hm.y) || 0.001;
    const vis = (k) => p[k].v > 0.5;
    return {
      p, T, sm, hm,
      arms: ['ls', 'le', 'lw', 'rs', 're', 'rw'].every(vis),
      legs: ['lh', 'lk', 'la', 'rh', 'rk', 'ra'].every(vis),
      lKnee: ang(p.lh, p.lk, p.la), rKnee: ang(p.rh, p.rk, p.ra),
      lElb: ang(p.ls, p.le, p.lw), rElb: ang(p.rs, p.re, p.rw),
      spread: Math.abs(p.la.x - p.ra.x) / T
    };
  }

  // Each rule returns '' when the pose is matched, or a short hint for the kid.
  function armOut(m, s, th) {
    const sh = m.p[s + 's'], w = m.p[s + 'w'], elb = m[s + 'Elb'];
    return { straight: elb > th.punchElbow, level: Math.abs(w.y - sh.y) / m.T < th.punchLevel,
      reach: Math.abs(w.x - sh.x) / m.T > th.punchReach };
  }
  function punch(m, s, th) {
    if (!m.arms) return 'Show me your arms!';
    const a = armOut(m, s, th), o = armOut(m, s === 'l' ? 'r' : 'l', th);
    if (!a.reach) return 'Punch out to the side!';
    if (!a.straight) return 'Make your arm straight!';
    if (!a.level) return 'Punch at shoulder height!';
    if (o.reach && o.level && o.straight) return 'Only one arm punches!';
    return '';
  }
  const RULES = {
    up(m, th) {
      if (!m.arms) return 'Show me your arms!';
      const top = m.p.nose.y + th.up * m.T;
      return m.p.lw.y < top && m.p.rw.y < top ? '' : 'Reach both hands up high!';
    },
    salute(m, th) {
      if (!m.arms) return 'Show me your arms!';
      const { lw, rw } = m.p, mid = { x: (lw.x + rw.x) / 2, y: (lw.y + rw.y) / 2 };
      if (Math.hypot(lw.x - rw.x, lw.y - rw.y) / m.T > th.salute) return 'Put your hands together!';
      if (mid.y < m.sm.y - 0.35 * m.T || mid.y > m.sm.y + 0.7 * m.T || Math.abs(mid.x - m.sm.x) > 0.6 * m.T) return 'Hands in front of your chest!';
      return '';
    },
    punchL: (m, th) => punch(m, 'l', th),
    punchR: (m, th) => punch(m, 'r', th),
    horse(m, th) {
      if (!m.legs) return 'Step back so I can see your feet!';
      if (m.spread < th.horseSpread) return 'Feet wider apart!';
      if (m.lKnee > th.horseKnee || m.rKnee > th.horseKnee) return 'Bend your knees and sit low!';
      if (Math.abs(m.lKnee - m.rKnee) > 35) return 'Bend both knees the same!';
      return '';
    },
    bow(m, th) {
      if (!m.legs) return 'Step back so I can see your feet!';
      if (m.spread < th.bowSpread) return 'Take a big step out!';
      const bent = Math.min(m.lKnee, m.rKnee), straight = Math.max(m.lKnee, m.rKnee);
      if (bent > th.bowBent) return 'Bend your front knee!';
      if (straight < th.bowStraight) return 'Make your back leg straight!';
      return '';
    },
    crane(m, th) {
      if (!m.legs) return 'Step back so I can see your feet!';
      for (const [s, o] of [['l', 'r'], ['r', 'l']]) {
        const kneeUp = m.p[s + 'k'].y < m.p[s + 'h'].y + th.craneKnee * m.T;
        const footUp = (m.p[o + 'a'].y - m.p[s + 'a'].y) / m.T > th.craneLift;
        if (kneeUp && footUp) return '';
      }
      return 'Lift one knee up high!';
    }
  };

  // Returns {ok: {poseId: bool}, hint: {poseId: string}, m}
  function classify(lms, aspect, level) {
    const th = TH[level] || TH.normal, m = measure(lms, aspect), ok = {}, hint = {};
    for (const id in RULES) { const h = RULES[id](m, th); ok[id] = h === ''; hint[id] = h; }
    return { ok, hint, m };
  }

  const api = { I, TH, POSES, FIG_KEYS, figToLandmarks, classify, measure };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.WP = api;
})(this);
