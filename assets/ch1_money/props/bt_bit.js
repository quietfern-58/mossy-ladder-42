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
  S.registerProp("ch1_money/bt_bit", function(s, k) {
    var G = el("g", {}, k.body), t = T(G), K = s.kind, w = 60, h = 80, bot = false, i;
    if (K === "fan") {
      for (i = 0; i < 3; i++) card(G, (i - 1) * 17, Math.abs(i - 1) * 5, 40, 64, (i - 1) * 18);
    } else if (K === "card") {
      var b = card(G, 0, 0, 50, 78, s.turn || 0);
      if (s.flip != null) {
        var f = card(G, 0, 0, 50, 78, s.turn || 0, true);
        b.style.opacity = "0";
        later(function(tl) {
          tl.set(b, { opacity: 0 }, 0);
          tl.fromTo(G, { scaleX: 1, svgOrigin: "0 0" }, { scaleX: 0.04, svgOrigin: "0 0", duration: 0.12, ease: "power1.in", immediateRender: false }, s.flip);
          tl.set(f, { opacity: 0 }, s.flip + 0.12);
          tl.set(b, { opacity: 1 }, s.flip + 0.12);
          tl.fromTo(G, { scaleX: 0.04, svgOrigin: "0 0" }, { scaleX: 1, svgOrigin: "0 0", duration: 0.14, ease: "back.out(2)", immediateRender: false }, s.flip + 0.12);
        });
      }
    } else if (K === "note") {
      t.R(-26, -32, 52, 66, "#FFF3B8", so({ rx: 4, "stroke-width": 4 }));
      t.R(-26, -32, 52, 19, RED, { stroke: OL, "stroke-width": 3 });
      t.X(0, -17, 15, "#FFFFFF", "OWED");
      (s.lines || []).forEach(function(q, j) {
        for (i = j ? s.lines[j - 1][1] : 0; i < q[1]; i++) show(t.P("M" + (-18 + i % 6 * 7) + "," + (-6 + Math.floor(i / 6) * 12) + " v8", "none", { stroke: "#2B2140", "stroke-width": 2.6, "stroke-linecap": "round" }) || G.lastChild, q[0], null);
      });
    } else if (K === "back") {
      t.R(-62, -58, 124, 116, "#FFF3B8", so({ rx: 7, "stroke-width": 5 }));
      t.R(-62, -58, 124, 30, RED, { stroke: OL, "stroke-width": 4 });
      t.X(0, -35, 23, "#FFFFFF", "OWED");
      t.X(0, 34, 36, RED, "1 BACK", { "font-size": 32 });
      w = 124;
      h = 116;
    } else if (K === "owed") {
      t.R(-66, -62, 132, 124, "#FFF3B8", so({ rx: 7, "stroke-width": 5 }));
      t.R(-66, -62, 132, 46, RED, { stroke: OL, "stroke-width": 4 });
      t.X(0, -26, 38, "#FFFFFF", "OWED");
      (s.lines || []).forEach(function(q, j) {
        for (i = j ? s.lines[j - 1][1] : 0; i < q[1]; i++) show(t.P("M" + (-48 + i % 8 * 14) + "," + (2 + Math.floor(i / 8) * 28) + " v18", "none", { stroke: "#2B2140", "stroke-width": 5, "stroke-linecap": "round" }) || G.lastChild, q[0], null);
      });
      w = 132;
      h = 124;
    } else if (K === "coin") {
      bot = true;
      w = 74;
      h = 19;
      t.R(-36, -18, 72, 18, "#F2B33D", { rx: 8, stroke: OL, "stroke-width": 3.5 });
      t.R(-30, -15, 60, 4, "#FFE08A", { rx: 2 });
      for (i = -4; i < 5; i++) t.P("M" + i * 7 + ",-9 v6", "none", { stroke: "#A9782A", "stroke-width": 2 });
    } else if (K === "flag") {
      bot = true;
      w = 70;
      h = 130;
      t.P("M0,0 V-128", "none", { stroke: OL, "stroke-width": 11, "stroke-linecap": "round" });
      t.P("M0,0 V-128", "none", { stroke: "#F0C46A", "stroke-width": 5, "stroke-linecap": "round" });
      var g = el("g", {}, G);
      T(g).P("M3,-126 Q30,-138 48,-124 Q62,-114 78,-122 V-76 Q60,-66 46,-78 Q28,-90 3,-78 Z", "#FFD23C", so({ "stroke-width": 4 }));
      T(g).P("M38,-116 l5,10 l11,1 l-8,8 l2,11 l-10,-5 l-10,5 l2,-11 l-8,-8 l11,-1 Z", "#8A3FD6");
      later(function(tl) {
        for (var n = 0; n < 40; n++) tl.fromTo(g, { skewY: n % 2 ? 5 : -5, svgOrigin: "0 -100" }, { skewY: n % 2 ? -5 : 5, svgOrigin: "0 -100", duration: 0.5, ease: "sine.inOut", immediateRender: false }, n * 0.5 + 16);
      });
    } else if (K === "jar") {
      bot = true;
      w = 100;
      h = 126;
      var gl = "M-48,-14 Q-48,0 -34,0 H34 Q48,0 48,-14 V-96 Q48,-108 34,-111 H-34 Q-48,-108 -48,-96 Z", cp = el("clipPath", { id: "btjar" }, G), ci, cs = [];
      el("path", { d: gl }, cp);
      t.P(gl, "#DCEBFA", { opacity: 0.4 });
      ci = T(el("g", { "clip-path": "url(#btjar)" }, G));
      for (i = 0; i < 14; i++) cs.push(ci.R(-44, -9 - i * 7.4, 88, 7.4, "#F2B33D", { rx: 3, stroke: "#A9782A", "stroke-width": 1.5 }));
      later(function(tl) {
        s.fill.forEach(function(q) {
          cs.forEach(function(c, n) {
            tl.set(c, { opacity: n < q[1] ? 1 : 0 }, q[0]);
          });
        });
      });
      t.P(gl, "none", { stroke: "#F4FAFF", "stroke-width": 6, "stroke-linejoin": "round" });
      t.P("M-32,-84 V-26", "none", { stroke: "#FFFFFF", "stroke-width": 6, opacity: 0.5, "stroke-linecap": "round" });
      t.R(-38, -122, 76, 12, "#DCE6F5", { rx: 5, stroke: OL, "stroke-width": 3 });
    }
    return bot ? box(w, h) : { top: -h / 2, w, h, noLabel: true, outline: [[-w / 2, h / 2], [-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
