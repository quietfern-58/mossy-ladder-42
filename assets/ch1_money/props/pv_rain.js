(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#1B1730", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  function coin(G, x, y, r) {
    var g = el("g", {}, G), t = T(g);
    t.C(x, y, r, "#F2B33D", { stroke: "#8E5F14", "stroke-width": 2.4 });
    t.C(x, y, r * 0.62, "none", { stroke: "#FFE08A", "stroke-width": 2.6 });
    return g;
  }
  function wheel(G, x, y, r, c) {
    var g = el("g", {}, G), t = T(g), i;
    for (i = 0; i < 6; i++) t.P("M" + x + "," + y + " L" + (x + Math.cos(i * 1.047) * r * 1.22) + "," + (y + Math.sin(i * 1.047) * r * 1.22), "none", { stroke: OL, "stroke-width": r * 0.3, "stroke-linecap": "round" });
    for (i = 0; i < 6; i++) t.P("M" + x + "," + y + " L" + (x + Math.cos(i * 1.047) * r * 1.22) + "," + (y + Math.sin(i * 1.047) * r * 1.22), "none", { stroke: c, "stroke-width": r * 0.16, "stroke-linecap": "round" });
    t.C(x, y, r * 0.78, "none", { stroke: OL, "stroke-width": r * 0.32 });
    t.C(x, y, r * 0.78, "none", { stroke: c, "stroke-width": r * 0.18 });
    t.C(x, y, r * 0.28, c, so({ "stroke-width": r * 0.08 }));
    return g;
  }
  S.registerProp("ch1_money/pv_rain", function(s, k) {
    var i, x, y, G = el("g", {}, k.body), t = T(G);
    for (i = 0; i < 46; i++) {
      x = -100 + rnd(i, 17) * 1500;
      y = -1500 + rnd(i, 18) * 1500;
      t.P("M" + x + "," + y + " l-11," + (50 + rnd(i, 19) * 36), "none", { stroke: "#DCE8FF", "stroke-width": 3.5, opacity: 0.42, "stroke-linecap": "round" });
    }
    later(function(tl) {
      for (var n = 0; n < 80; n++) tl.fromTo(G, { y: -200, x: 60 }, { y: 400, x: -70, duration: 0.48, ease: "none", immediateRender: false }, n * 0.48);
      if (s.gust) {
        tl.fromTo(G, { skewX: 0 }, { skewX: -34, duration: 0.18, immediateRender: false }, s.gust[0]);
        tl.to(G, { skewX: 0, duration: 0.4 }, s.gust[1]);
      }
    });
    for (i = 0; i < 14; i++) (function(i2) {
      var x2 = -60 + rnd(i2, 21) * 1200, y2 = 60 + rnd(i2, 22) * 260, c = el("ellipse", { cx: x2, cy: y2, rx: 17, ry: 5, fill: "none", stroke: "#DCE8FF", "stroke-width": 3 }, k.body);
      c.style.opacity = "0";
      later(function(tl) {
        tl.set(c, { opacity: 0 }, 0);
        for (var u = rnd(i2, 23) * 0.9; u < 36; u += 0.9 + rnd(i2, 24) * 0.5) tl.fromTo(c, { opacity: 0.8, scale: 0.2, svgOrigin: x2 + " " + y2 }, { opacity: 0, scale: 1.4, svgOrigin: x2 + " " + y2, duration: 0.5, ease: "power1.out", immediateRender: false }, u);
      });
    })(i);
    if (s.gust) for (i = 0; i < 9; i++) (function(i2) {
      var g = el("g", {}, k.body);
      T(g).P("M-14,0 Q0,-15 14,0 Q0,15 -14,0 Z", ["#E0862F", "#C65B5B", "#D9B23C"][i2 % 3], { stroke: OL, "stroke-width": 3 });
      g.style.opacity = "0";
      later(function(tl) {
        var u = s.gust[0] + rnd(i2, 25) * 0.35;
        tl.set(g, { opacity: 0 }, 0);
        tl.set(g, { opacity: 1 }, u);
        tl.fromTo(g, { x: -80, y: -120 - rnd(i2, 26) * 420, rotation: 0 }, { x: 1250, y: -60 - rnd(i2, 27) * 420, rotation: 900, duration: 0.9, ease: "power1.in", immediateRender: false }, u);
        tl.set(g, { opacity: 0 }, u + 0.9);
      });
    })(i);
    return { top: -10, w: 10, h: 10, noLabel: true, outline: [[-5, 5], [-5, -5], [5, -5], [5, 5]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
