(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", N = 0, VI = "#7B6CFF";
  function n1(v) {
    return Math.round(v * 10) / 10;
  }
  function n2(v) {
    return Math.round(v * 100) / 100;
  }
  function key(ks, f, j) {
    if (f <= ks[0][0]) return ks[0][j];
    var a = 0, b = ks.length - 1;
    if (f >= ks[b][0]) return ks[b][j];
    while (b - a > 1) {
      var m = a + b >> 1;
      if (ks[m][0] <= f) a = m;
      else b = m;
    }
    var p = ks[a], q = ks[b];
    return p[j] + (q[j] - p[j]) * (f - p[0]) / Math.max(0.01, q[0] - p[0]);
  }
  function step(ks, f, j) {
    var v = ks[0][j || 1];
    ks.forEach(function(q) {
      if (f >= q[0]) v = q[j || 1];
    });
    return v;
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
  function P(g, d, fill, w, stroke) {
    return el("path", { d, fill: fill || "none", stroke: stroke || INK, "stroke-width": w == null ? 9 : w, "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
  }
  var HD = "M0 34C-46 2 -40 -34 -18 -34C-6 -34 0 -24 0 -18C0 -24 6 -34 18 -34C40 -34 46 2 0 34Z";
  function heart(g) {
    el("circle", { r: 66, fill: "#FF9DBD", opacity: 0.3 }, g);
    P(g, HD, "#FF5C8A", 9);
    P(g, "M-22 -14q4 -9 13 -8", null, 7, "#FFE3EE");
    return g;
  }
  function horse(g, c, top, bottom) {
    P(g, "M58 " + top + "V" + bottom, null, 30);
    P(g, "M58 " + top + "V" + bottom, null, 15, "#FBE9F2");
    P(g, "M-112 -92Q-176 -96 -178 -16Q-178 60 -150 122", null, 40);
    P(g, "M-112 -92Q-176 -96 -178 -16Q-178 60 -150 122", null, 22, "#FBF3F7");
    P(g, "M-88 -44L-136 22L-178 74M88 -44L150 8L122 66", null, 44);
    P(g, "M-88 -44L-136 22L-178 74M88 -44L150 8L122 66", null, 25, c);
    P(g, "M-178 74l-10 8M122 66l-6 12", null, 30);
    P(g, "M-122 -84Q-126 -24 -78 -18H70Q112 -18 126 -62L176 -118L206 -102Q240 -92 244 -118Q246 -138 216 -154L184 -196L168 -200L162 -180Q116 -176 78 -118H-70Q-114 -122 -122 -84Z", c, 10);
    P(g, "M166 -190Q104 -190 66 -114Q104 -112 122 -138Q148 -150 166 -190Z", "#FBF3F7", 8);
    el("circle", { cx: 190, cy: -148, r: 7, fill: INK }, g);
    P(g, "M-50 -122Q-4 -96 44 -122L36 -58Q-4 -44 -42 -58Z", "#E4527E", 9);
    P(g, "M-4 -60V-6M-16 -4H12", null, 8);
  }
  var PS = { ride: function(w) {
    return { a: "M56 -212L116 -164L164 -92", b: "M-4 -126L58 -214", l: "M-4 -126L48 -72L0 -2M-4 -126L40 -66L14 0", h: [92, -262 + 4 * w] };
  }, stand: function(w) {
    return { a: "M0 -236L-24 -180L" + n1(-14 + 8 * w) + " -128M0 -236L26 -182L" + n1(18 - 8 * w) + " -128", b: "M0 -146L0 -242", l: "M0 -146L-14 -74L-18 0M0 -146L14 -74L20 0", h: [0 + 5 * w, -290] };
  }, dizzy: function(w) {
    return { a: "M" + n1(12 * w) + " -236L-46 -236L-28 -292M" + n1(12 * w) + " -236L50 -240L30 -296", b: "M0 -146L" + n1(12 * w) + " -242", l: "M0 -146L-24 -74L-34 0M0 -146L22 -74L34 0", h: [22 * w, -290] };
  }, walk: function(w) {
    return { a: "M6 -236L" + n1(-6 - 26 * w) + " -186L" + n1(8 - 40 * w) + " -134M6 -236L" + n1(12 + 26 * w) + " -186L" + n1(26 + 40 * w) + " -138", b: "M0 -146L6 -242", l: "M0 -146L" + n1(10 + 32 * w) + " -74L" + n1(2 + 52 * w) + " 0M0 -146L" + n1(10 - 32 * w) + " -74L" + n1(2 - 52 * w) + " 0", h: [10, -290] };
  }, flop: function(w) {
    return { a: "M0 -236L-56 -262L-92 -218M0 -236L52 -270L94 -236", b: "M0 -146L0 -242", l: "M0 -146L-34 -84L-10 -24M0 -146L40 -88L58 -20", h: [6, -290] };
  }, sit: function(w) {
    return { a: "M-12 -122L30 -96L64 -56M-12 -122L-44 -70L-34 -18", b: "M0 -28L-12 -126", l: "M0 -28L62 -66L104 -4M0 -28L48 -52L80 -2", h: [-2 + 4 * w, -174] };
  } };
  function person(g, c) {
    var o = {}, q = function(k, w, s) {
      return el("path", { d: "", stroke: s, "stroke-width": w, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    };
    o.l1 = q("l", 27, INK);
    o.l2 = q("l", 15, c);
    o.b1 = q("b", 32, INK);
    o.b2 = q("b", 20, c);
    o.a1 = q("a", 25, INK);
    o.a2 = q("a", 13, c);
    o.h = el("circle", { r: 36, fill: c, stroke: INK, "stroke-width": 9 }, g);
    o.g = g;
    o.set = function(name, w, t, put) {
      var p = PS[name](w);
      put(o.l1, { d: p.l }, t);
      put(o.l2, { d: p.l }, t);
      put(o.b1, { d: p.b }, t);
      put(o.b2, { d: p.b }, t);
      put(o.a1, { d: p.a }, t);
      put(o.a2, { d: p.a }, t);
      put(o.h, { cx: n1(p.h[0]), cy: n1(p.h[1]) }, t);
    };
    return o;
  }
  function junoBits(g) {
    P(g, "M66 -286Q26 -290 22 -246Q20 -224 34 -214", null, 24);
    P(g, "M66 -286Q26 -290 22 -246Q20 -224 34 -214", null, 12, "#F2F4DE");
    el("circle", { cx: 104, cy: -262, r: 10, fill: "none", stroke: "#D4F25A", "stroke-width": 7 }, g);
    el("circle", { cx: 122, cy: -262, r: 9, fill: "none", stroke: "#D4F25A", "stroke-width": 7 }, g);
  }
  function half(g, word, c) {
    el("rect", { x: -150, y: -104, width: 300, height: 208, rx: 20, fill: "#1E2A4A", stroke: INK, "stroke-width": 22 }, g);
    el("rect", { x: -150, y: -104, width: 300, height: 208, rx: 20, fill: "#1E2A4A", stroke: "#FBF3F7", "stroke-width": 9 }, g);
    txt(g, word, 0, -42, 50, "#FBF3F7");
  }
  function nums(g, ks, c) {
    return ks.map(function(q, i) {
      return { t: txt(g, q[1], 0, 80, 138, c), a: q[0], b: i + 1 < ks.length ? ks[i + 1][0] : 1e6 };
    });
  }
  function booth(g, up) {
    P(g, "M-190 " + (up || 0) + "V-420H190V" + (up || 0) + "Z", "#F6D3E0", 12);
    P(g, "M-150 -190V-392H150V-190Z", "#5B3F73", 9);
    P(g, "M-214 -190H214V-150H-214Z", "#FBF3F7", 10);
    for (var i = 0; i < 6; i++) P(g, "M" + (-222 + i * 74) + " -420h74l-10 62q-27 26 -54 0Z", i % 2 ? "#FBF3F7" : "#E4527E", 9);
    el("rect", { x: -128, y: up ? -120 : -506, width: 256, height: 78, rx: 14, fill: "#3FAE98", stroke: INK, "stroke-width": 10 }, g);
    txt(g, "TICKETS", 0, up ? -63 : -449, 54, "#fff");
    P(g, "M-104 -194Q-104 -262 -52 -266Q0 -262 0 -194Z", "#8AA6D8", 9);
    el("circle", { cx: -52, cy: -304, r: 44, fill: "#E9E4F2", stroke: INK, "stroke-width": 9 }, g);
    P(g, "M-94 -324Q-88 -368 -48 -366Q-10 -364 -8 -326Z", "#E4527E", 8);
    P(g, "M-76 -312q8 -8 16 0M-46 -312q8 -8 16 0", null, 6);
    el("ellipse", { cx: -52, cy: -284, rx: 13, ry: 16, fill: "#7A2948", stroke: INK, "stroke-width": 6 }, g);
    P(g, "M-6 -216L4 -262L-26 -282", null, 26);
    P(g, "M-6 -216L4 -262L-26 -282", null, 14, "#8AA6D8");
    P(g, "M52 -194V-262Q54 -300 92 -300Q130 -300 132 -262V-194Z", "#2EC4B6", 10);
    P(g, "M66 -196V-232H118V-196M78 -300q14 -22 28 0", null, 8);
    P(g, "M12 -40H-12M-150 -146H150", null, 8, "#D79AB4");
  }
  function tent(g, w, h, a, b) {
    P(g, "M" + -w + " 0V" + -h * 0.5 + "L0 " + -h + "L" + w + " " + -h * 0.5 + "V0Z", a, 9);
    P(g, "M" + -w * 0.33 + " 0L" + -w * 0.33 + " " + -h * 0.5 + "L0 " + -h + "L" + w * 0.33 + " " + -h * 0.5 + "V0Z", b, 7);
    P(g, "M0 " + -h + "v-46l44 14l-44 14", "#E4527E", 7);
  }
  function wheel(g) {
    P(g, "M-90 0L0 -330L90 0", null, 16);
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      P(g, "M0 -330L" + n1(230 * Math.cos(a)) + " " + n1(-330 + 230 * Math.sin(a)), null, 7, "#5B3F73");
    }
    el("circle", { cy: -330, r: 230, fill: "none", stroke: "#5B3F73", "stroke-width": 16 }, g);
    for (i = 0; i < 8; i++) {
      a = i * Math.PI / 4;
      el("circle", { cx: n1(230 * Math.cos(a)), cy: n1(-330 + 230 * Math.sin(a)), r: 30, fill: ["#E4527E", "#3FAE98", "#B9A6E8", "#FBF3F7"][i % 4], stroke: INK, "stroke-width": 7 }, g);
    }
  }
  function tree(g) {
    P(g, "M-26 0Q-10 -130 -22 -230H26Q14 -130 34 0Z", "#5B3F54", 10);
    P(g, "M-190 -250Q-226 -360 -120 -400Q-90 -520 30 -500Q160 -500 170 -390Q250 -330 180 -250Q80 -200 -20 -226Q-130 -190 -190 -250Z", "#2F7F74", 12);
    P(g, "M-110 -330q40 -60 100 -50M40 -430q50 0 70 40", null, 9, "#5FB8A4");
  }
  function scallop(x0, x1, y, w) {
    var d = "M" + x0 + " -1000H" + x1 + "V" + y;
    for (var x = x1; x > x0 + 1; x -= w) d += "Q" + (x - w / 2) + " " + (y + 74) + " " + (x - w) + " " + y;
    return d + "Z";
  }
  function G(x) {
    var u = Math.max(0, x - 3780);
    return 1600 - (u < 300 ? 0.3 * u * u / 600 : 0.3 * (u - 150));
  }
  S.registerProp("ch2_focus/rd_world", function(s, k) {
    var o = k.body, id = "rdw" + N++, df = el("defs", {}, o), i, j;
    var lg = el("linearGradient", { id, x1: 0, y1: 0, x2: 0, y2: 1 }, df);
    [[0, "#33557F"], [0.42, "#5FA6A8"], [0.74, "#E9A3B4"], [1, "#F6C3C6"]].forEach(function(q) {
      el("stop", { offset: q[0], "stop-color": q[1] }, lg);
    });
    el("rect", { x: -2e3, y: -1e3, width: 9e3, height: 2700, fill: "url(#" + id + ")" }, o);
    var A = el("g", {}, o), B = el("g", {}, o);
    var L1 = 1300, L2 = 2700, la = [], lb = [];
    for (i = 0; i < 3; i++) {
      var g = el("g", {}, A);
      P(g, "M-20 1500V1290Q160 1180 360 1270Q560 1140 800 1250Q1040 1160 1320 1290V1500Z", "#5C9C9A", 0);
      [[180, 90, 190], [620, 120, 240], [1040, 80, 170]].forEach(function(q) {
        P(g, "M" + (q[0] - q[1]) + " 1290V" + (1290 - q[2] * 0.5) + "L" + q[0] + " " + (1290 - q[2]) + "L" + (q[0] + q[1]) + " " + (1290 - q[2] * 0.5) + "V1290Z", "#4C8489", 0);
      });
      la.push(g);
    }
    for (i = 0; i < 2; i++) {
      g = el("g", {}, A);
      booth(el("g", { transform: "translate(300 1108)" }, g), 362);
      tent(el("g", { opacity: 0.5, transform: "translate(860 1480)" }, g), 170, 440, "#B9A6E8", "#FBF3F7");
      wheel(el("g", { opacity: 0.42, transform: "translate(1430 1480)" }, g));
      tree(el("g", { opacity: 0.55, transform: "translate(1960 1470) scale(.9)" }, g));
      tent(el("g", { opacity: 0.5, transform: "translate(2400 1480)" }, g), 150, 380, "#3FAE98", "#FBF3F7");
      for (j = 0; j < 9; j++) {
        P(g, "M" + j * 300 + " 1010q150 90 300 0", null, 6, "#33304F");
        el("circle", { cx: j * 300 + 90, cy: 1054, r: 11, fill: "#FFE3EE" }, g);
        el("circle", { cx: j * 300 + 210, cy: 1054, r: 11, fill: "#FFE3EE" }, g);
      }
      lb.push(g);
    }
    var gr = el("g", {}, A);
    el("rect", { x: -900, y: 1500, width: 3e3, height: 1200, fill: "#4E9A86" }, gr);
    var tf = [];
    for (i = 0; i < 2; i++) {
      g = el("g", {}, gr);
      for (j = 0; j < 22; j++) P(g, "M" + j * 123 + " " + (1580 + j * 97 % 300) + "l-10 -26M" + j * 123 + " " + (1580 + j * 97 % 300) + "l4 -34M" + j * 123 + " " + (1580 + j * 97 % 300) + "l18 -24", null, 9, j % 2 ? "#7CC4AC" : "#3A7D6E");
      tf.push(g);
    }
    el("rect", { x: -900, y: 1452, width: 3e3, height: 78, fill: "#E4527E", stroke: INK, "stroke-width": 11 }, A);
    for (i = 0; i < 24; i++) P(A, "M" + (-880 + i * 120) + " 1492l28 -26l28 26l-28 26Z", "#FBF3F7", 0);
    var fl = el("g", {}, A);
    el("rect", { x: -900, y: 1452, width: 3e3, height: 1200, fill: "#A56A86", stroke: INK, "stroke-width": 11 }, fl);
    for (i = 0; i < 9; i++) P(fl, "M-900 " + (1500 + i * i * 9 + i * 34) + "H2100", null, 8, "#8A5072");
    for (i = 0; i < 26; i++) P(fl, "M" + (-860 + i * 113) + " " + (1500 + [0, 43, 104, 183][i % 4]) + "v" + [43, 61, 79, 97][i % 4], null, 8, "#8A5072");
    var hs = s.slots.map(function(q) {
      var g2 = el("g", {}, A);
      horse(g2, q.c, -1400, 238);
      var st = P(g2, "", null, 13, "#FBF3F7"), sg = P(g2, "", null, 6, "#33304F"), r2 = null;
      if (q.ride) {
        r2 = person(el("g", {}, g2), q.ride);
        r2.set("ride", 0, 0, function(n, a3) {
          for (var z in a3) n.setAttribute(z, a3[z]);
        });
      }
      var h = el("g", {}, g2);
      heart(h);
      return { g: g2, st, sg, h, q };
    });
    P(A, scallop(-900, 2100, 388, 150), "#E86F9A", 12);
    for (i = 0; i < 20; i += 2) P(A, "M" + (-900 + i * 150) + " -1000h150V388q-75 74 -150 0Z", "#FBF3F7", 9);
    var ba = [el("g", {}, A), el("g", {}, A)];
    for (i = 0; i < 40; i++) {
      el("circle", { cx: -900 + i * 75, cy: 330, r: 26, fill: "#FFC9DC", opacity: 0.4 }, ba[i % 2]);
      el("circle", { cx: -900 + i * 75, cy: 330, r: 14, fill: "#FFF6FA", stroke: INK, "stroke-width": 5 }, ba[i % 2]);
    }
    var bA = el("g", { transform: "translate(560 575)" }, A);
    P(bA, "M-230 -100V-250M230 -100V-250", null, 12);
    var a1 = el("g", { transform: "translate(-158 0)" }, bA), a2 = el("g", { transform: "translate(158 0)" }, bA);
    half(a1, "LAPS");
    half(a2, "METRES");
    var nn = nums(a1, s.board.laps, "#D4F25A").concat(nums(a2, [[0, "0"]], "#2EE6D6"));
    var cx = s.cx, far, col, near, stars = el("g", { opacity: 0 }, B);
    for (i = 0; i < 70; i++) {
      var r = 4 + i * 7 % 6;
      P(stars, "M0 " + -r * 2.4 + "L" + r * 0.6 + " " + -r * 0.6 + "L" + r * 2.4 + " 0L" + r * 0.6 + " " + r * 0.6 + "L0 " + r * 2.4 + "L" + -r * 0.6 + " " + r * 0.6 + "L" + -r * 2.4 + " 0L" + -r * 0.6 + " " + -r * 0.6 + "Z", "#F4F6FF", 0).setAttribute("transform", "translate(" + (2e3 + i * 547 % 4300) + " " + (-420 + i * 331 % 1500) + ")");
    }
    P(B, "M1200 1700V1390Q1700 1270 2200 1390Q2600 1290 3300 1400Q3900 1300 4400 1420V1700Z", "#5C9C9A", 0);
    tent(el("g", { transform: "translate(1760 1560)" }, B), 170, 440, "#B9A6E8", "#FBF3F7");
    wheel(el("g", { opacity: 0.5, transform: "translate(4560 1500) scale(.86)" }, B));
    var gd = "M1000 2900V1540H2300L3300 1540Q3600 1546 3780 " + n1(G(3780) - 60), x;
    for (x = 3860; x <= 6600; x += 80) gd += "L" + x + " " + n1(G(x) - 60 * Math.max(0, 1 - (x - 3780) / 500));
    P(B, gd + "V2900Z", "#4E9A86", 11);
    for (i = 0; i < 44; i++) {
      x = 1700 + i * 397 % 4600;
      var y = G(x) + 50 + i * 131 % 460;
      P(B, "M" + x + " " + n1(y) + "l-10 -26M" + x + " " + n1(y) + "l4 -34M" + x + " " + n1(y) + "l18 -24", null, 9, i % 2 ? "#7CC4AC" : "#3A7D6E");
    }
    tree(el("g", { transform: "translate(5560 " + n1(G(5560) + 20) + ") scale(1.15)" }, B));
    booth(el("g", { transform: "translate(2010 1590)" }, B));
    var tr = el("ellipse", { cx, cy: 1556, rx: 726, ry: 116, fill: "none", stroke: "#8A6A6E", "stroke-width": 46 }, B);
    el("ellipse", { cx, cy: 1556, rx: 726, ry: 116, fill: "none", stroke: "#6E5160", "stroke-width": 9, "stroke-dasharray": "46 34" }, B);
    var pr = s.prints.map(function(q) {
      return el("ellipse", { cx: q[1], cy: n1(G(q[1]) + 12 + (q[2] || 0)), rx: 21, ry: 8, fill: "#2F6B5E", opacity: 0, transform: "rotate(" + (q[1] > 3800 ? -14 : 0) + " " + q[1] + " " + n1(G(q[1]) + 12) + ")" }, B);
    });
    el("path", { d: "M" + (cx - 650) + " 1480V1536A650 84 0 0 0 " + (cx + 650) + " 1536V1480Z", fill: "#E4527E", stroke: INK, "stroke-width": 11 }, B);
    el("ellipse", { cx, cy: 1480, rx: 650, ry: 84, fill: "#C98AA6", stroke: INK, "stroke-width": 11 }, B);
    for (i = 0; i < 11; i++) {
      var a = Math.PI * (i + 0.5) / 11;
      P(B, "M" + n1(cx - 650 * Math.cos(a)) + " " + n1(1508 + 84 * Math.sin(a)) + "l20 -17l20 17l-20 17Z", "#FBF3F7", 0).setAttribute("transform", "translate(-20 0)");
    }
    function ringSet(gr2) {
      return s.ring.map(function(q) {
        var g2 = el("g", { opacity: 0 }, gr2);
        horse(g2, q.c, -640, 150);
        P(g2, "M200 -196Q262 -330 322 -326", null, 13, "#FBF3F7");
        P(g2, "M322 -326V-262", null, 6, "#33304F");
        var h = el("g", { transform: "translate(322 -232)" }, g2);
        heart(h);
        var r2 = null;
        if (q.ride !== "none") {
          var pg = el("g", {}, g2);
          r2 = person(pg, q.ride === "juno" ? "#F2F4DE" : q.ride);
          r2.set("ride", 0, 0, function(n, at) {
            for (var z in at) n.setAttribute(z, at[z]);
          });
          if (q.ride === "juno") junoBits(pg);
          r2.g = pg;
        }
        var bk = null;
        if (q.back) {
          bk = el("g", { opacity: 0 }, g2);
          person(bk, q.back.c).set("ride", 0, 0, function(n, at) {
            for (var z in at) n.setAttribute(z, at[z]);
          });
        }
        return { g: g2, r: r2, q, h, bk };
      });
    }
    var fg = el("g", {}, B);
    far = ringSet(fg);
    P(B, "M" + (cx - 76) + " 1480V700H" + (cx + 76) + "V1480Z", "#B9A6E8", 11);
    for (i = 0; i < 4; i++) P(B, "M" + (cx - 44) + " " + (1440 - i * 160) + "v-104q44 -34 88 0v104Z", "#E6F6F4", 8);
    var sc = el("g", {}, B);
    P(sc, "M-34 0Q-60 -220 -26 -400Q0 -440 30 -400Q62 -220 40 0Z", VI, 10).setAttribute("fill-opacity", 0.88);
    el("ellipse", { cy: -478, rx: 48, ry: 66, fill: VI, "fill-opacity": 0.92, stroke: INK, "stroke-width": 10 }, sc);
    P(sc, "M-24 -500q6 -22 24 -24", null, 9, "#C9C2FF");
    var ng = el("g", {}, B);
    near = ringSet(ng);
    var rf = el("g", {}, B);
    P(rf, "M" + cx + " 330L" + (cx - 700) + " 780H" + (cx + 700) + "Z", "#E86F9A", 12);
    for (i = 0; i < 4; i++) {
      var u0 = -700 + i * 400 - 0, u1 = u0 + 200;
      P(rf, "M" + cx + " 330L" + (cx + u0) + " 780H" + (cx + u1) + "Z", "#FBF3F7", 9);
    }
    var vd = "M" + (cx - 700) + " 772H" + (cx + 700) + "V836";
    for (i = 0; i < 10; i++) vd += "q-70 66 -140 0";
    P(rf, vd + "Z", "#E4527E", 11);
    P(rf, "M" + cx + " 330V230l86 26l-86 30", "#3FAE98", 10);
    var bb = [el("g", {}, rf), el("g", {}, rf)];
    for (i = 0; i < 20; i++) {
      el("circle", { cx: cx - 665 + i * 70, cy: 808, r: 26, fill: "#FFC9DC", opacity: 0.4 }, bb[i % 2]);
      el("circle", { cx: cx - 665 + i * 70, cy: 808, r: 14, fill: "#FFF6FA", stroke: INK, "stroke-width": 5 }, bb[i % 2]);
    }
    var bB = el("g", { transform: "translate(" + cx + " 628)" }, B), b1 = el("g", { transform: "translate(-158 0)" }, bB);
    P(bB, "M40 -70V-104M276 -70V-104", null, 12);
    var b2 = el("g", { transform: "translate(158 0)" }, bB);
    half(b1, "LAPS");
    half(b2, "METRES");
    nn = nn.concat(nums(b1, s.board.laps, "#D4F25A"), nums(b2, [[0, "0"]], "#2EE6D6"));
    var nt = el("rect", { x: 1e3, y: -1e3, width: 6e3, height: 4e3, fill: "#141A44", opacity: 0 }, B);
    var lv = s.lever;
    P(B, "M" + (lv.px - 46) + " 1610L" + (lv.px - 16) + " " + lv.py + "H" + (lv.px + 16) + "L" + (lv.px + 46) + " 1610Z", "#8AA6D8", 10);
    var l1 = P(B, "", null, 34), l2 = P(B, "", null, 18, "#F4F1FA"), l3 = el("circle", { r: 24, fill: "#E4527E", stroke: INK, "stroke-width": 9 }, B);
    el("circle", { cx: lv.px, cy: lv.py, r: 22, fill: "#F4F1FA", stroke: INK, "stroke-width": 9 }, B);
    var bs = el("g", { transform: "translate(" + (lv.px + 4) + " 1662)" }, B);
    el("rect", { x: -84, y: -34, width: 168, height: 68, rx: 12, fill: "#FBF3F7", stroke: INK, "stroke-width": 9 }, bs);
    txt(bs, "BRAKE", 0, 14, 40, "#E4527E");
    var PE = s.people.map(function(q) {
      var g2 = el("g", { opacity: 0 }, B), p = person(g2, q.c);
      return { p, q };
    });
    bake(function(f, t, put) {
      var vb = step(s.viewB, f);
      put(A, { opacity: vb ? 0 : 1 }, t);
      put(B, { opacity: vb ? 1 : 0 }, t);
      nn.forEach(function(q) {
        put(q.t, { opacity: f >= q.a && f < q.b ? 1 : 0 }, t);
      });
      var bl = key(s.bulbs, f, 1), on = Math.floor(f / 13) % 2;
      if (!vb) {
        var p = key(s.lapA, f, 1), a3 = p % 1 * L1, b = p % 1 * L2;
        la.forEach(function(g2, i2) {
          put(g2, { transform: "translate(" + n1(-1300 + i2 * L1 + L1 - a3) + " 0)" }, t);
        });
        lb.forEach(function(g2, i2) {
          put(g2, { transform: "translate(" + n1(i2 * L2 - b - 900) + " 0)" }, t);
        });
        tf.forEach(function(g2, i2) {
          put(g2, { transform: "translate(" + n1(i2 * L2 - b - 900) + " 0)" }, t);
        });
        put(fl, { opacity: f >= s.grassA[0] && f < s.grassA[1] ? 0 : 1 }, t);
        put(ba[0], { opacity: on ? 1 : 0.35 }, t);
        put(ba[1], { opacity: on ? 0.35 : 1 }, t);
        hs.forEach(function(h) {
          var q = h.q, dx = key(q.heart, f, 1), dy = key(q.heart, f, 2), hn = step(q.heart, f, 3);
          put(h.g, { transform: "translate(" + n1(q.x + key(q.h, f, 1)) + " " + n1(1230 + key(q.h, f, 2)) + ")" }, t);
          var tx = 330 + dx * 0.3, ty = -360 + dy * 0.3;
          put(h.st, { d: "M200 -196Q" + n1(236 + dx * 0.1) + " " + n1(-350 + dy * 0.2) + " " + n1(tx) + " " + n1(ty) }, t);
          put(h.sg, { d: "M" + n1(tx) + " " + n1(ty) + "L" + n1(362 + dx) + " " + n1(-262 + dy), opacity: 1 }, t);
          put(h.h, { opacity: hn, transform: "translate(" + n1(362 + dx) + " " + n1(-232 + dy) + ") rotate(" + n1(-dx * 0.2) + ")" }, t);
        });
        return;
      }
      var th = key(s.th, f, 1), hide = step(s.junoOut, f);
      [far, near].forEach(function(L, m) {
        L.forEach(function(h) {
          var q = h.q, a4 = th + q.a, c = Math.cos(a4), sn = Math.sin(a4), vis = m ? c >= 0 : c < 0;
          if (!vis) {
            put(h.g, { opacity: 0 }, t);
            return;
          }
          var u = Math.max(0, Math.min(1, (c + 0.35) / 0.7)), z = 0.62 + 0.38 * u * u * (3 - 2 * u), dir = c >= 0 ? 1 : -1, sx = Math.max(0.22, Math.min(1, Math.abs(c) * 2.4));
          var y2 = 1345 + 26 * c - (1 - z) * 60 + 30 * Math.sin(a4 * 3 + q.a * 5) * z;
          put(h.g, { opacity: 1, transform: "translate(" + n1(cx + s.rx * sn) + " " + n1(y2) + ") scale(" + n2(z * dir * sx) + " " + n2(z) + ")" }, t);
          if (h.bk) put(h.bk, { opacity: f >= q.back.on ? 1 : 0 }, t);
          if (h.r) put(h.r.g, { opacity: f >= (q.off || 1e6) && f < (q.on2 || 1e6) || q.ride === "juno" && hide && m ? 0 : 1 }, t);
        });
      });
      PE.forEach(function(e, i2) {
        var q = e.q;
        if (f < q.on || f >= (q.off || 1e6)) {
          put(e.p.g, { opacity: 0 }, t);
          return;
        }
        var ps = step(q.k, f, 5), w = Math.sin(f / (ps === "walk" ? 4.2 : 7) + i2 * 1.9);
        w = Math.round(w * 12) / 12;
        put(e.p.g, { opacity: 1, transform: "translate(" + n1(key(q.k, f, 1)) + " " + n1(key(q.k, f, 2)) + ") rotate(" + n1(key(q.k, f, 3)) + ") scale(" + (step(q.k, f, 4) < 0 ? -0.94 : 0.94) + " .94)" }, t);
        e.p.set(ps, w, t, put);
      });
      var sx2 = key(s.scroll, f, 1);
      put(sc, { transform: "translate(" + n1(sx2) + " " + n1(key(s.scroll, f, 2)) + ") rotate(" + n1(key(s.scroll, f, 3) + 2 * Math.sin(f / 9)) + ")" }, t);
      put(bb[0], { opacity: n2(bl * (on ? 1 : 0.4)) }, t);
      put(bb[1], { opacity: n2(bl * (on ? 0.4 : 1)) }, t);
      var nn2 = key(s.night, f, 1);
      put(nt, { opacity: n2(nn2 * 0.34) }, t);
      put(stars, { opacity: n2(nn2) }, t);
      pr.forEach(function(e, i2) {
        put(e, { opacity: f >= s.prints[i2][0] ? 0.85 : 0 }, t);
      });
      put(b2, { opacity: f >= s.board.off ? 0 : 1, transform: "translate(158 0) rotate(" + n1(key(s.board.swing, f, 1)) + " 118 -104)" }, t);
      var hx = key(lv.k, f, 1), hy = key(lv.k, f, 2), d = "M" + lv.px + " " + lv.py + "L" + n1(hx) + " " + n1(hy);
      put(l1, { d }, t);
      put(l2, { d }, t);
      put(l3, { cx: n1(hx), cy: n1(hy) }, t);
    });
    return { top: 0, outline: [[0, 0], [1080, 0], [1080, 1920], [0, 1920]] };
  });
  S.registerProp("ch2_focus/rd_front", function(s, k) {
    var o = k.body, i;
    var ar = el("g", { opacity: 0 }, o), r1 = P(ar, "", null, 50), r2 = P(ar, "", null, 32, VI), hd = el("g", {}, ar);
    P(hd, "M-30 -6Q-34 -34 -4 -34Q30 -34 30 -4Q28 26 0 28Q-28 26 -30 -6Z", VI, 9);
    P(hd, "M-8 22l-6 26M10 22l4 28", null, 26);
    P(hd, "M-8 22l-6 24M10 22l4 26", null, 13, VI);
    var hb = el("g", { opacity: 0 }, o);
    half(hb, "METRES");
    var hn = nums(hb, s.half.n, "#2EE6D6"), fi = el("g", { opacity: 0 }, hb);
    [-1, 1].forEach(function(d) {
      [14, 42, 70].forEach(function(y) {
        var q = "M" + 176 * d + " " + y + "H" + 122 * d;
        P(fi, q, null, 36);
        P(fi, q, null, 20, "#F4F6FA");
      });
    });
    var pu = el("g", { opacity: 0 }, o), p1 = P(pu, "", null, 40), p2 = P(pu, "", null, 22, "#FBF3F7");
    var HE = s.hearts.map(function(q) {
      var g = el("g", { opacity: 0 }, o);
      heart(g);
      var b = el("g", { opacity: 0 }, o);
      for (var j = 0; j < 9; j++) {
        var a = j * Math.PI * 2 / 9;
        P(b, "M" + n1(44 * Math.cos(a)) + " " + n1(44 * Math.sin(a)) + "L" + n1(70 * Math.cos(a)) + " " + n1(70 * Math.sin(a)), null, 12, "#FF9DBD");
      }
      el("circle", { r: 40, fill: "none", stroke: "#FFE3EE", "stroke-width": 8 }, b);
      return { g, b, q };
    });
    var SP = s.sparks.map(function() {
      var g = el("g", { opacity: 0 }, o);
      for (var j = 0; j < 10; j++) {
        var a = -2.9 + j * 0.3;
        P(g, "M" + n1(40 * Math.cos(a)) + " " + n1(40 * Math.sin(a)) + "L" + n1((74 + j * 31 % 40) * Math.cos(a)) + " " + n1((74 + j * 31 % 40) * Math.sin(a)), null, 11, j % 2 ? "#fff" : "#FF9DBD");
      }
      return g;
    });
    var DU = s.dust.map(function() {
      var a = [];
      for (var j = 0; j < 6; j++) a.push(el("circle", { r: 24, fill: "#CDEBDD", stroke: INK, "stroke-width": 5, opacity: 0 }, o));
      return a;
    });
    bake(function(f, t, put) {
      var on = step(s.arm, f, 5);
      if (on) {
        var x = key(s.arm, f, 1), y = key(s.arm, f, 2), bx = key(s.arm, f, 3), by = key(s.arm, f, 4), d = "M" + n1(bx) + " " + n1(by) + "Q" + n1((bx + x) / 2 + 30) + " " + n1(Math.min(by, y) - 150) + " " + n1(x) + " " + n1(y - 40);
        put(ar, { opacity: 0.95 }, t);
        put(r1, { d }, t);
        put(r2, { d }, t);
        put(hd, { transform: "translate(" + n1(x) + " " + n1(y - 34) + ")" }, t);
      } else put(ar, { opacity: 0 }, t);
      if (step(s.pull, f, 5)) {
        var pd = "M" + n1(key(s.pull, f, 1)) + " " + n1(key(s.pull, f, 2)) + "Q" + n1(key(s.pull, f, 1) - 6) + " " + n1((key(s.pull, f, 2) + key(s.pull, f, 4)) / 2 + 20) + " " + n1(key(s.pull, f, 3)) + " " + n1(key(s.pull, f, 4));
        put(pu, { opacity: 1 }, t);
        put(p1, { d: pd }, t);
        put(p2, { d: pd }, t);
      } else put(pu, { opacity: 0 }, t);
      var h = s.half;
      if (f >= h.on) {
        put(fi, { opacity: f >= h.hold ? 1 : 0 }, t);
        put(hb, { opacity: 1, transform: "translate(" + n1(key(h.k, f, 1)) + " " + n1(key(h.k, f, 2)) + ") rotate(" + n1(key(h.k, f, 3)) + ") scale(" + n2(key(h.k, f, 4)) + ")" }, t);
        hn.forEach(function(q) {
          put(q.t, { opacity: f >= q.a && f < q.b ? 1 : 0 }, t);
        });
      }
      HE.forEach(function(e) {
        var q = e.q, v = f >= q.on && f < q.off;
        put(e.g, v ? { opacity: 1, transform: "translate(" + n1(key(q.k, f, 1)) + " " + n1(key(q.k, f, 2)) + ") scale(" + n2(key(q.k, f, 3)) + ")" } : { opacity: 0 }, t);
        var u = f - q.off;
        put(e.b, q.pop && u >= 0 && u < 9 ? { opacity: n2(1 - u / 9), transform: "translate(" + n1(key(q.k, q.off, 1)) + " " + n1(key(q.k, q.off, 2)) + ") scale(" + n2(0.8 + u * 0.09) + ")" } : { opacity: 0 }, t);
      });
      s.sparks.forEach(function(q, i2) {
        var u = f - q[0];
        put(SP[i2], u >= 0 && u < 8 ? { opacity: n2(1 - u / 8), transform: "translate(" + q[1] + " " + q[2] + ") scale(" + n2(0.8 + u * 0.1) + ")" } : { opacity: 0 }, t);
      });
      s.dust.forEach(function(q, i2) {
        var u = f - q[0];
        DU[i2].forEach(function(c, j) {
          put(c, u >= 0 && u < 14 ? { opacity: n2(0.9 * (1 - u / 14)), transform: "translate(" + n1(q[1] + (j - 2.5) * (18 + u * 5) * q[3]) + " " + n1(q[2] - 14 - j % 3 * 16 - u * 2) + ") scale(" + n2(q[3] * (0.6 + u * 0.05)) + ")" } : { opacity: 0 }, t);
        });
      });
    });
  });
})(typeof window !== "undefined" ? window : globalThis);
