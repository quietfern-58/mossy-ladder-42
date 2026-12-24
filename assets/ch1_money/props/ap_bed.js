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
  S.registerProp("ch1_money/ap_bed", function(s, k) {
    k.shadow(300);
    var G = turned(k.body, 290, 100, s.rot), t = tools(G), R = t.R, P = t.P, C = t.C, st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" };
    R(-140, -30, 20, 30, "#5A2178", st);
    R(120, -30, 20, 30, "#5A2178", st);
    P("M-146,-22 V-150 Q-146,-182 -124,-186 Q-104,-182 -104,-150 V-22 Z", "#8E3BB5", st);
    C(-125, -160, 11, "#E3B54A", { stroke: OL, "stroke-width": 4 });
    P("M118,-22 V-104 Q118,-124 132,-126 Q146,-124 146,-104 V-22 Z", "#8E3BB5", st);
    R(-106, -58, 226, 30, "#6A2790", st);
    R(-106, -100, 226, 46, "#EADCF3", Object.assign({ rx: 10 }, st));
    P("M-30,-103 H112 Q122,-103 122,-92 V-44 Q104,-34 86,-44 T48,-44 T10,-44 T-30,-44 Z", "#B04BD8", st);
    P("M-30,-103 H-4 V-46 L-30,-44 Z", "#D27BF0", st);
    P("M-98,-100 Q-100,-126 -76,-124 H-52 Q-34,-124 -36,-100 Z", "#FFFFFF", st);
    return Object.assign(box(290, 100, s.rot), { top: -100, outline: [[-146, 0], [-146, -186], [-104, -186], [-104, -104], [146, -104], [146, 0]] });
  });
})(typeof window !== "undefined" ? window : globalThis);
