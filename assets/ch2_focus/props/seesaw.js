(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, V = "#7B6CFF", TEAL = "#2EE6D6", INK = "#0B1020";
  var E = { out: function(p) {
    return 1 - Math.pow(1 - p, 3);
  }, in: function(p) {
    return p * p * p;
  }, io: function(p) {
    return 0.5 - Math.cos(Math.PI * p) / 2;
  }, none: function(p) {
    return p;
  } };
  function n1(v) {
    return Math.round(v * 10) / 10;
  }
  function txt(g, x, y, size, fill, str, extra) {
    var a = { x, y, "font-size": size, "font-weight": 800, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill };
    for (var q in extra || {}) a[q] = extra[q];
    var t = el("text", a, g);
    t.textContent = str;
    return t;
  }
  S.registerProp("ch2_focus/seesaw", function(s, k) {
    var g = k.body, PY = -s.py, H = s.half;
    el("rect", { x: -13, y: -960, width: 26, height: 960, fill: "#34506B", stroke: INK, "stroke-width": 5 }, g);
    el("circle", { cx: 0, cy: -985, r: 122, fill: "#F4F7FA", stroke: "#34506B", "stroke-width": 18 }, g);
    el("circle", { cx: 0, cy: -985, r: 131, fill: "none", stroke: INK, "stroke-width": 5 }, g);
    el("path", { d: "M-46 -872H46L38 -826H-38Z", fill: "#34506B", stroke: INK, "stroke-width": 5 }, g);
    var faces = s.clock.map(function(c) {
      return [c[0], txt(g, 0, -960, 76, INK, c[1], { opacity: 0 })];
    });
    var score = [[-335, V, "side0"], [335, TEAL, "side1"]].map(function(q) {
      var a = [];
      for (var i = 0; i < 10; i++) a.push(txt(g, q[0], -930, 190, q[1], String(i), { opacity: 0, stroke: INK, "stroke-width": 14, "paint-order": "stroke", "stroke-linejoin": "round" }));
      return a;
    });
    el("path", { d: "M-92 0L-20 " + (PY + 14) + "H20L92 0Z", fill: "#C8506E", stroke: INK, "stroke-width": 7, "stroke-linejoin": "round" }, g);
    el("path", { d: "M-58 -10L-8 " + (PY + 30) + "H4L-24 -10Z", fill: "#E57A93" }, g);
    var beam = el("g", {}, g);
    var piles = el("g", {}, beam);
    el("rect", { x: -H, y: 0, width: 2 * H, height: 30, rx: 13, fill: "#E9EEF4", stroke: INK, "stroke-width": 6 }, beam);
    el("rect", { x: -H + 6, y: 19, width: 2 * H - 12, height: 8, rx: 4, fill: "#A9B8C8" }, beam);
    [[-1, V], [1, TEAL]].forEach(function(q) {
      el("rect", { x: q[0] < 0 ? -H : H - 150, y: 0, width: 150, height: 30, rx: 13, fill: q[1], stroke: INK, "stroke-width": 6 }, beam);
    });
    el("circle", { cx: 0, cy: 15, r: 17, fill: "#34506B", stroke: INK, "stroke-width": 6 }, beam);
    var cnt = [0, 0], sat = s.hours.map(function(h) {
      var sd = h.side < 0 ? 0 : 1, i = cnt[sd]++, row = Math.floor(i / 3), col = i % 3, r = 25, x = h.side * (138 + col * 51 + (row % 2 ? 8 : 0)), y = -r - 1 - row * 46;
      var q = el("g", { opacity: 0, transform: "translate(" + x + " " + y + ") rotate(" + (i * 37 % 23 - 11) + ")" }, piles);
      el("circle", { r, fill: "#F6F8FA", stroke: h.side < 0 ? V : TEAL, "stroke-width": 7 }, q);
      el("circle", { r: r + 4, fill: "none", stroke: INK, "stroke-width": 3 }, q);
      var nt = txt(q, 0, 10, 29, INK, h.n, { "font-weight": 900 });
      return { g: q, x, y, nt, own: i * 37 % 23 - 11 };
    });
    var IT = { book: function(q) {
      el("path", { d: "M0 -14Q-30 -34 -58 -22V-72Q-30 -84 0 -64Q30 -84 58 -72V-22Q30 -34 0 -14Z", fill: "#F6F8FA", stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, q);
      el("path", { d: "M0 -14V-64M-44 -58L-14 -52M-44 -42L-14 -36M44 -58L14 -52M44 -42L14 -36", stroke: TEAL, "stroke-width": 5, fill: "none" }, q);
    }, ball: function(q) {
      el("circle", { cx: 0, cy: -34, r: 33, fill: "#FF6F91", stroke: INK, "stroke-width": 6 }, q);
      el("path", { d: "M-32 -34Q0 -14 32 -34M0 -67Q-18 -34 0 -1", stroke: "#F6F8FA", "stroke-width": 6, fill: "none" }, q);
    }, snack: function(q) {
      el("circle", { cx: 0, cy: -34, r: 32, fill: "#B98563", stroke: INK, "stroke-width": 6 }, q);
      [[-10, -44], [12, -40], [-4, -22], [14, -22]].forEach(function(c) {
        el("circle", { cx: c[0], cy: c[1], r: 5.5, fill: "#4B2E2A" }, q);
      });
    }, draw: function(q) {
      el("rect", { x: -48, y: -84, width: 96, height: 76, rx: 6, fill: "#F6F8FA", stroke: INK, "stroke-width": 6 }, q);
      el("path", { d: "M-36 -20L-14 -56L4 -30L18 -48L38 -20Z", fill: TEAL }, q);
      el("circle", { cx: 24, cy: -64, r: 8, fill: "#FF6F91" }, q);
    }, bowl: function(q) {
      el("path", { d: "M-50 -46H50Q46 -4 0 -4Q-46 -4 -50 -46Z", fill: "#FF6F91", stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, q);
      el("path", { d: "M-20 -60q-10 -14 0 -26M6 -60q-10 -14 0 -26", stroke: "#F6F8FA", "stroke-width": 6, fill: "none", "stroke-linecap": "round" }, q);
    } };
    var items = (s.items || []).map(function(i) {
      var q = el("g", { opacity: 0, transform: "translate(" + s.is + " -2)" }, beam);
      IT[i.kind](q);
      return { g: q, a: i.a, b: i.b };
    });
    var zz = [0, 1, 2].map(function(i) {
      return txt(g, 0, 0, 74, TEAL, "Z", { opacity: 0, stroke: INK, "stroke-width": 12, "paint-order": "stroke", "stroke-linejoin": "round" });
    });
    var sight = el("path", { fill: "none", "stroke-width": 13, "stroke-dasharray": "12 24", "stroke-linecap": "round", opacity: 0 }, g);
    var W = s.hours.map(function(h) {
      var q = el("g", { opacity: 0 }, g), legs = el("path", { stroke: INK, "stroke-width": 10, "stroke-linecap": "round", fill: "none" }, q), b = el("g", {}, q);
      el("circle", { cx: 0, cy: -72, r: 50, fill: "#F6F8FA", stroke: "#FF6F91", "stroke-width": 9 }, b);
      el("circle", { cx: 0, cy: -72, r: 55, fill: "none", stroke: INK, "stroke-width": 4 }, b);
      el("path", { d: "M-22 -124l-8 -14M22 -124l8 -14", stroke: INK, "stroke-width": 9, "stroke-linecap": "round" }, b);
      [-18, 18].forEach(function(x) {
        el("ellipse", { cx: x, cy: -88, rx: 14, ry: 17, fill: "#fff", stroke: INK, "stroke-width": 4 }, b);
      });
      var pu = el("g", { fill: INK }, b);
      [-18, 18].forEach(function(x) {
        el("circle", { cx: x, cy: -87, r: 7.5 }, pu);
      });
      txt(b, 0, -38, 32, INK, h.n);
      return { g: q, legs, b, pu };
    });
    function key(ks, f, i0) {
      if (!ks || !ks.length) return i0 || 0;
      if (f <= ks[0][0]) return ks[0][1];
      for (var i = 1; i < ks.length; i++) if (f < ks[i][0]) {
        var a = ks[i - 1], b = ks[i];
        return a[1] + (b[1] - a[1]) * (f - a[0]) / Math.max(1, b[0] - a[0]);
      }
      return ks[ks.length - 1][1];
    }
    function ang(f) {
      var v = 0;
      for (var i = 0; i < s.tilt.length; i++) {
        var q = s.tilt[i];
        if (f < q[0]) break;
        v = v + (q[2] - v) * E[q[3]](Math.min(1, (f - q[0]) / Math.max(1, q[1])));
      }
      (s.tremble || []).forEach(function(q2) {
        if (f >= q2[0] && f < q2[1]) v += q2[2] * Math.sin(f * 2.1);
      });
      return v;
    }
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      var last = {};
      function put(nd, id, attr, t2) {
        var str = JSON.stringify(attr);
        if (last[id] === str) return;
        last[id] = str;
        var o = {}, at = {};
        for (var q in attr) if (q === "opacity") o.opacity = attr[q];
        else at[q] = attr[q];
        o.attr = at;
        tl.set(nd, o, t2);
      }
      for (var f = 0; f < T.totalFrames; f++) {
        var t = Math.max(0, f / FPS - 6e-4), a = ang(f), ra = a * Math.PI / 180, c = Math.cos(ra), si = Math.sin(ra), P = [0, 0];
        sat.forEach(function(p, i) {
          put(p.nt, "nt" + i, { transform: "rotate(" + n1(-a - p.own) + ")" }, t);
        });
        put(beam, "beam", { transform: "translate(0 " + PY + ") rotate(" + n1(a * 10) / 10 + ")" }, t);
        s.hours.forEach(function(h, i) {
          var w = W[i], x, y, m = 0, on = f >= h.drop[0] && f < h.sit;
          if (f >= h.sit) P[h.side < 0 ? 0 : 1]++;
          put(sat[i].g, "sat" + i, { opacity: f >= h.sit ? 1 : 0 }, t);
          if (!on) {
            put(w.g, "w" + i, { opacity: 0 }, t);
            return;
          }
          var s0 = h.from || 0, sx = f < h.drop[1] ? s0 : key(h.k, f, s0), bx = sx * c, by = PY + sx * si, le = key(h.lean, f, 0), HOP = h.hop || 7;
          if (f < h.drop[1]) {
            var p = (f - h.drop[0]) / (h.drop[1] - h.drop[0]), y0 = h.y0 == null ? -800 : h.y0;
            x = bx;
            y = y0 + (by - y0) * p * p;
          } else if (f >= h.sit - HOP) {
            var p2 = (f - h.sit + HOP) / HOP, sq = sat[i], tx = sq.x * c - sq.y * si, ty = PY + sq.x * si + sq.y * c + 25;
            x = bx + (tx - bx) * p2;
            y = by + (ty - by) * p2 - 110 * Math.sin(Math.PI * p2);
          } else {
            x = bx;
            y = by;
            m = Math.abs(key(h.k, f + 1, s0) - key(h.k, f - 1, s0)) / 2;
            y -= m > 0.4 ? Math.abs(Math.sin(f * 0.9)) * 7 : 0;
          }
          var L = m > 0.4 ? Math.sin(f * 0.9) * 15 : f < h.drop[1] ? 9 : 0, sq2 = f >= h.drop[1] && f < h.drop[1] + 5 ? 1 - 0.18 * (1 - (f - h.drop[1]) / 5) : 1;
          put(w.g, "w" + i, { opacity: 1, transform: "translate(" + n1(x) + " " + n1(y) + ")" }, t);
          put(w.legs, "l" + i, { d: "M-14 -26L" + n1(-14 + L) + " 0h9M14 -26L" + n1(14 - L) + " 0h9" }, t);
          put(w.b, "b" + i, { transform: "rotate(" + n1(le * 20 + a * 0.4) + ") scale(" + n1((2 - sq2) * 100) / 100 + " " + n1(sq2 * 100) / 100 + ")" }, t);
          put(w.pu, "p" + i, { transform: "translate(" + n1(le * 7) + " 0)" }, t);
        });
        [0, 1].forEach(function(d) {
          for (var i = 0; i < 10; i++) put(score[d][i], "s" + d + i, { opacity: P[d] === i ? 1 : 0 }, t);
        });
        var cf = 0;
        s.clock.forEach(function(q, i) {
          if (f >= q[0]) cf = i;
        });
        faces.forEach(function(q, i) {
          put(q[1], "c" + i, { opacity: i === cf ? 1 : 0 }, t);
        });
        items.forEach(function(q, i) {
          put(q.g, "i" + i, { opacity: f >= q.a && f < q.b ? 1 : 0 }, t);
        });
        zz.forEach(function(q, i) {
          var u = s.zzz != null && f >= s.zzz + i * 20 ? (f - s.zzz - i * 20) % 60 / 60 : -1, z = 0.5 + 0.6 * u;
          put(q, "z" + i, u < 0 ? { opacity: 0 } : { opacity: n1(Math.min(1, u * 8, (1 - u) * 4)), transform: "translate(" + n1(s.as * c + 40 + 26 * Math.sin(u * 7) + 50 * u) + " " + n1(PY + s.as * si - 215 - 210 * u) + ") scale(" + n1(z * 10) / 10 + ")" }, t);
        });
        var L2 = null;
        (s.look || []).forEach(function(q) {
          if (f >= q[0] && f < q[1]) L2 = q;
        });
        if (L2) {
          var ax = s.as * c + s.eye * si, ay = PY + s.as * si - s.eye * c, len = L2[3] || 300;
          put(sight, "sight", { opacity: 0.95, stroke: L2[2] < 0 ? V : TEAL, d: "M" + n1(ax + L2[2] * 62) + " " + n1(ay) + "h" + L2[2] * len }, t);
          tl.set(sight, { attr: { "stroke-dashoffset": -(f * 3) } }, t);
        } else put(sight, "sight", { opacity: 0 }, t);
      }
    });
    return { top: -1120, outline: [[-H, 0], [-H, -1120], [H, -1120], [H, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
