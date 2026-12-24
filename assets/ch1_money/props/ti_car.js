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
  S.registerProp("ch1_money/ti_car", function(s, k) {
    var G = el("g", {}, k.body), t = T(G), R = t.R, P = t.P, C = t.C;
    var st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" };
    if (s.part === "back") {
      P("M54,-96 L92,-164 L104,-160 L82,-92 Z", "#BFE9F5", Object.assign({ opacity: 0.9 }, st));
      P("M-70,-92 q-22,-50 6,-54 q22,2 20,54 Z", "#7A1748", st);
      P("M10,-92 q-22,-44 4,-48 q20,2 20,48 Z", "#7A1748", st);
      P("M50,-92 l-14,-26", "none", { stroke: OL, "stroke-width": 9 });
    } else {
      P("M-196,-40 Q-200,-92 -150,-98 L-96,-100 L-84,-74 H46 L60,-98 Q150,-98 188,-66 Q198,-52 194,-30 L-190,-28 Z", k.vgrad("#FFE27A", "#E09A1E"), st);
      P("M-84,-74 V-34 M46,-74 V-34", "none", { stroke: "#A56B12", "stroke-width": 5 });
      R(-70, -62, 30, 7, "#A56B12", { rx: 3 });
      P("M-182,-60 H-100 M66,-78 H160", "none", { stroke: "#FFF6CF", "stroke-width": 6, "stroke-linecap": "round" });
      R(-200, -40, 26, 16, "#C9CED8", st);
      R(176, -40, 26, 16, "#C9CED8", st);
      P("M-196,-70 h16 v22 h-16 Z", "#E2413B", st);
      C(182, -58, 13, "#FFFDE8", st);
      [-116, 118].forEach(function(x) {
        C(x, -30, 33, "#1B2036", st);
        C(x, -30, 17, "#F2B33D", st);
        C(x, -30, 5, OL);
      });
      var bw = el("g", {}, G);
      T(bw).P("M112,-104 q-52,-46 -56,-10 q-2,26 56,10 q52,-46 56,-10 q2,26 -56,10 Z", "#E2413B", st);
      T(bw).C(112, -104, 11, "#FF7A6B", st);
      show(bw, 0, s.bow);
      var tg = el("g", {}, G);
      T(tg).R(-38, -66, 76, 30, "#FFFFFF", Object.assign({ rx: 6 }, st));
      T(tg).X(0, -44, 21, "#E2413B", "0%", {});
      T(tg).X(0, -44, 21, "#E2413B", "");
      (s.lights || []).forEach(function(q) {
        var g = el("g", {}, G);
        k.noshard(T(g).P("M186,-64 L520,-150 V30 L186,-50 Z", "#FFF3B0", { opacity: 0.42 }));
        T(g).C(184, -58, 20, "#FFFBD8");
        k.noshard(T(g).C(184, -58, 62, "#FFF3B0", { opacity: 0.35 }));
        T(g).C(-188, -58, 15, "#FF6A5A");
        k.noshard(T(g).C(-188, -58, 48, "#FF6A5A", { opacity: 0.4 }));
        show(g, q[0], q[1]);
      });
    }
    later(function(tl) {
      steps(tl, G, s.keys, function(q) {
        return { attr: { transform: "translate(" + q[1] + " " + q[2] + ") rotate(" + q[3] + " 0 -60)" } };
      });
    });
    return { top: -160, w: 390, h: 160, noLabel: true, outline: [[-195, 0], [-195, -110], [195, -110], [195, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
