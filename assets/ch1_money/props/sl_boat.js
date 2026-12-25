(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#0B1626", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  S.registerProp("ch1_money/sl_boat", function(s, k) {
    var O = el("g", { transform: "scale(1.35)" }, k.body), id = "slb" + s.kind + Math.round(rnd(s.c[0].charCodeAt(2), 3) * 1e6), cp = el("clipPath", { id }, O), G0 = el("g", { "clip-path": "url(#" + id + ")" }, O), G = el("g", {}, G0), t = T(G);
    el("rect", { x: -500, y: -700, width: 1e3, height: 747 }, cp);
    if (s.kind === "speed") {
      t.P("M-196,-88 h40 v60 h-40 Z", "#4A4F60", so({ rx: 6 }));
      t.R(-204, -112, 54, 30, "#E3B54A", so({ rx: 9 }));
      t.P("M52,-72 L98,-122 L112,-118 L96,-72 Z", "#CFF0FF", so({ "fill-opacity": 0.7 }));
    }
    var hull = s.kind === "speed" ? "M-176,-74 H190 Q176,22 96,40 H-140 Q-172,34 -176,-74 Z" : "M-184,-82 Q-150,-70 0,-70 Q150,-70 188,-90 Q170,30 96,40 H-104 Q-166,30 -184,-82 Z";
    t.P(hull, s.c[0], ST);
    t.P("M-170,-50 Q0,-38 176,-54", "none", { stroke: s.c[1], "stroke-width": 13 });
    t.R(-128, -32, 236, 54, "#1D2338", so({ rx: 10, "stroke-width": 4 }));
    var c2 = id + "w", cw = el("clipPath", { id: c2 }, G);
    el("rect", { x: -126, y: -30, width: 232, height: 50, rx: 9 }, cw);
    var W = el("g", { "clip-path": "url(#" + c2 + ")" }, G), wa = el("g", {}, W);
    T(wa).P("M-130,0 q29,-9 58,0 t58,0 t58,0 t58,0 t58,0 V90 H-130 Z", "#56C4F5");
    T(wa).P("M-130,3 q29,-9 58,0 t58,0 t58,0 t58,0 t58,0", "none", { stroke: "#FFFFFF", "stroke-width": 4 });
    var over = T(G).P("M-166,-72 q20,-20 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 V-60 H-166 Z", "#56C4F5", so({ "stroke-width": 4 }));
    s.leaks.forEach(function(L, i) {
      var g = el("g", { transform: "translate(" + L[2] + ",-12)" }, G);
      T(g).C(0, 0, 13, "#0D1020", { stroke: OL, "stroke-width": 4 });
      var j = el("g", {}, g);
      T(j).P("M-9,0 Q-15,-104 0,-138 Q15,-104 9,0 Z", "#8FDCFF", so({ "stroke-width": 4 }));
      T(j).C(-15, -132, 9, "#8FDCFF", so({ "stroke-width": 3 }));
      T(j).C(16, -118, 7, "#8FDCFF", so({ "stroke-width": 3 }));
      var ck = el("g", {}, g);
      T(ck).R(-17, -21, 34, 40, "#E8B06A", so({ rx: 6, "stroke-width": 5 }));
      T(ck).R(-17, -6, 34, 8, "#A66B33");
      g.style.opacity = "0";
      ck.style.opacity = "0";
      later(function(tl) {
        tl.set(g, { opacity: 0 }, 0);
        tl.set(ck, { opacity: 0 }, 0);
        tl.set(g, { opacity: 1 }, L[0]);
        var end = L[1] == null ? 38 : L[1];
        for (var u = L[0], n = 0; u < end - 0.05; u += 0.16, n++) tl.fromTo(j, { scaleY: n % 2 ? 0.8 : 1.12, svgOrigin: "0 0" }, { scaleY: n % 2 ? 1.12 : 0.8, svgOrigin: "0 0", duration: 0.16, ease: "sine.inOut", immediateRender: false }, u);
        if (L[1] != null) {
          tl.set(j, { opacity: 0 }, L[1]);
          tl.set(ck, { opacity: 1 }, L[1]);
          tl.fromTo(ck, { scale: 1.8, svgOrigin: "0 0" }, { scale: 1, svgOrigin: "0 0", duration: 0.15, ease: "back.out(2)", immediateRender: false }, L[1]);
        }
      });
    });
    later(function(tl) {
      steps(tl, wa, s.fill, function(q) {
        return { y: 24 - 56 * Math.min(1, q[1]) };
      });
      steps(tl, over, s.fill, function(q) {
        return { opacity: q[1] > 0.95 ? 1 : 0 };
      });
      if (s.sink) {
        tl.fromTo(G, { y: 0, rotation: 0, svgOrigin: "0 0" }, { y: 250, rotation: -24, svgOrigin: "0 0", duration: 1.3, ease: "power1.in", immediateRender: false }, s.sink);
        tl.set(G, { opacity: 0 }, s.sink + 1.31);
      }
    });
    return { top: -120, w: 360, h: 160, noLabel: true, outline: [[-180, 40], [-180, -90], [188, -90], [100, 40]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
