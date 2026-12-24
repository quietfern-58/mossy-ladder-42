(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#0B0D1C", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  S.registerProp("ch1_money/hy_belt", function(s, k) {
    var G = el("g", {}, k.body), t = T(G), keys = s.keys, q0 = keys[0];
    var st = { stroke: OL, "stroke-width": 7, "stroke-linejoin": "round" };
    var b = t.R(-q0[1], 0, q0[1], 40, "#2A3050", st), top = t.R(-q0[1], 0, q0[1], 13, "#555F8C", { stroke: OL, "stroke-width": 5 });
    var l = el("line", { x1: -q0[1], y1: 6, x2: 0, y2: 6, stroke: "#FF5C5C", "stroke-width": 7, "stroke-dasharray": "22 38" }, G), w = el("line", { x1: -q0[1] + 20, y1: 27, x2: -10, y2: 27, stroke: "#8E98C4", "stroke-width": 15, "stroke-linecap": "round", "stroke-dasharray": "0.1 44" }, G);
    show(G, s.from);
    later(function(tl) {
      [b, top].forEach(function(e) {
        steps(tl, e, keys, function(q) {
          return { attr: { x: -q[1], width: q[1] } };
        });
      });
      steps(tl, l, keys, function(q) {
        return { attr: { x1: -q[1], "stroke-dashoffset": -(q[1] + q[2]) } };
      });
      steps(tl, w, keys, function(q) {
        return { attr: { x1: -q[1] + 20 } };
      });
    });
    return { top: 0, noLabel: true, outline: [[-q0[1], 40], [-q0[1], 0], [0, 0], [0, 40]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
