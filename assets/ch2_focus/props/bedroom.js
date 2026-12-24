(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", TEAL = "#2EE6D6", V = "#7B6CFF", RED = "#FF3B5C", N = 0;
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
  root.CH2_BED = root.CH2_BED || function(g, Y, G) {
    [350, 868].forEach(function(x) {
      el("rect", { x, y: G - 60, width: 30, height: 76, rx: 8, fill: "#6E5AA8", stroke: INK, "stroke-width": 7 }, g);
    });
    el("rect", { x: 322, y: Y, width: 600, height: 96, rx: 26, fill: "#fff", stroke: INK, "stroke-width": 8 }, g);
    el("rect", { x: 316, y: Y + 82, width: 612, height: 108, rx: 18, fill: "#8C78D0", stroke: INK, "stroke-width": 8 }, g);
    el("path", { d: "M340 " + (Y + 112) + "H904", stroke: "#A996E6", "stroke-width": 10, "stroke-linecap": "round" }, g);
  };
  S.registerProp("ch2_focus/bedroom", function(s, k) {
    var o = k.body, G = s.floor, Y = s.bed, i, id = "bdr" + N++, df = el("defs", {}, o);
    el("rect", { x: -400, y: -400, width: 1900, height: G + 400, fill: "#BBD9FF" }, o);
    for (i = 0; i < 13; i++) el("path", { d: "M" + (-300 + i * 140) + " -400V" + G, stroke: "#A9CBF6", "stroke-width": 30 }, o);
    el("rect", { x: -400, y: G - 60, width: 1900, height: 60, fill: "#F1F7FF" }, o);
    el("rect", { x: -400, y: G, width: 1900, height: 900, fill: "#E9BFA8" }, o);
    for (i = 0; i < 8; i++) el("path", { d: "M-400 " + (G + 14 + i * i * 9) + "H1500", stroke: "#D9A58B", "stroke-width": 6 }, o);
    el("ellipse", { cx: 520, cy: G + 100, rx: 470, ry: 74, fill: "#FF8FB1", stroke: "#E56C94", "stroke-width": 8 }, o);
    var wx = 560, wy = 610, cp = el("clipPath", { id }, df);
    el("rect", { x: wx - 125, y: wy - 150, width: 250, height: 320, rx: 125 }, cp);
    var W = el("g", { "clip-path": "url(#" + id + ")" }, o);
    el("rect", { x: wx - 130, y: wy - 155, width: 260, height: 330, fill: "#8FE0FF" }, W);
    var nt = el("g", {}, W);
    el("rect", { x: wx - 130, y: wy - 155, width: 260, height: 330, fill: "#141B52" }, nt);
    for (i = 0; i < 16; i++) el("circle", { cx: wx - 120 + i * 83 % 240, cy: wy - 140 + i * 47 % 220, r: 2.5 + i % 3, fill: "#fff" }, nt);
    var sun = el("g", {}, W);
    el("circle", { r: 86, fill: "#fff", opacity: 0.45 }, sun);
    el("circle", { r: 56, fill: "#fff" }, sun);
    el("path", { d: "M" + (wx - 130) + " " + (wy + 120) + "q60 -50 120 -16t140 -20v100h-260Z", fill: "#57B88F", stroke: INK, "stroke-width": 5 }, W);
    el("path", { d: "M" + wx + " " + (wy - 150) + "V" + (wy + 170) + "M" + (wx - 125) + " " + (wy + 20) + "H" + (wx + 125), stroke: "#fff", "stroke-width": 16 }, o);
    el("rect", { x: wx - 125, y: wy - 150, width: 250, height: 320, rx: 125, fill: "none", stroke: INK, "stroke-width": 26 }, o);
    el("rect", { x: wx - 125, y: wy - 150, width: 250, height: 320, rx: 125, fill: "none", stroke: "#fff", "stroke-width": 14 }, o);
    var X0 = 770, WY = 600, WW = 240, WH = G - 610;
    el("rect", { x: X0 - 14, y: WY - 26, width: WW + 28, height: 40, rx: 12, fill: "#E0679A", stroke: INK, "stroke-width": 8 }, o);
    el("rect", { x: X0, y: WY, width: WW, height: WH, fill: "#3A1D45", stroke: INK, "stroke-width": 8 }, o);
    el("path", { d: "M" + (X0 + 10) + " " + (WY + 60) + "H" + (X0 + WW - 10), stroke: "#C9D3E6", "stroke-width": 9 }, o);
    [[60, TEAL], [118, "#FF8FB1"], [176, "#8FA8F0"]].forEach(function(q) {
      el("path", { d: "M" + (X0 + q[0]) + " " + (WY + 62) + "l-30 34v130h60v-130Z", fill: q[1], stroke: INK, "stroke-width": 6 }, o);
    });
    var dl = el("g", {}, o), dr = el("g", {}, o);
    [[dl, X0, 1], [dr, X0 + WW, -1]].forEach(function(q) {
      el("rect", { x: q[2] > 0 ? 0 : -WW / 2, y: WY, width: WW / 2, height: WH, fill: "#FF8FB1", stroke: INK, "stroke-width": 8 }, q[0]);
      el("rect", { x: q[2] > 0 ? 18 : -WW / 2 + 18, y: WY + 34, width: WW / 2 - 36, height: WH / 2 - 60, rx: 10, fill: "none", stroke: "#E0679A", "stroke-width": 8 }, q[0]);
      el("circle", { cx: q[2] * (WW / 2 - 18), cy: WY + WH / 2, r: 9, fill: "#fff", stroke: INK, "stroke-width": 5 }, q[0]);
    });
    el("path", { d: "M150 1040V1096M286 1040V1096", stroke: INK, "stroke-width": 18, "stroke-linecap": "round" }, o);
    el("rect", { x: 118, y: 1010, width: 200, height: 32, rx: 9, fill: "#fff", stroke: INK, "stroke-width": 8 }, o);
    el("rect", { x: 84, y: 1216, width: 76, height: 76, rx: 14, fill: "#fff", stroke: INK, "stroke-width": 8 }, o);
    [110, 134].forEach(function(x) {
      el("circle", { cx: x, cy: 1254, r: 6, fill: INK }, o);
    });
    el("rect", { x: 300, y: Y - 170, width: 52, height: G - Y + 180, rx: 20, fill: "#8C78D0", stroke: INK, "stroke-width": 8 }, o);
    el("path", { d: "M350 " + (Y + 6) + "q-14 -66 40 -66h110q46 4 30 66Z", fill: "#fff", stroke: INK, "stroke-width": 8, "stroke-linejoin": "round" }, o);
    var bed2 = el("g", { opacity: 0 }, o);
    root.CH2_BED(bed2, Y, G);
    var shade = el("rect", { x: -400, y: -400, width: 1900, height: 2900, fill: "#1B2370", opacity: 0.5 }, o), beam = el("path", { d: "M" + (wx - 110) + " " + (wy + 60) + "L" + (wx + 60) + " " + (wy + 160) + "L420 " + (G + 330) + "H-60Z", fill: "#fff", opacity: 0 }, o);
    var peek = el("g", { opacity: 0 }, o);
    el("circle", { cx: X0 + 122, cy: WY + 270, r: 46, fill: "#FFD9EA", stroke: INK, "stroke-width": 8 }, peek);
    el("circle", { cx: X0 + 104, cy: WY + 266, r: 7, fill: INK }, peek);
    el("circle", { cx: X0 + 128, cy: WY + 266, r: 7, fill: INK }, peek);
    el("path", { d: "M" + (X0 + 106) + " " + (WY + 288) + "q10 8 20 0", stroke: INK, "stroke-width": 6, fill: "none" }, peek);
    el("path", { d: "M" + (X0 + 80) + " " + (WY + 244) + "q34 -58 82 -8l30 22l-12 14Z", fill: "#FF6FA3", stroke: INK, "stroke-width": 7, "stroke-linejoin": "round" }, peek);
    var arm = el("g", { opacity: 0 }, o);
    el("path", { d: "M" + (X0 + 112) + " " + (WY + 350) + "L" + (X0 - 40) + " " + (WY + 380), stroke: INK, "stroke-width": 34, "stroke-linecap": "round" }, arm);
    el("path", { d: "M" + (X0 + 112) + " " + (WY + 350) + "L" + (X0 - 40) + " " + (WY + 380) + "l-34 6", stroke: "#FFD9EA", "stroke-width": 19, "stroke-linecap": "round", fill: "none" }, arm);
    var LX = 430;
    el("path", { d: "M" + LX + " -400V420", stroke: INK, "stroke-width": 9 }, o);
    el("path", { d: "M" + (LX - 66) + " 470Q" + (LX - 54) + " 412 " + LX + " 412Q" + (LX + 54) + " 412 " + (LX + 66) + " 470Z", fill: "#FF8FB1", stroke: INK, "stroke-width": 8, "stroke-linejoin": "round" }, o);
    var c0 = el("path", { fill: "none", stroke: INK, "stroke-width": 46, "stroke-linecap": "round", opacity: 0 }, o), c1 = el("path", { fill: "none", stroke: "#FF6FA3", "stroke-width": 32, "stroke-linecap": "round", opacity: 0 }, o);
    var B = [[285, V, "PHONE"], [775, TEAL, "ARI"]].map(function(q) {
      var g = el("g", {}, o), w = 270;
      el("rect", { x: w / 2, y: 26, width: 20, height: 62, rx: 8, fill: "#fff", stroke: INK, "stroke-width": 7 }, g);
      el("rect", { x: -w / 2, y: 0, width: w, height: 114, rx: 24, fill: INK, stroke: "#fff", "stroke-width": 8 }, g);
      var bar = el("rect", { x: -w / 2 + 14, y: 14, height: 86, rx: 13, fill: q[1] }, g), t = [];
      for (var i2 = 0; i2 <= 100; i2++) t.push(null);
      txt(g, 0, 152, 34, "#fff", q[2], { stroke: INK, "stroke-width": 8, "paint-order": "stroke", "stroke-linejoin": "round" });
      return { g, bar, t, x: q[0], c: q[1], w };
    });
    var ck = s.clock.map(function(q) {
      var g = el("g", { opacity: 0 }, o);
      el("rect", { x: 456, y: 238, width: 148, height: 62, rx: 14, fill: INK, stroke: "#fff", "stroke-width": 5 }, g);
      txt(g, 530, 283, 40, "#fff", q[1]);
      return g;
    });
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
        var t = Math.max(0, f / FPS - 6e-4), d = Math.max(0, Math.min(1, (f - s.day[0]) / (s.day[1] - s.day[0])));
        put(nt, "nt", { opacity: n1((1 - d) * 20) / 20 }, t);
        put(sun, "sun", { transform: "translate(" + (wx + 34) + " " + n1(wy + 210 - 270 * d) + ")" }, t);
        put(shade, "sh", { opacity: Math.round(50 * (1 - d)) / 100 }, t);
        put(beam, "bm", { opacity: Math.round(34 * Math.max(0, d * 2 - 1)) / 100 }, t);
        var op = key(s.doors, f, 1), sc = Math.max(0.12, 1 - 0.88 * op);
        put(dl, "dl", { transform: "translate(" + X0 + " 0) scale(" + sc.toFixed(3) + " 1)" }, t);
        put(dr, "dr", { transform: "translate(" + (X0 + WW) + " 0) scale(" + sc.toFixed(3) + " 1)" }, t);
        var pk = f >= s.peek[0] && f < s.peek[1];
        put(peek, "pk", { opacity: pk ? 1 : 0 }, t);
        put(arm, "am", { opacity: pk ? 1 : 0, transform: "translate(" + (pk ? n1(-8 * Math.abs(Math.sin((f - s.peek[0]) / 5))) : 0) + " 0)" }, t);
        var c = null;
        for (var i2 = 1; i2 < s.cloth.length; i2++) {
          var a = s.cloth[i2 - 1], b = s.cloth[i2];
          if (f >= a[0] && f < b[0] && a[1] != null) {
            var u = b[1] == null ? 0 : (f - a[0]) / Math.max(1, b[0] - a[0]);
            c = [a[1] + ((b[1] == null ? a[1] : b[1]) - a[1]) * u, a[2] + ((b[1] == null ? a[2] : b[2]) - a[2]) * u];
          }
        }
        var ce = s.cloth[s.cloth.length - 1][0], cl2 = s.cloth[s.cloth.length - 2], cy = 0;
        if (!c && f >= ce && f < ce + 14) {
          cy = 850 * Math.pow((f - ce) / 13, 2);
          c = [cl2[1] + 10, Math.min(1290, cl2[2] + cy)];
        }
        var ct = Math.min(1290, 430 + cy);
        if (c) {
          var dd = "M" + LX + " " + n1(ct) + "Q" + n1((LX + c[0]) / 2 + 16 * Math.sin(f / 5)) + " " + n1((ct + c[1]) / 2) + " " + n1(c[0]) + " " + n1(c[1]);
          put(c0, "c0", { opacity: 1, d: dd }, t);
          put(c1, "c1", { opacity: 1, d: dd }, t);
        } else {
          put(c0, "c0", { opacity: 0 }, t);
          put(c1, "c1", { opacity: 0 }, t);
        }
        put(bed2, "b2", { opacity: f >= s.down ? 1 : 0 }, t);
        B.forEach(function(q, w) {
          var v = Math.round(key(s.charge, f, w + 1)), z = f >= s.big[0] && f < s.big[1] ? 1 + 0.13 * Math.min(1, (f - s.big[0]) / 6, (s.big[1] - f) / 6) : 1, low = v <= 20, bl = low && f % 16 < 8;
          put(q.g, "bg" + w, { transform: "translate(" + q.x + " 212) scale(" + z.toFixed(2) + ")" }, t);
          put(q.bar, "bb" + w, { width: Math.max(6, n1((q.w - 28) * v / 100)), fill: low ? bl ? "#FF8CA0" : RED : q.c }, t);
          if (!q.t[v]) q.t[v] = txt(q.g, 0, 80, 66, "#fff", v + "%", { opacity: 0, stroke: INK, "stroke-width": 12, "paint-order": "stroke", "stroke-linejoin": "round" });
          if (q.on !== v) {
            if (q.on != null) tl.set(q.t[q.on], { opacity: 0 }, t);
            tl.set(q.t[v], { opacity: 1 }, t);
            q.on = v;
          }
        });
        var ci = 0;
        s.clock.forEach(function(q, i3) {
          if (f >= q[0]) ci = i3;
        });
        ck.forEach(function(e, i3) {
          put(e, "ck" + i3, { opacity: i3 === ci ? 1 : 0 }, t);
        });
      }
    });
    return { w: 1080, h: 1920 };
  });
})(window);
