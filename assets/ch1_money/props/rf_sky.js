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
  S.registerProp("ch1_money/rf_sky", function(s, k) {
    var t = T(k.body), i, x;
    t.R(-1400, -2600, 2800, 2700, k.vgrad("#3B4C7A", "#F29B6B"));
    for (i = 0; i < 9; i++) t.P("M" + (-1200 + i * 300) + ",-40 q150," + (-120 - 90 * rnd(i, 2)) + " 300,0 Z", i % 2 ? "#5D6F6A" : "#506260");
    for (i = 0; i < 16; i++) {
      x = -1e3 + i * 134;
      t.R(x - 6, -96, 12, 62, "#3D3140");
      t.C(x, -118, 40 + 14 * rnd(i, 3), i % 3 ? "#4B6B52" : "#58785A");
    }
    t.R(-1400, -52, 2800, 90, "#6E9B5B", so({ "stroke-width": 4 }));
    t.R(-1400, 34, 2800, 1500, k.vgrad("#4A5266", "#2A3042"));
    t.R(-1400, 30, 2800, 18, "#B9C1CF", so({ "stroke-width": 4 }));
    for (i = -8; i < 9; i++) t.R(i * 190 - 55, 330, 110, 18, "#F2D9A0", { rx: 6, opacity: 0.75 });
    t.R(-1400, 560, 2800, 18, "#B9C1CF", so({ "stroke-width": 4 }));
    t.R(-1400, 578, 2800, 700, "#55704E");
    var dk = T(k.body).R(-1400, -2600, 2800, 4200, "#131B3A", { opacity: 0 }), C0 = el("g", {}, k.body), glow = T(C0).P("M-900,-900 H900 V-120 Q0,150 -900,-120 Z", "#8FA7FF", { opacity: 0 }), q = T(C0);
    q.R(-1100, -1700, 2200, 1500, "#262C4B");
    var B = [[-560, -170, 190], [-330, -120, 170], [-120, -80, 190], [120, -90, 200], [350, -130, 180], [570, -180, 190], [-760, -230, 190], [780, -240, 190]];
    B.forEach(function(b) {
      q.C(b[0], b[1], b[2], "#262C4B", ST);
    });
    q.R(-1e3, -640, 2e3, 470, "#262C4B");
    B.forEach(function(b) {
      q.C(b[0] - 14, b[1] - 34, b[2] - 32, "#39426B");
    });
    q.R(-1e3, -700, 2e3, 470, "#39426B");
    [[-420, -330, 150], [-60, -390, 190], [330, -350, 160]].forEach(function(b) {
      q.C(b[0], b[1], b[2], "#4B5688");
    });
    var F = el("g", { transform: "translate(0,-150)" }, C0), e = T(F);
    e.P("M-250,-96 L-70,-34 Q-88,34 -160,30 Q-232,20 -250,-96 Z", "#FFE66B", so({ "stroke-width": 7 }));
    e.P("M250,-96 L70,-34 Q88,34 160,30 Q232,20 250,-96 Z", "#FFE66B", so({ "stroke-width": 7 }));
    e.C(-142, -14, 15, OL);
    e.C(142, -14, 15, OL);
    e.P("M-150,98 q38,-44 76,0 q38,-44 76,0 q38,-44 76,0 q38,-44 76,0", "none", { stroke: OL, "stroke-width": 13, "stroke-linecap": "round", "stroke-linejoin": "round" });
    var fl = T(k.body).R(-1400, -2600, 2800, 2600, "#DCE6FF", { opacity: 0 });
    var bolts = (s.flash || []).map(function(u, i2) {
      var g = el("g", { transform: "translate(" + [330, -400, 60, -250, 430, -60][i2 % 6] + ",0)" }, k.body);
      T(g).P("M0,-900 l-46,250 l52,-10 l-66,240 l130,-300 l-56,12 l60,-192 Z", "#FFF6B8", so({ "stroke-width": 6 }));
      g.style.opacity = "0";
      return g;
    });
    later(function(tl) {
      steps(tl, C0, s.cloud, function(a) {
        return { x: 0, y: a[1] };
      });
      for (var n = 0; n < 26; n++) tl.fromTo(F, { x: n % 2 ? 16 : -16 }, { x: n % 2 ? -16 : 16, duration: 1.5, ease: "sine.inOut", immediateRender: false }, n * 1.5);
      if (s.dark) tl.fromTo(dk, { opacity: 0 }, { opacity: 0.6, duration: s.dark[1] - s.dark[0], ease: "none", immediateRender: false }, s.dark[0]);
      (s.flash || []).forEach(function(u, i2) {
        tl.set(bolts[i2], { opacity: 0 }, 0);
        tl.set(bolts[i2], { opacity: 1 }, u);
        tl.set(bolts[i2], { opacity: 0 }, u + 0.2);
        tl.fromTo(fl, { opacity: 0.45 }, { opacity: 0, duration: 0.3, ease: "power1.out", immediateRender: false }, u);
        tl.fromTo(glow, { opacity: 0.8 }, { opacity: 0, duration: 0.4, ease: "power1.out", immediateRender: false }, u);
      });
      if (s.rage) {
        tl.fromTo(F, { scale: 1, svgOrigin: "0 0" }, { scale: 1.45, svgOrigin: "0 0", duration: 0.2, ease: "back.out(2)", immediateRender: false }, s.rage);
      }
    });
    if (s.sign) {
      var G = el("g", {}, k.body), w = T(G);
      w.R(-290, -1380, 10, 210, "#C9A45A", so({ "stroke-width": 3 }));
      w.R(280, -1380, 10, 210, "#C9A45A", so({ "stroke-width": 3 }));
      w.R(-400, -1176, 800, 128, "#FFF3D6", so({ rx: 14, "stroke-width": 8 }));
      w.X(0, -1083, 88, "#1D1228", s.sign);
      if (s.signOff) later(function(tl) {
        tl.set(G, { y: 0 }, 0);
        tl.fromTo(G, { y: 0 }, { y: -700, duration: 0.5, ease: "power2.in", immediateRender: false }, s.signOff);
      });
    }
    return { top: -2600, noLabel: true, outline: [[-1400, 1500], [-1400, -2600], [1400, -2600], [1400, 1500]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
