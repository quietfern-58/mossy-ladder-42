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
  S.registerProp("ch2_focus/tf_world", function(s, k) {
    var o = k.body, F = s.floor, H = s.fh, R = F - 10 * H, i, j;
    el("rect", { x: -900, y: R - 2600, width: 2900, height: F - R + 3400, fill: "#1B2150" }, o);
    el("rect", { x: -900, y: R - 2600, width: 2900, height: 2300, fill: "#151A42" }, o);
    for (i = 0; i < 90; i++) el("circle", { cx: -700 + i * 389 % 2500, cy: R - 1900 + i * 727 % 5200, r: 3 + i % 4, fill: "#C9D0F2", opacity: 0.3 + 0.1 * (i % 5) }, o);
    for (i = 0; i < 12; i++) {
      var bx = -760 + i * 215, bh = 500 + i * 317 % 900;
      if (bx > -170 && bx < 1030) bh = 0;
      if (bh) {
        el("rect", { x: bx, y: F - bh, width: 190, height: bh + 60, fill: "#262D63" }, o);
        for (j = 0; j < bh / 130 - 1; j++) el("path", { d: "M" + (bx + 40) + " " + (F - bh + 60 + j * 130) + "h34M" + (bx + 112) + " " + (F - bh + 60 + j * 130) + "h34", stroke: (i * 3 + j) % 4 ? "#363E7C" : "#8089C4", "stroke-width": 46 }, o);
      }
    }
    var fw = (s.fire || []).map(function(q) {
      var g = el("g", { opacity: 0 }, o), c = [], m;
      for (m = 0; m < 14; m++) c.push(el("path", { d: "", stroke: q[3], "stroke-width": 13, "stroke-linecap": "round", fill: "none" }, g));
      return { g, c, q };
    });
    el("rect", { x: 30, y: R + 24, width: 1020, height: F - R + 60, fill: "#A34D6C", stroke: INK, "stroke-width": 14 }, o);
    [30, 370, 680, 1010].forEach(function(x, m) {
      el("rect", { x, y: R + 24, width: 40, height: F - R + 60, fill: "#8C3F5D" }, o);
    });
    for (i = 0; i <= 10; i++) {
      var y = F - H * i;
      el("rect", { x: 20, y: y + 16, width: 1040, height: 30, fill: "#7C3551" }, o);
      el("path", { d: "M20 " + (y + 16) + "H1060", stroke: "#C46C8A", "stroke-width": 7 }, o);
      if (i && i < 10) [390, 700].forEach(function(x) {
        txt(o, String(i), x, y - 20, 58, "#D98BA5");
      });
    }
    for (i = 0; i < 10; i++) if (!s.screens.some(function(y2) {
      return F - H * i - 340 < y2 + 360 && F - H * i - 80 > y2 - 16;
    })) s.lanes.forEach(function(x, a) {
      var wy = F - H * i - 340, lit = (i * 5 + a * 3) % 7 === 2;
      el("rect", { x: x - 96, y: wy, width: 192, height: 250, rx: 12, fill: lit ? "#6E4A7E" : "#3C2A55", stroke: "#63284A", "stroke-width": 13 }, o);
      el("path", { d: "M" + x + " " + wy + "v250M" + (x - 96) + " " + (wy + 125) + "h192", stroke: "#63284A", "stroke-width": 9 }, o);
      el("path", { d: "M" + (x - 78) + " " + (wy + 92) + "l58 -72", stroke: "#fff", "stroke-width": 9, opacity: 0.16 }, o);
      el("path", { d: "M" + (x - 112) + " " + (wy + 258) + "h224", stroke: "#E9EEFB", "stroke-width": 15, "stroke-linecap": "round" }, o);
    });
    var dn = (s.party || []).map(function(q) {
      var x = s.lanes[q[0]], wy = F - H * q[1] - 340, g = el("g", {}, o), m, a = [];
      el("rect", { x: x - 90, y: wy + 6, width: 180, height: 238, fill: "#C27AA6" }, g);
      for (m = 0; m < 3; m++) a.push(el("path", { d: "", stroke: "#4B2A55", "stroke-width": 20, "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none" }, g));
      el("path", { d: "M" + (x - 90) + " " + (wy + 14) + "q45 40 90 0q45 40 90 0", stroke: "#F2D6E8", "stroke-width": 9, fill: "none" }, g);
      el("rect", { x: x - 96, y: wy, width: 192, height: 250, rx: 12, fill: "none", stroke: "#63284A", "stroke-width": 13 }, g);
      return { a, x, y: wy + 244 };
    });
    var cg = el("g", {}, o), led = [];
    s.screens.forEach(function(y0) {
      var g = el("g", {}, o);
      el("rect", { x: 84, y: y0, width: 912, height: 344, rx: 26, fill: "#17122B", stroke: INK, "stroke-width": 16 }, g);
      el("rect", { x: 100, y: y0 + 16, width: 880, height: 312, rx: 16, fill: "none", stroke: "#FF8FB4", "stroke-width": 7 }, g);
      txt(g, "TOP FLOOR BY 12:00", 540, y0 + 92, 72, "#FFC2D6");
      led.push(states(g, s.led, function(q) {
        return txt(g, q[1], 540, y0 + 288, 212, q[1] === "12:00" ? "#FFF" : "#FF7FA9");
      }));
    });
    el("path", { d: "M-10 " + (R + 24) + "H1090", stroke: INK, "stroke-width": 46, "stroke-linecap": "round" }, o);
    el("path", { d: "M-10 " + (R + 20) + "H1090", stroke: "#EEF2FC", "stroke-width": 26, "stroke-linecap": "round" }, o);
    [18, 1062].forEach(function(x) {
      el("path", { d: "M" + x + " " + (R + 10) + "V" + (R - 690), stroke: INK, "stroke-width": 38 }, o);
      el("path", { d: "M" + x + " " + (R + 10) + "V" + (R - 690), stroke: "#5C679F", "stroke-width": 20 }, o);
    });
    el("path", { d: "M-10 " + (R - 690) + "H1090", stroke: INK, "stroke-width": 46, "stroke-linecap": "round" }, o);
    el("path", { d: "M-10 " + (R - 690) + "H1090", stroke: "#5C679F", "stroke-width": 26, "stroke-linecap": "round" }, o);
    [230, 850].forEach(function(x) {
      el("path", { d: "M" + x + " " + (R - 700) + "v-60", stroke: INK, "stroke-width": 24 }, o);
    });
    el("rect", { x: 90, y: R - 1340, width: 900, height: 592, rx: 34, fill: "#17122B", stroke: INK, "stroke-width": 16 }, o);
    el("rect", { x: 108, y: R - 1322, width: 864, height: 556, rx: 22, fill: "none", stroke: "#FF8FB4", "stroke-width": 9 }, o);
    var rc = states(o, s.led, function(q) {
      return txt(o, q[1], 540, R - 1142, 196, q[1] === "12:00" ? "#FFF" : "#FF7FA9");
    }), sg = s.sign.map(function(w, j2) {
      return states(o, w, function(q) {
        return txt(o, q[1], 540, R - 962 + 160 * j2, 142, q[2]);
      });
    });
    var lf = s.lifts.map(function(q) {
      var g = el("g", {}, o), c = el("path", { stroke: "#0B1020", "stroke-width": 9, fill: "none" }, cg), ra = el("path", { stroke: INK, "stroke-width": 19, fill: "none", "stroke-linejoin": "round" }, o), rb = el("path", { stroke: "#F3E3D3", "stroke-width": 9, fill: "none", "stroke-linejoin": "round" }, o), b = el("g", {}, o);
      [[INK, 32], ["#5C679F", 15]].forEach(function(w) {
        el("path", { d: "M-150 0V-630H150V0", stroke: w[0], "stroke-width": w[1], fill: "none", "stroke-linejoin": "round" }, b);
      });
      el("path", { d: "M-150 -616V-630H150V-616", stroke: q.c, "stroke-width": 15, fill: "none" }, b);
      el("circle", { cx: 50, cy: -608, r: 27, fill: q.c, stroke: INK, "stroke-width": 11 }, b);
      el("circle", { cx: 50, cy: -608, r: 7, fill: INK }, b);
      return { c, ra, rb, b, q };
    });
    var fl = [[760, 7, 5.2], [1e3, 9, 7.4]].map(function(w, a) {
      var g = el("g", { opacity: 0.75 }, o), m, r;
      for (r = -1; r < (F - R + 2e3) / w[0]; r++) for (m = 0; m < 9; m++) el("circle", { cx: -160 + (m * (149 + a * 40) + a * 71) % 1420, cy: R - 1500 + r * w[0] + (m * 337 + a * 90) % w[0], r: w[1] - m % 3, fill: "#F1F4FF" }, g);
      return { g, w };
    });
    bake(function(f, t, put) {
      led.forEach(function(q) {
        show(q, f, t, put);
      });
      sg.forEach(function(q) {
        show(q, f, t, put);
      });
      show(rc, f, t, put);
      fl.forEach(function(q, a) {
        put(q.g, { transform: "translate(" + n1(18 * Math.sin(f / 40 + a * 2)) + " " + n1(f * q.w[2] % q.w[0]) + ")" }, t);
      });
      dn.forEach(function(d, i2) {
        d.a.forEach(function(p, m) {
          var x = d.x - 54 + m * 54, u = Math.sin(f / 5 + m * 2 + i2), y2 = d.y - 8 * Math.abs(u);
          put(p, { d: "M" + (x - 10) + " " + d.y + "L" + x + " " + n1(y2 - 62) + "L" + (x + 10) + " " + d.y + "M" + x + " " + n1(y2 - 62) + "V" + n1(y2 - 128) + "M" + n1(x - 26) + " " + n1(y2 - 150 - 12 * u) + "L" + x + " " + n1(y2 - 112) + "L" + n1(x + 26) + " " + n1(y2 - 150 + 12 * u) + "M" + x + " " + n1(y2 - 162) + "v2" }, t);
        });
      });
      lf.forEach(function(l) {
        var x = l.q.x, y2 = key(l.q.k, f, 2), hx = key(l.q.r, f, 1), hy = key(l.q.r, f, 2), d = "M" + (x + 77) + " " + n1(y2 - 608) + "L" + n1(hx) + " " + n1(hy) + "Q" + n1(hx + 6) + " " + n1((hy + y2) / 2) + " " + (x + 70) + " " + n1(y2 - 40);
        put(l.c, { d: "M" + (x - 100) + " " + n1(y2 - 630) + "V" + (R - 680) + "M" + (x + 100) + " " + n1(y2 - 630) + "V" + (R - 680) }, t);
        put(l.b, { transform: "translate(" + x + " " + n1(y2) + ")" }, t);
        put(l.ra, { d }, t);
        put(l.rb, { d }, t);
      });
      fw.forEach(function(w) {
        var q = w.q, u = (f - q[0]) / 34;
        if (u < 0 || u > 1) {
          put(w.g, { opacity: 0 }, t);
          return;
        }
        put(w.g, { opacity: n2(Math.min(1, 2.2 * (1 - u))) }, t);
        w.c.forEach(function(c, m) {
          var a = m * 0.4488 + q[0], e = 1 - Math.pow(1 - u, 3), r1 = q[4] * e, r0 = q[4] * Math.max(0, e - 0.35 * (1 - u) - 0.08), g = 90 * u * u;
          put(c, { d: "M" + n1(q[1] + Math.cos(a) * r0) + " " + n1(q[2] + Math.sin(a) * r0 + g) + "L" + n1(q[1] + Math.cos(a) * r1) + " " + n1(q[2] + Math.sin(a) * r1 + g) }, t);
        });
      });
    });
  });
  S.registerProp("ch2_focus/tf_front", function(s, k) {
    var o = k.body, F = s.floor, H = s.fh;
    el("path", { d: "M-900 " + (F + 46) + "H2000V" + (F + 1500) + "H-900Z", fill: "#DDE4F6", stroke: INK, "stroke-width": 12 }, o);
    el("path", { d: "M-900 " + (F + 78) + "H2000", stroke: "#fff", "stroke-width": 26 }, o);
    [120, 420, 760, 1010].forEach(function(x, i) {
      el("path", { d: "M" + (x - 150) + " " + (F + 150 + i * 60) + "q150 -34 300 0", stroke: "#BCC7E6", "stroke-width": 14, fill: "none", "stroke-linecap": "round" }, o);
    });
    var lf = s.lifts.map(function(q) {
      var g = el("g", {}, o), num = [], bolt = el("path", { d: "", stroke: "#F1F4FF", "stroke-width": 24, "stroke-linecap": "round" }, g), i;
      el("rect", { x: -158, y: -116, width: 316, height: 134, rx: 18, fill: "#17223F", stroke: INK, "stroke-width": 18 }, g);
      el("rect", { x: -158, y: -116, width: 316, height: 134, rx: 18, fill: "none", stroke: q.c, "stroke-width": 8 }, g);
      txt(g, "FLOOR", -58, -32, 50, "#F4F1FA");
      el("rect", { x: -156, y: -690, width: 312, height: 62, rx: 14, fill: "#17223F", stroke: INK, "stroke-width": 13 }, g);
      txt(g, q.name, 0, -644, q.name.length > 6 ? 40 : 50, q.c);
      for (i = 0; i <= 10; i++) {
        var w = el("g", { opacity: 0 }, g);
        txt(w, String(i), i === 10 ? 1 : 0, i === 10 ? -9 : 0, i === 10 ? 82 : 122, q.c);
        num.push(w);
      }
      var red = el("g", { opacity: 0 }, g);
      txt(red, "0", 0, 0, 116, "#FF7A68");
      var lv = el("g", {}, g);
      el("path", { d: "M150 -214L150 -276", stroke: INK, "stroke-width": 26, "stroke-linecap": "round" }, lv);
      el("path", { d: "M150 -214L150 -276", stroke: "#F1F4FF", "stroke-width": 11, "stroke-linecap": "round" }, lv);
      el("circle", { cx: 150, cy: -284, r: 19, fill: "#FF7A68", stroke: INK, "stroke-width": 9 }, lv);
      el("rect", { x: 126, y: -250, width: 48, height: 112, rx: 12, fill: "#2B3566", stroke: INK, "stroke-width": 10 }, g);
      var pk = el("g", { transform: "translate(-112 -158)" }, g), sh = el("path", { d: "", stroke: INK, "stroke-width": 25, fill: "none", "stroke-linecap": "round" }, pk), si = el("path", { d: "", stroke: "#F1F4FF", "stroke-width": 11, fill: "none", "stroke-linecap": "round" }, pk), pb = el("rect", { x: -34, y: -26, width: 68, height: 54, rx: 11, fill: "#5C679F", stroke: INK, "stroke-width": 10 }, pk), r0 = el("circle", { cx: 150, cy: -224, r: 13, fill: "#FF6A5E" }, g), g0 = el("circle", { cx: 150, cy: -164, r: 13, fill: "#6BF09A" }, g);
      return { g, num, red, bolt, lv, r0, g0, sh, si, pb, pk, q };
    });
    var P = s.phone, ph = el("g", {}, o);
    el("rect", { x: -30, y: -50, width: 60, height: 100, rx: 13, fill: "#232A4F", stroke: INK, "stroke-width": 10 }, ph);
    var scr = el("rect", { x: -20, y: -39, width: 40, height: 78, rx: 5, fill: "#A79BFF" }, ph), bd = el("g", { opacity: 0 }, ph), bs = null;
    if (P) {
      el("circle", { cx: 0, cy: -58, r: 41, fill: "#FF4A5E", stroke: INK, "stroke-width": 9 }, bd);
      bs = states(bd, P.s, function(q) {
        return txt(bd, q[1] === "-" ? "" : q[1], 0, -43, q[1].length > 2 ? 34 : 50, "#fff");
      });
    }
    var cp = el("path", { d: "M-52 10Q-58 -26 -22 -30Q0 -52 26 -30Q58 -24 52 10Q0 -8 -52 10Z", fill: "#F6F8FF", stroke: INK, "stroke-width": 9, "stroke-linejoin": "round", opacity: 0 }, o);
    var pf = (s.puffs || []).map(function(q) {
      var g = el("g", { opacity: 0 }, o), c = [], m;
      for (m = 0; m < 9; m++) c.push(el("circle", { fill: "#fff", r: 1 }, g));
      return { g, c, q };
    });
    var zz = (s.zs || []).map(function(q) {
      return { n: txt(o, "Z", 0, 0, 74, "#E4DEFF"), q };
    }), cf = [];
    (s.bits || []).forEach(function(q, a) {
      for (var m = 0; m < 16; m++) cf.push({ n: el("rect", { x: -9, y: -14, width: 18, height: 28, rx: 4, fill: ["#D4F25A", "#2EE6D6", "#FF8FB4", "#F4F1FA"][m % 4], opacity: 0 }, o), q, m: m + a * 3 });
    });
    bake(function(f, t, put) {
      lf.forEach(function(l) {
        var q = l.q, y = key(q.k, f, 2), n = Math.max(0, Math.min(10, Math.floor((F - y) / H + 0.1))), L = 0, a = 99, i;
        q.lock.forEach(function(v) {
          if (f >= v[0]) {
            L = v[1];
            a = f - v[0];
          }
        });
        var u = L ? Math.min(1, (a + 1) / 3) : 1 - Math.min(1, a / 4);
        if (!L && a === 99) u = 0;
        if (l.n !== n) {
          l.n = n;
          l.f = f;
        }
        var z = f < 3 ? 1 : 1 + 0.3 * Math.max(0, 1 - (f - l.f) / 7), hot = q.hot && q.hot.some(function(h) {
          return f >= h[0] && f < h[1];
        });
        put(l.g, { transform: "translate(" + q.x + " " + n1(y) + ")" }, t);
        l.num.forEach(function(w, m) {
          put(w, m === n && !hot ? { opacity: 1, transform: "translate(94 -8) scale(" + n2(z) + ")" } : { opacity: 0 }, t);
        });
        put(l.red, hot && n === 0 ? { opacity: 1, transform: "translate(94 -8) scale(" + n2(z) + ")" } : { opacity: 0 }, t);
        if (hot && n) put(l.num[n], { opacity: 1, transform: "translate(94 -8) scale(" + n2(z) + ")" }, t);
        put(l.lv, { transform: "rotate(" + n1(-6 - 62 * u) + " 150 -214) translate(0 " + n1(20 * u) + ")" }, t);
        put(l.bolt, { d: "M-158 -46H" + n1(-158 - 26 * u) + "M158 -46H" + n1(158 + 26 * u) }, t);
        put(l.r0, { opacity: L ? 0.25 : 1 }, t);
        put(l.g0, { opacity: L ? 1 : 0.2 }, t);
        var sd = "M-18 -26V" + n1(-62 + 14 * u) + "A18 18 0 0 1 18 " + n1(-62 + 14 * u) + "V" + n1(-52 + 26 * u);
        put(l.sh, { d: sd }, t);
        put(l.si, { d: sd }, t);
        put(l.pb, { fill: u > 0.6 ? "#6BF09A" : "#5C679F" }, t);
        put(l.pk, { transform: "translate(-112 -158) scale(" + n2(L && a < 8 ? 1 + 0.5 * (1 - a / 8) : 1) + ")" }, t);
      });
      if (P) {
        var st = "", since = 99;
        P.s.forEach(function(q) {
          if (f >= q[0]) {
            st = q[1];
            since = f - q[0];
          }
        });
        var on = st && st !== "-", sh = on ? 7 * Math.sin(f * 2.1) * (f % 24 < 13 ? 1 : 0) : 0;
        put(ph, { transform: "translate(" + n1(key(P.k, f, 1) + sh) + " " + n1(key(P.k, f, 2)) + ") rotate(" + n1(key(P.k, f, 3)) + ")" }, t);
        put(scr, { fill: st === "-" ? "#11162E" : on ? "#C6BDFF" : "#5F5A96" }, t);
        put(bd, on ? { opacity: 1, transform: "scale(" + n2(1 + 0.5 * Math.max(0, 1 - since / 7)) + ")" } : { opacity: 0 }, t);
        show(bs, f, t, put);
      } else put(ph, { opacity: 0 }, t);
      if (s.cap) put(cp, f >= s.cap.f ? { opacity: 1, transform: "translate(" + n1(key(s.cap.k, f, 1)) + " " + n1(key(s.cap.k, f, 2)) + ")" } : { opacity: 0 }, t);
      pf.forEach(function(d) {
        var q = d.q, u = (f - q[0]) / 22;
        if (u < 0 || u > 1) {
          put(d.g, { opacity: 0 }, t);
          return;
        }
        put(d.g, { opacity: n2(0.92 * (1 - u) * Math.min(1, u * 5)) }, t);
        d.c.forEach(function(c, m) {
          var a = m * 0.698 + q[0], e = 1 - (1 - u) * (1 - u);
          put(c, { cx: n1(q[1] + Math.cos(a) * 70 * e * q[3]), cy: n1(q[2] - Math.abs(Math.sin(a)) * 60 * e * q[3] + 22 * u), r: n1((10 + 20 * e) * q[3] * (0.7 + m % 3 * 0.22)) }, t);
        });
      });
      zz.forEach(function(z) {
        var u = (f - z.q[0]) / 44;
        put(z.n, u < 0 || u > 1 ? { opacity: 0 } : { opacity: n2(Math.min(1, 4 * u, 3 * (1 - u))), transform: "translate(" + n1(z.q[1] + 34 * Math.sin(u * 5) + 40 * u) + " " + n1(z.q[2] - 170 * u) + ") scale(" + n2(0.55 + 0.7 * u) + ")" }, t);
      });
      cf.forEach(function(c) {
        var u = (f - c.q[0]) / 30, a = c.m * 2.4, v = 260 + c.m * 53 % 260;
        put(c.n, u < 0 || u > 1.6 ? { opacity: 0 } : { opacity: n2(Math.min(1, 3 * (1.6 - u))), transform: "translate(" + n1(c.q[1] + Math.cos(a) * v * (1 - Math.exp(-2.2 * u))) + " " + n1(c.q[2] + (Math.sin(a) * v - 180) * (1 - Math.exp(-2.2 * u)) + 260 * u * u) + ") rotate(" + n1(c.m * 40 + f * 9) + ")" }, t);
      });
    });
  });
})(typeof window !== "undefined" ? window : globalThis);
