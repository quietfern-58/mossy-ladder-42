(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", TEAL = "#2EE6D6", LIME = "#B9DB2F", BLUE = "#2F62D9", RED = "#FF3B5C", N = 0;
  function n1(v) {
    return Math.round(v * 10) / 10;
  }
  function key(ks, f) {
    if (f <= ks[0][0]) return ks[0][1];
    for (var i = 1; i < ks.length; i++) if (f < ks[i][0]) {
      var a = ks[i - 1], b = ks[i];
      return a[1] + (b[1] - a[1]) * (f - a[0]) / Math.max(1, b[0] - a[0]);
    }
    return ks[ks.length - 1][1];
  }
  function txt(g, x, y, size, fill, str, extra) {
    var a = { x, y, "font-size": size, "font-weight": 800, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill };
    for (var q in extra || {}) a[q] = extra[q];
    var t = el("text", a, g);
    t.textContent = str;
    return t;
  }
  S.registerProp("ch2_focus/planroom", function(s, k) {
    var o = k.body, G = s.floor, i, j, id = "plr" + N++, df = el("defs", {}, o);
    el("rect", { x: -400, y: -400, width: 1900, height: G + 400, fill: "#CBDCFF" }, o);
    el("rect", { x: 540, y: -400, width: 960, height: G + 400, fill: "#DCF0BE" }, o);
    el("path", { d: "M540 -400V" + G, stroke: "#B3C6EE", "stroke-width": 8 }, o);
    el("rect", { x: -400, y: G - 96, width: 1900, height: 96, fill: "#fff" }, o);
    el("path", { d: "M-400 " + (G - 96) + "H1500", stroke: "#CFC9DC", "stroke-width": 6 }, o);
    var wx = 830, wy = 640, cp = el("clipPath", { id }, df);
    el("rect", { x: wx - 160, y: wy - 150, width: 320, height: 380, rx: 14 }, cp);
    var W = el("g", { "clip-path": "url(#" + id + ")" }, o);
    el("rect", { x: wx - 160, y: wy - 150, width: 320, height: 380, fill: "#AEE3FF" }, W);
    var dusk = el("rect", { x: wx - 160, y: wy - 150, width: 320, height: 380, fill: "#FF9C8F", opacity: 0 }, W), night = el("g", { opacity: 0 }, W);
    el("rect", { x: wx - 160, y: wy - 150, width: 320, height: 380, fill: "#232A6B" }, night);
    for (i = 0; i < 14; i++) el("circle", { cx: wx - 150 + i * 97 % 300, cy: wy - 140 + i * 61 % 220, r: 2.5 + i % 3, fill: "#fff" }, night);
    var sun = el("circle", { r: 38, fill: "#fff", stroke: "#FFE1EA", "stroke-width": 12 }, W);
    var FI = el("g", {}, W);
    el("path", { d: "M" + (wx - 170) + " " + (wy + 180) + "q70 -60 130 -20t110 -26t110 30V" + (wy + 240) + "H" + (wx - 170) + "Z", fill: "#fff", stroke: "#C9D6EA", "stroke-width": 5 }, W);
    [[-110, 130], [96, 118]].forEach(function(q) {
      el("path", { d: "M" + (wx + q[0]) + " " + (wy + q[1]) + "l-34 64h68Z", fill: "#3F9A78", stroke: INK, "stroke-width": 4 }, W);
    });
    el("path", { d: "M" + (wx - 160) + " " + (wy - 150) + "h320v380h-320ZM" + wx + " " + (wy - 150) + "v380M" + (wx - 160) + " " + (wy + 40) + "h320", fill: "none", stroke: "#fff", "stroke-width": 20 }, o);
    el("rect", { x: wx - 172, y: wy - 162, width: 344, height: 404, rx: 14, fill: "none", stroke: INK, "stroke-width": 6 }, o);
    el("rect", { x: wx - 190, y: wy + 230, width: 380, height: 24, rx: 6, fill: "#fff", stroke: INK, "stroke-width": 6 }, o);
    el("rect", { x: -400, y: G, width: 1900, height: 900, fill: "#D9B8C4" }, o);
    el("rect", { x: -400, y: G, width: 1900, height: 12, fill: "#fff" }, o);
    for (i = 0; i < 9; i++) el("path", { d: "M" + (-300 + i * 210) + " " + (G + 14) + "l" + (i - 4) * 60 + " 480", stroke: "#C9A3B1", "stroke-width": 6 }, o);
    el("ellipse", { cx: 540, cy: G + 170, rx: 520, ry: 80, fill: "#8FD3C6", stroke: "#6BB9AA", "stroke-width": 7 }, o);
    var shade = el("rect", { x: -400, y: -400, width: 1900, height: 2900, fill: "#2A2566", opacity: 0 }, o);
    var LG = el("g", { fill: "none", stroke: BLUE, "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round" }, o), lines = s.lines.map(function(q) {
      return el("path", { d: q[2], pathLength: 100, "stroke-dasharray": "100 100", "stroke-dashoffset": 100, opacity: 0 }, LG);
    });
    var P = el("g", {}, o), X0 = 52, Y0 = 500, TW = 118, TH = 136, art = ["M20 30h50v34h-50ZM70 47h26v40", "M24 24v80M24 64h64M88 40v50", "M59 30a26 26 0 1 0 1 0M59 82v26", "M20 100L50 40L98 62", "M22 34h74M22 58h50M22 82h64", "M30 30h56v28h-56ZM30 78h56v28h-56ZM58 58v20", "M20 68h70M74 50l22 18l-22 18", "M24 100V60h20v40M52 100V38h20v62M80 100V74h16v26", "M59 26l34 42l-34 42l-34 -42Z", "M22 40q30 -30 40 10t36 4M22 90h74", "M24 30h30v30h-30ZM64 74h30v30h-30ZM54 45h28v29", "M20 106L98 28M70 28h28v28"], tiles = [];
    for (i = 0; i < 12; i++) {
      var tx = X0 + i % 4 * TW, ty = Y0 + Math.floor(i / 4) * TH, g = el("g", { transform: "translate(" + tx + " " + ty + ")", opacity: 0 }, P);
      el("rect", { width: TW, height: TH, fill: BLUE, stroke: "#1C3F9E", "stroke-width": 4 }, g);
      el("path", { d: "M0 34H118M0 68H118M0 102H118M30 0V136M59 0V136M88 0V136", stroke: "#5B86EA", "stroke-width": 2 }, g);
      el("path", { d: art[i], stroke: "#fff", "stroke-width": 7, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      tiles.push(g);
    }
    var ttl = el("g", { opacity: 0 }, P);
    el("rect", { x: X0 + 56, y: Y0 - 76, width: 360, height: 72, rx: 10, fill: "#1C3F9E", stroke: INK, "stroke-width": 6 }, ttl);
    txt(ttl, X0 + 236, Y0 - 22, 52, "#fff", "PLAN 2027");
    var hx = X0 + 1.5 * TW, hy = Y0 + 1.5 * TH, hole = el("path", { d: "M" + (hx - 54) + " " + (hy - 50) + "l40 14l22 -30l20 34l44 4l-26 32l14 40l-42 -14l-30 26l-8 -40l-38 -14l26 -22Z", fill: "#F7F4FA", stroke: INK, "stroke-width": 6, opacity: 0 }, P), pat = el("g", { opacity: 0, transform: "translate(" + hx + " " + hy + ") rotate(-7)" }, P);
    el("rect", { x: -66, y: -74, width: 132, height: 148, fill: "#fff", stroke: INK, "stroke-width": 6 }, pat);
    [[-66, -74], [66, 74]].forEach(function(q) {
      el("rect", { x: q[0] - 26, y: q[1] - 12, width: 52, height: 24, fill: "#FF9CC6", stroke: INK, "stroke-width": 4, transform: "rotate(-40 " + q[0] + " " + q[1] + ")" }, pat);
    });
    el("path", { d: "M-34 0L-8 26L38 -28", stroke: BLUE, "stroke-width": 12, fill: "none", "stroke-linecap": "round" }, pat);
    var cor = el("path", { d: "M" + (X0 + 4 * TW + 4) + " " + (Y0 + 3 * TH + 4) + "v-120l-24 16l-14 28l-30 10l-16 32l-34 34Z", fill: "#F7F4FA", stroke: INK, "stroke-width": 5, opacity: 0 }, P);
    var rays = el("g", { opacity: 0, stroke: BLUE, "stroke-width": 12, "stroke-linecap": "round" }, o);
    for (i = 0; i < 20; i++) {
      var a = i * Math.PI / 10, rx = Math.cos(a), ry = Math.sin(a);
      el("path", { d: "M" + n1(290 + rx * 300) + " " + n1(690 + ry * 300) + "L" + n1(290 + rx * 360) + " " + n1(690 + ry * 360) }, rays);
    }
    var ld = el("g", {}, o);
    el("path", { d: "M-46 0L-34 -800M46 0L34 -800", stroke: INK, "stroke-width": 24, "stroke-linecap": "round" }, ld);
    el("path", { d: "M-46 0L-34 -800M46 0L34 -800", stroke: "#F4A6B7", "stroke-width": 13, "stroke-linecap": "round" }, ld);
    for (i = 1; i < 10; i++) {
      el("path", { d: "M-42 " + -i * 80 + "H42", stroke: INK, "stroke-width": 20, "stroke-linecap": "round" }, ld);
      el("path", { d: "M-42 " + -i * 80 + "H42", stroke: "#F4A6B7", "stroke-width": 10, "stroke-linecap": "round" }, ld);
    }
    var lp = el("g", {}, o);
    el("path", { d: "M0 -700V0", stroke: INK, "stroke-width": 8 }, lp);
    el("path", { d: "M-74 46Q-60 -4 0 -4Q60 -4 74 46Z", fill: "#FF9CC6", stroke: INK, "stroke-width": 7, "stroke-linejoin": "round" }, lp);
    el("ellipse", { cx: 0, cy: 48, rx: 30, ry: 12, fill: "#fff", stroke: INK, "stroke-width": 5 }, lp);
    var A = {}, J = {};
    [[342, TEAL, A, 1], [738, LIME, J, 2]].forEach(function(q) {
      s.count.forEach(function(c) {
        var v = c[q[3]];
        if (!q[2][v]) q[2][v] = txt(o, q[0] - 16, 264, 170, q[1], String(v), { opacity: 0, "text-anchor": "end", stroke: INK, "stroke-width": 13, "paint-order": "stroke", "stroke-linejoin": "round" });
      });
      txt(o, q[0] - 2, 200, 78, INK, "/12", { "text-anchor": "start" });
      txt(o, q[0] + 4, 262, 50, INK, "DONE", { "text-anchor": "start" });
    });
    el("path", { d: "M160 348H800", stroke: "#fff", "stroke-width": 26, "stroke-linecap": "round" }, o);
    el("path", { d: "M160 348H800", stroke: "#A9A3BD", "stroke-width": 14, "stroke-linecap": "round" }, o);
    var road = el("path", { stroke: RED, "stroke-width": 14, "stroke-linecap": "round" }, o);
    el("rect", { x: 786, y: 311, width: 148, height: 74, rx: 14, fill: RED, stroke: INK, "stroke-width": 6 }, o);
    txt(o, 860, 363, 42, "#fff", "00:00");
    var cg = el("g", {}, o);
    el("rect", { x: -110, y: 300, width: 220, height: 96, rx: 18, fill: INK, stroke: "#fff", "stroke-width": 7 }, cg);
    var ck = s.clock.map(function(q) {
      return txt(cg, 0, 368, 58, "#fff", q[1], { opacity: 0 });
    });
    var fire = s.fire.map(function(q) {
      var g2 = el("g", { opacity: 0, stroke: q[3], "stroke-width": 8, "stroke-linecap": "round" }, FI);
      for (var i2 = 0; i2 < 12; i2++) {
        var a2 = i2 * Math.PI / 6;
        el("path", { d: "M" + n1(Math.cos(a2) * 34) + " " + n1(Math.sin(a2) * 34) + "L" + n1(Math.cos(a2) * 80) + " " + n1(Math.sin(a2) * 80) }, g2);
      }
      return g2;
    });
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      var last = {};
      function put(nn, id2, attr, t2) {
        var str = JSON.stringify(attr);
        if (last[id2] === str) return;
        last[id2] = str;
        var u = {}, at = {};
        for (var q in attr) if (q === "opacity") u.opacity = attr[q];
        else at[q] = attr[q];
        u.attr = at;
        tl.set(nn, u, t2);
      }
      for (var f = 0; f < T.totalFrames; f++) {
        var t = Math.max(0, f / FPS - 6e-4), c = s.count[0];
        s.count.forEach(function(q) {
          if (f >= q[0]) c = q;
        });
        for (var v in A) put(A[v], "A" + v, { opacity: +v === c[1] ? 1 : 0 }, t);
        for (v in J) put(J[v], "J" + v, { opacity: +v === c[2] ? 1 : 0 }, t);
        var ci = 0;
        s.clock.forEach(function(q, i3) {
          if (f >= q[0]) ci = i3;
        });
        ck.forEach(function(e, i3) {
          put(e, "c" + i3, { opacity: i3 === ci ? 1 : 0 }, t);
        });
        var rd = key(s.clock.map(function(q) {
          return [q[0], q[2]];
        }), f), dx = n1(270 + 404 * Math.min(1, rd) + 186 * Math.max(0, Math.min(1, (rd - 0.99) / 0.01)));
        put(road, "road", { d: "M160 348H" + dx }, t);
        put(cg, "cg", { transform: "translate(" + dx + " 0)" }, t);
        var sk = key(s.sky, f);
        put(dusk, "dusk", { opacity: n1(Math.max(0, 1 - Math.abs(sk - 0.5) * 2.6) * 20) / 20 }, t);
        put(night, "night", { opacity: Math.round(Math.max(0, Math.min(1, (sk - 0.5) * 2.6)) * 25) / 25 }, t);
        put(shade, "shade", { opacity: Math.round(sk * sk * 24) / 100 }, t);
        put(sun, "sun", { cx: n1(wx - 90 + 150 * sk), cy: n1(wy - 80 + 420 * sk * sk) }, t);
        lines.forEach(function(e, i3) {
          var q = s.lines[i3], u = Math.max(0, Math.min(1, (f - q[0]) / (q[1] - q[0])));
          put(e, "L" + i3, { opacity: u > 0 ? 1 : 0, "stroke-dashoffset": n1(100 - 100 * u) }, t);
        });
        var down = f >= s.off[0] && f < s.off[1];
        put(P, "P", { opacity: down ? 0 : 1 }, t);
        tiles.forEach(function(g2, i3) {
          put(g2, "t" + i3, { opacity: s.sheets[i3] != null && f >= s.sheets[i3] ? 1 : 0 }, t);
        });
        put(ttl, "ttl", { opacity: f >= s.title ? 1 : 0 }, t);
        put(hole, "hole", { opacity: f >= s.hole && f < s.patch ? 1 : 0 }, t);
        put(pat, "pat", { opacity: f >= s.patch ? 1 : 0 }, t);
        put(cor, "cor", { opacity: f >= s.torn ? 1 : 0 }, t);
        var sh = f >= s.shine[0] && f < s.shine[1];
        put(rays, "rays", { opacity: sh ? f % 10 < 5 ? 1 : 0.5 : 0, transform: "rotate(" + (sh ? n1((f - s.shine[0]) * 0.5) : 0) + " 290 690)" }, t);
        var la = s.ladder.k[0];
        for (var i2 = 1; i2 < s.ladder.k.length; i2++) {
          var a2 = s.ladder.k[i2 - 1], b = s.ladder.k[i2];
          if (f >= a2[0]) la = f >= b[0] ? b : [f, a2[1] + (b[1] - a2[1]) * Math.pow((f - a2[0]) / Math.max(1, b[0] - a2[0]), 2), a2[2]];
        }
        put(ld, "ld", { opacity: la[2], transform: "translate(" + s.ladder.x + " " + G + ") rotate(" + n1(la[1]) + ")" }, t);
        var sw = f >= s.lamp[2] && f < s.lamp[3] + 60 ? 9 * Math.sin((f - s.lamp[2]) / 7) * (f < s.lamp[3] ? 1 : 1 - (f - s.lamp[3]) / 60) : 0;
        put(lp, "lp", { transform: "translate(" + s.lamp[0] + " " + s.lamp[1] + ") rotate(" + n1(sw) + " 0 -700)" }, t);
        fire.forEach(function(g2, i3) {
          var q = s.fire[i3], u = f - q[0];
          put(g2, "fi" + i3, u >= 0 && u < 26 ? { opacity: u > 17 ? n1((26 - u) / 9) : 1, transform: "translate(" + (wx + q[1]) + " " + (wy + q[2]) + ") scale(" + n1((0.3 + 1.1 * (1 - Math.pow(1 - u / 26, 3))) * 100) / 100 + ")" } : { opacity: 0 }, t);
        });
      }
    });
    return { w: 1080, h: 1920 };
  });
})(window);
