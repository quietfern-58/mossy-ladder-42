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
  S.registerProp("ch1_money/pf_bit", function(s, k) {
    var G = el("g", {}, k.body), t = T(G), K = s.kind, w = 60, h = 40, mid = false, i;
    if (K === "ticket") {
      mid = true;
      w = 74;
      h = 46;
      t.R(-37, -23, 74, 46, "#FFFFFF", so({ rx: 5, "stroke-width": 4 }));
      coast(G, -32, -18, 46, 36);
      t.P("M19,-20 V20", "none", { stroke: "#C65B5B", "stroke-width": 3, "stroke-dasharray": "5 4" });
      if (s.out) {
        G.setAttribute("transform", "scale(0.62)");
        later(function(tl) {
          tl.set(G, { scale: 0.62, svgOrigin: "0 0" }, 0);
          s.out.forEach(function(u) {
            tl.fromTo(G, { scale: 0.62, svgOrigin: "0 0" }, { scale: 1, svgOrigin: "0 0", duration: 0.15, ease: "back.out(2)", immediateRender: false }, u);
          });
        });
      }
      if (s.punch) {
        var p = t.C(27, 0, 6.5, OL);
        p.style.opacity = "0";
        later(function(tl) {
          tl.set(p, { opacity: 0 }, 0);
          tl.set(p, { opacity: 1 }, s.punch);
        });
      }
    } else if (K === "hat") {
      w = 74;
      h = 62;
      t.P("M-34,-12 Q-36,-58 0,-58 Q36,-58 34,-12 Z", "#2FA7C4", so());
      t.R(-39, -20, 78, 20, "#8EDBF0", so({ rx: 9 }));
      t.C(0, -62, 12, "#FFFFFF", so({ "stroke-width": 4 }));
    } else if (K === "cap") {
      w = 62;
      h = 34;
      t.P("M-27,-8 V-22 Q-34,-40 0,-38 Q34,-40 27,-22 V-8 Z", "#2A2F55", so({ "stroke-width": 4 }));
      t.R(-27, -15, 54, 9, "#F2B33D");
      t.P("M-30,-6 H14 Q4,4 -36,2 Z", OL);
      t.C(0, -25, 5, "#F2B33D");
    } else if (K === "bag") {
      mid = true;
      w = 90;
      h = 100;
      lure(G, 0, 4, 0.8, s.of || "food");
    } else {
      var one = function(y, r) {
        var g = el("g", { transform: "translate(" + r + "," + y + ")" }, G), q = T(g);
        q.P("M-27,0 L-31,-30 H31 L27,0 Z", "#FFFFFF", so({ "stroke-width": 4 }));
        q.P("M-31,-30 L-24,-42 H24 L31,-30 Z", "#F4E4CF", so({ "stroke-width": 4 }));
        q.C(0, -14, 8, "#E8262A");
      };
      if (K === "stack") {
        for (i = 0; i < (s.n || 3); i++) one(-i * 41, [0, 5, -4, 3][i % 4]);
        h = 42 * (s.n || 3);
      } else one(0, 0);
      w = 62;
    }
    return mid ? { top: -h / 2, w, h, noLabel: true, outline: [[-w / 2, h / 2], [-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2]] } : box(w, h);
  });
})(typeof window !== "undefined" ? window : globalThis);
