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
  S.registerProp("ch1_money/cr_cart", function(s, k) {
    var pt = s.parts || {}, G = el("g", {}, k.body), LIFT = 34, add = function(n, f) {
      var g = el("g", {}, G);
      f(T(g), g);
      if (pt[n]) {
        g.style.opacity = "0";
        later(function(tl) {
          tl.set(g, { opacity: 0 }, 0);
          tl.set(g, { opacity: 1 }, pt[n]);
          tl.fromTo(g, { scale: 1.35, svgOrigin: "0 -150" }, { scale: 1, svgOrigin: "0 -150", duration: 0.25, ease: "back.out(2.4)", immediateRender: false }, pt[n]);
        });
      }
      return g;
    };
    add("awning", function(t2) {
      t2.R(-104, -480, 11, 350, "#8B5A33", so({ "stroke-width": 4 }));
      t2.R(93, -480, 11, 350, "#8B5A33", so({ "stroke-width": 4 }));
      for (var i = 0; i < 6; i++) t2.P("M" + (-138 + i * 46) + ",-470 h46 v44 a23,22 0 0 1 -46,0 Z", i % 2 ? "#FFF3D6" : "#F07F2E", so({ "stroke-width": 5 }));
      t2.P("M-138,-470 L-104,-526 H104 L138,-470 Z", "#F07F2E", ST);
    });
    add("box", function(t2) {
      t2.R(-86, -92, 172, 60, "#9A6238", ST);
      [-50, 0, 50].forEach(function(x) {
        t2.C(x, -92, 25, "#F58A1F", so({ "stroke-width": 5 }));
      });
      t2.R(-92, -84, 184, 52, "#B87843", ST);
    });
    var C = el("g", {}, G), t = T(C);
    var S0 = el("g", {}, C), O = [[-52, -146], [0, -148], [52, -146], [-26, -182], [26, -182]].map(function(q) {
      var g = el("g", {}, S0);
      T(g).C(q[0], q[1], 27, "#F58A1F", so({ "stroke-width": 5 }));
      T(g).P("M" + (q[0] - 2) + "," + (q[1] - 24) + " q12,-15 22,-6 q-9,11 -22,6 Z", "#4DAA57", so({ "stroke-width": 3 }));
      return g;
    });
    t.R(-92, -124, 184, 124, "#C98A4B", ST);
    t.R(-92, -84, 184, 7, OL);
    t.R(-92, -44, 184, 7, OL);
    t.R(-66, -108, 132, 50, "#FFF3D6", so({ rx: 4, "stroke-width": 4, transform: "rotate(-3)" }));
    t.X(0, -73, 26, "#1D1228", "ORANGES", { transform: "rotate(-3)" });
    var W = [];
    add("wheels", function(t2, g) {
      [-58, 58].forEach(function(x) {
        var w = el("g", { transform: "translate(" + x + ",-4)" }, g), i = el("g", {}, w), q = T(i);
        q.C(0, 0, 31, "#4A4F60", ST);
        q.C(0, 0, 12, "#C9CFDB", so({ "stroke-width": 4 }));
        q.P("M-27,0 H27 M0,-27 V27", "none", { stroke: "#C9CFDB", "stroke-width": 5 });
        W.push(i);
      });
    });
    var bl;
    add("bell", function(t2, g) {
      bl = el("g", {}, g);
      var b = T(bl);
      b.P("M112,-420 v22", "none", { stroke: OL, "stroke-width": 6 });
      b.P("M88,-352 Q94,-360 94,-376 Q96,-400 112,-400 Q128,-400 130,-376 Q130,-360 136,-352 Z", "#FFD45A", ST);
      b.C(112, -346, 8, "#E3B54A", so({ "stroke-width": 4 }));
    });
    later(function(tl) {
      (s.stock || [[0, 3]]).forEach(function(q) {
        O.forEach(function(g, i) {
          tl.set(g, { opacity: i < q[1] ? 1 : 0 }, q[0]);
        });
      });
      O.forEach(function(g, i) {
        g.style.opacity = i < (s.stock || [[0, 3]])[0][1] ? "1" : "0";
      });
      if (pt.wheels) tl.fromTo(G, { y: 0 }, { y: -30, duration: 0.2, ease: "back.out(2)", immediateRender: false }, pt.wheels - 0.02);
      if (pt.wheels) W.forEach(function(w) {
        (s.roll || []).forEach(function(r) {
          tl.fromTo(w, { rotation: 0, svgOrigin: "0 0" }, { rotation: r[2] || 200, svgOrigin: "0 0", duration: r[1] - r[0], ease: "sine.inOut", immediateRender: false }, r[0]);
        });
      });
      (s.ring || []).forEach(function(u) {
        for (var n = 0; n < 6; n++) tl.fromTo(bl, { rotation: n % 2 ? 22 : -22, svgOrigin: "112 -420" }, { rotation: n === 5 ? 0 : n % 2 ? -22 : 22, svgOrigin: "112 -420", duration: 0.09, immediateRender: false }, u + n * 0.09);
      });
    });
    return { top: -190, w: 190, h: 200, noLabel: true, outline: [[-95, 0], [-95, -190], [95, -190], [95, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
