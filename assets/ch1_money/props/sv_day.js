(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#1B2233", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  S.registerProp("ch1_money/sv_day", function(s, k) {
    var t = T(k.body), R = t.R;
    var st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" };
    R(-85, -150, 170, 150, "#FFFDF6", Object.assign({ rx: 10 }, st));
    R(-85, -150, 170, 40, "#E2413B", Object.assign({ rx: 10 }, st));
    t.C(-45, -152, 8, "#C9CED8", st);
    t.C(45, -152, 8, "#C9CED8", st);
    var L = s.days || [[0, "MON"]];
    L.forEach(function(q, i) {
      var g = el("g", {}, k.body);
      T(g).X(0, -34, 62, OL, q[1]);
      var end = L[i + 1] ? L[i + 1][0] : 0;
      if (q[0] > 0) {
        g.style.opacity = "0";
        later(function(tl) {
          tl.set(g, { opacity: 0 }, 0);
          tl.set(g, { opacity: 1 }, q[0]);
          tl.fromTo(g, { scaleY: 0.1, svgOrigin: "0 -110" }, { scaleY: 1, svgOrigin: "0 -110", duration: 0.17, ease: "back.out(2)", immediateRender: false }, q[0]);
          if (end) tl.set(g, { opacity: 0 }, end);
        });
      } else later(function(tl) {
        if (end) tl.set(g, { opacity: 0 }, end);
      });
    });
    return box(170, 165);
  });
})(typeof window !== "undefined" ? window : globalThis);
