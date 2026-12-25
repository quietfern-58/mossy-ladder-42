(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#0B1626", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  function show(e, t0, t1) {
    e.style.opacity = t0 > 0 ? "0" : "1";
    later(function(tl) {
      tl.set(e, { opacity: t0 > 0 ? 0 : 1 }, 0);
      if (t0 > 0) tl.set(e, { opacity: 1 }, t0);
      if (t1) tl.set(e, { opacity: 0 }, t1);
    });
  }
  function rnd(i, k) {
    var v = Math.sin(i * 127.1 + (k || 1) * 311.7) * 43758.5453;
    return v - Math.floor(v);
  }
  function ss(u) {
    u = Math.max(0, Math.min(1, u));
    return u * u * (3 - 2 * u);
  }
  function env(G, w, h, tone, stamp) {
    var t = T(G), a = tone === "paid" ? "#E8FBEF" : "#FBF7EE", c = tone === "paid" ? "#1F9D57" : "#E0322F";
    t.R(-w / 2, -h / 2, w, h, a, { rx: 4, stroke: OL, "stroke-width": 3.5 });
    t.P("M" + (-w / 2 + 3) + "," + (-h / 2 + 3) + " L0," + h * 0.08 + " L" + (w / 2 - 3) + "," + (-h / 2 + 3), "none", { stroke: "#AEB6C6", "stroke-width": 3, "stroke-linejoin": "round" });
    if (stamp) {
      var g = el("g", { transform: "translate(0," + h * 0.17 + ") rotate(-7)" }, G), q = T(g), f = h * 0.4;
      q.R(-w * 0.36, -f * 0.62, w * 0.72, f * 1.2, c, { rx: 4 });
      q.X(0, f * 0.3, f * 0.92, "#FFFFFF", stamp);
      return g;
    }
  }
  var ST = { stroke: OL, "stroke-width": 5, "stroke-linejoin": "round" };
  function so(o) {
    return Object.assign({}, ST, o || {});
  }
  S.registerProp("ch1_money/rf_bit", function(s, k) {
    var t = T(k.body), w = 60, h = 60, K = s.kind, c = { wood: ["#C98A4B", "#A66B33"], gold: ["#FFD24A", "#D99A1E"], red: ["#E3242B", "#A5121C"] }[K];
    if (c) {
      t.P("M-40,17 L30,-37 L40,-9 L-30,45 Z", c[0], ST);
      t.P("M-22,20 L24,-15", "none", { stroke: c[1], "stroke-width": 6, "stroke-linecap": "round" });
      w = 84;
      h = 84;
    } else if (K === "coin") {
      t.C(0, 0, 31, "#FFCB45", ST);
      t.C(0, 0, 20, "none", { stroke: "#C98A1E", "stroke-width": 5 });
      t.R(-4, -12, 8, 24, "#C98A1E", { rx: 3 });
      t.P("M-18,-14 q8,-10 18,-11", "none", { stroke: "#FFF6D0", "stroke-width": 5, "stroke-linecap": "round" });
    } else if (K === "hammer") {
      t.R(-6, -44, 12, 64, "#C98A4B", so({ rx: 4, "stroke-width": 4 }));
      t.R(-27, -62, 54, 26, "#8D97A8", so({ rx: 5, "stroke-width": 4 }));
      w = 54;
      h = 84;
    } else if (K === "drink") {
      t.P("M-20,-26 H20 L13,26 H-13 Z", "#FF9A4A", so({ "stroke-width": 4 }));
      t.P("M6,-26 L18,-58", "none", { stroke: "#FFFFFF", "stroke-width": 6, "stroke-linecap": "round" });
      t.C(-17, -28, 11, "#FFE04A", so({ "stroke-width": 4 }));
    } else if (K === "shades") {
      t.R(-34, -10, 30, 21, "#141018", { rx: 7 });
      t.R(4, -10, 30, 21, "#141018", { rx: 7 });
      t.R(-34, -11, 68, 6, "#141018");
      t.P("M-27,-3 l9,-4", "none", { stroke: "#FFFFFF", "stroke-width": 4, "stroke-linecap": "round" });
      w = 68;
      h = 22;
    } else if (K === "umbrella") {
      t.P("M0,40 V-30", "none", { stroke: "#FFF3D6", "stroke-width": 7, "stroke-linecap": "round" });
      t.P("M-46,-22 Q0,-78 46,-22 Q34,-32 23,-22 Q11,-32 0,-22 Q-11,-32 -23,-22 Q-34,-32 -46,-22 Z", "#FF5FA2", so({ "stroke-width": 4 }));
      w = 92;
      h = 100;
    } else if (K === "chair") {
      t.R(-66, -186, 40, 156, "#A5121C", so({ rx: 16 }));
      t.R(-62, -92, 134, 48, "#E3242B", so({ rx: 14 }));
      t.R(-50, -44, 14, 44, "#5B2A20", so({ "stroke-width": 4 }));
      t.R(46, -44, 14, 44, "#5B2A20", so({ "stroke-width": 4 }));
      w = 140;
      h = 186;
      return { top: -186, w, h, noLabel: true, outline: [[-66, 0], [-66, -186], [72, -90], [72, 0]] };
    } else if (K === "note") {
      t.R(-74, -40, 148, 80, "#FFF3D6", so({ rx: 8, "stroke-width": 4 }));
      t.X(0, 17, 48, "#E3242B", s.text || "LATER");
      w = 148;
      h = 80;
    } else if (K === "drop") {
      t.P("M0,-46 Q38,8 0,34 Q-38,8 0,-46 Z", "#7FD0FF", so({ "stroke-width": 5 }));
      t.P("M-9,10 q2,9 10,10", "none", { stroke: "#FFFFFF", "stroke-width": 5, "stroke-linecap": "round" });
      w = 56;
      h = 84;
    }
    return box(w, h);
  });
})(typeof window !== "undefined" ? window : globalThis);
