(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", TEAL = "#2EE6D6", BLUE = "#2F62D9";
  function n1(v) {
    return Math.round(v * 10) / 10;
  }
  S.registerProp("ch2_focus/plandesk", function(s, k) {
    var o = k.body, G = s.floor, TOP = G - 240, i;
    s.desk.forEach(function(x, w) {
      var c = w ? "#7FC9B4" : "#8FA8F0", d = w ? "#5FAE98" : "#6F8AE0";
      [-150, 130].forEach(function(q) {
        el("rect", { x: x + q, y: TOP + 20, width: 22, height: 220, fill: d, stroke: INK, "stroke-width": 6 }, o);
      });
      el("rect", { x: x - 140, y: TOP + 24, width: 282, height: 92, fill: c, stroke: INK, "stroke-width": 6 }, o);
      el("rect", { x: x - 60, y: TOP + 46, width: 120, height: 46, rx: 8, fill: d, stroke: INK, "stroke-width": 5 }, o);
      el("circle", { cx: x, cy: TOP + 70, r: 8, fill: "#fff", stroke: INK, "stroke-width": 4 }, o);
      el("rect", { x: x - 176, y: TOP, width: 352, height: 28, rx: 9, fill: "#fff", stroke: INK, "stroke-width": 7 }, o);
    });
    function sheetG(g, kind) {
      el("rect", { x: -46, y: -60, width: 92, height: 120, rx: 4, fill: kind === "blue" ? BLUE : "#fff", stroke: INK, "stroke-width": 6 }, g);
      if (kind === "line" || kind === "crease") el("path", { d: "M-32 -30L-6 -10L-16 4L30 26", stroke: "#33415C", "stroke-width": 7, fill: "none", "stroke-linecap": "round" }, g);
      if (kind === "crease") el("path", { d: "M-46 -20L10 10L46 -34M10 10L-8 60", stroke: "#B9C2D6", "stroke-width": 5, fill: "none" }, g);
      if (kind === "text" || kind === "stain") el("path", { d: "M-30 -40H30M-30 -20H24M-30 0H32M-30 20H12M-30 40H26", stroke: "#33415C", "stroke-width": 6, "stroke-linecap": "round" }, g);
      if (kind === "stain") el("circle", { cx: 8, cy: 6, r: 28, fill: "none", stroke: "#A8705A", "stroke-width": 9, opacity: 0.85 }, g);
      if (kind === "blue") el("path", { d: "M-30 -30H20V10H-10V36", stroke: "#fff", "stroke-width": 6, fill: "none" }, g);
      if (kind === "final") el("path", { d: "M-30 -40H30M-30 -20H24M-30 0H32M-30 20H12", stroke: "#33415C", "stroke-width": 6, "stroke-linecap": "round" }, g);
    }
    var trays = s.desk.map(function(x, w) {
      var tx = x + (w ? 118 : -118), a2 = [];
      for (var i2 = 0; i2 < 12; i2++) a2.push(el("rect", { x: tx - 44, y: TOP - 14 - i2 * 7, width: 88, height: 8, fill: "#fff", stroke: INK, "stroke-width": 3 }, o));
      el("path", { d: "M" + (tx - 54) + " " + (TOP - 34) + "V" + (TOP - 3) + "H" + (tx + 54) + "V" + (TOP - 34), fill: "none", stroke: "#FF6B8E", "stroke-width": 11, "stroke-linecap": "round", "stroke-linejoin": "round" }, o);
      return a2;
    });
    var px = s.desk[1] - 122, pile = s.pile.map(function(f, i2) {
      var g = el("g", { opacity: 0 }, o), dx = i2 * 23 % 17 - 8;
      el("path", { d: "M" + (px - 56 + dx) + " " + (TOP - 4 - i2 * 21) + "q28 -9 56 -3t56 -2v-15q-28 -7 -56 0t-56 3Z", fill: i2 === 3 ? "#E9CDBF" : "#fff", stroke: INK, "stroke-width": 5, "stroke-linejoin": "round" }, g);
      el("path", { d: "M" + (px - 36 + dx) + " " + (TOP - 14 - i2 * 21) + "h" + (50 + i2 * 17 % 24), stroke: "#33415C", "stroke-width": 4 }, g);
      return g;
    });
    var work = s.work.map(function(q) {
      var g = el("g", { opacity: 0 }, o);
      el("path", { d: "M" + (q[2] - 70) + " " + (TOP - 2) + "l16 -34h108l16 34Z", fill: "#fff", stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, g);
      var l = el("path", { d: q[5] === "crooked" ? "M" + (q[2] - 46) + " " + (TOP - 24) + "l30 14l-8 6l44 -8l20 -10l10 12" : "M" + (q[2] - 44) + " " + (TOP - 26) + "h84M" + (q[2] - 50) + " " + (TOP - 17) + "h92M" + (q[2] - 56) + " " + (TOP - 9) + "h70", pathLength: 100, "stroke-dasharray": "100 100", "stroke-dashoffset": 100, stroke: q[5] === "crooked" ? "#0B1020" : "#33415C", "stroke-width": q[5] === "crooked" ? 10 : 6, fill: "none", "stroke-linecap": "round", opacity: 0 }, g);
      return { g, l };
    });
    var pages = s.pages.map(function(p) {
      var g = el("g", { opacity: 0 }, o);
      if (p.kind === "ball") el("path", { d: "M-34 6L-26 -24L2 -34L30 -20L36 10L14 34L-18 30ZM-26 -24L6 4L30 -20M6 4L-18 30", fill: "#fff", stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, g);
      else if (p.kind === "drawer") {
        el("path", { d: "M-64 -20H64L50 34H-50Z", fill: "#6F8AE0", stroke: INK, "stroke-width": 7 }, g);
        el("circle", { cx: 0, cy: 8, r: 8, fill: "#fff", stroke: INK, "stroke-width": 4 }, g);
      } else if (p.kind === "bin") {
        el("path", { d: "M-46 -60H46L36 60H-36Z", fill: "#FF9CC6", stroke: INK, "stroke-width": 7 }, g);
        el("path", { d: "M-20 -50L-14 50M0 -50V50M20 -50L14 50", stroke: "#C95F86", "stroke-width": 6 }, g);
      } else if (p.kind === "cup") el("path", { d: "M-22 -28H22L16 28H-16ZM22 -14q22 0 18 22q-4 12 -20 10", fill: "#fff", stroke: INK, "stroke-width": 7 }, g);
      else if (p.kind === "splash") el("path", { d: "M-40 10Q-30 -20 -10 -6Q0 -34 14 -8Q36 -22 40 10Q0 26 -40 10Z", fill: "#A8705A", stroke: INK, "stroke-width": 5 }, g);
      else sheetG(g, p.kind);
      return g;
    });
    var rl = el("g", { opacity: 0 }, o), ft = el("path", { fill: "none", stroke: INK, "stroke-width": 36, "stroke-linecap": "round" }, rl), ft2 = el("path", { fill: "none", stroke: "#fff", "stroke-width": 22, "stroke-linecap": "round" }, rl);
    el("rect", { x: -190, y: -124, width: 380, height: 124, rx: 20, fill: BLUE, stroke: INK, "stroke-width": 8 }, rl);
    el("path", { d: "M-170 -92H130M-170 -62H150M-170 -32H120M-90 -120V-4M0 -120V-4M90 -120V-4", stroke: "#7FA2F2", "stroke-width": 4 }, rl);
    el("ellipse", { cx: -190, cy: -62, rx: 34, ry: 62, fill: "#1C3F9E", stroke: INK, "stroke-width": 8 }, rl);
    el("path", { d: "M-190 -62q14 -20 0 -34q-22 6 -18 38q8 30 26 16", fill: "none", stroke: "#fff", "stroke-width": 5 }, rl);
    var bump = el("path", { fill: BLUE, stroke: INK, "stroke-width": 8 }, rl);
    var sp = el("g", { "stroke-linecap": "round", "stroke-linejoin": "round" }, o), sl = el("path", { fill: "none", stroke: INK, "stroke-width": 11 }, sp);
    el("path", { d: "M8 -112L-34 -56H-8L-16 -14L34 -72H6Z", fill: TEAL, stroke: INK, "stroke-width": 8 }, sp);
    [-8, 12].forEach(function(x) {
      el("circle", { cx: x, cy: -62, r: 5.5, fill: INK }, sp);
    });
    var glow = el("g", { stroke: TEAL, "stroke-width": 7 }, sp);
    for (i = 0; i < 6; i++) {
      var a = i * Math.PI / 3;
      el("path", { d: "M" + n1(62 * Math.cos(a)) + " " + n1(-64 + 62 * Math.sin(a)) + "L" + n1(78 * Math.cos(a)) + " " + n1(-64 + 78 * Math.sin(a)) }, glow);
    }
    var tg = el("g", {}, sp);
    el("rect", { x: -46, y: -170, width: 92, height: 40, rx: 12, fill: INK }, tg);
    var tt = el("text", { x: 0, y: -140, "font-size": 30, "font-weight": 800, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill: "#fff" }, tg);
    tt.textContent = "START";
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      var last = {};
      function put(nn, id2, attr, t2) {
        var str = JSON.stringify(attr);
        if (last[id2] === str) return;
        last[id2] = str;
        var u = {}, at = {};
        for (var q in attr) if (q === "opacity") u.opacity = attr[q];
        else at[q] = attr[q];
        u.attr = at;
        tl.set(nn, u, t2);
      }
      for (var f = 0; f < T.totalFrames; f++) {
        var t = Math.max(0, f / FPS - 6e-4), tr = s.tray[0];
        s.tray.forEach(function(q) {
          if (f >= q[0]) tr = q;
        });
        trays.forEach(function(a3, w) {
          a3.forEach(function(e, i3) {
            put(e, "tr" + w + i3, { opacity: i3 < tr[w + 1] ? 1 : 0 }, t);
          });
        });
        pile.forEach(function(g, i3) {
          var u = f - s.pile[i3];
          put(g, "pl" + i3, u >= 0 ? { opacity: 1, transform: "translate(0 " + (u < 4 ? -(4 - u) * 9 : 0) + ")" } : { opacity: 0 }, t);
        });
        work.forEach(function(w, i3) {
          var q = s.work[i3], on2 = f >= q[0] && f < q[1], u = Math.max(0, Math.min(1, (f - q[3]) / Math.max(1, q[4] - q[3])));
          put(w.g, "w" + i3, { opacity: on2 ? 1 : 0 }, t);
          put(w.l, "wl" + i3, { opacity: u > 0 ? 1 : 0, "stroke-dashoffset": n1(100 - 100 * u) }, t);
        });
        s.pages.forEach(function(p, i3) {
          var q = p.k[f - p.f0];
          put(pages[i3], "pg" + i3, q ? { opacity: 1, transform: "translate(" + q[0] + " " + q[1] + ") rotate(" + q[2] + ") scale(" + q[3] + ")" } : { opacity: 0 }, t);
        });
        var on = f >= s.roll[0] && f < s.roll[1], ro = f - s.roll[0], w1 = Math.sin(f * 0.75), w2 = Math.sin(f * 0.75 + 2);
        put(rl, "rl", { opacity: on ? 1 : 0, transform: "translate(" + n1(s.roll[2] + 14 * Math.sin(f / 6)) + " " + (G + 70) + ") rotate(" + n1(3 * Math.sin(f / 5)) + " 0 -60)" }, t);
        if (on) {
          var d = "M180 -84L" + n1(262 + 8 * w1) + " " + n1(-92 + 26 * w1) + "l12 -22M180 -44L" + n1(262 + 8 * w2) + " " + n1(-40 + 26 * w2) + "l12 -22";
          put(ft, "ft", { d }, t);
          put(ft2, "ft2", { d }, t);
          put(bump, "bp", { d: "M-90 -122q34 " + n1(-22 - 20 * w1) + " 70 0M20 -122q34 " + n1(-22 - 20 * w2) + " 70 0" }, t);
        }
        var a2 = s.spark[0], b = null;
        for (var i2 = 0; i2 < s.spark.length; i2++) {
          if (s.spark[i2][0] <= f) a2 = s.spark[i2];
          else {
            b = s.spark[i2];
            break;
          }
        }
        var u2 = b ? (f - a2[0]) / Math.max(1, b[0] - a2[0]) : 0, far = b ? Math.abs(b[1] - a2[1]) + Math.abs(b[2] - a2[2]) : 0, X = a2[1] + (b ? (b[1] - a2[1]) * u2 : 0), Y = a2[2] + (b ? (b[2] - a2[2]) * u2 : 0) - (far > 60 ? 4 * u2 * (1 - u2) * (b[4] || 90) : Math.abs(Math.sin(f / 6)) * 9), m = a2[3];
        put(sp, "sp", { transform: "translate(" + n1(X) + " " + n1(Y) + ") rotate(" + n1(m === "kick" ? 22 * (a2[4] || 1) : 5 * Math.sin(f / 5)) + ")" }, t);
        var kd = a2[4] || 1;
        put(sl, "sl", { d: m === "kick" ? "M-8 -22L" + -6 * kd + " 0M8 -22L" + 56 * kd + " -20" : far > 60 ? "M-8 -22L-24 -4M8 -22L26 -10" : "M-8 -22L-10 0M10 -22L12 0" }, t);
        put(tg, "tg", { opacity: s.tags.some(function(q) {
          return f >= q[0] && f < q[1];
        }) ? 1 : 0 }, t);
        put(glow, "gl", { opacity: f % 14 < 9 ? 1 : 0.25 }, t);
      }
    });
    return { w: 1080, h: 1920 };
  });
})(window);
