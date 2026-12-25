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
  S.registerProp("ch1_money/pv_chalk", function(s, k) {
    var t = T(k.body), w = s.w, h = s.h;
    if (s.gold != null) {
      var gl = el("g", {}, k.body), q = T(gl), pa = el("g", {}, k.body), u = T(pa);
      [190, 130, 70].forEach(function(d) {
        q.R(-w / 2 - d, -h - d, w + 2 * d, h + 2 * d, "#FFF6C8", { rx: d + 14, opacity: 0.26 });
      });
      u.R(-w / 2, -h, w, h - 6, k.vgrad("#FFC21F", "#C97A08"), so({ rx: 14, "stroke-width": 9 }));
      u.R(-w / 2 + 20, -h + 20, w - 40, h - 46, "none", { rx: 10, stroke: "#7A4A06", "stroke-width": 7 });
      u.C(0, -h * 0.6, 62, "#FFE98A", { stroke: "#7A4A06", "stroke-width": 9 });
      later(function(tl) {
        tl.set(gl, { opacity: 0.9 }, 0);
        tl.fromTo(gl, { opacity: 0.9 }, { opacity: 0.35, duration: 0.8, immediateRender: false }, s.gold);
        tl.fromTo(pa, { opacity: 1 }, { opacity: 0.4, duration: 0.8, immediateRender: false }, s.gold);
      });
    }
    var o = { stroke: "#FFFFFF", "stroke-width": 8, "stroke-dasharray": "26 13", "stroke-linecap": "round" };
    t.R(-w / 2, -h, w, h - 6, "#FFFFFF", Object.assign({ rx: 14, "fill-opacity": 0.16 }, o));
    t.C(0, -h * 0.6, 46, "none", o);
    t.P("M0," + (-h * 0.6 - 60) + " v120 M-60," + -h * 0.6 + " h120", "none", o);
    t.X(0, -h * 0.17, 40, "#FFFFFF", "VAULT");
    return box(w, h);
  });
})(typeof window !== "undefined" ? window : globalThis);
