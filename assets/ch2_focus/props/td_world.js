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
  function beanbag(g) {
    var arm = el("g", {}, g);
    el("path", { d: "M116 -176Q160 -190 180 -236", stroke: INK, "stroke-width": 62, fill: "none", "stroke-linecap": "round" }, arm);
    el("path", { d: "M116 -176Q160 -190 180 -236", stroke: "#9A86D6", "stroke-width": 46, fill: "none", "stroke-linecap": "round" }, arm);
    el("path", { d: "M-190 -60Q-206 4 -120 6H120Q214 6 196 -70Q184 -170 118 -250Q70 -330 4 -330Q-70 -326 -114 -246Q-176 -160 -190 -60Z", fill: "#8B77CC", stroke: INK, "stroke-width": 12, "stroke-linejoin": "round" }, g);
    el("path", { d: "M120 -244Q184 -166 194 -70Q208 0 120 4Q160 -90 96 -262Z", fill: "#6E5BAE" }, g);
    el("path", { d: "M-22 -326Q0 -356 26 -326", stroke: INK, "stroke-width": 14, fill: "none", "stroke-linecap": "round" }, g);
    el("path", { d: "M-150 -44Q-60 -4 40 -20M-130 -110Q-150 -80 -150 -44", stroke: "#6E5BAE", "stroke-width": 9, fill: "none", "stroke-linecap": "round" }, g);
    el("path", { d: "M-104 -206Q-84 -190 -62 -206M-14 -206Q8 -190 30 -206", stroke: INK, "stroke-width": 12, fill: "none", "stroke-linecap": "round" }, g);
    el("path", { d: "M-62 -156Q-36 -132 -8 -156", stroke: INK, "stroke-width": 11, fill: "none", "stroke-linecap": "round" }, g);
    el("ellipse", { cx: -112, cy: -172, rx: 20, ry: 11, fill: "#E58AB8", opacity: 0.7 }, g);
    el("ellipse", { cx: 44, cy: -172, rx: 20, ry: 11, fill: "#E58AB8", opacity: 0.7 }, g);
    return arm;
  }
  function sign(g) {
    el("path", { d: "M0 60V-300", stroke: INK, "stroke-width": 24, "stroke-linecap": "round" }, g);
    el("path", { d: "M0 60V-300", stroke: "#C98A72", "stroke-width": 12, "stroke-linecap": "round" }, g);
    var b = el("g", { transform: "translate(0 -300)" }, g), a = el("g", {}, b), c = el("g", {}, b);
    el("rect", { x: -150, y: -66, width: 300, height: 132, rx: 18, fill: "#FFF7EF", stroke: INK, "stroke-width": 11 }, a);
    txt(a, "LATER", 0, 27, 78, "#6E5BAE");
    el("rect", { x: -150, y: -66, width: 300, height: 132, rx: 18, fill: "#1FA99E", stroke: INK, "stroke-width": 11 }, c);
    txt(c, "NOW", 0, 31, 90, "#fff");
    return { a, c };
  }
  function stone(g) {
    el("path", { d: "M-70 -52H62Q78 -50 77 -30L74 34Q72 52 54 52H-60Q-77 50 -77 30L-76 -36Q-76 -52 -70 -52Z", fill: "#B4AECB", stroke: INK, "stroke-width": 10, "stroke-linejoin": "round" }, g);
    el("path", { d: "M-62 -38H58", stroke: "#DAD6E8", "stroke-width": 11, "stroke-linecap": "round" }, g);
    el("path", { d: "M40 6l16 14M-50 20h30", stroke: "#8A84A8", "stroke-width": 8, "stroke-linecap": "round" }, g);
  }
  S.registerProp("ch2_focus/td_world", function(s, k) {
    var o = k.body, id = "tdw" + N++, df = el("defs", {}, o), i, H = 940;
    function grad(n, st) {
      var q2 = el("linearGradient", { id: id + n, x1: 0, y1: 0, x2: 0, y2: 1 }, df);
      st.forEach(function(v) {
        el("stop", { offset: v[0], "stop-color": v[1] }, q2);
      });
    }
    grad("s", [[0, "#3FA9E0"], [0.6, "#8AD6F0"], [1, "#D6F2F2"]]);
    grad("w", [[0, "#5CCFD2"], [0.25, "#27AEBB"], [1, "#12808F"]]);
    el("rect", { x: -1400, y: -900, width: 4400, height: 1860, fill: "url(#" + id + "s)" }, o);
    var sun = el("g", { transform: "translate(1080 330)" }, o);
    for (i = 0; i < 12; i++) el("path", { d: "M0 -150L-16 -196L16 -196Z", fill: "#FFF6EA", transform: "rotate(" + i * 30 + ")" }, sun);
    el("circle", { r: 118, fill: "#FFF6EA" }, sun);
    var cl = [];
    for (i = 0; i < 6; i++) {
      var c = el("path", { d: "M-150 0a56 56 0 0 1 34 -102a86 86 0 0 1 160 -14a62 62 0 0 1 98 116Z", fill: "#fff", opacity: 0.8 }, o);
      cl.push(c);
    }
    el("rect", { x: -1400, y: H, width: 4400, height: 1700, fill: "url(#" + id + "w)" }, o);
    el("path", { d: "M-1400 " + H + "H3000", stroke: "#D6F2F2", "stroke-width": 7 }, o);
    var wl = [];
    for (i = 0; i < 26; i++) wl.push(el("path", { d: "M-46 0Q-23 -13 0 0T46 0", stroke: "#BDEFEA", "stroke-width": 8, fill: "none", "stroke-linecap": "round", opacity: 0.75 }, o));
    var far = el("g", { opacity: 0 }, o), farArm = beanbag(far);
    var cx = s.cliff;
    el("path", { d: "M" + cx + " 1700L" + (cx - 26) + " 1300L" + (cx + 22) + " 1160L" + (cx - 14) + " 960L" + (cx + 34) + " 760L" + (cx + 6) + " 560L" + (cx + 60) + " 430L3000 380V1900Z", fill: "#D98B78", stroke: INK, "stroke-width": 11, "stroke-linejoin": "round" }, o);
    el("path", { d: "M" + (cx + 60) + " 430L3000 380V470L" + (cx + 40) + " 520Z", fill: "#6FBF83", stroke: INK, "stroke-width": 9 }, o);
    for (i = 0; i < 7; i++) el("path", { d: "M" + (cx + 70 + i * 61 % 170) + " " + (620 + i * 110) + "l90 26l-24 60", stroke: "#B5685A", "stroke-width": 13, fill: "none", "stroke-linecap": "round" }, o);
    var p = el("g", { transform: "translate(" + s.post.x + " " + s.post.base + ")" }, o);
    for (i = 0; i < 11; i++) el("rect", { x: -26, y: -(i + 1) * 74, width: 52, height: 74, fill: i % 2 ? "#fff" : "#E0544E", stroke: INK, "stroke-width": 7 }, p);
    el("circle", { cy: -11 * 74 - 22, r: 34, fill: "#E0544E", stroke: INK, "stroke-width": 8 }, p);
    var q = s.steps, d = "M-1200 1900V" + (s.rock.top + 90) + "L-520 " + (s.rock.top + 60) + "L-430 " + s.rock.top + "H" + s.rock.x;
    for (i = q.n; i >= 1; i--) {
      var x = q.x - q.run * (i - 1) - 50;
      d += "L" + x + " " + (q.base - q.rise * i + 6) + "V" + (q.base - q.rise * (i - 1) + 2);
    }
    d += "L" + (q.x - 20) + " 1900Z";
    el("path", { d, fill: "#5F6C93", stroke: INK, "stroke-width": 12, "stroke-linejoin": "round" }, o);
    el("path", { d: "M-430 " + (s.rock.top + 10) + "H" + (s.rock.x - 8), stroke: "#8E9BC0", "stroke-width": 16, "stroke-linecap": "round" }, o);
    for (i = 0; i < 9; i++) el("path", { d: "M" + (-390 + i * 137 % 420) + " " + (s.rock.top + 110 + i * 78) + "l80 22l-20 54", stroke: "#48547A", "stroke-width": 13, fill: "none", "stroke-linecap": "round" }, o);
    bake(function(f, t, put) {
      cl.forEach(function(c2, i2) {
        var x2 = ((i2 * 640 + f * 0.8) % 3800 + 3800) % 3800 - 1300;
        put(c2, { transform: "translate(" + n1(x2) + " " + (260 + i2 * 211 % 480) + ") scale(" + (0.8 + i2 % 3 * 0.35) + ")" }, t);
      });
      put(sun, { transform: "translate(1080 330) rotate(" + n1(f * 0.3) + ")" }, t);
      wl.forEach(function(w, i2) {
        var y = H + 34 + i2 * 47 % 560, z = 0.5 + (y - H) / 420, x2 = ((i2 * 389 + f * (1 + z)) % 4200 + 4200) % 4200 - 1300;
        put(w, { transform: "translate(" + n1(x2) + " " + n1(y + 5 * Math.sin(f * 0.11 + i2)) + ") scale(" + n2(z) + ")" }, t);
      });
      if (f >= s.farOn) {
        put(far, { opacity: 1, transform: "translate(" + n1(key(s.far, f, 1)) + " " + n1(key(s.far, f, 2) + 9 * Math.sin(f * 0.1) * key(s.far, f, 3)) + ") scale(" + n2(key(s.far, f, 3)) + ") rotate(" + n1(-14 + 5 * Math.sin(f * 0.08)) + ")" }, t);
        put(farArm, { transform: "rotate(" + n1(f < s.wave ? 16 * Math.sin(f * 0.28) : 0) + " 116 -176)" }, t);
      } else put(far, { opacity: 0 }, t);
    });
    return { top: 0, outline: [[0, 0], [1080, 0], [1080, 1920], [0, 1920]] };
  });
  S.registerProp("ch2_focus/td_front", function(s, k) {
    var o = k.body, i, G = function(x2) {
      return s.ground[1] - s.ground[2] * (x2 - s.ground[0]);
    };
    var ch = el("g", {}, o);
    el("path", { d: "M-128 0L-96 -66M96 0L70 -66M-140 -66H86L168 -226", stroke: INK, "stroke-width": 28, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, ch);
    el("path", { d: "M-128 0L-96 -66M96 0L70 -66M-140 -66H86L168 -226", stroke: "#F4F0E8", "stroke-width": 15, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, ch);
    el("path", { d: "M-132 -74H82L160 -226", stroke: INK, "stroke-width": 34, fill: "none", "stroke-linejoin": "round" }, ch);
    el("path", { d: "M-128 -74H82L158 -222", stroke: "#E0544E", "stroke-width": 20, fill: "none", "stroke-linejoin": "round" }, ch);
    el("path", { d: "M-128 -74H82L158 -222", stroke: "#fff", "stroke-width": 20, fill: "none", "stroke-dasharray": "26 26", "stroke-linejoin": "round" }, ch);
    var bg = el("g", {}, o), arm = beanbag(bg), ST = s.stones.map(function() {
      var g = el("g", {}, o);
      stone(g);
      return g;
    }), sg = el("g", {}, o), sf = sign(sg);
    var wv = s.waves.map(function() {
      var g = el("g", { opacity: 0 }, o);
      el("path", { d: "M-760 40C-520 0 -400 -260 -190 -350C-60 -404 96 -356 118 -236C66 -300 -30 -286 -40 -196C-50 -100 40 -30 150 40Z", fill: "#2BB7C3", stroke: INK, "stroke-width": 11, "stroke-linejoin": "round" }, g);
      el("path", { d: "M-600 10C-420 -40 -330 -240 -170 -300M-440 16C-300 -20 -240 -170 -120 -230M-260 20C-190 -10 -150 -80 -96 -130", stroke: "#8FE3E2", "stroke-width": 15, fill: "none", "stroke-linecap": "round" }, g);
      [[-250, -326, 34], [-196, -356, 40], [-130, -380, 44], [-60, -386, 46], [14, -366, 44], [74, -322, 40], [112, -262, 34], [122, -212, 22]].forEach(function(q) {
        el("circle", { cx: q[0], cy: q[1], r: q[2], fill: "#F4FCFC", stroke: INK, "stroke-width": 7 }, g);
      });
      [[-250, -322, 30], [-196, -350, 36], [-130, -374, 39], [-60, -380, 41], [14, -360, 39], [72, -318, 35], [108, -260, 29]].forEach(function(q) {
        el("circle", { cx: q[0], cy: q[1], r: q[2], fill: "#F4FCFC" }, g);
      });
      return g;
    });
    var wat = el("path", { fill: "#2BB7C3", opacity: 0.8 }, o), top = el("path", { stroke: "#E9FBFA", "stroke-width": 13, fill: "none", "stroke-linecap": "round" }, o);
    var fo = [];
    for (i = 0; i < 9; i++) fo.push(el("circle", { r: 26, fill: "#F4FCFC" }, o));
    var sand = el("g", {}, o), x0 = -1400, x1 = 3e3;
    el("path", { d: "M" + x0 + " " + (G(300) + 500) + "L300 " + G(300) + "L" + x1 + " " + G(x1) + "V2700H" + x0 + "Z", fill: "#F2DDBD" }, sand);
    el("path", { d: "M" + x0 + " " + (G(300) + 500) + "L300 " + G(300) + "L" + x1 + " " + G(x1), stroke: "#FFF3DF", "stroke-width": 16, fill: "none" }, sand);
    for (i = 0; i < 40; i++) {
      var x = 380 + i * 173 % 1700, y = G(x) + 60 + i * 97 % 420;
      if (i % 5 === 0) el("path", { d: "M" + (x - 60) + " " + y + "Q" + (x - 20) + " " + (y - 16) + " " + (x + 20) + " " + y + "T" + (x + 90) + " " + y, stroke: "#DDBF97", "stroke-width": 9, fill: "none", "stroke-linecap": "round" }, sand);
      else el("circle", { cx: x, cy: y, r: 5 + i % 4, fill: "#DDBF97" }, sand);
    }
    [[1180, 150, "#E58A78"], [820, 210, "#fff"], [1500, 190, "#E58A78"]].forEach(function(q) {
      el("path", { d: "M-30 14Q-34 -26 0 -34Q34 -26 30 14ZM-12 12L-8 -26M12 12L8 -26M0 12V-32", fill: q[2], stroke: INK, "stroke-width": 6, transform: "translate(" + q[0] + " " + (G(q[0]) + q[1]) + ") rotate(20)" }, sand);
    });
    var wet = el("path", { fill: "#D9BE98", opacity: 0.8 }, sand);
    var dr = s.splash.map(function(q) {
      var a = [];
      for (var i2 = 0; i2 < 16; i2++) a.push(el("path", { d: "M0 -17Q15 5 0 14Q-15 5 0 -17Z", fill: i2 % 3 ? "#EAFBFB" : "#5FD0D6", stroke: INK, "stroke-width": 4, opacity: 0 }, o));
      return a;
    });
    bake(function(f, t, put) {
      var sea = key(s.sea, f, 1), d = "", x2;
      for (x2 = -1400; x2 <= 3e3; x2 += 80) d += (d ? "L" : "M") + x2 + " " + n1(sea + 7 * Math.sin(x2 * 0.011 + f * 0.13) + 4 * Math.sin(x2 * 0.023 - f * 0.09));
      put(top, { d }, t);
      put(wat, { d: d + "V2700H-1400Z" }, t);
      put(ch, { transform: "translate(" + n1(key(s.chair, f, 1)) + " " + n1(key(s.chair, f, 2)) + ") rotate(" + n1(key(s.chair, f, 3)) + ")" }, t);
      if (f < s.bag.off) {
        put(bg, { opacity: 1, transform: "translate(" + n1(key(s.bag.k, f, 1)) + " " + n1(key(s.bag.k, f, 2)) + ") rotate(" + n1(key(s.bag.k, f, 3) + 1.4 * Math.sin(f * 0.12)) + ") scale(1 " + n2(1 + 0.014 * Math.sin(f * 0.17)) + ")" }, t);
        put(arm, { transform: "rotate(" + n1(key(s.bag.k, f, 4)) + " 116 -176)" }, t);
      } else put(bg, { opacity: 0 }, t);
      s.stones.forEach(function(q, i2) {
        put(ST[i2], f < q.off ? { opacity: 1, transform: "translate(" + n1(key(q.k, f, 1)) + " " + n1(key(q.k, f, 2)) + ") rotate(" + n1(key(q.k, f, 3)) + ")" } : { opacity: 0 }, t);
      });
      var fl = key(s.sign, f, 4), sc = key(s.sign, f, 5);
      put(sg, { opacity: sc > 0.05 ? 1 : 0, transform: "translate(" + n1(key(s.sign, f, 1)) + " " + n1(key(s.sign, f, 2)) + ") rotate(" + n1(key(s.sign, f, 3)) + ") scale(" + n2(sc) + ")" }, t);
      var w = Math.max(0.04, Math.abs(fl));
      put(sf.a, { opacity: fl >= 0 ? 1 : 0, transform: "scale(" + n2(w) + " 1)" }, t);
      put(sf.c, { opacity: fl < 0 ? 1 : 0, transform: "scale(" + n2(w) + " 1)" }, t);
      s.waves.forEach(function(q, i2) {
        var h = key(q, f, 2), on = f >= q[0][0] && f <= q[q.length - 1][0] && h > 0.02;
        put(wv[i2], on ? { opacity: 1, transform: "translate(" + n1(key(q, f, 1)) + " " + n1(key(q, f, 3)) + ") scale(" + n2(0.75 + 0.45 * Math.min(1, h)) + " " + n2(h * 1.25) + ")" } : { opacity: 0 }, t);
      });
      var fx = key(s.foam, f, 1), big = key(s.foam, f, 2);
      fo.forEach(function(c, i2) {
        put(c, big > 0.03 ? { opacity: 1, transform: "translate(" + n1(fx - i2 * 46) + " " + n1(G(fx - i2 * 46) - 8 + 4 * Math.sin(f * 0.3 + i2)) + ") scale(" + n2(big * (1.15 - i2 * 0.05)) + " " + n2(big * 0.75) + ")" } : { opacity: 0 }, t);
      });
      var wx = key(s.foam, f, 3);
      put(wet, { d: "M-1000 " + n1(G(300) + 382) + "L300 " + n1(G(300)) + "L" + n1(wx) + " " + n1(G(wx)) + "Q" + n1(wx - 30) + " " + n1(G(wx) + 40) + " " + n1(wx - 120) + " " + n1(G(wx) + 56) + "L300 " + n1(G(300) + 92) + "Q-300 " + n1(G(300) + 236) + " -1000 " + n1(G(300) + 382) + "Z" }, t);
      s.splash.forEach(function(q, i2) {
        dr[i2].forEach(function(c, j) {
          var u = f - q[0];
          if (u < 0 || u > 34) return put(c, { opacity: 0 }, t);
          var vx = (j * 37 % 19 - 9) * 1.1 * q[3], vy = (-13 - j * 7 % 13) * (0.6 + 0.4 * q[3]);
          put(c, { opacity: 1, transform: "translate(" + n1(q[1] + vx * (u + 4)) + " " + n1(q[2] + vy * (u + 2) + 0.8 * u * u) + ") rotate(" + n1(vx * 3) + ") scale(" + n2(q[3] * (0.8 + j % 3 * 0.3)) + ")" }, t);
        });
      });
    });
    return { top: 0, outline: [[0, 0], [1080, 0], [1080, 1920], [0, 1920]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
