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
  S.registerProp("ch1_money/pv_lights", function(s, k) {
    var g = el("g", {}, k.body), t = T(g);
    t.P("M620,-150 L-1300,-560 V160 L620,-60 Z", "#FFF3C4", { opacity: 0.34 });
    t.P("M620,-140 L-1300,-380 V20 L620,-80 Z", "#FFFFFF", { opacity: 0.22 });
    g.style.opacity = "0";
    later(function(tl) {
      var a = s.at[0], b = s.at[1];
      tl.set(g, { opacity: 0 }, 0);
      tl.fromTo(g, { opacity: 0, rotation: -13, svgOrigin: "620 -105" }, { opacity: 1, rotation: 2, svgOrigin: "620 -105", duration: 0.3, ease: "power2.out", immediateRender: false }, a);
      tl.to(g, { rotation: 5, svgOrigin: "620 -105", duration: b - a - 0.6, ease: "none" }, a + 0.3);
      tl.to(g, { opacity: 0, duration: 0.3 }, b - 0.3);
    });
    return { top: -10, w: 10, h: 10, noLabel: true, outline: [[-5, 5], [-5, -5], [5, -5], [5, 5]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
