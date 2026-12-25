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
  S.registerProp("ch1_money/pl_chair", function(s, k) {
    var t = T(k.body);
    if (s.part === "back") {
      t.P("M0,-420 V-330 M-92,-330 H92 M-92,-330 V-120 M92,-330 V-120", "none", { stroke: OL, "stroke-width": 19, "stroke-linecap": "round" });
      t.P("M0,-420 V-330 M-92,-330 H92 M-92,-330 V-120 M92,-330 V-120", "none", { stroke: "#FF4FA3", "stroke-width": 10, "stroke-linecap": "round" });
      t.R(-17, -432, 34, 30, "#6A7088", so({ rx: 5 }));
      t.R(-92, -250, 184, 90, "#C92F7A", so({ rx: 10 }));
      t.R(-98, -128, 196, 26, "#C92F7A", so({ rx: 8 }));
      var E = s.signs.map(function(q, i) {
        var g2 = el("g", {}, k.body), w = 60 + q[1].length * 21;
        T(g2).R(-w / 2, -378, w, 60, i ? "#E3242B" : "#1F9D57", so({ rx: 10, "stroke-width": 7 }));
        T(g2).X(0, -333, 40, "#FFFFFF", q[1]);
        g2.style.opacity = i ? "0" : "1";
        return g2;
      });
      later(function(tl) {
        s.signs.forEach(function(q, i) {
          tl.set(E[i], { opacity: i ? 0 : 1 }, 0);
          if (i) {
            tl.set(E[i - 1], { opacity: 0 }, q[0]);
            tl.set(E[i], { opacity: 1 }, q[0]);
            tl.fromTo(E[i], { scale: 1.3, svgOrigin: "0 -348" }, { scale: 1, svgOrigin: "0 -348", duration: 0.2, ease: "back.out(2)", immediateRender: false }, q[0]);
          }
        });
      });
    } else {
      var g = el("g", {}, k.body);
      T(g).P("M-94,-176 H94", "none", { stroke: OL, "stroke-width": 18, "stroke-linecap": "round" });
      T(g).P("M-94,-176 H94", "none", { stroke: "#FFB7DB", "stroke-width": 9, "stroke-linecap": "round" });
      if (s.open) later(function(tl) {
        tl.set(g, { rotation: 0, svgOrigin: "-94 -176" }, 0);
        tl.fromTo(g, { rotation: 0, svgOrigin: "-94 -176" }, { rotation: -82, svgOrigin: "-94 -176", duration: 0.18, ease: "back.out(2)", immediateRender: false }, s.open);
      });
    }
    return { top: -432, w: 210, h: 440, noLabel: true, outline: [[-105, -90], [-105, -432], [105, -432], [105, -90]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
