(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", N = 0;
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
  function held(ks, f, j) {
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
  function txt(g, s, x, y, z, c) {
    var t = el("text", { x, y, "font-size": z, "font-weight": 900, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill: c }, g);
    t.textContent = s;
    return t;
  }
  function wave(y, amp, len, f, sp, ph, bottom) {
    var d = "M-900 " + bottom + "V" + n1(y), x;
    for (x = -900; x <= 2100; x += 60) d += "L" + x + " " + n1(y + amp * Math.sin((x + f * sp) / len + ph) + amp * 0.4 * Math.sin((x - f * sp * 0.7) / len * 2.1));
    return d + "V" + bottom + "Z";
  }
  function hull(g, mini) {
    el("path", { d: "M-186 -58Q-176 26 -120 40H112Q168 26 196 -72Q120 -46 0 -46Q-110 -46 -186 -58Z", fill: "#F1EEF6", stroke: INK, "stroke-width": 12, "stroke-linejoin": "round" }, g);
    el("path", { d: "M-176 -22Q0 -4 182 -30", stroke: "#E4637C", "stroke-width": 18, fill: "none" }, g);
    if (!mini) el("path", { d: "M-120 30Q0 42 112 30", stroke: "#C5BFD6", "stroke-width": 9, fill: "none" }, g);
  }
  function lantern(g, x, y) {
    el("path", { d: "M" + x + " -52V" + y + "h34", stroke: INK, "stroke-width": 19, fill: "none", "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
    el("path", { d: "M" + x + " -52V" + y + "h34", stroke: "#8E86A8", "stroke-width": 8, fill: "none", "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
    var L = el("g", { transform: "translate(" + (x + 36) + " " + (y + 40) + ")" }, g);
    el("circle", { r: 88, fill: "#D4F25A", opacity: 0.16 }, L);
    el("circle", { r: 54, fill: "#D4F25A", opacity: 0.25 }, L);
    el("rect", { x: -19, y: -26, width: 38, height: 52, rx: 10, fill: "#E9FF8A", stroke: INK, "stroke-width": 9 }, L);
    el("path", { d: "M-15 -30H15", stroke: INK, "stroke-width": 11, "stroke-linecap": "round" }, L);
    return L;
  }
  function oar(g, len) {
    el("path", { d: "M" + -len / 2 + " 0H" + len / 2, stroke: INK, "stroke-width": 26, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + -len / 2 + " 0H" + len / 2, stroke: "#C98A72", "stroke-width": 13, "stroke-linecap": "round" }, g);
    el("path", { d: "M" + (len / 2 - 76) + " 0Q" + (len / 2 - 50) + " -30 " + (len / 2 + 8) + " -24V24Q" + (len / 2 - 50) + " 30 " + (len / 2 - 76) + " 0Z", fill: "#E4637C", stroke: INK, "stroke-width": 9, "stroke-linejoin": "round" }, g);
  }
  S.registerProp("ch2_focus/lh_world", function(s, k) {
    var o = k.body, id = "lhw" + N++, df = el("defs", {}, o), i, F = s.floor, hx = s.hub[0], hy = s.hub[1], R = s.r;
    function grad(n, st, v) {
      var q = el("linearGradient", v || { id: id + n, x1: 0, y1: 0, x2: 0, y2: 1 }, df);
      st.forEach(function(v2) {
        el("stop", { offset: v2[0], "stop-color": v2[1], "stop-opacity": v2[2] == null ? 1 : v2[2] }, q);
      });
    }
    grad("s", [[0, "#16204F"], [0.6, "#2B3C7E"], [1, "#4A5FA6"]]);
    grad("w", [[0, "#2A4C8E"], [0.35, "#1B3573"], [1, "#101F4C"]]);
    el("rect", { x: -900, y: -900, width: 3e3, height: 2010, fill: "url(#" + id + "s)" }, o);
    el("circle", { cx: 250, cy: 960, r: 74, fill: "#DCE5FF", opacity: 0.9 }, o);
    el("circle", { cx: 278, cy: 944, r: 62, fill: "#3C4F92" }, o);
    var cl = [];
    for (i = 0; i < 6; i++) cl.push(el("path", { d: "M-220 0a80 80 0 0 1 50 -140a120 120 0 0 1 220 -20a90 90 0 0 1 140 160Z", fill: ["#1B2860", "#22306C", "#1E2C66"][i % 3] }, o));
    el("rect", { x: -900, y: 1100, width: 3e3, height: 1700, fill: "url(#" + id + "w)" }, o);
    var wb = [0, 1, 2].map(function(j) {
      return el("path", { d: "", fill: ["#264787", "#213F7D", "#1C3772"][j], stroke: "#6E8AD0", "stroke-width": 6 }, o);
    });
    var far = el("g", { opacity: 0 }, o), fb = [[470, 1150, 0.42], [980, 1175, 0.5]].map(function(q) {
      var g = el("g", {}, far), h = el("g", { transform: "scale(" + q[2] + ")" }, g);
      hull(h, 1);
      lantern(h, 40, -170);
      el("circle", { cx: -40, cy: -110, r: 44, fill: "#B9C6E9", stroke: INK, "stroke-width": 11 }, h);
      el("path", { d: "M-80 -46Q-80 -70 -40 -70T0 -46Z", fill: "#B9C6E9", stroke: INK, "stroke-width": 11 }, h);
      return { g, q };
    });
    var dk = el("rect", { x: -900, y: 1100, width: 3e3, height: 1700, fill: "#0A1236", opacity: 0 }, o);
    el("path", { d: "M-900 1330L-300 1290L40 1210L420 1230L470 1330L430 1420L500 1530L440 1640L520 1800L480 2600H-900Z", fill: "#161B3A", stroke: "#5D6FAE", "stroke-width": 8, "stroke-linejoin": "round" }, o);
    for (i = 0; i < 8; i++) el("path", { d: "M" + (-60 + i * 137 % 420) + " " + (1330 + i * 74) + "l70 30l-20 60", stroke: "#2C3563", "stroke-width": 13, fill: "none", "stroke-linecap": "round" }, o);
    el("path", { d: "M60 " + F + "L10 1250H470L420 " + F + "Z", fill: "#D9DDF0", stroke: INK, "stroke-width": 12 }, o);
    el("path", { d: "M47 930L36 1060H444L433 930Z", fill: "#C9546C" }, o);
    el("path", { d: "M60 " + F + "L10 1250H470L420 " + F + "Z", fill: "none", stroke: INK, "stroke-width": 12 }, o);
    el("rect", { x: 300, y: 900, width: 112, height: 350, fill: "#10183A", stroke: INK, "stroke-width": 12 }, o);
    el("rect", { x: 450, y: 1500, width: 190, height: 34, rx: 8, fill: "#8F6474", stroke: INK, "stroke-width": 10 }, o);
    ["M590 1530L466 1612", "M512 1390L440 1424"].forEach(function(d) {
      el("path", { d, stroke: INK, "stroke-width": 30 }, o);
      el("path", { d, stroke: "#8F6474", "stroke-width": 13 }, o);
    });
    el("rect", { x: 420, y: 1378, width: 116, height: 26, rx: 8, fill: "#8F6474", stroke: INK, "stroke-width": 10 }, o);
    el("path", { d: "M-210 150L300 -70L820 150Z", fill: "#C9546C", stroke: INK, "stroke-width": 13, "stroke-linejoin": "round" }, o);
    el("rect", { x: -180, y: 144, width: 970, height: F - 144, fill: "#4B5C96", stroke: INK, "stroke-width": 14 }, o);
    el("rect", { x: -174, y: F - 210, width: 958, height: 204, fill: "#425288" }, o);
    el("path", { d: "M-174 " + (F - 210) + "H784", stroke: "#35437A", "stroke-width": 9 }, o);
    for (i = 0; i < 9; i++) el("path", { d: "M" + (-120 + i * 110) + " " + (F - 204) + "V" + (F - 8), stroke: "#35437A", "stroke-width": 7 }, o);
    [[60, 210], [560, 210]].forEach(function(q) {
      el("rect", { x: q[0], y: q[1], width: 150, height: 180, rx: 14, fill: "#22316F", stroke: INK, "stroke-width": 16 }, o);
      el("path", { d: "M" + (q[0] + 75) + " " + q[1] + "v180M" + q[0] + " " + (q[1] + 90) + "h150", stroke: INK, "stroke-width": 11 }, o);
    });
    el("rect", { x: -172, y: F - 400, width: 150, height: 394, fill: "#10183A", stroke: INK, "stroke-width": 12 }, o);
    var door = el("path", { d: "", fill: "#8F6474", stroke: INK, "stroke-width": 12, "stroke-linejoin": "round" }, o);
    el("path", { d: "M20 " + (F - 100) + "h150v94h-150z", fill: "#8F6474", stroke: INK, "stroke-width": 11 }, o);
    el("path", { d: "M26 " + (F - 94) + "l138 82M164 " + (F - 94) + "l-138 82", stroke: "#6E4557", "stroke-width": 11 }, o);
    el("path", { d: "M" + s.hook[0] + " " + (s.hook[1] - 34) + "V" + (s.hook[1] + 2) + "h-14", stroke: INK, "stroke-width": 18, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, o);
    el("path", { d: "M" + s.hook[0] + " " + (s.hook[1] - 34) + "V" + (s.hook[1] + 2) + "h-14", stroke: "#D9DDF0", "stroke-width": 7, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, o);
    var LX = s.lens[0], LY = s.lens[1];
    var belt = el("path", { d: "M" + hx + " " + (hy - 46) + "L" + LX + " " + (LY - 30) + "M" + hx + " " + (hy + 46) + "L" + LX + " " + (LY + 30), stroke: "#151C40", "stroke-width": 13, "stroke-dasharray": "30 12" }, o);
    el("path", { d: "M784 " + (F - 150) + "L" + LX + " " + (LY + 116) + "M784 " + (LY + 116) + "H" + (LX + 90), stroke: INK, "stroke-width": 30, "stroke-linecap": "round" }, o);
    el("path", { d: "M784 " + (F - 150) + "L" + LX + " " + (LY + 116) + "M784 " + (LY + 116) + "H" + (LX + 90), stroke: "#8E9ACB", "stroke-width": 13, "stroke-linecap": "round" }, o);
    el("path", { d: "M" + hx + " " + hy + "L" + (hx - 70) + " " + (F - 6) + "M" + hx + " " + hy + "L" + (hx + 70) + " " + (F - 6), stroke: INK, "stroke-width": 34, "stroke-linecap": "round" }, o);
    el("path", { d: "M" + hx + " " + hy + "L" + (hx - 70) + " " + (F - 6) + "M" + hx + " " + hy + "L" + (hx + 70) + " " + (F - 6), stroke: "#6272AE", "stroke-width": 17, "stroke-linecap": "round" }, o);
    var wh = el("g", {}, o);
    el("circle", { r: R, fill: "none", stroke: INK, "stroke-width": 42 }, wh);
    el("circle", { r: R, fill: "none", stroke: "#B9C2E4", "stroke-width": 24 }, wh);
    for (i = 0; i < 3; i++) {
      el("path", { d: "M" + -R + " 0H" + R, stroke: INK, "stroke-width": 24, transform: "rotate(" + i * 60 + ")" }, wh);
      el("path", { d: "M" + -(R - 8) + " 0H" + (R - 8), stroke: "#8E9ACB", "stroke-width": 11, transform: "rotate(" + i * 60 + ")" }, wh);
    }
    for (i = 0; i < 6; i++) el("circle", { cx: n1(R * Math.cos(i * 1.0472)), cy: n1(R * Math.sin(i * 1.0472)), r: 10, fill: i ? "#4B5C96" : "#E4637C", stroke: INK, "stroke-width": 5 }, wh);
    var bg = el("linearGradient", { id: id + "b", gradientUnits: "userSpaceOnUse", x1: LX, y1: LY, x2: LX - 80, y2: 1600 }, df);
    [[0, 0.95], [0.25, 0.7], [1, 0.42]].forEach(function(q) {
      el("stop", { offset: q[0], "stop-color": "#EFFBF4", "stop-opacity": q[1] }, bg);
    });
    var beam = el("path", { d: "", fill: "url(#" + id + "b)" }, o), pool = el("ellipse", { fill: "#D9F5F0", cy: 1600 }, o);
    var gl = el("circle", { cx: LX, cy: LY, fill: "#EFFBF4", opacity: 0.25 }, o);
    el("path", { d: "M" + (LX - 74) + " " + (LY - 96) + "L" + LX + " " + (LY - 160) + "L" + (LX + 74) + " " + (LY - 96) + "Z", fill: "#C9546C", stroke: INK, "stroke-width": 12, "stroke-linejoin": "round" }, o);
    el("rect", { x: LX - 66, y: LY - 96, width: 132, height: 206, rx: 26, fill: "#7E8FC4", stroke: INK, "stroke-width": 13 }, o);
    var lamp = el("rect", { x: LX - 46, y: LY - 76, width: 92, height: 166, rx: 34, fill: "#F6FFF9" }, o);
    el("path", { d: "M" + (LX - 60) + " " + (LY - 40) + "h120M" + (LX - 60) + " " + (LY + 6) + "h120M" + (LX - 60) + " " + (LY + 52) + "h120", stroke: INK, "stroke-width": 7, opacity: 0.55 }, o);
    el("path", { d: "M-210 " + F + "H800", stroke: INK, "stroke-width": 40, "stroke-linecap": "round" }, o);
    el("path", { d: "M-206 " + (F - 2) + "H796", stroke: "#D9DDF0", "stroke-width": 20, "stroke-linecap": "round" }, o);
    bake(function(f, t, put) {
      cl.forEach(function(c, i2) {
        put(c, { transform: "translate(" + n1(-500 + (i2 * 430 + f * (1 + i2 % 2)) % 2300) + " " + (60 + i2 * 211 % 900) + ") scale(" + (0.8 + i2 % 3 * 0.25) + ")" }, t);
      });
      wb.forEach(function(w2, j) {
        put(w2, { d: wave(1160 + j * 120, 10 + 6 * j, 95 + 34 * j, f, 2.2 + j, j * 2, 2800) }, t);
      });
      put(wh, { transform: "translate(" + hx + " " + hy + ") rotate(" + n1(key(s.spin, f, 1)) + ")" }, t);
      put(belt, { "stroke-dashoffset": n1(-key(s.spin, f, 1) * 0.8) }, t);
      var L = key(s.beam, f, 1), tx = key(s.beam, f, 2), ex = LX + (tx - LX) * L, ey = LY + 60 + (1600 - LY - 60) * L, w = 22 + 232 * L;
      put(beam, { opacity: n2(Math.min(1, 0.35 + L)), d: "M" + (LX - 40) + " " + (LY + 40) + "L" + n1(ex - w) + " " + n1(ey) + "Q" + n1(ex) + " " + n1(ey + 70 * L) + " " + n1(ex + w) + " " + n1(ey) + "L" + (LX + 40) + " " + (LY + 40) + "Z" }, t);
      put(pool, { opacity: n2(Math.max(0, Math.min(1, (L - 0.82) * 5.5)) * 0.36), cx: n1(ex), rx: n1(w * 1.15), ry: n1(74 * L) }, t);
      put(gl, { r: n1(110 + 90 * L), opacity: n2(0.1 + 0.22 * L) }, t);
      put(lamp, { opacity: n2(0.35 + 0.65 * Math.min(1, L)) }, t);
      put(dk, { opacity: n2(0.42 * (1 - Math.min(1, L))) }, t);
      var d = key(s.door, f, 1);
      put(door, { d: "M-172 " + (F - 400) + "L" + n1(-22 - 96 * d) + " " + n1(F - 400 + 40 * d) + "V" + n1(F - 6 + 24 * d) + "L-172 " + (F - 6) + "Z" }, t);
      put(far, { opacity: n2(key(s.far, f, 1)) }, t);
      fb.forEach(function(b, i2) {
        put(b.g, { transform: "translate(" + n1(b.q[0] - f * 0.05) + " " + n1(b.q[1] + 7 * Math.sin(f / 14 + i2 * 2)) + ") rotate(" + n1(3 * Math.sin(f / 17 + i2)) + ")" }, t);
      });
    });
  });
  S.registerProp("ch2_focus/lh_front", function(s, k) {
    var o = k.body, F = s.floor, hx = s.hub[0], hy = s.hub[1], i;
    var ca = el("path", { stroke: INK, "stroke-width": 34, "stroke-linecap": "round", d: "" }, o), cb = el("path", { stroke: "#E4637C", "stroke-width": 18, "stroke-linecap": "round", d: "" }, o), ck = el("circle", { r: 21, fill: "#F1EEF6", stroke: INK, "stroke-width": 9 }, o);
    var bar = el("g", { opacity: 0 }, o);
    oar(bar, 400);
    el("circle", { cx: hx, cy: hy, r: 26, fill: "#6272AE", stroke: INK, "stroke-width": 10 }, o);
    var pc = el("g", { opacity: 0 }, o);
    el("path", { d: "M-44 0H44", stroke: INK, "stroke-width": 34, "stroke-linecap": "round" }, pc);
    el("path", { d: "M-44 0H44", stroke: "#E4637C", "stroke-width": 18, "stroke-linecap": "round" }, pc);
    el("circle", { cx: 44, r: 21, fill: "#F1EEF6", stroke: INK, "stroke-width": 9 }, pc);
    el("path", { d: "M-60 -14l14 12l-16 10", stroke: INK, "stroke-width": 8, fill: "#E4637C" }, pc);
    var jo = el("g", { opacity: 0 }, o);
    oar(jo, 340);
    var wl = el("g", { opacity: 0 }, o);
    el("path", { d: "M57 822L10 1250H300V822Z", fill: "#D9DDF0" }, wl);
    el("path", { d: "M47 930L36 1060H300V930Z", fill: "#C9546C" }, wl);
    el("path", { d: "M57 822L10 1250H300V900", fill: "none", stroke: INK, "stroke-width": 12 }, wl);
    var bt = el("g", {}, o), bi = el("g", {}, bt);
    lantern(bi, 92, -250);
    var o1 = el("g", { transform: "translate(-40 -60) rotate(8)" }, bi), o2 = el("g", { transform: "translate(20 -30) rotate(18)" }, bi);
    hull(bi);
    oar(o2, 300);
    oar(o1, 340);
    var fo = el("g", { opacity: 0 }, o);
    oar(fo, 300);
    var rk = s.rocks.map(function(q) {
      var g = el("g", { transform: "translate(" + q[0] + " " + q[1] + ") scale(" + q[2] + ")" }, o);
      el("path", { d: "M-150 190L-130 40L-84 60L-52 -90L-10 -40L34 -210L84 -80L118 -110L170 190Z", fill: "#7E86B4", stroke: INK, "stroke-width": 13, "stroke-linejoin": "round" }, g);
      el("path", { d: "M34 -200L20 -60L46 20M-52 -80L-60 30M112 -100L100 40", stroke: "#4F578A", "stroke-width": 14, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      return el("path", { d: "", stroke: "#E6EDFF", "stroke-width": 17, fill: "none", "stroke-linecap": "round" }, o);
    });
    var w1 = el("path", { d: "", fill: "#1A3573", stroke: "#8FA8EA", "stroke-width": 8, opacity: 0.94 }, o), w2 = el("path", { d: "", fill: "#132858", stroke: "#6E8AD0", "stroke-width": 7 }, o);
    var sp = s.spray.map(function(q) {
      var g = el("g", { opacity: 0 }, o), c = [], m;
      for (m = 0; m < 12; m++) c.push(el("path", { d: "M0 -13Q11 4 0 11Q-11 4 0 -13Z", fill: "#E6EDFF", stroke: INK, "stroke-width": 4 }, g));
      return { g, c, q };
    });
    var im = s.imps.map(function(q) {
      var g = el("g", { opacity: 0 }, o), l = el("path", { d: "", stroke: INK, "stroke-width": 15, fill: "none", "stroke-linecap": "round" }, g), a = el("path", { d: "", stroke: INK, "stroke-width": 15, fill: "none", "stroke-linecap": "round" }, g), a2 = el("path", { d: "", stroke: "#A77BD0", "stroke-width": 6, fill: "none", "stroke-linecap": "round" }, g);
      el("path", { d: "M-25 -16Q-28 -52 0 -54Q28 -52 25 -16Q0 -6 -25 -16Z", fill: "#7A4FA8", stroke: INK, "stroke-width": 8 }, g);
      var w = q.n.length > 2 ? 96 : 76;
      el("rect", { x: -w / 2, y: -122, width: w, height: 74, rx: 37, fill: "#FF4D5E", stroke: INK, "stroke-width": 9 }, g);
      txt(g, q.n, 0, q.n.length > 2 ? -73 : -68, q.n.length > 2 ? 38 : 50, "#fff");
      var e1 = el("path", { d: "M-9 -36v5M9 -36v5", stroke: "#fff", "stroke-width": 9, "stroke-linecap": "round" }, g), e2 = el("path", { d: "M-15 -33q6 7 12 0M4 -33q6 7 12 0", stroke: "#fff", "stroke-width": 5, fill: "none", "stroke-linecap": "round", opacity: 0 }, g);
      return { g, l, a, a2, e1, e2, q };
    });
    var cup = el("g", { opacity: 0 }, o);
    el("path", { d: "M-4 -6Q-14 -62 34 -66", stroke: INK, "stroke-width": 19, fill: "none", "stroke-linecap": "round" }, cup);
    el("path", { d: "M-4 -6Q-14 -62 34 -66", stroke: "#1B8F86", "stroke-width": 8, fill: "none", "stroke-linecap": "round" }, cup);
    el("rect", { x: -21, y: -28, width: 42, height: 56, rx: 19, fill: "#2EE6D6", stroke: INK, "stroke-width": 9 }, cup);
    var c2 = el("g", {}, cup);
    el("path", { d: "M34 -66Q82 -62 72 -6", stroke: INK, "stroke-width": 19, fill: "none", "stroke-linecap": "round" }, c2);
    el("path", { d: "M34 -66Q82 -62 72 -6", stroke: "#1B8F86", "stroke-width": 8, fill: "none", "stroke-linecap": "round" }, c2);
    el("rect", { x: 51, y: -28, width: 42, height: 56, rx: 19, fill: "#2EE6D6", stroke: INK, "stroke-width": 9 }, c2);
    var gw = s.glow.map(function() {
      return el("circle", { fill: "none", stroke: "#2EE6D6", "stroke-width": 14, opacity: 0 }, o);
    });
    var rain = el("path", { d: "", stroke: "#C9D6FF", "stroke-width": 6, "stroke-linecap": "round", opacity: 0.42 }, o);
    bake(function(f, t, put) {
      var cx = key(s.crank, f, 1), cy = key(s.crank, f, 2), on = f < s.crankOff, d = "M" + hx + " " + hy + "L" + n1(cx) + " " + n1(cy);
      put(ca, { opacity: on ? 1 : 0, d }, t);
      put(cb, { opacity: on ? 1 : 0, d }, t);
      put(ck, { opacity: on ? 1 : 0, cx: n1(cx), cy: n1(cy) }, t);
      if (f >= s.bar[0][0]) {
        var x0 = key(s.bar, f, 1), y0 = key(s.bar, f, 2), x1 = key(s.bar, f, 3), y1 = key(s.bar, f, 4);
        put(bar, { opacity: 1, transform: "translate(" + n1((x0 + x1) / 2) + " " + n1((y0 + y1) / 2) + ") rotate(" + n1(Math.atan2(y1 - y0, x1 - x0) * 57.3) + ")" }, t);
      } else put(bar, { opacity: 0 }, t);
      put(pc, { opacity: f >= s.piece.on && f < s.piece.off ? 1 : 0, transform: "translate(" + n1(key(s.piece.k, f, 1)) + " " + n1(key(s.piece.k, f, 2)) + ") rotate(" + n1(key(s.piece.k, f, 3)) + ")" }, t);
      put(bt, { transform: "translate(" + n1(key(s.boat, f, 1)) + " " + n1(key(s.boat, f, 2)) + ") rotate(" + n1(key(s.boat, f, 3)) + ") scale(" + n2(key(s.boat, f, 4)) + " 1)" }, t);
      put(o2, { opacity: f < s.oars[0] ? 1 : 0 }, t);
      put(o1, { opacity: f < s.oars[1] && !(f >= s.oarGap[0] && f < s.oarGap[1]) ? 1 : 0 }, t);
      var a = f - s.oars[0];
      put(fo, { opacity: a >= 0 && a < 110 ? n2(Math.min(1, (110 - a) / 20)) : 0, transform: "translate(" + n1(s.oarAt[0] - 20 - a * 1.4) + " " + n1(s.oarAt[1] - 40 * Math.exp(-a / 8) + 34 + 9 * Math.sin(f / 8)) + ") rotate(" + n1(18 + Math.min(a, 40) * 3.6 + 5 * Math.sin(f / 9)) + ")" }, t);
      if (s.wall) put(wl, { opacity: f >= s.wall[0] && f < s.wall[1] ? 1 : 0 }, t);
      put(jo, { opacity: held(s.oar2, f, 4), transform: "translate(" + n1(key(s.oar2, f, 1)) + " " + n1(key(s.oar2, f, 2)) + ") rotate(" + n1(key(s.oar2, f, 3)) + ")" }, t);
      s.rocks.forEach(function(q, i2) {
        var y = q[1] + 118 * q[2], m = 8 * Math.sin(f / 9 + i2);
        put(rk[i2], { d: "M" + n1(q[0] - 190 * q[2]) + " " + n1(y + m) + "q" + 40 * q[2] + " " + n1(-34 - m) + " " + 90 * q[2] + " -6t" + 90 * q[2] + " 4t" + 90 * q[2] + " -2t" + 80 * q[2] + " 8" }, t);
      });
      var h = key(s.waves, f, 1);
      put(w1, { d: wave(1610, 16 + 10 * h, 118, f, 4.6 + 2 * h, 0.6, 2800) }, t);
      put(w2, { d: wave(1760, 20 + 10 * h, 150, f, 6, 2.4, 2800) }, t);
      sp.forEach(function(p) {
        var q = p.q, u = (f - q[0]) / 24;
        if (u < 0 || u > 1) {
          put(p.g, { opacity: 0 }, t);
          return;
        }
        put(p.g, { opacity: 1 }, t);
        p.c.forEach(function(c, m) {
          var vx = (m - 5.5) * 38 * q[3], vy = -(250 + m * 97 % 210) * q[3];
          put(c, { transform: "translate(" + n1(q[1] + vx * (u + 0.55)) + " " + n1(q[2] + vy * u + 460 * q[3] * u * u) + ") scale(" + n2(q[3] * (1.5 - u) * Math.min(1, 0.35 + u * 5)) + ")" }, t);
        });
      });
      im.forEach(function(m, i2) {
        var q = m.q;
        if (f < q.on || f >= (q.off || 1e6)) {
          put(m.g, { opacity: 0 }, t);
          return;
        }
        var z = f >= (q.sleep || 1e6), g3 = Math.floor((f + i2) / 3) * 3, w = z ? 0 : Math.sin(g3 / 2.6 + i2 * 1.7), br = z ? 1 + 0.04 * Math.sin(Math.floor((f + i2) / 5) * 5 / 10 + i2) : 1;
        put(m.g, { opacity: 1, transform: "translate(" + n1(key(q.k, f, 1)) + " " + n1(key(q.k, f, 2)) + ") rotate(" + n1(key(q.k, f, 3) + 4 * w) + ") scale(" + n2((q.z || 1) * br) + " " + n2(q.z || 1) + ")" }, t);
        put(m.l, { d: "M-12 -18L" + n1(-14 - 5 * w) + " 0M12 -18L" + n1(14 + 5 * w) + " 0" }, t);
        var ad = "M22 -36L" + n1(44 + 7 * w) + " " + n1(-44 - 9 * w) + "M-22 -36L" + n1(-42 + 4 * w) + " " + n1(-26 + 8 * w);
        put(m.a, { d: ad }, t);
        put(m.a2, { d: ad }, t);
        put(m.e1, { opacity: z ? 0 : 1 }, t);
        put(m.e2, { opacity: z ? 1 : 0 }, t);
      });
      put(c2, { opacity: f < s.cupOn ? 1 : 0 }, t);
      put(cup, { opacity: held(s.cups, f, 3), transform: "translate(" + n1(key(s.cups, f, 1)) + " " + n1(key(s.cups, f, 2)) + ") rotate(" + n1(key(s.cups, f, 4)) + ") scale(-1 1)" }, t);
      s.glow.forEach(function(q, i2) {
        var u = (f - q[0]) / 18;
        put(gw[i2], u < 0 || u > 1 ? { opacity: 0 } : { opacity: n2(1 - u), cx: q[1], cy: q[2], r: n1(40 + 190 * u) }, t);
      });
      var rd = "";
      for (var ri = 0; ri < 46; ri++) {
        var ry = (ri * 397 + f * 46) % 2300, rx = -500 + ri * 613 % 2200 - ry * 0.24;
        if (!(rx > -190 && rx < 790 && ry + 80 > 40 && ry < F)) rd += "M" + Math.round(rx) + " " + Math.round(ry - 60) + "l-16 66";
      }
      put(rain, { d: rd || "M0 0" }, t);
    });
  });
})(typeof window !== "undefined" ? window : globalThis);
