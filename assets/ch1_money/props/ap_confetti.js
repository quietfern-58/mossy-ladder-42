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
  S.registerProp("ch1_money/ap_confetti", function(s, k) {
    var r = k.rng, i, col = ["#F6C75A", "#FF5C7A", "#7FE0A8", "#8FD3FF", "#F7F1E4", "#D27BF0"], p = s.part === "pile", N = p ? 60 : 54;
    for (i = 0; i < N; i++) {
      var x, y, u = r();
      if (p) {
        x = (r() + r() - 1) * 95;
        y = -r() * 46 * (1 - Math.abs(x) / 100) - 5;
      } else {
        x = (r() - 0.5) * 230;
        y = -r() * 240;
      }
      el("rect", { x: x - 7, y: y - 5, width: 14, height: 10, fill: col[i % 6], transform: "rotate(" + Math.round(u * 180) + " " + x + " " + y + ")", stroke: "rgba(20,8,10,.45)", "stroke-width": 1.5 }, k.body);
    }
    return { top: p ? -50 : -240, w: p ? 180 : 260, h: p ? 50 : 240, noLabel: true };
  });
})(typeof window !== "undefined" ? window : globalThis);
