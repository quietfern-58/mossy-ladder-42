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
  S.registerProp("ch1_money/rf_tub", function(s, k) {
    var B = el("g", {}, k.body), t = T(B), i;
    if (s.part === "back") {
      t.P("M-128,-112 Q0,-146 128,-112 V-60 H-128 Z", "#2C6E86", ST);
      var w = T(B).R(-118, -112, 236, 60, "#63D7F0");
      for (i = 0; i < 9; i++) (function(i2) {
        var c = T(B).C(-96 + i2 * 24, -110, 8 + 7 * rnd(i2, 2), "#E9FBFF", { stroke: OL, "stroke-width": 3 });
        later(function(tl) {
          for (var n = 0; n < 40; n++) tl.fromTo(c, { y: 0, opacity: 1 }, { y: -26 - 20 * rnd(i2, 3), opacity: 0, duration: 0.8, ease: "power1.out", immediateRender: false }, rnd(i2, 4) * 0.8 + n * 0.92);
        });
      })(i);
    } else {
      t.P("M-132,-108 H132 L116,0 H-116 Z", "#3A8FA8", ST);
      for (i = -3; i < 4; i++) t.P("M" + i * 33 + ",-104 L" + i * 30 + ",-4", "none", { stroke: "#2C6E86", "stroke-width": 5 });
      t.R(-138, -120, 276, 22, "#FFF3D6", so({ rx: 11 }));
      t.P("M112,-60 q46,8 44,-58 q-2,-58 32,-62 q30,2 26,34", "none", { stroke: OL, "stroke-width": 31, "stroke-linecap": "round" });
      t.P("M112,-60 q46,8 44,-58 q-2,-58 32,-62 q30,2 26,34", "none", { stroke: "#FF7FB4", "stroke-width": 21, "stroke-linecap": "round" });
      t.P("M206,-150 l16,4 l-12,26 q-14,-6 -4,-30 Z", "#2A2130");
      t.C(194, -170, 5, OL);
    }
    later(function(tl) {
      if (s.bob) for (var n = 0; n < 16; n++) tl.fromTo(B, { rotation: n % 2 ? 4 : -4, svgOrigin: "0 0" }, { rotation: n % 2 ? -4 : 4, svgOrigin: "0 0", duration: 0.6, ease: "sine.inOut", immediateRender: false }, s.bob + n * 0.6);
    });
    return { top: -140, w: 276, h: 140, noLabel: true, outline: [[-130, 0], [-138, -120], [138, -120], [130, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
