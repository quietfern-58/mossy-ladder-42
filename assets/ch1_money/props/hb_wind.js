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
  S.registerProp("ch1_money/hb_wind", function(s, k) {
    for (var i = 0; i < 26; i++) (function(i2) {
      var y = (rnd(i2, 2) - 0.5) * s.h, g = el("g", {}, k.body), leaf = i2 % 4 === 0;
      if (leaf) T(g).P("M-13,0 Q0,-14 13,0 Q0,14 -13,0 Z", "#E0862F", { stroke: OL, "stroke-width": 3 });
      else T(g).P("M-90,0 Q-30,-14 20,0 T" + (90 + rnd(i2, 3) * 90) + ",0", "none", { stroke: "#DFF6FF", "stroke-width": 6, "stroke-linecap": "round", opacity: 0.65 });
      g.style.opacity = "0";
      later(function(tl) {
        var d = 0.42 + 0.2 * rnd(i2, 4), a = s.on[0], b = s.on[1];
        tl.set(g, { opacity: 0 }, 0);
        for (var u = a + rnd(i2, 5) * 0.6; u < b - 0.3; u += d + 0.15 + rnd(i2, 6) * 0.3) {
          tl.set(g, { opacity: 1 }, u);
          tl.fromTo(g, { x: s.w / 2, y, rotation: 0 }, { x: -s.w / 2, y: y + 60, rotation: leaf ? -700 : 0, duration: d, ease: "none", immediateRender: false }, u);
          tl.set(g, { opacity: 0 }, u + d);
        }
      });
    })(i);
    return { top: -5, w: 10, h: 10, noLabel: true, outline: [[-5, 5], [-5, -5], [5, -5], [5, 5]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
