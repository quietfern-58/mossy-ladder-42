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
  S.registerProp("ch1_money/ap_hands", function(s, k) {
    var t = tools(k.body), R = t.R, P = t.P, C = t.C, n = s.n || 0, sk = ["#B58064", "#6B3F2C", "#CFA083", "#8A5A40", "#A8785A"][n * 2 % 5], sh = ["#4A1A2A", "#2E2A4A", "#4A3A18", "#1F3F3A", "#5A2418"][n % 5], hr = ["#1C0E0C", "#3A1C10", "#120A10", "#5A3418"][(n * 3 + 1) % 4], st = { stroke: "#0E0406", "stroke-width": 6, "stroke-linejoin": "round" }, rim = { stroke: "#F2B45A", "stroke-width": 5, "stroke-linecap": "round", opacity: 0.75 };
    if (s.part === "hand") {
      var d = s.side || 1, G = el("g", { transform: "scale(" + d + ",1)" }, k.body);
      t = tools(G);
      P = t.P;
      P("M26,0 L4,-150 h34 L70,0 Z", sh, st);
      P("M4,-150 h34 l-2,-22 h-30 Z", sk, st);
      P("M-2,-172 Q-12,-206 -8,-236 q8,-12 16,0 l2,-14 q9,-12 17,0 l2,12 q10,-10 16,2 l1,16 q10,-6 12,6 Q56,-190 38,-168 Z", sk, st);
      P("M-6,-236 q7,-9 13,0 M10,-250 q8,-9 15,0", "none", rim);
      return { top: -250, w: 70, h: 250, noLabel: true };
    }
    P("M-120,60 V-150 Q-112,-206 -44,-214 H44 Q112,-206 120,-150 V60 Z", sh, st);
    P("M-112,-168 Q-98,-206 -44,-212 M44,-212 Q98,-206 112,-168", "none", rim);
    R(-22, -240, 44, 36, sk, st);
    if (s.turn) {
      P("M-56,-296 Q-58,-362 4,-364 Q58,-360 58,-312 L74,-290 Q74,-282 58,-282 L56,-262 Q50,-236 14,-234 Q-54,-234 -56,-296 Z", sk, st);
      P("M-62,-280 Q-74,-374 4,-378 Q60,-376 60,-330 Q30,-344 6,-330 Q-6,-300 -18,-268 Q-40,-250 -62,-280 Z", hr, st);
      el("ellipse", { cx: 36, cy: -308, rx: 9, ry: 12, fill: "#fff" }, k.body);
      C(40, -307, 5, "#120608");
      P("M38,-262 Q50,-256 56,-264", "none", { stroke: "#120608", "stroke-width": 5, "stroke-linecap": "round" });
      C(-8, -294, 10, darken(sk, 0.15), { stroke: "#0E0406", "stroke-width": 4 });
    } else {
      C(-60, -296, 13, sk, st);
      C(60, -296, 13, sk, st);
      C(0, -300, 60, hr, st);
      if (n % 4 === 1) C(0, -372, 26, hr, st);
      if (n % 4 === 2) P("M-14,-300 q14,-14 28,0 l10,92 q-24,18 -48,0 Z", hr, st);
      if (n % 4 === 3) {
        P("M-64,-306 A64,64 0 0 1 64,-306 Z", "#7C1722", st);
        C(0, -366, 7, "#E3B54A");
      }
      P("M-44,-342 Q0,-376 44,-342", "none", rim);
    }
    return { top: -364, w: 240, h: 424, noLabel: true };
  });
})(typeof window !== "undefined" ? window : globalThis);
