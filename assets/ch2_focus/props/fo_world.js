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
  function gpath(g, dy) {
    return g.map(function(p, i) {
      return (i ? "L" : "M") + p[0] + " " + n1(p[1] + dy);
    }).join("");
  }
  function tree(o, x, y, h, c, c2) {
    el("path", { d: "M" + (x - 16) + " " + y + "V" + (y - h * 0.3) + "H" + (x + 16) + "V" + y + "Z", fill: c2 }, o);
    for (var i = 0; i < 3; i++) {
      var w = h * (0.3 - i * 0.065), t = y - h * (0.2 + i * 0.23);
      el("path", { d: "M" + n1(x - w) + " " + n1(t) + "L" + x + " " + n1(t - h * 0.38) + "L" + n1(x + w) + " " + n1(t) + "Q" + x + " " + n1(t + 26) + " " + n1(x - w) + " " + n1(t) + "Z", fill: c }, o);
    }
  }
  function sunArt(g) {
    [150, 104].forEach(function(z, m) {
      el("circle", { cx: 0, cy: 0, r: z, fill: "#FFE3DA", opacity: 0.2 + 0.12 * m }, g);
    });
    var y = el("g", {}, g);
    for (var i = 0; i < 12; i++) el("path", { d: "M-11 -66L0 -96L11 -66Z", fill: "#FFB3A1", stroke: INK, "stroke-width": 6, "stroke-linejoin": "round", transform: "rotate(" + i * 30 + ")" }, y);
    el("circle", { cx: 0, cy: 0, r: 62, fill: "#FFF4EE", stroke: INK, "stroke-width": 8 }, g);
    el("path", { d: "M-22 -14v10M22 -14v10M-20 16Q0 36 20 16", stroke: INK, "stroke-width": 9, fill: "none", "stroke-linecap": "round" }, g);
    [-38, 38].forEach(function(x) {
      el("circle", { cx: x, cy: 10, r: 9, fill: "#FF9CA8" }, g);
    });
    return y;
  }
  S.registerProp("ch2_focus/fo_world", function(s, k) {
    var o = k.body, i, G = s.ground, sky = el("g", {}, o), big = { x: -800, y: -900, width: 2700, height: 3700 };
    function grad(id, a) {
      var g = el("linearGradient", { id, x1: 0, y1: 0, x2: 0, y2: 1 }, sky);
      a.forEach(function(q) {
        el("stop", { offset: q[0], "stop-color": q[1] }, g);
      });
      return "url(#" + id + ")";
    }
    el("rect", Object.assign({ fill: grad("foA", [[0, "#3C2C7A"], [0.3, "#7A3F93"], [0.42, "#E8617C"], [0.5, "#FFA08A"], [1, "#FFA08A"]]) }, big), sky);
    var nt = el("rect", Object.assign({ fill: grad("foB", [[0, "#0E1238"], [0.45, "#1C2358"], [0.6, "#3B3A78"], [1, "#3B3A78"]]), opacity: 0 }, big), sky);
    var st = el("g", { opacity: 0 }, sky);
    for (i = 0; i < 60; i++) el("circle", { cx: i * 389 % 1080, cy: 60 + i * 227 % 980, r: 2.5 + i % 4, fill: "#E6E9FF", opacity: 0.4 + 0.15 * (i % 4) }, st);
    var sun = el("g", {}, sky);
    el("circle", { cx: 0, cy: 0, r: 190, fill: "#FFD0C4", opacity: 0.18 }, sun);
    el("circle", { cx: 0, cy: 0, r: 145, fill: "#FFD0C4", opacity: 0.28 }, sun);
    el("circle", { cx: 0, cy: 0, r: 104, fill: "#FFF1EA" }, sun);
    var rg = el("g", {}, sky);
    el("path", { d: "M-900 1400" + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(function(m) {
      return "L" + (-900 + m * 300) + " " + (1040 - m * 97 % 90) + "L" + (-760 + m * 300) + " " + (1075 - m * 61 % 60);
    }).join("") + "V3000H-900Z", fill: "#5A3478" }, rg);
    var fh = el("g", {}, sky);
    el("path", { d: "M380 1600Q600 1300 720 1040Q800 852 870 852Q950 854 1030 1010Q1120 1240 1500 1600Z", fill: "#43265F", stroke: INK, "stroke-width": 10 }, fh);
    el("path", { d: "M600 1440Q800 1330 740 1190Q690 1080 860 960", stroke: "#8E6BA8", "stroke-width": 16, fill: "none", "stroke-linecap": "round", "stroke-dasharray": "26 26" }, fh);
    [250, 190, 135].forEach(function(r, m) {
      el("circle", { cx: 880, cy: 800, r, fill: "#B9FFE3", opacity: 0.1 + 0.06 * m }, fh);
    });
    var fs = el("g", { opacity: 0 }, fh), fsy = null;
    var fc = el("g", { transform: "translate(880 856) scale(1.35)" }, fh);
    chestArt(fc);
    var f2 = el("g", { opacity: 0 }, fh), fo = el("g", { transform: "translate(880 856) scale(.8)" }, f2), fsg = el("g", {}, f2);
    el("rect", { x: -70, y: -66, width: 140, height: 72, rx: 9, fill: "#8B4B5E", stroke: INK, "stroke-width": 11 }, fo);
    fsy = sunArt(fsg);
    [[770, "#2EE6D6", 1], [975, "#D4F25A", -1]].forEach(function(q) {
      var g = el("g", { transform: "translate(" + q[0] + " " + (q[0] < 800 ? 905 : 885) + ")" }, f2), d = "M0 -74V-36M0 -36L-14 0M0 -36L14 0M0 -66L-22 -96M0 -66L22 -96";
      el("path", { d, stroke: INK, "stroke-width": 21, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      el("path", { d, stroke: "#FFF", "stroke-width": 10, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      el("circle", { cx: 0, cy: -92, r: 19, fill: q[1], stroke: INK, "stroke-width": 7 }, g);
    });
    function chestArt(g) {
      el("rect", { x: -70, y: -66, width: 140, height: 72, rx: 9, fill: "#8B4B5E", stroke: INK, "stroke-width": 11 }, g);
      el("path", { d: "M-48 -62V2M48 -62V2", stroke: "#5E2F45", "stroke-width": 13 }, g);
      var l = el("g", {}, g);
      el("path", { d: "M-70 -66V-86Q-70 -118 -38 -118H38Q70 -118 70 -86V-66Z", fill: "#A85C70", stroke: INK, "stroke-width": 11, "stroke-linejoin": "round" }, l);
      el("path", { d: "M-48 -72V-112M48 -72V-112", stroke: "#5E2F45", "stroke-width": 13 }, l);
      el("path", { d: "M-64 -66H64", stroke: "#C9FFEA", "stroke-width": 9 }, l);
      el("rect", { x: -15, y: -80, width: 30, height: 32, rx: 7, fill: "#E9ECF8", stroke: INK, "stroke-width": 8 }, l);
      return l;
    }
    var m1 = el("g", {}, o), m2 = el("g", {}, o);
    for (i = 0; i < 34; i++) tree(m1, -700 + i * 190 + i * 53 % 90, 1560, 320 + i * 211 % 130, "#2F2A5E", "#262150");
    for (i = 0; i < 30; i++) tree(m2, -600 + i * 265 + i * 97 % 130, 1590, 270 + i * 173 % 120, "#214A5C", "#1B3C4C");
    var dk = el("rect", { x: -2e3, y: -3e3, width: 10500, height: 6500, fill: "#0C1238", opacity: 0 }, o);
    G.forEach(function(p, m) {
      if (m % 9 === 4 && p[0] > 900 && p[0] < 4850 && !s.posts.some(function(q) {
        return Math.abs(q.x - p[0]) < 130;
      })) tree(o, p[0], p[1] + 10, 330 + m * 71 % 90, "#2C6A66", "#1D4648");
    });
    el("path", { d: gpath(G, 0) + "V3600H" + G[0][0] + "Z", fill: "#2C5A55", stroke: INK, "stroke-width": 12, "stroke-linejoin": "round" }, o);
    el("path", { d: gpath(G, 22), stroke: "#C98F9B", "stroke-width": 34, fill: "none", "stroke-linejoin": "round" }, o);
    el("path", { d: gpath(G, 46), stroke: "#9A6477", "stroke-width": 14, fill: "none", "stroke-linejoin": "round" }, o);
    for (i = 0; i < 60; i++) {
      var gp = G[(i * 7 + 3) % G.length];
      el("path", { d: "M" + gp[0] + " " + n1(gp[1] + 130 + i * 67 % 330) + "l-16 -36m16 36l2 -46m-2 46l20 -34", stroke: "#3F7A6D", "stroke-width": 9, fill: "none", "stroke-linecap": "round" }, o);
    }
    (s.logs || []).forEach(function(q) {
      el("rect", { x: q[0] - 150, y: q[1] - 66, width: 300, height: 74, rx: 37, fill: "#7D4A57", stroke: INK, "stroke-width": 11 }, o);
      el("circle", { cx: q[0] - 118, cy: q[1] - 29, r: 32, fill: "#D9A5A0", stroke: INK, "stroke-width": 10 }, o);
      el("circle", { cx: q[0] - 118, cy: q[1] - 29, r: 13, fill: "none", stroke: "#7D4A57", "stroke-width": 6 }, o);
    });
    var B = s.start;
    el("rect", { x: B[0] - 13, y: B[1] - 900, width: 26, height: 906, fill: "#7D4A57", stroke: INK, "stroke-width": 10 }, o);
    var ps = s.posts.map(function(q) {
      var g = el("g", { transform: "translate(" + q.x + " " + q.y + ")" }, o), r = {};
      el("rect", { x: -11, y: -650, width: 22, height: 656, fill: "#5B4A78", stroke: INK, "stroke-width": 10 }, g);
      r.gl = [150, 100].map(function(z) {
        return el("circle", { cx: 0, cy: -690, r: z, fill: "#FFE9F1", opacity: 0 }, g);
      });
      el("path", { d: "M-34 -720Q0 -776 34 -720Z", fill: "#5B4A78", stroke: INK, "stroke-width": 10 }, g);
      r.b = el("rect", { x: -32, y: -726, width: 64, height: 80, rx: 12, fill: "#3A3160", stroke: INK, "stroke-width": 10 }, g);
      el("rect", { x: -48, y: -872, width: 96, height: 94, rx: 14, fill: "#17223F", stroke: INK, "stroke-width": 10 }, g);
      txt(g, String(q.n), 0, -800, 72, "#F4F1FA");
      r.q = q;
      r.g = g;
      return r;
    });
    var W = s.board, bg = el("g", { transform: "translate(" + W.x + " " + W.y + ")" }, o);
    el("path", { d: "M-262 6V-660M262 6V-660", stroke: INK, "stroke-width": 32 }, bg);
    el("path", { d: "M-262 6V-660M262 6V-660", stroke: "#7D4A57", "stroke-width": 14 }, bg);
    el("rect", { x: -300, y: -1e3, width: 600, height: 360, rx: 24, fill: "#17122B", stroke: INK, "stroke-width": 16 }, bg);
    el("rect", { x: -276, y: -976, width: 552, height: 312, rx: 16, fill: "none", stroke: "#8E6BA8", "stroke-width": 8 }, bg);
    var bs = W.s.map(function(w, m) {
      return states(bg, w, function(q) {
        return txt(bg, q[1], 0, -856 + 132 * m, 86, q[2]);
      });
    });
    var bl = [];
    for (i = 0; i < 14; i++) {
      var bx = i < 7 ? -270 + i * 90 : 270 - (i - 7) * 90, by = i < 7 ? -1e3 : -640;
      bl.push({ h: el("circle", { cx: bx, cy: by, r: 48, fill: ["#2EE6D6", "#FF9CC8", "#D4F25A"][i % 3], opacity: 0 }, bg), c: el("circle", { cx: bx, cy: by, r: 19, fill: "#4A4470", stroke: INK, "stroke-width": 8 }, bg), k: ["#2EE6D6", "#FF9CC8", "#D4F25A"][i % 3], f: s.lights + i * 2 });
    }
    var C = s.chest, cg = el("g", { transform: "translate(" + C.x + " " + C.y + ") scale(1.25)" }, o), cr = [230, 170, 120].map(function(r, m) {
      return el("circle", { cx: 0, cy: -70, r, fill: "#B9FFE3", opacity: 0.08 + 0.06 * m }, cg);
    }), ray = el("path", { d: "M-60 -70L-170 -370L-90 -410ZM-20 -70L-40 -450H40L20 -70ZM60 -70L170 -370L90 -410Z", fill: "#FFE9E2", opacity: 0 }, cg), sg = el("g", { opacity: 0 }, cg), sgy = sunArt(sg), cb = el("g", {}, cg), lid = chestArt(cb);
    var pk = s.packs.map(function(q) {
      var g0 = el("g", {}, o), g = el("g", { transform: "scale(" + (s.pk || 1) + ")" }, g0);
      [120, 78].forEach(function(r) {
        el("circle", { cx: -74, cy: -150, r, fill: "#FFF3F7", opacity: 0.13 }, g);
      });
      el("path", { d: "M-46 60L-74 -176", stroke: INK, "stroke-width": 17, "stroke-linecap": "round" }, g);
      el("path", { d: "M-46 60L-74 -176", stroke: "#B98AA0", "stroke-width": 7, "stroke-linecap": "round" }, g);
      el("rect", { x: -96, y: -178, width: 44, height: 56, rx: 11, fill: "#FFF6FA", stroke: INK, "stroke-width": 9 }, g);
      el("rect", { x: -78, y: 6, width: 68, height: 122, rx: 20, fill: q.c, stroke: INK, "stroke-width": 11 }, g);
      el("path", { d: "M-74 70H-14", stroke: INK, "stroke-width": 7 }, g);
      return { g: g0, q };
    });
    bake(function(f, t, put) {
      var far = f < s.far || f >= s.back, cx = key(s.cam, f, 1), cy = key(s.cam, f, 2), z = key(s.cam, f, 3), d = key(s.dusk, f, 1);
      put(sky, { transform: "translate(" + n1(cx) + " " + n1(cy) + ") scale(" + Math.round(1e3 / z) / 1e3 + ") translate(-540 -960)" }, t);
      put(nt, { opacity: n2(Math.max(0, d * 1.6 - 0.6)) }, t);
      put(st, { opacity: n2(Math.max(0, d * 2.4 - 1.4)) }, t);
      put(sun, { opacity: f >= s.gone ? 0 : 1, transform: "translate(" + (f < s.far ? 640 : 300) + " " + n1((f < s.far ? 748 : 790) + 370 * d) + ")" }, t);
      put(rg, { transform: "translate(" + n1(-0.06 * (cx - 540)) + " 0)" }, t);
      put(fh, { opacity: far ? 1 : 0 }, t);
      put(m1, { opacity: far ? 0 : 1 }, t);
      put(m2, { opacity: far ? 0 : 1 }, t);
      if (f >= s.back) {
        put(fc, { opacity: 0 }, t);
        put(f2, { opacity: 1 }, t);
        put(fsg, { transform: "translate(880 " + n1(690 - 14 * Math.min(1, (f - s.back) / 40) + 4 * Math.sin(f / 9)) + ") scale(1.15)" }, t);
        put(fsy, { transform: "rotate(" + n1(f * 0.8) + ")" }, t);
      }
      put(m1, { transform: "translate(" + n1(0.55 * (cx - 540)) + " " + n1(0.5 * (cy - 960)) + ")" }, t);
      put(m2, { transform: "translate(" + n1(0.28 * (cx - 540)) + " " + n1(0.25 * (cy - 960)) + ")" }, t);
      put(dk, { opacity: f >= s.back ? 0 : n2(0.5 * d * d) }, t);
      ps.forEach(function(r) {
        if (r.q.n === 3 && f >= s.back) put(r.g, { opacity: 0 }, t);
        var L = 0, a = 99;
        r.q.lit.forEach(function(v) {
          if (f >= v[0]) {
            L = v[1];
            a = f - v[0];
          }
        });
        put(r.b, { fill: L ? a < 14 && r.q.lit.length ? r.q.c : "#FFF6FA" : a < 12 ? "#FF6A5E" : "#3A3160" }, t);
        r.gl.forEach(function(c, m) {
          put(c, { opacity: L ? n2(0.13 + (a < 12 ? 0.3 * (1 - a / 12) : 0)) : 0 }, t);
        });
      });
      var u = Math.max(0, Math.min(1, (f - C.open) / 9)), us = Math.max(0, Math.min(1, (f - C.open - 3) / 20));
      us = 1 - (1 - us) * (1 - us) * (1 - us);
      put(sg, us <= 0 ? { opacity: 0 } : { opacity: 1, transform: "translate(0 " + n1(-40 - 330 * us + 5 * Math.sin(f / 8)) + ") scale(" + n2(0.5 + 0.5 * us) + ")" }, t);
      put(sgy, { transform: "rotate(" + n1(f * 0.8) + ")" }, t);
      put(lid, { transform: "translate(70 -66) rotate(" + n1(105 * u) + ") translate(-70 66)" }, t);
      put(ray, { opacity: n2(0.5 * u * (0.85 + 0.15 * Math.sin(f / 4))) }, t);
      cr.forEach(function(c, m) {
        put(c, { opacity: n2((0.08 + 0.06 * m) * (1 + 0.35 * Math.sin(f / 7)) * (1 + u)) }, t);
      });
      bs.forEach(function(q) {
        show(q, f, t, put);
      });
      var bu = Math.max(0, Math.min(1, (f - W.up[0]) / (W.up[1] - W.up[0])));
      put(bg, bu <= 0 ? { opacity: 0 } : { opacity: 1, transform: "translate(" + W.x + " " + W.y + ") scale(1 " + n2(bu * (2 - bu) + 0.06 * Math.sin(bu * Math.PI)) + ")" }, t);
      bl.forEach(function(b) {
        put(b.c, { fill: f >= b.f ? b.k : "#4A4470" }, t);
        put(b.h, { opacity: f >= b.f ? 0.3 : 0 }, t);
      });
      pk.forEach(function(p) {
        put(p.g, { transform: "translate(" + n1(key(p.q.k, f, 1)) + " " + n1(key(p.q.k, f, 2)) + ") scale(" + (key(p.q.k, f, 3) >= 0 ? 1 : -1) + " 1)" }, t);
      });
    });
  });
  S.registerProp("ch2_focus/fo_front", function(s, k) {
    var o = k.body, i, B = s.start, sb = el("g", { transform: "translate(" + B[0] + " " + B[1] + ")" }, s.none ? o : o);
    el("path", { d: "M-70 -1110H730L850 -1000L730 -890H-70Z", fill: "#17122B", stroke: INK, "stroke-width": 16, "stroke-linejoin": "round" }, sb);
    el("path", { d: "M-46 -1086H718L812 -1000L718 -914H-46Z", fill: "none", stroke: "#B9FFE3", "stroke-width": 8, "stroke-linejoin": "round" }, sb);
    txt(sb, "CHEST BY DARK", 348, -974, 72, "#F4F1FA");
    var ey = el("g", { opacity: 0 }, o), e2 = [5, 14].map(function(x) {
      var g = el("g", {}, ey);
      el("circle", { r: 4.3, cx: 0, cy: 0, fill: s.eyes.c }, g);
      el("path", { d: "M-3.3 0H3.3A3.3 3.9 0 0 1 -3.3 0Z", fill: INK }, g);
      el("path", { d: "M-3.8 0H3.8", stroke: INK, "stroke-width": 1.7, "stroke-linecap": "round" }, g);
      return { g, x };
    });
    var D2 = s.dome, dg = el("g", { opacity: 0 }, o);
    el("circle", { r: 210, cx: 0, cy: 0, fill: "#2EE6D6", opacity: 0.16 }, dg);
    el("circle", { r: 210, cx: 0, cy: 0, fill: "none", stroke: "#2EE6D6", "stroke-width": 11 }, dg);
    el("path", { d: "M-150 -110A186 186 0 0 1 -60 -176", stroke: "#E9FFFC", "stroke-width": 13, fill: "none", "stroke-linecap": "round" }, dg);
    var wv = el("circle", { r: 10, cx: 0, cy: 0, fill: "none", stroke: "#2EE6D6", "stroke-width": 16, opacity: 0 }, o);
    function fly(g, z) {
      el("circle", { r: 42 * z, cx: 0, cy: 0, fill: "#FF3B5C", opacity: 0.22 }, g);
      el("ellipse", { cx: -9 * z, cy: -20 * z, rx: 9 * z, ry: 17 * z, fill: "#FFD9E0", opacity: 0.8 }, g);
      el("ellipse", { cx: 9 * z, cy: -20 * z, rx: 9 * z, ry: 17 * z, fill: "#FFD9E0", opacity: 0.8 }, g);
      el("circle", { r: 20 * z, cx: 0, cy: 0, fill: "#FF3B5C", stroke: INK, "stroke-width": 7 }, g);
      el("circle", { r: 6 * z, cx: 0, cy: 0, fill: "#fff" }, g);
    }
    var ff = el("g", {}, o);
    fly(ff, 1.15);
    var sw = [];
    for (i = 0; i < s.swarm.n; i++) {
      var g0 = el("g", {}, o);
      fly(g0, 0.8 + 0.1 * (i % 3));
      sw.push(g0);
    }
    var tg = s.tags.map(function(q) {
      var g = el("g", {}, o);
      return { g, q, s: states(g, q.s, function(v) {
        var a = el("g", {}, g), m = txt(a, v[1], 0, 0, 50, INK);
        m.setAttribute("stroke", INK);
        m.setAttribute("stroke-width", 13);
        m.setAttribute("stroke-linejoin", "round");
        txt(a, v[1], 0, 0, 50, v[2] || q.c);
        return a;
      }) };
    });
    var sy = s.says.map(function(q) {
      var g = el("g", { opacity: 0 }, o), w = q[4].length * 40 + 60;
      el("path", { d: "M" + -w / 2 + " -60Q" + -w / 2 + " -88 " + (28 - w / 2) + " -88H" + (w / 2 - 28) + "Q" + w / 2 + " -88 " + w / 2 + " -60V-4Q" + w / 2 + " 24 " + (w / 2 - 28) + " 24H26L0 62L-14 24H" + (28 - w / 2) + "Q" + -w / 2 + " 24 " + -w / 2 + " -4Z", fill: "#F4F1FA", stroke: INK, "stroke-width": 10, "stroke-linejoin": "round" }, g);
      txt(g, q[4], 0, -10, 58, "#5B2B6E");
      return { g, q };
    });
    var pf = s.puffs.map(function(q) {
      var g = el("g", { opacity: 0 }, o), c = [], m;
      for (m = 0; m < 8; m++) c.push(el("circle", { fill: "#E3C2CC", r: 1 }, g));
      return { g, c, q };
    }), cf = [];
    s.bits.forEach(function(q, a) {
      for (var m = 0; m < 18; m++) cf.push({ n: el("rect", { x: -9, y: -14, width: 18, height: 28, rx: 4, fill: ["#D4F25A", "#2EE6D6", "#FF9CC8", "#F4F1FA"][m % 4], opacity: 0 }, o), q, m: m + a * 3 });
    });
    bake(function(f, t, put) {
      e2.forEach(function(e3) {
        put(e3.g, { transform: "translate(" + e3.x + " -2) rotate(" + n1(-key(s.eyes.k, f, 3) * key(s.eyes.k, f, 4)) + ")" }, t);
      });
      var Q = s.eyes;
      put(ey, f < Q.from ? { opacity: 0 } : { opacity: 1, transform: "translate(" + n1(key(Q.k, f, 1)) + " " + n1(key(Q.k, f, 2)) + ") rotate(" + n1(key(Q.k, f, 3)) + ") scale(" + (key(Q.k, f, 4) < 0 ? -Q.z : Q.z) + " " + Q.z + ")" }, t);
      put(ff, f >= s.flyoff ? { opacity: 0 } : { opacity: 1, transform: "translate(" + n1(key(s.fly, f, 1) + 9 * Math.sin(f * 0.9)) + " " + n1(key(s.fly, f, 2) + 12 * Math.sin(f * 0.6)) + ")" }, t);
      var X = key(s.swarm.k, f, 1), Y = key(s.swarm.k, f, 2), R = key(s.swarm.k, f, 3), O = key(s.swarm.k, f, 4), dm = f >= D2.a && f < D2.b;
      sw.forEach(function(g, m) {
        if (O < 0.02) {
          put(g, { opacity: 0 }, t);
          return;
        }
        var a = m * 2.4 + f * (0.07 + 0.02 * (m % 3)) * (m % 2 ? 1 : -1), r = R * (dm ? 1 + 0.1 * (m % 4) + 0.08 * Math.abs(Math.sin(f * 0.25 + m)) : 0.5 + 0.5 * (m * 37 % 10) / 10);
        put(g, { opacity: n2(O), transform: "translate(" + n1(X + Math.cos(a) * r) + " " + n1(Y + Math.sin(a) * r * (dm ? 1 : 0.8)) + ")" }, t);
      });
      if (dm) {
        var u = Math.min(1, (f - D2.a) / 6), e = f > D2.b - 10 ? (D2.b - f) / 10 : 1;
        put(dg, { opacity: n2(e), transform: "translate(" + n1(key(D2.k, f, 1)) + " " + n1(key(D2.k, f, 2)) + ") scale(" + n2(1.2 * (0.4 + 0.6 * u + 0.02 * Math.sin(f / 3))) + ")" }, t);
        var w = (f - D2.a) / 16;
        put(wv, w < 1 ? { opacity: n2(1 - w), r: n1(120 + 560 * w), cx: n1(key(D2.k, f, 1)), cy: n1(key(D2.k, f, 2)) } : { opacity: 0 }, t);
      } else {
        put(dg, { opacity: 0 }, t);
        put(wv, { opacity: 0 }, t);
      }
      tg.forEach(function(q) {
        if (q.q.off.some(function(w2) {
          return f >= w2[0] && f < w2[1];
        })) {
          put(q.g, { opacity: 0 }, t);
          return;
        }
        var a = 99;
        q.q.s.forEach(function(v) {
          if (f >= v[0]) a = f - v[0];
        });
        put(q.g, { opacity: 1, transform: "translate(" + n1(key(q.q.k, f, 1)) + " " + n1(key(q.q.k, f, 2)) + ") scale(" + n2((f < (q.q.big || 0) ? 1.5 : 1) * (f < 9 ? 1 : 1 + 0.3 * Math.max(0, 1 - a / 8))) + ")" }, t);
        show(q.s, f, t, put);
      });
      sy.forEach(function(y) {
        var q = y.q, a = f - q[0];
        put(y.g, f >= q[0] && f < q[1] ? { opacity: 1, transform: "translate(" + q[2] + " " + q[3] + ") scale(" + n2(Math.min(1, 0.5 + a / 8) + (a < 10 && a > 3 ? 0.1 * (1 - (a - 3) / 7) : 0)) + ")" } : { opacity: 0 }, t);
      });
      pf.forEach(function(d) {
        var q = d.q, u2 = (f - q[0]) / 18;
        if (u2 < 0 || u2 > 1) {
          put(d.g, { opacity: 0 }, t);
          return;
        }
        put(d.g, { opacity: n2(0.85 * (1 - u2) * Math.min(1, u2 * 5)) }, t);
        d.c.forEach(function(c, m) {
          var a = m * 0.785 + q[0], e3 = 1 - (1 - u2) * (1 - u2);
          put(c, { cx: n1(q[1] + Math.cos(a) * 70 * e3 * q[3]), cy: n1(q[2] - Math.abs(Math.sin(a)) * 40 * e3 * q[3]), r: n1((7 + 13 * e3) * q[3]) }, t);
        });
      });
      cf.forEach(function(c) {
        var u2 = (f - c.q[0]) / 30, a = c.m * 2.4, v = 260 + c.m * 53 % 260;
        put(c.n, u2 < 0 || u2 > 1.6 ? { opacity: 0 } : { opacity: n2(Math.min(1, 3 * (1.6 - u2))), transform: "translate(" + n1(c.q[1] + Math.cos(a) * v * (1 - Math.exp(-2.2 * u2))) + " " + n1(c.q[2] + (Math.sin(a) * v - 180) * (1 - Math.exp(-2.2 * u2)) + 260 * u2 * u2) + ") rotate(" + n1(c.m * 40 + f * 9) + ")" }, t);
      });
    });
  });
})(typeof window !== "undefined" ? window : globalThis);
