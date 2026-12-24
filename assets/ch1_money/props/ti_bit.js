(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#101A33", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  S.registerProp("ch1_money/ti_bit", function(s, k) {
    var G = el("g", {}, k.body), t = T(G), R = t.R, P = t.P, C = t.C, K = s.kind, i, st = { stroke: OL, "stroke-width": 5, "stroke-linejoin": "round" }, keyd = function(t2, x, y) {
      t2.C(x, y, 13, "none", { stroke: OL, "stroke-width": 10 });
      t2.C(x, y, 13, "none", { stroke: "#FFE27A", "stroke-width": 5 });
      t2.R(x - 9, y + 12, 18, 30, "#1B2036", { rx: 6, stroke: "#FFE27A", "stroke-width": 4 });
      t2.C(x, y + 22, 4, "#E2413B");
    };
    if (K === "bow" || K === "ribbon") {
      P("M0,-16 q-60,-50 -64,-10 q-2,28 64,10 q60,-50 64,-10 q2,28 -64,10 Z", "#E2413B", st);
      C(0, -16, 12, "#FF7A6B", st);
      if (K === "bow") keyd(t, 0, -46);
      return box(130, 80);
    }
    if (K === "keys") {
      keyd(t, 0, 0);
      return { top: -18, w: 36, h: 62, noLabel: true, outline: [[-18, 44], [-18, -18], [18, -18], [18, 44]] };
    }
    if (K === "tag") {
      R(-6, -120, 12, 122, "#C9CED8", st);
      R(-84, -196, 168, 82, "#FFFFFF", Object.assign({ rx: 10 }, st));
      t.X(0, -150, 46, "#E2413B", "0%");
      t.X(0, -124, 24, OL, "DOWN");
      return box(168, 196);
    }
    if (K === "hole") {
      P("M-66,0 L-44,-11 L-8,-14 L30,-10 L64,-2 L48,12 L6,16 L-40,12 Z", "#14466B", { stroke: "#EAF9FF", "stroke-width": 6, "stroke-linejoin": "round" });
      P("M-40,3 q12,-6 24,0 t24,0 t24,0", "none", { stroke: "#8FD0EA", "stroke-width": 4, "stroke-linecap": "round" });
      return { top: -14, w: 130, h: 30, noLabel: true, outline: [[-66, 16], [-66, -14], [64, -14], [64, 16]] };
    }
    if (K === "icicle") {
      P("M-8,0 H8 L1,34 Z", "#CFF3FF", { stroke: OL, "stroke-width": 3.5, "stroke-linejoin": "round" });
      return { top: 0, w: 16, h: 34, noLabel: true, outline: [[-8, 34], [-8, 0], [8, 0], [8, 34]] };
    }
    if (K === "note") {
      P("M-6,0 V-44 L22,-52 V-10", "none", { stroke: OL, "stroke-width": 12, "stroke-linejoin": "round" });
      P("M-6,0 V-44 L22,-52 V-10", "none", { stroke: "#FFE27A", "stroke-width": 6, "stroke-linejoin": "round" });
      C(-13, 0, 9, "#FFE27A", st);
      C(15, -9, 9, "#FFE27A", st);
      return box(44, 60);
    }
    if (K === "honk") {
      P("M0,0 l26,-20 M4,14 h36 M0,28 l26,20", "none", { stroke: "#FFE27A", "stroke-width": 9, "stroke-linecap": "round" });
      return box(44, 60);
    }
    if (K === "fish") {
      P("M-46,0 Q-6,-34 34,-4 L60,-26 L56,2 L60,28 L34,8 Q-6,34 -46,0 Z", "#FF9E5E", st);
      C(-24, -5, 7, "#FFFFFF", { stroke: OL, "stroke-width": 3 });
      C(-26, -5, 3, OL);
      P("M-6,-12 q8,12 0,24", "none", { stroke: "#D8662A", "stroke-width": 5 });
      return { top: -30, w: 110, h: 60, noLabel: true, outline: [[-46, 28], [-46, -28], [60, -28], [60, 28]] };
    }
    var N = s.n || 16, z = +(s.size || 1), col = el("g", {}, G);
    T(col).P("M-60,30 Q-44,-60 -64,-120 Q-30,-90 -16,-190 Q0,-110 22,-220 Q30,-110 62,-130 Q44,-50 60,30 Z", "#BFEAF8", { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round", opacity: 0.95 });
    col.style.opacity = "0";
    later(function(tl) {
      var O = { immediateRender: false };
      tl.set(col, { opacity: 0 }, 0);
      tl.set(col, { opacity: 1 }, s.at);
      tl.fromTo(col, { scaleX: 0.5 * z, scaleY: 0.1, svgOrigin: "0 30" }, Object.assign({ scaleX: z, scaleY: z, svgOrigin: "0 30", duration: 0.2, ease: "power2.out" }, O), s.at);
      tl.fromTo(col, { scaleX: z, scaleY: z, svgOrigin: "0 30" }, Object.assign({ scaleX: 1.3 * z, scaleY: 0.02, svgOrigin: "0 30", duration: 0.36, ease: "power2.in" }, O), s.at + 0.2);
      tl.set(col, { opacity: 0 }, s.at + 0.56);
    });
    for (i = 0; i < N; i++) (function(i2) {
      var g = el("g", {}, G), r = 6 + i2 * 5 % 9;
      T(g).C(0, 0, r, i2 % 3 ? "#DDF6FF" : "#8FD0EA", { stroke: OL, "stroke-width": 3 });
      g.style.opacity = "0";
      var x = (-1 + 2 * (i2 * 7 % N) / (N - 1)) * 190 * z, up = (110 + i2 * 71 % 210) * z, f = 0.62 + i2 % 5 * 0.08;
      later(function(tl) {
        var O = { immediateRender: false };
        tl.set(g, { opacity: 0 }, 0);
        tl.set(g, { opacity: 1 }, s.at);
        tl.fromTo(g, { x: 0 }, Object.assign({ x, duration: f, ease: "none" }, O), s.at);
        tl.fromTo(g, { y: 20 }, Object.assign({ y: -up, duration: f * 0.45, ease: "power2.out" }, O), s.at);
        tl.fromTo(g, { y: -up }, Object.assign({ y: 34, duration: f * 0.55, ease: "power2.in" }, O), s.at + f * 0.45);
        tl.set(g, { opacity: 0 }, s.at + f);
      });
    })(i);
    return { top: -40, w: 40, h: 40, noLabel: true, outline: [[-20, 0], [-20, -40], [20, -40], [20, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
