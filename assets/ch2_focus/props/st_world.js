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
  S.registerProp("ch2_focus/st_world", function(s, k) {
    var o = k.body, i, m, G = s.gy, X = s.shelter, sk = el("linearGradient", { id: "stA", x1: 0, y1: 0, x2: 0, y2: 1 }, o);
    [[0, "#2F5D6B"], [0.45, "#6FA39A"], [0.8, "#CFE0A8"], [1, "#EEF3C6"]].forEach(function(q) {
      el("stop", { offset: q[0], "stop-color": q[1] }, sk);
    });
    el("rect", { x: -1400, y: -700, width: 5200, height: G + 700, fill: "url(#stA)" }, o);
    var cl = [];
    for (i = 0; i < 16; i++) cl.push({ x: -900 + i * 290, n: el("path", { d: "M-260 0q-70 -10 -60 -76t96 -66q34 -84 138 -66q92 -62 168 12q112 -16 118 78t-104 118Z", fill: i % 2 ? "#41486B" : "#535B80", transform: "translate(0 0)" }, o), y: 60 + i * 97 % 170 });
    for (i = 0; i < 12; i++) el("ellipse", { cx: -900 + i * 420, cy: G + 10, rx: 360, ry: 90 + i * 43 % 70, fill: i % 2 ? "#A9BC7C" : "#9CB274" }, o);
    var fh = el("g", { transform: "translate(" + (X + 800) + " " + G + ")" }, o);
    el("rect", { x: -130, y: -250, width: 260, height: 250, fill: "#D8574F", stroke: INK, "stroke-width": 13 }, fh);
    el("path", { d: "M-160 -244L0 -390L160 -244Z", fill: "#5A3548", stroke: INK, "stroke-width": 13, "stroke-linejoin": "round" }, fh);
    el("rect", { x: -44, y: -190, width: 88, height: 84, fill: "#EEF3C6", stroke: INK, "stroke-width": 10 }, fh);
    el("path", { d: "M0 -190V-106M-44 -148H44", stroke: INK, "stroke-width": 8 }, fh);
    var tw = el("g", {}, o), bd = el("path", { fill: "#4B4A72", stroke: INK, "stroke-width": 26, "stroke-linejoin": "round" }, tw), rg = [];
    for (i = 0; i < 17; i++) rg.push(el("ellipse", { fill: ["#4B4A72", "#5C5B87", "#3E3D61"][i % 3] }, tw));
    var sw = [];
    for (i = 0; i < 9; i++) sw.push(el("path", { fill: "none", stroke: "#8E90BE", "stroke-width": 11, "stroke-linecap": "round" }, tw));
    var db = [];
    for (i = 0; i < 13; i++) db.push(el("path", { d: i % 3 ? "M-26 -7H26V7H-26Z" : "M-20 -20L22 -12L14 20L-22 14Z", fill: ["#C98A5B", "#EEF3C6", "#D8574F"][i % 3], stroke: INK, "stroke-width": 7 }, tw));
    var hl = el("g", {}, o);
    for (i = 0; i < 12; i++) el("ellipse", { cx: -900 + i * 420, cy: G + 10, rx: 360, ry: 90 + i * 43 % 70, fill: i % 2 ? "#A9BC7C" : "#9CB274" }, hl);
    var dl = el("g", {}, o), ds = states(dl, s.dist, function(v) {
      var t = txt(dl, v[1], 0, 0, 104, "#F4F1FA");
      t.setAttribute("stroke", INK);
      t.setAttribute("stroke-width", 20);
      t.setAttribute("paint-order", "stroke");
      t.setAttribute("stroke-linejoin", "round");
      return t;
    });
    function shed(g) {
      el("path", { d: "M-90 0V-120H90V0Z", fill: "#C98A5B", stroke: INK, "stroke-width": 12 }, g);
      el("path", { d: "M-112 -114L0 -190L112 -114Z", fill: "#7C4B58", stroke: INK, "stroke-width": 12, "stroke-linejoin": "round" }, g);
      el("rect", { x: -28, y: -84, width: 56, height: 84, fill: "#5A3548", stroke: INK, "stroke-width": 9 }, g);
    }
    var sh = el("g", {}, o);
    shed(sh);
    el("rect", { x: -1400, y: G, width: 5200, height: 1500, fill: "#C9C872", stroke: INK, "stroke-width": 12 }, o);
    el("path", { d: "M-1400 " + (G + 60) + "H3800", stroke: "#A8935E", "stroke-width": 108 }, o);
    el("path", { d: "M-1400 " + (G + 34) + "H3800", stroke: "#BBA46B", "stroke-width": 20 }, o);
    var ps = s.posts.map(function(q) {
      var g = el("g", {}, o);
      el("path", { d: "M0 6V-150", stroke: INK, "stroke-width": 40, "stroke-linecap": "round" }, g);
      el("path", { d: "M0 0V-148", stroke: "#C98A5B", "stroke-width": 19, "stroke-linecap": "round" }, g);
      el("path", { d: "M-100 -108H100M-100 -56H100", stroke: INK, "stroke-width": 26 }, g);
      el("path", { d: "M-100 -108H100M-100 -56H100", stroke: "#D9A679", "stroke-width": 11 }, g);
      return { g, q };
    });
    if (s.sign) {
      var sg = el("g", { transform: "translate(" + s.sign + " " + G + ")" }, o);
      el("path", { d: "M0 6V-330", stroke: INK, "stroke-width": 38, "stroke-linecap": "round" }, sg);
      el("path", { d: "M0 0V-330", stroke: "#C98A5B", "stroke-width": 18 }, sg);
      el("path", { d: "M-150 -400H130L190 -330L130 -260H-150Z", fill: "#D8574F", stroke: INK, "stroke-width": 13, "stroke-linejoin": "round" }, sg);
      txt(sg, "CELLAR", 2, -308, 66, "#FFF9F2");
    }
    el("path", { d: "M" + (X - 330) + " " + (G + 6) + "Q" + (X - 200) + " " + (G - 110) + " " + (X - 150) + " " + (G - 110) + "H" + (X + 150) + "Q" + (X + 200) + " " + (G - 110) + " " + (X + 330) + " " + (G + 6) + "Z", fill: "#241C36", stroke: INK, "stroke-width": 13 }, o);
    var dr = [-1, 1].map(function(d) {
      var g = el("g", {}, o);
      el("path", { d: "M0 0H" + -d * 148 + "V-26H0Z", fill: "#D8574F", stroke: INK, "stroke-width": 12, "stroke-linejoin": "round" }, g);
      el("path", { d: "M" + -d * 30 + " -26V0M" + -d * 118 + " -26V0", stroke: "#5A3548", "stroke-width": 11 }, g);
      return g;
    });
    var cw = el("g", { opacity: 0 }, o);
    el("ellipse", { cx: 0, cy: 0, rx: 92, ry: 54, fill: "#F4F1FA", stroke: INK, "stroke-width": 11 }, cw);
    el("path", { d: "M-40 -30q30 -20 50 6t-34 28t-16 -34ZM30 6q24 -12 36 8t-24 20t-12 -28Z", fill: "#3B3560" }, cw);
    el("path", { d: "M-60 40l-24 44M-26 48l-6 48M34 48l16 46M66 36l38 34", stroke: INK, "stroke-width": 20, "stroke-linecap": "round" }, cw);
    el("path", { d: "M-60 40l-24 44M-26 48l-6 48M34 48l16 46M66 36l38 34", stroke: "#F4F1FA", "stroke-width": 8, "stroke-linecap": "round" }, cw);
    el("path", { d: "M84 -56h62q22 0 20 30t-34 30h-40Z", fill: "#F4F1FA", stroke: INK, "stroke-width": 11, "stroke-linejoin": "round" }, cw);
    el("ellipse", { cx: 146, cy: -14, rx: 28, ry: 20, fill: "#FF9CC4", stroke: INK, "stroke-width": 8 }, cw);
    el("circle", { cx: 118, cy: -36, r: 7, fill: INK }, cw);
    el("path", { d: "M92 -56l-22 -20M112 -58l2 -24", stroke: INK, "stroke-width": 12, "stroke-linecap": "round" }, cw);
    var C = s.cellar, cg = el("g", { transform: "translate(" + C.x + " " + C.y + ")" }, o);
    el("rect", { x: -1e3, y: -1700, width: 2e3, height: 3400, fill: "#5A3548" }, cg);
    for (i = 0; i < 12; i++) for (m = 0; m < 9; m++) el("rect", { x: -980 + m * 230 + i % 2 * 100, y: -1010 + i * 90, width: 214, height: 76, rx: 9, fill: (i * 3 + m) % 4 ? "#6B4155" : "#744A5E" }, cg);
    el("rect", { x: -1e3, y: -1100, width: 2e3, height: 100, fill: "#3A2338", stroke: INK, "stroke-width": 14 }, cg);
    el("rect", { x: -1e3, y: -1700, width: 2e3, height: 600, fill: "#2A1A2C" }, cg);
    el("rect", { x: -1e3, y: 0, width: 2e3, height: 1e3, fill: "#7D5A4E", stroke: INK, "stroke-width": 14 }, cg);
    el("path", { d: "M-1000 24H1000", stroke: "#97705F", "stroke-width": 22 }, cg);
    var gl = [430, 290, 170].map(function(r) {
      return el("circle", { cx: 0, cy: -700, r, fill: "#EAF7C9", opacity: 0.12 }, cg);
    });
    var ln = el("g", {}, cg);
    el("path", { d: "M0 -1010V-780", stroke: INK, "stroke-width": 12 }, ln);
    el("path", { d: "M-52 -780H52L40 -640H-40Z", fill: "#EAF7C9", stroke: INK, "stroke-width": 13, "stroke-linejoin": "round" }, ln);
    el("path", { d: "M-62 -780H62M-50 -640H50", stroke: INK, "stroke-width": 20, "stroke-linecap": "round" }, ln);
    [-1, 1].forEach(function(d) {
      for (m = 0; m < 2; m++) {
        var y = -470 - m * 210;
        el("path", { d: "M" + d * 290 + " " + y + "H" + d * 620, stroke: INK, "stroke-width": 30 }, cg);
        el("path", { d: "M" + d * 290 + " " + y + "H" + d * 620, stroke: "#A9775A", "stroke-width": 13 }, cg);
        for (i = 0; i < 3; i++) {
          var x = d * (340 + i * 92);
          el("rect", { x: x - 32, y: y - 104, width: 64, height: 90, rx: 13, fill: ["#8FC46B", "#E2685C", "#B58BE0"][(i + m) % 3], stroke: INK, "stroke-width": 10 }, cg);
          el("path", { d: "M" + (x - 28) + " " + (y - 108) + "H" + (x + 28), stroke: INK, "stroke-width": 22, "stroke-linecap": "round" }, cg);
        }
      }
    });
    bake(function(f, t, put) {
      var B = G - key(s.storm, f, 3);
      put(hl, { opacity: B < G - 5 ? 1 : 0 }, t);
      var x = key(s.storm, f, 1), z = key(s.storm, f, 2), w = key(s.wind, f, 1), top = -460;
      cl.forEach(function(c2, j2) {
        put(c2.n, { transform: "translate(" + n1(c2.x + f * (1.1 + j2 % 3 * 0.5) + 14 * Math.sin(f / 9 + j2)) + " " + c2.y + ")" }, t);
      });
      function cen(u2) {
        return x + (90 * Math.sin(u2 * 4 + f / 11) + 40 * Math.sin(u2 * 9 - f / 7)) * u2 * z;
      }
      function rad(u2) {
        return (46 + 420 * Math.pow(u2, 1.55)) * z;
      }
      var L = [], R = [];
      for (var j = 0; j <= 20; j++) {
        var u = j / 20, y = B + 4 - (B - top) * u;
        L.push(n1(cen(u) - rad(u)) + " " + n1(y));
        R.unshift(n1(cen(u) + rad(u)) + " " + n1(y));
      }
      put(bd, { d: "M" + L.concat(R).join("L") + "Z" }, t);
      rg.forEach(function(e, j2) {
        var u2 = 1 - j2 / 16, y2 = B + 6 - (B - top) * u2;
        put(e, { cx: n1(cen(u2)), cy: n1(y2), rx: n1(rad(u2) * (0.97 + 0.025 * Math.sin(f / 3 + j2 * 2))), ry: n1(12 + rad(u2) * 0.2) }, t);
      });
      sw.forEach(function(e, j2) {
        var u2 = 0.1 + 0.1 * j2, y2 = B - (B - top) * u2, r = rad(u2) * 0.86, a = f / 4 + j2 * 1.9, c2 = cen(u2), q2 = Math.cos(a);
        put(e, { d: "M" + n1(c2 + r * q2) + " " + n1(y2 + 14) + "Q" + n1(c2 + r * q2 * 0.4 - r * 0.3) + " " + n1(y2 + 34) + " " + n1(c2 + r * q2 - r * 0.9 * (q2 > 0 ? 1 : -1)) + " " + n1(y2 + 16), opacity: Math.sin(a) > -0.3 ? 1 : 0.25 }, t);
      });
      db.forEach(function(e, j2) {
        var u2 = 0.06 + 0.07 * j2, a = f / (6 + j2 % 3) + j2 * 2.1, r = rad(u2) + 46 * Math.min(1, z * 1.4);
        put(e, { opacity: Math.sin(a) > -0.35 ? 1 : 0, transform: "translate(" + n1(cen(u2) + r * Math.cos(a)) + " " + n1(B - (B - top) * u2 + 26 * Math.sin(a)) + ") rotate(" + n1(f * 9 + j2 * 50) + ") scale(" + n2(Math.min(1, 0.3 + z * 0.7)) + ")" }, t);
      });
      show(ds, f, t, put);
      var last = 99;
      s.dist.forEach(function(v) {
        if (f >= v[0]) last = f - v[0];
      });
      if (f < 8) last = 99;
      var hid = 0;
      s.distOff.forEach(function(q2) {
        if (f >= q2[0] && f < q2[1]) hid = 1;
      });
      put(dl, { opacity: hid ? 0 : 1, transform: "translate(" + n1(key(s.dl, f, 1)) + " " + n1(key(s.dl, f, 2)) + ") scale(" + n2(1 + 0.18 * Math.max(0, 1 - last / 7)) + ")" }, t);
      function suck(f0, x0, n, y0) {
        y0 = y0 || G;
        var a = f - f0, u2 = Math.max(0, Math.min(1, a / n)), an = u2 * 11, r = (1 - u2) * (x0 - x) + u2 * rad(0.55);
        return a < 0 ? [x0, y0, 0, 1] : [x + (a < 5 ? x0 - x : r * Math.cos(an)), y0 - 760 * Math.pow(u2, 1.3), a * 13, u2 >= 1 ? 0 : 1 - 0.45 * u2];
      }
      var q = suck(s.shed, s.shedx, 46, s.shedy);
      put(sh, { opacity: q[3] ? 1 : 0, transform: "translate(" + n1(q[0]) + " " + n1(q[1]) + ") rotate(" + n1(q[2]) + ") scale(" + n2((q[3] || 1) * s.shedz) + ")" }, t);
      q = suck(s.signOff, s.sign, 30);
      put(sg, { opacity: q[3] ? 1 : 0, transform: "translate(" + n1(q[0]) + " " + n1(q[1]) + ") rotate(" + n1(q[2]) + ") scale(" + n2(q[3] || 1) + ")" }, t);
      ps.forEach(function(p) {
        var q2 = suck(p.q[1], p.q[0], 34);
        put(p.g, { opacity: q2[3] ? 1 : 0, transform: "translate(" + n1(q2[0]) + " " + n1(q2[1]) + ") rotate(" + n1(q2[2]) + ") scale(" + n2(q2[3] || 1) + ")" }, t);
      });
      var dO = key(s.doors, f, 1), rt = 0;
      s.flick.forEach(function(q2) {
        if (f >= q2[0] && f < q2[1]) rt = 5 * Math.abs(Math.sin(f * 1.3));
      });
      dr.forEach(function(g, j2) {
        var d = j2 ? 1 : -1;
        put(g, { transform: "translate(" + (X + d * 150) + " " + (G - 108) + ") rotate(" + n1(d * (118 * dO + rt)) + ")" }, t);
      });
      var c = s.cow, u = (f - c.f0) / (c.f1 - c.f0);
      put(cw, u < 0 || u > 1 ? { opacity: 0 } : { opacity: 1, transform: "translate(" + n1(c.x0 + (c.x1 - c.x0) * u) + " " + n1(c.y - 120 * Math.sin(u * 3.14)) + ") rotate(" + n1(-28 + 70 * u) + ") scale(1.25)" }, t);
      var sn = 5 * Math.sin(f / 9);
      put(ln, { transform: "translate(0 -1010) rotate(" + n1(sn) + ") translate(0 1010)" }, t);
      gl.forEach(function(e, j2) {
        put(e, { cx: n1(-sn * 5), opacity: n2(0.1 + 0.03 * Math.sin(f / 6 + j2)) }, t);
      });
    });
  });
  S.registerProp("ch2_focus/st_front", function(s, k) {
    var o = k.body, i, m, G = s.gy, X = s.shelter;
    var ph = el("g", {}, o);
    el("rect", { x: -74, y: -92, width: 148, height: 184, rx: 8, fill: "#FBFAF2", stroke: INK, "stroke-width": 11 }, ph);
    var pa = el("g", {}, ph), pb = el("g", {}, ph);
    el("rect", { x: -56, y: -74, width: 112, height: 116, fill: "#E4E8D8" }, pa);
    el("path", { d: "M-40 -30L4 -60M-40 10L44 -48", stroke: "#FFFFFF", "stroke-width": 11, "stroke-linecap": "round" }, pa);
    el("rect", { x: -56, y: -74, width: 112, height: 116, fill: "#9A9AA6" }, pb);
    el("path", { d: "M-56 -40Q-20 -60 10 -36T56 -44M-56 -6Q-24 -24 8 -2T56 -12M-56 24Q-20 8 14 28T56 18", stroke: "#84848F", "stroke-width": 13, fill: "none" }, pb);
    el("path", { d: "M" + (X - 336) + " " + (G + 14) + "Q" + (X - 200) + " " + (G - 104) + " " + (X - 150) + " " + (G - 104) + "L" + (X - 146) + " " + (G - 82) + "H" + (X + 146) + "L" + (X + 150) + " " + (G - 104) + "Q" + (X + 200) + " " + (G - 104) + " " + (X + 336) + " " + (G + 14) + "V" + (G + 520) + "H" + (X - 336) + "Z", fill: "#A3B765", stroke: INK, "stroke-width": 13, "stroke-linejoin": "round" }, o);
    el("rect", { x: X - 350, y: G + 100, width: 700, height: 476, fill: "#C9C872" }, o);
    el("path", { d: "M" + (X - 356) + " " + (G + 60) + "H" + (X + 356), stroke: "#A8935E", "stroke-width": 108 }, o);
    el("path", { d: "M" + (X - 356) + " " + (G + 34) + "H" + (X + 356), stroke: "#BBA46B", "stroke-width": 20 }, o);
    var wh = [];
    for (i = 0; i < 92; i++) wh.push({ x: -820 + i * 44, y: G + 190 + i * 61 % 90, h: 120 + i * 37 % 60, a: el("path", { stroke: i % 2 ? "#8F9B4B" : "#A7AE57", "stroke-width": 11, fill: "none", "stroke-linecap": "round" }, o), b: el("ellipse", { rx: 12, ry: 32, fill: i % 3 ? "#E9E3A0" : "#DAD58A", stroke: "#6F7A3A", "stroke-width": 5 }, o) });
    el("rect", { x: -1400, y: G + 270, width: 5200, height: 1300, fill: "#A7AE57" }, o);
    for (i = 0; i < 40; i++) el("path", { d: "M" + (-800 + i * 100) + " " + (G + 340 + i * 71 % 210) + "l-10 -44m10 44l12 -48", stroke: "#8F9B4B", "stroke-width": 10, "stroke-linecap": "round" }, o);
    var ds = s.dust.map(function(q) {
      var c = [];
      for (m = 0; m < 8; m++) c.push(el("circle", { fill: "#EADFC9", opacity: 0 }, o));
      return { q, c };
    });
    var gs = [];
    for (i = 0; i < 14; i++) gs.push(el("path", { stroke: "#F4F9DC", "stroke-width": 9, fill: "none", "stroke-linecap": "round", opacity: 0 }, o));
    var fi = el("g", { opacity: 0 }, o), fp = el("path", { fill: "none", stroke: "#F4F1FA", "stroke-width": 17, "stroke-linecap": "round", "stroke-linejoin": "round" }, fi), fr = el("circle", { r: 17, fill: "#FF4664" }, fi), cn = el("g", {}, fi), cs = states(cn, s.count, function(v) {
      var t = txt(cn, v[1], 0, 0, 250, "#F4F1FA");
      t.setAttribute("stroke", INK);
      t.setAttribute("stroke-width", 30);
      t.setAttribute("paint-order", "stroke");
      t.setAttribute("stroke-linejoin", "round");
      return t;
    });
    var gw = el("g", { opacity: 0 }, o);
    [150, 100, 62].forEach(function(q) {
      el("circle", { r: q, fill: "#FFFFFF", opacity: 0.2 }, gw);
    });
    var ht = el("path", { d: "M0 46C-70 0 -62 -52 -30 -52Q-8 -52 0 -26Q8 -52 30 -52C62 -52 70 0 0 46Z", fill: "#F0385A", stroke: INK, "stroke-width": 11, "stroke-linejoin": "round", opacity: 0 }, o);
    var fl = s.flash.map(function() {
      return el("path", { d: "M0 -100L22 -26L96 -34L36 12L64 86L0 40L-64 86L-36 12L-96 -34L-22 -26Z", fill: "#FFFFFF", stroke: "#CFE0A8", "stroke-width": 7, opacity: 0 }, o);
    });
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
      var w = key(s.wind, f, 1);
      wh.forEach(function(h, j) {
        var b2 = w * 105 + (6 + 26 * w) * Math.sin(f / (9 - 5 * w) - j * 0.45), x2 = h.x - b2, y2 = h.y - h.h + Math.abs(b2) * 0.45;
        put(h.a, { d: "M" + h.x + " " + (h.y + 90) + "Q" + h.x + " " + n1(h.y - h.h * 0.5) + " " + n1(x2) + " " + n1(y2) }, t);
        put(h.b, { transform: "translate(" + n1(x2) + " " + n1(y2) + ") rotate(" + n1(-b2 * 0.6) + ")" }, t);
      });
      gs.forEach(function(e, j) {
        var P = 26 + j % 5 * 4, u = (f + j * 17) % P / P, x2 = key(s.gust, f, 1) + 700 - 1500 * u, y2 = G - 60 - j * 137 % 900;
        put(e, { opacity: n2(Math.max(0, w - 0.35) * 1.1 * Math.sin(u * 3.14)), d: "M" + n1(x2) + " " + y2 + "q-90 -16 -170 0t-170 0" }, t);
      });
      ds.forEach(function(d) {
        d.c.forEach(function(c, m2) {
          var u = (f - d.q[0] - m2 * 2) / 34;
          if (u < 0 || u > 1) {
            put(c, { opacity: 0 }, t);
            return;
          }
          put(c, { opacity: n2(0.8 * (1 - u)), cx: n1(d.q[1] - 260 + m2 * 74), cy: n1(d.q[2] + 620 * u * u), r: 7 + m2 % 3 * 4 }, t);
        });
      });
      var K = s.photo;
      put(ph, { opacity: key(K, f, 4) > 0.5 ? 1 : 0, transform: "translate(" + n1(key(K, f, 1)) + " " + n1(key(K, f, 2)) + ") rotate(" + n1(key(K, f, 3)) + ")" }, t);
      var gy = key(K, f, 5) > 0.5;
      put(pa, { opacity: gy ? 0 : 1 }, t);
      put(pb, { opacity: gy ? 1 : 0 }, t);
      var F = s.finder;
      if (f < F.f0 || f >= F.f1) put(fi, { opacity: 0 }, t);
      else {
        var x = key(F.k, f, 1), y = key(F.k, f, 2), a = key(F.k, f, 3) / 2, b = key(F.k, f, 4) / 2, L = 90;
        put(fi, { opacity: 1 }, t);
        put(fp, { d: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function(c) {
          return "M" + n1(x + c[0] * a) + " " + n1(y + c[1] * (b - L)) + "V" + n1(y + c[1] * b) + "H" + n1(x + c[0] * (a - L));
        }).join("") }, t);
        put(fr, { cx: n1(x + a - 44), cy: n1(y - b + 46), opacity: f % 24 < 14 ? 1 : 0 }, t);
        show(cs, f, t, put);
        var last = 99;
        s.count.forEach(function(v) {
          if (f >= v[0]) last = f - v[0];
        });
        put(cn, { transform: "translate(" + n1(x + a * 0.52) + " " + n1(y - b + 330) + ") scale(" + n2(1 + 0.35 * Math.max(0, 1 - last / 7)) + ")" }, t);
      }
      put(gw, key(s.glow, f, 3) > 0.5 ? { opacity: n2(0.8 + 0.2 * Math.sin(f * 1.2)), transform: "translate(" + n1(key(s.glow, f, 1)) + " " + n1(key(s.glow, f, 2) - 30) + ")" } : { opacity: 0 }, t);
      var hb = s.heart;
      put(ht, f >= hb[0] && f < hb[1] ? { opacity: 1, transform: "translate(" + hb[2] + " " + hb[3] + ") scale(" + n2(Math.min(1, 0.4 + (f - hb[0]) / 8) * (1 + 0.1 * Math.sin((f - hb[0]) * 0.5))) + ")" } : { opacity: 0 }, t);
      fl.forEach(function(e, j) {
        var q = s.flash[j], a2 = f - q[0];
        put(e, a2 < 0 || a2 > 7 ? { opacity: 0 } : { opacity: n2(1 - a2 / 9), transform: "translate(" + q[1] + " " + q[2] + ") scale(" + n2(q[3] * (0.7 + 0.5 * Math.sin(Math.min(1, a2 / 5) * 1.57))) + ") rotate(" + a2 * 5 + ")" }, t);
      });
      tg.forEach(function(g) {
        var hid = 0;
        (g.q.off || []).forEach(function(w2) {
          if (f >= w2[0] && f < w2[1]) hid = 1;
        });
        var last2 = 99;
        g.q.s.forEach(function(v) {
          if (f >= v[0]) last2 = f - v[0];
        });
        if (f < 8) last2 = 99;
        put(g.g, { opacity: hid ? 0 : 1, transform: "translate(" + n1(key(g.q.k, f, 1)) + " " + n1(key(g.q.k, f, 2)) + ") rotate(" + n1(key(g.q.k, f, 3)) + ") scale(" + n2(1 + 0.2 * Math.max(0, 1 - last2 / 7)) + ")" }, t);
        show(g.s, f, t, put);
      });
      sy.forEach(function(y2) {
        var q = y2.q, a2 = f - q[0], z = Math.min(1, 0.5 + a2 / 8);
        put(y2.g, f >= q[0] && f < q[1] ? { opacity: 1, transform: "translate(" + n1(q[5] ? q[2] - y2.w * z : q[2]) + " " + q[3] + ") scale(" + n2(z) + ")" } : { opacity: 0 }, t);
      });
      pf.forEach(function(d) {
        var q = d.q, u = (f - q[0]) / 20;
        if (u < 0 || u > 1) {
          put(d.g, { opacity: 0 }, t);
          return;
        }
        put(d.g, { opacity: n2(0.9 * (1 - u) * Math.min(1, u * 5)) }, t);
        d.c.forEach(function(c, m2) {
          var a2 = m2 * 0.698 + q[0], e = 1 - (1 - u) * (1 - u);
          put(c, { cx: n1(q[1] + Math.cos(a2) * 80 * e * q[3]), cy: n1(q[2] - Math.abs(Math.sin(a2)) * 46 * e * q[3]), r: n1((8 + 14 * e) * q[3]) }, t);
        });
      });
      cf.forEach(function(c) {
        var u = (f - c.q[0]) / 30, a2 = c.m * 2.4, v = 280 + c.m * 53 % 300;
        put(c.n, u < 0 || u > 1.6 ? { opacity: 0 } : { opacity: n2(Math.min(1, 3 * (1.6 - u))), transform: "translate(" + n1(c.q[1] + Math.cos(a2) * v * (1 - Math.exp(-2.2 * u))) + " " + n1(c.q[2] + (Math.sin(a2) * v - 180) * (1 - Math.exp(-2.2 * u)) + 260 * u * u) + ") rotate(" + n1(c.m * 40 + f * 9) + ")" }, t);
      });
    });
  });
})(typeof window !== "undefined" ? window : globalThis);
