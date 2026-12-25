(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#2A1B33", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  function coast(G, x, y, w, h) {
    var t = T(G), id = "pfc" + Math.round(x * 7 + y * 3 + w * 11 + h * 13), cp = el("clipPath", { id }, G), g, q;
    el("rect", { x, y, width: w, height: h }, cp);
    g = el("g", { "clip-path": "url(#" + id + ")" }, G);
    q = T(g);
    q.R(x, y, w, h, "#8EDBF0");
    q.C(x + w * 0.7, y + h * 0.3, h * 0.16, "#FFC933");
    q.R(x, y + h * 0.5, w, h * 0.3, "#2FA7C4");
    q.P("M" + x + "," + (y + h * 0.62) + " q" + w * 0.12 + "," + -h * 0.05 + " " + w * 0.25 + ",0 t" + w * 0.25 + ",0 t" + w * 0.25 + ",0 t" + w * 0.25 + ",0", "none", { stroke: "#D8F6FF", "stroke-width": Math.max(1.5, h * 0.02) });
    q.P("M" + x + "," + (y + h) + " V" + (y + h * 0.82) + " Q" + (x + w * 0.45) + "," + (y + h * 0.68) + " " + (x + w) + "," + (y + h * 0.8) + " V" + (y + h) + " Z", "#FFE2A0");
    q.P("M" + (x + w * 0.24) + "," + (y + h * 0.84) + " Q" + (x + w * 0.2) + "," + (y + h * 0.6) + " " + (x + w * 0.3) + "," + (y + h * 0.4), "none", { stroke: "#8E5828", "stroke-width": w * 0.04, "stroke-linecap": "round" });
    [[-0.2, 0.04], [-0.12, -0.1], [0.06, -0.13], [0.2, -0.02], [0.14, 0.1]].forEach(function(a) {
      q.P("M" + (x + w * 0.3) + "," + (y + h * 0.4) + " Q" + (x + w * (0.3 + a[0] * 0.5)) + "," + (y + h * (0.4 + a[1] - 0.07)) + " " + (x + w * (0.3 + a[0])) + "," + (y + h * (0.4 + a[1])), "none", { stroke: "#2F9E5B", "stroke-width": w * 0.05, "stroke-linecap": "round" });
    });
    return g;
  }
  function lure(G, x, y, k, kind) {
    var g = el("g", { transform: "translate(" + x + "," + y + ") scale(" + k + ")" }, G), t = T(g);
    if (kind === "food") {
      t.P("M-34,-14 H34 L26,50 H-26 Z", "#FFFFFF", so());
      t.P("M-31,8 H31 L28,30 H-28 Z", "#E8262A");
      t.P("M-34,-14 Q0,-58 34,-14", "#F2A65A", so());
      t.P("M-10,-34 L6,-64 M8,-34 L26,-60", "none", { stroke: OL, "stroke-width": 6, "stroke-linecap": "round" });
    } else if (kind === "phone") {
      t.R(-28, -54, 56, 106, "#241B3A", so({ rx: 9 }));
      t.R(-21, -44, 42, 82, "#8FE3FF", { rx: 3 });
      t.P("M-14,20 L10,-32", "none", { stroke: "#FFFFFF", "stroke-width": 7, "stroke-linecap": "round" });
    } else if (kind === "sale") {
      t.P("M-50,-6 L-16,-44 H46 V34 H-16 Z", "#FFFFFF", so());
      t.C(-24, -5, 7, OL);
      t.X(18, 14, 52, "#E8262A", "%");
    } else if (kind === "party") {
      t.P("M-40,46 V4 H40 V46 Z", "#FFB3D0", so());
      t.P("M-40,12 q10,16 20,0 q10,16 20,0 q10,16 20,0 q10,16 20,0 V4 H-40 Z", "#FFFFFF", so({ "stroke-width": 4 }));
      t.R(-5, -26, 10, 30, "#FFC933", so({ "stroke-width": 4 }));
      t.P("M0,-52 q14,16 0,24 q-14,-8 0,-24 Z", "#FF7A2F", so({ "stroke-width": 3 }));
    } else if (kind === "gadget") {
      t.R(-54, -24, 108, 60, "#3FC1A0", so({ rx: 26 }));
      t.P("M-32,-8 V20 M-46,6 H-18", "none", { stroke: "#FFFFFF", "stroke-width": 9 });
      t.C(26, -4, 8, "#FFFFFF");
      t.C(38, 16, 8, "#FFFFFF");
      t.P("M0,-24 V-50", "none", { stroke: OL, "stroke-width": 6 });
      t.C(0, -54, 8, "#FFC933", so({ "stroke-width": 4 }));
    } else {
      t.R(-46, -20, 92, 70, "#FF5C8A", so());
      t.R(-54, -38, 108, 24, "#FF86A9", so());
      t.R(-9, -38, 18, 88, "#FFE98A", { stroke: OL, "stroke-width": 3 });
      t.P("M0,-38 Q-40,-76 -36,-44 Q-24,-34 0,-38 Q40,-76 36,-44 Q24,-34 0,-38 Z", "#FFE98A", so({ "stroke-width": 4 }));
    }
    return g;
  }
  S.registerProp("ch1_money/pf_train", function(s, k) {
    var B = el("g", {}, k.body), t = T(B), w = s.w, h = s.h, H = h + 160, L = s.L, Rr = s.R, i, x, c = s.c, pl = s.plain;
    if (s.part === "body") {
      [L + 110, L + 220, -190, 190, Rr - 110].forEach(function(x2) {
        if (x2 > L + 40 && x2 < Rr - 40 && Math.abs(x2) > w * 0.7) {
          t.C(x2, -8, 34, "#3A2A38", so());
          t.C(x2, -8, 12, "#CDB9C4");
        }
      });
      t.P("M" + (L + 60) + "," + -H + " H" + (Rr - 24) + " Q" + Rr + "," + -H + " " + Rr + "," + (-H + 24) + " V-22 H" + L + " V" + (-H + 120) + " Q" + L + "," + -H + " " + (L + 60) + "," + -H + " Z", c[0], so({ "stroke-width": 7 }));
      t.R(L + 8, -H - 14, Rr - L - 60, 20, c[1], so({ rx: 9 }));
      t.R(L + 3, -76, Rr - L - 6, 24, c[1], { stroke: OL, "stroke-width": 4 });
      if (pl) {
        var j = coast(B, L + 6, -H + 20, -L - w / 2 - 26, 190);
      }
      for (x = L + 60; x < Rr - 100; x += 138) if (x + 104 < -w / 2 - 16 || x > w / 2 + 16) {
        t.R(x, -300, 104, 112, "#3A2A48", so({ rx: 12 }));
        t.R(x + 7, -293, 90, 98, "#FFDF9A", { rx: 8, opacity: pl ? 0.9 : 0.75 });
      }
      var LX = s.right ? Rr - 26 : L + 26;
      t.C(LX, -112, 20, "#FFF2C4", so());
      if (!pl) t.C(LX, -112, 54, "#FFF2C4", { opacity: 0.35 });
      t.R(-w / 2 - 12, -h - 12, w + 24, h - 4, OL, { rx: 14 });
      t.R(-w / 2, -h, w, h - 18, pl ? k.vgrad("#FFF6DA", "#FFE2A0") : k.vgrad("#FFF3C4", "#FF8A4C"));
      if (!pl) {
        var sw = el("g", {}, B), q = T(sw);
        for (i = 0; i < 6; i++) q.P("M0,0 Q" + Math.cos(i * 1.047) * 70 + "," + Math.sin(i * 1.047) * 60 + " " + Math.cos(i * 1.047 + 0.6) * w * 0.42 + "," + Math.sin(i * 1.047 + 0.6) * w * 0.42, "none", { stroke: "#FFFFFF", "stroke-width": 9, opacity: 0.55, "stroke-linecap": "round" });
        sw.setAttribute("transform", "translate(0," + -h * 0.55 + ")");
        lure(B, 0, -h * 0.55, w / 150, s.lure);
        for (i = 0; i < 5; i++) t.P("M" + (-w / 2 + i * w / 5) + "," + -h + " h" + w / 5 + " l" + -w / 10 + ",26 Z", "#FFFFFF", { stroke: OL, "stroke-width": 3 });
        [-1, 1].forEach(function(d) {
          t.C(d * w * 0.27, -h - 66, 41, "#FFFFFF", so());
          var p = el("g", {}, B);
          T(p).C(d * w * 0.27 - 12, -h - 60, 17, OL);
          T(p).C(d * w * 0.27 - 18, -h - 67, 6, "#FFFFFF");
          t.P("M" + d * w * 0.05 + "," + (-h - 88) + " L" + d * w * 0.5 + "," + (-h - 124), "none", { stroke: OL, "stroke-width": 13, "stroke-linecap": "round" });
        });
      }
      var nx = -w / 2 - 150, big = Math.max.apply(null, s.name.map(function(n) {
        return n.length;
      })), f = Math.min(66, 440 / big);
      t.R(nx - 132, -H + 26, 264, s.name.length * f * 0.98 + 22, pl ? "#FFFFFF" : "#2A1B33", so({ rx: 10 }));
      s.name.forEach(function(n, i2) {
        t.X(nx, -H + 30 + f * (0.92 + i2 * 0.98), f, pl ? "#1F7E9A" : "#FFE98A", n);
      });
      if (s.lights) {
        for (i = 0, x = L + 30; x < Rr - 20; x += 44, i++) (function(i2, x2) {
          var b = t.C(x2, -H + 8 + i2 % 2 * 8, 11, ["#FF5C8A", "#FFE98A", "#5BE0C0"][i2 % 3], so({ "stroke-width": 3 }));
          later(function(tl) {
            for (var n = 0; n < 60; n++) tl.set(b, { attr: { fill: ["#FF5C8A", "#FFE98A", "#5BE0C0"][(i2 + n) % 3] } }, s.lights[0] + n * s.lights[1]);
          });
        })(i, x);
      }
      if (s.loop) {
        var g = el("g", { transform: "translate(" + (w / 2 + 170) + "," + (-H + 104) + ")" }, B), v = T(g);
        v.R(-146, -84, 292, 176, "#2A1B33", so({ rx: 14 }));
        var ar = el("g", {}, g);
        T(ar).P("M34,-46 A36,36 0 1 0 44,-14", "none", { stroke: "#5BE0C0", "stroke-width": 13, "stroke-linecap": "round" });
        T(ar).P("M58,-52 L22,-62 L30,-24 Z", "#5BE0C0");
        ar.setAttribute("transform", "translate(0,-6)");
        v.X(0, 74, 41, "#FFE98A", "CIRCLE LINE");
      }
    } else {
      [-1, 1].forEach(function(d) {
        var g2 = el("g", {}, B), q2 = T(g2), a = d < 0 ? -w / 2 : 0, o = d * w / 2 + " " + -h / 2;
        q2.P("M" + a + ",-18 V" + -h + " H" + (a + w / 2) + " V-18 Z M" + (a + 14) + "," + (-h + 18) + " V" + -h * 0.36 + " H" + (a + w / 2 - 14) + " V" + (-h + 18) + " Z", c[0], so({ "fill-rule": "evenodd" }));
        q2.R(a + 14, -h + 18, w / 2 - 28, h * 0.64 - 18, "#CFF0FF", { opacity: 0.16 });
        q2.P("M" + (a + 22) + "," + (-h + 70) + " l26,-34", "none", { stroke: "#FFFFFF", "stroke-width": 7, opacity: 0.6, "stroke-linecap": "round" });
        q2.R(a + (d < 0 ? w / 2 - 12 : 5), -h * 0.3, 7, 38, c[1], { rx: 3 });
        later(function(tl) {
          tl.set(g2, { scaleX: 1, svgOrigin: o }, 0);
          (s.open || []).forEach(function(u) {
            tl.fromTo(g2, { scaleX: 1, svgOrigin: o }, { scaleX: 0.09, svgOrigin: o, duration: 0.13, ease: "power2.out", immediateRender: false }, u[0]);
            if (u[1]) tl.fromTo(g2, { scaleX: 0.09, svgOrigin: o }, { scaleX: 1, svgOrigin: o, duration: pl ? 0.3 : 0.1, ease: "power2.in", immediateRender: false }, u[1] - (pl ? 0.3 : 0.1));
          });
        });
      });
    }
    if (s.show) {
      B.style.opacity = s.show[0][0] > 0 ? "0" : "1";
      later(function(tl) {
        tl.set(B, { opacity: s.show[0][0] > 0 ? 0 : 1 }, 0);
        s.show.forEach(function(q2) {
          if (q2[0] > 0) tl.set(B, { opacity: 1 }, q2[0]);
          if (q2[1]) tl.set(B, { opacity: 0 }, q2[1]);
        });
      });
    }
    if (s.part === "door" && s.sill) {
      T(k.body).R(-w / 2 - 14, -44, w + 28, 26, c[1], so({ rx: 5 }));
    }
    if (s.shake) later(function(tl) {
      s.shake.forEach(function(u) {
        for (var i2 = 0; i2 < 6; i2++) tl.fromTo(B, { x: (i2 % 2 ? -1 : 1) * (10 - i2 * 1.6) }, { x: (i2 % 2 ? 1 : -1) * (8 - i2 * 1.6), duration: 0.05, ease: "none", immediateRender: false }, u + i2 * 0.05);
        tl.set(B, { x: 0 }, u + 0.31);
      });
    });
    return { top: -h - 170, w, h, noLabel: true, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
