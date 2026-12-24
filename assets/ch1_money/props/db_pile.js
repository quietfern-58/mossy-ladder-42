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
  S.registerProp("ch1_money/db_pile", function(s, k) {
    var fr = s.layer === "front", K = s.keys, c, r, G, g, cols = [], x, n = 0;
    k.body.style.opacity = "0";
    later(function(tl) {
      tl.set(k.body, { opacity: 0 }, 0);
      tl.set(k.body, { opacity: 1 }, s.from);
    });
    function H(q, x2) {
      return q[1] + (q[2] - q[1]) * ss((x2 - s.x0) / (s.x1 - s.x0));
    }
    for (c = 0; c < 22; c++) {
      x = -760 + c * 70 + (fr ? 34 : 0);
      G = el("g", {}, k.body);
      cols.push([G, x]);
      T(G).R(x - 44, 34, 88, 1100, fr ? "#D5DAE6" : "#AEB7CB");
    }
    for (r = fr ? 13 : 3; r >= 0; r--) for (c = 0; c < 22; c++) {
      n = c * 31 + r * 7 + (fr ? 500 : 0);
      x = cols[c][1];
      g = el("g", { transform: "translate(" + (x + (rnd(n, 2) - 0.5) * 26).toFixed(1) + "," + (r * 46 + rnd(n, 3) * 22 + 6).toFixed(1) + ") rotate(" + ((rnd(n, 4) - 0.5) * 56).toFixed(1) + ")" }, cols[c][0]);
      if (!fr) g.setAttribute("opacity", 0.86);
      env(g, 92, 58, "due", rnd(n, 5) > 0.42 ? "DUE" : null);
    }
    later(function(tl) {
      cols.forEach(function(o, i) {
        steps(tl, o[0], K, function(q) {
          var h = H(q, o[1]), z = h < 12 ? 0 : Math.min(1, h / 60);
          return { y: -h - z * (rnd(i, 9) - 0.5) * 34 + (h < 4 ? 60 : 0) + (fr ? 26 : 0) };
        });
      });
    });
    return { top: -700, noLabel: true, outline: [[-800, 0], [-800, -700], [800, -700], [800, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
