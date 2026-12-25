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
  var X0 = 165, TOP = 850;
  S.registerProp("ch2_focus/rk_world", function(s, k) {
    var o = k.body, F = s.floor, i;
    el("rect", { x: -1100, y: F - 2400, width: 3300, height: 4400, fill: "#2B1A33" }, o);
    for (i = 0; i < 26; i++) el("path", { d: "M" + (-1100 + i * 130) + " " + (F - 2400) + "v4400", stroke: "#33203C", "stroke-width": 50 }, o);
    var led = [], cg = el("g", {}, o);
    el("path", { d: "M330 " + (F - 1230) + "V" + (F - 860) + "M750 " + (F - 1230) + "V" + (F - 860), stroke: INK, "stroke-width": 30 }, cg);
    el("rect", { x: 150, y: F - 1200, width: 780, height: 292, rx: 34, fill: "#140D1C", stroke: INK, "stroke-width": 18 }, cg);
    el("rect", { x: 170, y: F - 1180, width: 740, height: 252, rx: 22, fill: "none", stroke: "#FF8A73", "stroke-width": 8 }, cg);
    txt(cg, "ESCAPE IN", 540, F - 1106, 58, "#FFC9BC");
    led.push(states(cg, s.led, function(q) {
      return txt(cg, q[1], 540, F - 948, 176, q[2] || "#FFF");
    }));
    var rm = s.rooms.map(function(r) {
      var g = el("g", { transform: "translate(" + r.x + " " + F + ")" }, o), m, d = {};
      el("rect", { x: -X0, y: -TOP, width: 2 * X0, height: TOP + 10, fill: "#9A4B38" }, g);
      for (m = 0; m < 4; m++) el("rect", { x: -X0 + m * 84, y: -TOP, width: 40, height: TOP, fill: "#A65541" }, g);
      el("rect", { x: -X0, y: -34, width: 2 * X0, height: 44, fill: "#6B2F2A" }, g);
      el("path", { d: "M" + -X0 + " -36H" + X0, stroke: "#C67660", "stroke-width": 7 }, g);
      el("rect", { x: s.lx - 116, y: -452, width: 232, height: 456, fill: "#BDEFF7" }, g);
      el("path", { d: "M" + (s.lx - 116) + " 4V-70Q" + s.lx + " -120 " + (s.lx + 116) + " -70V4Z", fill: "#7FD48B" }, g);
      el("circle", { cx: s.lx + 50, cy: -330, r: 44, fill: "#FFF" }, g);
      var cid = "rk" + Math.round(r.x), cp = el("clipPath", { id: cid }, g);
      el("rect", { x: s.lx - 116, y: -452, width: 232, height: 456 }, cp);
      var cl = el("g", { "clip-path": "url(#" + cid + ")" }, g);
      d.lv = [-1, 1].map(function(e) {
        var l = el("g", {}, cl), x = e < 0 ? s.lx - 116 : s.lx;
        el("rect", { x, y: -452, width: 116, height: 460, fill: "#2C2748", stroke: INK, "stroke-width": 8 }, l);
        el("rect", { x: x + 18, y: -430, width: 80, height: 190, rx: 8, fill: "#3A3460" }, l);
        el("rect", { x: x + 18, y: -215, width: 80, height: 190, rx: 8, fill: "#3A3460" }, l);
        return l;
      });
      el("path", { d: "M" + (s.lx - 116) + " 4V-452H" + (s.lx + 116) + "V4", stroke: INK, "stroke-width": 26, fill: "none", "stroke-linejoin": "round" }, g);
      el("path", { d: "M" + (s.lx - 116) + " 4V-452H" + (s.lx + 116) + "V4", stroke: r.c, "stroke-width": 10, fill: "none", "stroke-linejoin": "round" }, g);
      d.lk = r.locks.map(function(q) {
        var a = el("g", { opacity: 0 }, g), sh = el("path", { d: "M-20 -14V-34A20 20 0 0 1 20 -34V-14", stroke: INK, "stroke-width": 21, fill: "none", "stroke-linecap": "round" }, a), si = el("path", { d: "M-20 -14V-34A20 20 0 0 1 20 -34V-14", stroke: "#F1F4FF", "stroke-width": 9, fill: "none", "stroke-linecap": "round" }, a), b = el("rect", { x: -48, y: -22, width: 96, height: 48, rx: 11, fill: "#D7DEF2", stroke: INK, "stroke-width": 9 }, a);
        txt(a, q.t, 0, 13, q.t.length > 3 ? 26 : 30, INK);
        return { a, sh, si, b, q };
      });
      d.r = r;
      return d;
    });
    var h = s.hint, hg = el("g", {}, o);
    el("rect", { x: -98, y: -54, width: 196, height: 108, rx: 16, fill: "#1A1430", stroke: INK, "stroke-width": 12 }, hg);
    var hs = el("rect", { x: -84, y: -40, width: 168, height: 80, rx: 8, fill: "#241C40" }, hg);
    var ht = states(hg, h.s, function(q) {
      var a = el("g", {}, hg);
      if (q[1] === "on") txt(a, "HINTS", 0, 17, 48, "#17122B");
      if (q[1] === "code") txt(a, q[2], 0, 23, 64, "#17122B");
      if (q[1] === "load") {
        a.dots = [-44, 0, 44].map(function(x) {
          return el("circle", { cx: x, cy: 0, r: 13, fill: "#17122B" }, a);
        });
      }
      if (q[1] === "dead") {
        el("path", { d: "M-80 -34L-20 6L-46 40M-20 6L34 -10L78 34M34 -10L22 -40", stroke: "#8C84B8", "stroke-width": 6, fill: "none" }, a);
      }
      return a;
    });
    var O = s.out, og = el("g", { transform: "translate(" + O + " " + F + ")" }, o);
    el("rect", { x: -1100, y: -2400, width: 3300, height: 4400, fill: "#2F7FA3" }, og);
    [[-700, -900, 1], [260, -1290, 1.3], [1250, -1e3, 1]].forEach(function(c) {
      el("path", { d: "M-150 40Q-190 -20 -110 -40Q-80 -110 0 -80Q80 -130 120 -50Q200 -40 160 40Z", fill: "#4C97B8", transform: "translate(" + c[0] + " " + c[1] + ") scale(" + c[2] + ")" }, og);
    });
    el("rect", { x: -60, y: -760, width: 1200, height: 790, fill: "#4B3560", stroke: INK, "stroke-width": 16 }, og);
    for (i = 0; i < 9; i++) for (var j = 0; j < 9; j++) if ((i * 7 + j * 3) % 5 < 2) el("rect", { x: -40 + i * 132 + j % 2 * 50, y: -740 + j * 84, width: 96, height: 40, rx: 6, fill: "#574070" }, og);
    el("path", { d: "M-90 -764H1170", stroke: INK, "stroke-width": 54, "stroke-linecap": "round" }, og);
    el("path", { d: "M-90 -768H1170", stroke: "#8A6BA8", "stroke-width": 32, "stroke-linecap": "round" }, og);
    el("path", { d: "M-1100 20H2200V2000H-1100Z", fill: "#4E9E63" }, og);
    el("path", { d: "M-1100 22H2200", stroke: INK, "stroke-width": 12 }, og);
    el("path", { d: "M-1100 44H2200", stroke: "#7CC98A", "stroke-width": 26 }, og);
    [[60, 250], [420, 330], [800, 260], [1010, 380], [220, 420]].forEach(function(p) {
      el("path", { d: "M" + p[0] + " " + p[1] + "l-14 -34M" + p[0] + " " + p[1] + "l2 -42M" + p[0] + " " + p[1] + "l18 -32", stroke: "#3B8350", "stroke-width": 9, "stroke-linecap": "round" }, og);
    });
    [230, 850].forEach(function(x) {
      el("path", { d: "M" + x + " -770v-80", stroke: INK, "stroke-width": 30 }, og);
    });
    el("rect", { x: 100, y: -1340, width: 880, height: 520, rx: 34, fill: "#140D1C", stroke: INK, "stroke-width": 18 }, og);
    el("rect", { x: 120, y: -1320, width: 840, height: 480, rx: 22, fill: "none", stroke: "#FF8A73", "stroke-width": 8 }, og);
    led.push(states(og, s.led, function(q) {
      return txt(og, q[1], 540, -1162, 170, q[2] || "#FFF");
    }));
    var sg = s.signs.map(function(w, m) {
      return states(og, w, function(q) {
        return txt(og, q[1], 540, -1012 + 136 * m, 124, q[2]);
      });
    });
    var od = s.rooms.map(function(r, a) {
      var g = el("g", { transform: "translate(" + r.x + " 0)" }, og), id = "rko" + a, cp = el("clipPath", { id }, g);
      el("rect", { x: -116, y: -452, width: 232, height: 472, fill: "#7C3A30" }, g);
      el("rect", { x: -116, y: -452, width: 232, height: 472 }, cp);
      var cl = el("g", { "clip-path": "url(#" + id + ")" }, g), lv = [-1, 1].map(function(e) {
        var l = el("g", {}, cl), x = e < 0 ? -116 : 0;
        el("rect", { x, y: -456, width: 116, height: 480, fill: "#2C2748", stroke: INK, "stroke-width": 8 }, l);
        el("rect", { x: x + 18, y: -430, width: 80, height: 190, rx: 8, fill: "#3A3460" }, l);
        el("rect", { x: x + 18, y: -215, width: 80, height: 200, rx: 8, fill: "#3A3460" }, l);
        return l;
      });
      el("path", { d: "M-116 20V-452H116V20", stroke: INK, "stroke-width": 26, fill: "none", "stroke-linejoin": "round" }, g);
      el("path", { d: "M-116 20V-452H116V20", stroke: r.c, "stroke-width": 10, fill: "none", "stroke-linejoin": "round" }, g);
      el("rect", { x: -156, y: -690, width: 312, height: 196, rx: 20, fill: "#17223F", stroke: INK, "stroke-width": 13 }, g);
      txt(g, r.name, 0, -626, r.name.length > 5 ? 52 : 60, r.c);
      var c = states(g, s.ocnt[a], function(q) {
        return txt(g, q[1], 0, -520, 104, q[2] || "#F4F1FA");
      });
      return { lv, c };
    });
    bake(function(f, t, put) {
      led.forEach(function(q) {
        show(q, f, t, put);
      });
      sg.forEach(function(q) {
        show(q, f, t, put);
      });
      rm.forEach(function(d) {
        var u = key(d.r.door, f, 1);
        d.lv.forEach(function(l, m) {
          put(l, { transform: "translate(" + n1((m ? 1 : -1) * 112 * u) + " 0)" }, t);
        });
        d.lk.forEach(function(l) {
          var q = l.q, a = f - q.snap, z2 = f - q.open;
          if (a < 0 || z2 > 26) {
            put(l.a, { opacity: 0 }, t);
            return;
          }
          var bad = 99;
          q.bad.forEach(function(b) {
            if (f >= b) bad = f - b;
          });
          var sc = 1 + 0.7 * Math.max(0, 1 - a / 5) + (z2 >= 0 && z2 < 6 ? 0.35 * (1 - z2 / 6) : 0), dx = bad < 12 ? 9 * Math.sin(bad * 2.2) * (1 - bad / 12) : 0, fy = z2 > 5 ? 2.1 * (z2 - 5) * (z2 - 5) : 0, fr = z2 > 5 ? 5 * (z2 - 5) : 0, up = z2 >= 0 ? Math.min(1, z2 / 3) * 20 : 0;
          put(l.a, { opacity: 1, transform: "translate(" + n1(s.lx + dx) + " " + n1(q.y + fy) + ") rotate(" + n1(fr) + ") scale(" + n2(sc) + ")" }, t);
          var p = "M-20 -14V" + n1(-34 - up) + "A20 20 0 0 1 20 " + n1(-34 - up) + "V" + n1(-14 - up);
          put(l.sh, { d: p }, t);
          put(l.si, { d: p }, t);
          put(l.b, { fill: z2 >= 0 ? "#6BF09A" : bad < 14 ? "#FF6A5E" : "#D7DEF2" }, t);
        });
      });
      od.forEach(function(d, a) {
        var u = key(s.odoor[a], f, 1);
        d.lv.forEach(function(l, m) {
          put(l, { transform: "translate(" + n1((m ? 1 : -1) * 112 * u) + " 0)" }, t);
        });
        show(d.c, f, t, put);
      });
      var st = h.s[0];
      h.s.forEach(function(q) {
        if (f >= q[0]) st = q;
      });
      var z = f - h.fall, sq = z >= 0 ? 0 : key(h.sq, f, 1), y = h.y + (z > 0 ? 1.5 * z * z : 0);
      put(hg, z > 34 ? { opacity: 0 } : { opacity: 1, transform: "translate(" + n1(h.x + (sq > 0.05 ? 3 * Math.sin(f * 2.4) : 0)) + " " + n1(y + 54 * sq) + ") rotate(" + n1(z > 0 ? -4 * z : 0) + ") scale(" + n2(1 + 0.1 * sq) + " " + n2(1 - sq) + ")" }, t);
      show(ht, f, t, put);
      put(hs, { fill: st[1] === "off" ? "#241C40" : st[1] === "dead" ? "#0F0B1E" : st[1] === "code" ? "#8DF5B4" : "#FF9CD6" }, t);
      ht.forEach(function(q) {
        if (q.n.dots) q.n.dots.forEach(function(c, m) {
          put(c, { r: n1(9 + 7 * Math.max(0, Math.sin(f / 4 - m * 1.1))) }, t);
        });
      });
    });
  });
  S.registerProp("ch2_focus/rk_front", function(s, k) {
    var o = k.body, F = s.floor;
    function card(g, t) {
      el("rect", { x: -36, y: -46, width: 72, height: 92, rx: 10, fill: "#FFF6FB", stroke: INK, "stroke-width": 9 }, g);
      if (t) txt(g, t, 0, 20, 56, "#C2286B");
    }
    var rm = s.rooms.map(function(r) {
      var g = el("g", {}, o), rod = el("path", { d: "", stroke: INK, "stroke-width": 34 }, g), rb = el("path", { d: "", stroke: "#8B93B8", "stroke-width": 16 }, g), vd = el("rect", { x: r.x - X0, y: F - TOP - 10, width: 2 * X0, height: 10, fill: "#1A1024" }, g), p = el("g", {}, g), m;
      g.insertBefore(vd, rod);
      for (m = 0; m < 5; m++) el("rect", { x: -160 + m * 64, y: -34, width: 64, height: 40, rx: 17, fill: "#F7B8C9", stroke: INK, "stroke-width": 8 }, p);
      el("rect", { x: -161, y: -222, width: 322, height: 200, rx: 16, fill: "#17223F", stroke: INK, "stroke-width": 13 }, p);
      el("path", { d: "M-152 -36H152", stroke: "#FF7A68", "stroke-width": 20, "stroke-dasharray": "34 24" }, p);
      txt(p, r.name, 0, -166, r.name.length > 5 ? 54 : 62, r.c);
      var ic = el("g", { transform: "translate(-84 -92)" }, p);
      el("path", { d: "M-17 -8V-24A17 17 0 0 1 17 -24V-8", stroke: "#F4F1FA", "stroke-width": 10, fill: "none" }, ic);
      el("rect", { x: -30, y: -10, width: 60, height: 44, rx: 9, fill: "#F4F1FA" }, ic);
      var mi = states(p, s.mini, function(q) {
        return txt(p, q[1], -84, -72, 52, "#FF9C8C");
      });
      var c = states(p, r.cnt, function(q) {
        var a = el("g", {}, p);
        txt(a, q[1] + "/5", 0, 0, 90, r.c);
        return a;
      });
      return { rod, rb, vd, p, ic, mi, c, r };
    });
    s.rooms.map(function(r) {
      return r.x;
    }).concat([s.rooms[2].x + 345]).forEach(function(x) {
      el("rect", { x: x - 345 / 2 - 14, y: F - TOP - 30, width: 28, height: TOP + 60, fill: "#5C3A63", stroke: INK, "stroke-width": 9 }, o);
    });
    el("rect", { x: -40, y: F - TOP - 44, width: 1160, height: 42, rx: 10, fill: "#5C3A63", stroke: INK, "stroke-width": 10 }, o);
    el("rect", { x: -40, y: F + 6, width: 1160, height: 96, rx: 12, fill: "#5C3A63", stroke: INK, "stroke-width": 12 }, o);
    el("path", { d: "M-26 " + (F + 28) + "H1106", stroke: "#8A6BA8", "stroke-width": 14 }, o);
    el("path", { d: "M-1100 " + (F + 102) + "H2200V" + (F + 1500) + "H-1100Z", fill: "#241529" }, o);
    var P = s.paper, pg = el("g", {}, o);
    el("rect", { x: -52, y: -64, width: 104, height: 128, rx: 7, fill: "#FBFAF2", stroke: INK, "stroke-width": 8 }, pg);
    var rw = P.rows.map(function(q, i) {
      var y = -42 + i * 21;
      return { gl: el("rect", { x: -46, y: y - 10, width: 92, height: 20, rx: 5, fill: "#D4F25A", opacity: 0 }, pg), a: el("path", { d: "M-38 " + y + "H22", stroke: "#33408A", "stroke-width": 8, "stroke-dasharray": "60 100", "stroke-dashoffset": 60 }, pg), b: el("path", { d: "M28 " + y + "l5 6l9 -13", stroke: "#1FA35B", "stroke-width": 6, fill: "none", opacity: 0 }, pg), q };
    });
    var pn = el("g", {}, o);
    el("path", { d: "M0 0L18 -8H74V8H18Z", fill: "#FF8FB4", stroke: INK, "stroke-width": 7, "stroke-linejoin": "round" }, pn);
    el("path", { d: "M0 0L18 -8V8Z", fill: "#F3E3D3", stroke: INK, "stroke-width": 6 }, pn);
    var cd = s.cards.map(function(q) {
      var g = el("g", { opacity: 0 }, o);
      card(g, q.t);
      return { g, q };
    }), dk = el("g", { opacity: 0 }, o);
    [[10, 6], [5, 3], [0, 0]].forEach(function(q) {
      var g = el("g", { transform: "translate(" + q[0] + " " + q[1] + ")" }, dk);
      card(g, "");
    });
    var pf = s.puffs.map(function(q) {
      var g = el("g", { opacity: 0 }, o), c = [], m;
      for (m = 0; m < 9; m++) c.push(el("circle", { fill: "#F2DCE0", r: 1 }, g));
      return { g, c, q };
    }), cf = [];
    s.bits.forEach(function(q, a) {
      for (var m = 0; m < 18; m++) cf.push({ n: el("rect", { x: -9, y: -14, width: 18, height: 28, rx: 4, fill: ["#D4F25A", "#2EE6D6", "#FF9CC8", "#F4F1FA"][m % 4], opacity: 0 }, o), q, m: m + a * 3 });
    });
    var sp = s.sparks.map(function(q) {
      var g = el("g", { opacity: 0 }, o), c = [], m;
      for (m = 0; m < 8; m++) c.push(el("path", { d: "", stroke: m % 2 ? "#FFF" : "#FF9CD6", "stroke-width": 9, "stroke-linecap": "round" }, g));
      return { g, c, q };
    });
    bake(function(f, t, put) {
      var h = key(s.ceil, f, 1), y = F - h;
      rm.forEach(function(r) {
        put(r.p, { transform: "translate(" + r.r.x + " " + n1(y) + ")" }, t);
        var d = "M" + (r.r.x - 70) + " " + (F - TOP) + "V" + n1(y - 216) + "M" + (r.r.x + 70) + " " + (F - TOP) + "V" + n1(y - 216);
        put(r.rod, { d }, t);
        put(r.rb, { d }, t);
        put(r.vd, { height: n1(Math.max(1, TOP + 10 - h - 200)) }, t);
        put(r.ic, { opacity: f < s.from ? 1 : 0 }, t);
        show(r.mi, f, t, put);
        r.c.forEach(function(q) {
          var on = f >= q.a && f < q.b;
          put(q.n, on ? { opacity: 1, transform: "translate(74 -64) scale(" + n2(q.a < 2 ? 1 : 1 + 0.14 * Math.max(0, 1 - (f - q.a) / 8)) + ")" } : { opacity: 0 }, t);
        });
      });
      put(pg, { opacity: n2(key(P.k, f, 6)), transform: "translate(" + n1(key(P.k, f, 1)) + " " + n1(key(P.k, f, 2)) + ") rotate(" + n1(key(P.k, f, 3)) + ") scale(" + n2(key(P.k, f, 4)) + " " + n2(key(P.k, f, 5)) + ")" }, t);
      rw.forEach(function(r, i) {
        var u = Math.max(0, Math.min(1, (f - r.q[0]) / (r.q[1] - r.q[0])));
        put(r.a, { "stroke-dashoffset": n1(60 - 60 * u) }, t);
        put(r.b, { opacity: f >= r.q[2] ? 1 : 0 }, t);
        var g = 0;
        P.glow.forEach(function(w) {
          if (w[0] === i && f >= w[1]) g = 1;
        });
        put(r.gl, { opacity: g }, t);
      });
      put(pn, { opacity: key(s.pencil, f, 4) > 0.5 ? 1 : 0, transform: "translate(" + n1(key(s.pencil, f, 1)) + " " + n1(key(s.pencil, f, 2)) + ") rotate(" + n1(key(s.pencil, f, 3)) + ")" }, t);
      put(dk, { opacity: key(s.deck, f, 3) > 0.5 ? 1 : 0, transform: "translate(" + n1(key(s.deck, f, 1)) + " " + n1(key(s.deck, f, 2)) + ") rotate(-8) scale(.8)" }, t);
      cd.forEach(function(c) {
        var q = c.q.k;
        put(c.g, f < q[0][0] ? { opacity: 0 } : { opacity: 1, transform: "translate(" + n1(key(q, f, 1)) + " " + n1(key(q, f, 2)) + ") rotate(" + n1(key(q, f, 3)) + ") scale(" + n2(key(q, f, 4)) + ")" }, t);
      });
      pf.forEach(function(d) {
        var q = d.q, u = (f - q[0]) / 22;
        if (u < 0 || u > 1) {
          put(d.g, { opacity: 0 }, t);
          return;
        }
        put(d.g, { opacity: n2(0.9 * (1 - u) * Math.min(1, u * 5)) }, t);
        d.c.forEach(function(c, m) {
          var a = m * 0.698 + q[0], e = 1 - (1 - u) * (1 - u);
          put(c, { cx: n1(q[1] + Math.cos(a) * 70 * e * q[3]), cy: n1(q[2] - Math.abs(Math.sin(a)) * 50 * e * q[3] + 22 * u), r: n1((8 + 16 * e) * q[3] * (0.7 + m % 3 * 0.22)) }, t);
        });
      });
      sp.forEach(function(d) {
        var q = d.q, u = (f - q[0]) / 12;
        if (u < 0 || u > 1) {
          put(d.g, { opacity: 0 }, t);
          return;
        }
        put(d.g, { opacity: n2(1 - u * 0.6) }, t);
        d.c.forEach(function(c, m) {
          var a = m * 0.785 + 0.3, r0 = 40 + 120 * u, r1 = 70 + 170 * Math.sqrt(u);
          put(c, { d: "M" + n1(q[1] + Math.cos(a) * r0) + " " + n1(q[2] + Math.sin(a) * r0) + "L" + n1(q[1] + Math.cos(a) * r1) + " " + n1(q[2] + Math.sin(a) * r1) }, t);
        });
      });
      cf.forEach(function(c) {
        var u = (f - c.q[0]) / 30, a = c.m * 2.4, v = 260 + c.m * 53 % 260;
        put(c.n, u < 0 || u > 1.6 ? { opacity: 0 } : { opacity: n2(Math.min(1, 3 * (1.6 - u))), transform: "translate(" + n1(c.q[1] + Math.cos(a) * v * (1 - Math.exp(-2.2 * u))) + " " + n1(c.q[2] + (Math.sin(a) * v - 180) * (1 - Math.exp(-2.2 * u)) + 260 * u * u) + ") rotate(" + n1(c.m * 40 + f * 9) + ")" }, t);
      });
    });
  });
})(typeof window !== "undefined" ? window : globalThis);
