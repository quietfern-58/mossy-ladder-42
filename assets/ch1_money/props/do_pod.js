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
  S.registerProp("ch1_money/do_pod", function(s, k) {
    var t = T(k.body), i, CY = -132, R = 158;
    if (s.part === "back") {
      var id = "dop" + Math.round(rnd(s.c.charCodeAt(1) * 3 + s.c.charCodeAt(3), 3) * 1e6), cp = el("clipPath", { id }, k.body);
      el("circle", { cx: 0, cy: CY, r: R }, cp);
      [-88, 88].forEach(function(x) {
        t.P("M" + (x - 26) + ",14 h52 l12,34 h-76 Z", "#6A7088", ST);
      });
      var fl = el("g", {}, k.body);
      [-88, 88].forEach(function(x) {
        T(fl).P("M" + (x - 22) + ",48 Q" + x + ",118 " + (x + 22) + ",48 Z", "#FFB43C", so({ "stroke-width": 4 }));
      });
      var G = el("g", { "clip-path": "url(#" + id + ")" }, k.body), q = T(G);
      q.C(0, CY, R, "#6F78A8");
      q.C(0, CY - 40, R * 0.95, "#8D97C9", { opacity: 0.6 });
      for (i = -1; i < 2; i++) q.R(i * 104 - 34, CY - 66, 68, 50, "#5A6290", { rx: 9 });
      q.R(-R, 0, 2 * R, 60, "#4A4F70", so({ "stroke-width": 4 }));
      q.R(-2, CY - R, 4, 26, OL);
      var lamp = el("g", {}, G);
      T(lamp).P("M-24," + (CY - R + 24) + " H24 L12," + (CY - R + 8) + " H-12 Z", "#FFE98A", so({ "stroke-width": 4 }));
      T(lamp).P("M-24," + (CY - R + 26) + " H24 L120,40 H-120 Z", "#FFE98A", { opacity: 0.28 });
      if (s.disco) {
        var d = el("g", {}, G), rays = [];
        ["#FF4FA3", "#5BE0C0", "#FFD45A", "#7B8CFF"].forEach(function(c, n) {
          var r = el("g", {}, d);
          for (var m = 0; m < 3; m++) T(r).P("M0," + (CY - R + 46) + " L" + (-190 + n * 95 + m * 200) + ",90 l44,0 Z", c, { opacity: 0.55 });
          rays.push(r);
        });
        var b = T(d);
        b.R(-3, CY - R, 6, 24, OL);
        b.C(0, CY - R + 46, 28, "#E9E6FF", ST);
        for (i = 0; i < 9; i++) b.R(-19 + i % 3 * 14, CY - R + 28 + Math.floor(i / 3) * 13, 10, 9, ["#FF4FA3", "#7B8CFF", "#FFD45A", "#5BE0C0"][i % 4]);
        d.style.opacity = "0";
        later(function(tl) {
          tl.set(d, { opacity: 0 }, 0);
          s.disco.forEach(function(w) {
            tl.set(d, { opacity: 1 }, w[0]);
            if (w[1]) tl.set(d, { opacity: 0 }, w[1]);
            for (var u = w[0], n = 0; u < (w[1] || 38); u += 0.3846, n++) rays.forEach(function(r, m) {
              tl.set(r, { opacity: (n + m) % 2 ? 1 : 0.15 }, u);
            });
          });
        });
      }
      if (s.grow) {
        q.R(62, -42, 84, 44, "#B87843", ST);
        var P = [0, 1, 2].map(function(n) {
          var g = el("g", {}, G), a = T(g), z = 0.45 + 0.35 * n;
          (n < 1 ? [104] : n < 2 ? [86, 122] : [78, 104, 130]).forEach(function(x) {
            [[-20, -16], [0, -28], [20, -16]].forEach(function(o) {
              a.P("M" + x + ",-42 q" + (o[0] * z - 14 * z) + "," + o[1] * z + " " + o[0] * z + "," + o[1] * 1.9 * z + " q" + 16 * z + "," + 16 * z + " " + -o[0] * z + "," + -o[1] * 1.9 * z + " Z", "#7ED957", so({ "stroke-width": 4 }));
            });
          });
          g.style.opacity = "0";
          return g;
        });
        later(function(tl) {
          P.forEach(function(g) {
            tl.set(g, { opacity: 0 }, 0);
          });
          s.grow.forEach(function(w) {
            P.forEach(function(g, n) {
              tl.set(g, { opacity: n === w[1] - 1 ? 1 : 0 }, w[0]);
            });
            tl.fromTo(P[w[1] - 1], { scale: 0.6, svgOrigin: "104 -42" }, { scale: 1, svgOrigin: "104 -42", duration: 0.25, ease: "back.out(3)", immediateRender: false }, w[0]);
          });
        });
      }
      var dk = el("g", {}, G);
      T(dk).C(0, CY, R, "#0B0D25", { opacity: 0.55 });
      dk.style.opacity = "0";
      later(function(tl) {
        tl.set(dk, { opacity: 0 }, 0);
        tl.set(lamp, { opacity: 1 }, 0);
        if (s.dim) {
          tl.set(lamp, { opacity: 0.3 }, s.dim);
          tl.set(dk, { opacity: 0.4 }, s.dim);
        }
        (s.dark || []).forEach(function(w) {
          tl.set(dk, { opacity: 1 }, w[0]);
          tl.set([lamp, fl], { opacity: 0 }, w[0]);
          if (w[1]) {
            tl.set(dk, { opacity: 0 }, w[1]);
            tl.set([lamp, fl], { opacity: 1 }, w[1]);
          }
        });
        for (var u = 0, n = 0; u < 37; u += 0.12, n++) tl.set(fl, { y: n % 2 ? 5 : -3 }, u);
      });
    } else {
      t.C(0, CY, R, "none", { stroke: OL, "stroke-width": 25 });
      t.C(0, CY, R, "none", { stroke: s.c, "stroke-width": 15 });
      t.P("M-112," + (CY - 62) + " Q-92," + (CY - 112) + " -44," + (CY - 126), "none", { stroke: "#FFFFFF", "stroke-width": 13, "stroke-linecap": "round", opacity: 0.75 });
      t.R(-52, CY - R - 24, 104, 22, "#C9CFDB", so({ rx: 6 }));
    }
    return { top: -300, w: 330, h: 340, noLabel: true, outline: [[-165, 30], [-165, -300], [165, -300], [165, 30]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
