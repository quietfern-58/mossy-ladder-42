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
  S.registerProp("ch1_money/ap_hat", function(s, k) {
    var t = tools(k.body), R = t.R, P = t.P, st = { stroke: "#0E0406", "stroke-width": 6, "stroke-linejoin": "round" };
    k.shadow(120);
    R(-6, -300, 12, 250, "#C98440", st);
    R(-50, -62, 100, 62, "#8A5230", st);
    P("M-46,-58 L46,-4 M46,-58 L-46,-4", "none", { stroke: "#5E3219", "stroke-width": 8 });
    var G = el("g", { transform: "translate(0,-292) rotate(" + (s.tilt || 0) + ")" }, k.body);
    t = tools(G);
    R = t.R;
    P = t.P;
    P("M-46,-6 L-54,-98 Q0,-112 54,-98 L46,-6 Z", "#F2E7CF", st);
    P("M-47,-14 L-49,-38 H49 L47,-14 Z", "#D9482B", st);
    el("ellipse", { cx: 0, cy: -4, rx: 82, ry: 13, fill: "#F2E7CF", stroke: "#0E0406", "stroke-width": 6 }, G);
    P("M-42,-90 L-36,-46", "none", { stroke: "#FFFFFF", "stroke-width": 7, "stroke-linecap": "round" });
    P("M20,-26 l5,-11 5,11 12,1 -9,8 3,12 -11,-6 -11,6 3,-12 -9,-8 Z", "#F6C75A");
    return { top: -400, w: 160, h: 400, noLabel: true };
  });
})(typeof window !== "undefined" ? window : globalThis);
