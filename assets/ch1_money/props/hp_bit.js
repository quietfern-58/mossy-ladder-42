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
  S.registerProp("ch1_money/hp_bit", function(s, k) {
    var G = el("g", {}, k.body), t = T(G), K = s.kind, w = 60, h = 60, bot = false, i;
    if (K === "item") {
      var q = itm(G, s.of, s.colour, s.slap != null);
      bot = true;
      w = 120;
      h = 190;
      if (s.slap != null) {
        var g = el("g", {}, G);
        half(g, q[0], q[1], q[2]);
        g.style.opacity = "0";
        later(function(tl) {
          tl.set(g, { opacity: 0 }, 0);
          tl.set(g, { opacity: 1 }, s.slap);
          tl.fromTo(g, { scale: 1.8, svgOrigin: q[0] + " " + q[1] }, { scale: 1, svgOrigin: q[0] + " " + q[1], duration: 0.12, ease: "power2.in", immediateRender: false }, s.slap - 0.01);
          tl.fromTo(G, { rotation: 0, svgOrigin: "0 0" }, { rotation: -11, svgOrigin: "0 0", duration: 0.1, ease: "power2.out", immediateRender: false }, s.slap);
          tl.to(G, { rotation: 0, svgOrigin: "0 0", duration: 0.35, ease: "elastic.out(1,0.4)" }, s.slap + 0.1);
        });
      }
    } else if (K === "saved") {
      saved(G, 0, 0, s.w || 62, s.turn || 0);
      w = 62;
      h = 28;
    } else if (K === "half") {
      half(G, 0, 0, 27);
    } else if (K === "bunch") {
      for (i = 0; i < 5; i++) saved(G, -6 + i * 4, 12 - i * 7, 62, -16 + i * 8);
    } else if (K === "stack") {
      bot = true;
      w = 80;
      h = 90;
      (s.on || []).forEach(function(q2, n) {
        var o = el("g", {}, G), p = s.on[n + 1];
        for (var j = 0; j < q2[1]; j++) saved(o, (rnd(j, 3) - 0.5) * 12, -9 - j * 9, 74, (rnd(j, 5) - 0.5) * 10);
        if (q2[0] > 0) o.style.opacity = "0";
        later(function(tl) {
          tl.set(o, { opacity: q2[0] > 0 ? 0 : 1 }, 0);
          if (q2[0] > 0) {
            tl.set(o, { opacity: 1 }, q2[0]);
          }
          if (p) tl.set(o, { opacity: 0 }, p[0]);
        });
      });
    } else if (K === "gun") {
      t.P("M-34,-22 H20 L34,-12 L20,-2 H-4 L-10,24 H-32 L-26,-2 H-34 Z", "#FFB22E", so());
      t.C(-12, -24, 15, "#1FB65A", so({ "stroke-width": 4 }));
      t.C(-12, -24, 5, "#FFFFFF");
      t.R(24, -18, 14, 13, "#2A2035", { rx: 3 });
      if (s.left) G.setAttribute("transform", "scale(-1,1)");
      w = 70;
      h = 50;
    } else if (K === "cap") {
      t.P("M-34,4 Q-32,-32 0,-32 Q32,-32 34,4 Z", "#E8262A", so());
      t.P("M" + (s.left ? "6,4 H-58 Q-52,-10 -32,-8 Z" : "-6,4 H58 Q52,-10 32,-8 Z"), "#B0181E", so({ "stroke-width": 4 }));
      t.R(-16, -24, 32, 17, "#FFFFFF", { rx: 4 });
      t.X(0, -11, 13, "#E8262A", "TILL");
      w = 70;
      h = 40;
    } else if (K === "mirror") {
      bot = true;
      w = 230;
      h = 400;
      t.P("M-90,0 L-60,-60 M90,0 L60,-60", "none", { stroke: OL, "stroke-width": 16, "stroke-linecap": "round" });
      t.R(-122, -400, 244, 384, "#C98A4B", so({ rx: 24, "stroke-width": 6 }));
      t.R(-104, -382, 208, 348, k.vgrad("#A9D3E2", "#6F9DB4"), { rx: 14, stroke: OL, "stroke-width": 4 });
      t.P("M-90,-240 L30,-372 H64 L-90,-200 Z M-90,-160 L84,-350 V-326 L-90,-134 Z", "#FFFFFF", { opacity: 0.3 });
    } else if (K === "loaf") {
      t.P("M-54,20 Q-66,-6 -44,-20 Q-30,-32 -12,-24 Q6,-36 24,-24 Q46,-30 54,-10 Q62,10 52,20 Z", "#D9934A", so());
      t.P("M-30,-20 l8,18 M-2,-24 l8,20 M26,-22 l8,18", "none", { stroke: "#8E5522", "stroke-width": 5, "stroke-linecap": "round" });
      w = 116;
      h = 50;
    } else if (K === "bread") {
      var m = s.side || 1;
      t.P("M0,20 L" + -5 * m + ",8 L" + 4 * m + ",-4 L" + -4 * m + ",-14 L0,-26 Q" + 24 * m + ",-34 " + 38 * m + ",-20 Q" + 56 * m + ",-6 " + 46 * m + ",20 Z", "#D9934A", so());
      t.P("M" + 2 * m + ",17 L" + -2 * m + ",8 L" + 7 * m + ",-4 L0,-14 L" + 3 * m + ",-22 L" + 13 * m + ",-20 L" + 11 * m + ",17 Z", "#FFF1D2");
      t.P("M" + 24 * m + ",-22 l" + 6 * m + ",16", "none", { stroke: "#8E5522", "stroke-width": 5, "stroke-linecap": "round" });
      if (s.stuck != null) {
        var u = el("g", {}, G);
        saved(u, 25 * m, 4, 48, -8);
        u.style.opacity = "0";
        later(function(tl) {
          tl.set(u, { opacity: 0 }, 0);
          tl.set(u, { opacity: 1 }, s.stuck);
          tl.fromTo(u, { scale: 1.7, svgOrigin: 25 * m + " 4" }, { scale: 1, svgOrigin: 25 * m + " 4", duration: 0.12, ease: "power2.in", immediateRender: false }, s.stuck - 0.01);
        });
      }
      w = 56;
      h = 46;
    } else if (K === "jar") {
      var gl = "M-32,30 Q-32,42 -20,42 H20 Q32,42 32,30 V-22 Q32,-29 20,-31 H-20 Q-32,-29 -32,-22 Z", cp = el("clipPath", { id: "hpjar" }, G), ci;
      el("path", { d: gl }, cp);
      t.P(gl, "#DCEBFA", { opacity: 0.45 });
      ci = el("g", { "clip-path": "url(#hpjar)" }, G);
      var cs = [];
      for (i = 0; i < 12; i++) cs.push(T(ci).R(-29, 35 - i * 5.5, 58, 5.5, "#F2B33D", { rx: 2, stroke: "#A9782A", "stroke-width": 1.3 }));
      later(function(tl) {
        s.fill.forEach(function(q2) {
          cs.forEach(function(c, n) {
            tl.set(c, { opacity: n < q2[1] ? 1 : 0 }, q2[0]);
          });
        });
      });
      if (s.stuff != null) {
        var sg = el("g", {}, ci);
        for (i = 0; i < 9; i++) saved(sg, (rnd(i, 2) - 0.5) * 34, 32 - i * 7, 50, (rnd(i, 4) - 0.5) * 80);
        var hang = el("g", {}, G);
        saved(hang, 24, -34, 46, 58);
        saved(hang, -16, -44, 46, -24);
        [sg, hang].forEach(function(o) {
          o.style.opacity = "0";
          later(function(tl) {
            tl.set(o, { opacity: 0 }, 0);
            tl.set(o, { opacity: 1 }, s.stuff);
          });
        });
        later(function(tl) {
          tl.fromTo(sg, { y: 66 }, { y: 0, duration: 0.7, ease: "none", immediateRender: false }, s.stuff);
          tl.set(hang, { opacity: 0 }, s.stuff);
          tl.set(hang, { opacity: 1 }, s.stuff + 0.7);
        });
      }
      t.P(gl, "none", { stroke: "#F4FAFF", "stroke-width": 5, "stroke-linejoin": "round" });
      t.P("M-20,-14 V20", "none", { stroke: "#FFFFFF", "stroke-width": 5, opacity: 0.5, "stroke-linecap": "round" });
      t.R(-24, -38, 48, 9, "#DCE6F5", { rx: 4, stroke: OL, "stroke-width": 2.5 });
      w = 64;
      h = 84;
      if (s.spin) later(function(tl) {
        steps(tl, G, s.spin, function(q2) {
          return { rotation: q2[1], svgOrigin: "0 0" };
        });
      });
    }
    return bot ? box(w, h) : { top: -h / 2, w, h, noLabel: true, outline: [[-w / 2, h / 2], [-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
