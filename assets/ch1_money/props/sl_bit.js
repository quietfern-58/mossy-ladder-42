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
  S.registerProp("ch1_money/sl_bit", function(s, k) {
    var t = T(k.body), K = s.kind, w = 50, h = 50;
    if (K === "oar") {
      t.R(-6, -92, 12, 176, "#C98A4B", so({ rx: 5, "stroke-width": 4 }));
      t.R(-19, 74, 38, 72, "#FFF3D6", so({ rx: 14, "stroke-width": 4 }));
      h = 230;
    } else if (K === "bucket" || K === "bucketup") {
      var g = el("g", K === "bucketup" ? { transform: "scale(1.15,-1.15)" } : {}, k.body);
      t = T(g);
      t.P("M-36,-10 H36 L26,50 H-26 Z", "#C9CFDB", ST);
      t.R(-40, -16, 80, 13, "#8D97A8", so({ rx: 5, "stroke-width": 4 }));
      if (K === "bucket") t.P("M-34,-12 Q0,-58 34,-12", "none", { stroke: OL, "stroke-width": 5 });
      w = 80;
      h = 100;
    } else if (K === "wheel") {
      t.C(0, 0, 40, "none", { stroke: OL, "stroke-width": 22 });
      t.C(0, 0, 40, "none", { stroke: "#FFCB45", "stroke-width": 13 });
      t.P("M-34,0 H34 M0,0 V34", "none", { stroke: "#FFCB45", "stroke-width": 10 });
      w = 100;
      h = 100;
    } else if (K === "cork") {
      t.R(-14, -18, 28, 36, "#D9A066", so({ rx: 5, "stroke-width": 4 }));
      t.R(-14, -5, 28, 7, "#A66B33");
    } else if (K === "drops") {
      [[-26, 6, 15], [4, -14, 20], [30, 10, 13]].forEach(function(q) {
        t.C(q[0], q[1], q[2], "#8FDCFF", so({ "stroke-width": 4 }));
      });
      w = 80;
      h = 60;
    } else if (K === "note") {
      t.P("M-8,22 V-34 L26,-42 V12", "none", { stroke: OL, "stroke-width": 9 });
      t.C(-17, 24, 13, OL);
      t.C(17, 14, 13, OL);
    } else if (K === "flag") {
      t.R(-5, -190, 10, 196, "#FFF3D6", so({ "stroke-width": 4 }));
      t.P("M5,-190 L130,-152 L5,-112 Z", "#E3242B", ST);
      t.X(44, -139, 37, "#FFFFFF", "1");
      w = 130;
      h = 196;
    } else if (K === "puff") {
      [[-20, 0, 24], [14, -14, 30], [36, 10, 20]].forEach(function(q) {
        t.C(q[0], q[1], q[2], "#5C6270", so({ "stroke-width": 4 }));
      });
      w = 100;
      h = 70;
    }
    return box(w, h);
  });
})(typeof window !== "undefined" ? window : globalThis);
