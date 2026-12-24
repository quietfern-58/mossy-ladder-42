(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#1C2A4A", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  function H(x) {
    var a = Math.max(0, Math.min(1, (Math.abs(x) - 120) / 520));
    return 520 * a * a * (3 - 2 * a);
  }
  S.registerProp("ch1_money/sb_ball", function(s, k) {
    var red = s.kind === "red", keys = s.keys || [[0, 0, 100]], A = el("g", {}, k.body), B = el("g", {}, A), i, a, q, st = { stroke: OL, "stroke-width": 4, "stroke-linejoin": "round" }, show = [];
    function at(ang, d, z, f, t0) {
      var g = el("g", { transform: "rotate(" + ang + ") translate(0," + -d + ") scale(" + z + ")" }, B);
      if (t0 != null) {
        g.style.opacity = "0";
        show.push([g, t0]);
      }
      f(T(g));
      return g;
    }
    function tag(u) {
      u.P("M-20,-34 h40 v26 l-12,10 h-28 Z", "#FFF6E4", st);
      u.C(0, -20, 7, "#F2B33D", { stroke: OL, "stroke-width": 3 });
    }
    var W = [[20, 0.62, function(u) {
      u.R(-9, -78, 18, 120, "#FFD25A", st);
      u.P("M-9,-78 q0,-26 22,-28 l4,10 q-8,6 -8,18 Z", "#FFD25A", st);
      u.R(16, -62, 18, 104, "#3FB6E8", st);
      tag(u);
    }], [140, 0.6, function(u) {
      u.R(-58, -58, 116, 80, "#2B2440", st);
      u.R(-46, -48, 92, 54, "#7FE3FF");
      u.P("M-20,-58 L-36,-88 M20,-58 L36,-88", "none", { stroke: OL, "stroke-width": 6 });
      tag(u);
    }], [255, 0.55, function(u) {
      for (var j = 0; j < 4; j++) el("ellipse", { cx: j % 2 * 12 - 6, cy: -j * 26, rx: 13, ry: 18, fill: "none", stroke: "#8E97B5", "stroke-width": 9 }, u.C(0, 0, 0.01, "none").parentNode);
    }], [80, 0.5, function(u) {
      u.P("M-12,24 V-20 H-52 L0,-104 L52,-20 H12 V24 Z", "#2E8F63", st);
    }], [200, 0.5, function(u) {
      u.R(-60, -40, 120, 16, "#C98A4E", st);
      u.R(-34, -26, 8, 34, "#E2413B");
      u.R(26, -26, 8, 34, "#E2413B");
      tag(u);
    }], [320, 0.42, function(u) {
      u.R(-34, -96, 68, 112, "#FFD25A", st);
      u.C(20, -40, 5, OL);
      tag(u);
    }], [110, 0.42, function(u) {
      u.R(-46, -50, 92, 72, "#FF4FA3", st);
      u.P("M-18,-50 v-18 h36 v18", "none", { stroke: OL, "stroke-width": 7 });
    }], [288, 0.45, function(u) {
      for (var j = 0; j < 5; j++) el("ellipse", { cx: j % 2 * 12 - 6, cy: -j * 26, rx: 13, ry: 18, fill: "none", stroke: "#8E97B5", "stroke-width": 9 }, u.C(0, 0, 0.01, "none").parentNode);
    }]];
    if (red) (s.load || []).forEach(function(t0, i2) {
      var w = W[i2 % W.length];
      at(w[0], 88, w[1], w[2], t0);
    });
    var hd = s.head, HP = el("g", {}, B);
    if (hd) {
      var hz = 0.46, late = [], g1 = at(hd.a, 97, hz, function(u) {
        var arms = "M-54,8 Q-96,-40 -120,-8 M54,8 Q96,-40 120,-8";
        u.P(arms, "none", { stroke: OL, "stroke-width": 30, "stroke-linecap": "round" });
        u.P(arms, "none", { stroke: "#B04BD8", "stroke-width": 20, "stroke-linecap": "round" });
        u.P("M-34,-14 L-48,-52 L-24,-92 L24,-92 L48,-52 L34,-14 Z", "#B04BD8", { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" });
        u.P("M-24,-92 L0,-60 L-48,-52 Z M24,-92 L48,-52 L0,-60 Z", "#CE7BEE");
        u.R(-44, -64, 88, 12, "#E3B54A", { rx: 5 });
        u.R(-38, -68, 34, 24, "#1B1420", { rx: 7, stroke: "#E3B54A", "stroke-width": 4 });
        u.R(4, -68, 34, 24, "#1B1420", { rx: 7, stroke: "#E3B54A", "stroke-width": 4 });
        u.P("M-34,-94 V-136 L-16,-114 L0,-142 L16,-114 L34,-136 V-94 Z", "#FFD25A", st);
        var sc = u.P("M-46,-20 Q0,6 46,-20 V4 Q0,28 -46,4 Z", "#E2413B", st), sc2 = u.R(20, 0, 22, 52, "#E2413B", st), c1 = u.R(104, -52, 40, 34, "#FFFFFF", { rx: 5, stroke: OL, "stroke-width": 5 }), c2 = u.P("M144,-46 q18,10 0,22 M116,-62 q-8,-12 0,-22 M132,-62 q-8,-12 0,-22", "none", { stroke: OL, "stroke-width": 4 });
        var sn = el("g", {}, u.C(0, 0, 0.01, "none").parentNode), v = T(sn);
        v.P("M-46,-52 q4,-22 24,-20 q14,-10 26,2 q22,-6 38,18 q-10,10 -22,2 q-12,12 -26,2 q-20,10 -40,-4 Z", "#FFFFFF", { stroke: OL, "stroke-width": 4 });
        v.P("M-26,-24 q10,-12 24,-4 q16,-6 22,6 q-20,12 -46,-2 Z", "#FFFFFF", { stroke: OL, "stroke-width": 4 });
        v.P("M-32,-132 q8,-12 20,0 Z M10,-112 q10,-10 22,2 Z", "#FFFFFF", { stroke: OL, "stroke-width": 3 });
        if (hd.snow) {
          sn.style.opacity = "0";
          show.push([sn, hd.snow]);
        } else sn.remove();
        [[sc, hd.scarf], [sc2, hd.scarf], [c1, hd.cup], [c2, hd.cup]].forEach(function(p) {
          p[0].style.opacity = "0";
          show.push([p[0], p[1]]);
        });
      }, hd.t);
    }
    el("circle", { cx: 0, cy: 0, r: 100, fill: red ? k.grad("r", [[0, "#F0637A"], [0.72, "#D9324E"], [1, "#A81F3B"]]) : k.grad("r", [[0, "#FFFFFF"], [0.72, "#E4EDFF"], [1, "#A9C1EA"]]), stroke: OL, "stroke-width": 7, "vector-effect": "non-scaling-stroke" }, B);
    for (i = 0; i < 9; i++) {
      a = i * 2.4;
      q = 24 + 7 * i;
      at(a * 180 / PI, q, 1, function(u) {
        u.P("M-13,3 q12,-11 26,2", "none", { stroke: red ? "#FFC9D2" : "#93AEDD", "stroke-width": 4, "stroke-linecap": "round" });
      });
    }
    if (red) (s.load || []).forEach(function(t0, i2) {
      if (i2 < 6) at(i2 * 77 + 30, 54, 0.84, function(u) {
        u.P("M-22,-14 h36 l12,14 l-12,14 h-36 Z", "#FFF6E4", st);
        u.C(12, 0, 5, OL);
        u.R(-14, -5, 18, 9, "#E2413B");
      }, t0);
    });
    else (s.coins || []).forEach(function(t0, i2) {
      at(i2 * 137.5 + 25, 18 + 58 * Math.sqrt((i2 + 0.5) / 12), 1, function(u) {
        u.C(0, 0, 13, "#F2B33D", { stroke: "#8A5A12", "stroke-width": 3 });
        u.C(0, 0, 7, "none", { stroke: "#FFE39A", "stroke-width": 2.5 });
      }, t0);
    });
    el("path", { d: "M-72,-30 Q-58,-68 -20,-78", fill: "none", stroke: "#FFFFFF", "stroke-width": 9, "stroke-linecap": "round", opacity: red ? 0.4 : 0.9 }, A);
    B.setAttribute("transform", "rotate(" + keys[0][1] + ")");
    A.setAttribute("transform", "scale(" + keys[0][2] / 100 + ")");
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      tl.set(B, { svgOrigin: "0 0", rotation: keys[0][1] }, 0);
      tl.set(A, { svgOrigin: "0 0", scale: keys[0][2] / 100 }, 0);
      for (var n = 1; n < keys.length; n++) {
        var p = keys[n - 1], c = keys[n], du = c[0] - p[0];
        if (du <= 0) continue;
        if (p[1] !== c[1]) tl.fromTo(B, { rotation: p[1] }, { rotation: c[1], duration: du, ease: "none", immediateRender: false }, p[0]);
        if (p[2] !== c[2]) tl.fromTo(A, { scale: p[2] / 100 }, { scale: c[2] / 100, duration: du, ease: "none", immediateRender: false }, p[0]);
      }
      show.forEach(function(o2) {
        tl.set(o2[0], { opacity: 0 }, 0);
        if (o2[1] > 0) tl.set(o2[0], { opacity: 1 }, o2[1]);
        else tl.set(o2[0], { opacity: 1 }, 0);
      });
    });
    var R0 = Math.max.apply(null, keys.map(function(q2) {
      return q2[2];
    })), o = [];
    for (i = 0; i < 16; i++) o.push([R0 * Math.cos(i * PI / 8), R0 * Math.sin(i * PI / 8)]);
    return { top: -R0, w: 2 * R0, h: 2 * R0, noLabel: true, outline: o };
  });
})(typeof window !== "undefined" ? window : globalThis);
