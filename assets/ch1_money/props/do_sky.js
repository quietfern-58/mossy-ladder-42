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
  S.registerProp("ch1_money/do_sky", function(s, k) {
    var t = T(k.body), i, n;
    t.R(-1400, -2e3, 2800, 4e3, k.vgrad("#151A44", "#33285E"));
    t.P("M-900,-500 Q-200,-900 900,-300 Q300,-300 -100,-120 Q-600,60 -900,-500 Z", "#4A3A86", { opacity: 0.35 });
    t.C(410, -210, 46, "#8E86B8", so({ "stroke-width": 5 }));
    t.C(394, -222, 10, "#6F679B");
    t.C(424, -196, 7, "#6F679B");
    for (n = 0; n < 2; n++) (function(n2) {
      var g = el("g", {}, k.body), h = el("g", { transform: "translate(0,-1400)" }, g), sp = n2 ? 90 : 38;
      [g, h].forEach(function(q, m) {
        for (i = 0; i < (n2 ? 26 : 44); i++) {
          var y = -700 + rnd(i, 5 + n2) * 1400 - (m ? 0 : 0);
          if (n2) T(q).R(-640 + rnd(i, 8) * 1280, y, 5, 26, "#C9C4FF", { rx: 2, opacity: 0.75 });
          else T(q).C(-640 + rnd(i, 3) * 1280, y, 3 + 2 * rnd(i, 4), "#E9E6FF", { opacity: 0.7 });
        }
      });
      later(function(tl) {
        var d = 1400 / sp;
        for (var u = 0; u < 38; u += d) tl.fromTo(g, { y: 0 }, { y: 1400, duration: d, ease: "none", immediateRender: false }, u);
      });
    })(n);
    t = T(el("g", {}, k.body));
    t.C(0, 1870, 1260, "#5BC7E8", { opacity: 0.25 });
    t.C(0, 1870, 1210, "#2F7FC4", so({ "stroke-width": 8 }));
    t.P("M-560,800 q120,-80 260,-40 q90,30 210,-30 q80,60 -30,120 q-160,20 -240,110 q-160,30 -200,-160 Z M260,760 q140,-20 270,90 q40,110 -90,150 q-120,-40 -180,-240 Z", "#58B06B", so({ "stroke-width": 5 }));
    return { top: -2e3, noLabel: true, outline: [[-1400, 2e3], [-1400, -2e3], [1400, -2e3], [1400, 2e3]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
