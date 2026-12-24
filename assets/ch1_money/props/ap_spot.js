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
  S.registerProp("ch1_money/ap_spot", function(s, k) {
    var t = tools(k.body), R = t.R, P = t.P, C = t.C, b = s.big, st = { stroke: "#120A06", "stroke-width": 6, "stroke-linejoin": "round" };
    if (s.part === "beam") {
      var a = b ? 78 : 40, z = b ? 330 : 165, H = s.h || 1300;
      k.noshard(P("M" + -a + "," + -H + " H" + a + " L" + z + ",10 H" + -z + " Z", k.grad("l", [[0, "#FFE9A8", b ? 0.42 : 0.34], [1, "#FFD26A", b ? 0.2 : 0.13]], { x1: 0, y1: 0, x2: 0, y2: 1 })));
      k.noshard(P("M" + -a * 0.5 + "," + -H + " H" + a * 0.5 + " L" + z * 0.55 + ",10 H" + -z * 0.55 + " Z", "#FFF3C8", { opacity: 0.12 }));
      k.noshard(el("ellipse", { cx: 0, cy: 8, rx: z, ry: b ? 44 : 26, fill: "#FFE9A8", opacity: 0.42 }, k.body));
      return { top: -H, w: z * 2, h: H, noLabel: true };
    }
    var q = b ? 1.8 : 1, G = el("g", { transform: "scale(" + q + ")" }, k.body);
    t = tools(G);
    R = t.R;
    P = t.P;
    C = t.C;
    k.noshard(C(0, 0, 130, k.grad("r", [[0, "#FFE9A8", 0.7], [1, "#FFD26A", 0]])));
    if (!b) R(-5, -160, 10, 60, "#3A3034", st);
    else R(-5, -100, 10, 30, "#3A3034", st);
    P("M-26,-104 h52 l18,84 h-88 Z", "#453A40", st);
    P("M-18,-98 h12 l-8,70 h-16 Z", "#6E6068");
    R(-50, -26, 100, 16, "#E3B54A", Object.assign({ rx: 6 }, st));
    P("M-44,-10 h88 q-6,18 -44,18 t-44,-18 Z", "#FFF8DC", st);
    P("M-50,-12 l-24,26 l10,6 l22,-22 Z", "#2B2226", st);
    P("M50,-12 l24,26 l-10,6 l-22,-22 Z", "#2B2226", st);
    return { top: -104 * q, w: 100 * q, h: 104 * q, noLabel: true };
  });
})(typeof window !== "undefined" ? window : globalThis);
