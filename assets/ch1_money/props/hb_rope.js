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
  S.registerProp("ch1_money/hb_rope", function(s, k) {
    var G = el("g", {}, k.body), a = s.x0, b = s.x1, K = s.keys, cut = s.cut || 0, L = [], i;
    function st(q) {
      var d = Math.hypot(q[1] - a, q[2]) || 1;
      return [a + cut * (q[1] - a) / d, cut * q[2] / d];
    }
    function seg(w, c) {
      return [el("line", { x1: st(K[0])[0], y1: st(K[0])[1], x2: K[0][1], y2: K[0][2], stroke: c, "stroke-width": w, "stroke-linecap": "round" }, G), el("line", { x1: K[0][1], y1: K[0][2], x2: b, y2: 0, stroke: c, "stroke-width": w, "stroke-linecap": "round" }, G)];
    }
    L = [seg(17, OL), seg(9, s.c || "#D9B27A")];
    T(G).C(b, 0, 11, "#8D97A8", so({ "stroke-width": 4 }));
    var H = null;
    if (s.snap) {
      H = el("g", {}, k.body);
      [[17, OL], [9, s.c || "#D9B27A"]].forEach(function(q) {
        T(H).P("M" + b + ",0 Q" + (b - 250) + ",26 " + (b - 520) + ",0 T" + (b - 900) + ",10", "none", { stroke: q[1], "stroke-width": q[0], "stroke-linecap": "round" });
      });
      for (i = -2; i < 3; i++) T(H).P("M" + (b - 900) + ",10 q-22," + i * 5 + " -40," + i * 15, "none", { stroke: "#D9B27A", "stroke-width": 4, "stroke-linecap": "round" });
      H.style.opacity = "0";
    }
    later(function(tl) {
      for (var n = 0; n < K.length - 1; n++) {
        var p = K[n], q = K[n + 1], d = q[0] - p[0];
        if (d <= 0) continue;
        L.forEach(function(o2) {
          tl.fromTo(o2[0], { attr: { x1: st(p)[0], y1: st(p)[1], x2: p[1], y2: p[2] } }, { attr: { x1: st(q)[0], y1: st(q)[1], x2: q[1], y2: q[2] }, duration: d, ease: "none", immediateRender: false }, p[0]);
          tl.fromTo(o2[1], { attr: { x1: p[1], y1: p[2] } }, { attr: { x1: q[1], y1: q[2] }, duration: d, ease: "none", immediateRender: false }, p[0]);
        });
      }
      if (H) {
        var o = b + " 0", u = s.snap;
        tl.set(H, { opacity: 0 }, 0);
        tl.set(G, { opacity: 0 }, u);
        tl.set(H, { opacity: 1 }, u);
        tl.fromTo(H, { rotation: 0, svgOrigin: o }, { rotation: -96, svgOrigin: o, duration: 0.42, ease: "power2.in", immediateRender: false }, u);
        tl.to(H, { rotation: -83, svgOrigin: o, duration: 0.3, ease: "power2.out" }, u + 0.42);
        tl.to(H, { rotation: -92, svgOrigin: o, duration: 0.45, ease: "sine.inOut" }, u + 0.72);
        tl.to(H, { rotation: -88, svgOrigin: o, duration: 0.6, ease: "sine.inOut" }, u + 1.17);
        tl.to(H, { rotation: -90, svgOrigin: o, duration: 0.7, ease: "sine.inOut" }, u + 1.77);
      }
    });
    return { top: -10, w: 10, h: 10, noLabel: true, outline: [[-5, 5], [-5, -5], [5, -5], [5, 5]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
