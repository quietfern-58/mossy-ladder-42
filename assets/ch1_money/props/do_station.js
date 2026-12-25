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
  S.registerProp("ch1_money/do_station", function(s, k) {
    var t = T(k.body), i;
    [-250, 250].forEach(function(x) {
      t.R(x - 9, -190, 18, 110, "#8A90A8", so({ "stroke-width": 4 }));
    });
    t.R(-640, -46, 200, 92, "#3B62C9", so({ rx: 6 }));
    t.R(440, -46, 200, 92, "#3B62C9", so({ rx: 6 }));
    [-590, -540, -490, 490, 540, 590].forEach(function(x) {
      t.R(x - 2, -46, 4, 92, OL);
    });
    [-340, 0, 340].forEach(function(x) {
      t.R(x - 92, 96, 184, 62, "#8A90A8", ST);
      t.R(x - 70, 140, 140, 24, "#C9CFDB", so({ rx: 6 }));
    });
    t.R(-470, -112, 940, 224, "#D9DEEA", so({ rx: 70, "stroke-width": 9 }));
    t.R(-470, 40, 940, 72, "#AEB6C9", { rx: 34, opacity: 0.6 });
    t.R(-410, -76, 820, 148, "#2A2350", so({ rx: 22, "stroke-width": 7 }));
    t.X(0, 50, 142, "#C9A14A", "PAYDAY");
    var on = el("g", {}, k.body);
    T(on).X(0, 50, 142, "#FFE98A", "PAYDAY");
    on.style.opacity = "0";
    var L = [];
    for (i = 0; i < 16; i++) {
      var c = el("g", {}, k.body);
      T(c).C(-385 + i * 51.3, -94, 8, i % 2 ? "#FFD45A" : "#7DF0C0", so({ "stroke-width": 3 }));
      L.push(c);
    }
    var bm = el("g", {}, k.body);
    [-340, 0, 340].forEach(function(x) {
      T(bm).P("M" + (x - 70) + ",160 H" + (x + 70) + " L" + (x + 165) + ",900 H" + (x - 165) + " Z", "#FFE98A", { opacity: 0.2 });
    });
    bm.style.opacity = "0";
    t = T(k.body);
    t.R(-300, -318, 600, 136, "#10142C", so({ rx: 22, "stroke-width": 9 }));
    t.X(-150, -222, 80, "#E9E4FF", "DAY");
    t.X(196, -222, 60, "#8F8ABF", "/ 30");
    var E = s.day.map(function(q, i2) {
      var g = el("g", {}, k.body);
      T(g).X(40, -210, 116, q[1] === 30 ? "#FFE98A" : "#7DF0C0", "" + q[1]);
      g.style.opacity = i2 ? "0" : "1";
      return g;
    });
    if (s.ask) {
      var A = el("g", {}, k.body);
      T(A).R(-330, 212, 660, 128, "#FFF3D6", so({ rx: 16, "stroke-width": 8 }));
      T(A).X(0, 302, 72, "#1D1228", s.ask[0]);
      later(function(tl) {
        tl.set(A, { scale: 1, svgOrigin: "0 276" }, 0);
        tl.fromTo(A, { scale: 1, svgOrigin: "0 276" }, { scale: 0, svgOrigin: "0 276", duration: 0.22, ease: "back.in(2)", immediateRender: false }, s.ask[1]);
      });
    }
    later(function(tl) {
      s.day.forEach(function(q, i2) {
        tl.set(E[i2], { opacity: i2 ? 0 : 1 }, 0);
        if (i2) {
          tl.set(E[i2 - 1], { opacity: 0 }, q[0]);
          tl.set(E[i2], { opacity: 1 }, q[0]);
        }
      });
      for (var u = 0, n = 0; u < 37; u += 0.385, n++) L.forEach(function(c2, i2) {
        tl.set(c2, { opacity: (i2 + n) % 2 ? 1 : 0.35 }, u);
      });
      if (s.on) {
        tl.set([on, bm], { opacity: 0 }, 0);
        tl.set([on, bm], { opacity: 1 }, s.on);
        if (s.off) tl.set([on, bm], { opacity: 0 }, s.off);
      }
    });
    return { top: -318, w: 960, h: 480, noLabel: true, outline: [[-470, 160], [-470, -318], [470, -318], [470, 160]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
