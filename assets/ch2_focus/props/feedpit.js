(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", TEAL = "#2EE6D6", PINK = "#FF4FA3", V = "#7B6CFF", LIME = "#D4F25A", N = 0;
  function n1(v) {
    return Math.round(v * 10) / 10;
  }
  function txt(g, x, y, size, fill, str, extra) {
    var a = { x, y, "font-size": size, "font-weight": 800, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill };
    for (var q in extra || {}) a[q] = extra[q];
    var t = el("text", a, g);
    t.textContent = str;
    return t;
  }
  function icon(g, kind, c) {
    if (kind === 0) el("path", { d: "M-18 -24L26 0L-18 24Z", fill: c, stroke: c, "stroke-width": 8, "stroke-linejoin": "round" }, g);
    else if (kind === 1) el("path", { d: "M0 30C-52 -4 -34 -48 0 -20C34 -48 52 -4 0 30Z", fill: c }, g);
    else if (kind === 2) el("path", { d: "M-24 14Q-22 -28 0 -28Q22 -28 24 14ZM-8 22a8 8 0 0 0 16 0Z", fill: c }, g);
    else {
      el("circle", { r: 26, fill: "none", stroke: c, "stroke-width": 9 }, g);
      [-10, 10].forEach(function(x) {
        el("circle", { cx: x, cy: -6, r: 4.5, fill: c }, g);
      });
      el("path", { d: "M-11 8Q0 19 11 8", stroke: c, "stroke-width": 5, fill: "none", "stroke-linecap": "round" }, g);
    }
  }
  S.registerProp("ch2_focus/feedpit", function(s, k) {
    var o = k.body, R = s.rim, A = s.hole[0], B = s.hole[1], BOT = 4400, i, j, id = "pit" + N++, df = el("defs", {}, o);
    function grad(nm, st) {
      var g2 = el("linearGradient", { id: id + nm, x1: 0, y1: 0, x2: 0, y2: 1 }, df);
      st.forEach(function(c3) {
        el("stop", { offset: c3[0], "stop-color": c3[1] }, g2);
      });
      return "url(#" + id + nm + ")";
    }
    el("rect", { x: -700, y: -1400, width: 2500, height: R + 1400, fill: grad("s", [[0, "#0D1240"], [0.6, "#2A2F86"], [1, "#6A5BC2"]]) }, o);
    for (i = 0; i < 60; i++) el("circle", { cx: -500 + i * 367 % 2100, cy: -1200 + i * 541 % 2e3, r: 2 + i % 3, fill: "#fff", opacity: 0.5 + i % 4 * 0.12 }, o);
    var FW = el("g", {}, o);
    [[-300, 620, 260], [-60, 780, 190], [110, 560, 170], [270, 700, 150], [700, 640, 180], [870, 500, 190], [1050, 720, 240], [1270, 600, 260]].forEach(function(h, q) {
      el("rect", { x: h[0], y: h[1], width: h[2], height: R - h[1], fill: q % 2 ? "#1B2160" : "#232B78" }, o);
      el("path", { d: "M" + h[0] + " " + h[1] + "h" + h[2] + "v14h-" + h[2] + "Z", fill: "#E8EEFF" }, o);
      for (var a = 0; a < Math.floor(h[2] / 46); a++) for (var b = 0; b < 9; b++) if ((a * 7 + b * 3 + q) % 4) el("rect", { x: h[0] + 16 + a * 46, y: h[1] + 40 + b * 66, width: 22, height: 32, rx: 3, fill: (a + b + q) % 5 ? "#FFE9F2" : TEAL, opacity: 0.85 }, o);
    });
    var night = el("rect", { x: -700, y: -1400, width: 2500, height: R + 1400, fill: "#0E0820", opacity: 0 }, o);
    el("rect", { x: A - 10, y: R - 4, width: B - A + 20, height: BOT - R, fill: "#0E0820" }, o);
    el("rect", { x: A + 60, y: R, width: B - A - 120, height: BOT - R, fill: "#150C30" }, o);
    [-700, B].forEach(function(x, w) {
      el("rect", { x, y: R, width: w ? 1100 : A + 700, height: BOT - R, fill: "#241650" }, o);
      el("path", { d: "M" + (w ? B : A) + " " + R + "V" + BOT, stroke: INK, "stroke-width": 12 }, o);
    });
    for (i = 0; i < 26; i++) {
      var y = R + 90 + i * 118;
      el("path", { d: "M-700 " + y + "H" + A + "M" + B + " " + y + "H1800", stroke: "#1A0F3D", "stroke-width": 7 }, o);
    }
    s.rails.forEach(function(x) {
      el("path", { d: "M" + x + " " + (R + 700) + "V" + BOT, stroke: "#4A3790", "stroke-width": 12 }, o);
      el("path", { d: "M" + x + " " + (R + 700) + "V" + BOT, stroke: "#8E78E0", "stroke-width": 3, "stroke-dasharray": "26 18" }, o);
    });
    var glow = [], CC = [PINK, TEAL, V, LIME, "#5AB4FF"];
    for (i = 0; i < 26; i++) {
      var left = i % 2, cy = R + 190 + i * 112, cx = left ? A - 96 - i * 53 % 60 : B + 96 + i * 37 % 60, c = CC[i * 3 % 5], g = el("g", { transform: "translate(" + cx + " " + cy + ")" }, o);
      el("path", { d: left ? "M60 0H" + (A - cx) : "M-60 0H" + (B - cx), stroke: "#8E78E0", "stroke-width": 9 }, g);
      el("rect", { x: -74, y: -56, width: 148, height: 112, rx: 18, fill: c, opacity: 0.25 }, g);
      el("rect", { x: -62, y: -46, width: 124, height: 92, rx: 14, fill: "#150C30", stroke: c, "stroke-width": 8 }, g);
      icon(g, i * 5 % 4, c);
      glow.push(g);
    }
    for (i = 0; i < 14; i++) {
      var bg = el("g", { transform: "translate(" + (A + 110 + i * 191 % (B - A - 220)) + " " + (R + 330 + i * 205) + ") scale(0.72)", opacity: 0.5 }, o), c2 = CC[(i * 2 + 1) % 5];
      el("rect", { x: -62, y: -46, width: 124, height: 92, rx: 14, fill: "#1C1140", stroke: c2, "stroke-width": 7 }, bg);
      icon(bg, (i * 3 + 1) % 4, c2);
      glow.push(bg);
    }
    var faces = s.clock.map(function() {
      return [];
    }), clocks = s.clocks.map(function(q) {
      var g2 = el("g", { transform: "translate(" + q[0] + " " + q[1] + ") scale(" + q[2] + ")" }, o);
      if (q[3] === "wire") el("path", { d: "M-190 -70L-800 -260M190 -70L800 -260", stroke: INK, "stroke-width": 8 }, g2);
      else el("path", { d: "M0 -80V-150", stroke: "#8E78E0", "stroke-width": 12 }, g2);
      el("rect", { x: -212, y: -82, width: 424, height: 164, rx: 26, fill: INK, stroke: "#fff", "stroke-width": 9 }, g2);
      s.clock.forEach(function(c3, i2) {
        faces[i2].push(txt(g2, 0, 41, 116, i2 === s.clock.length - 1 ? LIME : TEAL, c3[1], { opacity: 0 }));
      });
      return g2;
    });
    [[-700, A], [B, 1800]].forEach(function(q) {
      el("rect", { x: q[0], y: R, width: q[1] - q[0], height: 74, fill: "#5C6BB5", stroke: INK, "stroke-width": 7 }, o);
    });
    el("path", { d: "M-700 " + (R - 4) + "H" + (A + 6) + "q8 30 -14 34q-20 26 -44 4q-26 26 -56 2q-40 28 -80 0H-700Z", fill: "#F4F7FF", stroke: INK, "stroke-width": 6 }, o);
    el("path", { d: "M1800 " + (R - 4) + "H" + (B - 6) + "q-8 30 14 34q20 26 44 4q26 26 56 2q40 28 80 0H1800Z", fill: "#F4F7FF", stroke: INK, "stroke-width": 6 }, o);
    var br = [[A, 1], [B, -1], [A, 1], [B, -1]].map(function(q, i2) {
      var g2 = el("g", {}, o), yy = R + 34 + (i2 > 1 ? 34 : 0);
      el("path", { d: "M0 0H" + q[1] * (i2 > 1 ? 120 : 74) + "M0 60L" + q[1] * 52 + " 4", stroke: INK, "stroke-width": 24, "stroke-linecap": "round" }, g2);
      el("path", { d: "M0 0H" + q[1] * (i2 > 1 ? 120 : 74) + "M0 60L" + q[1] * 52 + " 4", stroke: "#C9D3E6", "stroke-width": 13, "stroke-linecap": "round" }, g2);
      return { g: g2, x: q[0], y: yy, d: q[1] };
    });
    function slab(g2, w, c3) {
      el("rect", { x: -w / 2 - 12, y: -10, width: w + 24, height: 62, rx: 26, fill: c3, opacity: 0.35 }, g2);
      el("rect", { x: -w / 2, y: 0, width: w, height: 40, rx: 14, fill: c3, stroke: INK, "stroke-width": 7 }, g2);
      el("rect", { x: -w / 2 + 14, y: 8, width: w - 28, height: 9, rx: 4, fill: "#fff", opacity: 0.8 }, g2);
    }
    var big = el("g", {}, o);
    slab(big, B - A + 60, PINK);
    var bi = el("g", { transform: "translate(0 26) scale(0.55)" }, big);
    icon(bi, 0, "#fff");
    var steps = s.steps.map(function(q, i2) {
      var g2 = el("g", {}, o), c3 = CC[i2 % 5];
      el("path", { d: "M" + (q.side > 0 ? B - q.x : A - q.x) + " 14H0", stroke: "#C9D3E6", "stroke-width": 12 }, g2);
      slab(g2, 120, c3);
      return g2;
    });
    var pcs = s.pieces.map(function(p) {
      var g2 = el("g", { opacity: 0 }, o);
      slab(g2, p.w, p.c);
      return g2;
    });
    var cold = el("rect", { x: -700, y: R + 80, width: 2500, height: BOT - R, fill: "#6FA8FF", opacity: 0 }, o);
    var far = el("g", { opacity: 0, transform: "translate(540 " + (R + 330) + ")" }, o);
    el("ellipse", { cx: 0, cy: 0, rx: 190, ry: 70, fill: "#5AB4FF", opacity: 0.22 }, far);
    [-62, 0, 62].forEach(function(x) {
      el("path", { d: "M" + (x - 14) + " 34Q" + x + " -26 " + (x + 14) + " 34Z", fill: "#4A5072", stroke: INK, "stroke-width": 4 }, far);
      el("circle", { cx: x, cy: -24, r: 15, fill: "#4A5072", stroke: INK, "stroke-width": 4 }, far);
      el("rect", { x: x + 6, y: -6, width: 14, height: 20, rx: 3, fill: "#9FD9FF" }, far);
    });
    el("rect", { x: -110, y: 34, width: 220, height: 16, rx: 7, fill: "#5AB4FF", stroke: INK, "stroke-width": 4 }, far);
    var fw = s.fireworks.map(function(q) {
      var g2 = el("g", { opacity: 0 }, FW), a = [];
      for (var i2 = 0; i2 < 18; i2++) {
        var th = i2 * Math.PI / 9;
        a.push([el("path", { stroke: i2 % 3 ? q[4] : "#fff", "stroke-width": 11, "stroke-linecap": "round" }, g2), Math.cos(th), Math.sin(th), i2 % 2 ? 1 : 0.62]);
      }
      return { g: g2, a, q, t: el("path", { stroke: "#fff", "stroke-width": 8, "stroke-linecap": "round", opacity: 0 }, FW) };
    });
    var flash = el("rect", { x: -700, y: -1400, width: 2500, height: R + 1400, fill: "#fff", opacity: 0 }, FW);
    var sn = el("g", { fill: "#fff" }, o), F = [];
    for (i = 0; i < 46; i++) F.push([el("circle", { r: 4 + i % 4, opacity: 0.85 }, sn), -300 + i * 277 % 1700, i * 419 % 1700, 1.8 + i % 5 * 0.6]);
    function pos(ks, f) {
      if (f <= ks[0][0]) return ks[0];
      for (var i2 = 1; i2 < ks.length; i2++) if (f < ks[i2][0]) {
        var a = ks[i2 - 1], b = ks[i2], u = (f - a[0]) / Math.max(1, b[0] - a[0]);
        if (b[4] === "in") u = u * u;
        else if (b[4] === "out") u = 1 - (1 - u) * (1 - u);
        return [f, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u];
      }
      return ks[ks.length - 1];
    }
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
        var t = Math.max(0, f / FPS - 6e-4), cf = 0, fz = f >= s.freeze[0] && f < s.freeze[1];
        s.clock.forEach(function(q, i2) {
          if (f >= q[0]) cf = i2;
        });
        faces.forEach(function(a, i2) {
          a.forEach(function(e, j2) {
            put(e, "f" + i2 + j2, { opacity: i2 === cf ? 1 : 0 }, t);
          });
        });
        s.clocks.forEach(function(q, i2) {
          put(clocks[i2], "ck" + i2, { opacity: f >= (q[4] || 0) && f < (q[5] || 1e9) ? 1 : 0 }, t);
        });
        glow.forEach(function(g2, i2) {
          put(g2, "g" + i2, { opacity: fz ? 0.28 : Math.floor(f / 7 + i2 * 1.7) % 9 === 0 ? 0.65 : i2 < 26 ? 1 : 0.5 }, t);
        });
        put(cold, "cold", { opacity: fz ? 0.16 : 0 }, t);
        var bp = pos(s.big.k, f);
        put(big, "big", { opacity: f < s.big.to ? 1 : 0, transform: "translate(" + n1(bp[1]) + " " + n1(bp[2]) + ") rotate(" + n1(bp[3]) + ")" }, t);
        put(bi, "bi", { transform: "translate(0 26) scale(" + (0.5 + 0.08 * Math.sin(f / 4)).toFixed(2) + ")" }, t);
        br.forEach(function(b, i2) {
          var p = null;
          s.pops.forEach(function(q) {
            if (q[1] === i2) p = q[0];
          });
          var u = p == null ? -1 : f - p, sh = i2 === 3 && f > s.creak && u < 0 ? 5 * Math.sin(f * 2.3) : 0;
          if (u > 50) put(b.g, "b" + i2, { opacity: 0 }, t);
          else put(b.g, "b" + i2, { opacity: 1, transform: "translate(" + n1(b.x + (u > 0 ? b.d * u * 5 : 0)) + " " + n1(b.y + (u > 0 ? -7 * u + 1.1 * u * u : 0)) + ") rotate(" + n1(u > 0 ? b.d * u * 11 : sh) + ")" }, t);
        });
        steps.forEach(function(g2, i2) {
          var q = s.steps[i2], u = q.brk == null ? -1 : f - q.brk;
          put(g2, "st" + i2, u > 45 ? { opacity: 0 } : { opacity: 1, transform: "translate(" + q.x + " " + n1(q.y + (u > 0 ? 1 * u * u : 0)) + ") rotate(" + n1(u > 0 ? -q.side * u * 6 : 0) + ")" }, t);
        });
        pcs.forEach(function(g2, i2) {
          var p = s.pieces[i2];
          if (f < p.from) {
            put(g2, "p" + i2, { opacity: 0 }, t);
            return;
          }
          var q = pos(p.k, f);
          put(g2, "p" + i2, { opacity: 1, transform: "translate(" + n1(q[1]) + " " + n1(q[2]) + ") rotate(" + n1(q[3]) + ")" }, t);
        });
        put(far, "far", { opacity: f >= s.below ? 1 : 0 }, t);
        var fl = 0;
        fw.forEach(function(w, i2) {
          var u = f - w.q[0], v = u + 12;
          put(w.t, "wt" + i2, v >= 0 && u < 0 ? { opacity: 1, d: "M" + w.q[1] + " " + n1(w.q[2] + (R - w.q[2]) * Math.pow(-u / 12, 2) * 0.8 + 50) + "v-50" } : { opacity: 0 }, t);
          if (u < 0 || u > 34) {
            put(w.g, "w" + i2, { opacity: 0 }, t);
            return;
          }
          if (u < 4) fl = Math.max(fl, 0.16 * (1 - u / 4));
          var e = 1 - Math.pow(1 - u / 34, 3), e0 = 1 - Math.pow(1 - Math.max(0, u - 7) / 34, 3);
          put(w.g, "w" + i2, { opacity: u > 24 ? n1((34 - u) / 10) : 1 }, t);
          w.a.forEach(function(a, j2) {
            var r1 = w.q[3] * a[3] * e, r0 = w.q[3] * a[3] * e0, dy = 0.1 * u * u;
            put(a[0], "w" + i2 + "_" + j2, { d: "M" + n1(w.q[1] + a[1] * r0) + " " + n1(w.q[2] + a[2] * r0 + dy * 0.7) + "L" + n1(w.q[1] + a[1] * r1) + " " + n1(w.q[2] + a[2] * r1 + dy) }, t);
          });
        });
        if (s.night) put(night, "ni", { opacity: f >= s.night[0] && f < s.night[1] ? 0.74 : 0 }, t);
        put(flash, "fl", { opacity: n1(fl * 100) / 100 }, t);
        F.forEach(function(q, i2) {
          put(q[0], "s" + i2, { cx: n1(q[1] + 24 * Math.sin(f / 24 + i2)), cy: n1((q[2] + f * q[3]) % (R + 300) - 320) }, t);
        });
      }
    });
    return { w: 1080, h: 1920 };
  });
})(window);
