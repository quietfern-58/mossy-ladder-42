(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#170A12", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  S.registerProp("ch1_money/ph_ground", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, C = t.C, i, x, y, L = -180, Q = 180, D = 1280;
    if (s.part === "back") {
      R(-1900, -1500, 3800, 1560, k.vgrad("#5B6477", "#C9CCD2"));
      for (i = 0; i < 8; i++) P("M" + (-1500 + i * 420) + ",0 q120," + (-170 - i * 53 % 90) + " 260,-60 q130,-120 260,60 Z", i % 2 ? "#8D94A3" : "#A0A6B2");
      R(L - 6, 0, Q - L + 12, D + 200, k.vgrad("#5A2230", "#1A070E"));
      for (i = 0; i < 9; i++) R(L, 120 + i * 140, Q - L, 5, "#3B1420", { opacity: 0.6 });
      k.noshard(el("ellipse", { cx: 0, cy: D - 60, rx: 260, ry: 420, fill: k.grad("r", [[0, "#C8323C", 0.45], [1, "#C8323C", 0]]) }, k.body));
    } else {
      var g = k.vgrad("#7A3B3A", "#3A1622"), st = { stroke: OL, "stroke-width": 8, "stroke-linejoin": "round" }, l = "M-1900,0 H" + L, r = "M1900,0 H" + Q;
      for (i = 0; i < 13; i++) {
        y = 50 + i * 100;
        l += " L" + (L + (i * 37 % 3 - 1) * 9) + "," + y;
        r += " L" + (Q + (i * 53 % 3 - 1) * 9) + "," + y;
      }
      P(l + " L" + L + "," + D + " V1900 H-1900 Z", g, st);
      P(r + " L" + Q + "," + D + " V1900 H1900 Z", g, st);
      P("M" + (L - 20) + "," + D + " H" + (Q + 20) + " V1900 H" + (L - 20) + " Z", "#4A1D28");
      for (i = 0; i < 9; i++) el("ellipse", { cx: L + 20 + i * 83 % 330, cy: D + 60 + i * 62, rx: 24 + i % 3 * 9, ry: 14 + i % 2 * 6, fill: i % 2 ? "#6A2F38" : "#33121C", opacity: 0.8 }, k.body);
      R(L - 4, D - 3, Q - L + 8, 8, OL);
      for (i = 0; i < 40; i++) {
        x = (i % 2 ? 1 : -1) * (240 + i * 97 % 760);
        y = 90 + i * 131 % 1500;
        el("ellipse", { cx: x, cy: y, rx: 26 + i % 4 * 9, ry: 16 + i % 3 * 5, fill: i % 3 ? "#8F4C46" : "#55222B", opacity: 0.8 }, k.body);
      }
      for (i = 0; i < 4; i++) {
        P("M-1900," + (260 + i * 300) + " Q-900," + (220 + i * 300) + " " + (L - 16) + "," + (270 + i * 300), "none", { stroke: "#4B1D28", "stroke-width": 7 });
        P("M1900," + (230 + i * 300) + " Q900," + (280 + i * 300) + " " + (Q + 16) + "," + (240 + i * 300), "none", { stroke: "#4B1D28", "stroke-width": 7 });
      }
      [[-1900, L], [Q, 1900]].forEach(function(b, n) {
        P("M" + b[0] + ",0 H" + b[1] + " v26 H" + b[0] + " Z", "#6E7B4E", st);
        for (i = 0; i < 60; i++) {
          x = b[0] + 14 + i * 29;
          if (x < b[1] - 12) P("M" + x + ",-3 l6,-17 l7,17 Z", "#8A9A60", { stroke: OL, "stroke-width": 3 });
        }
      });
    }
    return { top: -1500, noLabel: true, outline: [[-1900, 1900], [-1900, -1500], [1900, -1500], [1900, 1900]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
