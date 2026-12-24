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
  S.registerProp("ch1_money/sb_pine", function(s, k) {
    var h = +(s.h || 190), z = h / 190, t = T(el("g", { transform: "scale(" + z + ")" }, k.body)), st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" };
    t.R(-10, -40, 20, 40, "#8A5A36", st);
    t.P("M-66,-34 L0,-110 L66,-34 Z", "#2E8F63", st);
    t.P("M-52,-78 L0,-150 L52,-78 Z", "#35A371", st);
    t.P("M-38,-118 L0,-186 L38,-118 Z", "#3FB57F", st);
    t.P("M-20,-150 L0,-186 L20,-150 l-10,6 l-10,-8 l-10,8 Z", "#FFFFFF");
    return box(132 * z, h);
  });
})(typeof window !== "undefined" ? window : globalThis);
