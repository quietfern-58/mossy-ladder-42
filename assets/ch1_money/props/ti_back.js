(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#101A33", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  S.registerProp("ch1_money/ti_back", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, i, D = +(s.depth || 400), x, h;
    var st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" };
    if (s.part === "back") {
      R(-1500, -1500, 4200, 1520, k.vgrad("#3B2F6B", "#FF9E7A"));
      k.noshard(t.C(1050, -300, 120, "#FFE3A8"));
      k.noshard(t.C(1050, -300, 190, "#FFE3A8", { opacity: 0.2 }));
      for (i = 0; i < 24; i++) t.C(-700 + i * 367 % 2400, -1400 + i * 211 % 700, 3 + i % 3, "#FFE9C9", { opacity: 0.7 });
      P("M-1500,0 L-900,-330 L-600,-170 L-250,-400 L120,-150 L420,-300 L800,-120 L1200,-360 L1600,-160 L2100,-380 L2700,0 Z", "#7A4E86");
      P("M-1500,0 L-700,-150 L-100,-90 L500,-170 L1100,-80 L1700,-190 L2700,0 Z", "#57407A");
      for (i = 0; i < 46; i++) {
        x = -1450 + i * 90 + i * 37 % 40;
        h = 90 + i * 53 % 90;
        P("M" + (x - h * 0.28) + ",2 L" + x + "," + -h + " L" + (x + h * 0.28) + ",2 Z", "#2A2450");
      }
      R(-1500, 0, 4200, D + 60, k.vgrad("#1F5C86", "#0B1D3D"));
      R(-432, -92, 170, 14, "#B2763B", st);
      R(-432, -132, 170, 14, "#B2763B", st);
      P("M-412,-138 V-28 M-282,-138 V-24", "none", { stroke: OL, "stroke-width": 13 });
      R(-438, -104, 182, 12, "#FFFFFF", { rx: 6, stroke: OL, "stroke-width": 4 });
      return { top: -1500, noLabel: true, outline: [[-1500, D], [-1500, -1500], [2700, -1500], [2700, D]] };
    }
    P("M-1500,-26 Q-300,-44 -40,-14 Q10,-6 14,30 Q20,150 120,250 Q220,340 420," + (D - 10) + " Q900," + (D - 34) + " 1300," + (D - 4) + " T2700," + (D - 20) + " V" + (D + 1300) + " H-1500 Z", k.vgrad("#C9B6D9", "#2A2450"), st);
    P("M-1500,-26 Q-300,-44 -40,-14 Q10,-6 14,30 Q-10,46 -40,40 Q-400,20 -1500,44 Z", "#FFFFFF", st);
    for (i = 0; i < 26; i++) el("ellipse", { cx: 300 + i * 173 % 2200, cy: D + 60 + i * 97 % 700, rx: 26 + i % 4 * 9, ry: 12 + i % 3 * 5, fill: "#3E3468", opacity: 0.8 }, k.body);
    for (i = 0; i < 6; i++) P("M" + (520 + i * 260) + "," + (D - 16) + " q-14,-34 4,-60 q12,-24 -4,-46", "none", { stroke: "#2F7A6E", "stroke-width": 8, "stroke-linecap": "round", opacity: 0.8 });
    return { top: -140, noLabel: true, outline: [[-1500, D], [-1500, -26], [0, -26], [2700, D]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
