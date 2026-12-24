(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", TEAL = "#2EE6D6", N = 0;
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
  function txt(g, x, y, size, fill, str, extra) {
    var a = { x, y, "font-size": size, "font-weight": 800, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill };
    for (var q in extra || {}) a[q] = extra[q];
    var t = el("text", a, g);
    t.textContent = str;
    return t;
  }
  function within(ks, f) {
    for (var i = 0; i < ks.length; i++) if (f >= ks[i][0] && f < ks[i][1]) return ks[i];
    return null;
  }
  S.registerProp("ch2_focus/autoplay", function(s, k) {
    var o = k.body, G = s.floor, i, id = "aut" + N++, df = el("defs", {}, o), X1 = 270, TOPY = G - 480, BT = s.belt, E = s.end;
    var cab = el("path", { fill: "none", stroke: INK, "stroke-width": 20, "stroke-linecap": "round" }, o), cab2 = el("path", { fill: "none", stroke: "#fff", "stroke-width": 9, "stroke-linecap": "round" }, o), P = s.plug;
    el("rect", { x: P.x - 26, y: P.y - 44, width: 52, height: 88, rx: 12, fill: "#fff", stroke: INK, "stroke-width": 7 }, o);
    el("path", { d: "M" + (P.x - 9) + " " + (P.y - 8) + "v16M" + (P.x + 9) + " " + (P.y - 8) + "v16", stroke: INK, "stroke-width": 7 }, o);
    var plg = el("g", {}, o);
    el("rect", { x: -22, y: -20, width: 44, height: 40, rx: 10, fill: "#FF3B5C", stroke: INK, "stroke-width": 7 }, plg);
    var beam = el("path", { fill: "#fff", opacity: 0 }, o);
    var M = el("g", {}, o);
    el("path", { d: "M" + (E - 40) + " " + (BT + 60) + "V" + G + "M360 " + (BT + 60) + "V" + G, stroke: INK, "stroke-width": 22 }, o);
    el("rect", { x: X1 - 60, y: BT, width: E - X1 + 60, height: 66, rx: 33, fill: "#2C3560", stroke: INK, "stroke-width": 9 }, o);
    [X1 + 30, (X1 + E) / 2, E - 33].forEach(function(x) {
      el("circle", { cx: x, cy: BT + 33, r: 17, fill: "#8FA3D9", stroke: INK, "stroke-width": 6 }, o);
    });
    var cp = el("clipPath", { id }, df);
    el("rect", { x: X1, y: BT - 4, width: E - X1 - 10, height: 24, rx: 8 }, cp);
    var bg = el("g", { "clip-path": "url(#" + id + ")" }, o), bm = el("g", {}, bg);
    for (i = -2; i < 9; i++) el("rect", { x: X1 + i * 50, y: BT - 2, width: 25, height: 18, fill: TEAL }, bm);
    var SC = s.scr.map(function(q) {
      var g = el("g", { opacity: 0 }, o);
      el("rect", { x: -74, y: -54, width: 148, height: 108, rx: 14, fill: INK, stroke: "#fff", "stroke-width": 4 }, g);
      if (q.mode === "back") {
        el("circle", { r: 16, fill: "#39426B" }, g);
      } else {
        el("rect", { x: -64, y: -44, width: 128, height: 88, rx: 8, fill: q.mode === "end" ? "#fff" : "#D9F7FF" }, g);
        if (q.mode === "end") {
          txt(g, 0, -4, 34, INK, "THE");
          txt(g, 0, 30, 34, INK, "END");
        } else root.CH2_LAUGH(g, 0, -6, 32);
        el("path", { d: "M-54 36H54", stroke: "#B9C6E8", "stroke-width": 7 }, g);
        el("path", { d: "M-54 36H" + (q.mode === "end" ? 54 : -10), stroke: "#FF3B5C", "stroke-width": 7 }, g);
      }
      return g;
    });
    var bits = s.bits ? [0, 1, 2, 3, 4, 5, 6].map(function(i2) {
      return el("path", { d: ["M-34 -26L30 -30L10 24Z", "M-24 -20L26 -6L-8 30Z", "M-20 -24L28 -14L18 22L-22 16Z"][i2 % 3], fill: ["#D9F7FF", INK, "#FF5FA8"][i2 % 3], stroke: INK, "stroke-width": 5, opacity: 0 }, o);
    }) : [];
    el("path", { d: "M40 " + (G - 40) + "V" + G + "M220 " + (G - 40) + "V" + G, stroke: INK, "stroke-width": 40 }, M);
    el("rect", { x: -30, y: TOPY, width: X1 + 30, height: 446, rx: 44, fill: "#EAF2FF", stroke: INK, "stroke-width": 11 }, M);
    el("path", { d: "M-20 " + (TOPY + 66) + "H" + (X1 - 6), stroke: "#fff", "stroke-width": 20 }, M);
    el("rect", { x: 58, y: G - 112, width: 200, height: 62, rx: 14, fill: INK }, M);
    txt(M, 158, G - 68, 34, "#fff", "AUTOPLAY");
    var ey = el("g", {}, M);
    el("circle", { cx: 196, cy: TOPY + 118, r: 74, fill: "#2C3560", stroke: INK, "stroke-width": 9 }, ey);
    var lens = el("circle", { cx: 196, cy: TOPY + 118, r: 52, fill: "#fff", stroke: INK, "stroke-width": 6 }, ey), pup = el("circle", { cy: TOPY + 118, r: 22, fill: INK }, ey), brow = el("path", { fill: "none", stroke: INK, "stroke-width": 18, "stroke-linecap": "round" }, ey);
    el("path", { d: "M96 " + (BT - 104) + "H" + (X1 + 8) + "V" + (BT + 48) + "H96Q58 " + (BT - 28) + " 96 " + (BT - 104) + "Z", fill: "#7B1038", stroke: INK, "stroke-width": 10, "stroke-linejoin": "round" }, M);
    for (i = 0; i < 4; i++) {
      el("path", { d: "M" + (108 + i * 42) + " " + (BT - 100) + "h36l-18 30Z", fill: "#fff", stroke: INK, "stroke-width": 5, "stroke-linejoin": "round" }, M);
      el("path", { d: "M" + (108 + i * 42) + " " + (BT + 44) + "h36l-18 -26Z", fill: "#fff", stroke: INK, "stroke-width": 5, "stroke-linejoin": "round" }, M);
    }
    var zp = el("g", { fill: "none", stroke: "#D4F25A", "stroke-width": 11, "stroke-linejoin": "round", opacity: 0 }, o);
    [-150, -110, -70, -30].forEach(function(a2) {
      el("path", { d: "M0 -74l14 -20l-16 -8l12 -24", transform: "rotate(" + (a2 + 90) + ")" }, zp);
    });
    var dim = el("rect", { x: -400, y: -400, width: 1900, height: 2900, fill: "#070514", opacity: 0 }, o), gh = el("g", { opacity: 0 }, o);
    el("rect", { x: 128, y: BT - 70, width: 112, height: 94, rx: 12, fill: "#10172E", stroke: "#7B5CFF", "stroke-width": 5 }, gh);
    var gd = s.ghost.map(function(q) {
      return txt(gh, 184, BT + 6, 78, "#D9F7FF", q[1], { opacity: 0 });
    });
    var ln = el("g", { opacity: 0 }, o);
    el("rect", { x: 850, y: G - 9, width: 164, height: 12, rx: 5, fill: "#D9FFF9" }, ln);
    el("path", { d: "M850 " + (G + 3) + "H1014L1080 " + (G + 120) + "H760Z", fill: "#8FF5EA", opacity: 0.28 }, ln);
    var spk = el("g", { stroke: "#fff", "stroke-width": 9, "stroke-linecap": "round", opacity: 0 }, o);
    for (i = 0; i < 9; i++) {
      var a = i * Math.PI / 4.5;
      el("path", { d: "M" + n1(P.x + 40 * Math.cos(a)) + " " + n1(P.y + 40 * Math.sin(a)) + "L" + n1(P.x + 84 * Math.cos(a)) + " " + n1(P.y + 84 * Math.sin(a)) }, spk);
    }
    var CU = el("g", { opacity: 0 }, o);
    el("rect", { x: -400, y: -400, width: 1900, height: 2900, fill: "#4A1D7A" }, CU);
    for (i = 0; i < 14; i++) el("path", { d: "M540 930L" + n1(540 + 1700 * Math.cos(i * Math.PI / 7)) + " " + n1(930 + 1700 * Math.sin(i * Math.PI / 7)) + "L" + n1(540 + 1700 * Math.cos(i * Math.PI / 7 + 0.22)) + " " + n1(930 + 1700 * Math.sin(i * Math.PI / 7 + 0.22)) + "Z", fill: "#5F2A96" }, CU);
    var hd = el("g", {}, CU);
    el("path", { d: "M170 1240Q60 520 540 470Q1020 520 910 1240Q900 1420 760 1440H320Q180 1420 170 1240Z", fill: "#16907F", stroke: INK, "stroke-width": 16 }, hd);
    el("circle", { cx: 540, cy: 960, r: 372, fill: "#fff", stroke: INK, "stroke-width": 16 }, hd);
    el("path", { d: "M196 800Q250 540 540 540Q830 540 884 800", fill: "none", stroke: INK, "stroke-width": 66 }, hd);
    el("path", { d: "M196 800Q250 540 540 540Q830 540 884 800", fill: "none", stroke: TEAL, "stroke-width": 40 }, hd);
    [150, 830].forEach(function(x) {
      el("rect", { x, y: 810, width: 100, height: 230, rx: 44, fill: TEAL, stroke: INK, "stroke-width": 14 }, hd);
    });
    var mo = el("path", { d: "M470 1190Q540 1150 610 1190", fill: "none", stroke: INK, "stroke-width": 18, "stroke-linecap": "round" }, hd);
    var L = [390, 690].map(function(x) {
      var shut = el("g", {}, hd), open = el("g", { opacity: 0 }, hd);
      el("circle", { cx: x, cy: 960, r: 116, fill: "#EBDDF7", stroke: INK, "stroke-width": 14 }, shut);
      el("path", { d: "M" + (x - 112) + " 990Q" + x + " 1070 " + (x + 112) + " 990M" + (x - 70) + " 1030l-18 34M" + x + " 1050v38M" + (x + 70) + " 1030l18 34", fill: "none", stroke: INK, "stroke-width": 14, "stroke-linecap": "round" }, shut);
      var fg = el("g", { opacity: 0 }, shut);
      el("rect", { x: x - 92, y: 872, width: 184, height: 134, rx: 16, fill: "#D9F7FF", stroke: INK, "stroke-width": 9 }, fg);
      var fa = root.CH2_LAUGH(fg, x, 938, 50);
      el("circle", { cx: x, cy: 960, r: 122, fill: "#fff", stroke: INK, "stroke-width": 14 }, open);
      el("circle", { cx: x - 30, cy: 940, r: 74, fill: INK }, open);
      el("circle", { cx: x - 40, cy: 926, r: 36, fill: "#FF3B5C", stroke: "#FF9FB0", "stroke-width": 10 }, open);
      return { shut, open, fg, fa, x };
    });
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
        var t = Math.max(0, f / FPS - 6e-4), sh = within(s.shake, f), md = "grin";
        s.mood.forEach(function(q) {
          if (f >= q[0]) md = q[1];
        });
        put(M, "M", { transform: "translate(" + n1(sh ? 7 * Math.sin(f * 2.3) : 0) + " " + n1(md === "off" ? 6 : -Math.abs(Math.sin(f * 0.189 / 2)) * 5) + ")" }, t);
        var run = key(s.run, f, 1);
        put(bm, "bm", { transform: "translate(" + n1((run % 50 + 50) % 50) + " 0)" }, t);
        put(lens, "ln", { fill: md === "angry" ? "#FF3B5C" : md === "off" ? "#39426B" : "#fff" }, t);
        put(pup, "pu", { cx: md === "grin" ? n1(206 + 8 * Math.sin(f / 9)) : 212, opacity: md === "off" ? 0 : 1 }, t);
        var by = TOPY + 40;
        put(brow, "br", { d: md === "angry" ? "M132 " + (by - 8) + "L254 " + (by + 30) : md === "shock" ? "M136 " + (by - 14) + "Q196 " + (by - 44) + " 256 " + (by - 14) : "M136 " + (by + 12) + "L254 " + (by + 4) }, t);
        SC.forEach(function(g, i2) {
          var q = s.scr[i2], u = Math.floor(f - q.f0), p = q.k[u];
          put(g, "s" + i2, u >= 0 && p ? { opacity: 1, transform: "translate(" + p[0] + " " + p[1] + ") rotate(" + p[2] + ") scale(" + p[3] + ")" } : { opacity: 0 }, t);
        });
        bits.forEach(function(g, i2) {
          var u = f - s.bits[0];
          if (u < 0) {
            put(g, "b" + i2, { opacity: 0 }, t);
            return;
          }
          var v = Math.min(1, u / 11), x = s.bits[1] + (i2 - 3) * 40 * v, y = s.bits[2] - 260 * v * (1 - v) * (0.6 + i2 % 3 * 0.3) + i2 % 3 * 22 * v;
          put(g, "b" + i2, { opacity: 1, transform: "translate(" + n1(x) + " " + n1(y) + ") rotate(" + n1((i2 * 70 - 200) * v) + ")" }, t);
        });
        var be = within(s.beam, f);
        put(beam, "be", be ? { opacity: 0.3, d: "M216 " + (TOPY + 80) + "L" + (be[2] + 40) + " " + (be[3] - 230) + "L" + (be[2] - 30) + " " + (be[3] + 190) + "L216 " + (TOPY + 156) + "Z" } : { opacity: 0 }, t);
        var z = within(s.zap, f);
        put(zp, "zp", z && f % 5 < 3 ? { opacity: 1, transform: "translate(" + z[2] + " " + z[3] + ")" } : { opacity: 0 }, t);
        put(dim, "dm", { opacity: Math.round(key(s.dim, f, 1) * 50) / 50 }, t);
        var gi = -1;
        s.ghost.forEach(function(q, i2) {
          if (f >= q[0]) gi = i2;
        });
        put(gh, "gh", { opacity: gi >= 0 && f < P.pull ? 1 : 0 }, t);
        gd.forEach(function(e2, i2) {
          put(e2, "g" + i2, { opacity: i2 === gi ? 1 : 0 }, t);
        });
        put(ln, "li", { opacity: f >= s.line ? 1 : 0 }, t);
        var pk = f < P.pull ? [P.x, P.y] : P.k[Math.min(P.k.length - 1, f - P.pull)];
        put(plg, "pl", { transform: "translate(" + n1(pk[0]) + " " + n1(pk[1]) + ")" }, t);
        var cd = "M230 " + (G - 10) + "C420 " + (G + 96) + " 680 " + (G + 96) + " " + n1(pk[0]) + " " + n1(pk[1] + 16);
        put(cab, "ca", { d: cd }, t);
        put(cab2, "cb", { d: cd }, t);
        put(spk, "sp", { opacity: f >= P.pull && f < P.pull + 7 ? 1 : 0 }, t);
        var e = s.eyes, inn = f >= e[0] && f < e[3];
        put(CU, "cu", { opacity: inn ? 1 : 0 }, t);
        if (inn) {
          var sw = f >= e[1], op = f >= e[2];
          put(hd, "hd", { transform: "translate(" + n1(op ? 0 : 5 * Math.sin(f / 4)) + " " + n1(op ? Math.max(0, 8 - f + e[2]) * -5 : 0) + ")" }, t);
          put(mo, "mo", { d: op ? "M500 1180Q540 1240 580 1180Q540 1140 500 1180Z" : sw ? "M460 1200Q500 1160 540 1200T620 1200" : "M470 1180Q540 1200 610 1180" }, t);
          L.forEach(function(q, i2) {
            put(q.shut, "x" + i2, { opacity: op ? 0 : 1 }, t);
            put(q.open, "y" + i2, { opacity: op ? 1 : 0 }, t);
            put(q.fg, "z" + i2, { opacity: sw && !op ? 1 : 0 }, t);
            if (sw && !op) put(q.fa, "w" + i2, { transform: "translate(" + q.x + " " + n1(940 - Math.abs(Math.sin(f / 3 + i2)) * 12) + ") scale(1.05)" }, t);
          });
        }
      }
    });
    return { w: 1080, h: 1920 };
  });
})(window);
