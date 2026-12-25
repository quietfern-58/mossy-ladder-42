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
  function hang(y, d) {
    return "M70 " + n1(y - 165) + "Q540 " + n1(y - 165 + 2 * (165 + d)) + " 1010 " + n1(y - 165);
  }
  function band(y, a, b) {
    return hang(y, a) + "Q540 " + n1(y - 165 + 2 * (165 + b)) + " 70 " + n1(y - 165) + "Z";
  }
  function thin(q, f) {
    var a = q.flip ? (f - q.flip) / 18 : -1;
    return a <= 0 || a >= 1 ? 1 : Math.max(0.12, 1 - Math.sin(a * Math.PI) * 1.15);
  }
  function plate(o, q) {
    var p = el("g", {}, o);
    el("path", { d: "M300 -30V14M780 -30V14", stroke: INK, "stroke-width": 13 }, p);
    el("rect", { x: 176, y: 0, width: 728, height: 98, rx: 18, fill: "#17223F", stroke: INK, "stroke-width": 12 }, p);
    var nm = txt(p, q.name, 356, q.name.length > 5 ? 68 : 74, q.name.length > 5 ? 56 : 72, q.c), af = states(p, [[0, 0]].concat(q.after || []), function(v) {
      return v[1] < 0 ? txt(p, "OUT", 712, 77, 78, "#FF8A7E") : txt(p, v[1] + "/300", 712, 73, 68, v[1] ? "#F4F1FA" : "#5E6A92");
    }), gw = el("rect", { x: 530, y: -14, width: 366, height: 126, rx: 28, fill: q.c, opacity: 0 }, p);
    return { q, p, nm, af, gw };
  }
  function plated(h, f, t, put) {
    var q = h.q;
    put(h.p, { transform: "translate(0 " + n1(q.y + 34 + key(q.sag, f, 1) * 0.85) + ")" }, t);
    show(h.af, f, t, put);
    put(h.nm, { opacity: q.fall && f > q.fall + 16 && !(q.after.length && f >= q.after[0][0]) ? 0.5 : 1 }, t);
    put(h.gw, { opacity: q.glow && f >= q.glow ? n2(0.5 + 0.25 * Math.sin(f / 5)) : 0 }, t);
  }
  S.registerProp("ch2_focus/hm_world", function(s, k) {
    var o = k.body, i, big = { x: -700, y: -900, width: 2500, height: 3700 }, dg = el("linearGradient", { id: "hmA", x1: 0, y1: 0, x2: 0, y2: 1 }, o), ng = el("linearGradient", { id: "hmB", x1: 0, y1: 0, x2: 0, y2: 1 }, o);
    [[0, "#5FC3E8"], [0.6, "#BFEFF2"], [1, "#D8F6E4"]].forEach(function(q) {
      el("stop", { offset: q[0], "stop-color": q[1] }, dg);
    });
    [[0, "#151A4A"], [0.6, "#2C3A7A"], [1, "#35508A"]].forEach(function(q) {
      el("stop", { offset: q[0], "stop-color": q[1] }, ng);
    });
    el("rect", Object.assign({ fill: "url(#hmA)" }, big), o);
    var nt = el("rect", Object.assign({ fill: "url(#hmB)", opacity: 0 }, big), o), st = el("g", { opacity: 0 }, o);
    for (i = 0; i < 46; i++) el("circle", { cx: 60 + i * 397 % 980, cy: 330 + i * 263 % 1150, r: 3 + i % 4, fill: "#EDF0FF", opacity: 0.5 + 0.12 * (i % 4) }, st);
    el("circle", { cx: 210, cy: 960, r: 66, fill: "#EDF0FF" }, st);
    el("circle", { cx: 238, cy: 942, r: 56, fill: "#25306B" }, st);
    var fr = el("g", {}, o);
    for (i = 0; i < 9; i++) {
      var x = -120 + i * 165, h = 380 + i * 137 % 260;
      el("path", { d: "M" + x + " 1760V" + (1760 - h), stroke: "#7FBF9A", "stroke-width": 44 }, fr);
      el("circle", { cx: x, cy: 1760 - h, r: 120 + i * 31 % 50, fill: "#9AD6A8" }, fr);
    }
    var fd = el("g", { opacity: 0 }, o);
    for (i = 0; i < 9; i++) {
      x = -120 + i * 165;
      h = 380 + i * 137 % 260;
      el("path", { d: "M" + x + " 1760V" + (1760 - h), stroke: "#2B4A78", "stroke-width": 44 }, fd);
      el("circle", { cx: x, cy: 1760 - h, r: 120 + i * 31 % 50, fill: "#31558A" }, fd);
    }
    var G = s.ground;
    el("rect", { x: -700, y: G, width: 2500, height: 1200, fill: "#3E8F5B", stroke: INK, "stroke-width": 13 }, o);
    el("path", { d: "M-700 " + (G + 24) + "H1800", stroke: "#74C482", "stroke-width": 24 }, o);
    for (i = 0; i < 9; i++) el("path", { d: "M" + (40 + i * 128) + " " + (G + 110 + i * 47 % 60) + "l-14 -34m14 34l2 -44m-2 44l18 -32", stroke: "#2F7549", "stroke-width": 9, fill: "none", "stroke-linecap": "round" }, o);
    [[-122, 1], [1202, -1]].forEach(function(q) {
      var a = q[0], d = q[1];
      el("path", { d: "M" + (a - d * 160) + " " + (G + 30) + "L" + (a + d * 185) + " " + (G + 30) + "Q" + (a + d * 120) + " " + (G - 60) + " " + (a + d * 118) + " " + (G - 220) + "V-500H" + (a - d * 160) + "Z", fill: "#7A5148", stroke: INK, "stroke-width": 14, "stroke-linejoin": "round" }, o);
      for (i = 0; i < 7; i++) el("path", { d: "M" + (a + d * (40 + i * 37 % 60)) + " " + (330 + i * 200) + "q" + d * 14 + " 50 0 96", stroke: "#5C3A36", "stroke-width": 11, fill: "none", "stroke-linecap": "round" }, o);
    });
    for (i = 0; i < 11; i++) el("circle", { cx: -80 + i * 124, cy: -20 + i * 53 % 46, r: 104, fill: i % 2 ? "#3FA266" : "#4DB573", stroke: INK, "stroke-width": 11 }, o);
    el("rect", { x: -700, y: -900, width: 2500, height: 880, fill: "#3FA266" }, o);
    el("path", { d: "M250 -26V44M830 -26V44", stroke: INK, "stroke-width": 22 }, o);
    var bd = el("g", { transform: "translate(0 -36)" }, o);
    el("rect", { x: 166, y: 66, width: 748, height: 236, rx: 26, fill: "#17223F", stroke: INK, "stroke-width": 16 }, bd);
    var A = el("g", {}, bd), W = el("g", { opacity: 0 }, bd);
    el("rect", { x: 572, y: 88, width: 320, height: 192, rx: 16, fill: "#FF6A5E", stroke: INK, "stroke-width": 10 }, A);
    txt(A, "QUIZ", 732, 172, 84, "#FFF6EF");
    txt(A, "DAY 7", 732, 260, 84, "#FFF6EF");
    el("path", { d: "M524 150l30 34l-30 34", stroke: "#F4F1FA", "stroke-width": 15, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, A);
    el("rect", { x: 188, y: 88, width: 320, height: 192, rx: 16, fill: "#FBFAF2", stroke: INK, "stroke-width": 10 }, A);
    var dn = states(A, s.day, function(q) {
      return txt(A, "DAY " + q[1], 348, 220, 96, "#17223F");
    });
    el("path", { d: "M244 72v36M452 72v36", stroke: "#8B93B8", "stroke-width": 16, "stroke-linecap": "round" }, A);
    var tl = s.day.slice(1).map(function(q, m) {
      var g = el("g", { opacity: 0 }, o);
      el("rect", { x: -160, y: 0, width: 320, height: 192, rx: 16, fill: "#FBFAF2", stroke: INK, "stroke-width": 10 }, g);
      txt(g, "DAY " + s.day[m][1], 0, 132, 96, "#17223F");
      return { g, f: q[0] };
    });
    txt(W, "1ST: ARI", 540, 232, 138, "#2EE6D6");
    var w = s.owl, og = el("g", { transform: "translate(" + w.x + " " + w.y + ") scale(1.12)" }, o);
    el("path", { d: "M150 24Q40 40 -96 26", stroke: INK, "stroke-width": 44, fill: "none", "stroke-linecap": "round" }, og);
    el("path", { d: "M150 24Q40 40 -96 26", stroke: "#7A5148", "stroke-width": 24, fill: "none", "stroke-linecap": "round" }, og);
    var gl = [150, 100, 62].map(function(r) {
      return el("circle", { cx: -30, cy: -34, r, fill: "#C9FFF6", opacity: 0 }, og);
    }), ow = el("g", {}, og);
    el("path", { d: "M-46 0V-74L-56 -116L-22 -98Q0 -106 22 -98L56 -116L46 -74V0Z", fill: "#8E7AA8", stroke: INK, "stroke-width": 10, "stroke-linejoin": "round" }, ow);
    el("path", { d: "M-24 0V-34Q0 -58 24 -34V0Z", fill: "#C9BBD9" }, ow);
    [-21, 21].forEach(function(x2) {
      el("circle", { cx: x2, cy: -72, r: 21, fill: "#FFF", stroke: INK, "stroke-width": 7 }, ow);
    });
    var ey = [-21, 21].map(function(x2) {
      return el("circle", { cx: x2, cy: -72, r: 9, fill: INK }, ow);
    });
    el("path", { d: "M-8 -56H8L0 -42Z", fill: "#FF9C6E", stroke: INK, "stroke-width": 5 }, ow);
    var kyy = el("g", { opacity: 0 }, og);
    el("circle", { cx: 0, cy: -20, r: 20, fill: "none", stroke: INK, "stroke-width": 21 }, kyy);
    el("path", { d: "M0 0V50M0 26H20M0 46H20", stroke: INK, "stroke-width": 21, "stroke-linecap": "round" }, kyy);
    el("circle", { cx: 0, cy: -20, r: 20, fill: "none", stroke: "#E9FFFB", "stroke-width": 10 }, kyy);
    el("path", { d: "M0 0V50M0 26H20M0 46H20", stroke: "#E9FFFB", "stroke-width": 10, "stroke-linecap": "round" }, kyy);
    var wg = el("path", { d: "M-46 -66Q-82 -30 -50 4Q-30 -20 -34 -62Z", fill: "#6F5D8B", stroke: INK, "stroke-width": 9, "stroke-linejoin": "round" }, og);
    el("path", { d: "M-84 -10H84Q74 40 0 40Q-74 40 -84 -10Z", fill: "#9C7460", stroke: INK, "stroke-width": 10, "stroke-linejoin": "round" }, og);
    el("path", { d: "M-70 8L-20 30M-30 0L34 32M20 0L62 18M70 4L20 34M30 4L-40 30", stroke: "#6B4A40", "stroke-width": 7 }, og);
    var L = s.lamp, lg = el("g", { transform: "translate(" + L.x + " " + L.y + ")" }, o), lh = [190, 120].map(function(r) {
      return el("circle", { cx: 0, cy: 0, r, fill: "#F4FFE6", opacity: 0 }, lg);
    });
    el("path", { d: "M0 -40V-150H-190", stroke: INK, "stroke-width": 12, fill: "none" }, lg);
    el("path", { d: "M-34 -34Q0 -84 34 -34Z", fill: "#5B4A78", stroke: INK, "stroke-width": 9 }, lg);
    var lb = el("rect", { x: -28, y: -34, width: 56, height: 72, rx: 14, fill: "#6C6590", stroke: INK, "stroke-width": 10 }, lg);
    var hm = s.lanes.map(function(q) {
      var g = el("g", {}, o);
      return { q, r: el("path", { stroke: INK, "stroke-width": 15, fill: "none" }, g), b: el("path", { fill: q.c2, stroke: INK, "stroke-width": 11 }, g) };
    });
    var dk = el("rect", Object.assign({ fill: "#101645", opacity: 0 }, big), o), pt = s.lanes.map(function(q) {
      return plate(o, q);
    });
    bake(function(f, t, put) {
      var n = key(s.night, f, 1);
      put(nt, { opacity: n2(n) }, t);
      put(st, { opacity: n2(Math.max(0, n * 1.6 - 0.6)) }, t);
      put(fd, { opacity: n2(n) }, t);
      put(dk, { opacity: n2(0.3 * n) }, t);
      show(dn, f, t, put);
      put(A, { opacity: f < s.win ? 1 : 0 }, t);
      put(W, { opacity: f >= s.win ? 1 : 0, transform: "translate(540 184) scale(" + n2(1 + 0.35 * Math.max(0, 1 - (f - s.win) / 8) * (f >= s.win ? 1 : 0)) + ") translate(-540 -184)" }, t);
      tl.forEach(function(q) {
        var a = f - q.f;
        put(q.g, a < 0 || a > 26 ? { opacity: 0 } : { opacity: 1, transform: "translate(" + n1(348 - a * 9) + " " + n1(52 - 5 * a + 1.5 * a * a) + ") rotate(" + n1(-3.4 * a) + ") scale(" + n2(1 - 0.03 * a) + ")" }, t);
      });
      var u = Math.max(0, Math.min(1, (f - w.lift) / 8)), dx = key(w.look, f, 1), dy = key(w.look, f, 2), bl = f % 97 < 4 ? 0.15 : 1;
      ey.forEach(function(e, m) {
        put(e, { cx: n1((m ? 21 : -21) + dx), cy: n1(-72 + dy), r: n1(9 * bl) }, t);
      });
      put(wg, { transform: "translate(-44 -62) rotate(" + n1(118 * u) + ") translate(44 62)" }, t);
      put(kyy, { opacity: u > 0.2 ? 1 : 0, transform: "translate(-86 " + n1(-40 - 14 * u + 4 * Math.sin(f / 5)) + ") rotate(" + n1(-20 + 8 * Math.sin(f / 6)) + ") scale(1.1)" }, t);
      gl.forEach(function(c, m) {
        put(c, { cx: -80, opacity: n2(u * (0.14 + 0.1 * m) * (1 + 0.3 * Math.sin(f / 5))) }, t);
      });
      put(ow, { transform: "translate(0 " + n1(2.5 * Math.sin(f / 14)) + ")" }, t);
      var l = key(L.on, f, 1);
      lh.forEach(function(c, m) {
        put(c, { opacity: n2(l * (0.1 + 0.1 * m)) }, t);
      });
      put(lb, { fill: l > 0.5 ? "#FBFFF0" : "#6C6590" }, t);
      pt.forEach(function(h2) {
        plated(h2, f, t, put);
      });
      hm.forEach(function(h2) {
        var y = h2.q.y + key(h2.q.sag, f, 1) * 0.5, d = key(h2.q.sag, f, 1) * 0.5;
        var c = thin(h2.q, f);
        put(h2.b, { d: band(y, 30 * c + d, -62 * c + d) }, t);
        put(h2.r, { d: "M-40 " + (h2.q.y - 212) + "L70 " + n1(y - 165) + "M1120 " + (h2.q.y - 212) + "L1010 " + n1(y - 165) }, t);
      });
    });
  });
  S.registerProp("ch2_focus/hm_front", function(s, k) {
    var o = k.body, i;
    var hm = s.lanes.map(function(q) {
      var g2 = el("g", {}, o), b = el("path", { fill: q.c, stroke: INK, "stroke-width": 12, "stroke-linejoin": "round" }, g2), z = el("path", { stroke: q.c2, "stroke-width": 9, fill: "none", "stroke-dasharray": "34 22" }, g2), n = el("g", {}, o);
      el("rect", { x: -166, y: -38, width: 332, height: 76, rx: 12, fill: "#FBFAF2", stroke: INK, "stroke-width": 9 }, n);
      var c = states(n, q.cnt, function(v) {
        return txt(n, v[1] + "/300", 0, 25, 70, "#17223F");
      });
      return { q, b, z, n, c };
    });
    function page(g2) {
      el("rect", { x: -40, y: -52, width: 80, height: 104, rx: 5, fill: "#FBFAF2", stroke: INK, "stroke-width": 7 }, g2);
      el("path", { d: "M-24 -26H24M-24 -6H24M-24 14H10", stroke: "#8B93B8", "stroke-width": 7 }, g2);
    }
    var bk = s.books.map(function(q) {
      var g2 = el("g", {}, o), a = el("g", {}, g2), b = el("g", {}, g2);
      el("rect", { x: -66, y: -44, width: 132, height: 88, rx: 9, fill: q.c, stroke: INK, "stroke-width": 10 }, a);
      el("path", { d: "M-54 30H60", stroke: "#FBFAF2", "stroke-width": 13 }, a);
      el("circle", { cx: -22, cy: -10, r: 12, fill: "none", stroke: "#FBFAF2", "stroke-width": 8 }, a);
      el("path", { d: "M-10 -10H32M18 -8V6M30 -8V6", stroke: "#FBFAF2", "stroke-width": 8, "stroke-linecap": "round" }, a);
      el("path", { d: "M0 48L-98 36V-54L0 -40L98 -54V36Z", fill: q.c, stroke: INK, "stroke-width": 10, "stroke-linejoin": "round" }, b);
      var pg = el("g", {}, b);
      el("path", { d: "M0 34Q-44 14 -86 24V-60Q-44 -68 0 -48Q44 -68 86 -60V24Q44 14 0 34Z", fill: "#FBFAF2", stroke: INK, "stroke-width": 7, "stroke-linejoin": "round" }, pg);
      el("path", { d: "M0 -46V32M-70 -42Q-44 -48 -18 -38M-70 -20Q-44 -26 -18 -16M-70 2Q-44 -4 -18 6M18 -38Q44 -48 70 -42M18 -16Q44 -26 70 -20M18 6Q44 -4 70 2", stroke: "#8B93B8", "stroke-width": 6, fill: "none" }, pg);
      var fl = el("path", { d: "", fill: "#FFF", stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, b), rb = el("path", { d: "M8 -48V52l8 -9l8 9V-50Z", fill: "#2EE6D6", stroke: INK, "stroke-width": 5, opacity: q.ribbon ? 1 : 0 }, b);
      return { g: g2, a, b, pg, fl, q };
    });
    var ph = s.phones.map(function(q) {
      var g2 = el("g", {}, o);
      el("rect", { x: -34, y: -56, width: 68, height: 112, rx: 13, fill: "#1A1430", stroke: INK, "stroke-width": 9 }, g2);
      var sc = el("rect", { x: -25, y: -45, width: 50, height: 90, rx: 6, fill: "#FF5C78" }, g2), v = el("g", { opacity: q.bar ? 1 : 0 }, g2), h = el("path", { d: "M0 16C-26 -4 -16 -24 0 -12C16 -24 26 -4 0 16Z", fill: "#FFF", opacity: q.bar ? 0 : 1 }, g2);
      el("path", { d: "M-11 -22L15 -6L-11 10Z", fill: "#FFF" }, v);
      el("path", { d: "M-18 30H18", stroke: "#7A2338", "stroke-width": 9 }, v);
      var br = el("path", { d: "M-18 30H-18", stroke: "#FFF", "stroke-width": 9 }, v);
      return { g: g2, sc, br, h, q };
    });
    var F = s.feed, fc = [];
    for (i = 0; i < 9; i++) {
      var g = el("g", { opacity: 0 }, o);
      el("rect", { x: -58, y: -46, width: 116, height: 92, rx: 16, fill: ["#FF5C78", "#7FB8FF", "#C38BFF"][i % 3], stroke: INK, "stroke-width": 9 }, g);
      el("path", { d: i % 2 ? "M-14 -22L22 0L-14 22Z" : "M0 24C-38 -6 -22 -36 0 -16C22 -36 38 -6 0 24Z", fill: "#FFF" }, g);
      fc.push(g);
    }
    var lv = s.leaves.map(function(q) {
      var g2 = el("g", { opacity: 0 }, o);
      page(g2);
      return { g: g2, q };
    });
    var pop = s.pop.map(function(q) {
      var g2 = el("g", {}, o);
      el("path", { d: "M270 -900V80M810 -900V80", stroke: INK, "stroke-width": 15 }, g2);
      el("rect", { x: 150, y: 52, width: 780, height: 268, rx: 30, fill: "#FF6A5E", stroke: INK, "stroke-width": 17 }, g2);
      el("rect", { x: 170, y: 72, width: 740, height: 228, rx: 18, fill: "#FBFAF2", stroke: INK, "stroke-width": 8 }, g2);
      var tx = states(g2, q.s, function(v) {
        var a = el("g", {}, g2);
        if (v[2]) {
          txt(a, v[1], 540, 174, 98, "#17223F");
          txt(a, v[2], 540, 278, 98, "#E2382F");
        } else txt(a, v[1], 540, 226, 122, "#E2382F");
        return a;
      });
      return { g: g2, q, t: tx };
    });
    var sy = s.says.map(function(q) {
      var g2 = el("g", { opacity: 0 }, o), w = q[4].length * 41 + 52;
      if (q[6]) g2.setAttribute("data-l", 1);
      el("path", { transform: q[6] ? "translate(" + w + " 0) scale(-1 1)" : "", d: "M28 -62H" + (w - 28) + "Q" + w + " -62 " + w + " -34V34Q" + w + " 62 " + (w - 28) + " 62H28Q0 62 0 34V20L-52 34L0 -12V-34Q0 -62 28 -62Z", fill: "#F4F1FA", stroke: INK, "stroke-width": 11, "stroke-linejoin": "round" }, g2);
      txt(g2, q[4], w / 2, 22, 62, q[5] || "#17223F");
      return { g: g2, q };
    });
    var pf = s.puffs.map(function(q) {
      var g2 = el("g", { opacity: 0 }, o), c = [], m;
      for (m = 0; m < 9; m++) c.push(el("circle", { fill: "#F1FBEF", r: 1 }, g2));
      return { g: g2, c, q };
    }), cf = [];
    s.bits.forEach(function(q, a) {
      for (var m = 0; m < 20; m++) cf.push({ n: el("rect", { x: -10, y: -15, width: 20, height: 30, rx: 4, fill: ["#D4F25A", "#2EE6D6", "#FF6A5E", "#F4F1FA"][m % 4], opacity: 0 }, o), q, m: m + a * 3 });
    });
    bake(function(f, t, put) {
      hm.forEach(function(h) {
        var q = h.q, sg = key(q.sag, f, 1), y = q.y + sg * 0.5, d = sg * 0.5;
        var cc = thin(q, f);
        put(h.b, { d: band(y, 32 * cc + d, -20 * cc + d) }, t);
        put(h.z, { d: hang(y, 14 + d) }, t);
        var py = q.y + 34 + sg * 0.85;
        show(h.c, f, t, put);
        var last = 99;
        q.cnt.forEach(function(v) {
          if (f >= v[0]) last = f - v[0];
        });
        if (f < 4) last = 99;
        var z = q.fall ? f - q.fall : -1, nx = 712, ny = py + 49, r = 0;
        if (z >= 0 && z < 14) {
          r = 62 * Math.sin(Math.min(1, z / 7) * 1.57) + 7 * Math.sin(z);
          nx += -150 + 150 * Math.cos(r / 57.3);
          ny += 150 * Math.sin(r / 57.3);
        } else if (z >= 14) {
          var e = z - 14, y0 = ny + 132;
          nx = 632 + q.drift * Math.min(e, 22);
          ny = Math.min(q.rest, y0 + 1.35 * e * e);
          r = ny < q.rest ? 62 + 9 * e : 4;
        }
        put(h.n, { transform: "translate(" + n1(nx) + " " + n1(ny) + ") rotate(" + n1(r) + ") scale(" + n2(1 + (z < 0 ? 0.12 * Math.max(0, 1 - last / 6) : 0)) + ")" }, t);
      });
      bk.forEach(function(b) {
        var q = b.q, op = key(q.k, f, 4);
        put(b.g, { transform: "translate(" + n1(key(q.k, f, 1)) + " " + n1(key(q.k, f, 2)) + ") rotate(" + n1(key(q.k, f, 3)) + ")" }, t);
        put(b.a, { opacity: op < 0.3 ? 1 : 0 }, t);
        put(b.b, { opacity: op < 0.3 ? 0 : 1, transform: "scale(" + n2(0.4 + 0.6 * op) + " 1)" }, t);
        put(b.pg, { opacity: q.empty && f >= q.empty ? 0 : 1 }, t);
        var ph0 = -1;
        q.flip.forEach(function(w) {
          if (f >= w[0] && f < w[1]) ph0 = (f - w[0]) % w[2] / w[2];
        });
        if (ph0 < 0) put(b.fl, { opacity: 0 }, t);
        else {
          var a = Math.PI * (ph0 + 0.5 / 8), x = 84 * Math.cos(a), up = 46 * Math.sin(a);
          put(b.fl, { opacity: 1, d: "M0 32L" + n1(x) + " " + n1(22 - up) + "V" + n1(-60 - up) + "L0 -48Z" }, t);
        }
      });
      ph.forEach(function(p) {
        var q = p.q, on = key(q.k, f, 4);
        put(p.g, { transform: "translate(" + n1(key(q.k, f, 1)) + " " + n1(key(q.k, f, 2)) + ") rotate(" + n1(key(q.k, f, 3)) + ")" }, t);
        put(p.sc, { fill: on > 0.5 ? "#FF5C78" : "#352C55" }, t);
        put(p.h, q.bar ? { opacity: 0 } : { opacity: on > 0.5 ? 1 : 0 }, t);
        if (q.bar) {
          var u = 0;
          q.bar.forEach(function(w) {
            if (f >= w[0]) u = Math.min(1, (f - w[0]) / (w[1] - w[0]));
          });
          put(p.br, { d: "M-18 30H" + n1(-18 + 36 * u) }, t);
        }
      });
      fc.forEach(function(g2, m) {
        var P = 54, a = f - F.f0 - m * 6;
        if (a < 0 || f > F.f1) {
          put(g2, { opacity: 0 }, t);
          return;
        }
        var u = a % P / P, x = key(F.k, f, 1), y = key(F.k, f, 2);
        put(g2, { opacity: n2(Math.min(1, u * 6) * Math.min(1, (1 - u) * 5) * Math.min(1, (F.f1 - f) / 5)), transform: "translate(" + n1(x + 60 + (110 + 90 * (m % 3)) * u + 26 * Math.sin(u * 6 + m)) + " " + n1(y - 40 - 330 * u) + ") rotate(" + n1(10 * Math.sin(u * 5 + m)) + ") scale(" + n2(0.35 + 0.75 * u) + ")" }, t);
      });
      lv.forEach(function(l) {
        var q = l.q, a = f - q[0], m = q[3];
        if (a < 0 || a > 52) {
          put(l.g, { opacity: 0 }, t);
          return;
        }
        var vx = (m % 2 ? 1 : -1) * (8 + m * 37 % 13), vy = -9 - m * 23 % 9;
        put(l.g, { opacity: 1, transform: "translate(" + n1(q[1] + vx * a) + " " + n1(q[2] + vy * a + 0.62 * a * a) + ") rotate(" + n1((m % 2 ? 1 : -1) * 11 * a) + ") scale(.8)" }, t);
      });
      pop.forEach(function(p) {
        var q = p.q, a = f - q.f0, b = f - q.f1, y = a < 0 ? -700 : a < 7 ? -560 * (1 - a / 7 * (a / 7)) : 26 * Math.exp(-(a - 7) / 6) * Math.sin((a - 7) * 0.8);
        if (b > 0) y = -7 * b * b * 0.35;
        put(p.g, a < 0 || b > 24 ? { opacity: 0 } : { opacity: 1, transform: "translate(0 " + n1(y - 18) + ")" }, t);
        show(p.t, f, t, put);
      });
      sy.forEach(function(y) {
        var q = y.q, a = f - q[0];
        put(y.g, f >= q[0] && f < q[1] ? { opacity: 1, transform: "translate(" + (q[6] ? n1(q[2] - (q[4].length * 41 + 52) * 0.84 * Math.min(1, 0.5 + a / 8)) : q[2]) + " " + q[3] + ") scale(" + n2((q[6] ? 0.84 : 1) * Math.min(1, 0.5 + a / 8) + (a < 10 && a > 3 ? 0.1 * (1 - (a - 3) / 7) : 0)) + ")" } : { opacity: 0 }, t);
      });
      pf.forEach(function(d) {
        var q = d.q, u = (f - q[0]) / 20;
        if (u < 0 || u > 1) {
          put(d.g, { opacity: 0 }, t);
          return;
        }
        put(d.g, { opacity: n2(0.9 * (1 - u) * Math.min(1, u * 5)) }, t);
        d.c.forEach(function(c, m) {
          var a = m * 0.698 + q[0], e = 1 - (1 - u) * (1 - u);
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
