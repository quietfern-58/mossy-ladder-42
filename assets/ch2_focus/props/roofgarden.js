(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", TEAL = "#2EE6D6", LIME = "#D4F25A", CORAL = "#FF7A6B", N = 0;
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
  root.CH2_TABLES = root.CH2_TABLES || function(g, G, xs) {
    xs.forEach(function(x, w) {
      var TOP = G - 230, c = w ? "#3FB6A8" : "#A9C93A";
      el("path", { d: "M" + (x - 130) + " " + (G + 6) + "L" + (x + 96) + " " + (TOP + 20) + "M" + (x + 130) + " " + (G + 6) + "L" + (x - 96) + " " + (TOP + 20), stroke: INK, "stroke-width": 26, "stroke-linecap": "round" }, g);
      el("path", { d: "M" + (x - 130) + " " + (G + 6) + "L" + (x + 96) + " " + (TOP + 20) + "M" + (x + 130) + " " + (G + 6) + "L" + (x - 96) + " " + (TOP + 20), stroke: "#E8F3EE", "stroke-width": 13, "stroke-linecap": "round" }, g);
      el("rect", { x: x - 180, y: TOP, width: 360, height: 34, rx: 12, fill: c, stroke: INK, "stroke-width": 8 }, g);
      el("path", { d: "M" + (x - 162) + " " + (TOP + 11) + "H" + (x + 162), stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round", opacity: 0.6 }, g);
    });
  };
  S.registerProp("ch2_focus/roofgarden", function(s, k) {
    var o = k.body, G = s.floor, i, id = "rfg" + N++, df = el("defs", {}, o);
    function grad(nm, st2) {
      var g = el("linearGradient", { id: id + nm, x1: 0, y1: 0, x2: 0, y2: 1 }, df);
      st2.forEach(function(c) {
        el("stop", { offset: c[0], "stop-color": c[1] }, g);
      });
      return "url(#" + id + nm + ")";
    }
    el("rect", { x: -400, y: -400, width: 1900, height: G + 300, fill: grad("n", [[0, "#0B3A44"], [0.6, "#1C6E6C"], [1, "#FF9C84"]]) }, o);
    var st = el("g", {}, o);
    for (i = 0; i < 44; i++) el("circle", { cx: -200 + i * 367 % 1500, cy: -200 + i * 191 % 900, r: 2 + i % 3, fill: "#fff", opacity: 0.7 }, st);
    el("circle", { cx: 910, cy: 690, r: 54, fill: "#EAFBFF" }, st);
    el("circle", { cx: 934, cy: 674, r: 46, fill: "#175C60" }, st);
    var day = el("g", { opacity: 0 }, o);
    el("rect", { x: -400, y: -400, width: 1900, height: G + 300, fill: grad("d", [[0, "#8EE3E0"], [0.6, "#C9F2E2"], [1, "#FFD9CC"]]) }, day);
    el("circle", { cx: 880, cy: 900, r: 110, fill: "#fff", opacity: 0.5 }, day);
    el("circle", { cx: 880, cy: 900, r: 74, fill: "#fff" }, day);
    for (i = 0; i < 15; i++) {
      var h = 120 + i * 83 % 170, x = -180 + i * 100;
      el("rect", { x, y: G - 200 - h, width: 94, height: h + 60, fill: i % 2 ? "#0F4A52" : "#125862" }, o);
      for (var a = 0; a < 3; a++) for (var b = 0; b < 4; b++) if ((a + b * 2 + i) % 3) el("rect", { x: x + 14 + a * 26, y: G - 184 - h + b * 40, width: 13, height: 20, rx: 2, fill: (a + b + i) % 4 ? "#FFC2B5" : LIME, opacity: 0.8 }, o);
    }
    el("path", { d: "M-400 " + (G - 210) + "H1500", stroke: INK, "stroke-width": 22 }, o);
    el("path", { d: "M-400 " + (G - 210) + "H1500", stroke: CORAL, "stroke-width": 11 }, o);
    for (i = 0; i < 20; i++) el("path", { d: "M" + (-200 + i * 80) + " " + (G - 210) + "V" + (G - 30), stroke: CORAL, "stroke-width": 8 }, o);
    [[-20, 1.15], [120, 0.8], [1090, 1.2], [960, 0.85]].forEach(function(p, q) {
      var g = el("g", { transform: "translate(" + p[0] + " " + (G + 4) + ") scale(" + p[1] + ")" }, o);
      for (var i2 = 0; i2 < 9; i2++) {
        var a2 = (i2 - 4) * 17, c = (i2 + q) % 2 ? "#2E9E6B" : "#4CC07F";
        el("path", { d: "M0 -90Q-46 -270 0 -430Q46 -270 0 -90Z", transform: "rotate(" + a2 + " 0 -90) scale(1 " + (1 - Math.abs(i2 - 4) * 0.09) + ")", fill: c, stroke: INK, "stroke-width": 6 }, g);
      }
      el("path", { d: "M-62 -112H62L46 0H-46Z", fill: CORAL, stroke: INK, "stroke-width": 8, "stroke-linejoin": "round" }, g);
    });
    el("rect", { x: -400, y: G, width: 1900, height: 900, fill: "#1E6A66" }, o);
    for (i = 0; i < 8; i++) el("path", { d: "M-400 " + (G + 4 + i * i * 9 + i * 14) + "H1500", stroke: "#15524F", "stroke-width": 8 }, o);
    var dayf = el("rect", { x: -400, y: G, width: 1900, height: 900, fill: "#CFF3E4", opacity: 0 }, o);
    el("path", { d: "M-50 640Q250 760 540 640Q830 760 1130 640", stroke: INK, "stroke-width": 7, fill: "none" }, o);
    var bulbs = [];
    for (i = 0; i < 12; i++) {
      var u = (i % 6 + 0.5) / 6, xx = (i < 6 ? -50 : 540) + 590 * u, yy = 640 + 240 * u * (1 - u);
      bulbs.push(el("circle", { cx: xx, cy: yy + 18, r: 14, fill: i % 2 ? "#FF9CC6" : "#fff", stroke: INK, "stroke-width": 5 }, o));
    }
    el("path", { d: "M200 600V" + G + "M880 600V" + G, stroke: INK, "stroke-width": 26 }, o);
    el("path", { d: "M200 600V" + G + "M880 600V" + G, stroke: "#7FA6A2", "stroke-width": 12 }, o);
    el("rect", { x: 130, y: 236, width: 820, height: 372, rx: 32, fill: "#0C2E36", stroke: "#fff", "stroke-width": 11 }, o);
    el("rect", { x: 370, y: 196, width: 340, height: 84, rx: 22, fill: "#fff", stroke: INK, "stroke-width": 7 }, o);
    txt(o, 540, 256, 52, INK, "MEMORY");
    var L = [[], []];
    ["JUNO", "ARI"].forEach(function(nm, w) {
      var y = 366 + w * 146;
      txt(o, 214, y + 16, 44, w ? TEAL : LIME, nm);
      for (var i2 = 0; i2 < 10; i2++) {
        var x2 = 318 + i2 * 62;
        el("circle", { cx: x2, cy: y, r: 25, fill: "#1A4750", stroke: INK, "stroke-width": 7 }, o);
        var on = el("g", { opacity: 0 }, o);
        el("circle", { cx: x2, cy: y, r: 40, fill: w ? TEAL : LIME, opacity: 0.3 }, on);
        el("circle", { cx: x2, cy: y, r: 23, fill: w ? TEAL : LIME, stroke: "#fff", "stroke-width": 5 }, on);
        L[w].push(on);
      }
    });
    var dark = el("rect", { x: -400, y: -400, width: 1900, height: 2900, fill: "#041418", opacity: 0 }, o), moon = el("rect", { x: -400, y: -400, width: 1900, height: 2900, fill: "#2C5BD0", opacity: 0 }, o);
    var bd = el("g", { opacity: 0 }, o);
    root.CH2_TABLES(bd, G, s.tables);
    var hp = el("g", { opacity: 0 }, o);
    for (i = 0; i < 34; i++) {
      var px = 250 + i * 97 % 420, py = G + 34 - i % 5 * 17 - (Math.abs(px - 460) < 120 ? 14 : 0);
      el("path", { d: "M" + (px - 62) + " " + py + "l22 -20h92l-10 20Z", transform: "rotate(" + (i * 37 % 26 - 13) + " " + px + " " + py + ")", fill: i % 4 ? "#fff" : "#E4F5F1", stroke: INK, "stroke-width": 5, "stroke-linejoin": "round" }, hp);
    }
    var lx = 176, ly = 836;
    el("path", { d: "M" + (lx - 40) + " " + G + "V" + (ly - 170) + "Q" + (lx - 40) + " " + (ly - 200) + " " + lx + " " + (ly - 200) + "V" + (ly - 130), fill: "none", stroke: INK, "stroke-width": 18, "stroke-linecap": "round" }, o);
    var gl2 = el("circle", { cx: lx, cy: ly, r: 330, fill: "#F4FFD0", opacity: 0.12 }, o), gl = el("circle", { cx: lx, cy: ly, r: 190, fill: "#F4FFD0", opacity: 0.25 }, o);
    el("path", { d: "M" + (lx - 46) + " " + (ly - 88) + "L" + lx + " " + (ly - 134) + "L" + (lx + 46) + " " + (ly - 88) + "Z", fill: CORAL, stroke: INK, "stroke-width": 8, "stroke-linejoin": "round" }, o);
    el("rect", { x: lx - 58, y: ly - 88, width: 116, height: 176, rx: 20, fill: "#103A40", stroke: INK, "stroke-width": 9 }, o);
    var lq = el("rect", { x: lx - 48, width: 96, rx: 12, fill: "#EDFFB0" }, o);
    el("rect", { x: lx - 70, y: ly + 82, width: 140, height: 26, rx: 9, fill: CORAL, stroke: INK, "stroke-width": 8 }, o);
    el("rect", { x: lx - 62, y: ly + 114, width: 124, height: 40, rx: 11, fill: INK }, o);
    txt(o, lx, ly + 144, 30, "#fff", "FOCUS");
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
        put(day, "day", { opacity: n1(d * 20) / 20 }, t);
        put(dayf, "dyf", { opacity: n1(d * 14) / 20 }, t);
        put(st, "st", { opacity: n1((1 - d) * 10) / 10 }, t);
        var lv = key(s.light, f, 1), jit = lv > 0.02 ? 0.03 * Math.sin(f / 3) : 0, hh = Math.max(3, 158 * lv);
        put(lq, "lq", { y: n1(ly + 80 - hh), height: n1(hh), opacity: lv > 0.01 ? 1 : 0 }, t);
        put(gl, "gl", { r: n1(70 + 150 * lv), opacity: lv > 0.01 ? Math.round((0.16 + 0.22 * lv + jit) * 50) / 50 : 0 }, t);
        put(gl2, "g2", { r: n1(90 + 330 * lv), opacity: lv > 0.01 ? 0.13 : 0 }, t);
        var out = f >= s.out[0] && f < s.out[1], m = f >= s.moon[0] && f < s.moon[1] ? Math.min(1, (f - s.moon[0]) / 8, (s.moon[1] - f) / 12) : 0;
        put(dark, "dk", { opacity: out ? 0.86 : Math.round(24 * (1 - lv) * (1 - d)) / 100 }, t);
        put(moon, "mn", { opacity: Math.round(24 * m) / 100 }, t);
        bulbs.forEach(function(b2, i2) {
          put(b2, "b" + i2, { opacity: out || m > 0 ? 0.35 : 1 }, t);
        });
        var c = s.lamps[0];
        s.lamps.forEach(function(q) {
          if (f >= q[0]) c = q;
        });
        L.forEach(function(a2, w) {
          a2.forEach(function(e, i2) {
            var on = i2 < c[w + 1];
            if (w === 0 && i2 === 2 && f >= s.flick[0] && f < s.flick[1]) on = f % 6 < 3;
            put(e, "l" + w + i2, { opacity: on ? 1 : 0 }, t);
          });
        });
        put(bd, "bd", { opacity: f >= s.down ? 1 : 0 }, t);
        put(hp, "hp", { opacity: f >= s.heap + 14 ? 1 : 0 }, t);
      }
    });
    return { w: 1080, h: 1920 };
  });
})(window);
