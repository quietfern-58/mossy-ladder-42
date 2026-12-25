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
  S.registerProp("ch1_money/cr_sky", function(s, k) {
    var t = T(k.body), i, x, y;
    t.R(-1400, -2200, 2800, 2220, k.vgrad("#141B3F", "#3A3566"));
    for (i = 0; i < 40; i++) t.C(-1e3 + rnd(i, 2) * 2e3, -1900 + rnd(i, 3) * 1100, 3 + 3 * rnd(i, 4), "#E8E4FF", { opacity: 0.6 });
    for (i = 0; i < 9; i++) {
      x = -1080 + i * 240;
      var h = 420 + 170 * rnd(i, 5);
      t.R(x, -h, 236, h, i % 2 ? "#2B2B55" : "#25264B");
      t.P("M" + (x - 14) + "," + -h + " L" + (x + 118) + "," + (-h - 110) + " L" + (x + 250) + "," + -h + " Z", "#1E1E3E");
      for (y = 0; y < 3; y++) {
        t.R(x + 40, -h + 50 + y * 120, 48, 62, rnd(i * 3 + y, 6) > 0.6 ? "#7A6A55" : "#1B1C3A", { rx: 5 });
        t.R(x + 146, -h + 50 + y * 120, 48, 62, "#1B1C3A", { rx: 5 });
      }
    }
    t.R(-1400, -6, 2800, 1700, k.vgrad("#5A5478", "#37345A"));
    for (i = 0; i < 46; i++) t.R(-1300 + rnd(i, 7) * 2600, 30 + rnd(i, 8) * 760, 74, 24, "#2E2B4D", { rx: 11, opacity: 0.45 });
    t.R(-1400, -6, 2800, 12, "#7A739C");
    var L = [];
    [[-820, 220], [-300, 210], [230, 220], [760, 210]].forEach(function(q, n) {
      t.P("M" + q[0] + ",-900 q260," + q[1] * 0.75 + " 530,0", "none", { stroke: "#14142E", "stroke-width": 5 });
      for (i = 1; i < 4; i++) {
        var u = i / 4, g = el("g", { transform: "translate(" + (q[0] + 530 * u) + "," + (-900 + q[1] * 1.5 * u * (1 - u)) + ")" }, k.body), a = T(g);
        a.R(-22, 6, 44, 54, "#5B4A5E", so({ rx: 17, "stroke-width": 4 }));
        var on = el("g", {}, g);
        T(on).C(0, 33, 62, "#FFB45C", { opacity: 0.13 });
        T(on).R(-22, 6, 44, 54, (n + i) % 2 ? "#D98A3D" : "#C96A4A", so({ rx: 17, "stroke-width": 4 }));
        L.push(on);
      }
    });
    var dk = t.R(-1400, -2200, 2800, 4e3, "#080A1E", { opacity: 0 });
    if (s.off) later(function(tl) {
      L.forEach(function(g, i2) {
        tl.set(g, { opacity: 1 }, 0);
        tl.set(g, { opacity: 0 }, s.off + 0.02 * i2);
      });
      tl.fromTo(dk, { opacity: 0 }, { opacity: 0.5, duration: 0.35, immediateRender: false }, s.off);
    });
    return { top: -2200, noLabel: true, outline: [[-1400, 20], [-1400, -2200], [1400, -2200], [1400, 20]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
