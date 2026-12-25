(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020";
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
  function txt(g, s, x, y, z, c, w) {
    var t = el("text", { x, y, "font-size": z, "font-weight": w || 900, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill: c }, g);
    t.textContent = s;
    return t;
  }
  function states(g, ks, make) {
    return ks.map(function(q, i) {
      var n = make(q);
      n.setAttribute("opacity", 0);
      return { n, a: q[0], b: i + 1 < ks.length ? ks[i + 1][0] : 1e6 };
    });
  }
  function show(st, f, t, put) {
    st.forEach(function(q) {
      put(q.n, { opacity: f >= q.a && f < q.b ? 1 : 0 }, t);
    });
  }
  function band(o, k) {
    var g = el("g", {}, o);
    el("rect", { x: -24, y: -21, width: 48, height: 42, rx: 17, fill: "#D4F25A", stroke: INK, "stroke-width": 10 }, g);
    el("path", { d: "M-17 0H17", stroke: "#8DB32A", "stroke-width": 7 }, g);
    return { g, k };
  }
  S.registerProp("ch2_focus/pl_world", function(s, k) {
    var o = k.body, i, W = s.W, B = s.B, X0 = s.x0, X1 = s.x1;
    el("rect", { x: -900, y: -700, width: X1 + 1900, height: 3300, fill: "#FF9E8C" }, o);
    el("rect", { x: -900, y: -700, width: X1 + 1900, height: 700, fill: "#F08478" }, o);
    el("path", { d: "M-900 0H" + (X1 + 1e3), stroke: "#D9675F", "stroke-width": 18 }, o);
    for (i = 0; i < 9; i++) {
      var wx = 720 + i * 330;
      el("rect", { x: wx, y: 420, width: 210, height: 330, rx: 105, fill: "#5A3F8C", stroke: "#D9675F", "stroke-width": 16 }, o);
      el("circle", { cx: wx + 60 + i * 47 % 90, cy: 540 + i * 71 % 130, r: 6, fill: "#F4F1FA" }, o);
      el("path", { d: "M" + (wx + 105) + " 428V742", stroke: "#D9675F", "stroke-width": 12 }, o);
    }
    for (i = 0; i < 26; i++) el("rect", { x: -900 + i * 150, y: 846, width: 138, height: 60, rx: 8, fill: i % 2 ? "#FFC2B0" : "#FFD9CB" }, o);
    el("rect", { x: X0, y: W - 80, width: X1 - X0, height: B - W + 80, fill: "#2FB3CE" }, o);
    for (i = 0; i < 34; i++) el("path", { d: "M" + (X0 + 40 + i * 74) + " " + (W - 60) + "V" + B, stroke: "#46C2DA", "stroke-width": 6 }, o);
    for (i = 0; i < 7; i++) el("path", { d: "M" + X0 + " " + (W + 20 + i * 74) + "H" + X1, stroke: "#46C2DA", "stroke-width": 6 }, o);
    [5, 10, 15, 20].forEach(function(m) {
      txt(o, m + " M", s.m0 + m * s.mk, W + 320, 120, "#8FE3EE");
    });
    el("path", { d: "M" + X0 + " " + (B - 26) + "H" + X1, stroke: "#1C8FAE", "stroke-width": 52 }, o);
    el("path", { d: "M-900 " + s.deck + "H" + X0 + "V" + B + "H" + X1 + "V" + s.deck + "H" + (X1 + 1e3) + "V2600H-900Z", fill: "#7D4A78", stroke: INK, "stroke-width": 14, "stroke-linejoin": "round" }, o);
    el("path", { d: "M-900 " + (s.deck + 20) + "H" + (X0 - 8) + "M" + (X1 + 8) + " " + (s.deck + 20) + "H" + (X1 + 1e3), stroke: "#FFE7DD", "stroke-width": 30 }, o);
    el("path", { d: "M-900 " + (B + 34) + "H" + (X1 + 1e3), stroke: "#95608F", "stroke-width": 26 }, o);
    el("path", { d: "M20 " + s.deck + "V" + (s.by + 10) + "M130 " + s.deck + "V" + (s.by + 10), stroke: INK, "stroke-width": 40 }, o);
    el("path", { d: "M20 " + s.deck + "V" + (s.by + 10) + "M130 " + s.deck + "V" + (s.by + 10), stroke: "#F4F1FA", "stroke-width": 20 }, o);
    for (i = 1; i < 5; i++) el("path", { d: "M20 " + (s.by + 10 + i * 68) + "H130", stroke: INK, "stroke-width": 16 }, o);
    el("circle", { cx: X1 - 40, cy: W - 210, r: 0 }, o);
    el("path", { d: "M" + (X1 + 90) + " " + s.deck + "V" + (W - 420), stroke: INK, "stroke-width": 26 }, o);
    el("path", { d: "M" + (X1 + 90) + " " + (W - 430) + "H" + (X1 - 170) + "V" + (W - 270) + "H" + (X1 + 90) + "Z", fill: "#17223F", stroke: INK, "stroke-width": 14, "stroke-linejoin": "round" }, o);
    txt(o, "25 M", X1 - 40, W - 316, 92, "#D4F25A");
    var cg = el("g", { transform: "translate(" + s.ck[0] + " " + s.ck[1] + ") scale(" + s.ck[2] + ")" }, o);
    el("path", { d: "M-150 -900V20M150 -900V20", stroke: INK, "stroke-width": 14 }, cg);
    el("rect", { x: -262, y: 0, width: 524, height: 262, rx: 26, fill: "#17223F", stroke: INK, "stroke-width": 16 }, cg);
    var ck = states(cg, s.clock, function(q) {
      return txt(cg, q[1], 0, 138, 136, q[1] === "5:00" ? "#FF6A5E" : "#F4F1FA");
    });
    el("rect", { x: -240, y: 164, width: 480, height: 78, rx: 12, fill: "#FF6A5E" }, cg);
    var ca = txt(cg, "CLOSES 5:00", 0, 222, 58, "#FFF6EF"), cb = txt(cg, "CLOSED", 0, 224, 64, "#FFF6EF");
    var bl = el("g", {}, cg);
    el("path", { d: "M-44 0Q-44 -66 0 -70Q44 -66 44 0Z", fill: "#F4F1FA", stroke: INK, "stroke-width": 10 }, bl);
    el("circle", { cx: 0, cy: 6, r: 11, fill: INK }, bl);
    bl.setAttribute("opacity", 0);
    var lp = s.lamps.map(function(q) {
      var g = el("g", { transform: "translate(" + q.x + " 0)" }, o);
      el("path", { d: "M0 -900V150", stroke: INK, "stroke-width": 12 }, g);
      var c = el("path", { d: "M-60 210L-330 " + (W - 6) + "H330L60 210Z", fill: "#FFF6E8", opacity: 0.22 }, g), p = el("ellipse", { cx: 0, cy: W + 4, rx: 300, ry: 16, fill: "#FFF6E8", opacity: 0.6 }, g);
      el("path", { d: "M-90 206Q-84 120 0 116Q84 120 90 206Z", fill: "#5A3F8C", stroke: INK, "stroke-width": 12, "stroke-linejoin": "round" }, g);
      var b = el("ellipse", { cx: 0, cy: 208, rx: 62, ry: 20, fill: "#FFF6E8", stroke: INK, "stroke-width": 8 }, g);
      return { c, p, b, q };
    });
    var bd = el("path", { fill: "#F4F1FA", stroke: INK, "stroke-width": 13, "stroke-linejoin": "round" }, o), bs = el("path", { stroke: "#2EE6D6", "stroke-width": 9, fill: "none" }, o);
    var bl2 = band(o, s.band);
    var G = s.page, pg = el("g", { transform: "translate(" + G.x + " " + G.y + ")" }, o);
    el("rect", { x: -900, y: -1400, width: 1800, height: 2800, fill: "#2FB3CE" }, pg);
    for (i = 0; i < 12; i++) el("path", { d: "M-900 " + (-1300 + i * 230) + "q75 -40 150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0", stroke: "#46C2DA", "stroke-width": 16, fill: "none" }, pg);
    el("path", { d: "M0 400L-510 350V-390L0 -340L510 -390V350Z", fill: "#1C9C96", stroke: INK, "stroke-width": 20, "stroke-linejoin": "round" }, pg);
    el("path", { d: "M0 356Q-240 280 -478 316V-420Q-240 -450 0 -372Q240 -450 478 -420V316Q240 280 0 356Z", fill: "#FBFAF2", stroke: INK, "stroke-width": 15, "stroke-linejoin": "round" }, pg);
    el("path", { d: "M0 -366V350", stroke: "#8B93B8", "stroke-width": 12 }, pg);
    [-300, -120, 60].forEach(function(y, m) {
      el("circle", { cx: -330, cy: y + 10, r: 27, fill: "#17223F" }, pg);
      el("path", { d: "M-296 " + (y + 26) + "L-170 " + (y + 44) + "M-280 " + (y + 28) + "L" + (-250 + m * 20) + " " + (y - 34 + m * 40), stroke: "#17223F", "stroke-width": 19, "stroke-linecap": "round" }, pg);
      el("path", { d: "M-420 " + (y + 72) + "q35 -22 70 0t70 0t70 0t70 0", stroke: "#2FB3CE", "stroke-width": 13, fill: "none" }, pg);
    });
    el("path", { d: "M-420 220H-90M-420 262H-160", stroke: "#8B93B8", "stroke-width": 15 }, pg);
    txt(pg, "LAST PAGE", 240, -270, 66, "#8B93B8");
    var wd = [["NOW", -110], ["GET", 30], ["WET", 170]].map(function(q) {
      return txt(pg, q[0], 236, q[1], 124, "#E2382F");
    }), fl = el("path", { fill: "#FFF", stroke: INK, "stroke-width": 13, "stroke-linejoin": "round" }, pg), hn = el("g", { transform: "translate(0 90)" }, pg);
    [-1, 1].forEach(function(d) {
      var A = "M" + d * 640 + " 960Q" + d * 600 + " 620 " + d * 512 + " 372", T2 = "M" + d * 512 + " 372L" + d * 408 + " 252";
      [[INK, 118, 92], ["#F4F1FA", 90, 64]].forEach(function(q) {
        el("path", { d: A, stroke: q[0], "stroke-width": q[1], fill: "none", "stroke-linecap": "round" }, hn);
        el("path", { d: T2, stroke: q[0], "stroke-width": q[2], fill: "none", "stroke-linecap": "round" }, hn);
      });
    });
    bake(function(f, t, put) {
      var q2 = bl2.k;
      put(bl2.g, { transform: "translate(" + n1(key(q2, f, 1)) + " " + n1(key(q2, f, 2)) + ") rotate(" + n1(key(q2, f, 3)) + ")" }, t);
      show(ck, f, t, put);
      var cl = f >= s.ring;
      put(ca, { opacity: cl ? 0 : 1 }, t);
      put(cb, { opacity: cl ? 1 : 0 }, t);
      var a = f - s.ring;
      put(bl, { opacity: a >= -30 ? 1 : 0, transform: "rotate(" + n1(a >= 0 && a < 60 ? 24 * Math.sin(a * 1.6) * (1 - a / 60) : 0) + ")" }, t);
      lp.forEach(function(l) {
        var on = f < l.q.off ? 1 : 0;
        put(l.c, { opacity: n2(0.2 * on) }, t);
        put(l.p, { opacity: n2(on * (0.5 + 0.1 * Math.sin(f / 9 + l.q.x))) }, t);
        put(l.b, { fill: on ? "#FFF6E8" : "#3A2E5C" }, t);
      });
      var g = key(s.sag, f, 1), y = s.by;
      put(bd, { d: "M-300 " + (y - 14) + "H0Q240 " + (y - 14) + " 480 " + n1(y - 14 + g) + "V" + n1(y + 16 + g) + "Q240 " + (y + 22) + " 0 " + (y + 22) + "H-300Z" }, t);
      put(bs, { d: "M-300 " + (y + 4) + "H0Q240 " + (y + 4) + " 474 " + n1(y + 2 + g) }, t);
      var u = Math.max(0, Math.min(1, (f - G.turn) / 16)), th = Math.PI * u, x = 470 * Math.cos(th), up = 190 * Math.sin(th);
      put(fl, u >= 1 ? { opacity: 0 } : { opacity: 1, d: "M0 350L" + n1(x) + " " + n1(316 - up) + "V" + n1(-420 - up) + "L0 -370Z" }, t);
      wd.forEach(function(w, m) {
        var b = f - G.turn - 14 - m * 9;
        put(w, { opacity: b >= 0 ? 1 : 0, transform: "translate(240 0) scale(" + n2(1 + 0.3 * Math.max(0, 1 - Math.max(0, b) / 6)) + ") translate(-240 0)" }, t);
      });
    });
  });
  S.registerProp("ch2_focus/pl_front", function(s, k) {
    var o = k.body, i, W = s.W, B = s.B, X0 = s.x0, X1 = s.x1, F = s.buoy;
    function ring(front) {
      var g = el("g", {}, o);
      el("path", { d: front ? "M-92 0A92 30 0 0 0 92 0" : "M-92 0A92 30 0 0 1 92 0", stroke: INK, "stroke-width": 54, fill: "none", "stroke-linecap": "round" }, g);
      el("path", { d: front ? "M-92 0A92 30 0 0 0 92 0" : "M-92 0A92 30 0 0 1 92 0", stroke: "#F4F1FA", "stroke-width": 34, fill: "none", "stroke-linecap": "round" }, g);
      el("path", { d: front ? "M-92 0A92 30 0 0 0 92 0" : "M-92 0A92 30 0 0 1 92 0", stroke: "#FF6A5E", "stroke-width": 34, fill: "none", "stroke-dasharray": "44 44" }, g);
      return g;
    }
    var r1 = ring(0), r2 = ring(1);
    var wt = el("path", { fill: "#1E9CC0", opacity: 0.42 }, o), wl = el("path", { stroke: "#EAFBFF", "stroke-width": 13, fill: "none", "stroke-linecap": "round" }, o);
    var bn = s.bands.map(function(k2) {
      return band(o, k2);
    });
    var bb = s.bub.map(function(q) {
      var c = [], m;
      for (m = 0; m < 9; m++) c.push(el("circle", { fill: "none", stroke: "#EAFBFF", "stroke-width": 6, r: 8 + m * 5 % 13, opacity: 0 }, o));
      return { q, c };
    });
    var sp = s.splash.map(function(q) {
      var g = el("g", { opacity: 0 }, o), c = [], m, j = el("path", { fill: "#C9F3FA", stroke: "#EAFBFF", "stroke-width": 10, "stroke-linejoin": "round" }, g);
      for (m = 0; m < 16; m++) if (q[2] > 0.9 || q[2] > 0.4 && (m < 4 || m > 11)) c.push(el("path", { d: "M0 -16Q12 4 0 12Q-12 4 0 -16Z", fill: "#EAFBFF", stroke: "#1E9CC0", "stroke-width": 4 }, g));
      return { q, g, c, j };
    });
    var bg = el("g", {}, o), ba = el("g", {}, bg), bo = el("g", {}, bg);
    el("rect", { x: -62, y: -78, width: 124, height: 156, rx: 10, fill: "#1C9C96", stroke: INK, "stroke-width": 11 }, ba);
    el("path", { d: "M52 -66V68", stroke: "#FBFAF2", "stroke-width": 13 }, ba);
    txt(ba, "SWIM", -6, -18, 38, "#FBFAF2");
    el("path", { d: "M-46 20q14 -12 28 0t28 0t28 0M-46 44q14 -12 28 0t28 0t28 0", stroke: "#8FE3EE", "stroke-width": 8, fill: "none" }, ba);
    el("path", { d: "M0 62L-112 46V-66L0 -50L112 -66V46Z", fill: "#1C9C96", stroke: INK, "stroke-width": 11, "stroke-linejoin": "round" }, bo);
    el("path", { d: "M0 44Q-50 20 -98 32V-74Q-50 -82 0 -60Q50 -82 98 -74V32Q50 20 0 44Z", fill: "#FBFAF2", stroke: INK, "stroke-width": 8, "stroke-linejoin": "round" }, bo);
    el("path", { d: "M0 -58V42M-80 -52Q-50 -58 -20 -46M-80 -26Q-50 -32 -20 -20M-80 0Q-50 -6 -20 6M20 -46Q50 -58 80 -52M20 -20Q50 -32 80 -26M20 6Q50 -6 80 0", stroke: "#8B93B8", "stroke-width": 7, fill: "none" }, bo);
    var fl = el("path", { fill: "#FFF", stroke: INK, "stroke-width": 7, "stroke-linejoin": "round" }, bo);
    var pg = el("g", {}, o);
    el("rect", { x: -44, y: -72, width: 88, height: 144, rx: 16, fill: "#1A1430", stroke: INK, "stroke-width": 11 }, pg);
    el("rect", { x: -33, y: -59, width: 66, height: 118, rx: 8, fill: "#FF5C78" }, pg);
    var pv = el("g", {}, pg);
    el("circle", { cx: -8, cy: -18, r: 10, fill: "#FFF" }, pv);
    el("path", { d: "M4 -14L26 -4M2 -8L-2 14", stroke: "#FFF", "stroke-width": 8, "stroke-linecap": "round" }, pv);
    el("path", { d: "M-28 34q14 -12 28 0t28 0", stroke: "#FFF", "stroke-width": 8, fill: "none" }, pg);
    var dk = s.lamps.map(function(q) {
      return el("rect", { x: q.a, y: -700, width: q.b - q.a, height: 3300, fill: "#150F3A", opacity: 0 }, o);
    });
    var tg = s.tags.map(function(q) {
      var g = el("g", {}, o);
      return { q, g, s: states(g, q.s, function(v) {
        var t = txt(g, v[1], 0, 0, 62, q.c);
        t.setAttribute("stroke", INK);
        t.setAttribute("stroke-width", 14);
        t.setAttribute("paint-order", "stroke");
        t.setAttribute("stroke-linejoin", "round");
        return t;
      }) };
    });
    var sy = s.says.map(function(q) {
      var g = el("g", { opacity: 0 }, o), w = q[4].length * 41 + 60;
      el("path", { transform: q[5] ? "translate(" + w + " 0) scale(-1 1)" : "", d: "M28 -62H" + (w - 28) + "Q" + w + " -62 " + w + " -34V34Q" + w + " 62 " + (w - 28) + " 62H28Q0 62 0 34V20L-52 34L0 -12V-34Q0 -62 28 -62Z", fill: "#F4F1FA", stroke: INK, "stroke-width": 11, "stroke-linejoin": "round" }, g);
      txt(g, q[4], w / 2, 22, 62, "#17223F");
      return { g, q, w };
    });
    bake(function(f, t, put) {
      var j, d = "M" + X0 + " " + W, h = 0;
      for (j = X0; j <= X1; j += 30) {
        h = 7 * Math.sin(j / 70 + f / 7) + 4 * Math.sin(j / 31 - f / 5);
        s.splash.forEach(function(q) {
          var a2 = f - q[0], r = Math.abs(j - q[1]);
          if (a2 > 0 && a2 < 70) h += q[2] * 34 * Math.exp(-a2 / 22) * Math.sin(r / 38 - a2 / 3.2) * Math.exp(-Math.pow((r - a2 * 13) / 210, 2));
        });
        d += "L" + j + " " + n1(W + h);
      }
      put(wl, { d }, t);
      put(wt, { d: d + "V" + B + "H" + X0 + "Z" }, t);
      bb.forEach(function(b) {
        var q = b.q;
        b.c.forEach(function(c, m) {
          var P = 34, a2 = f - q[0] - m * 4;
          if (a2 < 0 || f > q[1] + 20) {
            put(c, { opacity: 0 }, t);
            return;
          }
          var n = Math.floor(a2 / P), u = a2 / P - n, f0 = q[0] + m * 4 + n * P;
          if (f0 > q[1]) {
            put(c, { opacity: 0 }, t);
            return;
          }
          var x2 = key(q[2], f0, 1) + 26 * Math.sin(m * 2.4) + 9 * Math.sin(u * 8 + m), y = key(q[2], f0, 2) - 260 * u;
          put(c, { cx: n1(x2), cy: n1(y), opacity: y < W + 16 ? 0 : 0.9 }, t);
        });
      });
      sp.forEach(function(p) {
        var q = p.q, a2 = f - q[0], z = q[2];
        if (a2 < 0 || a2 > 34) {
          put(p.g, { opacity: 0 }, t);
          return;
        }
        put(p.g, { opacity: n2(Math.min(1, (34 - a2) / 10)) }, t);
        var hh = z * 230 * Math.sin(Math.min(1, a2 / 22) * Math.PI) + 1, w = z * (70 + 3.4 * a2), x2 = q[1], y = W + 6;
        var T2 = [0.62, 0.3, 0.95, 0.42, 1.08, 0.4, 1, 0.3, 0.66], e = "M" + n1(x2 - w * 0.8) + " " + y;
        T2.forEach(function(h1, m) {
          var u = (m / 8 - 0.5) * 2, tall = m % 2 === 0;
          e += "Q" + n1(x2 + (u - 0.13) * w * (tall ? 0.95 : 0.8)) + " " + n1(y - hh * h1 * 0.55) + " " + n1(x2 + u * w * (tall ? 1.25 : 0.8)) + " " + n1(y - hh * h1);
        });
        put(p.j, { d: e + "Q" + n1(x2 + w * 0.9) + " " + n1(y - hh * 0.3) + " " + n1(x2 + w * 0.8) + " " + y + "Z" }, t);
        p.c.forEach(function(c, m) {
          if (z <= 0.9 && m > 3) m += 8;
          var v = (m / 15 - 0.5) * 2, vx = v * 15 * z, vy = -(17 + m * 37 % 13) * Math.sqrt(z), yy = y + vy * a2 + 0.95 * a2 * a2;
          put(c, { opacity: yy > y + 10 ? 0 : 1, transform: "translate(" + n1(x2 + vx * a2) + " " + n1(yy) + ") scale(" + n2(0.8 + z * 0.5) + ")" }, t);
        });
      });
      var K = s.book.k, op = key(K, f, 4), vis = key(K, f, 5);
      put(bg, { opacity: vis > 0.5 ? 1 : 0, transform: "translate(" + n1(key(K, f, 1)) + " " + n1(key(K, f, 2)) + ") rotate(" + n1(key(K, f, 3)) + ")" }, t);
      put(ba, { opacity: op < 0.5 ? 1 : 0 }, t);
      put(bo, { opacity: op < 0.5 ? 0 : 1 }, t);
      var p0 = -1;
      s.book.flip.forEach(function(w) {
        if (f >= w[0] && f < w[1]) p0 = (f - w[0]) % w[2] / w[2];
      });
      if (p0 < 0) put(fl, { opacity: 0 }, t);
      else {
        var a = Math.PI * (p0 + 0.06), x = 96 * Math.cos(a), up = 52 * Math.sin(a);
        put(fl, { opacity: 1, d: "M0 42L" + n1(x) + " " + n1(30 - up) + "V" + n1(-74 - up) + "L0 -60Z" }, t);
      }
      put(pg, { opacity: key(s.phone, f, 4) > 0.5 ? 1 : 0, transform: "translate(" + n1(key(s.phone, f, 1)) + " " + n1(key(s.phone, f, 2)) + ") rotate(" + n1(key(s.phone, f, 3)) + ")" }, t);
      put(pv, { transform: "rotate(" + n1(16 * Math.sin(f / 3)) + ")" }, t);
      bn.forEach(function(q) {
        put(q.g, { transform: "translate(" + n1(key(q.k, f, 1)) + " " + n1(key(q.k, f, 2)) + ") rotate(" + n1(key(q.k, f, 3)) + ")" }, t);
      });
      [r1, r2].forEach(function(g, m) {
        put(g, { opacity: m || key(F, f, 4) > 0.5 ? 1 : 0, transform: "translate(" + n1(key(F, f, 1)) + " " + n1(key(F, f, 2)) + ") rotate(" + n1(key(F, f, 3)) + ")" }, t);
      });
      s.lamps.forEach(function(q, m) {
        put(dk[m], { opacity: f < q.off ? 0 : n2(0.74 * Math.min(1, (f - q.off + 1) / 3)) }, t);
      });
      tg.forEach(function(g) {
        var hid = 0;
        (g.q.off || []).forEach(function(w) {
          if (f >= w[0] && f < w[1]) hid = 1;
        });
        var last = 99;
        g.q.s.forEach(function(v) {
          if (f >= v[0]) last = f - v[0];
        });
        if (f < 8) last = 99;
        put(g.g, { opacity: hid ? 0 : 1, transform: "translate(" + n1(key(g.q.k, f, 1)) + " " + n1(key(g.q.k, f, 2)) + ") scale(" + n2(1 + 0.16 * Math.max(0, 1 - last / 6)) + ")" }, t);
        show(g.s, f, t, put);
      });
      sy.forEach(function(y) {
        var q = y.q, a2 = f - q[0], z = Math.min(1, 0.5 + a2 / 8);
        put(y.g, f >= q[0] && f < q[1] ? { opacity: 1, transform: "translate(" + n1(q[5] ? q[2] - y.w * z : q[2]) + " " + q[3] + ") scale(" + n2(z) + ")" } : { opacity: 0 }, t);
      });
    });
  });
})(typeof window !== "undefined" ? window : globalThis);
