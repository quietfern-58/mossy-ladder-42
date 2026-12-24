(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, O = "#150B12";
  function A(o, d) {
    return Object.assign(d, o || {});
  }
  function kit(B) {
    return { R: function(x, y, w, h, f, o) {
      return el("rect", A(o, { x, y, width: w, height: h, fill: f }), B);
    }, P: function(d, f, o) {
      return el("path", A(o, { d, fill: f }), B);
    }, C: function(x, y, r, f, o) {
      return el("circle", A(o, { cx: x, cy: y, r, fill: f }), B);
    }, E: function(x, y, rx, ry, f, o) {
      return el("ellipse", A(o, { cx: x, cy: y, rx, ry, fill: f }), B);
    }, G: function(t) {
      return kit(el("g", { transform: t }, B));
    }, T: function(x, y, t, z, f, o) {
      el("text", A(o, { x, y, "text-anchor": "middle", "font-size": z, "font-weight": 900, "font-family": "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", fill: f }), B).textContent = t;
    } };
  }
  function box(w, h) {
    return [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]];
  }
  var L = { stroke: O, "stroke-width": 5, "stroke-linejoin": "round" };
  S.registerProp("ch1_money/ff_wall", function(s, k) {
    var q = kit(k.body), i, j;
    var H = +(s.h || 440), W = +(s.w || 1150), st = s.st || "day", SK = { stroke: O, "stroke-width": 5 };
    q.R(0, -H, W, H, k.vgrad("#8A95A8", "#525C6E"), L);
    for (i = 0; i < 5; i++) {
      q.R(335 + i * 190, -H, 6, H, "#343B49");
      q.R(341 + i * 190, -H, 3, H, "#A9B4C6", { opacity: 0.5 });
      for (j = 0; j < 5; j++) q.C(358 + i * 190, -H + 34 + j * (H - 68) / 4, 7, "#A9B4C6", { stroke: "#2A303C", "stroke-width": 3 });
    }
    var id = "ffh" + String(s.id || "x"), cp = el("clipPath", { id }, k.body);
    el("rect", { x: 0, y: -H, width: 44, height: H }, cp);
    var z = kit(el("g", { "clip-path": "url(#" + id + ")" }, k.body));
    z.R(0, -H, 44, H, "#F2B33D");
    for (i = -1; i < 9; i++) z.P("M-4," + -i * 62 + " l52,-52 v30 l-52,52 Z", "#1B1620");
    q.R(0, -H, 44, H, "none", L);
    q.R(3, -H + 3, 5, H - 6, "#FFFFFF", { opacity: 0.5 });
    if (st === "day") {
      q.R(58, -H + 12, 100, H - 24, "#C8323C", A({ rx: 10 }, A(null, { stroke: O, "stroke-width": 5 })));
      q.T(0, 0, "RENT DAY", 78, "#FFF6E6", { transform: "translate(136," + -H / 2 + ") rotate(-90)" });
    } else {
      var c = st === "ok" ? "#3FB56B" : "#C8323C", lamp = st === "ok" ? "#9CFFB8" : st === "no" ? "#FF5C5C" : "#FFD27A";
      q.R(56, -H + 40, 262, 320, "#2A303C", { rx: 14, stroke: O, "stroke-width": 6 });
      q.R(72, -H + 56, 230, 92, c, { rx: 10, stroke: O, "stroke-width": 4 });
      q.T(187, -H + 128, "RENT", 74, "#FFF6E6");
      q.R(86, -H + 184, 202, 60, "#08090D", { rx: 12, stroke: lamp, "stroke-width": 8 });
      q.C(187, -H + 304, 32, lamp, L);
      if (st === "ok") q.P("M170," + (-H + 304) + " l12,13 22,-26", "none", { stroke: "#0C3A1E", "stroke-width": 9, "stroke-linecap": "round" });
      if (st === "no") q.P("M175," + (-H + 292) + " l24,24 M199," + (-H + 292) + " l-24,24", "none", { stroke: "#3A0808", "stroke-width": 9, "stroke-linecap": "round" });
    }
    return { top: -H, noLabel: true, outline: [[0, 0], [0, -H], [W, -H], [W, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
