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
  S.registerProp("ch1_money/do_bit", function(s, k) {
    var t = T(k.body), K = s.kind, w = 60, h = 60;
    if (K === "tank") {
      t.R(-74, -30, 136, 58, "#E0479A", so({ rx: 27 }));
      t.R(60, -11, 20, 20, "#8A90A8", so({ "stroke-width": 4 }));
      t.R(-50, -30, 14, 58, "#8A2A62");
      t.X(12, 15, 42, "#FFFFFF", "+5");
      w = 160;
    } else if (K === "claw") {
      t.R(-5, -160, 10, 132, "#C9CFDB", so({ "stroke-width": 4 }));
      t.R(-26, -44, 52, 22, "#8A90A8", so({ rx: 6 }));
      t.P("M-20,-24 Q-58,0 -40,34 M20,-24 Q58,0 40,34", "none", { stroke: OL, "stroke-width": 18, "stroke-linecap": "round" });
      t.P("M-20,-24 Q-58,0 -40,34 M20,-24 Q58,0 40,34", "none", { stroke: "#C9CFDB", "stroke-width": 9, "stroke-linecap": "round" });
      w = 90;
    } else if (K === "tow") {
      t.R(-6, -900, 12, 900, "#FFD45A", so({ "stroke-width": 4 }));
      t.R(-104, -58, 208, 62, "#FFD45A", so({ rx: 9 }));
      t.X(0, -10, 47, "#1D1228", "TOWED");
      w = 208;
    } else if (K === "hose") {
      var x = s.to[0], y = s.to[1], d = "M0,0 C10,-130 " + (x - 10) + "," + (y - 130) + " " + x + "," + y, a = el("path", { d, fill: "none", stroke: OL, "stroke-width": 27, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 2" }, k.body), b = el("path", { d, fill: "none", stroke: "#7DF0C0", "stroke-width": 16, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 2" }, k.body), bb = [0, 1, 2].map(function() {
        var g = el("g", {}, k.body);
        T(g).C(0, 0, 10, "#FFFFFF", so({ "stroke-width": 3 }));
        g.style.opacity = "0";
        return g;
      });
      var P = function(u) {
        var v = 1 - u;
        return { x: 3 * v * v * u * 10 + 3 * v * u * u * (x - 10) + u * u * u * x, y: -390 * v * v * u + 3 * v * u * u * (y - 130) + u * u * u * y };
      };
      later(function(tl) {
        tl.set([a, b], { attr: { "stroke-dashoffset": 1.03 }, opacity: 0 }, 0);
        tl.set([a, b], { opacity: 1 }, s.on[0]);
        tl.fromTo([a, b], { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 }, duration: s.on[1] - s.on[0], ease: "power2.out", immediateRender: false }, s.on[0]);
        bb.forEach(function(g, i) {
          tl.set(g, { opacity: 0 }, 0);
          tl.set(g, { opacity: 1 }, s.on[1]);
          for (var n = 0, u = s.on[1]; u < s.on[2]; u += 0.1, n++) tl.fromTo(g, P((n * 0.13 + i / 3) % 1), Object.assign({ duration: 0.1, ease: "none", immediateRender: false }, P(Math.min(1, (n * 0.13 + i / 3) % 1 + 0.13))), u);
        });
      });
      w = 300;
      h = 140;
    } else if (K === "leaf") {
      t.P("M0,14 Q-44,-10 -22,-52 Q0,-74 24,-50 Q44,-8 0,14 Z", "#7ED957", ST);
      t.P("M0,12 V-44 M0,-10 L-15,-26 M0,-18 L15,-34", "none", { stroke: "#D8F7B8", "stroke-width": 5, "stroke-linecap": "round" });
    }
    return box(w, h);
  });
})(typeof window !== "undefined" ? window : globalThis);
