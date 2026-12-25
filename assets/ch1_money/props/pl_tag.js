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
  S.registerProp("ch1_money/pl_tag", function(s, k) {
    var B = el("g", {}, k.body), t = T(B), N = s.n, bg = t.R(-125, 0, 250, 104, "#141A30", so({ rx: 16, "stroke-width": 8, stroke: s.c }));
    t.X(0, 38, s.name.length > 6 ? 34 : 40, s.c, s.name);
    t.X(82, 88, 33, "#AEB8D8", "m");
    var E = [], i, j, L = [];
    for (i = 0; i < N.length; i++) {
      if (i && !s.steps) {
        var a = N[i - 1], b = N[i], c = Math.max(1, Math.round(Math.abs(b[0] - a[0]) / 0.2));
        for (j = 1; j <= c; j++) L.push([a[0] + (b[0] - a[0]) * j / c, j === c ? b[1] : Math.round((a[1] + (b[1] - a[1]) * j / c) / 10) * 10]);
      } else L.push(N[i]);
    }
    L = L.filter(function(q, i2) {
      return !i2 || q[1] !== L[i2 - 1][1];
    });
    var cur = L.map(function(q, i2) {
      var g = el("g", {}, B);
      T(g).X(-20, 92, 58, "#FFFFFF", "" + q[1]);
      g.style.opacity = i2 ? "0" : "1";
      return g;
    });
    later(function(tl) {
      L.forEach(function(q, i2) {
        tl.set(cur[i2], { opacity: i2 ? 0 : 1 }, 0);
        if (i2) {
          tl.set(cur[i2 - 1], { opacity: 0 }, q[0]);
          tl.set(cur[i2], { opacity: 1 }, q[0]);
          if (s.steps) tl.fromTo(B, { scale: 1.16, svgOrigin: "0 52" }, { scale: 1, svgOrigin: "0 52", duration: 0.25, ease: "back.out(2)", immediateRender: false }, q[0]);
        }
      });
      if (s.win) tl.set(bg, { attr: { fill: "#1F7A45", stroke: "#FFE98A" } }, s.win);
      if (s.out) tl.set(bg, { attr: { fill: "#3A3F4C", stroke: "#7C8495" } }, s.out);
    });
    return { top: 0, w: 250, h: 104, noLabel: true, outline: [[-125, 104], [-125, 0], [125, 0], [125, 104]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
