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
  S.registerProp("ch1_money/db_spout", function(s, k) {
    var L = s.land, N = 0;
    function hl(t) {
      var i = 0;
      while (i < L.length - 1 && L[i + 1][0] <= t) i++;
      var a = L[i], b = L[Math.min(i + 1, L.length - 1)], u = b[0] > a[0] ? Math.min(1, (t - a[0]) / (b[0] - a[0])) : 0;
      return a[1] + (b[1] - a[1]) * u;
    }
    (s.shots || []).forEach(function(q) {
      for (var j = 0; j < q[2]; j++) {
        var n = ++N, o = el("g", {}, k.body), g = el("g", {}, o), t0 = q[0] + j * 0.045 * Math.min(1, 9 / q[2]), y0 = -q[1] * 150 + 76, x1 = -40 - rnd(n, 1) * (q[3] || 420), up = 40 + rnd(n, 2) * 120, y1, d;
        y1 = -hl(t0 + 0.6) + 6;
        d = 0.26 + 0.2 * Math.sqrt(Math.max(0, y1 - y0 + up) / 300) + rnd(n, 3) * 0.12;
        env(g, 88, 56, "due", n % 3 ? "DUE" : null);
        o.style.opacity = "0";
        (function(o2, g2, t02, x12, y02, y12, up2, d2, n2) {
          later(function(tl) {
            var a = d2 * 0.34;
            tl.set(o2, { opacity: 0 }, 0);
            tl.set(o2, { opacity: 1 }, t02);
            tl.fromTo(o2, { x: -10 }, { x: x12, duration: d2, ease: "none", immediateRender: false }, t02);
            tl.fromTo(g2, { y: y02, rotation: 0 }, { y: y02 - up2, duration: a, ease: "power2.out", immediateRender: false }, t02);
            tl.fromTo(g2, { y: y02 - up2 }, { y: y12, duration: d2 - a, ease: "power1.in", immediateRender: false }, t02 + a);
            tl.fromTo(g2, { rotation: 0 }, { rotation: (rnd(n2, 5) - 0.5) * 520, duration: d2, ease: "none", immediateRender: false }, t02);
            tl.set(o2, { opacity: 0 }, t02 + d2 + 0.06);
          });
        })(o, g, t0, x1, y0, y1, up, d, n);
      }
    });
    return { top: -900, noLabel: true, outline: [[-500, 0], [-500, -900], [50, -900], [50, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
