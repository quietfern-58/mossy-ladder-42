(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, O = "#150B12";
  function A(o, d) {
    return Object.assign(d, o || {});
  }
  function kit(B) {
    return { R: function(x, y, w, h, f, o) {
      return el("rect", A(o, { x, y, width: w, height: h, fill: f }), B);
    }, P: function(d, f, o) {
      return el("path", A(o, { d, fill: f }), B);
    }, C: function(x, y, r, f, o) {
      return el("circle", A(o, { cx: x, cy: y, r, fill: f }), B);
    }, E: function(x, y, rx, ry, f, o) {
      return el("ellipse", A(o, { cx: x, cy: y, rx, ry, fill: f }), B);
    }, G: function(t) {
      return kit(el("g", { transform: t }, B));
    }, T: function(x, y, t, z, f, o) {
      el("text", A(o, { x, y, "text-anchor": "middle", "font-size": z, "font-weight": 900, "font-family": "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", fill: f }), B).textContent = t;
    } };
  }
  function box(w, h) {
    return [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]];
  }
  var L = { stroke: O, "stroke-width": 5, "stroke-linejoin": "round" };
  S.registerProp("ch1_money/ff_beams", function(s, k) {
    var q = kit(k.body), i, j;
    var bx = +(s.bx || 960), by = +(s.by || 660), ph = +(s.ph || 0), col = ["#FF4FA3", "#FFD84A", "#5CE0FF", "#9C6BFF", "#7CFF9C"], id = "ffb" + String(s.id || "x"), cp = el("clipPath", { id }, k.body);
    el("rect", { x: 700, y: 560, width: 1200, height: 440 }, cp);
    var z = kit(el("g", { "clip-path": "url(#" + id + ")" }, k.body));
    z.R(700, 560, 1200, 440, "#3A0A4A", { opacity: 0.38 });
    for (i = 0; i < 9; i++) {
      var a = (i * 40 + ph * 20) * Math.PI / 180, b = a + 0.2;
      z.P("M" + bx + "," + by + " L" + (bx + Math.cos(a) * 1100) + "," + (by + Math.sin(a) * 1100) + " L" + (bx + Math.cos(b) * 1100) + "," + (by + Math.sin(b) * 1100) + " Z", col[(i + ph) % 5], { opacity: 0.34 });
    }
    for (i = 0; i < 26; i++) z.E(720 + (i * 137 + ph * 61) % 760, 590 + (i * 83 + ph * 47) % 390, 11, 7, col[(i + ph * 2) % 5], { opacity: 0.6 });
    return { top: 0, noLabel: true, outline: [[700, 1e3], [700, 560], [1900, 560], [1900, 1e3]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
