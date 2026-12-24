(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#1C2A4A", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  function H(x) {
    var a = Math.max(0, Math.min(1, (Math.abs(x) - 120) / 520));
    return 520 * a * a * (3 - 2 * a);
  }
  S.registerProp("ch1_money/sb_snowman", function(s, k) {
    var t = T(k.body), st = { stroke: OL, "stroke-width": 6 };
    t.C(0, -48, 48, "#F4F9FF", st);
    t.C(0, -118, 34, "#F4F9FF", st);
    [-104, -122].forEach(function(y) {
      t.C(0, y, 5, OL);
    });
    t.P("M-32,-122 L-78,-150 M32,-122 L78,-150", "none", { stroke: "#7A4A2C", "stroke-width": 7, "stroke-linecap": "round" });
    if (s.head !== 0) {
      t.C(0, -172, 27, "#F4F9FF", st);
      t.C(-9, -178, 4, OL);
      t.C(9, -178, 4, OL);
      t.P("M0,-172 L30,-166 L0,-162 Z", "#FF8A3C", { stroke: OL, "stroke-width": 3 });
      t.R(-24, -206, 48, 10, OL);
      t.R(-16, -234, 32, 30, OL);
    } else t.P("M-20,-142 q8,-16 18,-4 q12,-14 22,4 Z", "#F4F9FF", st);
    return box(110, 236);
  });
})(typeof window !== "undefined" ? window : globalThis);
