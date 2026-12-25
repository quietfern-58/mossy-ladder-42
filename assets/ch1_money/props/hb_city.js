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
  S.registerProp("ch1_money/hb_city", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, C = t.C, i, j, x, a = s.x0, b = s.x1, u = s.y2, A = s.ay;
    R(-1800, -2600, 5400, 4600, k.vgrad("#0C1F3A", "#1F6C78"));
    for (i = 0; i < 70; i++) C(-900 + rnd(i, 1) * 3600, -2300 + rnd(i, 2) * 1900, 1.5 + rnd(i, 3) * 2.4, "#DFF6FF", { opacity: 0.3 + 0.6 * rnd(i, 4) });
    C(420, -760, 74, "#F6F1D5", { opacity: 0.95 });
    C(446, -776, 62, "#17405A", { opacity: 0 });
    C(420, -760, 130, "#F6F1D5", { opacity: 0.12 });
    for (i = 0; i < 26; i++) {
      x = -900 + i * 142;
      var h = 200 + rnd(i, 5) * 620;
      R(x, -h + 300, 118, 1700, "#164A60", { opacity: 0.85 });
      for (j = 0; j < 26; j++) if (rnd(i * 31 + j, 6) > 0.55) R(x + 16 + j % 3 * 32, -h + 330 + Math.floor(j / 3) * 52, 18, 26, rnd(j, i) > 0.3 ? "#FFD98A" : "#8FE3E0", { opacity: 0.6 });
    }
    for (i = 0; i < 15; i++) {
      x = -820 + i * 236;
      var g = 60 + rnd(i, 7) * 330;
      R(x, g, 186, 1700, "#0F3448");
      R(x, g, 186, 9, "#1C566B");
      for (j = 0; j < 24; j++) if (rnd(i * 17 + j, 8) > 0.5) R(x + 20 + j % 4 * 39, g + 34 + Math.floor(j / 4) * 60, 22, 32, "#FFD98A", { opacity: 0.72 });
    }
    R(-1800, A + 150, 5400, 1500, k.vgrad("#3B4B55", "#1B2A36"));
    for (i = 0; i < 26; i++) R(-900 + i * 150, A + 246, 80, 9, "#FFE3A0", { opacity: 0.5 });
    var w0 = s.aw[0], w1 = s.aw[1], n = Math.round((w1 - w0) / 58), st = (w1 - w0) / n;
    R(w0 + 14, A + 54, w1 - w0 - 28, 110, k.vgrad("#FFC873", "#A55B2A"), ST);
    for (i = 0; i < n; i += 2) R(w0 + 22 + i * st, A + 92, st * 1.3, 52, ["#7FBF6A", "#E8703A", "#F2D24B", "#C94B5B"][i / 2 % 4], so({ "stroke-width": 3, rx: 5 }));
    for (i = 0; i <= 6; i++) R(w0 + 14 + i * (w1 - w0 - 34) / 6, A + 54, 9, 116, "#0B1626");
    for (i = 0; i < n; i++) P("M" + (w0 + i * st) + "," + A + " h" + st + " v58 q" + -st / 2 + ",26 " + -st + ",0 Z", i % 2 ? "#FFF6E6" : "#E8433F", so({ "stroke-width": 4 }));
    C((w0 + w1) / 2, A + 110, 420, "#FFC873", { opacity: 0.12 });
    R(-1800, -8, 1800 + a, 2600, "#12293C", ST);
    P("M-1800," + (-u - 10) + " H" + (a - 34) + " L" + a + ",0 H-1800 Z", "#2F6478", ST);
    R(-1800, 0, 1800 + a, 26, "#3E7F92", so({ "stroke-width": 4 }));
    for (i = 0; i < 12; i++) R(a - 78 - i % 3 * 92, 90 + Math.floor(i / 3) * 128, 46, 68, i % 4 ? "#FFD98A" : "#23455A", { stroke: OL, "stroke-width": 4 });
    R(b + 34, -1500, 2200, 4100, "#173B4E", ST);
    for (i = 0; i < 24; i++) {
      x = b + 420 + i % 4 * 104;
      R(x, -1180 + Math.floor(i / 4) * 236, 58, 96, i % 5 ? "#FFD98A" : "#23455A", { stroke: OL, "stroke-width": 4, opacity: 0.9 });
    }
    for (i = 0; i < 9; i++) R(b + 70 + i % 3 * 112, 130 + Math.floor(i / 3) * 190, 58, 92, i % 4 ? "#FFD98A" : "#23455A", { stroke: OL, "stroke-width": 4 });
    R(b + 150, -u - 330, 190, 330, "#FFE9B0", ST);
    R(b + 162, -u - 318, 80, 318, "#FFD27A", { stroke: OL, "stroke-width": 4 });
    R(b + 250, -u - 318, 80, 318, "#FFD27A", { stroke: OL, "stroke-width": 4 });
    C(b + 245, -u - 160, 330, "#FFE9B0", { opacity: 0.17 });
    P("M" + (b + 26) + "," + (-u - 10) + " H" + (b + 460) + " V0 H" + b + " Z", "#FFE3A0", ST);
    R(b - 4, 0, 470, 34, "#F2B33D", so({ "stroke-width": 5 }));
    for (i = 0; i < 4; i++) P("M" + (b + 40 + i * 116) + ",34 v34 q0,20 20,20 h14 v-54 Z", "#8E5F14", so({ "stroke-width": 4 }));
    var S2 = el("g", {}, k.body), q = T(S2);
    q.R(b + 52, -u - 520, 386, 122, "#0B1626", so({ rx: 16, stroke: "#FFCB45", "stroke-width": 9 }));
    q.X(b + 245, -u - 428, 86, "#FFE98A", "PAYDAY");
    for (i = 0; i < 13; i++) (function(i2) {
      var c = q.C(b + 66 + i2 * 30, -u - 398, 6.5, "#FFF6D0");
      later(function(tl) {
        for (var m = 0; m < 48; m++) tl.set(c, { attr: { fill: (i2 + m) % 3 ? "#FFF6D0" : "#C98A1E" } }, m * 0.769);
      });
    })(i);
    if (s.lit) {
      var gl = T(S2).C(b + 245, -u - 250, 420, "#FFE98A", { opacity: 0 });
      later(function(tl) {
        s.lit.forEach(function(v) {
          tl.fromTo(gl, { opacity: 0.4 }, { opacity: 0, duration: 0.9, ease: "power1.out", immediateRender: false }, v);
        });
      });
    }
    return { top: -2600, noLabel: true, outline: [[-1800, 2e3], [-1800, -2600], [3600, -2600], [3600, 2e3]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
