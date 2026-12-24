(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", TEAL = "#2EE6D6", RED = "#FF3B5C", N = 0;
  function n1(v) {
    return Math.round(v * 10) / 10;
  }
  function ease(u) {
    return u * u * (3 - 2 * u);
  }
  function key(ks, f, sm) {
    if (f <= ks[0][0]) return ks[0][1];
    for (var i = 1; i < ks.length; i++) if (f < ks[i][0]) {
      var a = ks[i - 1], b = ks[i], u = (f - a[0]) / Math.max(1, b[0] - a[0]);
      return a[1] + (b[1] - a[1]) * (sm ? ease(u) : u);
    }
    return ks[ks.length - 1][1];
  }
  function step(ks, f) {
    var v = ks[0][1];
    ks.forEach(function(k) {
      if (f >= k[0]) v = k[1];
    });
    return v;
  }
  function txt(g, x, y, size, fill, str, extra) {
    var a = { x, y, "font-size": size, "font-weight": 800, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill };
    for (var q in extra || {}) a[q] = extra[q];
    var t = el("text", a, g);
    t.textContent = str;
    return t;
  }
  S.registerProp("ch2_focus/corridor", function(s, k) {
    var o = k.body, G = s.floor, i, j, id = "cor" + N++, df = el("defs", {}, o);
    el("rect", { x: -400, y: -400, width: 1900, height: G + 400, fill: "#FFD3C4" }, o);
    el("rect", { x: -400, y: 1e3, width: 1900, height: G - 1e3, fill: "#F6B7A8" }, o);
    el("rect", { x: -400, y: 992, width: 1900, height: 16, fill: "#FFF3EC" }, o);
    el("rect", { x: -400, y: -400, width: 1900, height: 560, fill: "#F2E6EE" }, o);
    el("rect", { x: -400, y: 150, width: 1900, height: 20, fill: "#D9C3D3" }, o);
    [110, 540, 970].forEach(function(x2) {
      el("path", { d: "M" + (x2 - 110) + " 60H" + (x2 + 110) + "L" + (x2 + 130) + " 104H" + (x2 - 130) + "Z", fill: "#fff", stroke: INK, "stroke-width": 5 }, o);
    });
    var gr = el("linearGradient", { id, x1: 0, y1: 0, x2: 0, y2: 1 }, df);
    [[0, "#8F86D8"], [0.5, "#FF9FA6"], [1, "#FFE3D8"]].forEach(function(c) {
      el("stop", { offset: c[0], "stop-color": c[1] }, gr);
    });
    var dawnW = [];
    [[130, 330]].forEach(function(w) {
      var x2 = w[0], y = w[1];
      el("rect", { x: x2 - 100, y, width: 200, height: 420, fill: "#9FD9FF" }, o);
      el("circle", { cx: x2 + 30, cy: y + 130, r: 44, fill: "#FFF9F0" }, o);
      el("path", { d: "M" + (x2 - 100) + " " + (y + 350) + "q60 -50 110 -14t90 -10V" + (y + 420) + "H" + (x2 - 100) + "Z", fill: "#7FC58A" }, o);
      var d = el("g", {}, o);
      el("rect", { x: x2 - 100, y, width: 200, height: 420, fill: "url(#" + id + ")" }, d);
      el("path", { d: "M" + (x2 - 100) + " " + (y + 350) + "q60 -50 110 -14t90 -10V" + (y + 420) + "H" + (x2 - 100) + "Z", fill: "#6B5C9E" }, d);
      dawnW.push(d);
      el("path", { d: "M" + (x2 - 100) + " " + y + "h200v420h-200ZM" + x2 + " " + y + "v420M" + (x2 - 100) + " " + (y + 170) + "h200", fill: "none", stroke: "#fff", "stroke-width": 18 }, o);
      el("path", { d: "M" + (x2 - 110) + " " + (y - 10) + "h220v440h-220Z", fill: "none", stroke: INK, "stroke-width": 5 }, o);
    });
    var LC = ["#5FBFAE", "#74CDBB", "#5FBFAE", "#74CDBB", "#5FBFAE", "#74CDBB", "#5FBFAE", "#74CDBB"];
    for (i = 0; i < 8; i++) {
      var x = -170 + i * 118;
      el("rect", { x, y: 1010, width: 118, height: G - 1010, fill: LC[i], stroke: INK, "stroke-width": 6 }, o);
      for (j = 0; j < 3; j++) el("path", { d: "M" + (x + 34) + " " + (1046 + j * 16) + "h50", stroke: "#2F7F73", "stroke-width": 6, "stroke-linecap": "round" }, o);
      el("rect", { x: x + 88, y: 1210, width: 12, height: 40, rx: 5, fill: "#F4F7FA", stroke: INK, "stroke-width": 4 }, o);
    }
    el("rect", { x: s.locker.x - 53, y: 1016, width: 106, height: G - 1016, fill: "#235F57" }, o);
    el("path", { d: "M" + (s.locker.x - 53) + " 1070h106", stroke: INK, "stroke-width": 5 }, o);
    var ld = el("g", {}, o);
    el("rect", { x: s.locker.x - 56, y: 1013, width: 112, height: G - 1013, fill: "#74CDBB", stroke: INK, "stroke-width": 6 }, ld);
    for (j = 0; j < 3; j++) el("path", { d: "M" + (s.locker.x - 24) + " " + (1046 + j * 16) + "h50", stroke: "#2F7F73", "stroke-width": 6, "stroke-linecap": "round" }, ld);
    el("rect", { x: s.locker.x + 30, y: 1210, width: 12, height: 40, rx: 5, fill: "#F4F7FA", stroke: INK, "stroke-width": 4 }, ld);
    el("rect", { x: -400, y: G, width: 1900, height: 900, fill: "#BFD0E4" }, o);
    el("rect", { x: -400, y: G, width: 1900, height: 14, fill: "#fff" }, o);
    for (i = 0; i < 9; i++) el("path", { d: "M" + (-300 + i * 210) + " " + (G + 14) + "l" + (i - 4) * 60 + " 480", stroke: "#A9BDD5", "stroke-width": 6 }, o);
    [90, 230].forEach(function(y) {
      el("path", { d: "M-400 " + (G + y) + "H1500", stroke: "#A9BDD5", "stroke-width": 6 }, o);
    });
    var DX = 900;
    el("path", { d: "M" + (DX - 130) + " " + G + "L" + (DX - 330) + " " + (G + 230) + "H" + (DX + 330) + "L" + (DX + 130) + " " + G + "Z", fill: TEAL, opacity: 0.28 }, o);
    el("rect", { x: DX - 130, y: 950, width: 260, height: G - 950, fill: "#fff", stroke: INK, "stroke-width": 7 }, o);
    el("rect", { x: DX - 106, y: 974, width: 212, height: G - 974, fill: "#EFFFFC" }, o);
    el("path", { d: "M" + (DX - 106) + " " + G + "V974h212V" + G, fill: "none", stroke: TEAL, "stroke-width": 14 }, o);
    var leaf = el("g", {}, o);
    el("rect", { x: 0, y: 981, width: 198, height: G - 981, fill: "#3E57B8", stroke: INK, "stroke-width": 7 }, leaf);
    el("rect", { x: 44, y: 1030, width: 110, height: 130, rx: 8, fill: TEAL, stroke: INK, "stroke-width": 6 }, leaf);
    el("circle", { cx: 24, cy: 1230, r: 12, fill: "#fff", stroke: INK, "stroke-width": 5 }, leaf);
    el("rect", { x: DX - 125, y: 846, width: 250, height: 92, rx: 12, fill: INK, stroke: TEAL, "stroke-width": 8 }, o);
    txt(o, DX, 914, 64, "#fff", "EXAM");
    var beam = el("path", { d: "M30 750H230L620 " + (G + 200) + "H200Z", fill: "#fff", opacity: 0 }, o), dark = el("rect", { x: -400, y: -400, width: 1900, height: 2900, fill: "#2B1550", opacity: 0 }, o);
    var CX = 402, CY = 470, cal = el("g", { transform: "translate(" + CX + " " + CY + ")" }, o);
    el("rect", { x: -142, y: -20, width: 284, height: 330, rx: 16, fill: "#fff", stroke: INK, "stroke-width": 8 }, cal);
    el("path", { d: "M-138 60V-4a12 12 0 0 1 12 -12H126a12 12 0 0 1 12 12V60Z", fill: RED }, cal);
    txt(cal, 0, 42, 46, "#fff", "DAYS");
    [-80, 80].forEach(function(x2) {
      el("rect", { x: x2 - 8, y: -46, width: 16, height: 50, rx: 8, fill: "#C7CEDC", stroke: INK, "stroke-width": 5 }, cal);
    });
    var nums = s.days.map(function(q) {
      return txt(cal, 0, 256, 210, INK, String(q[1]), { opacity: 0 });
    }), tears = s.days.map(function(q, i2) {
      var g = el("g", { opacity: 0 }, cal);
      el("rect", { x: -130, y: 66, width: 260, height: 236, fill: "#fff", stroke: INK, "stroke-width": 7 }, g);
      txt(g, 0, 256, 210, INK, String(i2 ? s.days[i2 - 1][1] : q[1]));
      return g;
    });
    var bn = el("g", {}, o);
    el("path", { d: "M-130 0V-66M130 0V-66", stroke: INK, "stroke-width": 18 }, bn);
    el("rect", { x: -170, y: -86, width: 340, height: 26, rx: 8, fill: "#E88B9B", stroke: INK, "stroke-width": 6 }, bn);
    var fg = el("g", { "stroke-linejoin": "round", "stroke-linecap": "round" }, o), armB = [el("path", { fill: "none", stroke: "#7B5BE8" }, fg), el("path", { fill: "none", stroke: "#7B5BE8" }, fg)], body = el("path", { fill: "#1B1033", stroke: "#7B5BE8" }, fg), armF = [el("path", { fill: "none", stroke: "#1B1033" }, fg), el("path", { fill: "none", stroke: "#1B1033" }, fg)];
    var claws = [0, 1].map(function() {
      var g = el("g", {}, fg);
      [-26, 0, 26].forEach(function(a) {
        var c = el("g", { transform: "rotate(" + a + ")" }, g);
        el("rect", { x: -9, y: 4, width: 18, height: 62, rx: 5, fill: RED, stroke: INK, "stroke-width": 4 }, c);
        el("path", { d: "M-9 66L0 92L9 66Z", fill: "#fff", stroke: INK, "stroke-width": 4 }, c);
      });
      el("circle", { r: 26, fill: "#1B1033", stroke: "#7B5BE8", "stroke-width": 5 }, g);
      return g;
    });
    var clk = el("g", {}, fg);
    el("circle", { r: 50, fill: "#F4F7FA", stroke: "#7B5BE8", "stroke-width": 7 }, clk);
    for (i = 0; i < 12; i++) el("path", { d: "M0 -42V-34", stroke: INK, "stroke-width": 4, transform: "rotate(" + i * 30 + ")" }, clk);
    var h1 = el("path", { d: "M0 6V-32", stroke: INK, "stroke-width": 7 }, clk), h2 = el("path", { d: "M0 5V-22", stroke: RED, "stroke-width": 8 }, clk);
    var head = el("g", {}, fg);
    el("path", { d: "M-88 60Q-116 -30 -70 -76L-62 -118L-30 -92Q0 -102 30 -92L62 -118L70 -76Q116 -30 88 60Q0 104 -88 60Z", fill: "#1B1033", stroke: "#7B5BE8", "stroke-width": 9 }, head);
    var face = el("g", {}, head), M = {};
    function eyes(g, d, c) {
      el("path", { d, fill: c || "#fff" }, g);
    }
    M.grin = el("g", {}, face);
    eyes(M.grin, "M-58 -34L-14 -10Q-30 18 -54 2ZM58 -34L14 -10Q30 18 54 2Z");
    el("path", { d: "M-46 30L-30 50L-14 32L0 52L14 32L30 50L46 30", stroke: "#fff", "stroke-width": 8, fill: "none" }, M.grin);
    M.angry = el("g", {}, face);
    eyes(M.angry, "M-60 -40L-10 -8Q-24 12 -56 -2ZM60 -40L10 -8Q24 12 56 -2Z", RED);
    el("path", { d: "M-34 44L-18 30L0 44L18 30L34 44", stroke: "#fff", "stroke-width": 9, fill: "none" }, M.angry);
    M.shock = el("g", {}, face);
    [-34, 34].forEach(function(x2) {
      el("circle", { cx: x2, cy: -10, r: 25, fill: "#fff" }, M.shock);
      el("circle", { cx: x2, cy: -8, r: 7, fill: INK }, M.shock);
    });
    el("ellipse", { cx: 0, cy: 44, rx: 13, ry: 17, fill: "#fff" }, M.shock);
    M.sad = el("g", {}, face);
    [-36, 36].forEach(function(x2) {
      el("circle", { cx: x2, cy: -4, r: 27, fill: "#fff" }, M.sad);
      el("circle", { cx: x2, cy: -12, r: 13, fill: INK }, M.sad);
      el("circle", { cx: x2 + 5, cy: -17, r: 5, fill: "#fff" }, M.sad);
    });
    el("path", { d: "M-15 46Q0 36 15 46", stroke: "#fff", "stroke-width": 8, fill: "none" }, M.sad);
    var sl = s.slices.map(function() {
      var g = el("g", { opacity: 0 }, o);
      el("path", { d: "M-100 6Q-104 -22 -50 -20Q0 -32 50 -20Q104 -22 100 6Q60 28 0 22Q-60 30 -100 6Z", fill: "#1B1033", stroke: "#7B5BE8", "stroke-width": 8 }, g);
      return g;
    });
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      var last = {}, R = s.fear, B = s.bench;
      function put(nn, id2, attr, t2) {
        var str = JSON.stringify(attr);
        if (last[id2] === str) return;
        last[id2] = str;
        var u = {}, at = {};
        for (var q2 in attr) if (q2 === "opacity") u.opacity = attr[q2];
        else at[q2] = attr[q2];
        u.attr = at;
        tl.set(nn, u, t2);
      }
      function hand(side, f2, rest) {
        var ks = R.arm.filter(function(q3) {
          return q3[1] === side;
        }), a = null, b = null;
        ks.forEach(function(q3) {
          if (q3[0] <= f2) a = q3;
          else if (!b) b = q3;
        });
        function P(q3) {
          return !q3 || q3[2] === 0 && q3.length < 4 ? rest : [q3[2], q3[3]];
        }
        if (!b) return P(a);
        var span = Math.min(12, b[0] - (a ? a[0] : b[0] - 12)), u = Math.max(0, 1 - (b[0] - f2) / Math.max(1, span));
        u = u * u;
        var p = P(a), q2 = P(b);
        return [p[0] + (q2[0] - p[0]) * u, p[1] + (q2[1] - p[1]) * u];
      }
      for (var f = 0; f < T.totalFrames; f++) {
        var t = Math.max(0, f / FPS - 6e-4), H = key(R.h, f), x2 = key(R.x, f), y = G, wob = Math.sin(f / 9), c = Math.max(0, Math.min(1, (620 - H) / 480));
        R.hop.forEach(function(q2) {
          if (f >= q2[0] && f < q2[1]) y -= Math.abs(Math.sin((f - q2[0]) / 5)) * H * 0.22;
        });
        var sq = 1;
        R.stamp.forEach(function(q2) {
          var u = f - q2;
          if (u >= -6 && u < 0) sq = 1.12;
          if (u >= 0 && u < 6) sq = 0.86 + u * 0.023;
        });
        var hr = H * (0.115 + 0.13 * c), roof = Math.min(H, G - 190), bend = Math.max(0, (H - roof) / 1), nx = x2 - bend * 0.62, top = y - Math.min(H * sq, G - 190), hy = top + hr * 1.15, sy = hy + hr * 0.75, sw = H * (0.13 + 0.04 * c), hem = H * (0.12 + 0.05 * c), mid = (sy + y) / 2, st = Math.max(3.5, H * 7e-3 + 2);
        var d = "M" + n1(x2 - hem) + " " + n1(y);
        for (var q = 0; q < 5; q++) {
          var a0 = x2 - hem + 2 * hem * (q + 0.5) / 5, a1 = x2 - hem + 2 * hem * (q + 1) / 5;
          d += "L" + n1(a0) + " " + n1(y - H * 0.05 - 4 * Math.sin(f / 6 + q)) + "L" + n1(a1) + " " + n1(y);
        }
        d += "C" + n1(x2 + hem * 1.1 + wob * H * 0.012) + " " + n1(mid) + " " + n1(nx + sw * 1.2) + " " + n1(sy + H * 0.16) + " " + n1(nx + sw * 0.75) + " " + n1(sy) + "Q" + n1(nx) + " " + n1(sy - hr * 0.6) + " " + n1(nx - sw * 0.75) + " " + n1(sy) + "C" + n1(nx - sw * 1.2) + " " + n1(sy + H * 0.16) + " " + n1(x2 - hem * 1.1 + wob * H * 0.012) + " " + n1(mid) + " " + n1(x2 - hem) + " " + n1(y) + "Z";
        put(body, "body", { d, "stroke-width": n1(st) }, t);
        [-1, 1].forEach(function(sd, i2) {
          var shx = nx + sd * sw * 0.72, shy = sy + H * 0.045, rest = [x2 + sd * H * (0.25 + 0.012 * wob), y - H * (0.3 + 0.012 * Math.sin(f / 11 + i2))], h = hand(sd, f, rest), ex = (shx + h[0]) / 2 + sd * H * 0.06, ey = (shy + h[1]) / 2 + (h[1] < shy ? 0 : -H * 0.05), p = "M" + n1(shx) + " " + n1(shy) + "Q" + n1(ex) + " " + n1(ey) + " " + n1(h[0]) + " " + n1(h[1]), w = H * 0.045 + 4;
          put(armB[i2], "ab" + i2, { d: p, "stroke-width": n1(w + st * 1.7) }, t);
          put(armF[i2], "af" + i2, { d: p, "stroke-width": n1(w) }, t);
          var an = Math.atan2(h[1] - ey, h[0] - ex) * 57.3 - 90;
          put(claws[i2], "cl" + i2, { transform: "translate(" + n1(h[0]) + " " + n1(h[1]) + ") rotate(" + n1(an) + ") scale(" + n1(Math.max(0.16, H / 950) * 100) / 100 + ")" }, t);
        });
        put(clk, "clk", { transform: "translate(" + n1((x2 + nx) / 2) + " " + n1(sy + (y - sy) * 0.42) + ") scale(" + n1(H * 18e-4 * 1e3) / 1e3 + ")" }, t);
        put(h1, "h1", { transform: "rotate(" + f * 5 % 360 + ")" }, t);
        put(h2, "h2", { transform: "rotate(" + n1(f * 0.42 % 360) + ")" }, t);
        put(head, "head", { transform: "translate(" + n1(nx - bend * 0.25) + " " + n1(hy) + ") rotate(" + n1(-bend * 0.11 + 2.5 * Math.sin(f / 13)) + ") scale(" + n1(hr / 92 * 1e3) / 1e3 + ")" }, t);
        put(face, "face", { transform: "translate(" + 16 * step(R.look, f) + " 0)" }, t);
        var mo = step(R.mood, f);
        for (var m in M) put(M[m], "m" + m, { opacity: m === mo ? 1 : 0 }, t);
        put(dark, "dark", { opacity: Math.round(Math.max(0, Math.min(1, (H - 260) / 900)) * 38) / 100 }, t);
        put(ld, "ld", { opacity: f >= s.locker.front[0] && f < s.locker.front[1] + 14 ? 0 : 1 }, t);
        sl.forEach(function(g, i2) {
          var q2 = s.slices[i2], u = f - q2[0];
          if (u < 0 || u > 26) {
            put(g, "s" + i2, { opacity: 0 }, t);
            return;
          }
          var dir = i2 % 2 ? 1 : -1;
          put(g, "s" + i2, { opacity: u > 18 ? n1((26 - u) / 8) : 1, transform: "translate(" + n1(q2[2] + dir * u * 13) + " " + n1(G - q2[1] - 17 * u + 0.95 * u * u) + ") rotate(" + n1(dir * u * 13) + ") scale(" + n1(Math.max(0.3, q2[1] / 850) * 100) / 100 + ")" }, t);
        });
        var cur = 0;
        s.days.forEach(function(q2, i2) {
          if (f >= q2[0]) cur = i2;
        });
        nums.forEach(function(g, i2) {
          put(g, "n" + i2, { opacity: i2 === cur ? 1 : 0 }, t);
        });
        tears.forEach(function(g, i2) {
          var u = f - s.days[i2][0];
          put(g, "t" + i2, i2 && u >= 0 && u < 30 ? { opacity: u > 22 ? n1((30 - u) / 8) : 1, transform: "translate(" + n1(-u * 5) + " " + n1(-60 * Math.sin(Math.min(1, u / 10) * Math.PI) + 0.9 * u * u) + ") rotate(" + n1(-u * 3.4) + ")" } : { opacity: 0 }, t);
        });
        var dw = Math.max(0, Math.min(1, (f - s.dawn[0]) / (s.dawn[1] - s.dawn[0])));
        put(dawnW[0], "dw", { opacity: Math.round((1 - dw) * 25) / 25 }, t);
        put(beam, "beam", { opacity: Math.round(dw * 30) / 100 }, t);
        put(leaf, "leaf", { transform: "translate(" + (DX - 99 + n1(198 * 0)) + " 0) scale(" + n1(Math.max(0.06, 1 - 0.94 * key(s.door, f, 1)) * 1e3) / 1e3 + " 1)" }, t);
        var bt = f < B.tip ? 0 : Math.min(1, (f - B.tip) / 7), up = f >= B.b ? 1 : 0;
        put(bn, "bn", { opacity: f >= B.a && f < B.b ? 1 : 0, transform: "translate(" + (B.x - 170 * bt * 0) + " " + G + ") rotate(" + n1(-24 * bt) + " -130 0)" }, t);
      }
    });
    return { w: 1080, h: 1920 };
  });
})(window);
