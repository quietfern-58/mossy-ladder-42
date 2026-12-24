(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", RED = "#D8483F", DRED = "#A32F33", STEEL = "#AEBBC6", N = 0;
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
      return a[j] + (b[j] - a[j]) * (f - a[0]) / Math.max(1, b[0] - a[0]);
    }
    return ks[ks.length - 1][j];
  }
  function step(ks, f, j) {
    var v = ks[0][j];
    ks.forEach(function(q) {
      if (f >= q[0]) v = q[j];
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
  function hex(c) {
    return [1, 3, 5].map(function(i) {
      return parseInt(c.substr(i, 2), 16);
    });
  }
  function mix(cs, d) {
    d = Math.max(0, Math.min(cs.length - 1, Math.round(d * 20) / 20));
    var i = Math.min(cs.length - 2, Math.floor(d)), a = hex(cs[i]), b = hex(cs[i + 1]), u = d - i;
    return "#" + a.map(function(v, j) {
      return ("0" + Math.round(v + (b[j] - v) * u).toString(16)).slice(-2);
    }).join("");
  }
  var WHT = ["#E6F0EE", "#FFFFFF", "#A87F64", "#24242C"], YLK = ["#FFB38A", "#FF8A4C", "#7E4630", "#4A3B40"];
  function txt(g, s, x, y, z, c) {
    var t = el("text", { x, y, "font-size": z, "font-weight": 900, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill: c }, g);
    t.textContent = s;
    return t;
  }
  function egg(g) {
    var w = el("path", { d: "M-46 2Q-50 -14 -24 -15Q0 -22 22 -15Q50 -14 47 2Q44 16 16 15Q-8 21 -26 14Q-44 14 -46 2Z", stroke: INK, "stroke-width": 5 }, g), y = el("ellipse", { cx: 2, cy: -4, rx: 17, ry: 10, stroke: INK, "stroke-width": 3 }, g);
    return function(put, d, t) {
      put(w, { fill: mix(WHT, d) }, t);
      put(y, { fill: mix(YLK, d) }, t);
    };
  }
  function plate(g) {
    el("ellipse", { cx: 0, cy: 8, rx: 74, ry: 20, fill: "#F7F4EE", stroke: INK, "stroke-width": 7 }, g);
    el("ellipse", { cx: 0, cy: 5, rx: 48, ry: 11, fill: "#DDE3E6" }, g);
  }
  S.registerProp("ch2_focus/kt_world", function(s, k) {
    var o = el("g", { transform: "translate(0 -44)" }, k.body), i, j;
    el("rect", { x: -900, y: -700, width: 3200, height: 3400, fill: "#4C8288" }, o);
    for (i = 0; i < 27; i++) for (j = 0; j < 7; j++) el("rect", { x: -900 + i * 118 + (j % 2 ? 59 : 0), y: 925 + j * 62, width: 110, height: 54, rx: 5, fill: (i * 7 + j * 3) % 5 === 0 ? "#5E969B" : "#558D92" }, o);
    for (i = 0; i < 27; i++) for (j = 0; j < 14; j++) el("rect", { x: -900 + i * 118 + (j % 2 ? 59 : 0), y: -340 + j * 62, width: 110, height: 54, rx: 5, fill: (i * 5 + j * 7) % 6 === 0 ? "#CFE0E0" : "#BCD3D5" }, o);
    el("rect", { x: -60, y: 500, width: 1400, height: 390, fill: "#5A3346", stroke: INK, "stroke-width": 12 }, o);
    for (i = 0; i < 5; i++) {
      el("path", { d: "M" + (60 + i * 290) + " 500V560", stroke: INK, "stroke-width": 6 }, o);
      el("path", { d: "M" + (20 + i * 290) + " 600Q" + (60 + i * 290) + " 530 " + (100 + i * 290) + " 600Z", fill: "#E58A78", stroke: INK, "stroke-width": 6 }, o);
      el("ellipse", { cx: 60 + i * 290, cy: 640, rx: 120, ry: 70, fill: "#F0A48F", opacity: 0.16 }, o);
    }
    var cid = "ktw" + N++, cp = el("clipPath", { id: cid }, el("defs", {}, o));
    el("rect", { x: -54, y: 506, width: 1388, height: 384 }, cp);
    var room = el("g", { "clip-path": "url(#" + cid + ")" }, o);
    var A = { wait: "M-46 -72L-62 -14L-22 -4M46 -72L62 -14L22 -4", clap: "M-46 -72L-58 -34L-6 -70M46 -72L58 -34L6 -70", cheer: "M-46 -72L-86 -124L-72 -196M46 -72L86 -124L72 -196", lean: "M-46 -72L-70 -20L-34 -2M46 -72L70 -20L34 -2", eat: "M-46 -72L-62 -14L-22 -4M46 -72L76 -96L30 -132", bang: "M-46 -72L-62 -14L-22 -4M46 -72L84 -40L66 -78" };
    var GU = s.guests.map(function(w) {
      var g = el("g", {}, room), q = {};
      el("path", { d: "M-50 40V-46Q-50 -92 0 -92Q50 -92 50 -46V40Z", fill: w.c, stroke: INK, "stroke-width": 7 }, g);
      var hd = el("circle", { cx: 0, cy: -146, r: 46, fill: w.c, stroke: INK, "stroke-width": 7 }, g);
      for (var p in A) {
        var h = el("g", { opacity: 0 }, g);
        el("path", { d: A[p], stroke: INK, "stroke-width": 28, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, h);
        el("path", { d: A[p], stroke: w.c, "stroke-width": 15, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, h);
        if (p === "bang" || p === "eat") {
          var fx = p === "bang" ? 66 : 30, fy = p === "bang" ? -78 : -132;
          el("path", { d: "M" + fx + " " + (fy + 14) + "V" + (fy - 46) + "M" + (fx - 13) + " " + (fy - 74) + "V" + (fy - 50) + "Q" + fx + " " + (fy - 36) + " " + (fx + 13) + " " + (fy - 50) + "V" + (fy - 74) + "M" + fx + " " + (fy - 74) + "V" + (fy - 46), stroke: "#EEF3F6", "stroke-width": 7, fill: "none", "stroke-linecap": "round" }, h);
        }
        q[p] = h;
      }
      return { g, q, hd };
    });
    el("path", { d: "M-90 884H1370V922H-90Z", fill: STEEL, stroke: INK, "stroke-width": 8 }, o);
    el("path", { d: "M-80 892H1360", stroke: "#DCE5EC", "stroke-width": 7 }, o);
    el("path", { d: "M-160 -700H1440V120L1340 250H-60L-160 120Z", fill: "#8D9BA8", stroke: INK, "stroke-width": 10, "stroke-linejoin": "round" }, o);
    el("path", { d: "M-160 120H1440L1340 250H-60Z", fill: STEEL, stroke: INK, "stroke-width": 8 }, o);
    for (i = 0; i < 15; i++) el("path", { d: "M" + (-10 + i * 92) + " 150V222", stroke: "#8393A1", "stroke-width": 12, "stroke-linecap": "round" }, o);
    el("path", { d: "M-60 506H1340", stroke: "#DCE5EC", "stroke-width": 14 }, o);
    el("path", { d: "M-60 498H1340M-60 514H1340", stroke: INK, "stroke-width": 4 }, o);
    var SL = s.slips.map(function(q) {
      var g = el("g", {}, o);
      el("path", { d: "M-34 0H34V88L22 80L11 88L0 80L-11 88L-22 80L-34 88Z", fill: "#FFF8F0", stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, g);
      el("ellipse", { cx: 0, cy: 38, rx: 21, ry: 13, fill: "#fff", stroke: INK, "stroke-width": 4 }, g);
      el("circle", { cx: 1, cy: 36, r: 7, fill: "#FF8A4C" }, g);
      el("path", { d: "M-20 64H20", stroke: "#8F98A6", "stroke-width": 5 }, g);
      return g;
    });
    var BO = s.boards.map(function(q) {
      var g = el("g", { transform: "translate(" + q.x + " 0)" }, o);
      el("path", { d: "M-110 240V292M110 240V292", stroke: INK, "stroke-width": 9 }, g);
      el("rect", { x: -168, y: 288, width: 336, height: 156, rx: 16, fill: "#17323B", stroke: INK, "stroke-width": 10 }, g);
      el("rect", { x: -156, y: 300, width: 312, height: 132, rx: 10, fill: "none", stroke: q.c, "stroke-width": 6 }, g);
      txt(g, "SERVED", -50, 383, 46, "#fff");
      var h = el("g", {}, g);
      return { g: h, n: q.k.map(function(v) {
        return txt(h, String(v[1]), 0, 38, 108, q.c);
      }) };
    });
    var red = el("rect", { x: -900, y: -700, width: 3200, height: 3400, fill: "#FF5A3C", opacity: 0 }, o), cool = el("rect", { x: -900, y: -700, width: 3200, height: 3400, fill: "#33424F", opacity: 0 }, o);
    bake(function(f, t, put) {
      GU.forEach(function(w, i2) {
        var ks = s.guests[i2].k, p = step(ks, f, 3), x = key(ks, f, 1), mv = Math.abs(key(ks, f + 1, 1) - x) > 1.2, b = f / s.beat, dy = mv ? -Math.abs(Math.sin(f * 0.42)) * 14 : p === "bang" ? -20 * Math.abs(Math.sin(Math.PI * b)) : p === "cheer" ? -26 * Math.abs(Math.sin(Math.PI * b)) : p === "clap" ? -8 * Math.abs(Math.sin(Math.PI * 2 * b)) : -4 * Math.sin(f * 0.13 + i2 * 1.7);
        put(w.g, { transform: "translate(" + n1(x) + " " + n1(884 + key(ks, f, 2) + dy) + ") rotate(" + (p === "lean" ? 9 : mv ? n1(5 * Math.sin(f * 0.42)) : 0) + ")" }, t);
        put(w.hd, { transform: p === "eat" ? "translate(" + n1(8 + 6 * Math.sin(f * 0.6)) + " 0)" : "translate(0 0)" }, t);
        for (var q in w.q) put(w.q[q], { opacity: q === p ? 1 : 0 }, t);
      });
      SL.forEach(function(g, i2) {
        var q = s.slips[i2], u = f - q.off;
        put(g, u > 14 ? { opacity: 0 } : { opacity: 1, transform: "translate(" + (q.x + (u > 0 ? u * 5 : 0)) + " " + n1(508 - (u > 0 ? u * u * 1.1 : 0)) + ") rotate(" + n1(u > 0 ? u * 5 : (q.last && f >= q.last ? 14 : 3) * Math.sin(f * 0.17 + i2)) + ")" }, t);
      });
      BO.forEach(function(q, i2) {
        var ks = s.boards[i2].k, c = 0;
        ks.forEach(function(v, j2) {
          if (f >= v[0]) c = j2;
        });
        var u = f - ks[c][0], z = c && u < 12 ? 1 + 0.7 * Math.pow(1 - u / 12, 2) : 1;
        put(q.g, { transform: "translate(104 366) scale(" + n2(z) + ")" }, t);
        q.n.forEach(function(nd, j2) {
          put(nd, { opacity: j2 === c ? 1 : 0 }, t);
        });
      });
      put(red, { opacity: n2(key(s.red, f, 1) * (0.88 + 0.12 * Math.sin(f * 0.7))) }, t);
      put(cool, { opacity: n2(key(s.cool, f, 1)) }, t);
    });
    return { top: 0, outline: [[0, 0], [1080, 0], [1080, 1920], [0, 1920]] };
  });
  S.registerProp("ch2_focus/kt_front", function(s, k) {
    var o = k.body, i, Y = 1350, sid = "ktf" + N++, rg = el("radialGradient", { id: sid }, el("defs", {}, o));
    el("stop", { offset: 0, "stop-color": "#EEF4F6", "stop-opacity": 1 }, rg);
    el("stop", { offset: 0.55, "stop-color": "#E2EBEE", "stop-opacity": 0.75 }, rg);
    el("stop", { offset: 1, "stop-color": "#DCE6EA", "stop-opacity": 0 }, rg);
    el("path", { d: "M-900 " + Y + "H2300V2700H-900Z", fill: RED }, o);
    el("path", { d: "M-900 " + (Y - 12) + "H2300V" + (Y + 42) + "H-900Z", fill: STEEL, stroke: INK, "stroke-width": 9 }, o);
    el("path", { d: "M-900 " + (Y + 2) + "H2300", stroke: "#DCE5EC", "stroke-width": 7 }, o);
    for (i = 0; i < 9; i++) {
      var x = -330 + i * 280;
      el("rect", { x, y: 1450, width: 250, height: 330, rx: 18, fill: DRED, stroke: INK, "stroke-width": 9 }, o);
      el("rect", { x: x + 30, y: 1530, width: 190, height: 150, rx: 14, fill: "#2A1A22", stroke: INK, "stroke-width": 7 }, o);
      el("path", { d: "M" + (x + 50) + " 1660L" + (x + 120) + " 1550", stroke: "#6B4048", "stroke-width": 12, "stroke-linecap": "round" }, o);
      el("path", { d: "M" + (x + 40) + " 1492H" + (x + 210), stroke: INK, "stroke-width": 22, "stroke-linecap": "round" }, o);
      el("path", { d: "M" + (x + 40) + " 1490H" + (x + 210), stroke: "#DCE5EC", "stroke-width": 11, "stroke-linecap": "round" }, o);
    }
    el("path", { d: "M-900 1840H2300V2700H-900Z", fill: "#2C4A50" }, o);
    for (i = 0; i < 24; i++) el("path", { d: "M" + (-900 + i * 140) + " 1840l-70 400", stroke: "#3B6168", "stroke-width": 8 }, o);
    el("path", { d: "M-900 1840H2300", stroke: INK, "stroke-width": 9 }, o);
    var sp = el("g", { opacity: 0 }, o), spr = el("rect", { x: -15, y: 0, width: 30, height: 10, rx: 15, fill: "#fff", stroke: INK, "stroke-width": 5 }, sp);
    el("path", { d: "M-70 0Q-60 -34 -24 -22Q0 -48 26 -24Q66 -34 68 4Q52 30 18 20Q-6 36 -26 20Q-62 28 -70 0Z", fill: "#fff", stroke: INK, "stroke-width": 6 }, sp);
    el("ellipse", { cx: 4, cy: 0, rx: 24, ry: 16, fill: "#FF8A4C", stroke: INK, "stroke-width": 4 }, sp);
    var RG = s.rings.map(function(r) {
      var g = el("g", {}, o);
      el("rect", { x: r.x - 62, y: Y - 12, width: 124, height: 18, rx: 8, fill: "#2B3440", stroke: INK, "stroke-width": 6 }, g);
      var fl = el("g", {}, g), i2;
      for (i2 = -2; i2 <= 2; i2++) {
        var hh = [84, 98, 122][Math.abs(i2)];
        el("path", { d: "M" + (r.x + i2 * 27 - 15) + " " + (Y - 10) + "Q" + (r.x + i2 * 33 - 15) + " " + (Y - hh * 0.6) + " " + (r.x + i2 * 33) + " " + (Y - hh) + "Q" + (r.x + i2 * 33 + 15) + " " + (Y - hh * 0.6) + " " + (r.x + i2 * 27 + 15) + " " + (Y - 10) + "Z", fill: "#5FC8FF", stroke: "#1C5FA8", "stroke-width": 4 }, fl);
      }
      var kn = el("g", {}, g);
      el("circle", { r: 19, fill: "#22303A", stroke: INK, "stroke-width": 6 }, kn);
      el("path", { d: "M0 2V-15", stroke: "#fff", "stroke-width": 7, "stroke-linecap": "round" }, kn);
      return { fl, kn };
    });
    var PA = s.pans.map(function(p) {
      var g = el("g", {}, o), h = p.h, r = {};
      el("path", { d: "M" + h * 44 + " -4L" + h * 60 + " -34", stroke: INK, "stroke-width": 25, "stroke-linecap": "round" }, g);
      el("path", { d: "M" + h * 44 + " -4L" + h * 60 + " -34", stroke: "#C98A72", "stroke-width": 12, "stroke-linecap": "round" }, g);
      el("path", { d: "M-66 -8Q-62 24 -40 26H40Q62 24 66 -8Z", fill: "#39434F", stroke: INK, "stroke-width": 7, "stroke-linejoin": "round" }, g);
      el("ellipse", { cx: 0, cy: -8, rx: 66, ry: 18, fill: "#8794A0", stroke: INK, "stroke-width": 6 }, g);
      r.eg = el("g", { transform: "translate(0 -13) scale(1 .85)" }, g);
      r.set = egg(r.eg);
      r.g = g;
      return r;
    });
    var FI = s.pans.map(function() {
      var g = el("g", { opacity: 0 }, o), a = [];
      [[-34, 0.72, "#FF6A3C"], [34, 0.78, "#FF6A3C"], [0, 1.08, "#FF7A48"], [-8, 0.62, "#FFC9A8"], [16, 0.44, "#FFF1E6"]].forEach(function(q, i2) {
        var p = el("path", { d: "M-34 0Q-50 -60 -8 -108Q-8 -140 4 -170Q18 -128 36 -92Q52 -50 34 0Q0 14 -34 0Z", fill: q[2], stroke: i2 < 3 ? INK : "none", "stroke-width": 6, "stroke-linejoin": "round" }, g);
        a.push([p, q[0], q[1]]);
      });
      return { g, a };
    });
    var SM = s.pans.map(function() {
      var a = [];
      for (i = 0; i < 6; i++) a.push(el("circle", { r: 30, fill: "#4B5560", opacity: 0 }, o));
      return a;
    });
    var EG = s.eggs.map(function(q) {
      var g = el("g", { opacity: 0 }, o), r = { g };
      if (q.kind === "shell") {
        el("ellipse", { rx: 25, ry: 32, fill: "#FBEFE4", stroke: INK, "stroke-width": 6 }, g);
        el("path", { d: "M-22 4l10 -9l9 10l9 -10l9 10l8 -6", stroke: INK, "stroke-width": 4, fill: "none" }, g);
        r.set = function() {
        };
      } else if (q.kind === "half") {
        el("path", { d: "M-44 4Q-46 -18 0 -20L8 -8L-4 2L8 18Q-40 22 -44 4Z", fill: "#2A2A33", stroke: INK, "stroke-width": 5, transform: "scale(" + (q.m || 1) + " 1)" }, g);
        r.set = function() {
        };
      } else {
        r.set = egg(g);
        if (q.bite) {
          r.b = el("path", { d: "M52 -30Q20 -26 24 -8Q8 0 24 10Q22 26 52 26Z", fill: "#558D92", opacity: 0 }, g);
        }
      }
      return r;
    });
    var PL = s.plates.map(function(q) {
      var g = el("g", { opacity: 0 }, o);
      plate(g);
      var e = el("g", { transform: "translate(0 -4) scale(.95 .85)" }, g);
      return { g, e, set: egg(e) };
    });
    (s.stacks || []).forEach(function(x2) {
      for (i = 0; i < 4; i++) {
        var g = el("g", { transform: "translate(" + x2 + " " + (828 - i * 12) + ") scale(.72)" }, o);
        plate(g);
      }
    });
    var lid = el("g", { opacity: 0 }, o);
    el("path", { d: "M-130 0Q-120 -76 0 -80Q120 -76 130 0Z", fill: STEEL, stroke: INK, "stroke-width": 9, "stroke-linejoin": "round" }, lid);
    el("path", { d: "M-88 -26Q-76 -52 -36 -58", stroke: "#F2F7FA", "stroke-width": 11, fill: "none", "stroke-linecap": "round" }, lid);
    el("path", { d: "M-16 -80V-104H16V-80", fill: "#22303A", stroke: INK, "stroke-width": 8 }, lid);
    var wa = [];
    for (i = 0; i < 56; i++) wa.push(el("path", { d: "M0 0V64", stroke: i % 3 ? "#BFE4F2" : "#8CC8E0", "stroke-width": 9, "stroke-linecap": "round", opacity: 0 }, o));
    var st = [];
    for (i = 0; i < 16; i++) st.push(el("circle", { r: 330, fill: "url(#" + sid + ")", opacity: 0 }, o));
    var DI = s.ding.map(function(q) {
      var g = el("g", { opacity: 0 }, o);
      for (var i2 = 0; i2 < 9; i2++) {
        var a = Math.PI + i2 * Math.PI / 8;
        el("path", { d: "M" + n1(98 * Math.cos(a)) + " " + n1(98 * Math.sin(a)) + "L" + n1((i2 % 2 ? 136 : 160) * Math.cos(a)) + " " + n1((i2 % 2 ? 136 : 160) * Math.sin(a)), stroke: "#fff", "stroke-width": 13, "stroke-linecap": "round" }, g);
      }
      return g;
    });
    var TK = (s.tick || []).map(function() {
      var g = el("g", { opacity: 0 }, o);
      [-140, -90, -40].forEach(function(d) {
        var a = d * Math.PI / 180;
        el("path", { d: "M" + n1(34 * Math.cos(a)) + " " + n1(34 * Math.sin(a)) + "L" + n1(62 * Math.cos(a)) + " " + n1(62 * Math.sin(a)), stroke: "#fff", "stroke-width": 10, "stroke-linecap": "round" }, g);
      });
      return g;
    });
    var PF = (s.tick || []).map(function() {
      return [0, 1, 2, 3].map(function() {
        return el("circle", { r: 26, fill: "#F1F6F8", stroke: INK, "stroke-width": 5, opacity: 0 }, o);
      });
    });
    var CR = s.crumbs.map(function() {
      var a = [];
      for (var i2 = 0; i2 < 9; i2++) a.push(el("rect", { x: -7, y: -6, width: 14, height: 12, rx: 3, fill: "#2A2A33", stroke: INK, "stroke-width": 3, opacity: 0 }, o));
      return a;
    });
    bake(function(f, t, put) {
      s.rings.forEach(function(r, i2) {
        put(RG[i2].fl, (function() {
          var q = (0.92 + 0.12 * Math.sin(f * 1.3 + i2)) * (f < r.off ? 1 : Math.max(0, 1 - (f - r.off) / 4));
          return { opacity: q > 0 ? 1 : 0, transform: "translate(0 " + n1((Y - 10) * (1 - q)) + ") scale(1 " + n2(q) + ")" };
        })(), t);
        put(RG[i2].kn, { transform: "translate(" + r.kx + " " + (Y - 14) + ") rotate(" + (f < r.off ? 90 : n1(90 * Math.max(0, 1 - (f - r.off) / 4))) + ")" }, t);
      });
      s.pans.forEach(function(p, i2) {
        var x2 = key(p.k, f, 1), y = key(p.k, f, 2), d = step(p.egg, f, 1) < 0 ? -1 : key(p.egg, f, 1), z = key(p.fire, f, 1), sm = key(p.smoke, f, 1);
        put(PA[i2].g, { transform: "translate(" + n1(x2) + " " + n1(y) + ") rotate(" + n1(key(p.k, f, 3)) + ")" }, t);
        put(PA[i2].eg, { opacity: d < 0 ? 0 : 1 }, t);
        if (d >= 0) PA[i2].set(put, d, t);
        put(FI[i2].g, z > 0.02 ? { opacity: 1, transform: "translate(" + n1(x2) + " " + n1(y - 6) + ") scale(" + n2(0.7 + 0.35 * z) + " " + n2(z) + ")" } : { opacity: 0 }, t);
        if (z > 0.02) FI[i2].a.forEach(function(q, j) {
          put(q[0], { transform: "translate(" + q[1] + " 0) skewX(" + n1(7 * Math.sin(f * 0.5 + j * 2 + i2)) + ") scale(" + n2(q[2] * (1 + 0.05 * Math.sin(f * 0.9 + j))) + " " + n2(q[2] * (1 + 0.16 * Math.sin(f * 0.75 + j * 1.9 + i2))) + ")" }, t);
        });
        SM[i2].forEach(function(c, j) {
          var u = (f * 0.02 + j / 6) % 1;
          put(c, sm > 0.02 ? { opacity: n2(0.72 * sm * Math.min(1, u * 6) * (1 - u)), transform: "translate(" + n1(x2 + 34 * Math.sin(u * 5 + j + i2)) + " " + n1(y - 26 - u * 330 * (0.5 + 0.5 * sm)) + ") scale(" + n2(0.55 + u * 1.5) + ")" } : { opacity: 0 }, t);
        });
      });
      s.eggs.forEach(function(q, i2) {
        var on = f >= q.on && f < q.off;
        put(EG[i2].g, on ? { opacity: 1, transform: "translate(" + n1(key(q.k, f, 1)) + " " + n1(key(q.k, f, 2)) + ") rotate(" + n1(key(q.k, f, 3)) + ") scale(" + (q.s || 1) + ")" } : { opacity: 0 }, t);
        if (on) {
          EG[i2].set(put, key(q.d || [[0, 3]], f, 1), t);
          if (EG[i2].b) put(EG[i2].b, { opacity: f >= q.bite ? 1 : 0 }, t);
        }
      });
      s.plates.forEach(function(q, i2) {
        var on = f >= q.on && f < q.off, d = step(q.d, f, 1);
        put(PL[i2].g, on ? { opacity: 1, transform: "translate(" + n1(key(q.k, f, 1)) + " " + n1(key(q.k, f, 2)) + ") rotate(" + n1(key(q.k, f, 3)) + ")" } : { opacity: 0 }, t);
        put(PL[i2].e, { opacity: d < 0 ? 0 : 1 }, t);
        if (on && d >= 0) PL[i2].set(put, d, t);
      });
      put(lid, f >= s.lid[0][0] ? { opacity: 1, transform: "translate(" + n1(key(s.lid, f, 1)) + " " + n1(key(s.lid, f, 2)) + ") rotate(" + n1(key(s.lid, f, 3)) + ")" } : { opacity: 0 }, t);
      wa.forEach(function(w, i2) {
        var on = f >= s.water[0] && f < s.water[1], u = (f * 0.05 + i2 * 0.37) % 1;
        put(w, on ? { opacity: 0.85, transform: "translate(" + (-120 + i2 * 97 % 1560) + " " + n1(250 + u * 1080) + ")" } : { opacity: 0 }, t);
      });
      var sa = key(s.steam, f, 1);
      st.forEach(function(c, i2) {
        put(c, sa > 0.01 ? { opacity: n2(sa * (0.7 + 0.3 * Math.sin(i2 * 2.3 + f * 0.04))), transform: "translate(" + n1(-140 + i2 * 173 % 1580 + 40 * Math.sin(f * 0.03 + i2)) + " " + n1(1300 - (i2 * 211 + f * 2.2) % 900) + ")" } : { opacity: 0 }, t);
      });
      s.ding.forEach(function(q, i2) {
        var u = f - q[0];
        put(DI[i2], u >= 0 && u < 12 ? { opacity: n2(1 - u / 12), transform: "translate(" + q[1] + " " + q[2] + ") scale(" + n2(0.8 + u * 0.05) + ")" } : { opacity: 0 }, t);
      });
      (s.tick || []).forEach(function(q, i2) {
        var u = f - q[0];
        PF[i2].forEach(function(c, j) {
          var w = u - j * 1.5;
          put(c, w >= 0 && w < 18 ? { opacity: n2(0.95 * (1 - w / 18)), transform: "translate(" + n1(q[1] - 70 + [-44, 40, -12, 18][j] * (1 + w / 20)) + " " + n1(q[2] - 60 - w * 6) + ") scale(" + n2(0.95 + w * 0.06) + ")" } : { opacity: 0 }, t);
        });
        put(TK[i2], u >= 0 && u < 9 ? { opacity: n2(1 - u / 9), transform: "translate(" + q[1] + " " + q[2] + ") scale(" + n2(0.9 + u * 0.05) + ")" } : { opacity: 0 }, t);
      });
      s.crumbs.forEach(function(q, i2) {
        CR[i2].forEach(function(c, j) {
          var u = f - q[0];
          if (u < 0 || u > 26) return put(c, { opacity: 0 }, t);
          put(c, { opacity: 1, transform: "translate(" + n1(q[1] + (j * 37 % 13 - 6) * u) + " " + n1(q[2] + (-5 - j * 5 % 6) * u + 0.75 * u * u) + ") rotate(" + j * 40 + ")" }, t);
        });
      });
      var v = f - s.splat[0];
      put(sp, v >= 0 ? { opacity: 1, transform: "translate(" + s.splat[1] + " " + n1(s.splat[2] + Math.min(420, v * 1.1)) + ")" } : { opacity: 0 }, t);
      if (v >= 0) put(spr, { y: n1(-Math.min(90, v * 1.1)), height: n1(10 + Math.min(90, v * 1.1)) }, t);
    });
    return { top: 0, outline: [[0, 0], [1080, 0], [1080, 1920], [0, 1920]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
