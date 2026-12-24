(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", TEAL = "#2EE6D6", LIME = "#D4F25A", N = 0;
  var OUT = "M250 1150C250 1000 150 960 90 800C0 560 60 120 480 90C800 70 930 200 940 380C942 440 935 460 950 500L1030 640C1040 680 1000 690 960 690C985 720 985 745 960 760C985 785 975 820 945 828C960 870 950 930 880 950C800 965 740 960 700 1000L700 1150Z";
  var CAV = "M150 800C70 620 110 190 480 170C760 160 850 260 850 420L850 800Z";
  function n1(v) {
    return Math.round(v * 10) / 10;
  }
  function key(ks, f, j) {
    j = j || 1;
    if (!ks || !ks.length) return 0;
    if (f <= ks[0][0]) return ks[0][j];
    for (var i = 1; i < ks.length; i++) if (f < ks[i][0]) {
      var a = ks[i - 1], b = ks[i];
      return a[j] + (b[j] - a[j]) * (f - a[0]) / Math.max(1, b[0] - a[0]);
    }
    return ks[ks.length - 1][j];
  }
  function txt(g, x, y, size, fill, str, extra) {
    var a = { x, y, "font-size": size, "font-weight": 800, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill };
    for (var q in extra || {}) a[q] = extra[q];
    var t = el("text", a, g);
    t.textContent = str;
    return t;
  }
  function putter(tl) {
    var last = {};
    return function(nd, id, attr, t) {
      var str = JSON.stringify(attr);
      if (last[id] === str) return;
      last[id] = str;
      var u = {}, at = {};
      for (var q in attr) if (q === "opacity") u.opacity = attr[q];
      else at[q] = attr[q];
      u.attr = at;
      tl.set(nd, u, t);
    };
  }
  function page(g, i, dk) {
    el("rect", { x: -36, y: -25, width: 72, height: 50, rx: 4, fill: (dk ? ["#64794F", "#586C45", "#6E8458"] : ["#FBFCFE", "#E8EDF6", "#F4F1FA"])[i % 3], stroke: INK, "stroke-width": 4.5 }, g);
    el("path", { d: "M-25 -10H25M-25 2H25M-25 14H" + (i % 2 ? 4 : 16), stroke: dk ? "#3C4D2B" : "#8FA3C8", "stroke-width": 4 }, g);
    return g;
  }
  S.registerProp("ch2_focus/heads", function(s, k) {
    var o = k.body, uid = "hd" + N++, df = el("defs", {}, o), mid = s.heads[1].y + 30;
    var bg = s.heads.map(function(h, i) {
      var y = i ? mid : -400, H = i ? 2200 : mid + 400, c = i ? "#48651E" : "#4A4688", c2 = i ? "#3C3F78" : "#F2A48E";
      el("rect", { x: -300, y, width: 2100, height: H, fill: c }, o);
      var b2 = el("rect", { x: -300, y, width: 2100, height: H, fill: c2, opacity: 0 }, o);
      var pat = el("g", { opacity: 0.16, fill: "none", stroke: "#fff", "stroke-width": 10 }, o);
      for (var q = 0; q < 5; q++) el("circle", { cx: h.x + 480, cy: h.y + 480, r: 640 + q * 110 }, pat);
      return b2;
    });
    el("rect", { x: -300, y: mid - 7, width: 2100, height: 14, fill: INK }, o);
    var HD = s.heads.map(function(h, hi) {
      var ari = !hi, g = el("g", { transform: "translate(" + h.x + " " + h.y + ")" }, o), skin = ari ? "#F2F5F7" : "#E9ECE2", ac = ari ? TEAL : LIME, cp = el("clipPath", { id: uid + "c" + hi }, df), cq = el("clipPath", { id: uid + "e" + hi }, df), i, r = {};
      el("path", { d: CAV }, cp);
      el("ellipse", { cx: 882, cy: 470, rx: 64, ry: 80 }, cq);
      if (!ari) el("path", { d: "M130 250C-10 200 -90 330 -70 520C-40 470 0 460 70 500Z", fill: skin, stroke: INK, "stroke-width": 12, "stroke-linejoin": "round" }, g);
      if (ari) el("path", { d: "M250 1120C190 990 60 900 20 700C-30 380 90 40 480 36C640 32 780 70 860 150", fill: "none", stroke: INK, "stroke-width": 66, "stroke-linecap": "round" }, g), el("path", { d: "M250 1120C190 990 60 900 20 700C-30 380 90 40 480 36C640 32 780 70 860 150", fill: "none", stroke: "#1E8F8C", "stroke-width": 46, "stroke-linecap": "round" }, g);
      el("path", { d: OUT, fill: skin, stroke: INK, "stroke-width": 14, "stroke-linejoin": "round" }, g);
      r.mouth = el("path", { fill: "none", stroke: INK, "stroke-width": 10, "stroke-linecap": "round" }, g);
      el("path", { d: CAV, fill: ari ? "#5D5A9E" : "#5F7F2A" }, g);
      var rm = el("g", { "clip-path": "url(#" + uid + "c" + hi + ")" }, g);
      for (i = 0; i < 9; i++) el("path", { d: "M" + (110 + i * 90) + " 150V800", stroke: ari ? "#6F6CB4" : "#6C8D34", "stroke-width": 8 }, rm);
      el("rect", { x: 60, y: 776, width: 820, height: 30, fill: ari ? "#3B3870" : "#48651E" }, rm);
      r.ex = el("g", { transform: "translate(" + (ari ? 610 : 712) + " 372) rotate(4)" }, rm);
      el("rect", { x: -88, y: -66, width: 176, height: 132, rx: 8, fill: "#FFF6DF", stroke: INK, "stroke-width": 7 }, r.ex);
      el("circle", { cx: 0, cy: -66, r: 12, fill: "#FF5F7A", stroke: INK, "stroke-width": 5 }, r.ex);
      txt(r.ex, 0, -4, 50, INK, "EXAM");
      txt(r.ex, 0, 48, 50, "#D93A5B", "8:00");
      r.dawn = el("path", { d: CAV, fill: "#FFC9A8", opacity: 0 }, rm);
      if (ari) {
        r.dr = [];
        for (i = 0; i < 20; i++) {
          var x = 176 + i % 4 * 84, y = 372 + Math.floor(i / 4) * 80;
          el("rect", { x, y, width: 78, height: 74, rx: 6, fill: "#8D8AC6", stroke: INK, "stroke-width": 5 }, rm);
          var L = el("rect", { x, y, width: 78, height: 74, rx: 6, fill: "#FFE3C2", stroke: INK, "stroke-width": 5, opacity: 0 }, rm);
          el("rect", { x: x + 26, y: y + 32, width: 26, height: 9, rx: 4, fill: INK }, rm);
          r.dr.push(L);
        }
        r.op = (s.opens || []).map(function(q) {
          var x2 = 176 + q[2] % 4 * 84, y2 = 372 + Math.floor(q[2] / 4) * 80, z = el("g", { opacity: 0 }, rm);
          el("rect", { x: x2 - 4, y: y2 + 12, width: 94, height: 74, rx: 6, fill: "#B9B6E6", stroke: INK, "stroke-width": 6 }, z);
          page(el("g", { transform: "translate(" + (x2 + 42) + " " + (y2 + 2) + ") rotate(-8)" }, z), 0);
          el("rect", { x: x2 - 4, y: y2 + 30, width: 94, height: 56, rx: 6, fill: "#B9B6E6", stroke: INK, "stroke-width": 6 }, z);
          return z;
        });
      } else {
        el("rect", { x: 146, y: 540, width: 126, height: 242, fill: "#26380E", stroke: INK, "stroke-width": 7 }, rm);
        r.door = el("rect", { x: 146, y: 540, width: 126, height: 242, fill: "#3F5A1C", stroke: INK, "stroke-width": 7 }, rm);
        r.shelf = el("g", {}, rm);
        el("rect", { x: 150, y: 372, width: 250, height: 18, fill: "#C9D98A", stroke: INK, "stroke-width": 5 }, r.shelf);
        r.books = el("g", {}, rm);
        ["#D4F25A", "#F4F7FA", "#8FB23C", "#F4F7FA", "#D4F25A", "#8FB23C"].forEach(function(c, i2) {
          el("rect", { x: 186 + i2 * 32, y: 290 + i2 % 3 * 10, width: 28, height: 82 - i2 % 3 * 10, fill: c, stroke: INK, "stroke-width": 5 }, r.books);
        });
        el("rect", { x: 560, y: 150, width: 150, height: 54, fill: "#26380E", stroke: INK, "stroke-width": 7 }, rm);
        r.hatch = el("rect", { x: 556, y: 196, width: 158, height: 18, rx: 5, fill: "#C9D98A", stroke: INK, "stroke-width": 5 }, rm);
        el("path", { d: "M470 160V300", stroke: INK, "stroke-width": 7 }, rm);
        r.lampG = el("circle", { cx: 470, cy: 326, r: 110, fill: "#F0FFB0", opacity: 0.28 }, rm);
        el("circle", { cx: 470, cy: 326, r: 28, fill: "#F0FFB0", stroke: INK, "stroke-width": 6 }, rm);
      }
      var P = [], MX = hi ? 92 : 26;
      for (var row = 0; row < 14; row++) for (i = -6; i <= 6; i++) {
        var px = h.cx + i * 58 + (row % 2 ? 29 : 0), py = 762 - row * 40;
        if (px < 200 || px > 812 || py < 236 || py < 330 && (px < 300 || px > 740)) continue;
        P.push({ x: px, y: py, k: row + Math.abs(px - h.cx) / 58 * 0.95 });
      }
      P.sort(function(a, b) {
        return a.k - b.k;
      });
      P = P.slice(0, MX);
      var hg = el("g", {}, rm);
      r.P = P.map(function(p, i2) {
        var q = page(el("g", { opacity: 0 }, hg), i2, hi);
        p.g = q;
        p.r = i2 * 47 % 37 - 18;
        p.on = -99;
        p.off = 1e9;
        var st = false;
        for (var f = 0; f < T.totalFrames; f++) {
          var v = key(h.heap, f) > i2;
          if (v && !st) {
            p.on = f ? f : -99;
            st = true;
          } else if (!v && st) {
            p.off = f;
            break;
          }
        }
        if (!st) p.on = 1e9;
        return p;
      });
      r.shade = el("path", { d: CAV, fill: ari ? "#141440" : "#0C1406", opacity: 0 }, rm);
      el("path", { d: CAV, fill: "none", stroke: INK, "stroke-width": 12 }, g);
      if (ari) {
        el("circle", { cx: 440, cy: 892, r: 84, fill: TEAL, stroke: INK, "stroke-width": 12 }, g);
        el("circle", { cx: 440, cy: 892, r: 46, fill: "#12304A", stroke: INK, "stroke-width": 8 }, g);
      } else {
        el("path", { d: "M480 940C400 960 360 900 372 860C384 816 470 812 486 862C492 890 470 900 456 890", fill: skin, stroke: INK, "stroke-width": 11, "stroke-linecap": "round" }, g);
        r.ear = el("ellipse", { cx: 430, cy: 884, rx: 26, ry: 32, fill: INK }, g);
      }
      r.fall = el("g", {}, g);
      r.F = h.burst ? P.slice(0, 60).map(function(p, i2) {
        return page(el("g", { opacity: 0 }, r.fall), i2, 1);
      }) : [];
      el("ellipse", { cx: 882, cy: 470, rx: 64, ry: 80, fill: "#fff", stroke: INK, "stroke-width": 11 }, g);
      var eg = el("g", { "clip-path": "url(#" + uid + "e" + hi + ")" }, g);
      r.pu = el("circle", { cx: 900, cy: 474, r: 28, fill: INK }, eg);
      r.lid = el("rect", { x: 810, y: 384, width: 150, height: 10, fill: ari ? "#CBD5E2" : "#C6CDB4", stroke: INK, "stroke-width": 9 }, eg);
      el("ellipse", { cx: 882, cy: 470, rx: 64, ry: 80, fill: "none", stroke: INK, "stroke-width": 11 }, g);
      if (!ari) {
        el("ellipse", { cx: 884, cy: 474, rx: 98, ry: 112, fill: "none", stroke: INK, "stroke-width": 22 }, g);
        el("ellipse", { cx: 884, cy: 474, rx: 98, ry: 112, fill: "none", stroke: LIME, "stroke-width": 11 }, g);
        r.pen = el("path", { fill: "none", stroke: "#FF6F91", "stroke-width": 15, "stroke-linecap": "round", opacity: 0 }, g);
        r.bits = [0, 1].map(function() {
          return el("path", { d: "M-26 0H26", stroke: "#FF6F91", "stroke-width": 15, "stroke-linecap": "round", opacity: 0 }, g);
        });
      }
      txt(g, 482, 1066, 80, ari ? "#12807C" : "#5F7A16", h.who);
      r.clock = (h.clock || []).map(function(c) {
        return txt(g, 480, 268, 66, "#fff", c[1], { opacity: 0, stroke: INK, "stroke-width": 12, "paint-order": "stroke" });
      });
      r.tk = h.ticks.map(function(f, i2) {
        var q = el("g", { opacity: 0 }, g);
        el("circle", { cx: 0, cy: 0, r: 33, fill: ac, stroke: INK, "stroke-width": 7 }, q);
        el("path", { d: "M-15 1L-4 13L16 -12", stroke: INK, "stroke-width": 9, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, q);
        return q;
      });
      r.cd = (h.cards || []).map(function() {
        var q = el("g", { opacity: 0 }, g);
        el("rect", { x: -58, y: -72, width: 116, height: 144, rx: 12, fill: "#fff", stroke: INK, "stroke-width": 8 }, q);
        txt(q, 0, 36, 104, INK, "?");
        return q;
      });
      r.mk = txt(g, 480, 318, 176, ac, h.mark[1], { opacity: 0, stroke: INK, "stroke-width": 22, "paint-order": "stroke", "stroke-linejoin": "round" });
      return r;
    });
    var hA = s.heads[0], TX = hA.x + 960, TY = hA.y + 1048;
    el("path", { d: "M" + (TX - 78) + " " + (TY + 14) + "V" + mid + "M" + (TX + 78) + " " + (TY + 14) + "V" + mid, stroke: INK, "stroke-width": 20 }, o);
    el("rect", { x: TX - 108, y: TY, width: 216, height: 22, rx: 7, fill: "#8D8AC6", stroke: INK, "stroke-width": 8 }, o);
    el("rect", { x: TX - 54, y: TY - 176, width: 108, height: 176, rx: 18, fill: "#2A2757", stroke: INK, "stroke-width": 10 }, o);
    var ph = el("g", { opacity: 0, transform: "translate(" + (hA.x + 960) + " " + (hA.y + 960) + ")" }, o);
    el("path", { d: "M-30 -90L-160 -470L10 -470L50 -90Z", fill: "#9C8FFF", opacity: 0.4 }, ph);
    el("rect", { x: -54, y: -88, width: 108, height: 176, rx: 18, fill: "#7B6CFF", stroke: INK, "stroke-width": 10 }, ph);
    txt(ph, 0, 34, 96, "#fff", "!");
    var pr = el("g", { opacity: 0 }, o), prS = el("path", { stroke: TEAL, "stroke-width": 8, fill: "none" }, pr), pA = page(el("g", {}, pr), 0), pB = page(el("g", {}, pr), 2);
    var ccp = el("clipPath", { id: uid + "cur" }, df), CB = mid + 58;
    el("rect", { x: -300, y: -700, width: 2100, height: CB + 700 }, ccp);
    var cur = el("g", { "clip-path": "url(#" + uid + "cur)" }, o);
    el("rect", { x: -300, y: -700, width: 2100, height: CB + 700, fill: "#48651E" }, cur);
    var cg = el("g", { opacity: 0.16, fill: "none", stroke: "#fff", "stroke-width": 10 }, cur);
    for (var ci = 0; ci < 5; ci++) el("circle", { cx: s.heads[1].x + 480, cy: s.heads[1].y + 480, r: 640 + ci * 110 }, cg);
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      var put = putter(tl);
      for (var f = 0; f < T.totalFrames; f++) {
        var t = Math.max(0, f / FPS - 6e-4);
        put(bg[0], "bg0", { opacity: n1(key(s.dawn, f) * 10) / 10 }, t);
        put(bg[1], "bg1", { opacity: n1(key(s.dusk, f) * 10) / 10 }, t);
        s.heads.forEach(function(h, hi) {
          var r = HD[hi], op = key(h.lid, f), H = 160 * (1 - op) + 8;
          put(r.lid, "lid" + hi, { height: n1(H) }, t);
          put(r.pu, "pu" + hi, { cx: n1(900 + 8 * Math.sin(f / 23 + hi)), cy: n1(474 + 6 * Math.sin(f / 31)) }, t);
          put(r.ex, "ex" + hi, { opacity: f < h.cards[0][0] ? 1 : 0 }, t);
          put(r.shade, "sh" + hi, { opacity: n1(key(h.dim, f) * 100) / 100 }, t);
          var yw = key(h.yawn, f);
          put(r.mouth, "m" + hi, { d: yw > 0.05 ? "M900 768Q" + n1(930) + " " + n1(768 - 34 * yw) + " 962 764Q940 " + n1(768 + 50 * yw) + " 900 768Z" : key(h.smile, f) > 0.5 ? "M884 748Q914 782 960 762" : "M890 768Q920 760 960 764" }, t);
          r.P.forEach(function(p, i) {
            var a = { opacity: 0 };
            if (f >= p.on && f < p.off && !(h.burst && f >= h.burst + i % 30 * 0.7)) {
              var q = Math.min(1, (f - p.on + 1) / 9), sx = key(h.heap, p.on, 2), sy = key(h.heap, p.on, 3), le = key(h.lean, f), jig = key(h.jig, f) * Math.sin(f * 1.3 + i) * 3;
              a = { opacity: 1, transform: "translate(" + n1(sx + (p.x - sx) * q + le * (762 - p.y) / 60 + jig) + " " + n1(sy + (p.y - sy) * q * q) + ") rotate(" + n1(p.r + (1 - q) * 160 + le) + ")" };
            } else if (f >= p.off && f < p.off + 11 && !hi) {
              q = (f - p.off) / 11;
              a = { opacity: 1, transform: "translate(" + n1(p.x + (300 - p.x) * q) + " " + n1(p.y + (540 - p.y) * q - 90 * Math.sin(Math.PI * q)) + ") rotate(" + n1(-200 * q) + ")" };
            } else if (h.burst && f >= h.burst + i % 30 * 0.7 && f < h.burst + i % 30 * 0.7 + 8 && f >= p.on) {
              q = (f - h.burst - i % 30 * 0.7) / 8;
              a = { opacity: 1, transform: "translate(" + n1(p.x + (430 - p.x) * q) + " " + n1(p.y + (790 - p.y) * q) + ") scale(" + n1(1 - 0.4 * q) + ")" };
            }
            put(p.g, "p" + hi + "_" + i, a, t);
          });
          r.F.forEach(function(g, i) {
            var u2 = f - h.burst - 6 - i * 0.9;
            put(g, "f" + i, u2 >= 0 && u2 < 70 ? { opacity: 1, transform: "translate(" + n1(430 + (i * 53 % 41 - 20) * 0.75 * u2) + " " + n1(890 - i % 5 * 2.4 * u2 + 0.62 * u2 * u2) + ") rotate(" + n1(u2 * (i % 2 ? 9 : -11)) + ")" } : { opacity: 0 }, t);
          });
          (h.clock || []).forEach(function(c, i) {
            var nx = h.clock[i + 1];
            put(r.clock[i], "ck" + hi + i, { opacity: c[1] && f >= c[0] && (!nx || f < nx[0]) ? 1 : 0 }, t);
          });
          h.ticks.forEach(function(tf, i) {
            var on2 = f >= tf && f < h.mark[0], z = on2 ? 1 + 0.5 * Math.max(0, 1 - (f - tf) / 7) : 1;
            put(r.tk[i], "tk" + hi + i, { opacity: on2 ? 1 : 0, transform: "translate(" + (328 + i * 78) + " 250) scale(" + n1(z * 10) / 10 + ")" }, t);
          });
          (h.cards || []).forEach(function(c, i) {
            var u2 = f - c[0];
            put(r.cd[i], "cd" + hi + i, u2 >= 0 && f < c[1] ? { opacity: 1, transform: "translate(" + (hi ? 690 : 742) + " " + n1(400 - 210 * Math.pow(Math.max(0, 1 - u2 / 6), 2)) + ") rotate(" + n1(5 * Math.sin(f * 0.35 + i)) + ")" } : { opacity: 0 }, t);
          });
          var mz = f >= h.mark[0] ? 1 + 0.4 * Math.max(0, 1 - (f - h.mark[0]) / 8) : 1;
          put(r.mk, "mk" + hi, { opacity: f >= h.mark[0] ? 1 : 0, transform: "translate(" + n1(480 * (1 - mz)) + " " + n1(260 * (1 - mz)) + ") scale(" + n1(mz * 100) / 100 + ")" }, t);
          if (!hi) {
            put(r.dawn, "dawn", { opacity: n1(key(s.dawn, f) * 3) / 10 }, t);
            r.dr.forEach(function(q, i) {
              put(q, "dr" + i, { opacity: f >= (s.lit[i] == null ? 1e9 : s.lit[i]) ? 1 : 0 }, t);
            });
            r.op.forEach(function(q, i) {
              var c = s.opens[i];
              put(q, "op" + i, { opacity: f >= c[0] && f < c[1] ? 1 : 0 }, t);
            });
          } else {
            put(r.door, "door", { width: n1(126 - 108 * Math.min(1, Math.max(0, (f - s.kick) / 3))) }, t);
            var sn = Math.min(1, Math.max(0, (f - s.chute) / 7));
            put(r.shelf, "shelf", { transform: "rotate(" + n1(38 * sn) + " 150 380)" }, t);
            put(r.books, "books", { transform: "translate(" + n1(120 * sn) + " " + n1(330 * sn * sn) + ") rotate(" + n1(30 * sn) + " 280 332)", opacity: sn >= 1 ? 0 : 1 }, t);
            put(r.hatch, "hatch", { transform: "rotate(" + n1(100 * Math.min(1, Math.max(0, (f - s.chute) / 4))) + " 556 205)" }, t);
            put(r.lampG, "lampG", { opacity: n1((0.24 + 0.06 * Math.sin(f / 6)) * (1 - key(s.dusk, f)) * 100) / 100 }, t);
            var pv = s.pencil, on = f >= pv[0] && f < pv[1], h2 = 150 * op, b = on ? 14 + 34 * Math.min(1, (f - pv[0]) / (pv[1] - pv[0])) : 0;
            put(r.pen, "pen", on ? { opacity: 1, d: "M882 548Q" + n1(882 + b) + " " + n1(548 - h2 / 2) + " 882 " + n1(548 - h2) } : { opacity: 0 }, t);
            r.bits.forEach(function(q, i) {
              var u2 = f - pv[1];
              put(q, "bit" + i, u2 >= 0 && u2 < 34 ? { opacity: 1, transform: "translate(" + n1(880 + (i ? 7 : -9) * u2) + " " + n1(480 - 9 * u2 + 0.75 * u2 * u2) + ") rotate(" + n1(u2 * 24 + 90) + ")" } : { opacity: 0 }, t);
            });
          }
        });
        var cz = Math.min(1, Math.max(0, (f - s.curtain) / 11));
        put(cur, "cur", { transform: "translate(0 " + n1(-(mid + 800) * cz * cz) + ")", opacity: cz >= 1 ? 0 : 1 }, t);
        put(ph, "ph", { opacity: f >= s.phone[0] && f < s.phone[1] ? 1 : 0, transform: "translate(" + n1(hA.x + 960 + (f < s.phone[0] + 40 ? 5 * Math.sin(f * 2.4) : 0)) + " " + (hA.y + 960) + ")" }, t);
        var u = Math.min(1, Math.max(0, (f - s.pair[0]) / 9)), v = Math.min(1, Math.max(0, (f - s.pair[1]) / 8)), X1 = hA.x + 300 + 300 * u, Y1 = hA.y + 560 - 70 * u, X2 = hA.x + 300 + 400 * v, Y2 = hA.y + 640 - 100 * v;
        if (s.pairTo) {
          var h1 = Math.min(1, Math.max(0, (f - s.pair[1]) / 6)), wv = 3 * Math.sin(f / 5) * h1;
          X1 += (s.pairTo[0] - X1) * h1;
          Y1 += (key(s.pairTo[2], f) - Y1) * h1 + wv;
          X2 += (s.pairTo[1] - X2) * v;
          Y2 += (key(s.pairTo[2], f) + (s.pairTo[3] || 0) - Y2) * v - wv * 0.5;
        }
        put(pr, "pr", { opacity: f >= s.pair[0] && f < s.pair[2] ? 1 : 0 }, t);
        put(pA, "pA", { transform: "translate(" + n1(X1) + " " + n1(Y1) + ") scale(1.5) rotate(-6)" }, t);
        put(pB, "pB", { transform: "translate(" + n1(X2) + " " + n1(Y2) + ") scale(1.5) rotate(9)" }, t);
        put(prS, "prS", { d: "M" + n1(X1) + " " + n1(Y1) + "Q" + n1((X1 + X2) / 2) + " " + n1((Y1 + Y2) / 2 + 60 * (1 - v)) + " " + n1(X2) + " " + n1(Y2) }, t);
      }
    });
    return { top: 0, outline: [[0, 0], [1480, 0], [1480, 3100], [0, 3100]] };
  });
  S.registerProp("ch2_focus/headfront", function(s, k) {
    var o = k.body, h = s.heads[1], fr = el("g", { opacity: 0 }, o), i;
    for (i = 0; i < 15; i++) page(el("g", { transform: "translate(" + (h.x + s.bury[2] - 170 + i % 8 * 50 - (i > 7 ? -25 : 0)) + " " + (h.y + 762 - (i > 7 ? 44 : 0)) + ") rotate(" + (i * 41 % 33 - 16) + ")" }, fr), i, 1);
    var bl = s.blanket, bp = el("path", { fill: "#56627E", stroke: INK, "stroke-width": 9, "stroke-linejoin": "round", opacity: 0 }, o), bf = el("path", { fill: "none", stroke: "#7C89A8", "stroke-width": 6, "stroke-linecap": "round", opacity: 0 }, o);
    var HELD = [[-74, 0], [74, 0], [90, 166], [-90, 166]], LAID = [[-126, -66], [104, -60], [136, 0], [-146, 0]];
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      var put = putter(tl);
      for (var f = 0; f < T.totalFrames; f++) {
        var t = Math.max(0, f / FPS - 6e-4);
        put(fr, "fr", { opacity: f >= s.bury[0] && f < s.bury[1] ? 1 : 0 }, t);
        if (!bl) continue;
        if (f < bl.from) {
          put(bp, "bp", { opacity: 0 }, t);
          continue;
        }
        var u = Math.min(1, Math.max(0, (f - bl.down[0]) / (bl.down[1] - bl.down[0]))), e = u * u * (3 - 2 * u), br = 9 * Math.sin((f - bl.down[1]) / 5) * u, sw = 7 * Math.sin(f / 3) * (1 - u), q = HELD.map(function(c, i2) {
          return [bl.held[0] + c[0] + (i2 > 1 ? sw : 0) + (bl.on[0] + LAID[i2][0] - bl.held[0] - c[0]) * e, bl.held[1] + c[1] + (bl.on[1] + LAID[i2][1] - bl.held[1] - c[1]) * e - (i2 < 2 ? br : 0)];
        }), P2 = function(a) {
          return n1(a[0]) + " " + n1(a[1]);
        }, mx = (q[0][0] + q[1][0]) / 2, my = (q[0][1] + q[1][1]) / 2;
        put(bp, "bp", { opacity: 1, d: "M" + P2(q[0]) + "Q" + n1(mx) + " " + n1(my + 26 - 60 * e - br) + " " + P2(q[1]) + "L" + P2(q[2]) + "Q" + n1((q[2][0] + q[3][0]) / 2) + " " + n1(q[2][1] + 14 * (1 - e)) + " " + P2(q[3]) + "Z" }, t);
        put(bf, "bf", { opacity: 1, d: "M" + n1(q[0][0] * 0.7 + q[1][0] * 0.3) + " " + n1(my + 34 - 26 * e - br) + "L" + n1(q[3][0] * 0.7 + q[2][0] * 0.3) + " " + n1(q[3][1] - 26) + "M" + n1(q[0][0] * 0.35 + q[1][0] * 0.65) + " " + n1(my + 34 - 26 * e - br) + "L" + n1(q[3][0] * 0.35 + q[2][0] * 0.65) + " " + n1(q[3][1] - 26) }, t);
      }
    });
    return { top: 0, outline: [[0, 0], [1480, 0], [1480, 3100], [0, 3100]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
