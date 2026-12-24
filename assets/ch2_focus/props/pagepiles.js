(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", TEAL = "#2EE6D6", LIME = "#D4F25A", PH = 13, MAX = 44;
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
  function at(ks, f, n) {
    if (!ks.length || f < ks[0][0]) return null;
    for (var i = 1; i < ks.length; i++) if (f < ks[i][0]) {
      var a = ks[i - 1], b = ks[i];
      if (a.length < 3) return null;
      if (b.length < 3) return a;
      var u = (f - a[0]) / Math.max(1, b[0] - a[0]), r = a.slice();
      u = u * u * (3 - 2 * u);
      for (var j = 1; j <= n; j++) r[j] = a[j] + (b[j] - a[j]) * u;
      return r;
    }
    var z = ks[ks.length - 1];
    return z.length < 3 ? null : z;
  }
  S.registerProp("ch2_focus/pagepiles", function(s, k) {
    var o = k.body, G = s.floor, TOP = G - 230, i;
    var tb = el("g", {}, o);
    root.CH2_TABLES(tb, G, s.tables);
    var pd = el("ellipse", { cx: s.px[0] - 40, cy: G + 44, fill: "#1B4E8C", stroke: INK, "stroke-width": 7, opacity: 0 }, o);
    var P = s.px.map(function(x, w) {
      var a2 = [];
      for (var i2 = 0; i2 < MAX; i2++) {
        var g = el("g", { opacity: 0 }, o), dx = i2 * 29 % 15 - 7, y = TOP - 2 - (i2 + 1) * PH;
        el("rect", { x: x - 66 + dx, y, width: 132, height: PH, rx: 3, fill: "#fff", stroke: INK, "stroke-width": 4 }, g);
        a2.push({ g, t: el("path", { d: "M" + (x - 52 + dx) + " " + (y + PH / 2) + "h" + (70 + i2 * 31 % 34), stroke: w ? "#1C8F88" : "#3D4A1C", "stroke-width": 5, "stroke-dasharray": "13 5" }, g) });
      }
      return a2;
    });
    var AB = "aBkEmRsTfGhNwQyLdPxZ", lt = [];
    s.runs.forEach(function(r, q) {
      for (var i2 = 0; i2 < r[2]; i2++) {
        var g = el("text", { "font-size": 34 + i2 * 7 % 16, "font-weight": 800, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill: i2 % 3 ? LIME : "#fff", stroke: INK, "stroke-width": 7, "paint-order": "stroke", opacity: 0 }, o);
        g.textContent = AB[(i2 * 7 + q * 3) % 20];
        lt.push({ g, f0: r[0] + (r[1] - r[0]) * i2 / r[2], s: i2 % 2 ? 1 : -1, k: i2 * 53 % 100 / 100, q: (i2 * 31 + q * 17) % 100 / 100 });
      }
    });
    var ct = el("path", { d: "M-150 0Q-160 -66 -90 -76Q0 -98 110 -66Q160 -50 158 0Z", fill: TEAL, stroke: INK, "stroke-width": 8, "stroke-linejoin": "round", opacity: 0 }, o);
    var pg = el("g", { opacity: 0 }, o);
    el("rect", { x: -62, y: -80, width: 124, height: 160, rx: 6, fill: "#fff", stroke: INK, "stroke-width": 8 }, pg);
    el("path", { d: "M62 -44L26 -80V-44Z", fill: "#C9DEDA", stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, pg);
    var gs = el("g", { opacity: 0 }, o);
    el("path", { d: "M-24 -64H24L18 0H-18Z", fill: "#DDF8FF", stroke: INK, "stroke-width": 7, "stroke-linejoin": "round" }, gs);
    el("path", { d: "M-20 -40H20L15 -5H-15Z", fill: "#4FC3F7" }, gs);
    var glow = el("circle", { r: 170, fill: TEAL, opacity: 0 }, o), tm = el("g", { "stroke-linecap": "round", "stroke-linejoin": "round" }, o), legs = el("path", { fill: "none", stroke: INK, "stroke-width": 13 }, tm), rays = el("g", { stroke: "#fff", "stroke-width": 8, opacity: 0 }, tm);
    for (i = 0; i < 10; i++) {
      var a = i * Math.PI / 5;
      el("path", { d: "M" + n1(78 * Math.cos(a)) + " " + n1(-58 + 78 * Math.sin(a)) + "L" + n1(104 * Math.cos(a)) + " " + n1(-58 + 104 * Math.sin(a)) }, rays);
    }
    el("path", { d: "M-16 -112Q0 -138 16 -112Z", fill: "#FF7A6B", stroke: INK, "stroke-width": 7 }, tm);
    el("circle", { cx: 0, cy: -58, r: 50, fill: TEAL, stroke: INK, "stroke-width": 9 }, tm);
    el("circle", { cx: 0, cy: -58, r: 36, fill: "#fff", stroke: INK, "stroke-width": 5 }, tm);
    var hand = el("path", { d: "M0 -58V-86", stroke: "#FF7A6B", "stroke-width": 7 }, tm), eyes = el("g", {}, tm);
    [-13, 13].forEach(function(x) {
      el("circle", { cx: x, cy: -62, r: 5, fill: INK }, eyes);
    });
    var shut = el("path", { d: "M-20 -62h12M8 -62h12", stroke: INK, "stroke-width": 5, opacity: 0 }, tm);
    el("path", { d: "M-10 -44Q0 -36 10 -44", fill: "none", stroke: INK, "stroke-width": 5 }, tm);
    var arms = el("path", { fill: "none", stroke: INK, "stroke-width": 11 }, tm);
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      var last = {};
      function put(nn, id2, attr, t2) {
        var str = JSON.stringify(attr);
        if (last[id2] === str) return;
        last[id2] = str;
        var u = {}, b = {};
        for (var q in attr) if (q === "opacity") u.opacity = attr[q];
        else b[q] = attr[q];
        u.attr = b;
        tl.set(nn, u, t2);
      }
      for (var f = 0; f < T.totalFrames; f++) {
        var t = Math.max(0, f / FPS - 6e-4), hp = f >= s.heap;
        put(tb, "tb", { opacity: f >= s.down ? 0 : 1 }, t);
        var bl = Math.round(key(s.blank, f, 1)), pn = [Math.round(key(s.pile, f, 1)), Math.round(key(s.pile, f, 2))];
        P.forEach(function(a2, w2) {
          a2.forEach(function(e, i2) {
            var fl = !w2 && hp && i2 < pn[0], z = { opacity: i2 < pn[w2] && f < (fl ? s.heap + 15 : 1e9) ? 1 : 0 };
            if (fl && z.opacity) {
              var u = Math.max(0, Math.min(1, (f - s.heap - (pn[0] - i2) * 0.08) / 11)), hx = 250 + i2 * 97 % 420, hy = G + 26 - i2 % 5 * 17, y0 = TOP - 2 - (i2 + 0.5) * PH;
              z.transform = "translate(" + n1((hx - s.px[0]) * u) + " " + n1((hy - y0) * u * u - 70 * u * (1 - u)) + ") rotate(" + n1((i2 * 37 % 26 - 13 - 360 * (i2 % 2)) * u) + " " + s.px[0] + " " + n1(y0) + ")";
            }
            put(e.g, "p" + w2 + i2, z, t);
            if (!w2) put(e.t, "q" + i2, { opacity: i2 >= pn[0] - bl ? 0 : 1 }, t);
          });
        });
        var pu = f >= s.clear ? 0 : key(s.puddle, f, 1);
        put(pd, "pd", pu > 0.02 ? { opacity: 1, rx: n1(70 + 220 * pu), ry: n1(12 + 30 * pu) } : { opacity: 0 }, t);
        lt.forEach(function(e, i2) {
          var u = f - e.f0;
          if (u < 0 || f >= s.clear) {
            put(e.g, "lt" + i2, { opacity: 0 }, t);
            return;
          }
          var top = TOP - Math.round(key(s.pile, e.f0, 1)) * PH, edge = s.px[0] + e.s * 78, gx = s.px[0] - 40 + (e.k - 0.5) * 430, gy = G + 30 + e.q * 34, x, y, r = 0;
          if (u < 9) {
            x = s.px[0] + (edge - s.px[0]) * u / 9;
            y = top - 14 - 10 * Math.sin(u / 9 * Math.PI);
          } else if (u < 9 + 14 + e.q * 10) {
            var v = (u - 9) / (14 + e.q * 10);
            x = edge + 7 * Math.sin(u);
            y = top + (TOP - top) * v;
            r = 14 * Math.sin(u);
          } else {
            var w0 = u - 23 - e.q * 10, v2 = Math.min(1, w0 / 15);
            x = edge + (gx - edge) * v2;
            y = TOP + (gy - TOP) * v2 * v2;
            r = v2 < 1 ? w0 * 12 : i2 * 67 % 80 - 40;
            if (v2 >= 1) y += 4 * Math.sin(f / 9 + i2);
          }
          put(e.g, "lt" + i2, { opacity: 1, transform: "translate(" + n1(x) + " " + n1(y) + ") rotate(" + n1(r) + ")" }, t);
        });
        put(ct, "ct", f >= s.coat[0] && f < s.coat[3] ? { opacity: 1, transform: "translate(" + s.coat[1] + " " + (s.coat[2] - Math.max(0, 10 - (f - s.coat[0])) * 12) + ") scale(1 " + (1 + 0.03 * Math.sin(f / 12)).toFixed(3) + ")" } : { opacity: 0 }, t);
        var g = at(s.page, f, 4);
        put(pg, "pg", g ? { opacity: 1, transform: "translate(" + n1(g[1]) + " " + n1(g[2]) + ") rotate(" + n1(g[3]) + ") scale(" + n1(g[4] * 100) / 100 + ")" } : { opacity: 0 }, t);
        var gg = at(s.glass, f, 2);
        put(gs, "gs", gg ? { opacity: 1, transform: "translate(" + n1(gg[1]) + " " + n1(gg[2]) + ")" } : { opacity: 0 }, t);
        var m = at(s.timer, f, 3), md = m[4], w = Math.sin(f / 2), rg = md === "ring";
        put(tm, "tm", { transform: "translate(" + n1(m[1] + (rg ? 4 * Math.sin(f * 2) : 0)) + " " + n1(m[2] - (rg ? Math.abs(Math.sin(f * 0.8)) * 10 : 0)) + ") rotate(" + n1(m[3] + (rg ? 6 * w : md === "wind" ? 3 * w : 0)) + ")" }, t);
        put(legs, "lg", { d: "M-16 -16L-20 0M16 -16L20 0" }, t);
        put(rays, "ry", { opacity: rg && f % 6 < 4 ? 1 : 0 }, t);
        put(eyes, "ey", { opacity: md === "sleep" ? 0 : 1 }, t);
        put(shut, "sh", { opacity: md === "sleep" ? 1 : 0 }, t);
        put(hand, "hd", { transform: "rotate(" + (md === "wind" ? -f * 20 % 360 : Math.round(f * 1.4) % 360) + " 0 -58)" }, t);
        put(arms, "ar", { d: rg || md === "wave" ? "M-42 -64L" + n1(-72 + 10 * w) + " -108M42 -64L" + n1(72 + 10 * w) + " -108" : md === "point" ? "M-42 -64L-88 " + n1(-60 + 6 * w) + "M42 -64L62 -30" : "M-42 -56L-62 -26M42 -56L62 -26" }, t);
        var gw = f >= s.glow[0] && f < s.glow[1];
        put(glow, "gw", gw ? { opacity: 0.22, cx: n1(m[1]), cy: n1(m[2] - 58) } : { opacity: 0 }, t);
      }
    });
    return { w: 1080, h: 1920 };
  });
})(window);
