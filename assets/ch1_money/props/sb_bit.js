(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#1C2A4A", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  function H(x) {
    var a = Math.max(0, Math.min(1, (Math.abs(x) - 120) / 520));
    return 520 * a * a * (3 - 2 * a);
  }
  S.registerProp("ch1_money/sb_bit", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, C = t.C, st = { stroke: OL, "stroke-width": 5, "stroke-linejoin": "round" }, K = s.kind, i;
    if (K === "crown") {
      P("M-34,0 V-42 L-16,-20 L0,-48 L16,-20 L34,-42 V0 Z", "#FFD25A", st);
      return box(68, 48);
    }
    if (K === "ski") {
      R(-70, -14, 140, 14, "#FFD25A", st);
      P("M70,-14 q26,0 28,-22 l-10,-4 q-4,12 -18,12 Z", "#FFD25A", st);
      return box(170, 40);
    }
    if (K === "tv") {
      R(-52, -84, 104, 76, "#2B2440", st);
      R(-42, -75, 84, 54, "#7FE3FF");
      P("M-18,-84 L-32,-112 M18,-84 L32,-112", "none", { stroke: OL, "stroke-width": 6 });
      return box(104, 112);
    }
    if (K === "sled") {
      P("M-80,-10 H70 q24,0 24,-26", "none", { stroke: "#E2413B", "stroke-width": 10, "stroke-linecap": "round" });
      R(-70, -46, 130, 14, "#C98A4E", st);
      R(-50, -34, 9, 24, "#E2413B");
      R(34, -34, 9, 24, "#E2413B");
      return box(180, 48);
    }
    if (K === "sledflat") {
      P("M-90,-4 l40,-10 l30,8 l36,-10 l30,10 l40,-6 v10 h-176 Z", "#C98A4E", st);
      return box(180, 16);
    }
    if (K === "door") {
      R(-44, -170, 88, 170, "#FFD25A", st);
      R(-30, -154, 60, 60, "none", { stroke: "#B07F1E", "stroke-width": 5 });
      C(30, -80, 6, OL);
      return box(88, 170);
    }
    if (K === "doorflat") {
      P("M-86,-2 h172 v-12 h-172 Z", "#FFD25A", st);
      return box(172, 16);
    }
    if (K === "tag") {
      P("M-26,-40 h36 l16,16 v24 h-52 Z", "#FFF6E4", st);
      C(12, -28, 4, OL);
      R(-16, -20, 28, 9, "#E2413B");
      return box(52, 40);
    }
    if (K === "chain") {
      for (i = 0; i < 4; i++) el("ellipse", { cx: -36 + i * 24, cy: -14, rx: 17, ry: i % 2 ? 6 : 12, fill: "none", stroke: "#8E97B5", "stroke-width": 8 }, k.body);
      return box(110, 28);
    }
    if (K === "sign") {
      R(-6, -70, 12, 70, "#8A5A36", st);
      R(-66, -134, 132, 66, "#FFF6E4", st);
      t.X(0, -87, 38, "#E2413B", s.text || "JAN 1");
      return box(132, 134);
    }
    [[-40, -20, 26], [0, -40, 34], [42, -20, 26], [-14, -12, 24], [18, -10, 24]].forEach(function(c) {
      k.noshard(C(c[0], c[1], c[2], "#FFFFFF", { opacity: 0.92 }));
    });
    return box(150, 76);
  });
})(typeof window !== "undefined" ? window : globalThis);
