(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020";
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
  function txt(g, s, x, y, z, c, w) {
    var t = el("text", { x, y, "font-size": z, "font-weight": w || 900, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill: c }, g);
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
  S.registerProp("ch2_focus/gf_world", function(s, k) {
    var o = k.body, i, m, G = s.gy, x0 = -700, W = 3600;
    el("rect", { x: x0, y: -700, width: W, height: G + 700, fill: "#3F4F94" }, o);
    for (i = 0; i < 19; i++) el("path", { d: "M" + (x0 + 100 + i * 190) + " -700V" + G, stroke: "#4959A2", "stroke-width": 46 }, o);
    el("rect", { x: x0, y: G - 250, width: W, height: 250, fill: "#35437F" }, o);
    el("path", { d: "M" + x0 + " " + (G - 250) + "H" + (x0 + W), stroke: INK, "stroke-width": 12 }, o);
    function shelf(x, y, w, n) {
      el("rect", { x, y, width: w, height: n * 128 + 16, rx: 8, fill: "#2A3468", stroke: INK, "stroke-width": 11 }, o);
      for (var r = 0; r < n; r++) {
        var c = x + 18, j = 0;
        while (c < x + w - 40) {
          var bw = 22 + (r * 7 + j * 11) % 20, bh = 74 + (r * 13 + j * 17) % 32;
          el("rect", { x: c, y: y + 14 + r * 128 + 110 - bh, width: bw, height: bh, rx: 4, fill: ["#5A6BB8", "#7C6BB0", "#4F7FA8", "#6A5C9C"][(r + j) % 4], stroke: "#1C2450", "stroke-width": 5 }, o);
          c += bw + 5;
          j++;
        }
        el("path", { d: "M" + x + " " + (y + 128 + r * 128) + "H" + (x + w), stroke: INK, "stroke-width": 12 }, o);
      }
    }
    shelf(330, 640, 270, 3);
    shelf(1290, 520, 300, 4);
    shelf(2010, 520, 300, 4);
    var dn = [];
    [860, 1780].forEach(function(x) {
      var g = el("g", { transform: "translate(" + x + " 610)" }, o);
      el("rect", { x: -140, y: -60, width: 280, height: 380, rx: 130, fill: "#1B2150", stroke: INK, "stroke-width": 14 }, g);
      dn.push(el("rect", { x: -133, y: -53, width: 266, height: 366, rx: 124, fill: "#FF9FB0" }, g));
      el("circle", { cx: 46, cy: 60, r: 26, fill: "#F4F1FA", opacity: 0.8 }, g);
      el("path", { d: "M0 -60V320M-140 130H140", stroke: INK, "stroke-width": 13 }, g);
      el("path", { d: "M-164 326H164", stroke: INK, "stroke-width": 30, "stroke-linecap": "round" }, g);
      el("path", { d: "M-160 326H160", stroke: "#8C7CC8", "stroke-width": 12, "stroke-linecap": "round" }, g);
    });
    var bg = el("g", { transform: "translate(560 165)" }, o);
    el("rect", { x: -330, y: -130, width: 660, height: 260, rx: 26, fill: "#17204A", stroke: INK, "stroke-width": 16 }, bg);
    el("rect", { x: -312, y: -112, width: 624, height: 224, rx: 16, fill: "none", stroke: "#8C7CC8", "stroke-width": 7 }, bg);
    txt(bg, "5 PAGES BY 9:00", 0, -36, 66, "#FF9A8A");
    var ck = states(bg, s.clock, function(v) {
      return txt(bg, v[1], 0, 86, 122, "#F4F1FA");
    });
    var hw = el("g", { transform: "translate(" + s.dx + " 0)" }, o);
    el("rect", { x: 20, y: G - 560, width: 270, height: 560, fill: "#0E1230", stroke: INK, "stroke-width": 18 }, hw);
    [170, 120, 74].forEach(function(r) {
      el("ellipse", { cx: 155, cy: G - 220, rx: r * 0.74, ry: r * 1.5, fill: "#FF3B5C", opacity: 0.16 }, hw);
    });
    el("path", { d: "M8 " + G + "V" + (G - 572) + "H302V" + G, fill: "none", stroke: INK, "stroke-width": 40 }, hw);
    el("path", { d: "M8 " + G + "V" + (G - 572) + "H302V" + G, fill: "none", stroke: "#C77B62", "stroke-width": 20 }, hw);
    var dg = el("g", {}, o);
    el("rect", { x: 0, y: -548, width: 256, height: 548, fill: "#C77B62", stroke: INK, "stroke-width": 12 }, dg);
    [-500, -250].forEach(function(y) {
      el("rect", { x: 38, y, width: 180, height: 200, rx: 8, fill: "#B0664F", stroke: INK, "stroke-width": 8 }, dg);
    });
    el("circle", { cx: 226, cy: -272, r: 14, fill: "#F4F1FA", stroke: INK, "stroke-width": 8 }, dg);
    el("rect", { x: x0, y: G, width: W, height: 1500, fill: "#8A5A6B", stroke: INK, "stroke-width": 13 }, o);
    for (i = 0; i < 5; i++) {
      el("path", { d: "M" + x0 + " " + (G + 90 + i * 110) + "H" + (x0 + W), stroke: "#754A5B", "stroke-width": 9 }, o);
      for (m = 0; m < 12; m++) el("path", { d: "M" + (x0 + 120 + m * 300 + i % 2 * 150) + " " + (G + (i ? 90 + (i - 1) * 110 : 4)) + "V" + (G + 90 + i * 110), stroke: "#754A5B", "stroke-width": 9 }, o);
    }
    s.desks.forEach(function(d) {
      var g = el("g", { transform: "translate(" + d.x + " " + G + ") scale(1.16)" }, o);
      [230, 160, 96].forEach(function(r) {
        el("circle", { cx: 170, cy: -330, r, fill: "#DDF6FF", opacity: 0.09 }, g);
      });
      el("path", { d: "M-62 0L-50 -104M66 0L56 -104M-56 -104L-78 -300", stroke: INK, "stroke-width": 28, "stroke-linecap": "round" }, g);
      el("path", { d: "M-62 0L-50 -104M66 0L56 -104M-56 -104L-78 -300", stroke: "#C77B62", "stroke-width": 12, "stroke-linecap": "round" }, g);
      el("rect", { x: -76, y: -112, width: 150, height: 24, rx: 10, fill: "#C77B62", stroke: INK, "stroke-width": 10 }, g);
      el("rect", { x: -96, y: -318, width: 34, height: 130, rx: 12, fill: "#C77B62", stroke: INK, "stroke-width": 10 }, g);
    });
    s.pages.forEach(function(p) {
      var g = el("g", { transform: "translate(" + p.x + " 960)" }, o);
      el("rect", { x: -1300, y: -1500, width: 2600, height: 3e3, fill: "#C77B62" }, g);
      for (i = 0; i < 9; i++) el("path", { d: "M-1300 " + (-1200 + i * 300) + "q650 -40 1300 0t1300 0", stroke: "#B0664F", "stroke-width": 14, fill: "none" }, g);
      el("rect", { x: -440, y: -640, width: 880, height: 1240, rx: 14, fill: "#1C2450", opacity: 0.35, transform: "translate(16 22)" }, g);
      el("rect", { x: -440, y: -640, width: 880, height: 1240, rx: 14, fill: "#FBFAF6", stroke: INK, "stroke-width": 15 }, g);
      txt(g, p.name, 0, -510, 88, p.c);
      el("path", { d: "M-370 -466H370", stroke: p.c, "stroke-width": 9 }, g);
      for (i = 0; i < 6; i++) el("path", { d: "M-370 " + (-300 + i * 150) + "H370", stroke: "#D5DAEE", "stroke-width": 6 }, g);
      for (i = 0; i < p.old; i++) el("path", { d: "M-350 " + (-324 + i * 150) + "q22 -40 44 0t44 0t44 0t44 -6t44 6t44 0t44 -8t44 8t44 0" + (i % 2 ? "t44 0t44 0t44 0t44 0t44 0" : "t44 0t44 0"), stroke: "#3B4790", "stroke-width": 13, fill: "none", "stroke-linecap": "round" }, g);
    });
    bake(function(f, t, put) {
      show(ck, f, t, put);
      dn.forEach(function(n) {
        put(n, { opacity: n2(key(s.dawn, f, 1)) }, t);
      });
      var op = key(s.door, f, 1), sh = 0;
      s.bang.forEach(function(b) {
        var a = f - b;
        if (a >= 0 && a < 9) sh = 9 * Math.cos(a * 1.9) * (1 - a / 9);
      });
      put(dg, { transform: "translate(" + n1(27 + s.dx + sh) + " " + (G - 2) + ") scale(" + n2(1 - 0.86 * op) + " 1)" }, t);
    });
  });
  S.registerProp("ch2_focus/gf_front", function(s, k) {
    var o = k.body, i, m, G = s.gy;
    var dk = s.desks.map(function(d) {
      var g = el("g", { transform: "translate(" + d.x + " " + G + ") scale(1.16)" }, o);
      el("path", { d: "M104 0V-110M312 0V-110", stroke: INK, "stroke-width": 32, "stroke-linecap": "round" }, g);
      el("path", { d: "M104 -4V-110M312 -4V-110", stroke: "#A9614C", "stroke-width": 14, "stroke-linecap": "round" }, g);
      el("path", { d: "M150 -134L262 -134L292 -292H180Z", fill: "#FBFAF6", stroke: INK, "stroke-width": 11, "stroke-linejoin": "round" }, g);
      var nm = [txt(g, d.name, 230, -254, 34, d.c)];
      if (d.then) nm.push(txt(g, d.then[1], 230, -254, 34, d.then[2]));
      var ln = [];
      for (var j = 0; j < 4; j++) ln.push(el("path", { d: "M" + (184 - j * 5) + " " + (-232 + j * 25) + "h" + (j === 3 ? 50 : 84), stroke: "#3B4790", "stroke-width": 9, "stroke-linecap": "round" }, g));
      el("rect", { x: 78, y: -134, width: 262, height: 26, rx: 9, fill: "#C77B62", stroke: INK, "stroke-width": 11 }, g);
      return { ln, d, nm };
    });
    var pn = s.pens.map(function() {
      var g = el("g", {}, o);
      el("path", { d: "M0 0L34 -58", stroke: INK, "stroke-width": 19, "stroke-linecap": "round" }, g);
      el("path", { d: "M3 -5L34 -58", stroke: "#D4F25A", "stroke-width": 8, "stroke-linecap": "round" }, g);
      return g;
    });
    function imp(g, n) {
      el("path", { d: "M0 24V56M0 56L-17 88M0 56L17 88M0 36L-32 20M0 36L32 18", stroke: INK, "stroke-width": 21, "stroke-linecap": "round", fill: "none" }, g);
      el("path", { d: "M0 24V56M0 56L-17 88M0 56L17 88M0 36L-32 20M0 36L32 18", stroke: "#FF3B5C", "stroke-width": 10, "stroke-linecap": "round", fill: "none" }, g);
      el("circle", { cx: 0, cy: 0, r: 38, fill: "#FF3B5C", stroke: INK, "stroke-width": 10 }, g);
      txt(g, String(1 + n % 9), 0, 20, 50, "#FFF9F2");
    }
    var im = s.imps.map(function(q, n) {
      var g = el("g", { opacity: 0 }, o);
      imp(g, n);
      return { g, k: q };
    });
    function cover(bk2) {
      el("rect", { x: -78, y: -112, width: 156, height: 224, rx: 14, fill: "#2FA36B", stroke: INK, "stroke-width": 13 }, bk2);
      el("path", { d: "M-52 -106V106", stroke: "#1F7F50", "stroke-width": 13 }, bk2);
      el("rect", { x: -36, y: -58, width: 104, height: 90, rx: 9, fill: "#FBFAF6", stroke: INK, "stroke-width": 7 }, bk2);
      txt(bk2, "SHH", 16, 0, 35, "#17204A");
      return bk2;
    }
    var bk = cover(el("g", { opacity: 0 }, o));
    var wr = s.write.map(function(w, n) {
      var g = el("g", {}, o), ln = w.lines.map(function(L, j) {
        var c = el("clipPath", { id: "gfc" + n + "_" + j }, g), r = el("rect", { x: w.x - 30, y: w.y + j * w.gap - w.size * 1.3, width: 1, height: w.size * 1.8 }, c), t = txt(g, L, w.x, w.y + j * w.gap, w.size, w.c, 800);
        t.setAttribute("text-anchor", "start");
        t.setAttribute("font-style", "italic");
        t.setAttribute("clip-path", "url(#gfc" + n + "_" + j + ")");
        return r;
      });
      var a = el("g", { opacity: 0 }, o);
      el("path", { d: "M78 -34Q230 60 420 640L900 2000", stroke: INK, "stroke-width": 118, fill: "none", "stroke-linecap": "round" }, a);
      el("path", { d: "M78 -34Q230 60 420 640L900 2000", stroke: "#F4F1FA", "stroke-width": 92, fill: "none", "stroke-linecap": "round" }, a);
      el("path", { d: "M0 0L26 -12L170 -250L128 -276L-6 -32Z", fill: "#D4F25A", stroke: INK, "stroke-width": 12, "stroke-linejoin": "round" }, a);
      el("path", { d: "M0 0L12 -26L-5 -28Z", fill: INK }, a);
      el("circle", { cx: 74, cy: -78, r: 54, fill: "#F4F1FA", stroke: INK, "stroke-width": 13 }, a);
      el("path", { d: "M40 -96Q66 -118 96 -104M36 -72Q62 -92 92 -80", stroke: INK, "stroke-width": 10, fill: "none", "stroke-linecap": "round" }, a);
      return { w, ln, a };
    });
    var gi = el("g", { opacity: 0 }, o);
    imp(gi, 2);
    var gb = el("g", { opacity: 0 }, o);
    [[INK, 62], ["#F4F1FA", 48]].forEach(function(c) {
      el("path", { d: "M-60 60Q-190 130 -520 170", stroke: c[0], "stroke-width": c[1], fill: "none", "stroke-linecap": "round" }, gb);
    });
    cover(gb);
    el("circle", { cx: -72, cy: 62, r: 32, fill: "#F4F1FA", stroke: INK, "stroke-width": 9 }, gb);
    var tg = s.tags.map(function(q) {
      var g = el("g", {}, o);
      return { q, g, s: states(g, q.s, function(v) {
        var t = txt(g, v[1], 0, 0, 80, v[2] || q.c);
        t.setAttribute("stroke", INK);
        t.setAttribute("stroke-width", 17);
        t.setAttribute("paint-order", "stroke");
        t.setAttribute("stroke-linejoin", "round");
        return t;
      }) };
    });
    var sy = s.says.map(function(q) {
      var g = el("g", { opacity: 0 }, o), w = q[4].length * 41 + 60;
      el("path", { transform: q[5] ? "translate(" + w + " 0) scale(-1 1)" : "", d: "M28 -62H" + (w - 28) + "Q" + w + " -62 " + w + " -34V34Q" + w + " 62 " + (w - 28) + " 62H28Q0 62 0 34V20L-52 34L0 -12V-34Q0 -62 28 -62Z", fill: "#F4F1FA", stroke: INK, "stroke-width": 11, "stroke-linejoin": "round" }, g);
      txt(g, q[4], w / 2, 22, 62, "#17223F");
      return { g, q, w };
    });
    var pf = s.puffs.map(function(q) {
      var g = el("g", { opacity: 0 }, o), c = [], m2;
      for (m2 = 0; m2 < 9; m2++) c.push(el("circle", { fill: "#FFF9F2", r: 1 }, g));
      return { g, c, q };
    }), cf = [];
    s.bits.forEach(function(q, a) {
      for (var m2 = 0; m2 < 20; m2++) cf.push({ n: el("rect", { x: -10, y: -15, width: 20, height: 30, rx: 4, fill: ["#D4F25A", "#2EE6D6", "#F0385A", "#FFF9F2"][m2 % 4], opacity: 0 }, o), q, m: m2 + a * 3 });
    });
    bake(function(f, t, put) {
      dk.forEach(function(d) {
        if (d.d.then) d.nm.forEach(function(n, j) {
          put(n, { opacity: (f >= d.d.then[0] ? 1 : 0) === j ? 1 : 0 }, t);
        });
        var u = key(d.d.lines, f, 1);
        d.ln.forEach(function(n, j) {
          put(n, { opacity: u * 4 >= j + 0.5 ? 1 : 0 }, t);
        });
      });
      pn.forEach(function(g, j) {
        var q = s.pens[j], w = key(q, f, 3) > 0.5;
        put(g, { opacity: w ? 1 : 0, transform: "translate(" + n1(key(q, f, 1) + 5 * Math.sin(f * 1.1)) + " " + n1(key(q, f, 2) + 3 * Math.cos(f * 1.7)) + ") rotate(" + n1(6 * Math.sin(f * 0.9)) + ")" }, t);
      });
      im.forEach(function(e, j) {
        var on = key(e.k, f, 4) > 0.5;
        put(e.g, on ? { opacity: 1, transform: "translate(" + n1(key(e.k, f, 1)) + " " + n1(key(e.k, f, 2) + 4 * Math.sin(f * 0.8 + j)) + ") rotate(" + n1(key(e.k, f, 3) + 7 * Math.sin(f * 0.55 + j * 2)) + ")" } : { opacity: 0 }, t);
      });
      put(bk, { opacity: key(s.book, f, 4) > 0.5 ? 1 : 0, transform: "translate(" + n1(key(s.book, f, 1)) + " " + n1(key(s.book, f, 2)) + ") rotate(" + n1(key(s.book, f, 3)) + ") scale(1.12)" }, t);
      [[gi, s.gag.imp, 2.1], [gb, s.gag.book, 1.75]].forEach(function(q) {
        put(q[0], key(q[1], f, 4) > 0.5 ? { opacity: 1, transform: "translate(" + n1(key(q[1], f, 1)) + " " + n1(key(q[1], f, 2)) + ") rotate(" + n1(key(q[1], f, 3)) + ") scale(" + q[2] + ")" } : { opacity: 0 }, t);
      });
      wr.forEach(function(q) {
        var w = q.w, u = Math.max(0, Math.min(1, (f - w.f0) / (w.f1 - w.f0))) * w.lines.length, L = Math.min(w.lines.length - 1, Math.floor(u)), tip = 0;
        q.ln.forEach(function(r, j) {
          var v = Math.max(0, Math.min(1, u - j)), wd = w.w[j] * v;
          if (j === L) tip = wd;
          put(r, { width: n1(wd + (v ? 30 + 45 * v : 0)) }, t);
        });
        var lift = f > w.f1 ? Math.min(1, (f - w.f1) / 10) : 0;
        put(q.a, { opacity: f >= w.a && f < w.b ? 1 : 0, transform: "translate(" + n1(w.x + tip + 6 + 90 * lift) + " " + n1(w.y + L * w.gap - 14 - 24 * Math.abs(Math.sin(f * 0.7)) * (u > 0 && !lift ? 1 : 0) + 170 * lift) + ")" }, t);
      });
      tg.forEach(function(g) {
        var hid = 0;
        (g.q.off || []).forEach(function(w) {
          if (f >= w[0] && f < w[1]) hid = 1;
        });
        var last = 99;
        g.q.s.forEach(function(v) {
          if (f >= v[0]) last = f - v[0];
        });
        if (f < 8) last = 99;
        put(g.g, { opacity: hid ? 0 : 1, transform: "translate(" + n1(key(g.q.k, f, 1)) + " " + n1(key(g.q.k, f, 2)) + ") rotate(" + n1(key(g.q.k, f, 3)) + ") scale(" + n2(1 + 0.2 * Math.max(0, 1 - last / 7)) + ")" }, t);
        show(g.s, f, t, put);
      });
      sy.forEach(function(y) {
        var q = y.q, a = f - q[0], z = Math.min(1, 0.5 + a / 8);
        put(y.g, f >= q[0] && f < q[1] ? { opacity: 1, transform: "translate(" + n1(q[5] ? q[2] - y.w * z : q[2]) + " " + q[3] + ") scale(" + n2(z) + ")" } : { opacity: 0 }, t);
      });
      pf.forEach(function(d) {
        var q = d.q, u = (f - q[0]) / 20;
        if (u < 0 || u > 1) {
          put(d.g, { opacity: 0 }, t);
          return;
        }
        put(d.g, { opacity: n2(0.9 * (1 - u) * Math.min(1, u * 5)) }, t);
        d.c.forEach(function(c, m2) {
          var a = m2 * 0.698 + q[0], e = 1 - (1 - u) * (1 - u);
          put(c, { cx: n1(q[1] + Math.cos(a) * 80 * e * q[3]), cy: n1(q[2] - Math.abs(Math.sin(a)) * 46 * e * q[3]), r: n1((8 + 14 * e) * q[3]) }, t);
        });
      });
      cf.forEach(function(c) {
        var u = (f - c.q[0]) / 30, a = c.m * 2.4, v = 280 + c.m * 53 % 300;
        put(c.n, u < 0 || u > 1.6 ? { opacity: 0 } : { opacity: n2(Math.min(1, 3 * (1.6 - u))), transform: "translate(" + n1(c.q[1] + Math.cos(a) * v * (1 - Math.exp(-2.2 * u))) + " " + n1(c.q[2] + (Math.sin(a) * v - 180) * (1 - Math.exp(-2.2 * u)) + 260 * u * u) + ") rotate(" + n1(c.m * 40 + f * 9) + ")" }, t);
      });
    });
  });
})(typeof window !== "undefined" ? window : globalThis);
