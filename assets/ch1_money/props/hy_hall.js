(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#0B0D1C", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
  function T(G) {
    return { R: function(x, y, w, h, f, o) {
      return el("rect", Object.assign({ x, y, width: w, height: h, fill: f }, o || {}), G);
    }, P: function(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), G);
    }, C: function(x, y, r, f, o) {
      return el("circle", Object.assign({ cx: x, cy: y, r, fill: f }, o || {}), G);
    }, X: function(x, y, s, f, t, o) {
      el("text", Object.assign({ x, y, "text-anchor": "middle", "font-size": s, "font-weight": 900, "font-family": FONT, fill: f }, o || {}), G).textContent = t;
    } };
  }
  function box(w, h) {
    return { top: -h, w, h, noLabel: true, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  }
  function later(f) {
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (tl) f(tl);
    });
  }
  function steps(tl, e, keys, f) {
    tl.set(e, f(keys[0]), 0);
    for (var n = 1; n < keys.length; n++) {
      var a = keys[n - 1], b = keys[n];
      if (b[0] - a[0] > 0) tl.fromTo(e, f(a), Object.assign({ duration: b[0] - a[0], ease: "none", immediateRender: false }, f(b)), a[0]);
    }
  }
  function show(e, t0, t1) {
    e.style.opacity = t0 > 0 ? "0" : "1";
    later(function(tl) {
      tl.set(e, { opacity: t0 > 0 ? 0 : 1 }, 0);
      if (t0 > 0) tl.set(e, { opacity: 1 }, t0);
      if (t1) tl.set(e, { opacity: 0 }, t1);
    });
  }
  S.registerProp("ch1_money/hy_hall", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, i, j;
    var st = { stroke: OL, "stroke-width": 7, "stroke-linejoin": "round" };
    R(-1500, -1700, 3e3, 1712, k.vgrad("#141B3C", "#263A6B"));
    for (i = 0; i < 15; i++) R(-1490 + i * 200, -1700, 10, 1700, "#1B2550");
    for (i = 0; i < 7; i++) {
      P("M" + (-1380 + i * 400) + ",-1240 l60,70 l-60,70 l-60,-70 Z", "none", { stroke: i % 2 ? "#2BD4D9" : "#FF5CB8", "stroke-width": 9, opacity: 0.75, "stroke-linejoin": "round" });
    }
    R(-1500, 0, 3e3, 900, k.vgrad("#3A2C5E", "#1B1434"));
    for (i = 0; i < 22; i++) for (j = 0; j < 6; j++) if ((i + j) % 2) P("M" + (-1500 + i * 140) + "," + (14 + j * 80) + " h140 v80 h-140 Z", "#46366F", { opacity: 0.7 });
    R(-1500, -6, 3e3, 14, OL);
    R(-640, -760, 170, 226, "#0E1328", st);
    R(-626, -746, 142, 212, "#7A5B3A", st);
    t.C(-505, -636, 8, "#F2B33D", st);
    R(-900, -536, 830, 26, "#8A6AD1", st);
    R(-900, -510, 830, 12, OL);
    for (i = 0; i < 9; i++) P("M" + (-880 + i * 100) + ",-498 l0,24", "none", { stroke: OL, "stroke-width": 9 });
    for (i = 0; i < 8; i++) R(-92, -486 + i * 62, 60, 11, "#C9CED8", { stroke: OL, "stroke-width": 4 });
    R(-104, -536, 13, 536, "#C9CED8", { stroke: OL, "stroke-width": 5 });
    R(-34, -536, 13, 536, "#C9CED8", { stroke: OL, "stroke-width": 5 });
    return { top: -1700, noLabel: true, outline: [[-1500, 900], [-1500, -1700], [1500, -1700], [1500, 900]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
