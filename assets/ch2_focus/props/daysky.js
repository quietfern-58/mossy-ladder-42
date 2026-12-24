(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, N = 0;
  S.registerProp("ch2_focus/daysky", function(s, k) {
    var g = k.body, id = "dsky" + N++, W = 1500, top = -1500, df = el("defs", {}, g);
    function grad(n, a, b, c) {
      var q = el("linearGradient", { id: id + n, x1: 0, y1: 0, x2: 0, y2: 1 }, df);
      [[0, a], [0.6, b], [1, c]].forEach(function(v) {
        el("stop", { offset: v[0], "stop-color": v[1] }, q);
      });
    }
    grad("d", "#2F74B8", "#4A92CF", "#7DB9DF");
    grad("u", "#3B3A86", "#A24F8E", "#E07A92");
    grad("n", "#0C1130", "#161D4A", "#27306A");
    function sky(n, o) {
      return el("rect", { x: -W / 2, y: top, width: W, height: -top + 10, fill: "url(#" + id + n + ")", opacity: o }, g);
    }
    sky("d", 1);
    var du = sky("u", 0), ni = sky("n", 0);
    var stars = el("g", { opacity: 0, fill: "#E9F0FF" }, g);
    for (var i = 0; i < 46; i++) el("circle", { cx: -W / 2 + i * 337 % W, cy: top + 40 + i * 211 % 860, r: 1.6 + i % 3 }, stars);
    var sun = el("g", {}, g);
    el("circle", { r: 104, fill: "#FFF9E6", opacity: 0.25 }, sun);
    el("circle", { r: 66, fill: "#FFF9E6" }, sun);
    var moon = el("g", { opacity: 0 }, g);
    el("circle", { r: 84, fill: "#DCE6FF", opacity: 0.16 }, moon);
    el("path", { d: "M20 -58A60 60 0 1 0 20 58A46 46 0 1 1 20 -58Z", fill: "#EEF3FF" }, moon);
    moon.setAttribute("transform", "translate(-330 -1010)");
    var cl = el("g", { fill: "#EAF4FB", opacity: 0.55 }, g);
    [[-430, -860, 1], [120, -1010, 0.7], [420, -760, 0.9]].forEach(function(c) {
      el("path", { d: "M-90 0a34 34 0 0 1 20 -62a52 52 0 0 1 96 -8a38 38 0 0 1 60 70Z", transform: "translate(" + c[0] + " " + c[1] + ") scale(" + c[2] + ")" }, cl);
    });
    var f = el("g", {}, g);
    [[-520, 150], [-300, 190], [-90, 140], [170, 175], [390, 150], [580, 185]].forEach(function(t) {
      el("path", { d: "M" + t[0] + " 0V-" + t[1], stroke: "#2B5B4A", "stroke-width": 16 }, f);
      el("circle", { cx: t[0], cy: -t[1] - 50, r: 92, fill: "#2F7F5B" }, f);
      el("circle", { cx: t[0] + 52, cy: -t[1] - 12, r: 62, fill: "#3A9068" }, f);
    });
    el("path", { d: "M-750 -96H750M-750 -46H750", stroke: "#CFE3EA", "stroke-width": 9, opacity: 0.6 }, f);
    for (i = -740; i < 750; i += 66) el("path", { d: "M" + i + " 0V-122", stroke: "#CFE3EA", "stroke-width": 11, opacity: 0.6 }, f);
    el("path", { d: "M-430 0L-395 -250H-265L-230 0M-368 -250V-70M-300 -250V-70M-376 -70H-292", fill: "none", stroke: "#C8506E", "stroke-width": 11, "stroke-linejoin": "round" }, f);
    el("rect", { x: -W / 2, y: -8, width: W, height: 600, fill: "#3C9A5C" }, g);
    el("rect", { x: -W / 2, y: -8, width: W, height: 12, fill: "#6CC57F" }, g);
    for (i = 0; i < 40; i++) {
      var gx = -W / 2 + i * 191 % W, gy = 60 + i * 83 % 460;
      el("path", { d: "M" + gx + " " + gy + "l-8 -20M" + gx + " " + gy + "l2 -26M" + gx + " " + gy + "l12 -18", stroke: "#2F7F4C", "stroke-width": 5, "stroke-linecap": "round" }, g);
    }
    el("ellipse", { cx: -290, cy: 24, rx: 230, ry: 30, fill: "#D9C7A8" }, g);
    el("ellipse", { cx: -290, cy: 20, rx: 208, ry: 22, fill: "#E8DABF" }, g);
    var shade = el("rect", { x: -W / 2, y: -330, width: W, height: 930, fill: "#0B1238", opacity: 0 }, g);
    function r(f2, a) {
      return Math.max(0, Math.min(1, (f2 - a[0]) / (a[1] - a[0])));
    }
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      for (var f2 = 0; f2 < T.totalFrames; f2 += 2) {
        var t = Math.max(0, f2 / FPS - 6e-4), a = r(f2, s.frames.dusk), b = r(f2, s.frames.night), p = r(f2, [0, s.frames.night[0] + 20]);
        tl.set(sun, { attr: { transform: "translate(" + Math.round(-440 + 860 * p) + " " + Math.round(-900 - 230 * Math.sin(Math.PI * Math.min(1, p * 0.9 + 0.12)) + 760 * Math.pow(p, 5)) + ")" }, opacity: 1 - b }, t);
        tl.set(du, { opacity: a }, t);
        tl.set(ni, { opacity: b }, t);
        tl.set(stars, { opacity: b }, t);
        tl.set(moon, { opacity: b }, t);
        tl.set(cl, { opacity: 0.55 * (1 - 0.5 * a - 0.45 * b) }, t);
        tl.set(shade, { opacity: 0.12 * a + 0.42 * b }, t);
      }
    });
    return { top, outline: [[-W / 2, 0], [-W / 2, top], [W / 2, top], [W / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
