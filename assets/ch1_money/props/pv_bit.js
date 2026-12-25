(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#1B1730", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  function coin(G, x, y, r) {
    var g = el("g", {}, G), t = T(g);
    t.C(x, y, r, "#FFC53A", { stroke: "#8E5F14", "stroke-width": 2.2 });
    t.C(x, y, r * 0.6, "none", { stroke: "#FFF0B0", "stroke-width": 2.4 });
    return g;
  }
  function wheel(G, x, y, r, c) {
    var g = el("g", {}, G), t = T(g), i;
    for (i = 0; i < 6; i++) t.P("M" + x + "," + y + " L" + (x + Math.cos(i * 1.047) * r * 1.22) + "," + (y + Math.sin(i * 1.047) * r * 1.22), "none", { stroke: OL, "stroke-width": r * 0.3, "stroke-linecap": "round" });
    for (i = 0; i < 6; i++) t.P("M" + x + "," + y + " L" + (x + Math.cos(i * 1.047) * r * 1.22) + "," + (y + Math.sin(i * 1.047) * r * 1.22), "none", { stroke: c, "stroke-width": r * 0.16, "stroke-linecap": "round" });
    t.C(x, y, r * 0.78, "none", { stroke: OL, "stroke-width": r * 0.32 });
    t.C(x, y, r * 0.78, "none", { stroke: c, "stroke-width": r * 0.18 });
    t.C(x, y, r * 0.28, c, so({ "stroke-width": r * 0.08 }));
    return g;
  }
  S.registerProp("ch1_money/pv_bit", function(s, k) {
    var Z = s.sc || 1, O = el("g", {}, Z === 1 ? k.body : el("g", { transform: "scale(" + Z + ")" }, k.body)), G = el("g", {}, O), t = T(G), K = s.kind, w = 60, h = 60, i, grip = false;
    if (K === "poster") {
      w = 150;
      h = 196;
      t.R(-75, -196, 150, 196, "#FFFDF5", so({ rx: 4 }));
      t.R(-42, -160, 84, 102, "#FFCB45", so({ rx: 6, "stroke-width": 4 }));
      wheel(G, 0, -110, 20, "#F4F0E6");
      t.X(0, -168, 25, "#D3273A", "SOON!");
      t.X(0, -28, 27, OL, "GOLD");
      t.X(0, -6, 23, OL, "VAULT");
      t.C(0, -190, 7, "#D3273A", so({ "stroke-width": 3 }));
    } else if (K === "post") {
      w = 36;
      h = 128;
      t.R(-19, -10, 38, 10, "#D99A1E", so({ rx: 4, "stroke-width": 4 }));
      t.R(-6, -112, 12, 104, "#FFCB45", so({ "stroke-width": 4 }));
      t.C(0, -120, 12, "#FFE08A", so({ "stroke-width": 4 }));
    } else if (K === "rope") {
      w = s.w;
      h = 40;
      [[OL, 20], ["#D3273A", 12]].forEach(function(q) {
        t.P("M" + -w / 2 + ",-104 Q0,-44 " + w / 2 + ",-104", "none", { stroke: q[0], "stroke-width": q[1], "stroke-linecap": "round" });
      });
    } else if (K === "sentry") {
      w = 116;
      h = 330;
      var P0 = [], g;
      g = el("g", {}, G);
      P0.push(g);
      T(g).R(-52, -112, 104, 112, "#FFFFFF", ST);
      for (i = 0; i < 3; i++) T(g).P("M" + (-52 + i * 40) + ",-2 l0,-30 l36,-36 l0,30 Z", "#7B3FD0");
      g = el("g", {}, G);
      P0.push(g);
      T(g).R(-52, -262, 104, 152, "#FFFFFF", ST);
      T(g).R(-34, -240, 68, 130, "#2A2340", so({ rx: 30, "stroke-width": 4 }));
      g = el("g", {}, G);
      P0.push(g);
      T(g).P("M-68,-258 L0,-326 L68,-258 Z", "#7B3FD0", ST);
      T(g).R(-46, -284, 92, 26, "#FFE08A", so({ rx: 4, "stroke-width": 3 }));
      T(g).X(0, -264, 21, OL, "GUARD");
      P0.forEach(function(g2, i2) {
        show(g2, s.at[i2]);
        later(function(tl) {
          tl.fromTo(g2, { y: -60 }, { y: 0, duration: 0.18, ease: "bounce.out", immediateRender: false }, s.at[i2]);
        });
      });
    } else if (K === "plaque") {
      w = 250;
      h = 62;
      t.R(-125, -62, 250, 62, "#FFCB45", so({ rx: 9 }));
      t.R(-116, -53, 232, 44, "none", { rx: 5, stroke: "#A9731A", "stroke-width": 3 });
      t.X(0, -20, 31, OL, "FLEX'S VAULT");
      if (s.shine) {
        var sh = t.P("M-104,-10 l26,-44 h22 l-26,44 Z", "#FFFFFF", { opacity: 0.75 });
        later(function(tl) {
          tl.set(sh, { opacity: 0 }, 0);
          s.shine.forEach(function(u) {
            tl.set(sh, { opacity: 0.75 }, u);
            tl.fromTo(sh, { x: 0 }, { x: 176, duration: 0.3, ease: "power1.inOut", immediateRender: false }, u);
            tl.set(sh, { opacity: 0 }, u + 0.31);
          });
        });
      }
      if (s.at != null) later(function(tl) {
        tl.fromTo(G, { rotation: 16, svgOrigin: "-110 -31" }, { rotation: 0, svgOrigin: "-110 -31", duration: 0.12, immediateRender: false }, s.at);
      });
    } else if (K === "bigkey") {
      grip = true;
      w = 190;
      h = 60;
      t.C(6, 0, 31, "#E3B777", ST);
      t.C(6, 0, 13, "#4A4F86", so({ "stroke-width": 4 }));
      t.P("M35,-9 H168 V9 H156 V34 H138 V9 H122 V27 H104 V9 H35 Z", "#E3B777", ST);
    } else if (K === "key") {
      grip = true;
      w = 50;
      h = 20;
      t.C(0, 0, 11, "#FFE08A", so({ "stroke-width": 4 }));
      t.P("M11,-3 H42 V11 H35 V3 H11 Z", "#FFE08A", so({ "stroke-width": 3.5 }));
    } else if (K === "hammer") {
      grip = true;
      w = 40;
      h = 80;
      t.R(-5, -58, 11, 74, "#B9774A", so({ rx: 4, "stroke-width": 4 }));
      t.R(-24, -76, 50, 24, "#8D97A8", so({ rx: 5, "stroke-width": 4 }));
    } else if (K === "guard") {
      w = 70;
      h = 78;
      t.P("M-30,0 Q-38,-66 0,-72 Q38,-66 30,0 Z", "#241B3A", so({ "stroke-width": 4 }));
      t.P("M-31,-8 Q0,8 31,-8", "none", { stroke: "#FFCB45", "stroke-width": 6 });
      t.C(0, -34, 9, "#FFCB45", so({ "stroke-width": 3 }));
    } else if (K === "crate") {
      w = s.w || 100;
      h = s.h || 90;
      t.R(-w / 2, -h, w, h, "#C98A4B", ST);
      t.R(-w / 2 - 5, -h, w + 10, 15, "#E0A565", so({ "stroke-width": 4 }));
      t.P("M" + (-w / 2 + 8) + "," + (-h + 24) + " L" + (w / 2 - 8) + ",-8 M" + -w / 2 + "," + -h * 0.42 + " H" + w / 2, "none", { stroke: "#8E5828", "stroke-width": 7 });
    } else if (K === "truck") {
      w = 60;
      h = 250;
      t.P("M0,-4 V-240 q0,-18 26,-18", "none", { stroke: OL, "stroke-width": 19, "stroke-linecap": "round" });
      t.P("M0,-4 V-240 q0,-18 26,-18", "none", { stroke: "#D3273A", "stroke-width": 10, "stroke-linecap": "round" });
      t.R(-70, -8, 74, 11, "#8D97A8", so({ "stroke-width": 4 }));
      t.C(16, -12, 21, "#2A2340", so());
      t.C(16, -12, 7, "#C9D6D2");
    } else {
      var tea = K === "tea", r = tea ? 27 : 30, cs = [];
      w = r * 2;
      h = tea ? 40 : 58;
      var cw = tea ? 7.6 : 8.6, per = tea ? 3 : 3, back = T(el("g", {}, G)), ca = el("g", {}, G), fr = T(el("g", {}, G)), n = s.cap;
      if (!tea) back.P("M-30,-58 L-26,-4 Q-25,0 -20,0 H20 Q25,0 26,-4 L30,-58 Z", "#E4F6FD", { opacity: 0.8 });
      for (i = 0; i < n; i++) {
        var row = Math.floor(i / per), c = [1, 0, 2][i % per];
        cs.push(coin(ca, -r + 9 + (r * 2 - 18) / (per - 1) * c + (row % 2 ? 3 : -2), (tea ? -20 : -14) - row * (tea ? 11 : 13.5), 9.5));
      }
      if (tea) {
        fr.P("M-27,-40 H27 Q26,-2 8,0 H-8 Q-26,-2 -27,-40 Z", "#F4E4CF", so({ "stroke-width": 4.5 }));
        fr.P("M26,-32 q20,2 12,16 q-6,9 -18,6", "none", { stroke: OL, "stroke-width": 9 });
        fr.P("M26,-32 q20,2 12,16 q-6,9 -18,6", "none", { stroke: "#F4E4CF", "stroke-width": 4 });
        fr.P("M-10,-40 l6,12 l-8,9 l7,14", "none", { stroke: "#8E5432", "stroke-width": 3 });
        fr.C(12, -20, 5, "#E0322F");
      } else {
        fr.P("M-30,-58 L-26,-4 Q-25,0 -20,0 H20 Q25,0 26,-4 L30,-58 L18,-58 L12,-48 L5,-58 Z", "#BFE6F5", so({ "stroke-width": 5, "fill-opacity": 0.1 }));
        fr.P("M-29,-46 q-24,0 -20,18 q3,14 23,12", "none", { stroke: OL, "stroke-width": 10 });
        fr.P("M-29,-46 q-24,0 -20,18 q3,14 23,12", "none", { stroke: "#DDF3FB", "stroke-width": 4.5 });
        fr.P("M20,-44 l-3,30", "none", { stroke: "#FFFFFF", "stroke-width": 5, "stroke-linecap": "round", opacity: 0.8 });
      }
      later(function(tl) {
        s.fill.forEach(function(q, m) {
          cs.forEach(function(c2, i2) {
            tl.set(c2, { opacity: i2 < q[1] ? 1 : 0 }, q[0]);
          });
          if (m && q[1] > s.fill[m - 1][1]) tl.fromTo(G, { scaleX: 1.1, scaleY: 0.92, svgOrigin: "0 0" }, { scaleX: 1, scaleY: 1, svgOrigin: "0 0", duration: 0.32, ease: "elastic.out(1,0.4)", immediateRender: false }, q[0]);
        });
        if (s.tip) steps(tl, O, s.tip, function(q) {
          return { rotation: q[1], svgOrigin: r - 4 + " 0" };
        });
      });
    }
    if (s.drop) later(function(tl) {
      tl.fromTo(O, { y: 0, rotation: 0, svgOrigin: "0 0" }, { y: s.drop[1], rotation: s.drop[2], svgOrigin: "0 0", duration: 0.24, ease: "bounce.out", immediateRender: false }, s.drop[0]);
    });
    return grip ? { top: -h / 2, w, h, noLabel: true, outline: [[-30, h / 2], [-30, -h / 2], [w - 30, -h / 2], [w - 30, h / 2]] } : box(w * Z, h * Z);
  });
})(typeof window !== "undefined" ? window : globalThis);
