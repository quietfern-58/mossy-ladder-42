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
  S.registerProp("ch1_money/ap_broom", function(s, k) {
    var G = s.flat ? el("g", { transform: "translate(-70,-14) rotate(66) translate(0,0)" }, k.body) : el("g", { transform: "scale(" + (s.dir || 1) + ",1)" }, k.body), t = tools(G), P = t.P, st = { stroke: "#1C100A", "stroke-width": 5, "stroke-linejoin": "round" };
    P("M-4,-40 L-94,-240", "none", { stroke: "#1C100A", "stroke-width": 18, "stroke-linecap": "round" });
    P("M-4,-40 L-94,-240", "none", { stroke: "#D9A066", "stroke-width": 9, "stroke-linecap": "round" });
    P("M-22,-46 L14,-60 L40,-6 L46,0 H-28 Z", "#E8C66A", st);
    P("M-20,-44 L14,-58 L20,-44 L-16,-30 Z", "#C8323C", st);
    P("M-6,-26 L-8,-2 M8,-32 L14,-2 M20,-36 L32,-4", "none", { stroke: "#A8741C", "stroke-width": 4 });
    return { top: -240, w: 140, h: 240, noLabel: true };
  });
})(typeof window !== "undefined" ? window : globalThis);
