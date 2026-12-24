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
  S.registerProp("ch1_money/sv_floor", function(s, k) {
    var c = +(s.cx || 0), keys = s.keys || [[0, 0]], d = function(q) {
      return "M-1100,0 L" + (c - 300) + ",0 Q" + c + "," + 2 * q[1] + " " + (c + 300) + ",0 L1100,0 L1100,900 L-1100,900 Z";
    }, l = function(n2) {
      return function(q) {
        var y = 60 + n2 * 74, a = q[1] * (1 - n2 * 0.2);
        return "M-1100," + y + " L" + (c - 300) + "," + y + " Q" + c + "," + (y + 2 * a) + " " + (c + 300) + "," + y + " L1100," + y;
      };
    };
    var e = [[el("path", { d: d(keys[0]), fill: k.vgrad("#D8975C", "#9A5C33"), stroke: OL, "stroke-width": 7 }, k.body), d]], n;
    for (n = 0; n < 5; n++) e.push([el("path", { d: l(n)(keys[0]), fill: "none", stroke: "#8A5230", "stroke-width": 5 }, k.body), l(n)]);
    for (n = 0; n < 26; n++) el("path", { d: "M" + (-1060 + n * 83) + "," + (60 + n % 5 * 74) + " v74", stroke: "#8A5230", "stroke-width": 5 }, k.body);
    later(function(tl) {
      e.forEach(function(q) {
        steps(tl, q[0], keys, function(v) {
          return { attr: { d: q[1](v) } };
        });
      });
    });
    return { top: 0, noLabel: true, outline: [[-1100, 900], [-1100, 0], [1100, 0], [1100, 900]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
