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
  S.registerProp("ch1_money/ap_front", function(s, k) {
    var G = turned(k.body, 110, 270, s.rot), t = tools(G), R = t.R, C = t.C, st = { stroke: OL, "stroke-width": 6 };
    R(-55, -270, 110, 270, "#C04A9C", Object.assign({ rx: 6 }, st));
    R(-48, -263, 12, 256, "#E88AC8", { opacity: 0.5 });
    C(0, -204, 30, "#F6D98A", st);
    R(-30, -207, 60, 5, OL);
    R(-3, -234, 5, 60, OL);
    R(-32, -150, 64, 52, "#9A3179", st);
    R(-32, -80, 64, 58, "#9A3179", st);
    C(38, -122, 9, "#E3B54A", { stroke: OL, "stroke-width": 4 });
    return box(110, 270, s.rot);
  });
})(typeof window !== "undefined" ? window : globalThis);
