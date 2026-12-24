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
  S.registerProp("ch1_money/ap_fridge", function(s, k) {
    var G = turned(k.body, 130, 250, s.rot), t = tools(G), R = t.R, P = t.P, C = t.C, st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" };
    R(-52, -14, 20, 14, "#2A1236");
    R(32, -14, 20, 14, "#2A1236");
    R(-65, -250, 130, 240, "#9B45C6", Object.assign({ rx: 26 }, st));
    R(-54, -240, 22, 220, "#C77FE6", { rx: 11, opacity: 0.55 });
    R(-65, -168, 130, 7, OL);
    if (s.open) {
      R(-48, -154, 96, 130, "#EAF6FF", { rx: 8 });
      R(-48, -96, 96, 6, "#9FB6C6");
      R(-30, -122, 18, 26, "#E8663C", { rx: 4 });
      C(16, -108, 12, "#7DBB4B");
      P("M65,-158 l54,-18 v132 l-54,24 Z", "#B565DB", st);
    } else {
      R(34, -138, 12, 56, "#E3B54A", Object.assign({}, st, { rx: 5, "stroke-width": 4 }));
      P("M-20,-128 l14,-14 h18 l14,14 -23,24 Z", "#D27BF0", { stroke: OL, "stroke-width": 4 });
    }
    R(34, -222, 12, 34, "#E3B54A", Object.assign({}, st, { rx: 5, "stroke-width": 4 }));
    return box(130, 250, s.rot);
  });
})(typeof window !== "undefined" ? window : globalThis);
