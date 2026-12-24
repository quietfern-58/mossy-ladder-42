(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#101A33", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  S.registerProp("ch1_money/ti_ice", function(s, k) {
    var H = 62, i, n, R0 = function(a2, b2) {
      return Math.abs(Math.sin(a2 * 12.9 + b2 * 78.2));
    };
    var st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" };
    (s.plates || []).forEach(function(p, m) {
      var o = el("g", {}, k.body), g = el("g", { transform: "translate(" + p.x + ",0)" }, o), t = T(g), w = p.w, d = "M" + -w / 2 + ",0 H" + w / 2 + " l" + (-6 + 12 * R0(m, 1)) + "," + H * 0.5 + " L" + (w / 2 - 5) + "," + H * (0.85 + 0.2 * R0(m, 2)) + " L" + w * 0.12 + "," + H * (1 + 0.25 * R0(m, 3)) + " L" + -w * 0.25 + "," + H * (0.85 + 0.2 * R0(m, 4)) + " L" + -w / 2 + "," + H * (0.8 + 0.2 * R0(m, 5)) + " l" + (6 - 12 * R0(m, 6)) + ",-24 Z";
      t.P(d, k.vgrad("#E9FAFF", "#7FC4E4"), { stroke: "#D8F3FF", "stroke-width": 1 });
      var cut = el("g", {}, g);
      T(cut).P(d, "none", { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" });
      T(cut).P("M" + (-w / 2 + 5) + ",6 l5,20 l-4,22 M" + (w / 2 - 6) + ",6 l-6,18 l4,26", "none", { stroke: "#E2413B", "stroke-width": 6, "stroke-linecap": "round" });
      show(cut, p.cut);
      t.P("M" + (-w / 2 + 16) + ",12 H" + w * 0.1 + " M" + w * 0.2 + ",22 H" + (w / 2 - 18), "none", { stroke: "#FFFFFF", "stroke-width": 5, "stroke-linecap": "round", opacity: 0.9 });
      later(function(tl) {
        steps(tl, o, p.keys, function(q) {
          return { attr: { transform: "translate(" + q[1] + " " + q[2] + ") rotate(" + q[3] + " " + p.x + " 0)" } };
        });
        if (p.end) tl.set(o, { opacity: 0 }, p.end);
      });
    });
    var F = +s.from, d1 = "M" + F + ",20", x = F;
    n = 0;
    while (x > 40) {
      x -= 30 + 18 * R0(n, 9);
      d1 += " L" + Math.round(x) + "," + Math.round(14 + 34 * R0(n, 7));
      n++;
    }
    var red = el("g", {}, k.body), LEN = 3e3, a = el("path", { d: d1, fill: "none", stroke: "#7A0F18", "stroke-width": 13, "stroke-linejoin": "round", "stroke-dasharray": "0 " + LEN }, red), b = el("path", { d: d1, fill: "none", stroke: "#FF4B4B", "stroke-width": 7, "stroke-linejoin": "round", "stroke-dasharray": "0 " + LEN }, red);
    var dash = function(q) {
      return { attr: { "stroke-dasharray": q[1] + " " + LEN } };
    };
    later(function(tl) {
      steps(tl, a, s.reach, dash);
      steps(tl, b, s.reach, dash);
      tl.set(red, { opacity: 0 }, s.brk);
    });
    (s.spurs || []).forEach(function(q, m) {
      var g = el("g", {}, k.body), z = "M" + q[0] + ",2 l-26,20 l12,14 l-20,20 M" + q[0] + ",2 l24,16 l-8,18 l22,16 M" + q[0] + ",2 l2,34";
      T(g).P(z, "none", { stroke: "#7A0F18", "stroke-width": 11, "stroke-linejoin": "round" });
      T(g).P(z, "none", { stroke: "#FF4B4B", "stroke-width": 5, "stroke-linejoin": "round" });
      show(g, q[1], s.brk);
    });
    return { top: 0, noLabel: true, outline: [[0, H], [0, 0], [1700, 0], [1700, H]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
