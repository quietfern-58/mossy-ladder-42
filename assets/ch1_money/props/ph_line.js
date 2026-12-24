(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#170A12", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  S.registerProp("ch1_money/ph_line", function(s, k) {
    var G = el("g", {}, k.body), keys = s.keys, q0 = keys[0], ln = [], hook = null, add = function(o) {
      var e = el("line", Object.assign({ x1: q0[1], y1: q0[2], x2: q0[3], y2: q0[4], "stroke-linecap": "round" }, o), G);
      ln.push(e);
      return e;
    };
    if (s.kind === "rope") {
      add({ stroke: OL, "stroke-width": 15 });
      add({ stroke: "#D9B27A", "stroke-width": 8 });
      add({ stroke: "#A67C45", "stroke-width": 8, "stroke-dasharray": "4 14", "stroke-linecap": "butt" });
      hook = el("g", {}, G);
      el("path", { d: "M0,-34 V0 q0,24 -20,20 q-16,-4 -10,-20", fill: "none", stroke: OL, "stroke-width": 19, "stroke-linecap": "round" }, hook);
      el("path", { d: "M0,-34 V0 q0,24 -20,20 q-16,-4 -10,-20", fill: "none", stroke: "#C9CED8", "stroke-width": 10, "stroke-linecap": "round" }, hook);
      el("circle", { cx: 0, cy: -38, r: 11, fill: "#E3B54A", stroke: OL, "stroke-width": 5 }, hook);
    } else {
      add({ stroke: OL, "stroke-width": 27, "stroke-dasharray": "15 25" });
      add({ stroke: "#E2574A", "stroke-width": 18, "stroke-dasharray": "15 25" });
      add({ stroke: "#5A1018", "stroke-width": 6, "stroke-dasharray": "15 25" });
      add({ stroke: OL, "stroke-width": 11, "stroke-dasharray": "10 30", "stroke-dashoffset": -22 });
      add({ stroke: "#F0897A", "stroke-width": 5, "stroke-dasharray": "10 30", "stroke-dashoffset": -22 });
    }
    var at = function(q) {
      return { x: q[3], y: q[4] };
    };
    if (hook) hook.setAttribute("transform", "translate(" + q0[3] + "," + q0[4] + ")");
    if (s.from > 0) G.style.opacity = "0";
    later(function(tl) {
      ln.forEach(function(e) {
        steps(tl, e, keys, function(q) {
          return { attr: { x1: q[1], y1: q[2], x2: q[3], y2: q[4] } };
        });
      });
      if (hook) steps(tl, hook, keys, at);
      if (s.from > 0) {
        tl.set(G, { opacity: 0 }, 0);
        tl.set(G, { opacity: 1 }, s.from);
      }
      if (s.to) tl.set(G, { opacity: 0 }, s.to);
    });
    return { top: 0, w: 10, h: 10, noLabel: true, outline: [[0, 0], [0, -10], [10, -10], [10, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
