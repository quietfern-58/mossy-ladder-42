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
  S.registerProp("ch1_money/ti_water", function(s, k) {
    var t = T(k.body), D = +(s.depth || 400), i, w = el("g", {}, k.body);
    k.noshard(t.R(0, 34, 2700, D, k.vgrad("#2B7FB0", "#0D2547"), { opacity: 0.5 }));
    k.noshard(T(w).P("M-80,34 " + Array.apply(null, Array(46)).map(function(z, n) {
      return "q15,-9 30,0 t30,0";
    }).join(" ") + " v16 H-80 Z", "#8FD0EA", { opacity: 0.75 }));
    later(function(tl) {
      var L = tl.duration() || 31, n = 0, x;
      for (x = 0; x < 31; x += 1.1) {
        tl.fromTo(w, { x: n % 2 ? -30 : 0 }, { x: n % 2 ? 0 : -30, duration: 1.1, ease: "sine.inOut", immediateRender: false }, x);
        n++;
      }
    });
    return { top: 0, noLabel: true, outline: [[0, D], [0, 34], [2700, 34], [2700, D]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
