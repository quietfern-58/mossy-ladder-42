(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#141E33", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  S.registerProp("ch1_money/db_doors", function(s, k) {
    var t = T(k.body), W = 98;
    (s.open || []).forEach(function(q) {
      var y = -q[0] * 150 + 6, g = el("g", {}, k.body), h = T(g), i, d;
      h.R(-48, y, W, 140, "#0E1526", { rx: 7, stroke: "#C9A45A", "stroke-width": 4 });
      for (i = 0; i < 4; i++) {
        var e = el("g", { transform: "translate(" + (-10 + i * 7) + "," + (y + 36 + i * 26) + ") rotate(" + (-14 + i * 11) + ")" }, g);
        env(e, 78, 44, "due", i % 2 ? "DUE" : null);
      }
      g.style.opacity = "0";
      d = el("g", {}, k.body);
      h = T(d);
      h.R(50, y, W, 140, "#6E86AE", { rx: 7, stroke: OL, "stroke-width": 5 });
      h.R(70, y + 24, 58, 13, "#16213A", { rx: 5, stroke: "#C9A45A", "stroke-width": 3 });
      d.style.opacity = "0";
      later(function(tl) {
        tl.set(g, { opacity: 0 }, 0);
        tl.set(d, { opacity: 0 }, 0);
        tl.set([g, d], { opacity: 1 }, q[1]);
        tl.fromTo(d, { scaleX: -1, svgOrigin: "50 0" }, { scaleX: 1.12, duration: 0.1, ease: "power2.out", svgOrigin: "50 0", immediateRender: false }, q[1]);
        tl.to(d, { scaleX: 0.7, duration: 0.5, ease: "elastic.out(1,0.4)", svgOrigin: "50 0" }, q[1] + 0.1);
      });
    });
    if (s.name) {
      var y0 = -s.mine * 150 + 6;
      t.R(-34, y0 + 48, 70, 26, "#B04BD8", { rx: 5, stroke: OL, "stroke-width": 3 });
      t.X(1, y0 + 68, 20, "#FFFFFF", s.name);
    }
    return { top: -900, w: 98, h: 900, noLabel: true, outline: [[-50, 0], [-50, -900], [50, -900], [50, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
