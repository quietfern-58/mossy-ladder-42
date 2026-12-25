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
  S.registerProp("ch1_money/do_ship", function(s, k) {
    var t = T(k.body);
    t.P("M-150,14 Q0,-26 150,14 Q120,66 0,70 Q-120,66 -150,14 Z", "#E0479A", ST);
    t.P("M-128,20 Q0,-6 128,20", "none", { stroke: "#FFB7DB", "stroke-width": 9 });
    t.R(-34, 62, 68, 18, "#8A2A62", so({ rx: 5 }));
    var W = [el("g", {}, k.body), el("g", {}, k.body)];
    [-104, -52, 0, 52, 104].forEach(function(x, i) {
      T(W[i % 2]).C(x, 40, 9, "#FFF1A8", so({ "stroke-width": 3 }));
    });
    t = T(k.body);
    t.R(-196, 72, 392, 0, OL);
    var E = s.signs.map(function(q, i) {
      var g = el("g", {}, k.body), a = T(g), w = 40 + q[1].length * 25;
      a.R(-w / 2, 26, w, 52, i % 2 ? "#C92F43" : "#1F9D57", so({ rx: 10 }));
      a.X(0, 66, 39, "#FFFFFF", q[1]);
      g.style.opacity = i ? "0" : "1";
      return g;
    });
    later(function(tl) {
      s.signs.forEach(function(q, i) {
        tl.set(E[i], { opacity: i ? 0 : 1 }, 0);
        if (i) {
          tl.set(E[i - 1], { opacity: 0 }, q[0]);
          tl.set(E[i], { opacity: 1 }, q[0]);
        }
      });
      for (var u = 0, n = 0; u < 37; u += 0.2, n++) W.forEach(function(g, m) {
        tl.set(g, { opacity: (n + m) % 2 ? 1 : 0.4 }, u);
      });
    });
    return { top: -20, w: 300, h: 100, noLabel: true, outline: [[-150, 80], [-150, -20], [150, -20], [150, 80]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
