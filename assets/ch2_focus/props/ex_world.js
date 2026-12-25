(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", TH = 104;
  function n1(v) {
    return Math.round(v * 10) / 10;
  }
  function n2(v) {
    return Math.round(v * 100) / 100;
  }
  function key(ks, f, j) {
    if (f <= ks[0][0]) return ks[0][j];
    for (var i = 1; i < ks.length; i++) if (f < ks[i][0]) {
      var a = ks[i - 1], b = ks[i];
      return a[j] + (b[j] - a[j]) * (f - a[0]) / Math.max(0.01, b[0] - a[0]);
    }
    return ks[ks.length - 1][j];
  }
  function bake(fn) {
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      var last = /* @__PURE__ */ new Map();
      function put(nd, attr, t) {
        var str = JSON.stringify(attr);
        if (last.get(nd) === str) return;
        last.set(nd, str);
        var u = {}, at = {};
        for (var q in attr) if (q === "opacity") u.opacity = attr[q];
        else at[q] = attr[q];
        u.attr = at;
        tl.set(nd, u, t);
      }
      for (var f = 0; f < T.totalFrames; f++) fn(f, Math.max(0, f / FPS - 6e-4), put);
    });
  }
  function txt(g, s, x, y, z, c) {
    var t = el("text", { x, y, "font-size": z, "font-weight": 900, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill: c }, g);
    t.textContent = s;
    return t;
  }
  function states(g, ks, make) {
    return ks.map(function(q, i) {
      var n = make(q);
      n.setAttribute("opacity", 0);
      return { n, a: q[0], b: i + 1 < ks.length ? ks[i + 1][0] : 1e6 };
    });
  }
  function show(st, f, t, put) {
    st.forEach(function(q) {
      put(q.n, { opacity: f >= q.a && f < q.b ? 1 : 0 }, t);
    });
  }
  function scrib(cx, y, u, w, rough, seed) {
    var n = Math.max(0, Math.round(u * 11)), d = "M" + n1(cx - w) + " " + n1(y);
    for (var i = 1; i <= n; i++) d += "L" + n1(cx - w + 2 * w * i / 11) + " " + n1(y + (i % 2 ? -1 : 1) * (rough ? 21 : 11) * (0.6 + 0.4 * Math.sin(i * 2.3 + seed)));
    return n ? d : "M-99 -99";
  }
  S.registerProp("ch2_focus/ex_world", function(s, k) {
    var o = k.body, i, m, B = s.bx, W = s.bw;
    el("rect", { x: -1500, y: -1500, width: 4100, height: 4900, fill: "#1D4B47" }, o);
    for (i = 0; i < 14; i++) el("rect", { x: -1460 + i * 290, y: -1500, width: 262, height: 4900, fill: "#245852" }, o);
    [[-330, 430], [-330, 1010], [1110, 430], [1110, 1010]].forEach(function(q) {
      el("rect", { x: q[0], y: q[1], width: 300, height: 380, rx: 14, fill: "#8FD0C4", stroke: "#173B38", "stroke-width": 16 }, o);
      el("path", { d: "M" + (q[0] + 150) + " " + q[1] + "v380M" + q[0] + " " + (q[1] + 190) + "h300", stroke: "#173B38", "stroke-width": 12 }, o);
    });
    el("rect", { x: -1500, y: s.lanes[2].y + 200, width: 4100, height: 2600, fill: "#A9536F", stroke: INK, "stroke-width": 14 }, o);
    el("path", { d: "M-1500 " + (s.lanes[2].y + 222) + "H2600", stroke: "#D9849F", "stroke-width": 18 }, o);
    [-14, 1050].forEach(function(x) {
      el("rect", { x, y: -60, width: 46, height: 3e3, fill: "#D9849F", stroke: INK, "stroke-width": 9 }, o);
      for (m = 0; m < 70; m++) el("path", { d: "M" + (x + 4) + " " + (-30 + m * 42) + "h" + (m % 5 ? 15 : 27), stroke: "#6B2C45", "stroke-width": 6 }, o);
    });
    el("rect", { x: 120, y: 16, width: 840, height: 176, rx: 30, fill: "#10292B", stroke: INK, "stroke-width": 16 }, o);
    el("rect", { x: 135, y: 31, width: 810, height: 146, rx: 20, fill: "none", stroke: "#F4F1FA", "stroke-width": 6 }, o);
    var hd = states(o, s.head, function(q) {
      var g2 = el("g", {}, o);
      txt(g2, q[1], 430, 92, 53, q[3]);
      txt(g2, q[2], 430, 152, 53, q[3]);
      return g2;
    }), tm = states(o, s.time, function(q) {
      return txt(o, q[1], 742, q[1].length > 5 ? 136 : 157, q[1].length > 5 ? 86 : 148, q[2] < 0.2 ? "#FF7A68" : "#F4F1FA");
    });
    el("circle", { cx: 218, cy: 104, r: 60, fill: "#F4F1FA", stroke: INK, "stroke-width": 9 }, o);
    var pie = el("path", { fill: "#FF7A68" }, o);
    el("circle", { cx: 218, cy: 104, r: 8, fill: INK }, o);
    var TR = s.tear, L = s.lanes.map(function(l, a) {
      var g2 = el("g", {}, o), y = l.y, parts, bell = el("g", {}, o), bx = [];
      el("path", { d: "M1050 " + (y - 318) + "H1006V" + (y - 296), stroke: INK, "stroke-width": 15, fill: "none" }, bell);
      var bl = el("g", {}, bell);
      el("path", { d: "M-34 8Q-26 0 -24 -20Q-22 -48 0 -48Q22 -48 24 -20Q26 0 34 8Z", fill: "#F4F1FA", stroke: INK, "stroke-width": 9, "stroke-linejoin": "round" }, bl);
      el("circle", { cx: 0, cy: 14, r: 9, fill: INK }, bl);
      parts = TR && TR.lane === a ? [[20, TR.x0], [TR.x0, TR.x1], [TR.x1, 1060]] : [[20, 1060]];
      var pg = parts.map(function(p) {
        var h = el("g", {}, g2);
        el("rect", { x: p[0], y, width: p[1] - p[0], height: TH, fill: "#D3DDD2", stroke: INK, "stroke-width": 10 }, h);
        el("path", { d: "M" + (p[0] + 5) + " " + (y + 9) + "H" + (p[1] - 5), stroke: "#fff", "stroke-width": 10 }, h);
        return h;
      });
      l.box.forEach(function(ops, i2) {
        var cx = B + W * i2, h = pg.length > 1 ? cx < TR.x0 ? pg[0] : cx < TR.x1 ? pg[1] : pg[2] : pg[0];
        var r = el("rect", { x: cx - 33, y: y + 21, width: 66, height: 68, rx: 9, fill: "#F7F8F3", stroke: "#5E7A74", "stroke-width": 6 }, h), sm = el("path", { d: "M" + (cx - 24) + " " + (y + 40) + "l46 12l-44 10l40 12", stroke: "#98A39E", "stroke-width": 12, fill: "none", "stroke-linecap": "round", opacity: 0 }, h), p = el("path", { stroke: INK, "stroke-width": l.rough ? 9 : 7, fill: "none", "stroke-linejoin": "round", "stroke-linecap": "round" }, h);
        bx.push({ r, p, sm, ops, cx });
      });
      return { l, bl, pg, bx, a };
    });
    var ck = TR ? [[-20, 30, -8], [10, 60, 6], [38, 92, -4]].map(function(q, j) {
      var x = (TR.x0 + TR.x1) / 2 + (j - 1) * 46, y = s.lanes[TR.lane].y;
      return el("path", { d: "M" + x + " " + y + "l-14 30l22 22l-16 24l12 " + (TH - 78), stroke: INK, "stroke-width": 9, fill: "none", "stroke-linejoin": "round", opacity: 0 }, L[TR.lane].pg[1]);
    }) : [];
    var BK = s.block, bk = null;
    if (BK) {
      var g = el("g", {}, o);
      bk = { g, s: [0, 1, 2].map(function(j) {
        return el("rect", { x: -40, y: -50 * (j + 1), width: 80, height: 50, fill: "#E24C9A", stroke: INK, "stroke-width": 9 }, g);
      }) };
      bk.q = txt(g, "?", 0, 0, 98, "#fff");
      bk.w = [0, 1, 2].map(function() {
        return el("path", { stroke: "#fff", "stroke-width": 8, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      });
      bk.c = el("clipPath", { id: "exclip" }, o);
      el("rect", { x: -60, y: -230, width: 120, height: 230 }, bk.c);
      bk.x = B + W * BK.i;
      bk.y = s.lanes[BK.lane].y;
    }
    bake(function(f, t, put) {
      show(hd, f, t, put);
      show(tm, f, t, put);
      var u = Math.max(0, key(s.time, f, 2)), a = Math.min(0.995, u) * 6.28318;
      put(pie, { d: u <= 2e-3 ? "M-9 -9" : "M218 104V54A50 50 0 " + (a > 3.14159 ? 1 : 0) + " 1 " + n1(218 + 50 * Math.sin(a)) + " " + n1(104 - 50 * Math.cos(a)) + "Z" }, t);
      L.forEach(function(l) {
        var r = 0;
        s.bell.forEach(function(b) {
          if (b[1] === l.a && f >= b[0]) r = 26 * Math.exp(-(f - b[0]) / 14) * Math.cos((f - b[0]) * 0.9);
        });
        put(l.bl, { transform: "translate(1006 " + (l.l.y - 248) + ") rotate(" + n1(r) + ")" }, t);
        l.bx.forEach(function(b, i2) {
          var a2 = 0, er = 0, dn = -99;
          b.ops.forEach(function(q) {
            if (f < q[0]) return;
            var v2 = Math.min(1, (f - q[0]) / Math.max(1, q[1] - q[0]));
            if (q[2] === "w") {
              a2 = v2 * (q[3] || 1);
              if (v2 >= 1 && !q[3]) dn = q[1];
            } else {
              a2 = Math.max(0, 1 - v2);
              er += v2;
              dn = -99;
            }
          });
          put(b.p, { d: scrib(b.cx, l.l.y + 55, a2, 22, l.l.rough, i2) }, t);
          put(b.sm, { opacity: n2(Math.min(0.95, er * 0.3)) }, t);
          var on = dn > -90, z = on ? 1 + 0.35 * Math.max(0, 1 - (f - dn) / 8) : 1;
          put(b.r, { fill: on ? l.l.c : "#F7F8F3", transform: "translate(" + n1(b.cx * (1 - z)) + " " + n1((l.l.y + 55) * (1 - z)) + ") scale(" + n2(z) + ")" }, t);
        });
      });
      if (TR) {
        ck.forEach(function(c, j) {
          put(c, { opacity: f >= TR.crack[j] ? 1 : 0 }, t);
        });
        var v = Math.min(1, Math.max(0, (f - TR.f) / 9)), w = f > TR.f + 9 ? 9 * Math.exp(-(f - TR.f - 9) / 16) * Math.cos((f - TR.f) * 0.45) : 0, sg = f >= TR.crack[1] && f < TR.f ? 6 * (f - TR.crack[1]) / Math.max(1, TR.f - TR.crack[1]) : 0;
        put(L[TR.lane].pg[1], { transform: "translate(" + TR.x0 + " " + n1(s.lanes[TR.lane].y + sg) + ") rotate(" + n1(82 * v * v + w) + ") scale(" + n2(1 - 0.55 * Math.max(0, Math.min(1, (f - TR.f - 6) / 12))) + " " + n2(1 - 0.3 * Math.max(0, Math.min(1, (f - TR.f - 6) / 12))) + ") translate(" + -TR.x0 + " " + -s.lanes[TR.lane].y + ")" }, t);
      }
      if (bk) {
        var pr = key(BK.k, f, 1), jx = 0, yb = bk.y;
        (BK.hit || []).forEach(function(q) {
          if (f >= q && f < q + 10) jx = 7 * Math.sin((f - q) * 2.4) * (1 - (f - q) / 10);
        });
        put(bk.g, { transform: "translate(" + n1(bk.x + jx) + " 0)", opacity: pr > 0.03 ? 1 : 0 }, t);
        bk.s.forEach(function(r, j) {
          var q = BK.s[2 - j], v2 = Math.max(0, Math.min(1, (f - q[0]) / (q[1] - q[0]))), op = 1 - Math.max(0, Math.min(1, (f - q[1] - 3) / 6)), hh = 36 * op * pr;
          yb -= hh;
          put(r, { y: n1(yb), height: n1(hh), fill: v2 >= 1 ? s.lanes[BK.lane].c : "#E24C9A", opacity: hh > 7 ? 1 : 0 }, t);
          put(bk.w[j], { d: scrib(0, yb + hh / 2, v2, 24, 0, j), opacity: op > 0.9 ? 1 : 0 }, t);
        });
        put(bk.q, { opacity: f < BK.s[0][0] && pr > 0.5 ? 1 : 0, transform: "translate(0 " + n1(bk.y - 21 - 54 * (pr - 1)) + ")" }, t);
      }
    });
  });
  S.registerProp("ch2_focus/ex_front", function(s, k) {
    var o = k.body;
    var pl = s.lanes.map(function(l, a) {
      var g = el("g", { transform: "translate(142 " + (l.y + TH / 2) + ")" }, o);
      el("rect", { x: -112, y: -58, width: 224, height: 116, rx: 18, fill: "#10292B", stroke: INK, "stroke-width": 13 }, g);
      var fr = el("rect", { x: -112, y: -58, width: 224, height: 116, rx: 18, fill: "none", stroke: l.c, "stroke-width": 7 }, g), ns = [], i;
      for (i = 0; i <= 10; i++) {
        var w = el("g", { opacity: 0 }, g);
        txt(w, i + "/10", 0, 31, i === 10 ? 78 : 88, l.c);
        ns.push(w);
      }
      return { g, ns, fr, a };
    });
    var pn = s.pens.map(function(p) {
      var g = el("g", {}, o);
      el("path", { d: "M-76 -15H84V15H-76Z", fill: p.c, stroke: INK, "stroke-width": 10, "stroke-linejoin": "round" }, g);
      el("path", { d: "M-72 -4H80", stroke: "#fff", "stroke-width": 6, opacity: 0.4 }, g);
      el("rect", { x: 78, y: -16, width: 18, height: 32, fill: "#C9D3E6", stroke: INK, "stroke-width": 7 }, g);
      el("path", { d: "M96 -15H110Q120 -15 120 0Q120 15 110 15H96Z", fill: "#FF9EB5", stroke: INK, "stroke-width": 8 }, g);
      var wood = el("path", { d: "M-76 -15L-101 -5V5L-76 15Z", fill: "#EED9C0", stroke: INK, "stroke-width": 9, "stroke-linejoin": "round" }, g);
      var jl = p.snap ? el("path", { d: "M-74 -15L-70 -9L-82 -4L-68 3L-80 9L-74 15", stroke: INK, "stroke-width": 8, fill: "none", "stroke-linejoin": "round", opacity: 0 }, g) : null, tip = el("path", { d: "M-99 -6L-120 0L-99 6Z", fill: INK, stroke: INK, "stroke-width": 5, "stroke-linejoin": "round" }, g), b = p.snap ? el("g", { opacity: 0 }, o) : null;
      if (b) {
        el("path", { d: "M18 -15L-14 -4V4L18 15L10 6L20 0L9 -6Z", fill: "#EED9C0", stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, b);
        el("path", { d: "M-10 -6L-30 0L-10 6Z", fill: INK, stroke: INK, "stroke-width": 4 }, b);
      }
      return { g, tip, b, p, jl, wood };
    });
    var tg = (s.tags || []).map(function(q) {
      var g = el("g", {}, o);
      return { g, q, s: states(g, q.s, function(v) {
        var a = el("g", {}, g), m = txt(a, v[1], 0, 0, 42, INK);
        m.setAttribute("stroke", INK);
        m.setAttribute("stroke-width", 11);
        m.setAttribute("stroke-linejoin", "round");
        txt(a, v[1], 0, 0, 42, v[1].indexOf("/") > 0 ? q.c : "#F4F1FA");
        return a;
      }) };
    });
    var cr = [];
    (s.crumbs || []).forEach(function(q, a) {
      for (var m = 0; m < 4; m++) cr.push({ n: el("circle", { r: 6 + m % 3 * 2, fill: "#FF9EB5", opacity: 0 }, o), q, m: m + a });
    });
    var zz = (s.zs || []).map(function(q) {
      return { n: txt(o, "Z", 0, 0, 74, "#F4F1FA"), q };
    }), cf = [];
    (s.bits || []).forEach(function(q, a) {
      for (var m = 0; m < 18; m++) cf.push({ n: el("rect", { x: -9, y: -14, width: 18, height: 28, rx: 4, fill: ["#2EE6D6", "#F4F1FA", "#FF9EB5", "#D4F25A"][m % 4], opacity: 0 }, o), q, m: m + a * 3 });
    });
    bake(function(f, t, put) {
      pl.forEach(function(p) {
        var n = 0, since = 99;
        s.cnt[p.a].forEach(function(q) {
          if (f >= q[0]) {
            n = q[1];
            since = f - q[0];
          }
        });
        if (f < 3) since = 99;
        var z = 1 + 0.28 * Math.max(0, 1 - since / 7), gone = s.out[p.a] != null && f >= s.out[p.a];
        p.ns.forEach(function(w, i) {
          put(w, i === n ? { opacity: gone ? 0.38 : 1, transform: "scale(" + n2(z) + ")" } : { opacity: 0 }, t);
        });
        put(p.fr, { opacity: gone ? 0.3 : 1 }, t);
      });
      tg.forEach(function(q) {
        put(q.g, { transform: "translate(" + n1(key(q.q.k, f, 1)) + " " + n1(key(q.q.k, f, 2)) + ")" }, t);
        show(q.s, f, t, put);
      });
      pn.forEach(function(q) {
        put(q.g, { transform: "translate(" + n1(key(q.p.k, f, 1)) + " " + n1(key(q.p.k, f, 2)) + ") rotate(" + n1(key(q.p.k, f, 3)) + ") scale(1.15)" }, t);
        if (q.p.snap) {
          put(q.wood, { opacity: f >= q.p.snap ? 0 : 1 }, t);
          put(q.jl, { opacity: f >= q.p.snap ? 1 : 0 }, t);
          put(q.tip, { opacity: f >= q.p.snap ? 0 : 1 }, t);
          put(q.b, f >= q.p.snap ? { opacity: 1, transform: "translate(" + n1(key(q.p.bit, f, 1)) + " " + n1(key(q.p.bit, f, 2)) + ") rotate(" + n1(key(q.p.bit, f, 3)) + ") scale(1.5)" } : { opacity: 0 }, t);
        }
      });
      cr.forEach(function(c) {
        var u = (f - c.q[0]) / 20;
        put(c.n, u < 0 || u > 1 ? { opacity: 0 } : { opacity: n2(Math.min(1, 3 * (1 - u))), cx: n1(c.q[1] + (c.m % 4 - 1.5) * 46 * u), cy: n1(c.q[2] - 70 * u * (1 + c.m % 3 * 0.3) + 150 * u * u) }, t);
      });
      zz.forEach(function(z) {
        var u = (f - z.q[0]) / 44;
        put(z.n, u < 0 || u > 1 ? { opacity: 0 } : { opacity: n2(Math.min(1, 4 * u, 3 * (1 - u))), transform: "translate(" + n1(z.q[1] + 26 * Math.sin(u * 5) + 40 * u) + " " + n1(z.q[2] - 130 * u) + ") scale(" + n2(0.55 + 0.7 * u) + ")" }, t);
      });
      cf.forEach(function(c) {
        var u = (f - c.q[0]) / 30, a = c.m * 2.4, v = 220 + c.m * 53 % 240;
        put(c.n, u < 0 || u > 1.6 ? { opacity: 0 } : { opacity: n2(Math.min(1, 3 * (1.6 - u))), transform: "translate(" + n1(c.q[1] + Math.cos(a) * v * (1 - Math.exp(-2.2 * u))) + " " + n1(c.q[2] + (Math.sin(a) * v - 180) * (1 - Math.exp(-2.2 * u)) + 260 * u * u) + ") rotate(" + n1(c.m * 40 + f * 9) + ")" }, t);
      });
    });
  });
})(typeof window !== "undefined" ? window : globalThis);
