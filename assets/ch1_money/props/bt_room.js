(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#1D1228", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  var ST = { stroke: OL, "stroke-width": 5, "stroke-linejoin": "round" }, RED = "#E3242B";
  function so(o) {
    return Object.assign({}, ST, o || {});
  }
  function eye(t, x, y, h, c) {
    var w = h * 0.24, b = h * 0.62, s = h * 0.17;
    t.R(x - w / 2, y - h / 2, w, h, c || RED);
    t.R(x - b / 2, y - h / 2, b, s, c || RED);
    t.R(x - b / 2, y + h / 2 - s, b, s, c || RED);
  }
  function card(G, x, y, w, h, turn, front) {
    var g = el("g", { transform: "translate(" + x + "," + y + ") rotate(" + (turn || 0) + ")" }, G), t = T(g), m = w * 0.1;
    t.R(-w / 2, -h / 2, w, h, "#FFF6E8", { rx: w * 0.12, stroke: OL, "stroke-width": Math.max(3, w * 0.03) });
    if (front) {
      t.P("M0," + -h * 0.24 + " C" + w * 0.5 + "," + h * 0.02 + " " + w * 0.36 + "," + h * 0.2 + " " + w * 0.06 + "," + h * 0.11 + " L" + w * 0.14 + "," + h * 0.25 + " H" + -w * 0.14 + " L" + -w * 0.06 + "," + h * 0.11 + " C" + -w * 0.36 + "," + h * 0.2 + " " + -w * 0.5 + "," + h * 0.02 + " 0," + -h * 0.24 + " Z", "#2B2140");
    } else {
      t.R(-w / 2 + m, -h / 2 + m, w - 2 * m, h - 2 * m, "none", { rx: w * 0.07, stroke: RED, "stroke-width": Math.max(2, w * 0.045) });
      eye(t, 0, 0, h * 0.52);
    }
    return g;
  }
  S.registerProp("ch1_money/bt_room", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, C = t.C, W = s.w, i, j, x, y;
    R(-700, -3e3, W + 1400, 3900, k.vgrad("#2A1636", "#55305F"));
    for (i = -2; i < W / 170 + 4; i++) for (j = 0; j < 14; j++) {
      x = i * 170 + j % 2 * 85 - 200;
      y = -2360 + j * 130;
      P("M" + x + "," + (y - 30) + " L" + (x + 17) + "," + y + " L" + x + "," + (y + 30) + " L" + (x - 17) + "," + y + " Z", "#7A4A82", { opacity: 0.32 });
    }
    R(-700, -640, W + 1400, 26, "#8A5A3A", { stroke: OL, "stroke-width": 4 });
    R(-700, -614, W + 1400, 700, "#3B2044");
    for (i = -3; i < W / 240 + 3; i++) R(i * 240 + 30, -570, 180, 470, "none", { rx: 8, stroke: "#6A4070", "stroke-width": 6 });
    [[190, -960, 0], [980, -1010, 1], [210, -1560, 2], [1180, -1500, 3], [330, -2080, 1]].forEach(function(q) {
      R(q[0] - 88, q[1] - 112, 176, 224, "#C9974B", so());
      R(q[0] - 66, q[1] - 90, 132, 180, "#F1E3CB", { stroke: OL, "stroke-width": 3 });
      var g = el("g", { transform: "translate(" + q[0] + "," + q[1] + ")" }, k.body), h = T(g), c = q[2] % 2 ? "#C23B4B" : "#3A2A52";
      if (q[2] === 0) h.P("M0,-52 C60,4 44,38 8,22 L18,52 H-18 L-8,22 C-44,38 -60,4 0,-52 Z", c);
      else if (q[2] === 1) h.P("M0,-54 L38,0 L0,54 L-38,0 Z", c);
      else if (q[2] === 2) {
        h.C(0, -26, 20, c);
        h.C(-22, 8, 20, c);
        h.C(22, 8, 20, c);
        h.P("M-6,0 H6 L16,50 H-16 Z", c);
      } else h.P("M0,48 C-66,2 -40,-54 0,-20 C40,-54 66,2 0,48 Z", c);
    });
    R(-700, -2420, W + 1400, 34, "#8A5A3A", { stroke: OL, "stroke-width": 4 });
    R(-700, -3e3, W + 1400, 582, "#1F102A");
    R(-700, 86, W + 1400, 900, "#3B2044");
    for (i = -3; i < W / 240 + 3; i++) R(i * 240 + 30, 60, 180, 300, "none", { rx: 8, stroke: "#55305F", "stroke-width": 6 });
    R(-700, 404, W + 1400, 24, "#8A5A3A", { stroke: OL, "stroke-width": 4 });
    R(-700, 428, W + 1400, 700, k.vgrad("#7A4A52", "#4A2A3A"));
    for (i = 0; i < 5; i++) R(-700, 470 + i * i * 16 + i * 34, W + 1400, 5, "#5E3644");
    R(-700, 198, W + 1400, 60, OL, { opacity: 0.28 });
    P("M-700,-26 H" + (W + 700) + " V130 H-700 Z", k.vgrad("#1E7A4C", "#2FA268"), so());
    P("M-700,6 H" + (W + 700), "none", { stroke: "#5CC78C", "stroke-width": 4, opacity: 0.45, "stroke-dasharray": "70 40" });
    R(-700, 124, W + 1400, 74, k.vgrad("#A8683A", "#7A4526"), so({ "stroke-width": 6 }));
    R(-700, 140, W + 1400, 9, "#D79A5E", { opacity: 0.7 });
    for (i = -3; i < W / 190 + 4; i++) C(i * 190 + 40, 168, 8, "#F0C46A", { stroke: OL, "stroke-width": 3 });
    [90, W - 110].forEach(function(q) {
      P("M" + (q - 46) + ",198 H" + (q + 46) + " L" + (q + 26) + ",560 H" + (q - 26) + " Z", "#6B3B22", so({ "stroke-width": 6 }));
    });
    return { top: -3e3, noLabel: true, outline: [[-700, 900], [-700, -3e3], [W + 700, -3e3], [W + 700, 900]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
