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
  S.registerProp("ch1_money/cb_yard", function(s, k) {
    var t = T(k.body), i, x;
    if (s.part === "back") {
      t.R(-1400, -2400, 2800, 2500, k.vgrad("#0F1638", "#3A4A86"));
      for (i = 0; i < 40; i++) t.C(-640 + rnd(i, 2) * 1280, -1500 + rnd(i, 6) * 900, 2 + 2 * rnd(i, 4), "#DDE6FF", { opacity: 0.7 });
      t.C(0, -1010, 70, "#E9EDFF", so({ "stroke-width": 5 }));
      t.C(26, -1026, 58, "#1B2550", { opacity: 0.5 });
      for (i = -5; i < 6; i++) {
        x = i * 190;
        var h = 420 + 190 * rnd(i + 9, 3);
        t.R(x - 92, -h, 184, h, i % 2 ? "#222C5A" : "#1C254E", { opacity: 1 });
        t.P("M" + (x - 104) + "," + -h + " L" + x + "," + (-h - 96) + " L" + (x + 104) + "," + -h + " Z", "#C6D3F2");
        t.R(x - 50, -h + 60, 34, 46, "#0F1638");
        t.R(x + 16, -h + 60, 34, 46, "#0F1638");
      }
      t.R(-1400, -4, 2800, 1400, k.vgrad("#DCE7FA", "#8FA5D6"));
      t.P("M-1400,0 Q-700,-34 0,-8 Q700,-30 1400,0 V20 H-1400 Z", "#EDF3FF", so({ "stroke-width": 4 }));
      for (i = 0; i < 9; i++) t.P("M" + (-620 + i * 150) + "," + (90 + 90 * (i % 3)) + " q40,-16 90,0", "none", { stroke: "#B7C7EA", "stroke-width": 9, "stroke-linecap": "round" });
    } else for (var n = 0; n < 2; n++) (function(n2) {
      var g = el("g", {}, k.body);
      for (var m = 0; m < 2; m++) for (var j = 0; j < 26; j++) T(g).C(-640 + rnd(j, 3 + n2) * 1280, -2600 + rnd(j, 7 + n2) * 1500 + m * 1500, 4 + 3 * n2 + 2 * rnd(j, 2), "#F4F8FF", { opacity: 0.75 });
      var d = n2 ? 9 : 14;
      later(function(tl) {
        for (var u = 0; u < 38; u += d) tl.fromTo(g, { y: 0, x: 0 }, { y: 1500, x: 0, duration: d, ease: "none", immediateRender: false }, u);
      });
    })(n);
    return { top: -2400, noLabel: true, outline: [[-1400, 1390], [-1400, -2400], [1400, -2400], [1400, 1390]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
