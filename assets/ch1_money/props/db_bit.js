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
  S.registerProp("ch1_money/db_bit", function(s, k) {
    var G = el("g", {}, k.body), t = T(G), K = s.kind, w = 92, h = 60;
    if (K === "bill") {
      env(G, 92, 60, "due", "DUE");
      var g2 = el("g", {}, G), m = env(g2, 92, 60, "paid", "PAID");
      g2.style.opacity = "0";
      later(function(tl) {
        tl.set(g2, { opacity: 0 }, 0);
        if (s.paid == null) return;
        tl.set(g2, { opacity: 1 }, s.paid);
        tl.fromTo(m, { scale: 2.1, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.12, ease: "power2.in", transformOrigin: "50% 50%", immediateRender: false }, s.paid - 0.02);
      });
    } else if (K === "peek") {
      t.P("M-34,0 L-30,34 H36 L32,0 Z", "#FBF7EE", { stroke: OL, "stroke-width": 3.5, "stroke-linejoin": "round" });
      t.R(-18, 9, 38, 17, "#E0322F", { rx: 3 });
      t.X(1, 23, 15, "#FFFFFF", "DUE");
      h = 34;
    } else if (K === "step") {
      t.P("M-46,-14 H46 L62,8 H-62 Z", "#DFF8E8", { stroke: OL, "stroke-width": 4, "stroke-linejoin": "round" });
      t.R(-62, 8, 124, 25, "#1F9D57", { rx: 4, stroke: OL, "stroke-width": 4 });
      t.X(0, 28, 22, "#FFFFFF", "PAID");
      w = 124;
      h = 44;
      if (s.press) later(function(tl) {
        s.press.forEach(function(p) {
          tl.fromTo(G, { y: 0 }, { y: 7, duration: 0.07, ease: "power2.out", immediateRender: false }, p);
          tl.to(G, { y: 0, duration: 0.2, ease: "power2.out" }, p + 0.07);
        });
      });
    } else if (K === "jan") {
      env(G, 104, 66, "due", "JAN");
      w = 104;
      h = 66;
      if (s.spin) later(function(tl) {
        steps(tl, G, s.spin, function(q) {
          return { rotation: q[1], svgOrigin: "0 0" };
        });
      });
    } else if (K === "jar") {
      var gl = "M-32,30 Q-32,42 -20,42 H20 Q32,42 32,30 V-22 Q32,-29 20,-31 H-20 Q-32,-29 -32,-22 Z", cid = "dbj" + Math.round((s.spin || [[0, 0], [1, 0]])[1][0] * 1e3), cp = el("clipPath", { id: cid }, G);
      el("path", { d: gl }, cp);
      t.P(gl, "#DCEBFA", { opacity: 0.5 });
      var ci = el("g", {}, el("g", { "clip-path": "url(#" + cid + ")" }, G));
      for (var j = 0; j < (s.fill || 5); j++) T(ci).R(-60, 32 - j * 7, 120, 6, "#F2B33D", { rx: 2, stroke: "#A9782A", "stroke-width": 1.5 });
      t.P(gl, "none", { stroke: "#F4FAFF", "stroke-width": 5, "stroke-linejoin": "round" });
      t.R(-24, -43, 48, 11, "#4A3B2A", { rx: 4, stroke: OL, "stroke-width": 2.5 });
      w = 64;
      h = 86;
      if (s.spin) later(function(tl) {
        steps(tl, G, s.spin, function(q) {
          return { rotation: q[1], svgOrigin: "0 0" };
        });
        steps(tl, ci, s.spin, function(q) {
          return { rotation: -q[1], svgOrigin: "0 0" };
        });
      });
    } else if (K === "jar1") {
      t.P("M-32,-12 Q-32,0 -20,0 H20 Q32,0 32,-12 V-64 Q32,-71 20,-73 H-20 Q-32,-71 -32,-64 Z", "#DCEBFA", { opacity: 0.35 });
      t.C(0, -25, 21, "#FFC93C", { stroke: "#8A5A12", "stroke-width": 4 });
      t.C(0, -25, 13, "none", { stroke: "#FFE9A8", "stroke-width": 4 });
      t.P("M-9,-37 q5,-5 11,-4", "none", { stroke: "#FFFFFF", "stroke-width": 4, "stroke-linecap": "round" });
      t.P("M-32,-12 Q-32,0 -20,0 H20 Q32,0 32,-12 V-64 Q32,-71 20,-73 H-20 Q-32,-71 -32,-64 Z", "none", { stroke: "#F4FAFF", "stroke-width": 5, "stroke-linejoin": "round" });
      t.R(-24, -85, 48, 11, "#4A3B2A", { rx: 4, stroke: OL, "stroke-width": 2.5 });
      return box(64, 86);
    } else if (K === "cup") {
      t.R(-17, -18, 34, 36, "#FFFFFF", { rx: 6, stroke: OL, "stroke-width": 4 });
      t.P("M17,-10 q18,0 16,12 q-2,10 -16,9", "none", { stroke: OL, "stroke-width": 5 });
      t.R(-13, -18, 26, 8, "#6B4126");
      [-7, 7].forEach(function(x, i) {
        var p = t.P("M" + x + ",-26 q-7,-9 0,-17 q7,-8 0,-17", "none", { stroke: "#FFFFFF", "stroke-width": 4, "stroke-linecap": "round", opacity: 0.6 });
        later(function(tl) {
          for (var n = 0; n < 24; n++) tl.fromTo(p, { y: 4, opacity: 0.65 }, { y: -9, opacity: 0.1, duration: 1.5, ease: "none", immediateRender: false }, n * 1.55 + i * 0.4);
        });
      });
      w = 48;
      h = 40;
    }
    return { top: K === "step" ? -14 : -h / 2, w, h, noLabel: true, outline: [[-w / 2, h / 2], [-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
