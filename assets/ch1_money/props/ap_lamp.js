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
  S.registerProp("ch1_money/ap_lamp", function(s, k) {
    var t = tools(k.body), R = t.R, P = t.P, C = t.C, c = s.color || "#F2B33D", st = { stroke: "#1C100A", "stroke-width": 5 };
    if (s.on) k.noshard(C(0, -40, 120, k.grad("r", [[0, c, 0.75], [0.35, c, 0.28], [1, c, 0]])));
    C(0, -44, 25, s.on ? mix(c, "#ffffff", 0.55) : "#33262A", st);
    if (!s.on) P("M-10,-58 a18,18 0 0 1 12,-6", "none", { stroke: "#7A6A6E", "stroke-width": 4, "stroke-linecap": "round" });
    R(-17, -20, 34, 20, "#6A5442", st);
    if (s.mark === "gem") P("M-9,-50 l6,-6 h6 l6,6 -9,12 Z", s.on ? darken(c, 0.35) : "#6B5A66");
    else C(0, -45, 8, "none", { stroke: s.on ? darken(c, 0.4) : "#6B5A66", "stroke-width": 5 });
    return { top: -70, w: 50, h: 70, noLabel: true };
  });
})(typeof window !== "undefined" ? window : globalThis);
