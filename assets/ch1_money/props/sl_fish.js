(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#0B1626", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  S.registerProp("ch1_money/sl_fish", function(s, k) {
    var K = s.big ? 2.1 : 1, O = el("g", { transform: "scale(" + K + ")" }, k.body), G = el("g", {}, O), t = T(G);
    t.P("M-52,0 L-96,-34 L-86,0 L-96,34 Z", "#1F9E9A", ST);
    t.P("M-60,0 Q-34,-52 26,-46 Q66,-34 72,-8 L30,2 L70,14 Q52,46 14,46 Q-36,44 -60,0 Z", "#33C7BE", ST);
    t.P("M-20,40 Q8,30 40,38 Q20,46 -20,40 Z", "#BFF5EC");
    t.P("M34,1 l8,-9 l6,8 l8,-10 l5,7 l8,-7 M36,4 l8,9 l7,-7 l7,9 l6,-6", "#FFFFFF", so({ "stroke-width": 3 }));
    t.C(24, -20, 13, "#FFFFFF", so({ "stroke-width": 4 }));
    t.C(28, -19, 6, OL);
    t.P("M6,-42 L44,-30", "none", { stroke: OL, "stroke-width": 7, "stroke-linecap": "round" });
    if (s.tag) {
      t.R(-24, -96, 6, 58, "#8B5A33", so({ "stroke-width": 3 }));
      var w = 26 + s.tag.length * 21;
      t.R(-21 - w / 2, -136, w, 48, "#FFF3D6", so({ rx: 7, "stroke-width": 4 }));
      t.X(-21, -100, 35, s.tag === "FREE" ? "#1F9D57" : "#E3242B", s.tag);
    }
    if (s.cork) {
      var c = el("g", {}, O);
      T(c).R(46, -20, 52, 40, "#D9A066", so({ rx: 7 }));
      T(c).R(64, -20, 8, 40, "#A66B33");
      c.style.opacity = "0";
      later(function(tl) {
        tl.set(c, { opacity: 0 }, 0);
        tl.set(c, { opacity: 1 }, s.cork);
        tl.fromTo(G, { scaleX: 1.35, scaleY: 0.75, svgOrigin: "0 0" }, { scaleX: 1, scaleY: 1, svgOrigin: "0 0", duration: 0.4, ease: "elastic.out(1,0.4)", immediateRender: false }, s.cork);
      });
    }
    return { top: -136 * K, w: 160 * K, h: 180 * K, noLabel: true, outline: [[-90 * K, 46 * K], [-60 * K, -130 * K], [40 * K, -130 * K], [72 * K, 46 * K]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
