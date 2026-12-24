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
  function step(ks, f) {
    var i = 0;
    ks.forEach(function(q, k) {
      if (f >= q[0]) i = k;
    });
    return i;
  }
  function txt(g, x, y, size, fill, str, extra) {
    var a = { x, y, "font-size": size, "font-weight": 800, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill };
    for (var q in extra || {}) a[q] = extra[q];
    var t = el("text", a, g);
    t.textContent = str;
    return t;
  }
  root.CH2_LAUGH = root.CH2_LAUGH || function(g, x, y, r) {
    var h = el("g", { transform: "translate(" + x + " " + y + ") scale(" + r / 50 + ")" }, g);
    el("circle", { r: 50, fill: "#FF5FA8", stroke: INK, "stroke-width": 7 }, h);
    el("path", { d: "M-32 -8L-20 -20L-8 -8M8 -8L20 -20L32 -8", fill: "none", stroke: INK, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, h);
    el("path", { d: "M-28 8H28Q24 38 0 38Q-24 38 -28 8Z", fill: "#fff", stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, h);
    return h;
  };
  S.registerProp("ch2_focus/cinema", function(s, k) {
    var o = k.body, G = s.floor, i, id = "cin" + N++, df = el("defs", {}, o), g0 = el("linearGradient", { id, x1: 0, y1: 0, x2: 1, y2: 0 }, df);
    [[0, "#A3123F"], [0.5, "#E0315F"], [1, "#A3123F"]].forEach(function(c) {
      el("stop", { offset: c[0], "stop-color": c[1] }, g0);
    });
    el("rect", { x: -400, y: -400, width: 1900, height: G + 400, fill: "#7C0D33" }, o);
    for (i = 0; i < 24; i++) el("rect", { x: -330 + i * 74, y: -400, width: 72, height: G + 396, fill: "url(#" + id + ")" }, o);
    for (i = 0; i < 9; i++) el("path", { d: "M" + (-200 + i * 170) + " 40v70q85 90 170 0v-70Z", fill: "#C41E50", stroke: INK, "stroke-width": 7 }, o);
    el("rect", { x: -400, y: G - 34, width: 1900, height: 40, fill: "#4A0A2A" }, o);
    el("rect", { x: -400, y: G, width: 1900, height: 900, fill: "#3B1B5E" }, o);
    for (i = 0; i < 40; i++) el("path", { d: "M" + (-180 + i * 211 % 1500) + " " + (G + 60 + i % 5 * 74) + "l16 -16l16 16l-16 16Z", fill: i % 2 ? "#5B2C8C" : "#2AA7A0", opacity: 0.8 }, o);
    var w = s.sw, glow = el("circle", { cx: w.x, cy: w.y, r: 96, fill: "#FF3B5C", opacity: 0.25 }, o), rays = el("g", { stroke: "#fff", "stroke-width": 8, "stroke-linecap": "round", opacity: 0 }, o);
    for (i = 0; i < 10; i++) {
      var a = i * Math.PI / 5;
      el("path", { d: "M" + n1(w.x + 74 * Math.cos(a)) + " " + n1(w.y + 74 * Math.sin(a)) + "L" + n1(w.x + 104 * Math.cos(a)) + " " + n1(w.y + 104 * Math.sin(a)) }, rays);
    }
    el("rect", { x: w.x - 44, y: w.y - 58, width: 88, height: 116, rx: 16, fill: "#fff", stroke: INK, "stroke-width": 8 }, o);
    var sb = el("circle", { cx: w.x, cy: w.y - 6, r: 30, fill: "#FF3B5C", stroke: INK, "stroke-width": 7 }, o);
    txt(o, w.x, w.y + 48, 27, INK, "OFF");
    var B = [296, 236, 610, 372], cx = B[0] + B[2] / 2, cy = B[1] + B[3] / 2;
    el("rect", { x: B[0] - 26, y: B[1] - 26, width: B[2] + 52, height: B[3] + 52, rx: 26, fill: INK, stroke: "#fff", "stroke-width": 8 }, o);
    el("rect", { x: B[0], y: B[1], width: B[2], height: B[3], rx: 12, fill: "#10172E" }, o);
    var pic = el("g", {}, o);
    el("rect", { x: B[0], y: B[1], width: B[2], height: B[3], rx: 12, fill: "#D9F7FF" }, pic);
    el("circle", { cx: B[0] + 190, cy, r: 140, fill: "#fff", stroke: INK, "stroke-width": 9 }, pic);
    var ring = el("circle", { cx: B[0] + 190, cy, r: 122, fill: "none", stroke: "#7B5CFF", "stroke-width": 20, transform: "rotate(-90 " + (B[0] + 190) + " " + cy + ")", pathLength: 100, "stroke-dasharray": "100 100" }, pic);
    var dg = s.digit.map(function(q) {
      return txt(pic, B[0] + 190, cy + 66, 186, INK, q[1], { opacity: 0 });
    }), eps = s.ep.map(function(q) {
      return txt(pic, B[0] + 462, cy - 14, 88, "#7B5CFF", "EP " + q[1], { opacity: 0, stroke: INK, "stroke-width": 8, "paint-order": "stroke" });
    });
    el("path", { d: "M" + (B[0] + 420) + " " + (cy + 42) + "l84 48l-84 48Z", fill: "#FF5FA8", stroke: INK, "stroke-width": 8, "stroke-linejoin": "round" }, pic);
    var idle = root.CH2_LAUGH(el("g", {}, pic), B[0] + 190, cy, 84);
    var fc = el("g", { opacity: 0 }, o);
    el("rect", { x: B[0], y: B[1], width: B[2], height: B[3], rx: 12, fill: "#FFD3E6" }, fc);
    var ff = root.CH2_LAUGH(fc, 0, 0, 50);
    var dot = el("rect", { fill: "#fff", rx: 6, opacity: 0 }, o);
    el("rect", { x: cx - 120, y: 652, width: 240, height: 96, rx: 18, fill: INK, stroke: "#fff", "stroke-width": 7 }, o);
    var ck = s.clock.map(function(q) {
      return txt(o, cx, 721, 62, TEAL, q[1], { opacity: 0 });
    });
    var dx = 862, dw = 138, dt = G - 560;
    el("rect", { x: dx - 16, y: dt - 16, width: dw + 32, height: 576, rx: 10, fill: INK }, o);
    var gap = el("rect", { x: dx, y: dt, width: dw, height: 560, fill: "#CFFFF8" }, o), leaf = el("g", {}, o);
    el("rect", { x: 0, y: dt, width: dw, height: 560, fill: "#1BB8A8", stroke: INK, "stroke-width": 7 }, leaf);
    el("rect", { x: 26, y: dt + 60, width: dw - 52, height: 170, rx: 8, fill: "#8FF5EA", stroke: INK, "stroke-width": 6 }, leaf);
    el("circle", { cx: 24, cy: dt + 318, r: 13, fill: "#fff", stroke: INK, "stroke-width": 6 }, leaf);
    el("rect", { x: dx - 6, y: dt - 104, width: dw + 12, height: 72, rx: 12, fill: "#0F3D3A", stroke: "#fff", "stroke-width": 7 }, o);
    txt(o, dx + dw / 2, dt - 48, 54, "#7DFFEF", "EXIT");
    el("rect", { x: 560, y: G + 2, width: 300, height: 34, rx: 16, fill: "#22284A", stroke: INK, "stroke-width": 8 }, o);
    var cp = el("clipPath", { id: id + "c" }, df);
    el("rect", { x: 566, y: G + 6, width: 288, height: 26, rx: 12 }, cp);
    var sg = el("g", { "clip-path": "url(#" + id + "c)" }, o), sm = el("g", {}, sg);
    for (i = -2; i < 12; i++) el("path", { d: "M" + (560 + i * 50) + " " + (G + 34) + "l18 -14l-18 -14", fill: "none", stroke: "#7B5CFF", "stroke-width": 8, transform: "rotate(180 " + (569 + i * 50) + " " + (G + 20) + ")" }, sm);
    el("path", { d: "M650 " + G + "V" + (G - 70) + "M770 " + G + "V" + (G - 70), stroke: INK, "stroke-width": 26 }, o);
    el("path", { d: "M744 " + (G - 96) + "L768 " + (G - 420) + "Q772 " + (G - 456) + " 806 " + (G - 452) + "Q836 " + (G - 448) + " 832 " + (G - 410) + "L806 " + (G - 76) + "Z", fill: "#7B5CFF", stroke: INK, "stroke-width": 9, "stroke-linejoin": "round" }, o);
    el("rect", { x: 612, y: G - 130, width: 190, height: 66, rx: 26, fill: "#9A82FF", stroke: INK, "stroke-width": 9 }, o);
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      var last = {};
      function put(nn, id2, attr, t2) {
        var str = JSON.stringify(attr);
        if (last[id2] === str) return;
        last[id2] = str;
        var u2 = {}, b = {};
        for (var q in attr) if (q === "opacity") u2.opacity = attr[q];
        else b[q] = attr[q];
        u2.attr = b;
        tl.set(nn, u2, t2);
      }
      for (var f = 0; f < T.totalFrames; f++) {
        var t = Math.max(0, f / FPS - 6e-4), on = f < s.off, di = step(s.digit, f), ei = step(s.ep, f), ci = step(s.clock, f), fa = f >= s.face[0] && f < s.face[1];
        dg.forEach(function(e, i2) {
          put(e, "d" + i2, { opacity: i2 === di ? 1 : 0 }, t);
        });
        eps.forEach(function(e, i2) {
          put(e, "e" + i2, { opacity: i2 === ei ? 1 : 0 }, t);
        });
        ck.forEach(function(e, i2) {
          put(e, "c" + i2, { opacity: i2 === ci ? 1 : 0 }, t);
        });
        var d0 = s.digit[di][0], d1 = (s.digit[di + 1] || [d0 + 30])[0], u = s.digit[di][1] ? Math.max(0, 1 - (f - d0) / Math.max(1, d1 - d0)) : 0;
        put(idle, "id", { opacity: s.digit[di][1] ? 0 : 1 }, t);
        put(ring, "rg", { "stroke-dasharray": n1(100 * u) + " 100" }, t);
        put(pic, "pc", { opacity: on ? 1 : 0 }, t);
        put(fc, "fc", { opacity: fa ? 1 : 0 }, t);
        if (fa) put(ff, "ff", { transform: "translate(" + n1(cx + 26 * Math.sin(f / 6)) + " " + n1(cy + 10 - Math.abs(Math.sin(f / 3)) * 26) + ") scale(2.9)" }, t);
        var v = f - s.off;
        put(dot, "dt", v >= 0 && v < 26 ? (function() {
          var hh = Math.max(12, B[3] * (1 - v / 5)), ww = v < 5 ? B[2] : Math.max(12, B[2] * (1 - (v - 5) / 9));
          return { opacity: 1, x: n1(cx - ww / 2), y: n1(cy - hh / 2), width: n1(ww), height: n1(hh) };
        })() : { opacity: 0 }, t);
        var pu = s.pulse.some(function(q) {
          return f >= q[0] && f < q[1];
        }) && on;
        put(glow, "gl", { r: n1(pu ? 110 + 24 * Math.sin(f / 3) : 78), opacity: on ? pu ? 0.45 : 0.22 : 0 }, t);
        put(rays, "ry", { opacity: pu && f % 10 < 6 ? 1 : 0 }, t);
        put(sb, "sb", on ? { r: 30, fill: "#FF3B5C" } : { r: 24, fill: "#7A2740" }, t);
        put(sm, "sm", { transform: "translate(" + n1(-(key(s.strip, f, 1) % 50)) + " 0)" }, t);
        var dd = key(s.door, f, 1);
        put(leaf, "lf", { transform: "translate(" + dx + " 0) scale(" + n1((1 - 0.72 * dd) * 100) / 100 + " 1)" }, t);
      }
    });
    return { w: 1080, h: 1920 };
  });
})(window);
