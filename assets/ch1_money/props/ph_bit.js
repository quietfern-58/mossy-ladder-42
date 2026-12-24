(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#170A12", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
  function T(G) {
    return { R: function(x, y, w, h, f, o) {
      return el("rect", Object.assign({ x, y, width: w, height: h, fill: f }, o || {}), G);
    }, P: function(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), G);
    }, C: function(x, y, r, f, o) {
      return el("circle", Object.assign({ cx: x, cy: y, r, fill: f }, o || {}), G);
    }, X: function(x, y, s, f, t, o) {
      el("text", Object.assign({ x, y, "text-anchor": "middle", "font-size": s, "font-weight": 900, "font-family": FONT, fill: f }, o || {}), G).textContent = t;
    } };
  }
  function box(w, h) {
    return { top: -h, w, h, noLabel: true, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  }
  function later(f) {
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (tl) f(tl);
    });
  }
  function steps(tl, e, keys, f) {
    tl.set(e, f(keys[0]), 0);
    for (var n = 1; n < keys.length; n++) {
      var a = keys[n - 1], b = keys[n];
      if (b[0] - a[0] > 0) tl.fromTo(e, f(a), Object.assign({ duration: b[0] - a[0], ease: "none", immediateRender: false }, f(b)), a[0]);
    }
  }
  S.registerProp("ch1_money/ph_bit", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, C = t.C, st = { stroke: OL, "stroke-width": 5, "stroke-linejoin": "round" }, K = s.kind;
    if (K === "watch") {
      k.noshard(C(0, -30, 58, k.grad("r", [[0, "#FFE39A", 0.8], [1, "#FFE39A", 0]])));
      R(-12, -78, 24, 96, "#E3B54A", st);
      C(0, -30, 27, "#FFD25A", st);
      C(0, -30, 18, "#FFF6E4", { stroke: OL, "stroke-width": 3 });
      P("M0,-30 V-42 M0,-30 L9,-26", "none", { stroke: OL, "stroke-width": 4, "stroke-linecap": "round" });
      return box(60, 96);
    }
    if (K === "stop") {
      var arm = "#B04BD8";
      [[-13, -40, -14], [-5, -47, -4], [4, -47, 5], [12, -41, 15]].forEach(function(f) {
        R(f[0] - 4, f[1], 9, 32, arm, { rx: 5, stroke: OL, "stroke-width": 4, transform: "rotate(" + f[2] + " " + f[0] + " -16)" });
      });
      R(-26, -24, 20, 10, arm, { rx: 5, stroke: OL, "stroke-width": 4, transform: "rotate(38 -14 -18)" });
      R(-17, -26, 34, 28, arm, { rx: 11, stroke: OL, "stroke-width": 4 });
      R(-13, -34, 26, 24, arm, { rx: 6 });
      return box(50, 52);
    }
    if (K === "shades") {
      if (s.tilt) t = T(el("g", { transform: "rotate(" + s.tilt + " 0 -12)" }, k.body)), R = t.R;
      R(-44, -22, 88, 9, "#E3B54A", st);
      R(-40, -26, 36, 26, "#1B1420", { rx: 7, stroke: "#E3B54A", "stroke-width": 5 });
      R(4, -26, 36, 26, "#1B1420", { rx: 7, stroke: "#E3B54A", "stroke-width": 5 });
      return box(88, 26);
    }
    if (K === "plate") {
      R(-78, -32, 156, 32, "#E2413B", { rx: 6, stroke: OL, "stroke-width": 5 });
      t.X(0, -9, 22, "#FFFFFF", "EMERGENCY");
      return box(156, 32);
    }
    if (K === "cloud") {
      k.noshard(P("M-230,0 q-60,-20 -30,-70 q30,-50 90,-30 q30,-80 130,-60 q70,-50 140,10 q90,-10 90,70 q60,30 20,80 Z", "#3C4353", { opacity: 0.96 }));
      k.noshard(P("M-200,-14 q120,-40 200,-10 q110,-30 230,4 v20 h-430 Z", "#2B303D"));
      return box(460, 190);
    }
    if (K === "strand") {
      P("M0,0 q18,-10 14,-30 q-4,-14 12,-20", "none", { stroke: OL, "stroke-width": 8, "stroke-linecap": "round" });
      P("M0,0 q18,-10 14,-30 q-4,-14 12,-20", "none", { stroke: "#D9B27A", "stroke-width": 4, "stroke-linecap": "round" });
      return box(40, 50);
    }
    P("M0,0 l-26,-14 l-6,-40 l20,-34 l30,4 v90 Z", "#55222B", st);
    return box(60, 90);
  });
})(typeof window !== "undefined" ? window : globalThis);
