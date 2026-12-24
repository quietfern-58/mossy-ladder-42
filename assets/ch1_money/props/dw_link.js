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
  S.registerProp("ch1_money/dw_link", function(s, k) {
    var t = T(k.body), K = { s: [25, "#FF9A6B", 9], m: [38, "#E2574A", 12], fat: [54, "#FF2E2E", 19], grey: [27, "#9AA3C8", 9] }[s.kind || "m"], r = K[0], c = K[1], w = K[2];
    if (s.kind === "fat") k.noshard(el("circle", { cx: 0, cy: -r, r: r * 1.8, fill: k.grad("r", [[0, "#FF3B2E", 0.55], [1, "#FF3B2E", 0]]) }, k.body));
    el("ellipse", { cx: 0, cy: -r, rx: r, ry: r * 0.8, fill: "none", stroke: OL, "stroke-width": w + 8 }, k.body);
    el("ellipse", { cx: 0, cy: -r, rx: r, ry: r * 0.8, fill: "none", stroke: c, "stroke-width": w }, k.body);
    el("path", { d: "M" + -r * 0.8 + "," + -r * 1.45 + " A" + r + "," + r * 0.8 + " 0 0 1 " + r * 0.3 + "," + -r * 1.76, fill: "none", stroke: mix(c, "#ffffff", 0.55), "stroke-width": w * 0.35, "stroke-linecap": "round" }, k.body);
    return box(r * 2, r * 2);
  });
})(typeof window !== "undefined" ? window : globalThis);
