(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#24121C", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif";
  function T(G) {
    return { R: function(x, y, w, h, f, o) {
      return el("rect", Object.assign({ x, y, width: w, height: h, fill: f }, o || {}), G);
    }, P: function(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), G);
    }, C: function(x, y, r, f, o) {
      return el("circle", Object.assign({ cx: x, cy: y, r, fill: f }, o || {}), G);
    }, X: function(x, y, s, f, t) {
      el("text", { x, y, "text-anchor": "middle", "font-size": s, "font-weight": 900, "font-family": FONT, fill: f }, G).textContent = t;
    } };
  }
  function box(w, h) {
    return { top: -h, w, h, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  }
  function wheel(t, x, y, r, ph) {
    t.C(x, y, r, "none", { stroke: "#1B1420", "stroke-width": r * 0.2 });
    t.C(x, y, r * 0.86, "none", { stroke: "#C9CED8", "stroke-width": r * 0.09 });
    for (var i = 0; i < 4; i++) {
      var a = (i * 45 + (ph ? 22.5 : 0)) * Math.PI / 180, c = Math.cos(a) * r * 0.86, s = Math.sin(a) * r * 0.86;
      t.P("M" + (x - c) + "," + (y - s) + " L" + (x + c) + "," + (y + s), "none", { stroke: "#E6E9F0", "stroke-width": Math.max(2, r * 0.06) });
    }
    t.C(x, y, r * 0.14, "#E0A93B", { stroke: "#1B1420", "stroke-width": 2 });
  }
  S.registerProp("ch1_money/rh_car", function(s, k) {
    var d = s.dir || 1, G = el("g", { transform: "scale(" + d + ",1)" }, k.body), t = T(G), R = t.R, P = t.P, C = t.C, c = "#D6409F", st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" };
    if (s.part === "back") {
      P("M-150,-30 V-78 H-58 L-44,-66 H40 L70,-78 H96 V-30 Z", darken(c, 0.45), st);
      R(-92, -124, 20, 66, "#4A1A3E", { rx: 9, stroke: OL, "stroke-width": 5 });
      P("M46,-74 L20,-132", "none", { stroke: "#2A1420", "stroke-width": 11, "stroke-linecap": "round" });
      P("M46,-74 L20,-132", "none", { stroke: "#CDEBFF", "stroke-width": 5, "stroke-linecap": "round" });
    } else {
      P("M-168,-36 L-172,-82 L-122,-92 L-66,-86 L-52,-64 H42 L64,-82 L128,-68 Q166,-60 166,-34 L160,-22 H-162 Z", k.vgrad(mix(c, "#ffffff", 0.18), darken(c, 0.12)), st);
      P("M-160,-62 H-60 M40,-58 L156,-48", "none", { stroke: mix(c, "#ffffff", 0.6), "stroke-width": 5, "stroke-linecap": "round" });
      P("M-172,-84 L-186,-112 L-128,-108 L-126,-92", darken(c, 0.2), st);
      C(150, -52, 9, "#FFF3C4", { stroke: OL, "stroke-width": 3 });
      R(-171, -66, 10, 18, "#FF4B3E");
      R(-178, -54, 26, 18, "#C9CED8", { rx: 5, stroke: OL, "stroke-width": 4 });
      if (s.nose !== 0) R(140, -54, 42, 18, "#C9CED8", { rx: 6, stroke: OL, "stroke-width": 4 });
      R(-34, -58, 66, 26, "#FFD84A", { rx: 4, stroke: OL, "stroke-width": 4 });
      var pl = el("g", { transform: "translate(-1,-38) scale(" + d + ",1)" }, G);
      T(pl).X(0, 0, 16.5, OL, "RENTED");
      [-104, 104].forEach(function(x) {
        C(x, -28, 30, "#1B1420", { stroke: "#0D080F", "stroke-width": 4 });
        C(x, -28, 17, s.ph === "blur" ? "#8F93A6" : "#D9DEE8");
        if (s.ph === "blur") {
          C(x, -28, 12, "none", { stroke: "#D9DEE8", "stroke-width": 3, "stroke-dasharray": "26 12" });
          C(x, -28, 6, "#4B4358");
        } else for (var i = 0; i < 5; i++) {
          var a = (i * 72 + (s.ph ? 36 : 0)) * Math.PI / 180;
          P("M" + x + ",-28 l" + 15 * Math.cos(a) + "," + 15 * Math.sin(a), "none", { stroke: "#4B4358", "stroke-width": 5 });
        }
        C(x, -28, 5, "#4B4358");
      });
    }
    return { top: -132, w: 330, h: 132, noLabel: true, outline: [[-168, 0], [-168, -90], [166, -90], [166, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
