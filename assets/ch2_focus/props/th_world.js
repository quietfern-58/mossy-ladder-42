(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", N = 0;
  function n1(v) {
    return Math.round(v * 10) / 10;
  }
  function n2(v) {
    return Math.round(v * 100) / 100;
  }
  function key(ks, f, j) {
    if (f <= ks[0][0]) return ks[0][j];
    for (var i = 1; i < ks.length; i++) if (f < ks[i][0]) {
      var a = ks[i - 1], b = ks[i];
      return a[j] + (b[j] - a[j]) * (f - a[0]) / Math.max(0.01, b[0] - a[0]);
    }
    return ks[ks.length - 1][j];
  }
  function step(ks, f) {
    var v = ks[0][1];
    ks.forEach(function(q) {
      if (f >= q[0]) v = q[1];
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
  function txt(g, s, x, y, z, c, a) {
    var t = el("text", { x, y, "font-size": z, "font-weight": 900, "font-family": "Inter, Arial, sans-serif", "text-anchor": a || "middle", fill: c }, g);
    t.textContent = s;
    return t;
  }
  var COL = { ari: ["#2EC4B6", "#F3F1FA"], juno: ["#B9D94A", "#F3F1FA"], a: ["#8FA648", "#CFCBDD"], b: ["#7F8FA8", "#C9C6D8"], c: ["#B0697F", "#CFCBDD"], d: ["#5F9C98", "#CFCBDD"] };
  function ball(g, c, flat) {
    var q = COL[c], b = el("g", flat ? { transform: "translate(0 22) scale(1.1 .74)" } : {}, g);
    el("circle", { r: 85, fill: q[1], stroke: INK, "stroke-width": 11 }, b);
    el("path", { d: "M-80 -28Q0 -62 80 -28L80 28Q0 -4 -80 28Z", fill: q[0], stroke: INK, "stroke-width": 7 }, b);
    el("path", { d: "M-34 -78Q0 -92 34 -78Q22 -58 0 -58Q-22 -58 -34 -78Z", fill: q[0], stroke: INK, "stroke-width": 7 }, b);
    el("path", { d: "M-50 66Q0 40 50 66Q28 84 0 85Q-28 84 -50 66Z", fill: q[0], stroke: INK, "stroke-width": 7 }, b);
    [[-22, 22, -28], [30, -30, 34]].forEach(function(p) {
      var h = el("g", { transform: "translate(" + p[0] + " " + p[1] + ") rotate(" + p[2] + ")" }, b);
      el("rect", { x: -31, y: -11, width: 62, height: 22, rx: 11, fill: "#F0B7A4", stroke: INK, "stroke-width": 6 }, h);
      el("path", { d: "M-8 0h16", stroke: "#B5685A", "stroke-width": 7 }, h);
    });
    return b;
  }
  function mkBalls(o, list) {
    return (list || []).map(function(q) {
      var g = el("g", { opacity: 0 }, o);
      ball(g, q.c, q.flat);
      return { g, q };
    });
  }
  function putBalls(L, f, t, put) {
    L.forEach(function(b) {
      var q = b.q, on = f >= (q.on || 0) && f < (q.off || 1e6), z = q.r || 1;
      if (on) put(b.g, { opacity: 1, transform: "translate(" + n1(key(q.k, f, 1)) + " " + n1(key(q.k, f, 2)) + ") rotate(" + n1(key(q.k, f, 3)) + ") scale(" + z + ")" }, t);
      else put(b.g, { opacity: 0 }, t);
    });
  }
  function curtain(g, x, w, y0, y1) {
    var i, n = Math.round(w / 54), d = w / n;
    el("rect", { x, y: y0, width: w, height: y1 - y0, fill: "#7E2F5F", stroke: INK, "stroke-width": 11 }, g);
    for (i = 0; i < n; i++) el("path", { d: "M" + n1(x + d * (i + 0.5)) + " " + (y0 + 20) + "V" + (y1 - 8), stroke: i % 2 ? "#5D2049" : "#9B4377", "stroke-width": 20 }, g);
  }
  function mkRopes(o, list) {
    return (list || []).map(function(q) {
      var a = el("path", { stroke: INK, "stroke-width": 24, "stroke-linecap": "round", fill: "none" }, o), b = el("path", { stroke: "#D9C3B0", "stroke-width": 13, "stroke-linecap": "round", fill: "none" }, o), g = el("g", {}, o);
      el("circle", { cy: 14, r: 26, fill: "#D9C3B0", stroke: INK, "stroke-width": 9 }, g);
      var tg = el("g", {}, o), w = q.w;
      el("rect", { x: -w / 2, y: -40, width: w, height: 80, rx: 12, fill: q.c, stroke: INK, "stroke-width": 10 }, tg);
      txt(tg, q.tag, 0, 18, 50, "#fff");
      return { a, b, g, t: tg, q };
    });
  }
  function putRopes(rp, f, t, put) {
    rp.forEach(function(r) {
      var q = r.q, on = f >= (q.on || 0) && f < (q.off || 1e6);
      [r.a, r.b, r.g, r.t].forEach(function(n, i) {
        if (!on) put(n, { opacity: 0 }, t);
      });
      if (!on) return;
      var dy = key(q.k, f, 1), dx = key(q.k, f, 2), y = 1230 + dy, d = "M" + q.x + " -900L" + n1(q.x + dx) + " " + n1(y);
      put(r.a, { opacity: 1, d }, t);
      put(r.b, { opacity: 1, d }, t);
      put(r.g, { opacity: 1, transform: "translate(" + n1(q.x + dx) + " " + n1(y) + ")" }, t);
      put(r.t, { opacity: 1, transform: "translate(" + n1(q.x + q.tx + dx * 0.7) + " " + n1(q.ty + dy + Math.max(0, dy - 60) * 1.7) + ")" }, t);
    });
  }
  function mkFlowers(o, list) {
    return (list || []).map(function(q, i) {
      var g = el("g", { opacity: 0 }, o), c = ["#E4637C", "#F6EFF8", "#B58BE0"][q.c % 3], m;
      el("path", { d: "M0 0Q8 40 -4 84", stroke: INK, "stroke-width": 19, fill: "none", "stroke-linecap": "round" }, g);
      el("path", { d: "M0 0Q8 40 -4 84", stroke: "#6FBF83", "stroke-width": 9, fill: "none", "stroke-linecap": "round" }, g);
      for (m = 0; m < 5; m++) el("circle", { cx: n1(24 * Math.cos(m * 1.2566)), cy: n1(24 * Math.sin(m * 1.2566)), r: 19, fill: c, stroke: INK, "stroke-width": 7 }, g);
      el("circle", { r: 15, fill: "#7E2F5F" }, g);
      return { g, k: q.k, on: q.on || q.k[0][0], off: q.off || 1e6 };
    });
  }
  function putFlowers(fl, f, t, put) {
    fl.forEach(function(q) {
      put(q.g, f >= q.on && f < q.off ? { opacity: 1, transform: "translate(" + n1(key(q.k, f, 1)) + " " + n1(key(q.k, f, 2)) + ") rotate(" + n1(key(q.k, f, 3)) + ")" } : { opacity: 0 }, t);
    });
  }
  S.registerProp("ch2_focus/th_world", function(s, k) {
    var o = k.body, id = "thw" + N++, df = el("defs", {}, o), i, j, F = s.floor;
    var cp = el("clipPath", { id: id + "c" }, df);
    el("rect", { x: 560, y: -400, width: 1500, height: F - 60 + 400 }, cp);
    var lg = el("linearGradient", { id: id + "l", x1: 0, y1: 0, x2: 0, y2: 1 }, df);
    el("stop", { offset: 0, "stop-color": "#fff", "stop-opacity": 0.5 }, lg);
    el("stop", { offset: 1, "stop-color": "#fff", "stop-opacity": 0.12 }, lg);
    el("rect", { x: -1200, y: -900, width: 4600, height: 3400, fill: "#3B2A4E" }, o);
    for (j = 0; j < 14; j++) for (i = 0; i < 20; i++) el("rect", { x: 540 + i * 130 + j % 2 * 65, y: 60 + j * 104, width: 118, height: 92, rx: 8, fill: (i * 7 + j * 3) % 5 ? "#4A3560" : "#54406C" }, o);
    el("rect", { x: -1200, y: -900, width: 1760, height: F + 850, fill: "#2C2740" }, o);
    for (j = 0; j < 14; j++) for (i = 0; i < 13; i++) el("rect", { x: -1150 + i * 130 + j % 2 * 65, y: 60 + j * 104, width: 118, height: 92, rx: 8, fill: (i * 5 + j * 3) % 4 ? "#38324F" : "#413A5B" }, o);
    el("path", { d: "M560 -900V" + (F - 50), stroke: INK, "stroke-width": 14 }, o);
    var junk = el("g", {}, o), jk = [];
    [[850, 1235, 16, 800, F - 72, 88], [1880, 1225, -20, 1900, F - 72, -88]].forEach(function(q) {
      var h = el("g", {}, junk);
      jk.push({ g: h, q });
      el("path", { d: "M-16 170V-130M16 170V-130M-34 -134H34M-16 0H16", stroke: INK, "stroke-width": 24, "stroke-linecap": "round" }, h);
      el("path", { d: "M-16 170V-130M16 170V-130M-34 -134H34M-16 0H16", stroke: "#C98A72", "stroke-width": 11, "stroke-linecap": "round" }, h);
    });
    [[1085, 985, -14, 960, F - 128, -84], [1660, 1030, 26, 1770, F - 128, 96]].forEach(function(q) {
      var h = el("g", {}, junk);
      jk.push({ g: h, q });
      el("path", { d: "M-70 0a78 170 0 1 0 60 -164", stroke: INK, "stroke-width": 26, fill: "none" }, h);
      el("path", { d: "M-70 0a78 170 0 1 0 60 -164", stroke: "#E4637C", "stroke-width": 13, fill: "none" }, h);
      el("path", { d: "M60 90l-50 -60l10 80l-44 20", fill: "#EDE7F4", stroke: INK, "stroke-width": 7 }, h);
    });
    var L = mkBalls(o, s.balls);
    var B = s.big, bg = el("g", { transform: "translate(" + B.x + " " + B.y + ")" }, o);
    el("path", { d: "M-150 -170V-1200M150 -170V-1200", stroke: INK, "stroke-width": 9 }, bg);
    el("rect", { x: -215, y: -170, width: 430, height: 340, rx: 18, fill: "#22363A", stroke: "#C98A72", "stroke-width": 20 }, bg);
    el("rect", { x: -225, y: -180, width: 450, height: 360, rx: 24, fill: "none", stroke: INK, "stroke-width": 9 }, bg);
    el("path", { d: "M-160 4H160", stroke: "#4E6B6E", "stroke-width": 7 }, bg);
    txt(bg, "TAKE", -190, -54, 64, "#D4F25A", "start");
    var bT = txt(bg, "TAKE", -190, 114, 64, "#2EE6D6", "start");
    var clip = el("g", { "clip-path": "url(#" + id + "c)" }, o), pc = el("g", {}, clip);
    el("rect", { x: 540, y: 60, width: 1540, height: F, fill: "#33509E" }, pc);
    el("rect", { x: 540, y: 60, width: 1540, height: 560, fill: "#27408A" }, pc);
    for (i = 0; i < 9; i++) el("path", { d: "M1300 1400L" + (420 + i * 220) + " 0H" + (530 + i * 220) + "Z", fill: "#4A6BC0", opacity: 0.55 }, pc);
    for (i = 0; i < 17; i++) {
      var x = 620 + i * 283 % 1400, y = 330 + i * 167 % 640;
      el("path", { d: "M0 -34L9 -9L34 0L9 9L0 34L-9 9L-34 0L-9 -9Z", fill: "#E8EEFF", transform: "translate(" + x + " " + y + ") scale(" + (i % 3 ? 0.7 : 1.15) + ")" }, pc);
    }
    el("path", { d: "M540 " + F + "V1180L760 960L900 1120L1120 860L1330 1130L1540 930L1700 1090L1880 900L2080 1120V" + F + "Z", fill: "#5C7BD0", stroke: "#1E3270", "stroke-width": 9 }, pc);
    el("path", { d: "M700 1020L760 960L812 1020L770 1004ZM1040 954L1120 860L1194 954L1130 920ZM1474 992L1540 930L1590 980L1540 966ZM1806 982L1880 900L1950 976L1880 950Z", fill: "#EAF0FF" }, pc);
    el("path", { d: "M540 " + F + "V1320Q800 1230 1100 1310T1700 1300T2080 1280V" + F + "Z", fill: "#3E62B8" }, pc);
    var heap = el("path", { d: "", fill: "#4A6BC0", stroke: INK, "stroke-width": 11, "stroke-linejoin": "round" }, o), heap2 = el("path", { d: "", stroke: "#27408A", "stroke-width": 10, fill: "none", "stroke-linecap": "round" }, o);
    el("rect", { x: -1200, y: F - 60, width: 4600, height: 1600, fill: "#8A5468" }, o);
    for (i = 0; i < 46; i++) el("path", { d: "M" + (-1150 + i * 100) + " " + (F - 60) + "L" + (-1150 + i * 100 - (900 - (-1150 + i * 100)) * 0.25) + " " + (F + 260), stroke: "#6E3F54", "stroke-width": 7 }, o);
    el("path", { d: "M-1200 " + (F - 60) + "H3400", stroke: INK, "stroke-width": 10 }, o);
    el("rect", { x: -1200, y: F + 190, width: 4600, height: 1400, fill: "#241733" }, o);
    el("path", { d: "M-1200 " + (F + 190) + "H3400", stroke: INK, "stroke-width": 12 }, o);
    curtain(o, 560, 108, -900, F - 40);
    curtain(o, 2040, 700, -900, F - 40);
    el("path", { d: "M560 -900H2100V330" + (function() {
      var d = "", m;
      for (m = 7; m >= 0; m--) d += "Q" + (560 + m * 192.5 + 96) + " 470 " + (560 + m * 192.5) + " 330";
      return d;
    })() + "Z", fill: "#7E2F5F", stroke: INK, "stroke-width": 11 }, o);
    for (i = 0; i < 9; i++) el("circle", { cx: 560 + i * 192.5, cy: 336, r: 20, fill: "#E4637C", stroke: INK, "stroke-width": 8 }, o);
    var A = s.board, ag = el("g", { transform: "translate(" + A.x + " " + A.y + ")" }, o);
    el("path", { d: "M-90 -100L0 -190L90 -100", stroke: "#C98A72", "stroke-width": 10, fill: "none" }, ag);
    el("circle", { cy: -190, r: 12, fill: "#C9C6D8", stroke: INK, "stroke-width": 6 }, ag);
    el("rect", { x: -138, y: -106, width: 276, height: 212, rx: 16, fill: "#22363A", stroke: INK, "stroke-width": 26 }, ag);
    el("rect", { x: -138, y: -106, width: 276, height: 212, rx: 16, fill: "none", stroke: "#C98A72", "stroke-width": 14 }, ag);
    var aT = txt(ag, "TAKE", 0, -34, 62, "#E6F4F2"), smear = el("path", { d: "M-100 -40Q0 -80 96 -30M-104 20Q0 -20 104 30M-90 70Q0 40 90 80", stroke: "#48666A", "stroke-width": 24, fill: "none", "stroke-linecap": "round", opacity: 0 }, ag);
    var H = s.hoop, hg = el("g", { transform: "translate(" + H.x + " " + H.y + ")" }, o);
    el("path", { d: "M0 215V" + (F - H.y) + "M-90 " + (F - H.y) + "H90", stroke: INK, "stroke-width": 30, "stroke-linecap": "round" }, hg);
    el("path", { d: "M0 215V" + (F - H.y) + "M-90 " + (F - H.y) + "H90", stroke: "#C9C6D8", "stroke-width": 15, "stroke-linecap": "round" }, hg);
    el("ellipse", { rx: 104, ry: 222, fill: "#F6EFF8", stroke: INK, "stroke-width": 36 }, hg);
    el("ellipse", { rx: 104, ry: 222, fill: "none", stroke: "#E4637C", "stroke-width": 21 }, hg);
    el("path", { d: "M-50 -120Q0 -90 40 -130M-60 60Q-10 90 50 50", stroke: "#D9CDE2", "stroke-width": 9, fill: "none" }, hg);
    var hole = el("g", { opacity: 0 }, hg);
    el("path", { d: "M-14 -56Q-46 -76 -42 -112Q-34 -160 6 -168Q44 -160 44 -116Q44 -78 18 -58L24 -40L74 -92L88 -72L40 6L34 60L56 160L30 168L4 84L-22 168L-48 160L-24 60L-26 4L-84 -64L-68 -86L-22 -40Z", fill: "#3B2A4E", stroke: INK, "stroke-width": 9, "stroke-linejoin": "round" }, hole);
    var wf = mkFlowers(o, s.flowers), wr = mkRopes(o, s.ropes);
    var sp = el("path", { d: "", fill: "url(#" + id + "l)" }, o), pool = el("ellipse", { cy: F + 20, rx: 10, ry: 56, fill: "#fff" }, o);
    bake(function(f, t, put) {
      jk.forEach(function(j2) {
        var q = j2.q, u = Math.max(0, Math.min(1, (f - s.junk[0]) / (s.junk[1] - s.junk[0]))), v = u * u;
        put(j2.g, { transform: "translate(" + n1(q[0] + (q[3] - q[0]) * u) + " " + n1(q[1] + (q[4] - q[1]) * v) + ") rotate(" + n1(q[2] + (q[5] - q[2]) * v) + ")" }, t);
      });
      putBalls(L, f, t, put);
      put(pc, { transform: "translate(" + n1(key(s.back, f, 2)) + " " + n1(key(s.back, f, 1)) + ")" }, t);
      var hx = key(s.cloth, f, 1), hh = key(s.cloth, f, 2), g = key(s.cloth, f, 3), y2 = F - 58, up = function(a) {
        return n1(y2 - a * g);
      };
      put(heap, { opacity: g > 0.02 ? 1 : 0, d: "M600 " + y2 + "Q640 " + up(46) + " 740 " + up(34) + "Q" + n1(hx - 220) + " " + up(60) + " " + n1(hx - 60) + " " + up(52 + hh) + "Q" + n1(hx) + " " + up(66 + hh) + " " + n1(hx + 40) + " " + up(44 + hh * 0.9) + "Q" + n1(hx + 200) + " " + up(66) + " 1500 " + up(38) + "Q1760 " + up(74) + " 1900 " + up(30) + "L2020 " + y2 + "Z" }, t);
      put(heap2, { opacity: g > 0.5 ? 1 : 0, d: "M" + n1(hx - 20) + " " + up(40 + hh * 0.8) + "L" + n1(hx - 90) + " " + up(6) + "M" + n1(hx + 10) + " " + up(40 + hh * 0.8) + "L" + n1(hx + 70) + " " + up(8) + "M760 " + up(20) + "q40 -16 80 4M1600 " + up(24) + "q50 -18 90 4" }, t);
      putRopes(wr, f, t, put);
      putFlowers(wf, f, t, put);
      if (B.k) put(bg, { transform: "translate(" + B.x + " " + n1(B.y + key(B.k, f, 1)) + ")" }, t);
      var b = step(B.b, f), n = step(A.n, f);
      put(bT, { opacity: b === "" ? 0 : 1 }, t);
      nums.forEach(function(q) {
        put(q.t, { opacity: f >= q.a && f < q.b ? 1 : 0 }, t);
      });
      put(aT, { opacity: n === "" ? 0 : 1 }, t);
      put(smear, { opacity: n === "" ? 0.9 : 0 }, t);
      put(hole, { opacity: f >= H.burst ? 1 : 0 }, t);
      var x2 = key(s.spot, f, 1), w = key(s.spot, f, 2), z = key(s.spot, f, 3);
      put(sp, { opacity: n2(z), d: "M" + n1(x2 - 40) + " -400H" + n1(x2 + 40) + "L" + n1(x2 + w) + " " + (F + 20) + "H" + n1(x2 - w) + "Z" }, t);
      put(pool, { opacity: n2(z * 0.32), cx: n1(x2), rx: n1(w) }, t);
    });
    var nums = [];
    function mk(ks, g, x2, y2, z, c, an) {
      ks.forEach(function(q, i2) {
        nums.push({ t: txt(g, q[1], x2, y2, z, c, an), a: q[0], b: i2 + 1 < ks.length ? ks[i2 + 1][0] : 1e6 });
      });
    }
    mk(B.a, bg, 192, -26, 150, "#D4F25A", "end");
    mk(B.b, bg, 192, 146, 150, "#2EE6D6", "end");
    mk(A.n, ag, 0, 84, 128, "#2EE6D6");
  });
  S.registerProp("ch2_focus/th_front", function(s, k) {
    var o = k.body, F = s.floor, i, dim = el("rect", { x: -1200, y: -900, width: 1764, height: F + 1090, fill: "#0E0B22", opacity: 0 }, o);
    var ln = s.lines.map(function(q) {
      var g2 = el("g", { opacity: 0 }, o);
      el("path", { d: "M" + q[1] + " " + (F - 6) + "l-26 92", stroke: "#fff", "stroke-width": 15, "stroke-linecap": "round" }, g2);
      return { g: g2, f: q[0] };
    });
    var rp = mkRopes(o, s.ropes);
    var L = mkBalls(o, s.balls), J = (s.juggle ? [0, 1, 2] : []).map(function(i2) {
      var c2 = el("circle", { r: 26, fill: ["#E4637C", "#F6EFF8", "#5AA9F0"][i2], stroke: INK, "stroke-width": 9, opacity: 0 }, o);
      return c2;
    });
    var ch = el("g", { opacity: 0 }, o);
    el("path", { d: "M0 -26V34", stroke: INK, "stroke-width": 26, "stroke-linecap": "round" }, ch);
    el("path", { d: "M0 -26V34", stroke: "#fff", "stroke-width": 13, "stroke-linecap": "round" }, ch);
    var fl = mkFlowers(o, s.flowers);
    var sc = [];
    for (i = 0; i < 17; i++) sc.push(el("path", { d: "M-24 -16L18 -24L26 12L-10 24Z", fill: i % 4 ? "#F6EFF8" : "#DCD0E6", stroke: INK, "stroke-width": 6, opacity: 0 }, o));
    var du = s.dust.map(function(q) {
      var g2 = el("g", { opacity: 0 }, o), c2 = [];
      for (var m = 0; m < 8; m++) c2.push(el("circle", { fill: "#CDBFD6", r: 1 }, g2));
      return { g: g2, c: c2, q };
    });
    var H = s.hoop, hf = el("g", { transform: "translate(" + H.x + " " + H.y + ")" }, o);
    el("path", { d: "M0 -222A104 222 0 0 1 0 222", fill: "none", stroke: INK, "stroke-width": 36 }, hf);
    el("path", { d: "M0 -224A104 222 0 0 1 0 224", fill: "none", stroke: "#E4637C", "stroke-width": 21 }, hf);
    var cw = [];
    for (i = 0; i < 22; i++) {
      var x = -380 + i * 142 + i * 37 % 40, g = el("g", {}, o), c = ["#1C1230", "#241738", "#1A1430"][i % 3], ar = el("path", { d: "", stroke: c, "stroke-width": 44, fill: "none", "stroke-linecap": "round" }, g);
      el("circle", { cy: 0, r: 62, fill: c, stroke: "#4A3560", "stroke-width": 7 }, g);
      el("path", { d: "M-86 520V120Q-80 66 0 62Q80 66 86 120V520Z", fill: c, stroke: "#4A3560", "stroke-width": 7 }, g);
      cw.push({ g, a: ar, x, y: F + 330 + i * 53 % 46, i });
    }
    bake(function(f, t, put) {
      put(dim, { opacity: n2(key(s.dim, f, 1)) }, t);
      ln.forEach(function(q) {
        put(q.g, { opacity: n2(Math.min(1, Math.max(0, (f - q.f) / 5))) }, t);
      });
      putRopes(rp, f, t, put);
      putBalls(L, f, t, put);
      put(ch, { opacity: key(s.chalk, f, 3) > 0.5 ? 1 : 0, transform: "translate(" + n1(key(s.chalk, f, 1)) + " " + n1(key(s.chalk, f, 2)) + ")" }, t);
      if (s.juggle) J.forEach(function(c2, i2) {
        var q = s.juggle, a = q.a, b = q.b, x2 = key(q.k, f, 1), y = key(q.k, f, 2);
        if (f < a || f >= b + 26) {
          put(c2, { opacity: 0 }, t);
          return;
        }
        var g2 = Math.min(f, b) - a, u = (g2 / q.p + i2 / 3) % 1, X = x2 + 78 * Math.cos(u * 6.2832), Y = y - 95 - 120 * Math.sin(u * 6.2832);
        if (f > b) {
          X += (i2 - 1) * 7 * (f - b);
          Y += 0.9 * (f - b) * (f - b);
          if (Y > F - 26) Y = F - 26;
        }
        put(c2, { opacity: 1, cx: n1(X), cy: n1(Y) }, t);
      });
      putFlowers(fl, f, t, put);
      sc.forEach(function(p, i2) {
        var q = s.scraps, u = (f - q.f) / 30;
        if (u < 0) {
          put(p, { opacity: 0 }, t);
          return;
        }
        var vx = 60 + i2 * 197 % 1150, vy = -(260 + i2 * 331 % 900), X = q.x + vx * (1 - Math.exp(-1.6 * u)) / 1.6 + 14 * Math.sin(u * 5 + i2), Y = q.y - 150 + i2 * 47 % 300 + vy * (1 - Math.exp(-2 * u)) / 2 + 150 * u * Math.min(1, u) + 760 * Math.max(0, u - 0.85) * Math.max(0, u - 0.85);
        Y = Math.min(Y, F - 14 + i2 % 5 * 18);
        put(p, { opacity: 1, transform: "translate(" + n1(X) + " " + n1(Y) + ") rotate(" + n1(Y < F - 14 ? i2 * 50 + u * (i2 % 2 ? 240 : -200) : i2 * 77) + ") scale(" + (0.7 + i2 % 4 * 0.22) + ")" }, t);
      });
      du.forEach(function(d) {
        var q = d.q, u = (f - q[0]) / 22;
        if (u < 0 || u > 1) {
          put(d.g, { opacity: 0 }, t);
          return;
        }
        put(d.g, { opacity: n2(0.8 * (1 - u)) }, t);
        d.c.forEach(function(c2, m) {
          var e = 1 - (1 - u) * (1 - u), a = (m - 3.5) / 3.5;
          put(c2, { cx: n1(q[1] + a * q[3] * (40 + 150 * e)), cy: n1(q[2] - (1 - Math.abs(a)) * 60 * e * q[3]), r: n1((14 + 26 * e) * q[3] * (0.7 + m % 3 * 0.2)) }, t);
        });
      });
      cw.forEach(function(c2) {
        var v = key(s.crowd, f, 1), b = Math.abs(Math.sin((f / s.beat + c2.i * (v > 1.4 ? 0 : 0.13)) * Math.PI)), h = v > 0.05 ? 26 * v * b : 0;
        put(c2.g, { transform: "translate(" + n1(c2.x) + " " + n1(c2.y - h - (v > 1.2 ? 60 * (v - 1.2) : 0)) + ")" }, t);
        var up = Math.min(1, v) * (c2.i * 5 % 7 < 3 + 3 * v ? 1 : 0), y = 150 - up * (210 + 60 * b);
        put(c2.a, { d: "M-74 140L-104 " + n1(y + 70 * (1 - up)) + "L-88 " + n1(y - 60 * up) + "M74 140L104 " + n1(y + 70 * (1 - up)) + "L88 " + n1(y - 60 * up) }, t);
      });
    });
  });
})(typeof window !== "undefined" ? window : globalThis);
