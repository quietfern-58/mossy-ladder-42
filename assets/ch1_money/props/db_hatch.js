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
  S.registerProp("ch1_money/db_hatch", function(s, k) {
    var G = el("g", {}, k.body), w = s.w, t = T(G), i, cr = [], f = el("g", {}, G);
    t.R(-w, -46, w, 48, "#CFEAF7", { stroke: OL, "stroke-width": 4, opacity: 0.9 });
    t.R(-w, -54, w, 9, "#C98A4B", { stroke: OL, "stroke-width": 3 });
    t.R(-w, 0, w, 9, "#C98A4B", { stroke: OL, "stroke-width": 3 });
    t.R(-w / 2 - 5, -52, 10, 58, "#C98A4B", { stroke: OL, "stroke-width": 3 });
    [["M-160,-4 L-150,-20 L-162,-32 M-150,-20 L-134,-26", "#4E86A8"], ["M-134,-26 L-122,-38 M-162,-32 L-182,-24 L-196,-38 M-60,-4 L-70,-22 L-56,-38 M-70,-22 L-90,-28", "#4E86A8"], ["M-196,-38 L-208,-14 M-182,-24 L-176,-6 M-90,-28 L-98,-42 M-56,-38 L-38,-30 L-22,-42 M-38,-30 L-30,-8 L-12,-16 M-70,-22 L-46,-14", "#3F7698"]].forEach(function(q, n) {
      var p = t.P(q[0], "none", { stroke: q[1], "stroke-width": 4.5, "stroke-linecap": "round", "stroke-linejoin": "round" });
      p.style.opacity = "0";
      cr.push([p, (s.cracks || [])[n]]);
    });
    later(function(tl) {
      cr.forEach(function(c) {
        if (c[1] == null) return;
        tl.set(c[0], { opacity: 0 }, 0);
        tl.set(c[0], { opacity: 1 }, c[1]);
        tl.set(c[0], { opacity: 0 }, s.open);
      });
      (s.rattle || []).forEach(function(r) {
        tl.fromTo(G, { y: 0, rotation: 0, svgOrigin: "0 0" }, { y: -7, rotation: 1.6, duration: 0.07, ease: "power2.out", svgOrigin: "0 0", immediateRender: false }, r);
        tl.to(G, { y: 0, rotation: 0, duration: 0.18, ease: "bounce.out", svgOrigin: "0 0" }, r + 0.07);
      });
      tl.fromTo(G, { rotation: 0, svgOrigin: "0 0" }, { rotation: 128, duration: 0.3, ease: "power2.out", svgOrigin: "0 0", immediateRender: false }, s.open);
      tl.to(G, { rotation: 116, duration: 0.4, ease: "sine.inOut", svgOrigin: "0 0" }, s.open + 0.3);
    });
    return { top: -60, noLabel: true, outline: [[-w, 10], [-w, -56], [0, -56], [0, 10]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
