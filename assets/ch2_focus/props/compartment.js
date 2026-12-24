(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", PINK = "#FF5FA2", N = 0;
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
  var Lx = 34, Rx = 1046, Ce = 520, Fl = 1400;
  S.registerProp("ch2_focus/compartment", function(s, k) {
    var o = k.body, id = "cmp" + N++, df = el("defs", {}, o), i;
    el("rect", { x: -300, y: -300, width: 2900, height: 2600, fill: "#131A3C" }, o);
    el("rect", { x: 1080, y: 470, width: 1500, height: 930, fill: "#2B2E63" }, o);
    for (i = 0; i < 6; i++) {
      el("rect", { x: 1130 + i * 230, y: 560, width: 150, height: 210, rx: 8, fill: "#FFD9E6", opacity: 0.8 }, o);
      el("path", { d: "M" + (1205 + i * 230) + " 560v210", stroke: "#2B2E63", "stroke-width": 8 }, o);
    }
    el("rect", { x: 1080, y: 420, width: 1500, height: 60, fill: "#C8506E", stroke: INK, "stroke-width": 6 }, o);
    el("rect", { x: 1330, y: 850, width: 420, height: 96, rx: 14, fill: "#F6F1F7", stroke: INK, "stroke-width": 7 }, o);
    txt(o, 1540, 920, 66, INK, "SCHOOL");
    [1250, 1880].forEach(function(x) {
      el("rect", { x: x - 14, y: 480, width: 28, height: 920, fill: "#4B4F92", stroke: INK, "stroke-width": 5 }, o);
    });
    el("rect", { x: 1040, y: Fl, width: 1540, height: 900, fill: "#6B6FB0" }, o);
    el("rect", { x: 1040, y: Fl, width: 1540, height: 16, fill: "#F6F1F7" }, o);
    var cp = el("clipPath", { id }, df);
    el("rect", { x: 92, y: 690, width: 330, height: 300, rx: 26 }, cp);
    el("path", { "fill-rule": "evenodd", d: "M-300 -300H1080V2300H-300ZM92 716a26 26 0 0 1 26 -26h278a26 26 0 0 1 26 26v248a26 26 0 0 1 -26 26h-278a26 26 0 0 1 -26 -26ZM872 800H1080V" + Fl + "H872Z", fill: "#3A2350" }, o);
    el("path", { d: "M-300 -300H1080V500H-300Z", fill: "#24163A" }, o);
    el("path", { d: "M-300 500H1080v20H-300Z", fill: "#7A4C8C" }, o);
    el("rect", { x: -300, y: Fl, width: 1380, height: 900, fill: "#24163A" }, o);
    el("rect", { x: -300, y: Fl, width: 1380, height: 14, fill: "#7A4C8C" }, o);
    el("rect", { x: -300, y: Fl + 60, width: 1380, height: 190, fill: "#4A2458" }, o);
    el("path", { d: "M-300 " + (Fl + 78) + "H1080M-300 " + (Fl + 232) + "H1080", stroke: "#8E3D6B", "stroke-width": 8 }, o);
    for (i = 0; i < 9; i++) el("path", { d: "M" + (-190 + i * 150) + " " + (Fl + 155) + "l34 -26l34 26l-34 26Z", fill: "#6B3472" }, o);
    el("path", { d: "M-300 1120H92M422 1120H872", stroke: "#573670", "stroke-width": 10 }, o);
    var view = el("g", { "clip-path": "url(#" + id + ")" }, o);
    el("rect", { x: 92, y: 690, width: 330, height: 300, fill: "#1B2656" }, view);
    var hills = el("g", {}, view);
    for (i = 0; i < 9; i++) {
      el("path", { d: "M" + i * 220 + " 990l110 -120l110 120Z", fill: "#121A40" }, hills);
      el("circle", { cx: i * 220 + 60, cy: 906 - i % 3 * 30, r: 5, fill: "#FFD9E6" }, hills);
      el("rect", { x: i * 220 + 160, y: 800, width: 9, height: 200, fill: "#0D1330" }, hills);
    }
    el("rect", { x: 92, y: 690, width: 330, height: 300, rx: 26, fill: "none", stroke: "#A98BC0", "stroke-width": 14 }, o);
    var sash = el("rect", { x: 99, y: 697, width: 316, height: 20, fill: "#CDE3FF", opacity: 0.55, stroke: "#A98BC0", "stroke-width": 6 }, o);
    var lampG = el("g", {}, o);
    el("path", { d: "M500 520h110l60 880h-230Z", fill: "#FFE9F2", opacity: 0.1 }, lampG);
    el("rect", { x: 505, y: 520, width: 100, height: 22, rx: 8, fill: "#FFE9F2" }, lampG);
    var pink = el("rect", { x: Lx, y: Ce, width: Rx - Lx, height: Fl - Ce, fill: PINK, opacity: 0 }, o);
    el("rect", { x: 590, y: 560, width: 366, height: 62, rx: 10, fill: INK, stroke: "#7A4C8C", "stroke-width": 5 }, o);
    txt(o, 773, 603, 34, "#FFD9E6", "NEXT: SCHOOL");
    el("rect", { x: 444, y: 1236, width: 420, height: 60, rx: 16, fill: "#8E3D6B", stroke: INK, "stroke-width": 6 }, o);
    el("path", { d: "M480 1296v104M828 1296v104", stroke: INK, "stroke-width": 14 }, o);
    el("rect", { x: 34, y: 1128, width: 350, height: 26, rx: 6, fill: "#C9A9BC", stroke: INK, "stroke-width": 6 }, o);
    el("path", { d: "M210 1154v246", stroke: INK, "stroke-width": 18 }, o);
    var rack = el("g", {}, o);
    el("path", { d: "M500 742H940M500 742l-20 -46M940 742l20 -46", stroke: "#C9A9BC", "stroke-width": 13, "stroke-linecap": "round", fill: "none" }, rack);
    for (i = 0; i < 9; i++) el("path", { d: "M" + (520 + i * 50) + " 742v-34", stroke: "#C9A9BC", "stroke-width": 7 }, rack);
    var door = el("g", {}, o);
    el("rect", { x: 872, y: 800, width: 208, height: 600, fill: "#5E3A78", stroke: INK, "stroke-width": 8 }, door);
    el("rect", { x: 906, y: 850, width: 130, height: 230, rx: 16, fill: "#1B2656", stroke: "#A98BC0", "stroke-width": 8 }, door);
    el("rect", { x: 888, y: 1130, width: 18, height: 90, rx: 8, fill: "#FFD9E6", stroke: INK, "stroke-width": 4 }, door);
    var PG = (s.pages || []).map(function(p) {
      var g2 = el("g", {}, o);
      el("rect", { x: -48, y: -30, width: 96, height: 60, rx: 4, fill: "#FBFCFE", stroke: INK, "stroke-width": 5 }, g2);
      el("path", { d: "M-36 -14H30M-36 2H36M-36 16H10", stroke: "#8FA3C8", "stroke-width": 4 }, g2);
      var c = el("path", { d: "M-34 4L-10 -16L4 16L26 -18L40 20L74 -10", stroke: INK, "stroke-width": 6, fill: "none", opacity: 0, "stroke-linejoin": "round" }, g2);
      return { g: g2, c };
    });
    var pencil = el("g", {}, o);
    el("path", { d: "M-26 0H18L30 6L18 12H-26Z", fill: "#2EE6D6", stroke: INK, "stroke-width": 4 }, pencil);
    var MAX = s.count[s.count.length - 1][1], B = [], G = el("g", {}, o), shots = s.shots.map(function() {
      var g2 = el("g", { opacity: 0 }, o);
      el("path", { d: "M-26 -20H26Q36 -20 36 -10V10Q36 20 26 20H-6L-20 34L-18 20H-26Q-36 20 -36 10V-10Q-36 -20 -26 -20Z", fill: "#fff", stroke: INK, "stroke-width": 5 }, g2);
      return g2;
    });
    for (i = 0; i < MAX; i++) {
      var g = el("g", { opacity: 0 }, G), b = el("g", {}, g);
      el("path", { d: "M-24 44L-44 74L4 56Z", fill: PINK, stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, b);
      el("circle", { r: 60, fill: ["#FF5FA2", "#FF7DB4", "#F2478F"][i % 3], stroke: INK, "stroke-width": 6 }, b);
      el("path", { d: "M-40 -26Q-26 -48 -2 -48", stroke: "#FFD0E3", "stroke-width": 8, fill: "none", "stroke-linecap": "round" }, b);
      [-18, 18].forEach(function(x) {
        el("ellipse", { cx: x, cy: -10, rx: 12, ry: 15, fill: "#fff", stroke: INK, "stroke-width": 3 }, b);
      });
      var pu = el("g", { fill: INK }, b);
      [-18, 18].forEach(function(x) {
        el("circle", { cx: x, cy: -9, r: 6.5 }, pu);
      });
      if (i % 3 === 0) txt(b, 0, 40, 38, "#fff", "?");
      else if (i % 3 === 1) el("path", { d: "M0 42C-26 22 -16 6 0 18C16 6 26 22 0 42Z", fill: "#fff" }, b);
      else el("path", { d: "M-22 14Q0 50 22 14Z", fill: "#fff", stroke: INK, "stroke-width": 4 }, b);
      B.push({ g, b, pu, r: 58 + i * 7 % 17, on: -1, x: 0, y: 0, vx: 0, vy: 0, R: 0 });
    }
    var ask = el("g", { opacity: 0 }, o);
    el("path", { d: "M-66 -78H66Q92 -78 92 -52V42Q92 68 66 68H4L-30 108L-26 68H-66Q-92 68 -92 42V-52Q-92 -78 -66 -78Z", fill: PINK, stroke: INK, "stroke-width": 9, "stroke-linejoin": "round" }, ask);
    txt(ask, 0, 48, 148, "#fff", "?");
    var badge = el("g", { transform: "translate(540 390)" }, o);
    el("rect", { x: -112, y: -74, width: 224, height: 134, rx: 46, fill: PINK, stroke: INK, "stroke-width": 9 }, badge);
    var nums = {};
    s.count.forEach(function(c) {
      nums[c[1]] = txt(badge, 0, 34, 112, "#fff", String(c[1]), { opacity: 0 });
    });
    function key(ks, f, j) {
      if (f <= ks[0][0]) return ks[0][j];
      for (var i2 = 1; i2 < ks.length; i2++) if (f < ks[i2][0]) {
        var a = ks[i2 - 1], b2 = ks[i2];
        return a[j] + (b2[j] - a[j]) * (f - a[0]) / Math.max(1, b2[0] - a[0]);
      }
      return ks[ks.length - 1][j];
    }
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      var last = {}, live = 0;
      function put(nd, id2, attr, t2) {
        var str = JSON.stringify(attr);
        if (last[id2] === str) return;
        last[id2] = str;
        var u = {}, at = {};
        for (var q3 in attr) if (q3 === "opacity") u.opacity = attr[q3];
        else at[q3] = attr[q3];
        u.attr = at;
        tl.set(nd, u, t2);
      }
      for (var f = 0; f < T.totalFrames; f++) {
        var t = Math.max(0, f / FPS - 6e-4), want = 0, ax = key(s.ari, f, 1), ay = key(s.ari, f, 2), ar = key(s.ari, f, 3);
        s.count.forEach(function(c2) {
          if (f >= c2[0]) want = c2[1];
        });
        var n0 = live;
        while (live < want) {
          var nb = B[live], pa = n0 ? B[live % n0] : null, an = live * 2.4;
          nb.on = f;
          nb.x = pa ? pa.x + Math.cos(an) * 26 : s.from[0];
          nb.y = pa ? pa.y + Math.sin(an) * 26 : s.from[1];
          nb.vx = pa ? Math.cos(an) * 13 : -9;
          nb.vy = pa ? -8 - live % 4 * 3 : -13;
          if (pa) {
            pa.vx -= Math.cos(an) * 9;
            pa.vy -= 6;
            pa.hit = f;
          }
          live++;
        }
        var inR = f >= s.rack[0] && f < s.rack[1], limp = f >= s.limp, opn = f >= s.open;
        for (i = 0; i < live; i++) {
          var q = B[i], tr = q.r * (inR ? 0.62 : limp ? 0.86 : 1);
          q.R += (tr - q.R) * 0.22;
          q.vy += q.out ? -0.9 : limp ? 1.3 : 0.75;
          if (f === s.rack[1]) {
            q.vx = (i % 2 ? 1 : -1) * (15 + i % 5 * 3);
            q.vy = -3 + i % 3 * 3;
          }
          if (opn && !q.out) {
            q.vx += 2.6;
            q.vy += (1150 - q.y) * 0.012;
          }
          if (q.out) q.vx += 0.12;
          if (inR) {
            q.vx += (720 + (i % 4 - 1.5) * 92 - q.x) * 0.06;
            q.vy += (690 - i % 2 * 40 - q.y) * 0.07 - 0.75;
            q.vx *= 0.78;
            q.vy *= 0.78;
          }
          q.vx *= 0.965;
          q.vy *= 0.975;
          q.x += q.vx;
          q.y += q.vy;
        }
        var LF = null;
        (s.lift || []).forEach(function(z) {
          if (f < z[0] || f >= z[1]) return;
          if (f === z[0] || z.q == null) {
            var bd = 1e9;
            for (i = 0; i < live; i++) {
              d = Math.hypot(B[i].x - ax, B[i].y - ay - 140);
              if (d < bd && !B[i].out) {
                bd = d;
                z.q = i;
              }
            }
            z.x = B[z.q].x;
            z.y = B[z.q].y;
          }
          var lu = Math.min(1, (f - z[0]) / 7), qr = B[z.q].R * (limp ? 0.82 : 1);
          lu = lu * (2 - lu);
          LF = { b: B[z.q], x: z.x + (ax - z.x) * lu, y: z.y + (ay + 80 + qr * 0.97 - z.y) * lu };
        });
        for (var it = 0; it < 7; it++) for (i = 0; i < live; i++) {
          if (LF) {
            LF.b.x = LF.x;
            LF.b.y = LF.y;
            LF.b.vx = LF.b.vy = 0;
          }
          var a = B[i];
          if (!inR && ar > 0 && !a.out) {
            var dx = a.x - ax, dy = (a.y - ay) * 0.72, d = Math.hypot(dx, dy) || 1, m = a.R + ar;
            if (d < m) {
              var p = (m - d) * 0.5;
              a.x += dx / d * p;
              a.y += dy / d * p;
              a.vx += dx / d * p * 0.12;
            }
          }
          for (var j = i + 1; j < live; j++) {
            var c = B[j];
            dx = c.x - a.x;
            dy = c.y - a.y;
            d = Math.hypot(dx, dy) || 1;
            m = (a.R + c.R) * 0.95;
            if (d < m) {
              p = (m - d) * 0.42;
              dx /= d;
              dy /= d;
              a.x -= dx * p;
              a.y -= dy * p;
              c.x += dx * p;
              c.y += dy * p;
              if (it === 0) {
                a.vx -= dx * p * 0.2;
                a.vy -= dy * p * 0.2;
                c.vx += dx * p * 0.2;
                c.vy += dy * p * 0.2;
              }
            }
          }
          if (!a.out) {
            var thr = opn && a.y > 760 && a.y < Fl + 20;
            if (a.x < Lx + a.R) {
              a.x = Lx + a.R;
              a.vx = Math.abs(a.vx) * 0.5;
            }
            if (a.x > Rx - a.R && !thr) {
              a.x = Rx - a.R;
              a.vx = -Math.abs(a.vx) * 0.5;
            }
            if (thr && a.x > 1090) a.out = true;
            if (a.y < Ce + a.R) {
              a.y = Ce + a.R;
              a.vy = Math.abs(a.vy) * 0.3;
            }
          }
          if (a.y > Fl - a.R) {
            a.y = Fl - a.R;
            a.vy = -Math.abs(a.vy) * (limp ? 0.1 : 0.42);
          }
        }
        if (LF) {
          LF.b.x = LF.x;
          LF.b.y = LF.y;
          LF.b.vx = LF.b.vy = 0;
        }
        for (i = 0; i < MAX; i++) {
          q = B[i];
          if (q.on < 0) continue;
          var tx = ax, ty = ay, best = 1e9;
          if (f >= s.calm && !(f >= s.last && i === MAX - 1)) {
            for (j = 0; j < live; j++) if (j !== i) {
              d = Math.hypot(B[j].x - q.x, B[j].y - q.y);
              if (d < best) {
                best = d;
                tx = B[j].x;
                ty = B[j].y;
              }
            }
          }
          d = Math.hypot(tx - q.x, ty - q.y) || 1;
          var sc = q.R / 60, wob = limp ? 0 : 0.05 * Math.sin(f * 0.5 + i * 1.7), sq = limp && !opn ? 0.82 : 1;
          put(q.g, "b" + i, { opacity: 1, transform: "translate(" + n1(q.x) + " " + n1(q.y) + ") scale(" + Math.round(sc * (1 + wob) * 100) / 100 + " " + Math.round(sc * (1 - wob) * sq * 100) / 100 + ") rotate(" + n1(Math.max(-16, Math.min(16, q.vx * 1.4))) + ")" }, t);
          put(q.pu, "p" + i, { transform: "translate(" + n1((tx - q.x) / d * 5) + " " + n1((limp && !opn ? 0.9 : (ty - q.y) / d) * 6) + ")" }, t);
        }
        s.shots.forEach(function(h, i2) {
          var u = (f - h[0]) / 12, tg = B[i2 % Math.max(1, live)];
          put(shots[i2], "s" + i2, u >= 0 && u < 1 ? { opacity: 1, transform: "translate(" + n1(h[1] + (tg.x - h[1]) * u) + " " + n1(h[2] + (tg.y - h[2]) * u - 60 * Math.sin(Math.PI * u)) + ") scale(" + (0.4 + 1.5 * Math.min(1, u * 1.7)).toFixed(2) + ")" } : { opacity: 0 }, t);
        });
        for (var q2 in nums) put(nums[q2], "n" + q2, { opacity: +q2 === want ? 1 : 0 }, t);
        var vw = s.view ? s.view[Math.min(f, s.view.length - 1)] : [540, 960, 1];
        put(badge, "badge", { transform: "translate(" + n1(vw[0] - (s.view ? 300 : 0) / vw[2]) + " " + n1(vw[1] - (s.view ? 590 : 570) / vw[2]) + ") scale(" + (function() {
          var z = 9;
          s.count.forEach(function(c2) {
            if (f >= c2[0]) z = f - c2[0];
          });
          return Math.round((1 + 0.22 * Math.max(0, 1 - z / 9)) / vw[2] * 1e3) / 1e3;
        })() + ")", opacity: f >= s.open + 34 ? 0 : 1 }, t);
        if (s.ask) {
          var qf = f - s.ask.at, qz = qf < 0 ? 0 : qf < 5 ? 1.25 * qf / 5 : 1 + 0.25 * Math.max(0, 1 - (qf - 5) / 5);
          put(ask, "ask", qf < 0 ? { opacity: 0 } : { opacity: 1, transform: "translate(" + n1(key(s.ask.k, f, 1)) + " " + n1(key(s.ask.k, f, 2) + 6 * Math.sin(f / 6)) + ") scale(" + Math.round(Math.max(0.01, qz) * 100) / 100 + ") rotate(" + n1(7 * Math.sin(f / 5)) + ")" }, t);
        }
        PG.forEach(function(p2, i2) {
          var ks = s.pages[i2].k;
          put(p2.g, "pg" + i2, { transform: "translate(" + n1(key(ks, f, 1)) + " " + n1(key(ks, f, 2)) + ") rotate(" + n1(key(ks, f, 3)) + ")", opacity: s.pages[i2].gone && f >= s.pages[i2].gone ? 0 : 1 }, t);
          put(p2.c, "pc" + i2, { opacity: s.pages[i2].scr && f >= s.pages[i2].scr ? 1 : 0 }, t);
        });
        var pf = Math.max(0, f - s.pencil), pk = Math.min(1, pf / 22);
        put(pencil, "pen", { transform: "translate(" + n1(330 + 300 * pk) + " " + n1(1112 - 420 * pk + 700 * pk * pk) + ") rotate(" + n1(-40 + 620 * pk) + ")" }, t);
        put(rack, "rack", { transform: f >= s.rack[1] ? "rotate(" + n1(34 * Math.min(1, (f - s.rack[1]) / 5) + (f - s.rack[1] < 40 ? 7 * Math.sin((f - s.rack[1]) * 0.5) * (1 - (f - s.rack[1]) / 40) : 0)) + " 480 700)" : inR ? "translate(0 " + n1((f - s.rack[0]) * 0.35 + 3 * Math.sin(f * 1.7)) + ")" : "translate(0 0)" }, t);
        put(door, "door", { transform: "translate(" + n1(-218 * (function(p2) {
          return p2 * p2;
        })(Math.max(0, Math.min(1, (f - s.open + 5) / 6)))) + " 0)" }, t);
        put(sash, "sash", { height: n1(20 + 266 * Math.max(0, Math.min(1, (f - s.shut + 3) / 4))) }, t);
        put(lampG, "lamp", { opacity: f >= s.lamp && f < s.open ? 0 : 1 }, t);
        put(pink, "pink", { opacity: f >= s.lamp && f < s.open ? 0.2 : 0 }, t);
        var sp = f < s.stop - 60 ? 1 : Math.max(0, (s.stop - f) / 60);
        if (!f) this_d = 0;
        this_d = (typeof this_d === "number" ? this_d : 0) + 13 * sp;
        put(hills, "hills", { transform: "translate(" + n1(-(this_d % 660)) + " 0)" }, t);
      }
    });
    var this_d = 0;
    return { top: 0, outline: [[0, 0], [1080, 0], [1080, 1920], [0, 1920]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
