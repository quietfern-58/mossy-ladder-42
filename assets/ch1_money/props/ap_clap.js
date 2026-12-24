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
  S.registerProp("ch1_money/ap_clap", function(s, k) {
    var c = s.color || "#FFE9A8";
    for (var i = 0; i < 5; i++) {
      var a = (-160 + i * 35) * Math.PI / 180;
      el("path", { d: "M" + Math.cos(a) * 34 + "," + Math.sin(a) * 34 + " L" + Math.cos(a) * 66 + "," + Math.sin(a) * 66, stroke: c, "stroke-width": 9, "stroke-linecap": "round", fill: "none" }, k.body);
    }
    return { top: -66, w: 130, h: 66, noLabel: true };
  });
})(typeof window !== "undefined" ? window : globalThis);
