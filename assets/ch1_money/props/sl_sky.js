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
  S.registerProp("ch1_money/sl_sky", function(s, k) {
    var t = T(k.body), i;
    t.R(-1400, -1500, 2800, 1520, k.vgrad("#2F7FC4", "#BFEBF2"));
    for (i = 0; i < 7; i++) t.P("M" + (-700 + i * 220) + "," + (-90 - 170 * rnd(i, 2)) + " q14,-38 60,-28 q26,-34 68,-6 q48,-12 60,28 q26,4 26,10 Z", "#FFFFFF", { opacity: 0.7 });
    var g = el("g", { transform: "translate(380,0)" }, k.body), q = T(g);
    q.C(0, -70, 190, "#FFF2B0", { opacity: 0.35 });
    q.C(0, -70, 130, "#FFF2B0", { opacity: 0.45 });
    q.P("M-140,8 Q-90,-62 0,-66 Q100,-62 140,8 Z", "#FFD98A", ST);
    q.P("M-30,-56 q14,-60 -6,-116", "none", { stroke: OL, "stroke-width": 21, "stroke-linecap": "round" });
    q.P("M-30,-56 q14,-60 -6,-116", "none", { stroke: "#9A6238", "stroke-width": 12, "stroke-linecap": "round" });
    [[-74, 14], [-58, -34], [40, -38], [62, 12]].forEach(function(a) {
      q.P("M-36,-172 q" + a[0] * 0.5 + "," + (a[1] - 34) + " " + a[0] + "," + a[1] + " q" + -a[0] * 0.4 + ",-14 " + -a[0] + "," + -a[1] + " Z", "#2FA35B", so({ "stroke-width": 4 }));
    });
    q.R(52, -196, 9, 140, "#FFF3D6", so({ "stroke-width": 3 }));
    var fl = q.P("M61,-196 L142,-170 L61,-142 Z", "#E3242B", ST);
    later(function(tl) {
      for (var n = 0; n < 40; n++) tl.fromTo(fl, { scaleX: n % 2 ? 0.8 : 1, svgOrigin: "61 -170" }, { scaleX: n % 2 ? 1 : 0.8, svgOrigin: "61 -170", duration: 0.5, ease: "sine.inOut", immediateRender: false }, n * 0.5);
    });
    if (s.sign) {
      var SG = el("g", {}, k.body);
      t = T(SG);
      if (s.signOff) later(function(tl) {
        tl.fromTo(SG, { y: 0 }, { y: -400, duration: 0.4, ease: "power2.in", immediateRender: false }, s.signOff);
      });
      t.R(-500, -272, 700, 116, "#FFF3D6", so({ rx: 14, "stroke-width": 8 }));
      t.X(-150, -194, 57, "#1D1228", s.sign);
    }
    return { top: -1500, noLabel: true, outline: [[-1400, 20], [-1400, -1500], [1400, -1500], [1400, 20]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
