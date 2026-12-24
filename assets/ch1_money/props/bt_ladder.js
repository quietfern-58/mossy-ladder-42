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
  S.registerProp("ch1_money/bt_ladder", function(s, k) {
    var id = "btlad", cp = el("clipPath", { id }, k.body), O = el("g", { "clip-path": "url(#" + id + ")" }, k.body), G = el("g", {}, O), t = T(G), i;
    el("rect", { x: -90, y: -2600, width: 180, height: 2596 }, cp);
    [[OL, 19], ["#E2A03F", 10]].forEach(function(c) {
      t.P("M-38,0 V1700 M38,0 V1700", "none", { stroke: c[0], "stroke-width": c[1] });
      for (i = 1; i < 26; i++) t.P("M-38," + i * 62 + " H38", "none", { stroke: c[0], "stroke-width": c[1] - 2 });
    });
    t.R(-56, -2, 112, 18, "#F3BE63", so({ rx: 5 }));
    var b = T(k.body);
    b.P("M-66,2 L-50,-46 H50 L66,2 Z", "#B9762B", so({ "stroke-width": 6 }));
    b.R(-60, -58, 120, 16, "#F3BE63", so({ rx: 5 }));
    later(function(tl) {
      steps(tl, G, s.h, function(q) {
        return { y: -q[1] };
      });
    });
    return { top: -1700, w: 120, h: 1700, noLabel: true, outline: [[-60, 0], [-60, -60], [60, -60], [60, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
