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
  S.registerProp("ch1_money/ap_bucket", function(s, k) {
    var G = el("g", s.tilt ? { transform: "translate(0,-37) rotate(" + s.tilt + ") translate(0,37)" } : s.flip ? { transform: "translate(0,-74) scale(1,-1)" } : {}, k.body), t = tools(G), P = t.P, R = t.R, C = t.C, st = { stroke: "#120A06", "stroke-width": 5, "stroke-linejoin": "round" }, col = ["#F6C75A", "#FF5C7A", "#7FE0A8", "#8FD3FF", "#F7F1E4"];
    if (s.full) for (var i = 0; i < 11; i++) R(-34 + i * 6.4, -86 - i * 7 % 13, 12, 12, col[i % 5], { transform: "rotate(" + i * 37 % 90 + " " + (-28 + i * 6.4) + " -82)" });
    P("M-40,-74 H40 L30,0 H-30 Z", "#C9D0DA", st);
    P("M-37,-54 H37 L34,-28 H-34 Z", "#D9482B");
    P("M-28,-70 L-22,-4", "none", { stroke: "#F2F6FA", "stroke-width": 6 });
    R(-44, -80, 88, 12, "#E8EDF3", Object.assign({ rx: 6 }, st));
    return { top: -74, w: 80, h: 74, noLabel: true };
  });
})(typeof window !== "undefined" ? window : globalThis);
