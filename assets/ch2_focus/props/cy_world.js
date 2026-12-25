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
  function crank(K, f) {
    var a = key(K, f, 3) * Math.PI / 180, y = -90 * (1 - 0.6 * key(K, f, 5));
    return [key(K, f, 1) + 5 * Math.cos(a) - y * Math.sin(a), key(K, f, 2) + 5 * Math.sin(a) + y * Math.cos(a)];
  }
  function tree(o, x, y, z, m) {
    var g = el("g", { transform: "translate(" + x + " " + y + ") scale(" + z + ")" }, o);
    el("path", { d: "M-16 0Q-8 -120 -14 -230M8 0Q4 -120 14 -230M0 -150L-70 -236M4 -170L66 -250", stroke: INK, "stroke-width": 30, fill: "none", "stroke-linecap": "round" }, g);
    el("path", { d: "M-4 0Q0 -120 0 -230M0 -150L-70 -236M4 -170L66 -250", stroke: "#6A4A6E", "stroke-width": 26, fill: "none", "stroke-linecap": "round" }, g);
    [[-96, -290, 84], [90, -300, 88], [0, -360, 106], [-30, -262, 70], [52, -240, 60]].forEach(function(c, i2) {
      el("circle", { cx: c[0], cy: c[1], r: c[2], fill: (i2 + m) % 2 ? "#FF9CC4" : "#FFB5D3", stroke: INK, "stroke-width": 9 }, g);
    });
    [[-96, -290, 74], [90, -300, 78], [0, -360, 96], [-30, -262, 66], [52, -240, 56]].forEach(function(c, i2) {
      el("circle", { cx: c[0], cy: c[1], r: c[2], fill: (i2 + m) % 2 ? "#FF9CC4" : "#FFB5D3" }, g);
    });
    for (var i = 0; i < 8; i++) el("circle", { cx: -110 + i * 67 % 220, cy: -400 + i * 53 % 170, r: 9, fill: "#FFDCEA" }, g);
  }
  function gate(o, x, y, t, w, c) {
    var g = el("g", { transform: "translate(" + x + " " + y + ")" }, o);
    [-1, 1].forEach(function(d) {
      el("path", { d: "M" + d * (w / 2 - 30) + " 0V-740", stroke: INK, "stroke-width": 40, "stroke-linecap": "round" }, g);
      el("path", { d: "M" + d * (w / 2 - 30) + " -8V-740", stroke: "#F4F1FA", "stroke-width": 18 }, g);
    });
    el("rect", { x: -w / 2, y: -800, width: w, height: 136, rx: 20, fill: c, stroke: INK, "stroke-width": 15 }, g);
    txt(g, t, 0, -704, t.length > 5 ? 84 : 112, "#FFF9F2");
    return g;
  }
  S.registerProp("ch2_focus/cy_world", function(s, k) {
    var o = k.body, i, G = s.gy, x0 = -900, x1 = 5400, sk = el("linearGradient", { id: "cyA", x1: 0, y1: 0, x2: 0, y2: 1 }, o);
    [[0, "#8C9BFF"], [0.55, "#C9CBFF"], [1, "#FFE3F0"]].forEach(function(q) {
      el("stop", { offset: q[0], "stop-color": q[1] }, sk);
    });
    el("rect", { x: x0, y: -900, width: x1 - x0, height: G + 900, fill: "url(#cyA)" }, o);
    for (i = 0; i < 16; i++) {
      var cx = -500 + i * 390, cy = 190 + i * 173 % 330;
      el("path", { d: "M" + (cx - 110) + " " + cy + "q-46 0 -46 -38t54 -40q16 -56 76 -50q66 -34 104 26q64 0 62 54t-60 48Z", fill: "#F3F1FF" }, o);
    }
    for (i = 0; i < 15; i++) el("ellipse", { cx: -600 + i * 420, cy: G + 20, rx: 330, ry: 190 + i * 67 % 120, fill: i % 2 ? "#A9D9C4" : "#97CDB8" }, o);
    var F = s.far, fg = el("g", { transform: "translate(" + F.x + " " + G + ")" }, o);
    el("path", { d: "M-470 30Q-250 -20 -150 -330Q-90 -520 -10 -560H220Q300 -520 360 -200T560 30Z", fill: "#4FAE8A", stroke: INK, "stroke-width": 14, "stroke-linejoin": "round" }, fg);
    el("path", { d: "M-420 24Q-200 -30 -100 -330Q-50 -500 40 -552", stroke: INK, "stroke-width": 66, fill: "none" }, fg);
    el("path", { d: "M-420 24Q-200 -30 -100 -330Q-50 -500 40 -552", stroke: "#6B4C86", "stroke-width": 44, fill: "none" }, fg);
    el("path", { d: "M-420 24Q-200 -30 -100 -330Q-50 -500 40 -552", stroke: "#FFF9F2", "stroke-width": 7, fill: "none", "stroke-dasharray": "30 30" }, fg);
    el("path", { d: "M-20 -556V-700M210 -556V-700", stroke: INK, "stroke-width": 26 }, fg);
    el("rect", { x: -90, y: -860, width: 370, height: 170, rx: 20, fill: "#F0385A", stroke: INK, "stroke-width": 15 }, fg);
    txt(fg, "TEST", 95, -738, 112, "#FFF9F2");
    s.trees.forEach(function(q, m) {
      tree(o, q[0], q[1], q[2], m);
    });
    s.gates.forEach(function(x) {
      gate(o, x, G, "HOMEWORK", 600, "#5A62D8");
    });
    gate(o, s.test.x, s.test.y, "TEST", 470, "#F0385A");
    var gd = "M" + s.gr.map(function(q) {
      return q[0] + " " + q[1];
    }).join("L");
    el("path", { d: gd + "V2900H" + x0 + "Z", fill: "#4FAE8A" }, o);
    el("path", { d: gd, stroke: INK, "stroke-width": 96, fill: "none", "stroke-linejoin": "round", transform: "translate(0 40)" }, o);
    el("path", { d: gd, stroke: "#6B4C86", "stroke-width": 72, fill: "none", "stroke-linejoin": "round", transform: "translate(0 40)" }, o);
    el("path", { d: gd, stroke: "#FFF9F2", "stroke-width": 9, fill: "none", "stroke-dasharray": "70 60", transform: "translate(0 44)" }, o);
    for (i = 0; i < 46; i++) {
      var fx = -500 + i * 125, fy = 0;
      s.gr.forEach(function(q) {
        if (q[0] <= fx) fy = q[1];
      });
      fy += 150 + i * 83 % 240;
      el("path", { d: "M" + fx + " " + fy + "l-12 -30m12 30l3 -38m-3 38l16 -28", stroke: "#35806A", "stroke-width": 8, fill: "none", "stroke-linecap": "round" }, o);
      if (i % 3 === 0) el("circle", { cx: fx + 60, cy: fy + 20, r: 9, fill: "#FFDCEA" }, o);
    }
    var bk = s.bikes.map(function(q) {
      var fp = el("path", { stroke: INK, "stroke-width": 14, "stroke-linecap": "round", fill: "none" }, o), g = el("g", {}, o), w = [-165, 165].map(function(x) {
        var h = el("g", {}, g);
        el("circle", { cx: 0, cy: 0, r: 82, fill: "none", stroke: INK, "stroke-width": 24 }, h);
        el("circle", { cx: 0, cy: 0, r: 82, fill: "none", stroke: "#3B3560", "stroke-width": 9 }, h);
        el("path", { d: "M-72 0H72M0 -72V72M-51 -51L51 51M-51 51L51 -51", stroke: "#F4F1FA", "stroke-width": 5 }, h);
        el("circle", { cx: 0, cy: 0, r: 13, fill: INK }, h);
        return h;
      });
      var fr = "M-165 -92L-95 -196L5 -90ZM-95 -196L108 -214L5 -90M108 -214L165 -92M125 -246L108 -200";
      el("path", { d: fr, stroke: INK, "stroke-width": 30, fill: "none", "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
      el("path", { d: fr, stroke: q.c, "stroke-width": 14, fill: "none", "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
      el("path", { d: "M-146 -206Q-140 -230 -104 -224L-52 -214Q-60 -198 -100 -198Z", fill: INK, stroke: INK, "stroke-width": 10, "stroke-linejoin": "round" }, g);
      el("circle", { cx: 5, cy: -90, r: 26, fill: "#F4F1FA", stroke: INK, "stroke-width": 9 }, g);
      var fl = null;
      if (q.flag) {
        el("path", { d: "M-165 -92V-470", stroke: INK, "stroke-width": 13, "stroke-linecap": "round" }, g);
        fl = states(g, q.flags, function(v) {
          var a = el("g", {}, g);
          el("path", { d: "M-165 -474H-432L-404 -426L-432 -378H-165Z", fill: v[2], stroke: INK, "stroke-width": 12, "stroke-linejoin": "round" }, a);
          txt(a, v[1], -284, -406, 62, "#0B1020");
          return a;
        });
      }
      return { g, w, fl, q, fp };
    });
    bake(function(f, t, put) {
      put(fg, { opacity: f < F.until ? 1 : 0 }, t);
      bk.forEach(function(b) {
        var K = b.q.k, l = key(K, f, 5), c = crank(K, f), D2 = b.q.ped, a = n1(key(D2, f, 3)), e = n1(key(D2, f, 4));
        put(b.fp, { d: "M" + n1(c[0]) + " " + n1(c[1]) + "L" + a + " " + e + "m-24 0h48" }, t);
        put(b.g, { transform: "translate(" + n1(key(K, f, 1)) + " " + n1(key(K, f, 2)) + ") rotate(" + n1(key(K, f, 3)) + ") scale(1 " + n2(1 - 0.6 * l) + ")" }, t);
        b.w.forEach(function(w, m) {
          put(w, { transform: "translate(" + (m ? 165 : -165) + " -92) rotate(" + n1(key(K, f, 4)) + ")" }, t);
        });
        if (b.fl) show(b.fl, f, t, put);
      });
    });
  });
  S.registerProp("ch2_focus/cy_front", function(s, k) {
    var o = k.body, i;
    var ax = s.aux.map(function(q) {
      var g = el("g", {}, o), w = el("g", {}, g);
      el("circle", { cx: 0, cy: 0, r: 30, fill: "#2EE6D6", stroke: INK, "stroke-width": 13 }, w);
      el("path", { d: "M-16 0H16M0 -16V16", stroke: INK, "stroke-width": 7 }, w);
      return { g, w, q: q.k, arm: el("path", { stroke: INK, "stroke-width": 15, "stroke-linecap": "round" }, o), h: q };
    });
    var gw = el("ellipse", { rx: 150, ry: 60, fill: "#2EE6D6", opacity: 0 }, o);
    var bk = s.bikes.map(function(q) {
      return { np: el("path", { stroke: INK, "stroke-width": 14, "stroke-linecap": "round", fill: "none" }, o), b1: el("path", { stroke: INK, "stroke-width": 24, fill: "none", "stroke-linecap": "round" }, o), b2: el("path", { stroke: "#F4F1FA", "stroke-width": 9, fill: "none", "stroke-linecap": "round" }, o), q };
    });
    var ph = el("g", {}, o);
    el("rect", { x: -30, y: -50, width: 60, height: 100, rx: 12, fill: "#1A1430", stroke: INK, "stroke-width": 9 }, ph);
    el("rect", { x: -21, y: -39, width: 42, height: 78, rx: 6, fill: "#FF5C78" }, ph);
    el("path", { d: "M0 14C-24 -4 -14 -22 0 -11C14 -22 24 -4 0 14Z", fill: "#FFF" }, ph);
    var sk = s.sparks.map(function(q) {
      var c = [], m;
      for (m = 0; m < 9; m++) c.push(el("path", { d: "M0 0H48", stroke: m % 2 ? "#F0385A" : "#FFF", "stroke-width": 15, "stroke-linecap": "round" }, o));
      return { q, c };
    });
    var tg = s.tags.map(function(q) {
      var g = el("g", {}, o);
      return { q, g, s: states(g, q.s, function(v) {
        var t = txt(g, v[1], 0, 0, 84, v[2] || q.c);
        t.setAttribute("stroke", INK);
        t.setAttribute("stroke-width", 17);
        t.setAttribute("paint-order", "stroke");
        t.setAttribute("stroke-linejoin", "round");
        return t;
      }) };
    });
    var sy = s.says.map(function(q) {
      var g = el("g", { opacity: 0 }, o), w = q[4].length * 41 + 60;
      el("path", { d: "M28 -62H" + (w - 28) + "Q" + w + " -62 " + w + " -34V34Q" + w + " 62 " + (w - 28) + " 62H28Q0 62 0 34V20L-52 34L0 -12V-34Q0 -62 28 -62Z", fill: "#F4F1FA", stroke: INK, "stroke-width": 11, "stroke-linejoin": "round" }, g);
      txt(g, q[4], w / 2, 22, 62, "#17223F");
      return { g, q };
    });
    var pf = s.puffs.map(function(q) {
      var g = el("g", { opacity: 0 }, o), c = [], m;
      for (m = 0; m < 9; m++) c.push(el("circle", { fill: "#FFF9F2", r: 1 }, g));
      return { g, c, q };
    }), cf = [];
    s.bits.forEach(function(q, a) {
      for (var m = 0; m < 20; m++) cf.push({ n: el("rect", { x: -10, y: -15, width: 20, height: 30, rx: 4, fill: ["#D4F25A", "#2EE6D6", "#F0385A", "#FFF9F2"][m % 4], opacity: 0 }, o), q, m: m + a * 3 });
    });
    bake(function(f, t, put) {
      ax.forEach(function(a) {
        var x = key(a.q, f, 1), y = key(a.q, f, 2);
        put(a.g, { transform: "translate(" + n1(x) + " " + n1(y) + ")" }, t);
        put(a.w, { transform: "rotate(" + n1(key(a.q, f, 3)) + ")" }, t);
        put(a.arm, f < a.h.off ? { opacity: 1, d: "M" + n1(key(a.h.hub, f, 1)) + " " + n1(key(a.h.hub, f, 2)) + "L" + n1(x) + " " + n1(y) } : { opacity: 0 }, t);
      });
      var a0 = s.aux[0];
      put(gw, { cx: n1(key(a0.k, f, 1)), cy: n1(key(a0.k, f, 2)), opacity: f < s.dim ? n2(0.3 + 0.14 * Math.sin(f / 4)) : 0 }, t);
      bk.forEach(function(b) {
        var K = b.q.k, l = key(K, f, 5), an = key(K, f, 3) * Math.PI / 180, X = key(K, f, 1), Y = key(K, f, 2), hz = 1 - 0.6 * l;
        function p(x, y) {
          y *= hz;
          return [X + x * Math.cos(an) - y * Math.sin(an), Y + x * Math.sin(an) + y * Math.cos(an)];
        }
        var cc = crank(K, f);
        put(b.np, { d: "M" + n1(cc[0]) + " " + n1(cc[1]) + "L" + n1(key(b.q.ped, f, 1)) + " " + n1(key(b.q.ped, f, 2)) + "m-24 0h48" }, t);
        var a = p(125, -246), e = p(28, -232), m = p(96, -262), on = key(b.q.hands, f, 3);
        if (on > 0) {
          e[0] += (key(b.q.hands, f, 1) - e[0]) * on;
          e[1] += (key(b.q.hands, f, 2) - e[1]) * on;
        }
        var d = "M" + n1(a[0]) + " " + n1(a[1]) + "Q" + n1(m[0]) + " " + n1(m[1]) + " " + n1(e[0]) + " " + n1(e[1]);
        put(b.b1, { d }, t);
        put(b.b2, { d }, t);
      });
      put(ph, { opacity: key(s.phone, f, 4) > 0.5 ? 1 : 0, transform: "translate(" + n1(key(s.phone, f, 1)) + " " + n1(key(s.phone, f, 2)) + ") rotate(" + n1(key(s.phone, f, 3)) + ")" }, t);
      sk.forEach(function(z) {
        var q = z.q;
        z.c.forEach(function(c, m) {
          var a = f - q[0] - m * 2;
          if (a < 0 || f > q[1]) {
            put(c, { opacity: 0 }, t);
            return;
          }
          var u = a % 14 / 14, an = -150 - m * 47 % 70;
          put(c, { opacity: n2(1 - u), transform: "translate(" + n1(key(s.aux[0].k, f, 1) + Math.cos(an / 57.3) * 230 * u) + " " + n1(key(s.aux[0].k, f, 2) + 20 + Math.sin(an / 57.3) * 190 * u + 60 * u * u) + ") rotate(" + an + ")" }, t);
        });
      });
      tg.forEach(function(g) {
        var hid = 0;
        (g.q.off || []).forEach(function(w) {
          if (f >= w[0] && f < w[1]) hid = 1;
        });
        var last = 99;
        g.q.s.forEach(function(v) {
          if (f >= v[0]) last = f - v[0];
        });
        if (f < 8) last = 99;
        put(g.g, { opacity: hid ? 0 : 1, transform: "translate(" + n1(key(g.q.k, f, 1)) + " " + n1(key(g.q.k, f, 2)) + ") scale(" + n2(1 + 0.2 * Math.max(0, 1 - last / 7)) + ")" }, t);
        show(g.s, f, t, put);
      });
      sy.forEach(function(y) {
        var q = y.q, a = f - q[0];
        put(y.g, f >= q[0] && f < q[1] ? { opacity: 1, transform: "translate(" + q[2] + " " + q[3] + ") scale(" + n2((q[5] || 1) * Math.min(1, 0.5 + a / 8)) + ")" } : { opacity: 0 }, t);
      });
      pf.forEach(function(d) {
        var q = d.q, u = (f - q[0]) / 20;
        if (u < 0 || u > 1) {
          put(d.g, { opacity: 0 }, t);
          return;
        }
        put(d.g, { opacity: n2(0.9 * (1 - u) * Math.min(1, u * 5)) }, t);
        d.c.forEach(function(c, m) {
          var a = m * 0.698 + q[0], e = 1 - (1 - u) * (1 - u);
          put(c, { cx: n1(q[1] + Math.cos(a) * 80 * e * q[3]), cy: n1(q[2] - Math.abs(Math.sin(a)) * 46 * e * q[3]), r: n1((8 + 14 * e) * q[3]) }, t);
        });
      });
      cf.forEach(function(c) {
        var u = (f - c.q[0]) / 30, a = c.m * 2.4, v = 280 + c.m * 53 % 300;
        put(c.n, u < 0 || u > 1.6 ? { opacity: 0 } : { opacity: n2(Math.min(1, 3 * (1.6 - u))), transform: "translate(" + n1(c.q[1] + Math.cos(a) * v * (1 - Math.exp(-2.2 * u))) + " " + n1(c.q[2] + (Math.sin(a) * v - 180) * (1 - Math.exp(-2.2 * u)) + 260 * u * u) + ") rotate(" + n1(c.m * 40 + f * 9) + ")" }, t);
      });
    });
  });
})(typeof window !== "undefined" ? window : globalThis);
