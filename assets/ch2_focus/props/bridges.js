(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, V = "#7B6CFF", TEAL = "#2EE6D6", RED = "#FF3B5C", INK = "#0B1020", N = 0;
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
  S.registerProp("ch2_focus/bridges", function(s, k) {
    var o = el("g", { transform: "translate(-540 0)" }, k.body), id = "brg" + N++, df = el("defs", {}, o), i;
    var gr = el("linearGradient", { id, x1: 0, y1: 0, x2: 0, y2: 1 }, df);
    [[0, "#2458A8"], [0.55, "#4C8AD0"], [1, "#A9CDEB"]].forEach(function(c) {
      el("stop", { offset: c[0], "stop-color": c[1] }, gr);
    });
    el("rect", { x: -200, y: -200, width: 1480, height: 2320, fill: "url(#" + id + ")" }, o);
    el("circle", { cx: 250, cy: 330, r: 150, fill: "#FFF6F2", opacity: 0.22 }, o);
    el("circle", { cx: 250, cy: 330, r: 84, fill: "#FFF6F2" }, o);
    [[-60, 1010, 260], [170, 930, 220], [380, 1040, 250], [600, 960, 260]].forEach(function(h) {
      el("rect", { x: h[0], y: h[1], width: h[2], height: 900, fill: "#3E6FAE" }, o);
      el("path", { d: "M" + (h[0] - 16) + " " + h[1] + "l" + (h[2] / 2 + 16) + " -92l" + (h[2] / 2 + 16) + " 92Z", fill: "#DCEBF7" }, o);
      for (var a = 0; a < 3; a++) for (var b = 0; b < 4; b++) el("rect", { x: h[0] + 34 + a * 74, y: h[1] + 60 + b * 110, width: 36, height: 50, rx: 4, fill: "#5383C2" }, o);
    });
    el("path", { d: "M-200 1500Q100 1430 330 1470T760 1452T1280 1490V2120H-200Z", fill: "#EDF5FB" }, o);
    el("path", { d: "M-200 1560Q200 1500 520 1548T1280 1550V2120H-200Z", fill: "#D3E4F2" }, o);
    s.lanes.forEach(function(L) {
      el("rect", { x: -200, y: L.y, width: s.x0 + 200, height: 230, fill: "#24457A", stroke: INK, "stroke-width": 6 }, o);
      el("path", { d: "M-200 " + (L.y + 2) + "H" + (s.x0 + 8) + "v16q-16 26 -34 6q-20 24 -44 2q-24 26 -50 2q-26 20 -52 0H-200Z", fill: "#F4F9FD", stroke: INK, "stroke-width": 4 }, o);
      [60, 150].forEach(function(x) {
        el("rect", { x: x - 26, y: L.y + 74, width: 52, height: 66, rx: 5, fill: "#4C78B8" }, o);
      });
    });
    var tx = s.x0 + 10 * s.pw, tw = 1280 - tx;
    el("rect", { x: tx, y: 470, width: tw, height: 1100, fill: "#2C5493", stroke: INK, "stroke-width": 7 }, o);
    el("path", { d: "M" + (tx - 26) + " 474L" + (tx + 115) + " 250L" + (tx + 256) + " 474Z", fill: "#F4F9FD", stroke: INK, "stroke-width": 7, "stroke-linejoin": "round" }, o);
    var cx = tx + 115, cy = 400;
    el("circle", { cx, cy, r: 62, fill: "#F4F7FA", stroke: INK, "stroke-width": 8 }, o);
    for (i = 0; i < 12; i++) {
      var q0 = i * Math.PI / 6;
      el("path", { d: "M" + n1(cx + Math.sin(q0) * 52) + " " + n1(cy - Math.cos(q0) * 52) + "L" + n1(cx + Math.sin(q0) * 42) + " " + n1(cy - Math.cos(q0) * 42), stroke: INK, "stroke-width": i % 3 ? 3 : 6 }, o);
    }
    var red = el("path", { fill: RED, opacity: 0.85 }, o);
    el("path", { d: "M" + cx + " " + cy + "l-24 14", stroke: INK, "stroke-width": 9, "stroke-linecap": "round" }, o);
    var hand = el("path", { stroke: INK, "stroke-width": 7, "stroke-linecap": "round", fill: "none" }, o);
    var bell = el("g", {}, o);
    el("path", { d: "M-30 34Q-26 -26 0 -26Q26 -26 30 34Z", fill: "#E57A93", stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, bell);
    el("circle", { cx: 0, cy: 42, r: 9, fill: INK }, bell);
    var doors = s.lanes.map(function(L) {
      var x = tx + 48, w = 134, h = 232, y = L.y - h;
      el("rect", { x: x - 14, y: y - 14, width: w + 28, height: h + 14, fill: "#F4F9FD", stroke: INK, "stroke-width": 6 }, o);
      el("rect", { x, y, width: w, height: h, fill: "#0F3B4A" }, o);
      el("rect", { x, y, width: w, height: h, fill: TEAL, opacity: 0.85 }, o);
      var leaf = el("rect", { x, y, width: 12, height: h, fill: "#C8506E", stroke: INK, "stroke-width": 5 }, o);
      el("rect", { x: x - 6, y: y - 78, width: w + 12, height: 52, rx: 8, fill: INK }, o);
      txt(o, x + w / 2, y - 39, 38, "#F4F7FA", "EXAM");
      el("rect", { x: tx - 6, y: L.y, width: tw, height: 22, fill: "#F4F9FD", stroke: INK, "stroke-width": 5 }, o);
      return leaf;
    });
    var L0 = s.lanes[0], dr = el("g", { transform: "translate(62 " + L0.y + ")" }, o);
    el("rect", { x: -46, y: -112, width: 92, height: 112, rx: 6, fill: "#5E7FB0", stroke: INK, "stroke-width": 6 }, dr);
    el("path", { d: "M-46 -38H46", stroke: INK, "stroke-width": 5 }, dr);
    var open = el("g", {}, dr);
    el("rect", { x: 0, y: -98, width: 92, height: 48, rx: 5, fill: "#86A5D0", stroke: INK, "stroke-width": 6 }, open);
    el("rect", { x: 34, y: -124, width: 34, height: 50, rx: 7, fill: V, stroke: INK, "stroke-width": 5 }, open);
    el("rect", { x: 0, y: -84, width: 92, height: 34, rx: 5, fill: "#86A5D0", stroke: INK, "stroke-width": 6 }, open);
    var shutD = el("g", { opacity: 0 }, dr);
    el("rect", { x: -36, y: -100, width: 72, height: 50, rx: 5, fill: "#86A5D0", stroke: INK, "stroke-width": 5 }, shutD);
    el("circle", { cx: 0, cy: -75, r: 6, fill: INK }, shutD);
    function page(g, c) {
      el("rect", { x: -s.pw / 2 + 2, y: 0, width: s.pw - 4, height: 24, rx: 4, fill: "#FBFCFE", stroke: INK, "stroke-width": 5 }, g);
      el("path", { d: "M" + (-s.pw / 2 + 12) + " 9H" + (s.pw / 2 - 12) + "M" + (-s.pw / 2 + 12) + " 16H" + (s.pw / 2 - 22), stroke: c, "stroke-width": 3.5 }, g);
      return g;
    }
    var ghost = el("g", {}, o), PL = s.lanes.map(function(L) {
      return L.slots.map(function(ev, j) {
        var x = s.x0 + s.pw * (j + 0.5);
        el("path", { d: "M" + (x - s.pw / 2 + 8) + " " + (L.y + 12) + "h" + (s.pw - 16), stroke: "#fff", "stroke-width": 4, "stroke-dasharray": "7 8", opacity: 0.65 }, ghost);
        return { x, y: L.y, ev, g: page(el("g", { opacity: 0 }, o), L.color), fl: page(el("g", { opacity: 0 }, o), L.color) };
      });
    });
    var cnt = s.lanes.map(function(L) {
      var g = el("g", { transform: "translate(" + (s.x0 + 5 * s.pw) + " " + (L.y - 318) + ")" }, o), a = [];
      for (var i2 = 0; i2 <= 10; i2++) a.push(txt(g, -20, 0, 124, L.color, String(i2 * 10), { opacity: 0, stroke: INK, "stroke-width": 14, "paint-order": "stroke", "stroke-linejoin": "round", "text-anchor": "end" }));
      txt(g, 4, -4, 40, "#F4F7FA", "PAGES", { "text-anchor": "start", stroke: INK, "stroke-width": 8, "paint-order": "stroke", "stroke-linejoin": "round" });
      return a;
    });
    var hearts = (s.likes || []).map(function(h) {
      var g = el("g", { opacity: 0 }, o);
      el("path", { d: "M0 18C-34 -6 -22 -34 0 -16C22 -34 34 -6 0 18Z", fill: RED, stroke: INK, "stroke-width": 5 }, g);
      return g;
    });
    var wind = el("g", { opacity: 0, stroke: "#fff", "stroke-width": 7, "stroke-linecap": "round", fill: "none" }, o);
    for (i = 0; i < 12; i++) {
      var wy = 560 + i * 173 % 860, wx = i * 311 % 1100;
      el("path", { d: "M" + wx + " " + wy + "q90 -34 180 0t180 0", opacity: 0.35 + i % 3 * 0.2 }, wind);
    }
    var fl = el("g", { fill: "#fff" }, o), F = [];
    for (i = 0; i < 40; i++) F.push([el("circle", { r: 3 + i % 4, opacity: 0.8 }, fl), i * 277 % 1080, i * 419 % 1900, 1.6 + i % 5 * 0.5]);
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      var last = {};
      function put(nd, id2, attr, t2) {
        var str = JSON.stringify(attr);
        if (last[id2] === str) return;
        last[id2] = str;
        var u = {}, at = {};
        for (var q in attr) if (q === "opacity") u.opacity = attr[q];
        else at[q] = attr[q];
        u.attr = at;
        tl.set(nd, u, t2);
      }
      function tipped(l, j, f2) {
        var q = s.tip;
        if (!q || q[0] !== l || q[1] !== j || f2 < q[2] || f2 > q[3] + 8) return "";
        var a2 = f2 <= q[3] ? q[4] * Math.min(1, (f2 - q[2]) / 7) : -5 * Math.sin((f2 - q[3]) * 0.8);
        return " rotate(" + n1(a2) + " " + -s.pw / 2 + " 12)";
      }
      for (var f = 0; f < T.totalFrames; f++) {
        var t = Math.max(0, f / FPS - 6e-4);
        PL.forEach(function(row, l) {
          var c = 0;
          row.forEach(function(p, j) {
            var on = null, off = null;
            p.ev.forEach(function(e) {
              if (f >= e[0]) {
                if (e[1] === "lay") on = e;
                else {
                  off = e;
                  on = null;
                }
              }
            });
            if (on) {
              c++;
              var q = Math.min(1, (f - on[0] + 1) / 6), z = 1 - q;
              put(p.g, l + "g" + j, { opacity: 1, transform: "translate(" + n1(p.x - 130 * z) + " " + n1(p.y - 190 * z * z) + ") rotate(" + n1(-70 * z) + ")" + tipped(l, j, f) }, t);
            } else put(p.g, l + "g" + j, { opacity: 0 }, t);
            var u = off ? f - off[0] : 99, dur = 44;
            if (off && u < dur) {
              var h = u / dur, X, Y, R;
              if (off[1] === "tear") {
                X = p.x + 900 * h * h + 60 * h;
                Y = p.y - 230 * h + 60 * Math.sin(h * 9);
                R = 500 * h;
              } else if (off[1] === "break") {
                X = p.x;
                Y = p.y + 900 * h * h;
                R = 130 * h;
              } else {
                X = p.x + 46 * Math.sin(h * 8);
                Y = p.y - 46 * Math.sin(Math.min(1, h * 3) * Math.PI) + 330 * h * h;
                R = 34 * Math.sin(h * 8 + 0.6) - 20 * h;
              }
              put(p.fl, l + "f" + j, { opacity: h > 0.75 ? n1((1 - h) * 4) : 1, transform: "translate(" + n1(X) + " " + n1(Y) + ") rotate(" + n1(R) + ")" }, t);
            } else put(p.fl, l + "f" + j, { opacity: 0 }, t);
          });
          cnt[l].forEach(function(e, j) {
            put(e, "c" + l + j, { opacity: j === c ? 1 : 0 }, t);
          });
        });
        var m = s.clock[0][1];
        for (var i2 = 1; i2 < s.clock.length; i2++) if (f >= s.clock[i2 - 1][0]) {
          var a = s.clock[i2 - 1], b = s.clock[i2];
          m = f >= b[0] ? b[1] : a[1] + (b[1] - a[1]) * (f - a[0]) / Math.max(1, b[0] - a[0]);
        }
        var th = (180 + m * 6) * Math.PI / 180, ex = n1(cx + Math.sin(th) * 50), ey = n1(cy - Math.cos(th) * 50);
        put(hand, "hand", { d: "M" + cx + " " + cy + "L" + ex + " " + ey }, t);
        put(red, "red", { d: m > 29.9 ? "M0 0" : "M" + cx + " " + cy + "L" + ex + " " + ey + "A50 50 0 0 1 " + cx + " " + (cy - 50) + "Z" }, t);
        put(bell, "bell", { transform: "translate(" + (tx + 115) + " 214) rotate(" + (f >= s.bell && f < s.bell + 50 ? n1(28 * Math.sin((f - s.bell) * 0.9) * (1 - (f - s.bell) / 60)) : 0) + " 0 -26)" }, t);
        doors.forEach(function(d, l) {
          var p = Math.max(0, Math.min(1, (f - s.shut) / 5));
          put(d, "door" + l, { width: n1(12 + 122 * p * p) }, t);
        });
        put(open, "open", { opacity: f < s.drawer ? 1 : 0 }, t);
        put(shutD, "shutD", { opacity: f < s.drawer ? 0 : 1 }, t);
        var wi = s.wind && f >= s.wind[0] && f < s.wind[1];
        put(wind, "wind", { opacity: wi ? 0.9 : 0, transform: "translate(" + (wi ? (f - s.wind[0]) * 46 - 700 : 0) + " 0)" }, t);
        hearts.forEach(function(g, i3) {
          var h = s.likes[i3], u = (f - h[0]) / 34;
          put(g, "h" + i3, u >= 0 && u < 1 ? { opacity: u > 0.7 ? n1((1 - u) * 3.3) : 1, transform: "translate(" + n1(h[1] + 16 * Math.sin(u * 7)) + " " + n1(h[2] - 150 * u) + ")" } : { opacity: 0 }, t);
        });
        F.forEach(function(q, i3) {
          put(q[0], "fl" + i3, { cx: n1((q[1] + f * (wi ? 9 : 0.7) + 14 * Math.sin(f / 20 + i3)) % 1080), cy: n1((q[2] + f * q[3]) % 1920) }, t);
        });
      }
    });
    return { top: 0, outline: [[-540, 0], [-540, 1920], [540, 1920], [540, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
