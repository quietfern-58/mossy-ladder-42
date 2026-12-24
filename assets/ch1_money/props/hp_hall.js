(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#20172B", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  function half(G, x, y, r, turn) {
    var g = el("g", { transform: "translate(" + x + "," + y + ") rotate(" + (turn || -10) + ")" }, G), t = T(g), d = "", i, a;
    for (i = 0; i < 24; i++) {
      a = i * PI / 12;
      d += (i ? "L" : "M") + (Math.cos(a) * r * (i % 2 ? 0.86 : 1.06)).toFixed(1) + "," + (Math.sin(a) * r * (i % 2 ? 0.86 : 1.06)).toFixed(1) + " ";
    }
    t.P(d + "Z", "#E8262A", { stroke: "#FFFFFF", "stroke-width": r * 0.1 });
    t.X(0, r * 0.12, r * 0.72, "#FFFFFF", "50%");
    t.X(0, r * 0.62, r * 0.46, "#FFFFFF", "OFF");
    return g;
  }
  function saved(G, x, y, w, turn) {
    var g = el("g", { transform: "translate(" + x + "," + y + ") rotate(" + (turn || 0) + ")" }, G), h = w * 0.42, t = T(g);
    t.R(-w / 2, -h / 2, w, h, "#1FB65A", { rx: 5, stroke: "#FFFFFF", "stroke-width": w * 0.05 });
    t.R(-w / 2 - 2, -h / 2 - 2, w + 4, h + 4, "none", { rx: 6, stroke: OL, "stroke-width": 2 });
    t.X(0, w * 0.1, w * 0.27, "#FFFFFF", "SAVED");
    return g;
  }
  function itm(G, K, c, no) {
    var t = T(G), R = t.R, P = t.P, C = t.C, i, s = null;
    if (K === "lamp") {
      R(-34, -14, 68, 14, "#5B4B7A", so({ rx: 6 }));
      R(-5, -120, 10, 108, "#E3B54A", so({ "stroke-width": 4 }));
      P("M-34,-190 H34 L56,-112 H-56 Z", c || "#FFC93C", so());
      s = [22, -128, 27];
    } else if (K === "toaster") {
      R(-46, -58, 92, 56, c || "#7FC4E8", so({ rx: 16 }));
      R(-30, -64, 26, 9, "#2A2035");
      R(4, -64, 26, 9, "#2A2035");
      R(44, -44, 12, 10, "#2A2035", { rx: 3 });
      R(-38, -8, 16, 8, OL);
      R(22, -8, 16, 8, OL);
      s = [-8, -29, 23];
    } else if (K === "rug") {
      R(-120, -46, 240, 46, c || "#B4487E", so({ rx: 20 }));
      for (i = -3; i < 4; i++) R(i * 30 - 5, -44, 10, 42, "#F2D9A0", { opacity: 0.8 });
      C(104, -23, 20, "#8A2F5C", so({ "stroke-width": 4 }));
      P("M104,-23 m-10,0 a10,10 0 1 1 10,10", "none", { stroke: "#F2D9A0", "stroke-width": 4 });
      s = [-62, -24, 25];
    } else if (K === "canoe") {
      P("M-285,-62 Q-262,-2 -190,0 H190 Q262,-2 285,-62 Q200,-40 0,-40 Q-200,-40 -285,-62 Z", c || "#E2703A", so({ "stroke-width": 6 }));
      P("M-262,-34 Q-180,-18 0,-18 Q180,-18 262,-34", "none", { stroke: "#FFE1B0", "stroke-width": 7 });
      s = [-110, -20, 28];
    } else if (K === "teddy") {
      var b = c || "#A9713F", l = "#D9A86C";
      C(-44, -26, 28, b, so());
      C(44, -26, 28, b, so());
      C(-44, -24, 13, l);
      C(44, -24, 13, l);
      el("ellipse", Object.assign({ cx: 0, cy: -70, rx: 56, ry: 58, fill: b }, so()), G);
      el("ellipse", { cx: 0, cy: -62, rx: 32, ry: 36, fill: l }, G);
      C(-62, -94, 22, b, so());
      C(62, -94, 22, b, so());
      C(-36, -196, 19, b, so());
      C(36, -196, 19, b, so());
      C(0, -156, 50, b, so());
      el("ellipse", { cx: 0, cy: -143, rx: 23, ry: 18, fill: l }, G);
      C(0, -151, 7, OL);
      C(-18, -168, 6, OL);
      C(18, -168, 6, OL);
      s = [4, -64, 27];
    } else if (K === "gnome") {
      P("M-30,0 V-40 Q0,-64 30,-40 V0 Z", "#3D7FD0", so());
      C(0, -56, 19, "#F2C9A0", so({ "stroke-width": 4 }));
      P("M-20,-54 Q0,-6 20,-54 Q0,-40 -20,-54 Z", "#FFFFFF", so({ "stroke-width": 3 }));
      P("M-24,-62 L4,-122 L24,-62 Z", "#E8262A", so());
      s = [2, -16, 17];
    } else if (K === "flamingo") {
      P("M-8,0 V-84 M10,0 V-84", "none", { stroke: OL, "stroke-width": 8 });
      P("M-56,-96 Q-44,-138 4,-134 Q46,-132 42,-100 Q30,-74 -10,-76 Q-44,-78 -56,-96 Z", c || "#FF7DB6", so());
      P("M30,-116 Q74,-140 50,-172 Q32,-194 22,-168", "none", { stroke: OL, "stroke-width": 26, "stroke-linecap": "round" });
      P("M30,-116 Q74,-140 50,-172 Q32,-194 22,-168", "none", { stroke: c || "#FF7DB6", "stroke-width": 16, "stroke-linecap": "round" });
      P("M20,-176 l-18,18 l20,2 Z", "#2A2035");
      s = [-12, -104, 21];
    } else if (K === "mat") {
      R(-66, -15, 132, 15, c || "#8A6A3C", so({ rx: 4 }));
      for (i = -5; i < 6; i++) R(i * 12 - 1, -13, 3, 11, "#5E4522");
      s = [0, -9, 17];
    } else if (K === "shade") {
      P("M-34,-66 H34 L58,0 H-58 Z", c || "#4CC2C4", so());
      P("M-46,-32 H46", "none", { stroke: "#FFFFFF", "stroke-width": 6, opacity: 0.7 });
      s = [4, -30, 22];
    }
    if (s && !no) half(G, s[0], s[1], s[2]);
    return s;
  }
  S.registerProp("ch1_money/hp_hall", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, C = t.C, W = s.w, i, j, x, y, a = s.x0, b = s.x1, D = s.drop, B, tone = ["#C99A62", "#B98750", "#D5AA74", "#A9774A"];
    function F(x2) {
      return x2 < a ? 0 : x2 > b ? D : D * (x2 - a) / (b - a);
    }
    R(-500, -2400, W + 500, 3e3 + D, k.vgrad("#2C2440", "#5A4A6B"));
    for (i = 0; i * 420 - 500 < W; i++) {
      x = i * 420 - 420;
      y = F(x + 150) - 1330;
      R(x, y, 260, 20, "#FFFFFF", { rx: 9 });
      P("M" + x + "," + (y + 20) + " H" + (x + 260) + " L" + (x + 340) + "," + (y + 520) + " H" + (x - 80) + " Z", "#FFFFFF", { opacity: 0.05 });
      P("M" + (x + 50) + "," + y + " v-300 M" + (x + 210) + "," + y + " v-300", "none", { stroke: "#1C1428", "stroke-width": 5 });
    }
    for (i = 0; i * 360 - 480 < W; i++) {
      x = i * 360 - 480;
      if (x + 360 > a && x < b) continue;
      if (x > s.till && x < s.till + 1100) continue;
      B = F(x);
      R(x + 8, B - 1130, 344, 1130, "#251C36", { opacity: 0.75 });
      for (j = 1; j < 4; j++) {
        var n = i * 7 + j, u = x + 26, top = B - 330 * j;
        if (j > 1) while (u < x + 290) {
          var bw = 70 + rnd(n, 3) * 70, bh = 90 + rnd(n, 4) * 130;
          bw = Math.min(bw, x + 336 - u);
          R(u, top - bh, bw - 6, bh, tone[(n + Math.round(u)) % 4], { stroke: OL, "stroke-width": 4, opacity: 0.85 });
          R(u + bw / 2 - 9, top - bh, 12, bh, "#E9D2A4", { opacity: 0.5 });
          u += bw;
          n += 3;
        }
        R(x, top, 360, 18, "#E8862E", { stroke: OL, "stroke-width": 4 });
      }
      u = x + 24;
      n = i * 5;
      while (u < x + 300) {
        bw = Math.min(90 + rnd(n, 6) * 60, x + 340 - u);
        bh = 120 + rnd(n, 7) * 110;
        R(u, B - 18 - bh, bw - 6, bh, tone[n % 4], { stroke: OL, "stroke-width": 4, opacity: 0.62 });
        u += bw;
        n += 1;
      }
      R(x + 16, B - 18, 328, 18, "#8A6238", { stroke: OL, "stroke-width": 4 });
      R(x - 9, B - 1160, 18, 1160, "#3E6FB5", { stroke: OL, "stroke-width": 4 });
      if (x > b || x + 720 > a) R(x + 351, B - 1160, 18, 1160, "#3E6FB5", { stroke: OL, "stroke-width": 4 });
    }
    (s.signs || []).forEach(function(q) {
      var g = el("g", { transform: "translate(" + q[0] + "," + (F(q[0]) - q[1]) + ") rotate(" + (q[2] || 0) + ")" }, k.body), h = T(g);
      h.P("M-150,-70 v-500 M150,-70 v-500", "none", { stroke: "#1C1428", "stroke-width": 5 });
      h.R(-200, -74, 400, 148, "#E8262A", so({ rx: 12, "stroke-width": 6 }));
      h.R(-186, -60, 372, 120, "none", { rx: 8, stroke: "#FFFFFF", "stroke-width": 5 });
      h.X(0, 28, 82, "#FFFFFF", "50% OFF");
    });
    (s.stand || []).forEach(function(q) {
      y = F(q[0]);
      R(q[0] - 7, y - 330, 14, 330, "#3E6FB5", ST);
      R(q[0] - 74, y - 344, 148, 18, "#E8862E", ST);
      R(q[0] - 50, y - 12, 100, 12, "#3E6FB5", ST);
    });
    P("M-500,0 H" + a + " L" + b + "," + D + " H" + W + " V" + (D + 1200) + " H-500 Z", k.vgrad("#B9B2C4", "#7E7690"), ST);
    for (j = 0; j < 4; j++) P("M-500," + (40 + j * j * 24 + j * 30) + " H" + a + " L" + b + "," + (D + 40 + j * j * 24 + j * 30) + " H" + W, "none", { stroke: "#8F879F", "stroke-width": 4 });
    P("M" + (a + 10) + ",18 L" + (b - 10) + "," + (D + 18), "none", { stroke: "#F2C230", "stroke-width": 16, "stroke-dasharray": "46 30" });
    return { top: -2400, noLabel: true, outline: [[-500, 900], [-500, -2400], [W, -2400], [W, 900]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
