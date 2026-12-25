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
  S.registerProp("ch1_money/pv_porch", function(s, k) {
    var a = s.x0, b = s.x1, p = s.p, i, A = el("g", {}, k.body), B = el("g", {}, k.body), t = T(k.body);
    [[A, a, 0], [B, 0, b]].forEach(function(q, m) {
      var u = T(q[0]), x0 = q[1], x1 = q[2];
      u.R(x0, -p + 16, x1 - x0, p - 18, "#6E3F2A", so({ "stroke-width": 4 }));
      for (var x = x0 + 24; x < x1 - 6; x += 46) u.P("M" + x + "," + (-p + 20) + " V-4", "none", { stroke: "#8E5432", "stroke-width": 9 });
      u.R(x0, -p, x1 - x0, 18, "#D9975F", so({ "stroke-width": 5 }));
    });
    var cw = -a - 24 + b - 10, R0 = el("g", {}, A), R1 = el("g", {}, B), c0 = T(R0).R(a + 22, -p - 9, -a - 20, 13, "#D3273A", so({ "stroke-width": 4 })), c1 = T(R1).R(-2, -p - 9, b - 8, 13, "#D3273A", so({ "stroke-width": 4 })), roll = el("g", {}, k.body), rr = T(roll);
    rr.C(0, 0, 27, "#D3273A", ST);
    rr.P("M0,0 m-15,0 a15,15 0 1 1 15,15 a9,9 0 1 1 -8,-12", "none", { stroke: "#7D1020", "stroke-width": 5 });
    var ck = el("g", {}, k.body), kt = T(ck);
    [[-150, 1], [-70, -1], [-14, 1], [40, -1], [104, 1]].forEach(function(q, i2) {
      kt.P("M" + q[0] + "," + -p + " l" + 9 * q[1] + ",14 l" + -14 * q[1] + ",12 l" + 12 * q[1] + ",16 l" + -8 * q[1] + ",12", "none", { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round", "stroke-linecap": "round" });
    });
    ck.style.opacity = "0";
    later(function(tl) {
      var u = s.carpet[0], v = s.carpet[1], d = v - u, f = (-a - 20) / cw;
      tl.set(c0, { attr: { width: 40 } }, 0);
      tl.set(c1, { opacity: 0, attr: { width: 1 } }, 0);
      tl.set(roll, { x: a + 62, y: -p - 30, scale: 1 }, 0);
      tl.fromTo(c0, { attr: { width: 40 } }, { attr: { width: -a - 20 }, duration: d * f, ease: "none", immediateRender: false }, u);
      tl.set(c1, { opacity: 1 }, u + d * f);
      tl.fromTo(c1, { attr: { width: 1 } }, { attr: { width: b - 8 }, duration: d * (1 - f), ease: "none", immediateRender: false }, u + d * f);
      tl.fromTo(roll, { x: a + 62, rotation: 0, scale: 1, y: -p - 30 }, { x: b - 10, rotation: 900, scale: 0.3, y: -p - 14, duration: d, ease: "none", immediateRender: false }, u);
      tl.set(roll, { opacity: 0 }, v);
      tl.set(ck, { opacity: 0 }, 0);
      tl.set(ck, { opacity: 1 }, s.crack);
      tl.set(ck, { opacity: 0 }, s.snap);
      var ra = Math.asin(Math.min(0.9, p / -a)) * 180 / PI, rb = Math.asin(Math.min(0.9, p / b)) * 180 / PI;
      tl.fromTo([A, B], { y: 0 }, { y: 7, duration: 0.06, yoyo: true, repeat: 3, immediateRender: false }, s.crack);
      tl.fromTo(A, { rotation: 0, svgOrigin: a + " " + -p, y: 0 }, { rotation: ra, svgOrigin: a + " " + -p, y: 0, duration: 0.22, ease: "bounce.out", immediateRender: false }, s.snap);
      tl.fromTo(B, { rotation: 0, svgOrigin: b + " " + -p, y: 0 }, { rotation: -rb, svgOrigin: b + " " + -p, y: 0, duration: 0.22, ease: "bounce.out", immediateRender: false }, s.snap);
    });
    return { top: -p, w: b - a, h: p, noLabel: true, outline: [[a, 0], [a, -p], [b, -p], [b, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
