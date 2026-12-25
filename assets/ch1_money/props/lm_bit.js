(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#10262E", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  var ST = { stroke: OL, "stroke-width": 5, "stroke-linejoin": "round" }, MINT = "#8ADBBF", MD = "#5DB79B", CO = ["#3F7F8C", "#5E9AA0", "#2F6478", "#7FB3AE", "#4B6E8E", "#6C8FA3"];
  function so(o) {
    return Object.assign({}, ST, o || {});
  }
  var FL = { food: ["#F07C22", "TAKE", "AWAY"], shoes: ["#2F7DE0", "NEW", "SHOES"], phone: ["#8B4BE0", "NEW", "PHONE"], gold: ["#D9A012", "GOLD JAR", "50% OFF"], game: ["#1FA36B", "NEW", "GAME"], sale: ["#E8262A", "BIG", "SALE"] }, KS = ["food", "shoes", "phone", "game", "sale"];
  function flyer(G, x, y, w, turn, kind) {
    var g = el("g", { transform: "translate(" + x + "," + y + ") rotate(" + (turn || 0) + ") scale(" + w / 90 + ")" }, G), t = T(g), q = FL[kind], c = q[0], gold = kind === "gold";
    t.R(-45, -56, 90, 112, gold ? "#FFF0B0" : "#FFFDF5", so({ rx: 5, "stroke-width": 4.5 }));
    t.R(-45, -56, 90, 46, c, { rx: 4, stroke: OL, "stroke-width": 3.5 });
    var f = q[1].length > 5 ? 17 : 23, h = q[2].length > 5 ? 19 : 23;
    t.X(0, -36, f, "#FFFFFF", q[1]);
    t.X(0, -16, h, "#FFFFFF", q[2]);
    if (kind === "food") {
      t.P("M-20,4 H20 L14,46 H-14 Z", "#FFFFFF", so({ "stroke-width": 4 }));
      t.P("M-18,16 H18 L16,30 H-16 Z", c);
      t.P("M-8,4 L2,-6 M6,4 L16,-7", "none", { stroke: OL, "stroke-width": 4, "stroke-linecap": "round" });
    } else if (kind === "shoes") {
      t.P("M-32,38 V12 L-14,8 L8,24 Q32,26 32,38 Z", c, so({ "stroke-width": 4 }));
      t.R(-34, 36, 68, 9, "#FFFFFF", so({ rx: 4, "stroke-width": 3.5 }));
      t.P("M-10,14 l8,-5 M-2,20 l8,-5", "none", { stroke: "#FFFFFF", "stroke-width": 4 });
    } else if (kind === "phone") {
      t.R(-14, -4, 28, 52, "#2A2140", so({ rx: 5, "stroke-width": 3.5 }));
      t.R(-10, 2, 20, 38, "#8FE3FF");
      t.P("M-6,34 L6,8", "none", { stroke: "#FFFFFF", "stroke-width": 4 });
    } else if (kind === "gold") {
      t.P("M-20,6 H20 V40 Q20,48 12,48 H-12 Q-20,48 -20,40 Z", "#FFC933", so({ "stroke-width": 4 }));
      t.R(-16, -2, 32, 9, "#E39B12", so({ rx: 3, "stroke-width": 3.5 }));
      t.P("M-10,14 V36", "none", { stroke: "#FFFFFF", "stroke-width": 5, "stroke-linecap": "round" });
    } else if (kind === "game") {
      t.R(-32, 6, 64, 34, c, so({ rx: 15, "stroke-width": 4 }));
      t.P("M-18,14 V32 M-27,23 H-9", "none", { stroke: "#FFFFFF", "stroke-width": 6 });
      t.C(16, 17, 5, "#FFFFFF");
      t.C(22, 29, 5, "#FFFFFF");
    } else {
      t.X(0, 40, 46, c, "%");
    }
    return g;
  }
  function hub(e, x, y) {
    return { svgOrigin: x + " " + y };
  }
  function wash(G, x, y, r, seed, spin) {
    var id = "lmw" + Math.round(x) + "_" + Math.round(-y), cp = el("clipPath", { id }, G), g, v, t, i, a;
    el("circle", { cx: x, cy: y, r }, cp);
    g = el("g", { "clip-path": "url(#" + id + ")" }, G);
    T(g).C(x, y, r, "#1E3F52");
    T(g).R(x - r, y + r * 0.1, r * 2, r, "#4FA9D8", { opacity: 0.55 });
    v = el("g", {}, g);
    t = T(v);
    for (i = 0; i < 6; i++) {
      a = (i * 58 + seed * 40) * PI / 180;
      var q = r * (0.42 + 0.2 * rnd(seed, i + 2)), X = x + Math.cos(a) * q, Y = y + Math.sin(a) * q, k = r * (0.3 + 0.13 * rnd(i, seed + 3));
      t.P("M" + (X - k) + "," + Y + " Q" + (X - k * 0.5) + "," + (Y - k * 1.2) + " " + (X + k * 0.4) + "," + (Y - k * 0.8) + " T" + (X + k) + "," + (Y + k * 0.4) + " Q" + X + "," + (Y + k * 1.2) + " " + (X - k) + "," + Y + " Z", CO[(i + seed) % 6], { stroke: "#1B3E4C", "stroke-width": 3 });
    }
    if (spin) later(function(tl) {
      steps(tl, v, spin, function(q2) {
        return { rotation: q2[1], svgOrigin: x + " " + y };
      });
    });
    return g;
  }
  function ring(G, x, y, r) {
    var t = T(G);
    t.C(x, y, r + 7, "none", { stroke: OL, "stroke-width": 22 });
    t.C(x, y, r + 7, "none", { stroke: "#EAF4F1", "stroke-width": 13 });
    t.P("M" + (x - r * 0.62) + "," + (y - r * 0.3) + " A" + r * 0.7 + "," + r * 0.7 + " 0 0 1 " + (x - r * 0.1) + "," + (y - r * 0.68), "none", { stroke: "#FFFFFF", "stroke-width": 7, opacity: 0.55, "stroke-linecap": "round" });
  }
  function coin(G, x, y, r) {
    var g = el("g", {}, G), t = T(g);
    t.C(x, y, r, "#F2B33D", { stroke: "#8E5F14", "stroke-width": 2.4 });
    t.C(x, y, r * 0.62, "none", { stroke: "#FFE08A", "stroke-width": 2.6 });
    return g;
  }
  S.registerProp("ch1_money/lm_bit", function(s, k) {
    var G = el("g", {}, k.body), t = T(G), K = s.kind, w = s.w || 84, h = w * 1.25;
    if (K === "flyer") {
      flyer(G, 0, 0, w, s.turn || 0, s.of);
      if (s.shine) {
        var S1 = el("g", {}, G), a = T(S1), i;
        for (i = 0; i < 4; i++) {
          var x = [-52, 54, 40, -44][i], y = [-58, -40, 60, 48][i];
          a.P("M" + x + "," + (y - 17) + " L" + (x + 5) + "," + (y - 5) + " L" + (x + 17) + "," + y + " L" + (x + 5) + "," + (y + 5) + " L" + x + "," + (y + 17) + " L" + (x - 5) + "," + (y + 5) + " L" + (x - 17) + "," + y + " L" + (x - 5) + "," + (y - 5) + " Z", "#FFE98A", { stroke: "#D9A012", "stroke-width": 2.5 });
        }
        later(function(tl) {
          for (var n = 0; n < 24; n++) tl.fromTo(S1, { opacity: n % 2 ? 0.15 : 1 }, { opacity: n % 2 ? 1 : 0.15, duration: 0.26, ease: "sine.inOut", immediateRender: false }, s.shine + n * 0.26);
        });
      }
    } else if (K === "fold") {
      t.P("M-40,24 L0,-30 L40,24 Z", "#FFFDF5", so());
      t.P("M-40,24 L0,-30 L-4,24 Z", "#E8262A", { stroke: OL, "stroke-width": 3 });
      w = 80;
      h = 56;
    } else {
      t.P("M-17,-24 L0,-62 L17,-24 Z", "#FFFDF5", so({ "stroke-width": 4 }));
      t.P("M0,-62 L17,-24 H0 Z", "#E8262A", { stroke: OL, "stroke-width": 3 });
      t.P("M-58,-32 L-34,0 H34 L58,-32 L20,-20 H-20 Z", "#FFFDF5", so());
      t.P("M-34,0 H34 L40,-8 H-40 Z", "#E8262A");
      t.X(0, -4, 1, "#fff", "");
      return box(116, 62);
    }
    return { top: -h / 2, w, h, noLabel: true, outline: [[-w / 2, h / 2], [-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
