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
  S.registerProp("ch1_money/cb_cable", function(s, k) {
    var g = el("g", {}, k.body), A = s.pts, dd = function(x, y) {
      var sg = Math.max(66, 190 - Math.abs(x) * 0.6), c = Math.max(0, y);
      return "M0,0 C" + (x * 0.3).toFixed(1) + "," + (sg * 1.33 + y * 0.2).toFixed(1) + " " + (x * 0.7).toFixed(1) + "," + (sg * 1.33 + y * 0.8).toFixed(1) + " " + x + "," + y;
    }, d0 = dd(A[0][1], A[0][2]), a = el("path", { d: d0, fill: "none", stroke: OL, "stroke-width": 23, "stroke-linecap": "round" }, g), b = el("path", { d: d0, fill: "none", stroke: "#FF8A2B", "stroke-width": 13, "stroke-linecap": "round" }, g), p = el("g", {}, g);
    T(p).R(-13, -14, 30, 28, "#FF8A2B", so({ rx: 5 }));
    T(p).R(16, -9, 11, 5, "#C9CFDB");
    T(p).R(16, 4, 11, 5, "#C9CFDB");
    g.style.opacity = "0";
    later(function(tl) {
      tl.set(g, { opacity: 0 }, 0);
      tl.set(g, { opacity: 1 }, A[0][0]);
      for (var i = 1; i < A.length; i++) {
        var u = A[i - 1][0], D = Math.max(0.01, A[i][0] - u);
        tl.fromTo([a, b], { attr: { d: dd(A[i - 1][1], A[i - 1][2]) } }, { attr: { d: dd(A[i][1], A[i][2]) }, duration: D, ease: "none", immediateRender: false }, u);
        tl.fromTo(p, { x: A[i - 1][1], y: A[i - 1][2] }, { x: A[i][1], y: A[i][2], duration: D, ease: "none", immediateRender: false }, u);
      }
      var e = A[A.length - 1], x = e[1], y = e[2], sg = Math.max(66, 190 - Math.abs(x) * 0.6) * 1.33;
      (s.pulse || []).forEach(function(u2) {
        var c = el("g", {}, g);
        T(c).C(0, 0, 15, "#FFF3A8", so({ "stroke-width": 4 }));
        c.style.opacity = "0";
        tl.set(c, { opacity: 0 }, 0);
        tl.set(c, { opacity: 1 }, u2);
        tl.set(c, { opacity: 0 }, u2 + 0.4);
        var P = function(w) {
          var v = 1 - w;
          return { x: 3 * v * v * w * 0.3 * x + 3 * v * w * w * 0.7 * x + w * w * w * x, y: 3 * v * v * w * (sg + 0.2 * y) + 3 * v * w * w * (sg + 0.8 * y) + w * w * w * y };
        };
        for (var n = 0; n < 8; n++) tl.fromTo(c, P(n / 8), Object.assign({ duration: 0.05, ease: "none", immediateRender: false }, P((n + 1) / 8)), u2 + n * 0.05);
      });
    });
    return { top: -20, w: 240, h: 160, noLabel: true, outline: [[0, 140], [0, -20], [230, -20], [230, 140]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
