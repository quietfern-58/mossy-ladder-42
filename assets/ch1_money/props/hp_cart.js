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
  S.registerProp("ch1_money/hp_cart", function(s, k) {
    var Z = el("g", {}, k.body), Y = el("g", {}, Z), G = el("g", {}, Y), t = T(G), R = t.R, P = t.P, i, L;
    R(-122, -150, 250, 84, "#3A3148", { opacity: 0.6 });
    P("M-122,-150 L-155,-168 H-176", "none", { stroke: OL, "stroke-width": 15, "stroke-linecap": "round" });
    P("M-122,-150 L-155,-168 H-176", "none", { stroke: "#E8262A", "stroke-width": 8, "stroke-linecap": "round" });
    L = el("g", {}, G);
    (s.slots || []).forEach(function(q) {
      var o = el("g", { transform: "translate(" + q[2] + "," + q[3] + ") rotate(" + (q[4] || 0) + ")" }, L), g = el("g", {}, o);
      itm(g, q[0], q[5]);
      if (q[1] > 0) {
        g.style.opacity = "0";
        later(function(tl) {
          tl.set(g, { opacity: 0 }, 0);
          tl.set(g, { opacity: 1 }, q[1]);
          tl.fromTo(g, { scaleY: 0.72, scaleX: 1.14, svgOrigin: "0 0" }, { scaleY: 1, scaleX: 1, svgOrigin: "0 0", duration: 0.28, ease: "back.out(3)", immediateRender: false }, q[1]);
        });
      }
    });
    for (i = 0; i < 11; i++) P("M" + (-118 + i * 24) + ",-148 L" + (-104 + i * 21) + ",-68", "none", { stroke: "#D8DEEA", "stroke-width": 4 });
    for (i = 0; i < 3; i++) P("M" + (-120 + i * 6) + "," + (-124 + i * 27) + " H" + (126 - i * 6), "none", { stroke: "#D8DEEA", "stroke-width": 4 });
    P("M-128,-152 H134 L112,-64 H-106 Z", "none", { stroke: OL, "stroke-width": 13, "stroke-linejoin": "round" });
    P("M-128,-152 H134 L112,-64 H-106 Z", "none", { stroke: "#F4F6FB", "stroke-width": 7, "stroke-linejoin": "round" });
    P("M-100,-64 L-92,-26 H96 L104,-64", "none", { stroke: OL, "stroke-width": 11 });
    P("M-100,-64 L-92,-26 H96 L104,-64", "none", { stroke: "#D8DEEA", "stroke-width": 5 });
    [-86, 90].forEach(function(x) {
      var w = el("g", { transform: "translate(" + x + ",-15)" }, G), v = el("g", {}, w);
      T(v).C(0, 0, 15, "#2A2035", { stroke: OL, "stroke-width": 4 });
      T(v).P("M-10,0 H10 M0,-10 V10", "none", { stroke: "#B9C2D4", "stroke-width": 4 });
      if (s.roll) later(function(tl) {
        steps(tl, v, s.roll, function(q) {
          return { rotation: q[1], svgOrigin: "0 0" };
        });
      });
    });
    later(function(tl) {
      if (s.sway) steps(tl, L, s.sway, function(q) {
        return { rotation: q[1], svgOrigin: "0 -120" };
      });
      if (s.tilt) steps(tl, Z, s.tilt, function(q) {
        return { rotation: q[1], svgOrigin: "0 0" };
      });
      if (s.yaw) steps(tl, Y, s.yaw, function(q) {
        return { scaleX: q[1], svgOrigin: "0 0" };
      });
    });
    return { top: -700, w: 270, h: 700, noLabel: true, outline: [[-130, 0], [-130, -160], [130, -160], [130, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
