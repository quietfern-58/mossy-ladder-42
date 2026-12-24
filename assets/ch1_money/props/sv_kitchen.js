(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#1B2233", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  S.registerProp("ch1_money/sv_kitchen", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, i, j;
    var st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" };
    P("M-1100,-1500 H1100 V10 H-1100 Z M-470,-860 V-580 H-190 V-860 Z", k.vgrad("#2F7F86", "#4BA39D"), { "fill-rule": "evenodd" });
    for (i = 0; i < 28; i++) for (j = 0; j < 3; j++) R(-1096 + i * 80, -246 + j * 80, 74, 74, (i + j) % 2 ? "#63B7AE" : "#57ABA3", { rx: 6 });
    R(-1100, -262, 2200, 14, "#24606A");
    R(-1100, -14, 2200, 16, "#24606A");
    P("M-484,-874 H-176 V-566 H-484 Z M-466,-856 V-584 H-194 V-856 Z", "#F3EAD6", Object.assign({ "fill-rule": "evenodd" }, st));
    R(-334, -856, 8, 272, "#F3EAD6");
    R(-500, -574, 340, 20, "#F3EAD6", st);
    R(-720, -560, 210, 562, "#17323B", st);
    P("M-720,-560 h210 v562 h-26 v-536 h-158 v536 h-26 Z", "#F3EAD6", st);
    R(70, -588, 400, 22, "#C98A4B", st);
    P("M110,-566 v40 l30,-40 Z M430,-566 v40 l-30,-40 Z", "#A56B35", st);
    R(134, -594, 112, 34, "#F3EAD6", Object.assign({ rx: 6 }, st));
    t.X(190, -569, 23, OL, "ZERO");
    R(314, -594, 112, 34, "#B06BE8", Object.assign({ rx: 6 }, st));
    t.X(370, -569, 23, "#FFFFFF", "FLEX");
    return { top: -1500, noLabel: true, outline: [[-1100, 0], [-1100, -1500], [1100, -1500], [1100, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
