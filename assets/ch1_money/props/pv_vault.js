(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#1B1730", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  function coin(G, x, y, r) {
    var g = el("g", {}, G), t = T(g);
    t.C(x, y, r, "#F2B33D", { stroke: "#8E5F14", "stroke-width": 2.4 });
    t.C(x, y, r * 0.62, "none", { stroke: "#FFE08A", "stroke-width": 2.6 });
    return g;
  }
  function wheel(G, x, y, r, c) {
    var g = el("g", {}, G), t = T(g), i;
    for (i = 0; i < 6; i++) t.P("M" + x + "," + y + " L" + (x + Math.cos(i * 1.047) * r * 1.22) + "," + (y + Math.sin(i * 1.047) * r * 1.22), "none", { stroke: OL, "stroke-width": r * 0.3, "stroke-linecap": "round" });
    for (i = 0; i < 6; i++) t.P("M" + x + "," + y + " L" + (x + Math.cos(i * 1.047) * r * 1.22) + "," + (y + Math.sin(i * 1.047) * r * 1.22), "none", { stroke: c, "stroke-width": r * 0.16, "stroke-linecap": "round" });
    t.C(x, y, r * 0.78, "none", { stroke: OL, "stroke-width": r * 0.32 });
    t.C(x, y, r * 0.78, "none", { stroke: c, "stroke-width": r * 0.18 });
    t.C(x, y, r * 0.28, c, so({ "stroke-width": r * 0.08 }));
    return g;
  }
  S.registerProp("ch1_money/pv_vault", function(s, k) {
    var G = el("g", {}, k.body), t = T(G), w = s.w, h = s.h, m = 24, i;
    t.R(-w / 2, -h, w, h, k.vgrad("#FFD766", "#D99A1E"), so({ rx: 14, "stroke-width": 7 }));
    t.P("M" + (-w / 2 + 12) + "," + (-h + 14) + " H" + (w / 2 - 12), "none", { stroke: "#FFF3C4", "stroke-width": 6, "stroke-linecap": "round" });
    [-1, 1].forEach(function(d2) {
      t.R(d2 * (w / 2 - 34) - 20, -2, 40, 12, "#8E5F14", so({ "stroke-width": 4 }));
    });
    var iw = w - 2 * m, ih = h - 2 * m;
    t.R(-iw / 2, -h + m, iw, ih, "#120E22", so({ rx: 8 }));
    t.R(-iw / 2 + 20, -h + m + 20, iw - 40, ih - 44, "#1E1836");
    t.P("M" + -iw / 2 + "," + (-h + m) + " l20,20 M" + iw / 2 + "," + (-h + m) + " l-20,20 M" + -iw / 2 + "," + -m + " l20,-24 M" + iw / 2 + "," + -m + " l-20,-24", "none", { stroke: "#3A3160", "stroke-width": 4 });
    t.P("M" + -iw / 2 + "," + -m + " l20,-24 H" + (iw / 2 - 20) + " l20,24 Z", "#2C2450");
    var ec = el("g", {}, G);
    (s.echo || []).forEach(function(u) {
      for (var n = 0; n < 3; n++) (function(n2) {
        var c = T(ec).C(0, -h / 2, 26, "none", { stroke: "#8F86C9", "stroke-width": 5 });
        c.style.opacity = "0";
        later(function(tl) {
          tl.set(c, { opacity: 0 }, 0);
          tl.fromTo(c, { scale: 0.4, opacity: 0.9, svgOrigin: "0 " + -h / 2 }, { scale: 3.3, opacity: 0, svgOrigin: "0 " + -h / 2, duration: 0.75, ease: "power1.out", immediateRender: false }, u + n2 * 0.16);
        });
      })(n);
    });
    var Dr = el("g", {}, G), d = T(Dr);
    d.R(-iw / 2, -h + m, iw, ih, k.vgrad("#FFCB45", "#E2A326"), so({ rx: 8, "stroke-width": 6 }));
    d.R(-iw / 2 + 16, -h + m + 16, iw - 32, ih - 32, "none", { rx: 6, stroke: "#A9731A", "stroke-width": 5 });
    for (i = 0; i < 4; i++) d.C((i % 2 ? 1 : -1) * (iw / 2 - 26), -h + m + (i < 2 ? 27 : ih - 27), 6, "#A9731A");
    var W = wheel(Dr, 0, -h * 0.6, 42, "#F4F0E6");
    d.C(0, -h * 0.34, 15, "#A9731A", so({ "stroke-width": 4 }));
    d.P("M0," + (-h * 0.34 - 4) + " l5,16 h-10 Z", OL);
    d.C(0, -h * 0.34 - 4, 5, OL);
    d.R(-iw / 2 + 24, -h * 0.63, 14, 60, "#F4F0E6", so({ rx: 6, "stroke-width": 4 }));
    later(function(tl) {
      var o = iw / 2 + " " + -h / 2;
      tl.set(Dr, { scaleX: 1, svgOrigin: o }, 0);
      (s.keyat || []).forEach(function(u, n) {
        tl.fromTo(W, { rotation: n * 60, svgOrigin: "0 " + -h * 0.6 }, { rotation: n * 60 + 60, svgOrigin: "0 " + -h * 0.6, duration: 0.16, ease: "back.out(3)", immediateRender: false }, u);
      });
      tl.fromTo(Dr, { scaleX: 1, svgOrigin: o }, { scaleX: -0.42, svgOrigin: o, duration: 0.12, ease: "power2.out", immediateRender: false }, s.open);
      tl.to(Dr, { scaleX: -0.26, svgOrigin: o, duration: 0.8, ease: "elastic.out(1,0.3)" }, s.open + 0.12);
      steps(tl, G, s.tilt, function(q) {
        return { rotation: q[1], svgOrigin: w / 2 + " 0" };
      });
    });
    return { top: -h, w, h, noLabel: true, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
