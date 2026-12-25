(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#141E33", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  S.registerProp("ch1_money/db_sun", function(s, k) {
    var a = s.hole[0], b = s.hole[1], t = T(k.body), g = el("g", {}, k.body), q = T(g), t0 = s.at;
    if (s.part === "sky") {
      q.R(-900, -3e3, 1800, 1756, k.vgrad("#FFB65C", "#FFE9B0"));
      q.C(b + 170, -1420, 88, "#FFF7DA");
      q.C(b + 170, -1420, 150, "#FFF7DA", { opacity: 0.35 });
    } else {
      q.P("M" + a + ",-1240 H" + b + " L" + (b - 60) + ",0 H" + (a - 420) + " Z", k.vgrad("#FFE08A", "#FFC24D"), { opacity: 0.27 });
      q.P("M" + (a + 50) + ",-1240 H" + (b - 40) + " L" + (b - 190) + ",0 H" + (a - 260) + " Z", "#FFF3C4", { opacity: 0.2 });
      q.R(-900, -1186, 1800, 1186, "#FFB44A", { opacity: 0.1 });
    }
    g.style.opacity = "0";
    later(function(tl) {
      tl.set(g, { opacity: 0 }, 0);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.03, ease: "none", immediateRender: false }, t0 - 0.03);
      if (s.part !== "sky") {
        for (var n = 0; n < 5; n++) {
          tl.to(g, { opacity: 0.86, duration: 0.7, ease: "sine.inOut" }, t0 + 0.2 + n * 1.4);
          tl.to(g, { opacity: 1, duration: 0.7, ease: "sine.inOut" }, t0 + 0.9 + n * 1.4);
        }
      }
    });
    return { top: -1300, noLabel: true, outline: [[-900, 0], [-900, -1300], [900, -1300], [900, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
