(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", TEAL = "#2EE6D6", PINK = "#FF7DB4", N = 0;
  var PASTEL = ["#FF9CC6", "#8FF0E2", "#C3B2FF", "#D8F57A", "#FFC2A6", "#A9CCFF"];
  function n1(v) {
    return Math.round(v * 10) / 10;
  }
  function key(ks, f) {
    if (f <= ks[0][0]) return ks[0][1];
    for (var i = 1; i < ks.length; i++) if (f < ks[i][0]) {
      var a = ks[i - 1], b = ks[i];
      return a[1] + (b[1] - a[1]) * (f - a[0]) / Math.max(1, b[0] - a[0]);
    }
    return ks[ks.length - 1][1];
  }
  function txt(g, x, y, size, fill, str, extra) {
    var a = { x, y, "font-size": size, "font-weight": 800, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill };
    for (var q in extra || {}) a[q] = extra[q];
    var t = el("text", a, g);
    t.textContent = str;
    return t;
  }
  S.registerProp("ch2_focus/library", function(s, k) {
    var o = k.body, G = s.floor, i, j, id = "lib" + N++, df = el("defs", {}, o), LH = 16;
    el("rect", { x: -400, y: -400, width: 1900, height: G + 400, fill: "#E0A69A" }, o);
    var skyN = [], sun = [];
    [250, 830].forEach(function(x, w2) {
      var cp = el("clipPath", { id: id + w2 }, df);
      el("path", { d: "M" + (x - 95) + " 560V210a95 95 0 0 1 190 0V560Z" }, cp);
      var v = el("g", { "clip-path": "url(#" + id + w2 + ")" }, o);
      el("rect", { x: x - 100, y: 100, width: 200, height: 470, fill: "#9ED8FF" }, v);
      el("path", { d: "M" + (x - 100) + " 500q50 -60 100 -20t100 -10V570h-200Z", fill: "#7FC58A" }, v);
      el("circle", { cx: x + 30, cy: 260, r: 42, fill: "#FFF6DF" }, v);
      el("path", { d: "M" + (x - 90) + " 380q20 -30 50 -12q30 -22 48 12Z", fill: "#fff" }, v);
      var n = el("g", {}, v);
      el("rect", { x: x - 100, y: 100, width: 200, height: 470, fill: "#27306E" }, n);
      el("circle", { cx: x - 20, cy: 230, r: 30, fill: "#F4F1E4" }, n);
      el("circle", { cx: x - 6, cy: 222, r: 26, fill: "#27306E" }, n);
      for (j = 0; j < 7; j++) el("circle", { cx: x - 80 + j * 53 % 170, cy: 150 + j * 97 % 380, r: 3 + j % 2, fill: "#fff" }, n);
      skyN.push(n);
      el("path", { d: "M" + (x - 95) + " 560V210a95 95 0 0 1 190 0V560ZM" + x + " 115V560M" + (x - 95) + " 330h190", fill: "none", stroke: "#8A4B52", "stroke-width": 16 }, o);
      el("rect", { x: x - 112, y: 552, width: 224, height: 24, rx: 5, fill: "#8A4B52" }, o);
    });
    var BC = ["#5B7FD6", "#E0637F", "#56B6A6", "#8C78DB", "#F2EBDD", "#C95F7C", "#6FA8DC", "#7DBE8C"];
    function shelf(x, y, w2, h, rows, seed) {
      el("rect", { x, y, width: w2, height: h, fill: "#8A4B52", stroke: INK, "stroke-width": 6 }, o);
      var rh = h / rows;
      for (var r = 0; r < rows; r++) {
        el("rect", { x: x + 12, y: y + r * rh + 12, width: w2 - 24, height: rh - 22, fill: "#6A343F" }, o);
        var bx = x + 16, n = seed + r * 7;
        while (bx < x + w2 - 34) {
          var bw = 14 + n * 13 % 15, bh = (rh - 34) * (0.68 + n * 29 % 30 / 100);
          el("rect", { x: bx, y: y + (r + 1) * rh - 10 - bh, width: bw, height: bh, rx: 2, fill: BC[n % 8], stroke: "#4A2430", "stroke-width": 2.5 }, o);
          bx += bw + 2 + (n % 9 === 0 ? 24 : 0);
          n++;
        }
      }
    }
    shelf(-120, 610, 460, G - 610, 7, 3);
    shelf(740, 1030, 460, G - 1030, 3, 11);
    shelf(320, 1160, 130, G - 1160, 2, 5);
    shelf(630, 1160, 130, G - 1160, 2, 19);
    el("rect", { x: 700, y: 610, width: 340, height: 330, rx: 10, fill: "#F6E3DA", stroke: INK, "stroke-width": 7 }, o);
    [765, 915].forEach(function(y) {
      el("rect", { x: 700, y, width: 340, height: 18, fill: "#8A4B52", stroke: INK, "stroke-width": 5 }, o);
    });
    var slots = [];
    for (i = 0; i < 10; i++) {
      var sx = 740 + i % 5 * 65, sy = i < 5 ? 765 : 915;
      el("rect", { x: sx - 25, y: sy - 70, width: 50, height: 66, rx: 6, fill: "none", stroke: "#C98F86", "stroke-width": 4, "stroke-dasharray": "8 7" }, o);
      var sg = el("g", { opacity: 0 }, o);
      el("rect", { x: sx - 27, y: sy - 74, width: 54, height: 72, rx: 7, fill: TEAL, stroke: INK, "stroke-width": 5 }, sg);
      el("path", { d: "M" + (sx - 14) + " " + (sy - 38) + "l10 13l18 -26", stroke: "#fff", "stroke-width": 9, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, sg);
      slots.push(sg);
    }
    el("rect", { x: -400, y: G, width: 1900, height: 900, fill: "#B8695F" }, o);
    el("rect", { x: -400, y: G, width: 1900, height: 14, fill: "#F0C2B2" }, o);
    for (i = 0; i < 9; i++) el("path", { d: "M" + (-300 + i * 210) + " " + (G + 14) + "l" + (i - 4) * 60 + " 480", stroke: "#A2584F", "stroke-width": 6 }, o);
    el("ellipse", { cx: 560, cy: G + 170, rx: 620, ry: 96, fill: "#7B4C8E", stroke: "#5E3770", "stroke-width": 8 }, o);
    el("ellipse", { cx: 560, cy: G + 170, rx: 520, ry: 70, fill: "none", stroke: "#B58AC6", "stroke-width": 6 }, o);
    el("rect", { x: 404, y: 876, width: 272, height: G - 876, fill: "#F6E3DA", stroke: INK, "stroke-width": 7 }, o);
    el("rect", { x: 428, y: 900, width: 224, height: G - 900, fill: "#FFF9EC" }, o);
    var glow = el("g", { opacity: 0 }, o);
    el("path", { d: "M428 900H652L900 " + G + "H180Z", fill: "#FFF9EC", opacity: 0.45 }, glow);
    var leafL = el("g", {}, o), leafR = el("g", {}, o);
    [[leafL, 428], [leafR, 540]].forEach(function(q, w2) {
      el("rect", { x: q[1], y: 900, width: 112, height: G - 900, fill: "#C8506E", stroke: INK, "stroke-width": 7 }, q[0]);
      el("rect", { x: q[1] + 20, y: 940, width: 72, height: 170, rx: 8, fill: "#A93B58", stroke: INK, "stroke-width": 4 }, q[0]);
      el("rect", { x: q[1] + 20, y: 1150, width: 72, height: 230, rx: 8, fill: "#A93B58", stroke: INK, "stroke-width": 4 }, q[0]);
      el("circle", { cx: w2 ? 560 : 520, cy: 1180, r: 10, fill: "#FFF9EC", stroke: INK, "stroke-width": 4 }, q[0]);
    });
    el("rect", { x: 396, y: 796, width: 288, height: 92, rx: 12, fill: INK, stroke: "#F6E3DA", "stroke-width": 6 }, o);
    txt(o, 540, 860, 50, "#fff", "QUIZ 8:00");
    el("rect", { x: 352, y: 470, width: 376, height: 300, rx: 24, fill: "#2C4A48", stroke: INK, "stroke-width": 9 }, o);
    el("rect", { x: 364, y: 482, width: 352, height: 276, rx: 16, fill: "none", stroke: "#F0C2B2", "stroke-width": 6 }, o);
    txt(o, 540, 540, 44, "#F6E3DA", "CAUGHT");
    txt(o, 540, 690, 100, "#F6E3DA", ":");
    var nb = {}, nd = {};
    s.score.forEach(function(q) {
      if (!nb[q[1]]) nb[q[1]] = txt(o, 446, 704, 150, PINK, String(q[1]), { opacity: 0, stroke: INK, "stroke-width": 10, "paint-order": "stroke" });
      if (!nd[q[2]]) nd[q[2]] = txt(o, q[2] > 9 ? 638 : 632, 704, q[2] > 9 ? 112 : 150, TEAL, String(q[2]), { opacity: 0, stroke: INK, "stroke-width": 10, "paint-order": "stroke" });
    });
    el("circle", { cx: 540, cy: 340, r: 108, fill: "#F6F8FA", stroke: "#8A4B52", "stroke-width": 18 }, o);
    el("circle", { cx: 540, cy: 340, r: 117, fill: "none", stroke: INK, "stroke-width": 5 }, o);
    var faces = s.clock.map(function(q) {
      return [q[0], txt(o, 540, 359, 56, INK, q[1], { opacity: 0 })];
    });
    var eve = el("rect", { x: -400, y: -400, width: 1900, height: 2800, fill: "#4B2050", opacity: 0.3 }, o), lamps = el("g", {}, o);
    [[372, 1040], [712, 1040]].forEach(function(q) {
      el("circle", { cx: q[0], cy: q[1], r: 190, fill: "#FFE9CF", opacity: 0.16 }, lamps);
      el("circle", { cx: q[0], cy: q[1], r: 90, fill: "#FFE9CF", opacity: 0.28 }, lamps);
    });
    [[372, 1040], [712, 1040]].forEach(function(q) {
      el("path", { d: "M" + (q[0] - 26) + " " + (q[1] + 20) + "L" + (q[0] - 14) + " " + (q[1] - 26) + "h28l12 46Z", fill: "#FFF6DF", stroke: INK, "stroke-width": 5 }, o);
    });
    var shaft = el("path", { d: "M160 560H340L760 " + G + "H380ZM740 560H920L1300 " + G + "H960Z", fill: "#fff", opacity: 0 }, o);
    var W = s.tower, X = W.x, tw = el("g", {}, o), LN = Math.ceil(Math.max.apply(null, W.h.map(function(q) {
      return q[1];
    })) / LH), L = [];
    for (i = 0; i < LN; i++) {
      var g = el("g", { opacity: 0 }, tw), w = 226 + i * 37 % 34, dx = i * 23 % 17 - 8;
      el("rect", { x: -w / 2, y: -LH, width: w, height: LH, rx: 3, fill: PASTEL[i % 6], stroke: INK, "stroke-width": 4 }, g);
      if (i % 3 === 1) el("rect", { x: i % 2 ? w / 2 - 6 : -w / 2 - 22, y: -LH + 2, width: 28, height: LH - 5, fill: ["#FF4F93", "#2FD3C4", "#7B6CFF", "#B7E33A"][i % 4], stroke: INK, "stroke-width": 3 }, g);
      L.push({ g, dx, w });
    }
    var bow = el("g", { opacity: 0 }, tw);
    el("rect", { x: -20, y: -LN * LH, width: 40, height: LN * LH, fill: "#FF4F93", stroke: INK, "stroke-width": 4 }, bow);
    el("path", { d: "M0 -330C-90 -420 -120 -290 0 -330C120 -290 90 -420 0 -330M0 -330l-46 92M0 -330l46 92", fill: "#FF4F93", stroke: INK, "stroke-width": 7, "stroke-linejoin": "round" }, bow);
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      var last = {};
      function put(nn, id2, attr, t2) {
        var str = JSON.stringify(attr);
        if (last[id2] === str) return;
        last[id2] = str;
        var u2 = {}, at = {};
        for (var q in attr) if (q === "opacity") u2.opacity = attr[q];
        else at[q] = attr[q];
        u2.attr = at;
        tl.set(nn, u2, t2);
      }
      for (var f = 0; f < T.totalFrames; f++) {
        var t = Math.max(0, f / FPS - 6e-4), h = key(W.h, f), a = key(W.lean, f), ra = a * Math.PI / 180, n = Math.round(h / LH), u = f - W.fall;
        put(tw, "tw", { transform: "translate(" + X + " " + G + ")" }, t);
        L.forEach(function(q, i2) {
          if (u < 0) {
            var y = i2 * LH, bend = a * (0.35 + 0.65 * i2 / LN) * Math.PI / 180;
            put(q.g, "l" + i2, i2 < n ? { opacity: 1, transform: "translate(" + n1(q.dx + y * Math.sin(bend)) + " " + n1(-y * Math.cos(bend)) + ") rotate(" + n1(a * (0.35 + 0.65 * i2 / LN)) + ")" } : { opacity: 0 }, t);
            return;
          }
          if (i2 >= n) {
            put(q.g, "l" + i2, { opacity: 0 }, t);
            return;
          }
          var y0 = i2 * LH, b0 = key(W.lean, W.fall) * (0.35 + 0.65 * i2 / LN) * Math.PI / 180, x0 = q.dx + y0 * Math.sin(b0), yy = -y0 * Math.cos(b0), side = (i2 * 7 % 11 - 5) / 5, ex = W.heap - X + side * 250, rest = -Math.max(0, 1 - Math.abs(side)) * 66 * (i2 % 5 / 4), v0 = -9 - i2 * 5 % 9, gr = 1.35, dy = rest - yy, tt = (-v0 + Math.sqrt(v0 * v0 + 2 * gr * dy)) / gr, uu = Math.min(1, u / tt), yv = u >= tt ? rest : yy + v0 * u + 0.5 * gr * u * u, r0 = i2 * 41 % 40 - 20;
          put(q.g, "l" + i2, { opacity: 1, transform: "translate(" + n1(x0 + (ex - x0) * uu) + " " + n1(yv) + ") rotate(" + n1(b0 * 57.3 + (r0 - b0 * 57.3 + 360 * (i2 % 2 ? 1 : -1)) * uu) + ") scale(" + n1((1 - 0.4 * uu) * 100) / 100 + " 1)" }, t);
        });
        put(bow, "bow", { opacity: f >= W.bow && u < 0 ? 1 : 0, transform: "rotate(" + n1(a * 0.7) + ") scale(1 " + n1(h / (LN * LH) * 1e3) / 1e3 + ")" }, t);
        var sc = s.score[0];
        s.score.forEach(function(q) {
          if (f >= q[0]) sc = q;
        });
        for (var q1 in nb) put(nb[q1], "nb" + q1, { opacity: +q1 === sc[1] ? 1 : 0 }, t);
        for (var q2 in nd) put(nd[q2], "nd" + q2, { opacity: +q2 === sc[2] ? 1 : 0 }, t);
        slots.forEach(function(g2, i2) {
          var on = 0;
          s.tick.forEach(function(q) {
            if (q[1] === i2 && f >= q[0]) on = 1;
          });
          put(g2, "sl" + i2, { opacity: on }, t);
        });
        var cf = 0;
        s.clock.forEach(function(q, i2) {
          if (f >= q[0]) cf = i2;
        });
        faces.forEach(function(q, i2) {
          put(q[1], "c" + i2, { opacity: i2 === cf ? 1 : 0 }, t);
        });
        var d = Math.max(0, Math.min(1, (f - s.dawn[0]) / (s.dawn[1] - s.dawn[0]))), dd = Math.round(d * 25) / 25;
        skyN.forEach(function(g2, i2) {
          put(g2, "sk" + i2, { opacity: 1 - dd }, t);
        });
        put(eve, "eve", { opacity: n1(0.3 * (1 - dd) * 100) / 100 }, t);
        put(lamps, "lamps", { opacity: 1 - dd }, t);
        put(shaft, "shaft", { opacity: Math.round(dd * 20) / 100 }, t);
        var op = Math.max(0, Math.min(1, (f - s.open) / 4)), rt = f >= s.rattle && f < s.open ? 5 * Math.sin(f * 2.1) : 0;
        put(leafL, "dl", { transform: "translate(" + n1(428 * op + rt) + " 0) scale(" + n1((1 - op) * 100) / 100 + " 1)", opacity: op >= 1 ? 0 : 1 }, t);
        put(leafR, "dr", { transform: "translate(" + n1(652 * op - rt) + " 0) scale(" + n1((1 - op) * 100) / 100 + " 1)", opacity: op >= 1 ? 0 : 1 }, t);
        put(glow, "glow", { opacity: op }, t);
      }
    });
    return { w: 1080, h: 1920 };
  });
})(window);
