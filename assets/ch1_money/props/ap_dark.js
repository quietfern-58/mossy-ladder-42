(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#170A1E";
  function turned(B, w, h, rot) {
    if (!rot) return el("g", {}, B);
    var a = rot * Math.PI / 180, H = (w * Math.abs(Math.sin(a)) + h * Math.abs(Math.cos(a))) / 2;
    return el("g", { transform: "translate(0," + -H + ") rotate(" + rot + ") translate(0," + h / 2 + ")" }, B);
  }
  function tools(G) {
    return { R: function(x, y, w, h, f, o) {
      return el("rect", Object.assign({ x, y, width: w, height: h, fill: f }, o || {}), G);
    }, P: function(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), G);
    }, C: function(x, y, r, f, o) {
      return el("circle", Object.assign({ cx: x, cy: y, r, fill: f }, o || {}), G);
    } };
  }
  function box(w, h, rot) {
    var t = rot && Math.abs(Math.sin(rot * Math.PI / 180)) > 0.7, W = t ? h : w, H = t ? w : h;
    return { top: -H, w: W, h: H, outline: [[-W / 2, 0], [-W / 2, -H], [W / 2, -H], [W / 2, 0]] };
  }
  S.registerProp("ch1_money/ap_dark", function(s, k) {
    var o = s.o || 0.9, f = k.grad("r", [[0, "#1A0C04", s.near == null ? 0.25 : s.near], [0.28, "#120703", o * 0.42], [0.6, "#080202", o], [1, "#050101", o + 0.04]], { gradientUnits: "userSpaceOnUse", cx: s.lx || 0, cy: s.ly || -400, r: s.r || 1e3 });
    k.noshard(el("rect", { x: -1700, y: -2400, width: 3400, height: 3800, fill: f }, k.body));
    return { top: -10, noLabel: true };
  });
})(typeof window !== "undefined" ? window : globalThis);
