(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", N = 0;
  function n1(v) {
    return Math.round(v * 10) / 10;
  }
  function key(ks, f, j) {
    if (f <= ks[0][0]) return ks[0][j];
    for (var i = 1; i < ks.length; i++) if (f < ks[i][0]) {
      var a = ks[i - 1], b = ks[i];
      return a[j] + (b[j] - a[j]) * (f - a[0]) / Math.max(1, b[0] - a[0]);
    }
    return ks[ks.length - 1][j];
  }
  function step(ks, f, j) {
    var v = ks[0][j];
    ks.forEach(function(q) {
      if (f >= q[0]) v = q[j];
    });
    return v;
  }
  function bake(fn) {
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      var last = /* @__PURE__ */ new Map();
      function put(nd, attr, t) {
        var str = JSON.stringify(attr);
        if (last.get(nd) === str) return;
        last.set(nd, str);
        var u = {}, at = {};
        for (var q in attr) if (q === "opacity") u.opacity = attr[q];
        else at[q] = attr[q];
        u.attr = at;
        tl.set(nd, u, t);
      }
      for (var f = 0; f < T.totalFrames; f++) fn(f, Math.max(0, f / FPS - 6e-4), put);
    });
  }
  var HUE = { SOFA: "#C8506E", DOG: "#8E6BD6", SLIDES: "#4A79D9", CHOIR: "#B0508F", CALL: "#D9614C", ESSAY: "#1FA99E", PARTY: "#8FAF2A" };
  function bag(g, l) {
    el("path", { d: "M-14 -46L-26 -72Q0 -60 26 -72L14 -46Z", fill: "#E9D9CF", stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, g);
    el("path", { d: "M-16 -48Q-74 -36 -70 20Q-68 56 0 56Q68 56 70 20Q74 -36 16 -48Z", fill: "#F6EDE6", stroke: INK, "stroke-width": 7, "stroke-linejoin": "round" }, g);
    el("rect", { x: -64, y: -18, width: 128, height: 46, rx: 8, fill: HUE[l] || INK, stroke: INK, "stroke-width": 4 }, g);
    var t = el("text", { x: 0, y: 16, "font-size": l.length > 5 ? 32 : 36, "font-weight": 900, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill: "#fff" }, g);
    t.textContent = l;
  }
  S.registerProp("ch2_focus/bal_world", function(s, k) {
    var o = k.body, id = "balw" + N++, df = el("defs", {}, o), i;
    function grad(n, st) {
      var q = el("linearGradient", { id: id + n, x1: 0, y1: 0, x2: 0, y2: 1 }, df);
      st.forEach(function(v) {
        el("stop", { offset: v[0], "stop-color": v[1] }, q);
      });
    }
    grad("a", [[0, "#5B5A9C"], [0.45, "#C4708F"], [0.75, "#E98F86"], [1, "#F3B09A"]]);
    grad("b", [[0, "#5E8FD0"], [0.4, "#F19C97"], [0.7, "#FFB9A0"], [1, "#FFD9C6"]]);
    el("rect", { x: -900, y: -700, width: 2900, height: 3300, fill: "url(#" + id + "a)" }, o);
    var day = el("rect", { x: -900, y: -700, width: 2900, height: 3300, fill: "url(#" + id + "b)", opacity: 0 }, o);
    var sun = el("g", {}, o);
    for (i = 0; i < 12; i++) el("path", { d: "M0 0L-34 -900L34 -900Z", fill: "#FFEDE4", opacity: 0.16, transform: "rotate(" + i * 30 + ")" }, sun);
    el("circle", { r: 190, fill: "#FFEDE4", opacity: 0.35 }, sun);
    el("circle", { r: 120, fill: "#FFF7F2" }, sun);
    function cloud(g, c2, op) {
      el("path", { d: "M-150 0a56 56 0 0 1 34 -102a86 86 0 0 1 160 -14a62 62 0 0 1 98 116Z", fill: c2, opacity: op }, g);
    }
    var far = [];
    for (i = 0; i < 6; i++) {
      var c = el("g", {}, o);
      cloud(c, "#FFE3DA", 0.55);
      far.push(c);
    }
    var ridge = el("g", {}, o);
    el("path", { d: "M-820 1700L-400 540L-210 90L-110 240L20 0L150 230L250 130L420 480L520 400L980 1700Z", fill: "#4A3560", stroke: INK, "stroke-width": 7, "stroke-linejoin": "round" }, ridge);
    el("path", { d: "M20 0L70 90L30 130L-10 95L-50 128L-34 92ZM-210 90L-175 175L-215 160L-250 190ZM250 130L280 195L245 185L215 205Z", fill: "#F7DCD6" }, ridge);
    el("path", { d: "M20 0L150 230L250 130L420 480L300 900H90L140 520L60 330Z", fill: "#38284C" }, ridge);
    var hillF = el("g", {}, o);
    el("path", { d: "M-1200 130Q-900 -90 -600 60T0 30T600 50T1200 10T1800 60T2600 20V1600H-1200Z", fill: "#4E8C78" }, hillF);
    var cl = el("g", {}, o);
    el("path", { d: "M40 0L-10 70L26 150L-28 240L10 340L-34 470L14 600L-24 740L20 900L-30 1060L10 1240L-20 1500V2300H1500V260L1220 120L980 210L880 40L640 40L520 130L300 -40L170 50Z", fill: "#4A3560", stroke: INK, "stroke-width": 9, "stroke-linejoin": "round" }, cl);
    el("path", { d: "M40 0L170 50L300 -40L520 130L640 40L880 40L980 210L1220 120L1140 190L960 290L860 120L660 120L520 220L300 60L170 140L70 90Z", fill: "#F7DCD6" }, cl);
    for (i = 0; i < 9; i++) el("path", { d: "M" + (70 + i * 97 % 260) + " " + (230 + i * 190) + "l90 40l-30 70M" + (420 + i * 131 % 400) + " " + (330 + i * 170) + "l120 30l-20 90", stroke: "#6B5085", "stroke-width": 12, fill: "none", "stroke-linecap": "round" }, cl);
    var gr = el("g", {}, o), land = el("g", {}, gr);
    el("path", { d: "M-2000 0H9000V1500H-2000Z", fill: "#3C9A6C" }, land);
    el("path", { d: "M-2000 0H9000V16H-2000Z", fill: "#7FD39B" }, land);
    for (i = 0; i < 60; i++) {
      var gx = -1600 + i * 171, gy = 60 + i * 83 % 300;
      el("path", { d: "M" + gx + " " + gy + "l-9 -24M" + gx + " " + gy + "l2 -30M" + gx + " " + gy + "l14 -20", stroke: "#2C7A53", "stroke-width": 6, "stroke-linecap": "round" }, land);
      if (i % 4 === 0) el("ellipse", { cx: gx + 90, cy: gy + 60, rx: 120, ry: 24, fill: "#348A5F" }, land);
    }
    (s.trees || []).forEach(function(x, i2) {
      var h = 210 + i2 * 47 % 70;
      el("path", { d: "M" + x + " 6V-" + (h - 60), stroke: "#5A3B4E", "stroke-width": 24 }, land);
      [[0, -h, 78], [-54, -h + 56, 58], [56, -h + 50, 62]].forEach(function(q) {
        el("circle", { cx: x + q[0], cy: q[1], r: q[2], fill: i2 % 2 ? "#2F7F5B" : "#38916A", stroke: INK, "stroke-width": 6 }, land);
      });
    });
    var leaves = [];
    for (i = 0; i < 14; i++) leaves.push(el("path", { d: "M-16 0Q0 -14 16 0Q0 14 -16 0Z", fill: i % 2 ? "#7FD39B" : "#38916A", stroke: INK, "stroke-width": 3, opacity: 0 }, o));
    var tiles = [], barn = null;
    if (s.barn) {
      barn = el("g", { transform: "translate(" + s.barn + " 0)" }, land);
      el("path", { d: "M-250 4V-130H250V4Z", fill: "#B8465E", stroke: INK, "stroke-width": 8 }, barn);
      el("path", { d: "M-60 4V-90H60V4M-60 -90L60 4M60 -90L-60 4", fill: "#8E3048", stroke: "#F6EDE6", "stroke-width": 8 }, barn);
      el("path", { d: "M-300 -130L-190 -236H190L300 -130Z", fill: "#5B4A74", stroke: INK, "stroke-width": 8, "stroke-linejoin": "round" }, barn);
      el("path", { d: "M-250 -168H250M-215 -202H215", stroke: "#7A6796", "stroke-width": 7 }, barn);
    }
    for (i = 0; i < 10; i++) tiles.push(el("rect", { x: -22, y: -12, width: 44, height: 24, rx: 4, fill: "#7A6796", stroke: INK, "stroke-width": 5, opacity: 0 }, o));
    var sofa = el("g", {}, gr);
    el("path", { d: "M-120 -8V-92Q-120 -126 -84 -126H84Q120 -126 120 -92V-8Z", fill: "#C8506E", stroke: INK, "stroke-width": 7 }, sofa);
    el("rect", { x: -104, y: -62, width: 208, height: 40, rx: 14, fill: "#E27C95", stroke: INK, "stroke-width": 6 }, sofa);
    el("path", { d: "M-146 -4V-68Q-146 -90 -124 -90T-102 -68V-4ZM102 -4V-68Q102 -90 124 -90T146 -68V-4Z", fill: "#C8506E", stroke: INK, "stroke-width": 7 }, sofa);
    var dog = el("g", {}, gr);
    el("path", { d: "M-44 -34H30V0M-40 -34V0M-20 -34V0M14 -34V0M-44 -36Q-66 -50 -62 -72", stroke: INK, "stroke-width": 19, fill: "none", "stroke-linecap": "round" }, dog);
    el("path", { d: "M-44 -34H30V0M-40 -34V0M-20 -34V0M14 -34V0M-44 -36Q-66 -50 -62 -72", stroke: "#B99AF0", "stroke-width": 10, fill: "none", "stroke-linecap": "round" }, dog);
    el("circle", { cx: 42, cy: -58, r: 22, fill: "#B99AF0", stroke: INK, "stroke-width": 6 }, dog);
    el("circle", { cx: 50, cy: -62, r: 4, fill: INK }, dog);
    el("path", { d: "M28 -74L20 -46", stroke: INK, "stroke-width": 11, "stroke-linecap": "round" }, dog);
    var P = { stand: "M0 -108V-56M0 -100L-22 -62M0 -100L22 -62M0 -56L-16 0M0 -56L16 0", throw: "M0 -108V-56M0 -100L-26 -148M0 -100L24 -150M0 -56L-22 0M0 -56L20 0", wave: "M0 -108V-56M0 -100L-22 -62M0 -100L34 -146M0 -56L-14 0M0 -56L16 0", carry: "M0 -108V-56M0 -100L36 -104M0 -96L36 -92M0 -56L-22 0M0 -56L20 0", lie: "M-60 -76L0 -70M-52 -76L-84 -104M-52 -76L-28 -96M0 -70L44 -92L70 -66M0 -70L52 -72L84 -66" };
    var OW = (s.owners || []).map(function(w) {
      var g = el("g", {}, gr), q = {};
      for (var p in P) {
        var h = el("g", { opacity: 0 }, g);
        el("path", { d: P[p], stroke: INK, "stroke-width": 21, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, h);
        el("path", { d: P[p], stroke: w.c, "stroke-width": 11, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, h);
        el("circle", { cx: p === "lie" ? -84 : 0, cy: p === "lie" ? -92 : -130, r: 23, fill: w.c, stroke: INK, "stroke-width": 6 }, h);
        q[p] = h;
      }
      return { g, q };
    });
    var near = [];
    for (i = 0; i < 4; i++) {
      c = el("g", {}, o);
      cloud(c, "#FFF3EE", 0.9);
      near.push(c);
    }
    var rocks = [];
    for (i = 0; i < 12; i++) rocks.push(el("path", { d: "M-22 8L-10 -20L16 -16L24 10L2 22Z", fill: i % 2 ? "#6B5085" : "#4A3560", stroke: INK, "stroke-width": 5, opacity: 0 }, o));
    function bits(ar, f, f0, x, y, sx, put, t) {
      ar.forEach(function(b, i2) {
        var u = f - f0;
        if (u < 0 || u > 40) return put(b, { opacity: 0 }, t);
        var vx = (i2 * 37 % 17 - 8) * sx, vy = -9 - i2 * 5 % 9;
        put(b, { opacity: 1, transform: "translate(" + n1(x + vx * u) + " " + n1(y + vy * u + 0.62 * u * u) + ") rotate(" + (i2 * 40 + u * (i2 % 2 ? 13 : -11)) + ")" }, t);
      });
    }
    bake(function(f, t, put) {
      var y = key(s.ground, f, 1), gx2 = key(s.gx, f, 1), d = Math.max(0, Math.min(1, (f - s.dawn[0]) / (s.dawn[1] - s.dawn[0]))), al = key(s.alt, f, 1);
      put(day, { opacity: n1(d * 100) / 100 }, t);
      put(sun, { transform: "translate(" + n1(key(s.sun, f, 1)) + " " + n1(key(s.sun, f, 2)) + ") rotate(" + n1(f * 0.12) + ")" }, t);
      far.forEach(function(c2, i2) {
        var w = 1900, x = ((i2 * 410 - f * 0.7) % w + w) % w - 420;
        put(c2, { transform: "translate(" + n1(x) + " " + n1(180 + i2 * 293 % 900 + al * 0.25) + ") scale(" + (0.6 + i2 % 3 * 0.2) + ")" }, t);
      });
      near.forEach(function(c2, i2) {
        var q = s.near[i2];
        put(c2, q ? { opacity: 1, transform: "translate(" + n1(key(q, f, 1)) + " " + n1(key(q, f, 2)) + ") scale(" + (q[0][3] || 1.3) + ")" } : { opacity: 0 }, t);
      });
      put(ridge, { transform: "translate(" + n1(key(s.ridge, f, 1)) + " " + n1(key(s.ridge, f, 2)) + ") scale(" + Math.round(key(s.ridge, f, 3) * 1e3) / 1e3 + ")", opacity: f < s.ridgeOff ? 1 : 0 }, t);
      put(hillF, { transform: "translate(" + n1(-(f * 0.35) % 600) + " " + n1(y - 150) + ")" }, t);
      put(cl, { transform: "translate(" + n1(key(s.cliff, f, 1)) + " " + n1(key(s.cliff, f, 2)) + ")" }, t);
      put(gr, { transform: "translate(0 " + n1(y) + ")" }, t);
      put(land, { transform: "translate(" + n1(-gx2) + " 0)" }, t);
      put(sofa, { transform: "translate(" + n1(key(s.sofa, f, 1)) + " " + n1(key(s.sofa, f, 2)) + ")" }, t);
      put(dog, { transform: "translate(" + n1(key(s.dog, f, 1)) + " " + n1(key(s.dog, f, 2) - Math.abs(Math.sin(f * 0.33)) * 12) + ")" }, t);
      OW.forEach(function(w, i2) {
        var ks = s.owners[i2].k, p = step(ks, f, 3), x = key(ks, f, 1), mv = Math.abs(key(ks, f + 1, 1) - x) > 1.5, dir = step(ks, f, 4) || 1;
        put(w.g, { transform: "translate(" + n1(x) + " " + n1(key(ks, f, 2) - (mv ? Math.abs(Math.sin(f * 0.5)) * 12 : p === "lie" ? 0 : Math.abs(Math.sin(f * 0.13 + i2)) * 3)) + ") scale(" + dir + " 1) rotate(" + (mv ? n1(5 * Math.sin(f * 0.5)) : 0) + ")" }, t);
        for (var q in w.q) put(w.q[q], { opacity: q === p ? 1 : 0 }, t);
      });
      bits(leaves, f, s.leaf[0], s.leaf[1], s.leaf[2], 1.2, put, t);
      bits(tiles, f, s.tile[0], s.tile[1], s.tile[2], 1.3, put, t);
      bits(rocks, f, s.rock[0], s.rock[1], s.rock[2], -1, put, t);
    });
    return { top: 0, outline: [[0, 0], [1080, 0], [1080, 1920], [0, 1920]] };
  });
  S.registerProp("ch2_focus/bal_back", function(s, k) {
    var o = k.body, i, bk;
    el("path", { d: "M-72 -540L-146 -180M72 -540L146 -180M-32 -540L-74 -190M32 -540L74 -190", stroke: INK, "stroke-width": 7 }, o);
    bk = o;
    o = el("g", { transform: "translate(0 -110)" }, bk);
    el("path", { d: "M-72 -430C-90 -520 -232 -600 -232 -770A232 232 0 0 1 232 -770C232 -600 90 -520 72 -430Z", fill: s.a, stroke: INK, "stroke-width": 10, "stroke-linejoin": "round" }, o);
    el("path", { d: "M-30 -434C-38 -520 -90 -620 -90 -770Q-90 -960 0 -1000Q90 -960 90 -770C90 -620 38 -520 30 -434Z", fill: s.b }, o);
    el("path", { d: "M-72 -430C-90 -520 -232 -600 -232 -770A232 232 0 0 1 -60 -994Q-168 -930 -168 -770C-168 -620 -64 -520 -54 -432Z", fill: s.b, opacity: 0.55 }, o);
    el("path", { d: "M150 -920Q196 -860 200 -780", stroke: "#fff", "stroke-width": 14, "stroke-linecap": "round", fill: "none", opacity: 0.6 }, o);
    el("rect", { x: -78, y: -446, width: 156, height: 26, rx: 8, fill: s.c || INK, stroke: INK, "stroke-width": 7 }, o);
    el("rect", { x: -26, y: -400, width: 52, height: 26, rx: 6, fill: "#8C93A8", stroke: INK, "stroke-width": 6 }, o);
    var fl = el("g", {}, o);
    el("path", { d: "M-24 0Q-44 -50 0 -120Q44 -50 24 0Z", fill: "#FF7A5C", stroke: INK, "stroke-width": 5 }, fl);
    el("path", { d: "M-12 0Q-20 -28 0 -66Q20 -28 12 0Z", fill: "#FFF3EE" }, fl);
    el("path", { d: "M-154 -180H154L134 0H-134Z", fill: "#6B4258", stroke: INK, "stroke-width": 9, "stroke-linejoin": "round" }, bk);
    bake(function(f, t, put) {
      var on = (s.flame || []).some(function(q) {
        return f >= q[0] && f < q[1];
      }), z = (on ? 1.25 : 0.34) + 0.12 * Math.sin(f * 1.9) + 0.06 * Math.sin(f * 0.9);
      put(fl, { transform: "translate(0 -402) scale(" + n1(z * 9) / 10 + " " + Math.round(z * 100) / 100 + ")" }, t);
    });
    return { top: -1e3, outline: [[-230, 0], [-230, -1e3], [230, -1e3], [230, 0]] };
  });
  S.registerProp("ch2_focus/bal_front", function(s, k) {
    var o = k.body, i;
    var b = el("g", { transform: "scale(1.2)" }, o);
    el("path", { d: "M-132 -150H132L114 6H-114Z", fill: "#B9735F", stroke: INK, "stroke-width": 9, "stroke-linejoin": "round" }, b);
    for (i = 0; i < 3; i++) el("path", { d: "M" + (-126 + i * 4) + " " + (-112 + i * 38) + "H" + (126 - i * 4), stroke: "#8E5148", "stroke-width": 8 }, b);
    for (i = -3; i <= 3; i++) el("path", { d: "M" + i * 33 + " -146L" + i * 29 + " 2", stroke: "#D9947C", "stroke-width": 7 }, b);
    el("rect", { x: -142, y: -166, width: 284, height: 30, rx: 14, fill: "#D9947C", stroke: INK, "stroke-width": 8 }, b);
    var hole = el("path", { d: "M60 6L70 -44L92 -30L100 -76L132 -60L116 6Z", fill: "#3A2230", stroke: INK, "stroke-width": 6, opacity: 0 }, b);
    var RP = (s.bags || []).map(function(q) {
      var g = el("g", { opacity: 0 }, o);
      (q.h || []).forEach(function(h) {
        var d = "M" + h[0] + " " + h[1] + "L" + h[2] + " " + h[3];
        el("path", { d, stroke: INK, "stroke-width": 17, "stroke-linecap": "round" }, g);
        el("path", { d, stroke: "#F0D9C8", "stroke-width": 8, "stroke-linecap": "round" }, g);
        el("circle", { cx: h[2], cy: h[3], r: 11, fill: "none", stroke: INK, "stroke-width": 13 }, g);
        el("circle", { cx: h[2], cy: h[3], r: 11, fill: "none", stroke: "#DCE5EC", "stroke-width": 6 }, g);
      });
      return g;
    });
    var B = (s.bags || []).map(function(q) {
      var g = el("g", { opacity: 0 }, o);
      bag(g, q.l);
      return g;
    });
    bake(function(f, t, put) {
      put(hole, { opacity: s.dent && f >= s.dent ? 1 : 0 }, t);
      (s.bags || []).forEach(function(q, i2) {
        var u = f - q.on, w = f < 0 ? 0 : 1.6 * Math.sin(f * 0.21 + i2), z = u < 8 ? 1 - 0.14 * Math.sin(Math.PI * Math.max(0, u) / 8) : 1;
        put(RP[i2], { opacity: f >= q.on && f < q.off ? 1 : 0 }, t);
        put(B[i2], { opacity: f >= q.on && f < q.off ? 1 : 0, transform: "translate(" + q.x + " " + q.y + ") rotate(" + n1((q.r || 0) + w) + ") scale(" + (q.s || 1) + " " + Math.round(z * (q.s || 1) * 100) / 100 + ")" }, t);
      });
    });
    return { top: -150, outline: [[-130, 0], [-130, -150], [130, -150], [130, 0]] };
  });
  S.registerProp("ch2_focus/bal_air", function(s, k) {
    var o = k.body, B = (s.fly || []).map(function(q) {
      var g = el("g", { opacity: 0 }, o);
      bag(g, q.l);
      return g;
    });
    bake(function(f, t, put) {
      s.fly.forEach(function(q, i) {
        var a = q.k, on = f >= a[0][0] && f < a[a.length - 1][0];
        put(B[i], on ? { opacity: 1, transform: "translate(" + n1(key(a, f, 1)) + " " + n1(key(a, f, 2)) + ") rotate(" + n1(key(a, f, 3)) + ")" + (q.s ? " scale(" + q.s + ")" : "") } : { opacity: 0 }, t);
      });
    });
    return { top: 0, outline: [[0, 0], [1080, 0], [1080, 1920], [0, 1920]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
