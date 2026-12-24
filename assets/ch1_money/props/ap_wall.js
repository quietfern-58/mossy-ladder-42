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
  S.registerProp("ch1_money/ap_wall", function(s, k) {
    var G = turned(k.body, 290, 330, s.rot), t = tools(G), R = t.R, P = t.P, i, st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" };
    R(-145, -330, 290, 330, "#8B48AE", st);
    for (i = 0; i < 6; i++) R(-130 + i * 48, -326, 22, 322, "#A25FC6");
    R(-145, -330, 290, 18, "#E3B54A", st);
    var hole = "M-122,-3 V-160 Q-122,-196 -98,-198 Q-74,-196 -74,-160 V-138 Q-60,-146 -30,-140 L-18,-122 H86 V-132 Q86,-150 101,-152 Q118,-150 118,-132 V-3 H92 V-26 H-94 V-3 Z";
    P(hole, "#F0DDF7", { stroke: "#F0DDF7", "stroke-width": 20, "stroke-linejoin": "round" });
    P(hole, "#16070F", { stroke: OL, "stroke-width": 4 });
    P("M-72,-214 l-16,-34 M96,-168 l14,-40 l12,-8 M30,-138 l10,-34 l-10,-24", "none", { stroke: "#4A1868", "stroke-width": 5, "stroke-linecap": "round" });
    return box(290, 330, s.rot);
  });
})(typeof window !== "undefined" ? window : globalThis);
