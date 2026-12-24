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
  S.registerProp("ch1_money/sv_burst", function(s, k) {
    var i, W = +s.w, H = +s.h;
    var st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" };
    for (i = 0; i < 18; i++) (function(i2) {
      var g = el("g", {}, k.body), t = T(g), c = i2 % 6, a = -1 + 2 * (i2 * 7 % 18) / 17, x0 = a * W * 0.4, y0 = -H * (0.15 + 0.7 * (i2 * 5 % 9) / 9), x1 = x0 + a * (300 + i2 * 61 % 260), up = 200 + i2 * 97 % 420, r = (i2 % 2 ? 1 : -1) * (360 + 180 * (i2 % 3)) + i2 * 13 % 27 - 13, f = 1 + i2 % 5 * 0.12, y1 = 6 - i2 * 31 % 34;
      if (c === 5) {
        for (var j = 0; j < 4; j++) el("ellipse", { cx: j * 26 - 39, cy: 0, rx: 17, ry: j % 2 ? 6 : 11, fill: "none", stroke: j % 2 ? "#8B94A8" : "#C9CED8", "stroke-width": 8 }, g);
      } else if (c === 4) {
        t.R(-28, -20, 56, 44, "#F2B33D", Object.assign({ rx: 7 }, st));
      } else {
        t.P("M-" + (50 + c * 14) + ",-16 L" + (46 + c * 14) + ",-19 l12,14 l-10,8 l8,13 L-" + (46 + c * 14) + ",17 l-10,-14 Z", c % 2 ? "#C98A4B" : "#B2763B", st);
      }
      g.style.opacity = "0";
      later(function(tl) {
        var O = { immediateRender: false };
        tl.set(g, { opacity: 0 }, 0);
        tl.set(g, { opacity: 1 }, s.at);
        tl.fromTo(g, { x: x0, rotation: 0 }, Object.assign({ x: x1, rotation: r, duration: f, ease: "none" }, O), s.at);
        tl.fromTo(g, { y: y0 }, Object.assign({ y: y0 - up, duration: f * 0.42, ease: "power2.out" }, O), s.at);
        tl.fromTo(g, { y: y0 - up }, Object.assign({ y: y1, duration: f * 0.58, ease: "power2.in" }, O), s.at + f * 0.42);
        if (s.end) tl.set(g, { opacity: 0 }, s.end);
      });
    })(i);
    return { top: -H, w: W, h: H, noLabel: true, outline: [[-W / 2, 0], [-W / 2, -H], [W / 2, -H], [W / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
