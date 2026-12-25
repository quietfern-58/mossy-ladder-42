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
  S.registerProp("ch1_money/cr_sign", function(s, k) {
    var t = T(k.body), i, H = s.posts;
    t.R(-262, 60, 22, H - 60, "#8A6420", so({ "stroke-width": 5 }));
    t.R(240, 60, 22, H - 60, "#8A6420", so({ "stroke-width": 5 }));
    var ray = el("g", {}, k.body);
    T(ray).P("M-250,70 H250 L420," + (H + 60) + " H-420 Z", "#FFE27A", { opacity: 0.28 });
    T(ray).C(0, 0, 420, "#FFE27A", { opacity: 0.2 });
    ray.style.opacity = "0";
    t.R(-292, -92, 584, 184, "#C08A1E", so({ rx: 22, "stroke-width": 10 }));
    t.R(-262, -62, 524, 124, "#4A2F2A", so({ rx: 10, "stroke-width": 5 }));
    for (i = 0; i < 7; i++) t.R(-240 + i * 70, 40, 60, 6, "#7A5148");
    var A = [], P = [];
    for (i = 0; i < 15; i++) {
      P.push([-272 + i * 38.9, -77]);
      P.push([-272 + i * 38.9, 77]);
    }
    P.push([-277, -26], [-277, 26], [277, -26], [277, 26]);
    P.forEach(function(q) {
      t.C(q[0], q[1], 9, "#6E5A3A", so({ "stroke-width": 3 }));
    });
    var on = [el("g", {}, k.body), el("g", {}, k.body)];
    P.forEach(function(q, n) {
      T(on[n >> 1 & 1]).C(q[0], q[1], 10, "#FFF6B8", so({ "stroke-width": 3 }));
    });
    on.forEach(function(g) {
      g.style.opacity = "0";
    });
    if (s.on) later(function(tl) {
      tl.set(ray, { opacity: 0 }, 0);
      tl.set(ray, { opacity: 1 }, s.on);
      on.forEach(function(g, n) {
        tl.set(g, { opacity: 0 }, 0);
        for (var u = s.on, m = 0; u < 37; u += 0.24, m++) tl.set(g, { opacity: m < 3 || (m + n) % 2 ? 1 : 0.35 }, u);
      });
    });
    return { top: -92, w: 584, h: H + 92, noLabel: true, outline: [[-292, H], [-292, -92], [292, -92], [292, H]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
