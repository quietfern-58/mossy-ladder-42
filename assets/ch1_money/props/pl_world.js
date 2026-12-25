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
  S.registerProp("ch1_money/pl_world", function(s, k) {
    var t = T(k.body), i, H = -1170;
    t.R(-900, -3e3, 2900, 3200, k.vgrad("#5FB4EA", "#D6F0FF"));
    [[150, -1500, 60], [900, -1330, 72], [960, -760, 54], [40, -980, 46]].forEach(function(c) {
      t.C(c[0] - c[2], c[1] + 14, c[2] * 0.7, "#FFFFFF", { opacity: 0.85 });
      t.C(c[0], c[1], c[2], "#FFFFFF", { opacity: 0.85 });
      t.C(c[0] + c[2], c[1] + 16, c[2] * 0.75, "#FFFFFF", { opacity: 0.85 });
    });
    t.P("M-800,100 L-260,-640 L60,100 Z M1000,100 L1330,-720 L1900,100 Z", "#8DB3CF");
    t.P("M-330,60 L30,-560 L96,-600 L190,-880 L286,-1010 L330," + H + " H770 L820,-1080 L1010,-980 L1000,-500 L985,60 Z", "#7D8AA3", so({ "stroke-width": 8 }));
    t.P("M286,-1010 L330," + H + " H770 L820,-1080 L700,-1010 L640,-1060 L560,-980 L470,-1050 L390,-960 Z", "#F4F9FF", so({ "stroke-width": 5 }));
    [[420, -520], [520, -300], [470, -760], [700, -420], [640, -700], [880, -330], [900, -560]].forEach(function(c) {
      t.P("M" + c[0] + "," + c[1] + " l46,-40 l40,16", "none", { stroke: "#66738C", "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round" });
    });
    t.P("M760,-1170 H1010 V-1075 L960,-1040 L812,-1060 Z", "#5D6880", ST);
    t.P("M760,-1170 H1010 V-1140 L770,-1128 Z", "#F4F9FF", so({ "stroke-width": 4 }));
    t.P("M-900,20 Q100,-70 540,-14 Q1000,-60 2000,20 V900 H-900 Z", "#7CC063", ST);
    for (i = 0; i < 26; i++) {
      var fx = -80 + rnd(i, 2) * 1240, fy = 60 + rnd(i, 6) * 330;
      t.C(fx, fy, 7, ["#FFFFFF", "#FFD45A", "#FF8FB8"][i % 3]);
    }
    function way(P) {
      var d = "M" + P.map(function(p) {
        return p[0] + "," + p[1];
      }).join(" L");
      t.P(d, "none", { stroke: OL, "stroke-width": 25, "stroke-linejoin": "round", "stroke-linecap": "round" });
      t.P(d, "none", { stroke: "#F0D6A0", "stroke-width": 15, "stroke-linejoin": "round", "stroke-linecap": "round" });
    }
    way(s.zig);
    way(s.top);
    t.R(330, H - 4, 440, 20, "#F0D6A0", so({ "stroke-width": 5 }));
    t.R(588, H - 150, 14, 1170, "#5A6072", { opacity: 0 });
    t.P("M618," + (H - 172) + " V-20", "none", { stroke: OL, "stroke-width": 8 });
    t.P("M618," + (H - 172) + " V-20", "none", { stroke: "#C9CFDB", "stroke-width": 3 });
    t.R(612, H - 176, 100, 15, "#6A7088", so({ "stroke-width": 4 }));
    t.R(700, H - 176, 15, 176, "#6A7088", so({ "stroke-width": 4 }));
    t.C(618, H - 168, 24, "#E3242B", ST);
    t.C(618, H - 168, 8, "#FFFFFF");
    t.P("M880,-1052 V-10", "none", { stroke: OL, "stroke-width": 11 });
    t.P("M880,-1052 V-10", "none", { stroke: "#E9D3AE", "stroke-width": 5 });
    t.C(880, -1052, 17, "#8A90A8", ST);
    t.R(451, H - 300, 11, 300, "#FFFFFF", so({ "stroke-width": 5 }));
    var fl = function(c) {
      var g = el("g", {}, k.body);
      T(g).P("M462," + (H - 296) + " q60,-26 120,0 q50,20 92,-6 V" + (H - 176) + " q-46,26 -92,6 q-60,-26 -120,0 Z", c, ST);
      T(g).X(566, H - 213, 60, "#FFFFFF", "2000 m");
      return g;
    }, A = fl("#E3242B");
    if (s.win) {
      var B2 = fl(s.win[1]);
      B2.style.opacity = "0";
      later(function(tl) {
        tl.set(B2, { opacity: 0 }, 0);
        tl.set(A, { opacity: 1 }, 0);
        tl.set(A, { opacity: 0 }, s.win[0]);
        tl.set(B2, { opacity: 1 }, s.win[0]);
      });
    }
    if (s.ask) {
      var Q = el("g", {}, k.body), q = T(Q);
      q.R(46, -560, 16, 560, "#8A5A34", so({ "stroke-width": 4 }));
      q.R(1018, -560, 16, 560, "#8A5A34", so({ "stroke-width": 4 }));
      q.R(36, -600, 1008, 128, "#FFF3D6", so({ rx: 14, "stroke-width": 8 }));
      q.X(540, -510, 74, "#1D1228", s.ask[0]);
      later(function(tl) {
        tl.fromTo(Q, { y: 0 }, { y: 1300, duration: 0.5, ease: "power2.in", immediateRender: false }, s.ask[1]);
        tl.set(Q, { opacity: 1 }, 0);
        tl.set(Q, { opacity: 0 }, s.ask[1] + 0.52);
      });
    }
    return { top: -3e3, noLabel: true, outline: [[-900, 900], [-900, -3e3], [2e3, -3e3], [2e3, 900]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
