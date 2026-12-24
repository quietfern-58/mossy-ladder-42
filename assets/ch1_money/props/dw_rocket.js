(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#0B0F24", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif";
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
  S.registerProp("ch1_money/dw_rocket", function(s, k) {
    var t = T(k.body), st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" };
    t.R(-5, -120, 10, 120, "#C98A4E", { stroke: OL, "stroke-width": 4 });
    t.R(-36, -270, 72, 160, "#FF4FA3", st);
    t.P("M-36,-230 L36,-265 V-225 L-36,-190 Z M-36,-160 L36,-195 V-155 L-36,-120 Z", "#FFD35A");
    t.P("M-48,-268 L0,-340 L48,-268 Z", "#7FE3FF", st);
    t.P("M36,-150 l34,18 v44 h-50 v-44 Z", "#FFF6E4", { stroke: OL, "stroke-width": 4 });
    t.C(45, -110, 9, "#F2B33D", { stroke: OL, "stroke-width": 3 });
    return box(74, 340);
  });
})(typeof window !== "undefined" ? window : globalThis);
