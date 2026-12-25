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
  function held(ks, f, j) {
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
  function txt(g, s, x, y, z, c) {
    var t = el("text", { x, y, "font-size": z, "font-weight": 900, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill: c }, g);
    t.textContent = s;
    return t;
  }
  var SH = ["M-46 -8Q-40 -30 -8 -28Q36 -32 46 -6Q48 22 14 26Q-34 32 -46 -8Z", "M-42 -22Q0 -34 42 -20Q50 0 32 24Q0 34 -34 22Q-50 2 -42 -22Z", "M-44 4Q-30 -34 6 -28Q46 -20 44 8Q30 32 -6 26Q-40 26 -44 4Z"], HC = ["#D27A78", "#A3B565", "#C29AA2", "#D27A78", "#569FA5", "#A3B565"];
  function hold(g, x, y, i, z) {
    var h = el("g", { transform: "translate(" + x + " " + y + ") rotate(" + (i * 47 % 40 - 20) + ") scale(" + (z || 1) + ")" }, g);
    el("path", { d: SH[i % 3], fill: HC[i % 6], stroke: INK, "stroke-width": 10, "stroke-linejoin": "round" }, h);
    el("circle", { cy: 1, r: 6, fill: INK }, h);
    el("path", { d: "M-24 -14Q-6 -20 12 -17", stroke: "#fff", "stroke-width": 6, fill: "none", "stroke-linecap": "round", opacity: 0.45 }, h);
    return h;
  }
  function print(g, c) {
    el("path", { d: "M-21 8Q-24 -14 -14 -18Q0 -24 14 -18Q24 -14 21 10Q16 32 0 32Q-16 32 -21 8Z", fill: c }, g);
    [[-17, -20, -20, -44], [-6, -24, -7, -54], [6, -24, 8, -54], [17, -19, 22, -44], [21, 6, 40, -10]].forEach(function(q) {
      el("path", { d: "M" + q[0] + " " + q[1] + "L" + q[2] + " " + q[3], stroke: c, "stroke-width": 13, "stroke-linecap": "round" }, g);
    });
  }
  S.registerProp("ch2_focus/cw_world", function(s, k) {
    var o = k.body, F = s.floor, i, j, TOP = -1480;
    el("rect", { x: -1300, y: -3200, width: 3800, height: 6400, fill: "#BFE3EE" }, o);
    for (i = 0; i < 9; i++) el("path", { d: "M" + (-1e3 + i * 420) + " -3200V" + TOP, stroke: "#39426B", "stroke-width": 24 }, o);
    el("path", { d: "M-1300 -2250H2500", stroke: "#39426B", "stroke-width": 24 }, o);
    for (i = 0; i < 4; i++) el("path", { d: "M-90 0a34 34 0 0 1 20 -62a52 52 0 0 1 98 -8a38 38 0 0 1 60 70Z", fill: "#fff", transform: "translate(" + (-160 + i * 520) + " " + (-1800 + i % 2 * 170) + ")" }, o);
    el("rect", { x: -1300, y: TOP, width: 3800, height: F - TOP + 20, fill: "#4F609E" }, o);
    for (j = 0; j < 9; j++) for (i = 0; i < 7; i++) {
      var X = -520 + i * 350, Y = TOP + j * 350;
      el("path", { d: (i + j) % 2 ? "M" + X + " " + Y + "h350v350Z" : "M" + X + " " + Y + "v350h350Z", fill: ["#495998", "#566AA8", "#4D5E9C"][(i * 2 + j) % 3] }, o);
      el("path", { d: "M" + X + " " + Y + "h350M" + X + " " + Y + "v350", stroke: "#43528D", "stroke-width": 6 }, o);
      [[60, 60], [290, 60], [60, 290], [290, 290]].forEach(function(q2) {
        el("circle", { cx: X + q2[0], cy: Y + q2[1], r: 7, fill: "#3C4A82" }, o);
      });
    }
    el("path", { d: "M-1300 " + TOP + "H2500", stroke: INK, "stroke-width": 13 }, o);
    el("rect", { x: -1300, y: TOP - 74, width: 3800, height: 66, fill: "#39426B", stroke: INK, "stroke-width": 10 }, o);
    for (i = 0; i < 22; i++) {
      var hx = -200 + i * 331 % 1560, hy = F - 260 - i * 517 % 2780;
      if (Math.abs(hx - s.lanes[0]) > 200 && Math.abs(hx - s.lanes[1]) > 150 && Math.abs(hx - 560) > 90) {
        var q = hold(o, hx, hy, i, 0.6);
        q.setAttribute("opacity", 0.5);
      }
    }
    var fl = s.flags.map(function(q2) {
      var g = el("g", {}, o);
      el("path", { d: "M0 0H132L98 38L132 76H0Z", fill: q2[2], stroke: INK, "stroke-width": 10, "stroke-linejoin": "round" }, g);
      el("path", { d: "M0 -14V96", stroke: INK, "stroke-width": 17, "stroke-linecap": "round" }, g);
      return { g, q: q2 };
    });
    var L = el("g", { opacity: s.quiet ? 0.6 : 1 }, o), gone = null;
    s.lanes.forEach(function(x, a) {
      for (i = -2; i < s.n; i++) [-1, 1].forEach(function(sd) {
        var h = hold(L, x + sd * s.side, F - s.h0 - s.d * i, (i + 2) * 2 + a * 3 + (sd > 0 ? 1 : 0), 0.8);
        if (s.gone && s.gone[0] === a && s.gone[1] === i && sd === s.gone[3]) gone = h;
      });
    });
    if (gone) {
      var sc = el("g", { transform: "translate(" + (s.lanes[s.gone[0]] + s.side * s.gone[3]) + " " + (F - s.h0 - s.d * s.gone[1]) + ")", opacity: 0 }, o);
      el("path", { d: "M-34 -10L-12 -24L6 -14L30 -20L34 8L10 24L-14 16L-34 18Z", fill: "#46558C" }, sc);
      el("circle", { r: 7, fill: INK }, sc);
    }
    if (s.ledge) {
      el("rect", { x: s.ledge[0], y: s.ledge[2] - 14, width: s.ledge[1] - s.ledge[0], height: 40, rx: 10, fill: "#C98A72", stroke: INK, "stroke-width": 10 }, o);
      [s.ledge[0] + 50, s.ledge[1] - 50].forEach(function(x) {
        el("path", { d: "M" + (x - 24) + " " + (s.ledge[2] + 28) + "H" + (x + 24) + "L" + x + " " + (s.ledge[2] + 78) + "Z", fill: "#39426B", stroke: INK, "stroke-width": 8 }, o);
      });
    }
    var pr = s.prints.map(function(q2) {
      var g = el("g", { opacity: 0, transform: "translate(" + q2[1] + " " + q2[2] + ") rotate(" + q2[3] + ") scale(.8)" }, o);
      print(g, q2[4] || "#fff");
      return { g, f: q2[0], y: q2[2], t: "translate(" + q2[1] + " " + q2[2] + ") rotate(" + q2[3] + ")" };
    });
    var cr = s.crowd.map(function(q2) {
      var g = el("g", {}, o), rope = el("path", { stroke: "#39426B", "stroke-width": 9, d: "" }, o), b = el("path", { d: "", stroke: INK, "stroke-width": 50, "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none" }, g), c = el("path", { d: "", stroke: q2.c, "stroke-width": 33, "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none" }, g), h = el("circle", { r: 46, fill: q2.c, stroke: INK, "stroke-width": 9 }, g);
      o.insertBefore(rope, g);
      return { g, r: rope, b, c, h, q: q2 };
    });
    var rp = s.ropes.map(function(q2) {
      var a = el("path", { stroke: INK, "stroke-width": 19, fill: "none" }, o), b = el("path", { stroke: q2.c, "stroke-width": 9, fill: "none" }, o), g = el("g", {}, o);
      el("path", { d: "M0 -104V-66", stroke: INK, "stroke-width": 26, "stroke-linecap": "round" }, g);
      el("rect", { x: -86, y: -78, width: 172, height: 156, rx: 22, fill: "#17223F", stroke: INK, "stroke-width": 18 }, g);
      el("rect", { x: -86, y: -78, width: 172, height: 156, rx: 22, fill: "none", stroke: q2.c, "stroke-width": 8 }, g);
      txt(g, "STREAK", 0, -38, 34, "#F4F1FA");
      var sm = el("path", { d: "M-66 8Q0 -20 66 14M-60 46Q0 20 66 50", stroke: "#fff", "stroke-width": 22, fill: "none", "stroke-linecap": "round", opacity: 0 }, g), ns = q2.n.map(function(v, m) {
        var w = el("g", { opacity: 0 }, g);
        txt(w, v[1], 0, 0, 104, v[1] === "0" ? "#FF7A68" : q2.c);
        return { w, a: v[0], b: m + 1 < q2.n.length ? q2.n[m + 1][0] : 1e6, z: v[1] === "0", e: v[1] === "" };
      });
      return { a, b, g, q: q2, n: ns, s: sm };
    });
    var B = s.bell;
    el("path", { d: "M" + B.x + " " + (TOP - 20) + "V" + (B.y - 74), stroke: INK, "stroke-width": 24 }, o);
    el("path", { d: "M" + B.x + " " + (TOP - 20) + "V" + (B.y - 74), stroke: "#C9C6D8", "stroke-width": 10 }, o);
    var bg = el("g", {}, o);
    el("circle", { cy: 158, r: 24, fill: "#39426B", stroke: INK, "stroke-width": 9 }, bg);
    el("path", { d: "M-88 138Q-66 100 -62 56Q-58 -4 0 -6Q58 -4 62 56Q66 100 88 138Z", fill: "#F0705F", stroke: INK, "stroke-width": 12, "stroke-linejoin": "round" }, bg);
    el("path", { d: "M-72 112H72", stroke: "#C94F45", "stroke-width": 13 }, bg);
    el("path", { d: "M-36 70Q-34 26 -12 16", stroke: "#FFC1B6", "stroke-width": 12, fill: "none", "stroke-linecap": "round" }, bg);
    var bp = (B.prints || []).map(function(q2) {
      var g = el("g", { opacity: 0, transform: "translate(" + q2[1] + " " + q2[2] + ") scale(.72)" }, bg);
      print(g, "#fff");
      return { g, f: q2[0] };
    });
    function up(f, i2) {
      return s.quiet ? Math.max(0, Math.min(1, (f - s.quiet - 2 * i2) / 7)) : 1;
    }
    bake(function(f, t, put) {
      fl.forEach(function(q2, i2) {
        put(q2.g, { transform: "translate(" + q2.q[0] + " " + q2.q[1] + ") rotate(" + n1((i2 === 6 ? key(s.tilt, f, 1) : 0) + 2.5 * Math.sin(f / 17 + i2)) + ") scale(" + n2(0.86 * up(f, i2)) + ")", opacity: up(f, i2) > 0.01 ? 1 : 0 }, t);
      });
      if (gone) {
        put(gone, { opacity: f < s.gone[2] ? 1 : 0 }, t);
        put(sc, { opacity: f < s.gone[2] ? 0 : 1 }, t);
      }
      var G = s.glow, gy = G ? G[1] + (G[3] - G[1]) * (f - G[0]) / (G[2] - G[0]) : 0;
      pr.forEach(function(q2) {
        var on = G && f >= G[0] && f < G[2] + 12 && q2.y <= gy;
        put(q2.g, { opacity: f >= q2.f ? on ? 1 : s.quiet && !q2.f ? 0.22 + 0.4 * up(f, 0) : 0.62 : 0, transform: q2.t + (on ? " scale(1.12)" : " scale(.8)") }, t);
      });
      bp.forEach(function(q2) {
        put(q2.g, { opacity: f >= q2.f ? 1 : 0 }, t);
      });
      rp.forEach(function(r) {
        var q2 = r.q, x = key(q2.k, f, 1), y = key(q2.k, f, 2), p = key(q2.p, f, 1), u = Math.max(0, Math.min(1, (y + p - TOP) / Math.max(1, y - TOP))), px = q2.top + (x - q2.top) * u, d = "M" + q2.top + " " + (TOP - 20) + "L" + n1(x) + " " + n1(y);
        put(r.a, { d }, t);
        put(r.b, { d }, t);
        put(r.g, { transform: "translate(" + n1(px) + " " + n1(y + p) + ") scale(" + n2(s.big ? key(s.big, f, 1) : 1) + ")" }, t);
        r.n.forEach(function(v) {
          var on = f >= v.a && f < v.b, a = f - v.a, z = v.z ? 1 + 0.55 * Math.max(0, 1 - a / 16) : 1 + 0.18 * Math.max(0, 1 - a / 8);
          put(v.w, on && !v.e ? { opacity: 1, transform: "translate(0 58) scale(" + n2(z) + ")" } : { opacity: 0 }, t);
          if (v.e) put(r.s, { opacity: on ? 0.95 : 0 }, t);
        });
      });
      put(bg, { transform: "translate(" + B.x + " " + (B.y - 80) + ") rotate(" + n1(key(B.k, f, 1)) + ")" }, t);
      cr.forEach(function(c, i2) {
        var q2 = c.q, x = key(q2.k, f, 1), y = key(q2.k, f, 2), m = held(q2.k, f, 3), d = held(q2.k, f, 4), w = Math.sin(f / 4.2 + i2), v = Math.sin(f / 9 + i2 * 2), p, hy2 = -232, hx2 = 0;
        if (m === 0) p = "M0 -186L0 -92M0 -170L" + n1(-34 + 10 * v) + " " + n1(-236 - 26 * v) + "M0 -170L" + n1(36 + 10 * v) + " " + n1(-236 + 26 * v) + "M0 -92L-36 " + n1(-48 - 12 * v) + "L-24 0M0 -92L38 " + n1(-52 + 12 * v) + "L26 -6";
        else if (m === 3) p = "M0 -186L0 -92M0 -170L-6 -262M0 -170L10 -250M0 -92L" + n1(-22 + 8 * w) + " -2M0 -92L" + n1(24 + 8 * w) + " -6";
        else if (m === 1) p = "M0 -186L0 -92M0 -170L" + n1(-24 - 14 * w) + " -104M0 -170L" + n1(24 + 14 * w) + " -104M0 -92L" + n1(-30 * w) + " 0M0 -92L" + n1(30 * w) + " 0";
        else {
          p = "M0 -116L0 -26M0 -100L" + 58 * d + " " + n1(-52 + 7 * w) + "M0 -100L" + 70 * d + " " + n1(-40 - 7 * w) + "M0 -26L" + 58 * d + " -64L" + 86 * d + " -2M0 -26L" + 78 * d + " -12";
          hy2 = -162;
          hx2 = 6 * d;
        }
        put(c.g, { transform: "translate(" + n1(x) + " " + n1(y) + ") scale(.92)" }, t);
        put(c.b, { d: p }, t);
        put(c.c, { d: p }, t);
        put(c.h, { cx: hx2, cy: hy2 }, t);
        put(c.r, m === 0 || m === 3 ? { opacity: 1, d: "M" + n1(x) + " " + TOP + "V" + n1(y - 100) } : { opacity: 0 }, t);
      });
    });
  });
  S.registerProp("ch2_focus/cw_front", function(s, k) {
    var o = k.body, F = s.floor, i;
    var back = el("g", {}, o);
    el("rect", { x: -1300, y: F - 10, width: 3800, height: 130, rx: 24, fill: "#E26F62", stroke: INK, "stroke-width": 12 }, back);
    el("path", { d: "M-1300 " + (F + 34) + "H2500", stroke: "#F29A8D", "stroke-width": 12 }, back);
    for (i = 0; i < 9; i++) el("path", { d: "M" + (-1e3 + i * 420) + " " + F + "v108", stroke: INK, "stroke-width": 10 }, back);
    el("rect", { x: -1300, y: F + 118, width: 3800, height: 1500, fill: "#39426B" }, back);
    el("path", { d: "M-1300 " + (F + 118) + "H2500", stroke: INK, "stroke-width": 12 }, back);
    var bk = el("g", { transform: "translate(" + s.bucket + " " + (F - 4) + ")" }, o);
    el("path", { d: "M-62 -92L-48 0H48L62 -92Z", fill: "#5CD6C8", stroke: INK, "stroke-width": 11, "stroke-linejoin": "round" }, bk);
    el("ellipse", { cy: -94, rx: 64, ry: 20, fill: "#fff", stroke: INK, "stroke-width": 10 }, bk);
    var cl = el("g", { opacity: 0 }, o);
    el("path", { d: "M-42 -20Q-10 -34 40 -24Q34 4 46 34Q10 26 -8 44Q-22 28 -46 32Q-34 4 -42 -20Z", fill: "#D4F25A", stroke: INK, "stroke-width": 9, "stroke-linejoin": "round" }, cl);
    el("path", { d: "M-22 -6Q4 -14 24 -6M-24 14Q0 8 22 16", stroke: "#9DB83A", "stroke-width": 7, fill: "none", "stroke-linecap": "round" }, cl);
    var bt = (s.belts || []).map(function(q) {
      var g = el("g", {}, o);
      el("rect", { x: -34, y: -13, width: 68, height: 26, rx: 11, fill: q.c, stroke: INK, "stroke-width": 9 }, g);
      el("circle", { r: 13, cy: -4, fill: "#F4F1FA", stroke: INK, "stroke-width": 8 }, g);
      return { g, k: q.k };
    });
    var cg = el("g", { opacity: 0 }, o);
    hold(cg, 0, 0, s.chunk.i);
    var pf = s.puffs.map(function(q) {
      var g = el("g", { opacity: 0 }, o), c = [], m;
      for (m = 0; m < 7; m++) c.push(el("circle", { fill: "#fff", r: 1 }, g));
      return { g, c, q };
    });
    var ry = s.rays.map(function(q) {
      var g = el("g", { opacity: 0 }, o), c = [], m;
      for (m = 0; m < 10; m++) c.push(el("path", { d: "", stroke: "#fff", "stroke-width": 13, "stroke-linecap": "round" }, g));
      return { g, c, q };
    });
    bake(function(f, t, put) {
      put(cl, { opacity: held(s.cloth, f, 4), transform: "translate(" + n1(key(s.cloth, f, 1)) + " " + n1(key(s.cloth, f, 2)) + ") rotate(" + n1(key(s.cloth, f, 3)) + ") scale(.74)" }, t);
      bt.forEach(function(q) {
        put(q.g, { transform: "translate(" + n1(key(q.k, f, 1)) + " " + n1(key(q.k, f, 2)) + ") rotate(" + n1(key(q.k, f, 3)) + ")" }, t);
      });
      put(cg, { opacity: f >= s.chunk.on && f < s.chunk.off ? 1 : 0, transform: "translate(" + n1(key(s.chunk.k, f, 1)) + " " + n1(key(s.chunk.k, f, 2)) + ") rotate(" + n1(key(s.chunk.k, f, 3)) + ")" }, t);
      pf.forEach(function(d) {
        var q = d.q, u = (f - q[0]) / 20;
        if (u < 0 || u > 1) {
          put(d.g, { opacity: 0 }, t);
          return;
        }
        put(d.g, { opacity: n2(0.85 * (1 - u) * Math.min(1, u * 5)) }, t);
        d.c.forEach(function(c, m) {
          var a = m * 0.9 + q[0], e = 1 - (1 - u) * (1 - u);
          put(c, { cx: n1(q[1] + Math.cos(a) * 66 * e * q[3]), cy: n1(q[2] + Math.sin(a) * 40 * e * q[3] + 26 * u), r: n1((10 + 20 * e) * q[3] * (0.7 + m % 3 * 0.22)) }, t);
        });
      });
      ry.forEach(function(d) {
        var q = d.q, u = (f - q[0]) / 14;
        if (u < 0 || u > 1) {
          put(d.g, { opacity: 0 }, t);
          return;
        }
        put(d.g, { opacity: n2(1 - u) }, t);
        d.c.forEach(function(c, m) {
          var a = m * 0.6283 + 0.3, r0 = 120 + 110 * u, r1 = r0 + 60 * (1 - u) + 10;
          put(c, { d: "M" + n1(q[1] + Math.cos(a) * r0) + " " + n1(q[2] + Math.sin(a) * r0) + "L" + n1(q[1] + Math.cos(a) * r1) + " " + n1(q[2] + Math.sin(a) * r1) }, t);
        });
      });
    });
  });
})(typeof window !== "undefined" ? window : globalThis);
