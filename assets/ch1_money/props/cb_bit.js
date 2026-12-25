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
  S.registerProp("ch1_money/cb_bit", function(s, k) {
    var t = T(k.body), K = s.kind, w = 80, h = 70;
    if (K === "bowl") {
      if (s.hook) t.P("M-30,-2 L0,-58 L30,-2 M0,-58 q14,-8 10,-20 q-10,-12 -20,0", "none", { stroke: OL, "stroke-width": 6, "stroke-linecap": "round" });
      var g = el("g", {}, k.body);
      T(g).P("M-14,-22 q-9,-12 0,-24 M12,-22 q-9,-12 0,-24", "none", { stroke: "#FFFFFF", "stroke-width": 7, "stroke-linecap": "round", opacity: 0.85 });
      later(function(tl) {
        for (var u = 0, n = 0; u < 37; u += 0.3, n++) tl.set(g, { y: n % 2 ? -6 : 0 }, u);
      });
      t = T(k.body);
      t.P("M-38,-10 H38 Q36,30 0,32 Q-36,30 -38,-10 Z", "#E2574C", ST);
      t.R(-42, -18, 84, 13, "#FFB43C", so({ rx: 6 }));
    } else if (K === "table") {
      [-70, 70].forEach(function(x) {
        t.R(x - 27, -74, 54, 74, "#B87843", ST);
        t.R(x - 27, -42, 54, 6, OL, { opacity: 0.4 });
      });
      t.R(-122, -98, 244, 26, "#12162C", so({ rx: 7, "stroke-width": 6 }));
      t.R(-108, -94, 216, 6, "#4A5688", { rx: 3 });
      t.R(44, -74, 66, 40, "#FFF3D6", so({ "stroke-width": 4 }));
      t.X(77, -44, 27, "#1D1228", '75"');
      w = 244;
      h = 100;
      return { top: -98, w, h, noLabel: true, outline: [[-122, 0], [-122, -98], [122, -98], [122, 0]] };
    } else if (K === "puff") {
      t.C(0, 0, 15, "#EAF4FF", { opacity: 0.85 });
      t.C(17, -9, 11, "#EAF4FF", { opacity: 0.8 });
      t.C(31, -17, 7, "#EAF4FF", { opacity: 0.75 });
    }
    return box(w, h);
  });
})(typeof window !== "undefined" ? window : globalThis);
