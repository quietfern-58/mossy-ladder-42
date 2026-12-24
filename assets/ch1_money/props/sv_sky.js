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
  S.registerProp("ch1_money/sv_sky", function(s, k) {
    var t = T(k.body), days = s.days || [], sun, night;
    t.R(-170, -170, 340, 340, k.vgrad("#8FD3F2", "#DDF3FA"));
    t.P("M-170,170 V70 q60,-50 120,0 q70,-60 130,0 q50,-30 90,0 V170 Z", "#7CC48F");
    sun = el("g", {}, k.body);
    T(sun).C(0, 0, 34, "#FFD25A");
    sun.setAttribute("transform", "translate(-120,0)");
    night = t.R(-170, -170, 340, 340, "#1A2350");
    night.style.opacity = "0";
    later(function(tl) {
      days.forEach(function(d) {
        var L = d[1] - d[0];
        tl.fromTo(sun, { x: -190, y: 10 }, { x: 0, y: -80, duration: L / 2, ease: "sine.out", immediateRender: false }, d[0]);
        tl.fromTo(sun, { x: 0, y: -80 }, { x: 190, y: 10, duration: L / 2, ease: "sine.in", immediateRender: false }, d[0] + L / 2);
        tl.fromTo(night, { opacity: 0.85 }, { opacity: 0, duration: L * 0.14, ease: "none", immediateRender: d[0] === 0 && false }, d[0]);
        tl.fromTo(night, { opacity: 0 }, { opacity: 0.85, duration: L * 0.16, ease: "none", immediateRender: false }, d[1] - L * 0.16);
      });
      tl.set(night, { opacity: 0 }, 0);
    });
    return { top: -170, noLabel: true, outline: [[-170, 170], [-170, -170], [170, -170], [170, 170]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
