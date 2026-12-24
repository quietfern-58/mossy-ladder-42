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
  S.registerProp("ch1_money/hp_ribbon", function(s, k) {
    var i;
    function pt(u, p2) {
      var a2 = 1 - u;
      return [a2 * a2 * a2 * p2[0][0] + 3 * a2 * a2 * u * p2[1][0] + 3 * a2 * u * u * p2[2][0] + u * u * u * p2[3][0], a2 * a2 * a2 * p2[0][1] + 3 * a2 * a2 * u * p2[1][1] + 3 * a2 * u * u * p2[2][1] + u * u * u * p2[3][1]];
    }
    function run(t0, T1, p2, w, spin) {
      var o = el("g", {}, k.body), v = el("g", {}, o);
      saved(v, 0, 0, w, 0);
      o.style.opacity = "0";
      later(function(tl) {
        var n = 9, j, q, r, a2;
        tl.set(o, { opacity: 0 }, 0);
        tl.set(o, { opacity: 1 }, t0);
        for (j = 0; j < n; j++) {
          q = pt(j / n, p2);
          r = pt((j + 1) / n, p2);
          a2 = spin * j / n;
          tl.fromTo(o, { x: q[0], y: q[1] }, { x: r[0], y: r[1], duration: T1 / n, ease: "none", immediateRender: false }, t0 + j * T1 / n);
        }
        tl.fromTo(v, { rotation: 0, transformOrigin: "50% 50%" }, { rotation: spin, transformOrigin: "50% 50%", duration: T1, ease: "none", immediateRender: false }, t0);
        if (p2.gone) tl.set(o, { opacity: 0 }, t0 + T1);
      });
    }
    var J = s.jar, C = s.face, p;
    for (i = 0; i < 26; i++) {
      p = [[0, 0], [-70, -170 - i % 3 * 16], [J[0] - 40, J[1] - 250], J];
      p.gone = true;
      run(s.at + i * 0.036, 0.42, p, 58, -300 + i % 4 * 30);
    }
    for (i = 0; i < 34; i++) {
      var a = rnd(i, 3), x1 = -120 - a * 640, y1 = s.floor - 4 + rnd(i, 8) * 40;
      p = [[0, 0], [C[0] * 0.5, C[1] * 0.9 - 30 * rnd(i, 2)], [C[0] - 60 - a * 260, C[1] - 260 * rnd(i, 4)], [x1, y1]];
      run(s.at2 - 0.1 + i * 0.032, 0.75 + rnd(i, 5) * 0.4, p, 60, (rnd(i, 6) - 0.5) * 800);
    }
    (s.drip || []).forEach(function(q, i2) {
      run(q[0], 0.55 + rnd(i2, 2) * 0.2, [[q[1], q[2]], [q[1] + 10, q[2] + 40], [q[1] + 30 - i2 * 9, q[2] + 160], [q[1] + 50 - i2 * 22, s.floor + 6]], 54, (rnd(i2, 7) - 0.5) * 500);
    });
    return { top: -300, noLabel: true, outline: [[-800, 300], [-800, -300], [0, -300], [0, 300]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
