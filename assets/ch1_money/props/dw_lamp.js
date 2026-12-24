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
  S.registerProp("ch1_money/dw_lamp", function(s, k) {
    var t = T(k.body), d = s.bend ? "M0,0 V-150 Q0,-350 -190,-470" : "M0,0 V-540", o = { "stroke-linecap": "round" };
    t.R(-26, -26, 52, 26, "#2B3170", { rx: 6, stroke: OL, "stroke-width": 6 });
    t.P(d, "none", Object.assign({ stroke: OL, "stroke-width": 28 }, o));
    t.P(d, "none", Object.assign({ stroke: "#5B63B8", "stroke-width": 16 }, o));
    var x = s.bend ? -200 : 0, y = s.bend ? -478 : -560;
    k.noshard(t.C(x, y, 110, "#FFE9A8", { opacity: 0.22 }));
    t.C(x, y, 34, "#FFE9A8", { stroke: OL, "stroke-width": 7 });
    return { top: -600, noLabel: true, outline: [[-26, 0], [-20, -590], [20, -590], [26, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
