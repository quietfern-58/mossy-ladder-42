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
  S.registerProp("ch1_money/rf_roof", function(s, k) {
    var W = 186, H = 158, c = { wood: ["#C98A4B", "#A66B33"], gold: ["#FFD24A", "#D99A1E"], red: ["#E3242B", "#A5121C"] }[s.tone], P = [], N = s.n, i;
    function slab(G, i2) {
      var d = i2 % 2 ? 1 : -1, r = s.tone === "red" ? 2 - Math.floor(i2 / 2) : Math.floor(i2 / 2), a = r / 3, b = (r + 1) / 3, X = function(u) {
        return d * W * (1 - u);
      }, Y = function(u) {
        return 6 - H * u;
      };
      T(G).P("M" + X(a) + "," + Y(a) + " L" + (r === 2 ? 0 : X(b)) + "," + Y(b) + " v-40 L" + (X(a) + d * 8) + "," + (Y(a) - 34) + " Z", c[0], ST);
      var m = (a + b) / 2;
      T(G).P("M" + X(a + 0.07) + "," + (Y(a + 0.07) - 13) + " L" + X(b - 0.05) + "," + (Y(b - 0.05) - 13), "none", { stroke: c[1], "stroke-width": 6, "stroke-linecap": "round" });
      [0.1, 0.23].forEach(function(u) {
        T(G).C(X(a + u), Y(a + u) - 24, 4.5, "#FFF6D0", { stroke: OL, "stroke-width": 2 });
      });
      return [X(m), Y(m) - 20];
    }
    if (s.frame !== false) {
      T(k.body).P("M" + -W + ",4 L0," + (-H + 4) + " L" + W + ",4", "none", { stroke: OL, "stroke-width": 17, "stroke-linejoin": "round", "stroke-linecap": "round" });
      T(k.body).P("M" + -W + ",4 L0," + (-H + 4) + " L" + W + ",4", "none", { stroke: "#E9D3AE", "stroke-width": 9, "stroke-linejoin": "round", "stroke-linecap": "round" });
    }
    if (s.chain) T(k.body).C(0, -H - 46, 19, "none", { stroke: "#3A3F52", "stroke-width": 10 });
    for (i = 0; i < 6; i++) {
      var g = el("g", {}, k.body), p = slab(g, i);
      P.push([g, p]);
      g.style.opacity = N[0][1] > i ? "1" : "0";
    }
    later(function(tl) {
      P.forEach(function(q, i2) {
        tl.set(q[0], { opacity: N[0][1] > i2 ? 1 : 0 }, 0);
        for (var n = 1; n < N.length; n++) {
          var was = N[n - 1][1] > i2, is = N[n][1] > i2, o = q[1][0] + " " + q[1][1];
          if (is && !was) {
            tl.set(q[0], { opacity: 1 }, N[n][0]);
            tl.fromTo(q[0], { scale: 1.35, svgOrigin: o }, { scale: 1, svgOrigin: o, duration: 0.16, ease: "back.out(2)", immediateRender: false }, N[n][0]);
          }
          if (was && !is) tl.set(q[0], { opacity: 0 }, N[n][0]);
        }
      });
    });
    return { top: -H - 60, w: 2 * W, h: H + 60, noLabel: true, outline: [[-W, 6], [0, -H - 40], [W, 6]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
