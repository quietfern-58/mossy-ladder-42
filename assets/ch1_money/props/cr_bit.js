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
  S.registerProp("ch1_money/cr_bit", function(s, k) {
    var t = T(k.body), K = s.kind, w = 50, h = 50;
    if (K === "coin") {
      t.C(0, 0, 23, "#FFCB45", so({ "stroke-width": 5 }));
      t.C(0, 0, 14, "none", { stroke: "#C98A1E", "stroke-width": 4 });
      t.R(-2.5, -8, 5, 16, "#A66B12");
    } else if (K === "orange") {
      t.C(0, 0, 27, "#F58A1F", so({ "stroke-width": 5 }));
      t.P("M-2,-24 q12,-15 22,-6 q-9,11 -22,6 Z", "#4DAA57", so({ "stroke-width": 3 }));
      if (s.on) {
        var g = el("g", {}, k.body);
        T(g).C(0, 0, 60, "#FFC060", { opacity: 0.45 });
        T(g).C(0, 0, 27, "#FFB03A", so({ "stroke-width": 5 }));
        T(g).P("M-2,-24 q12,-15 22,-6 q-9,11 -22,6 Z", "#6FD07A", so({ "stroke-width": 3 }));
        g.style.opacity = "0";
        later(function(tl) {
          tl.set(g, { opacity: 0 }, 0);
          tl.set(g, { opacity: 1 }, s.on);
        });
      }
      w = 56;
      h = 56;
    } else if (K === "ladder") {
      t.P("M-30,0 L-54," + s.h + " M30,0 L54," + s.h, "none", { stroke: OL, "stroke-width": 21, "stroke-linecap": "round" });
      t.P("M-30,0 L-54," + s.h + " M30,0 L54," + s.h, "none", { stroke: "#D9A25A", "stroke-width": 12, "stroke-linecap": "round" });
      for (var y = 10; y < s.h - 10; y += 52) t.R(-34 - 22 * y / s.h, y, 68 + 44 * y / s.h, 13, "#D9A25A", so({ "stroke-width": 4, rx: 4 }));
      w = 110;
      h = 2 * s.h;
    } else if (K === "arm") {
      t.P("M-420,70 L-70,16", "none", { stroke: OL, "stroke-width": 62, "stroke-linecap": "round" });
      t.P("M-420,70 L-70,16", "none", { stroke: "#5E8C7A", "stroke-width": 48, "stroke-linecap": "round" });
      t.R(-86, -14, 26, 56, "#BFE3D3", so({ rx: 8, "stroke-width": 4, transform: "rotate(-9)" }));
      t.C(-28, 8, 27, "#C9D8E4", so({ "stroke-width": 6 }));
      t.R(-22, -12, 44, 15, "#C9D8E4", so({ rx: 7, "stroke-width": 4 }));
      w = 100;
      h = 70;
    } else if (K === "cloth") {
      t.P("M-24,-14 Q0,-26 24,-12 L18,20 Q0,10 -18,22 Z", "#F3ECFF", so({ "stroke-width": 4 }));
    }
    return box(w, h);
  });
})(typeof window !== "undefined" ? window : globalThis);
