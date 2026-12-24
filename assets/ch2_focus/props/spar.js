(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", TEAL = "#2EE6D6";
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
  S.registerProp("ch2_focus/spar", function(s, k) {
    var o = k.body, G = s.floor, lk = el("g", {}, o);
    el("rect", { x: 0, y: 1013, width: 112, height: G - 1013, fill: "#74CDBB", stroke: INK, "stroke-width": 6 }, lk);
    for (var j = 0; j < 3; j++) el("path", { d: "M30 " + (1046 + j * 16) + "h50", stroke: "#2F7F73", "stroke-width": 6, "stroke-linecap": "round" }, lk);
    el("rect", { x: 12, y: 1210, width: 12, height: 40, rx: 5, fill: "#F4F7FA", stroke: INK, "stroke-width": 4 }, lk);
    var pad = el("g", {}, o);
    el("rect", { x: -44, y: -86, width: 88, height: 172, rx: 26, fill: "#FF6B8E", stroke: INK, "stroke-width": 8 }, pad);
    el("rect", { x: -30, y: -70, width: 60, height: 140, rx: 18, fill: "#fff" }, pad);
    var tg = el("g", {}, pad);
    el("circle", { r: 26, fill: "none", stroke: "#FF6B8E", "stroke-width": 10 }, tg);
    el("circle", { r: 8, fill: "#FF6B8E" }, tg);
    var tk = el("g", { opacity: 0 }, pad);
    el("rect", { x: -30, y: -70, width: 60, height: 140, rx: 18, fill: TEAL }, tk);
    el("path", { d: "M-18 2L-5 20L20 -18", stroke: "#fff", "stroke-width": 13, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, tk);
    var torn = el("path", { d: "M-34 -40L-8 -20L-22 6L10 26L-4 60", stroke: INK, "stroke-width": 8, fill: "none", opacity: 0, "stroke-linejoin": "round" }, pad);
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      var last = {};
      function put(nn, id2, attr, t2) {
        var str = JSON.stringify(attr);
        if (last[id2] === str) return;
        last[id2] = str;
        var u2 = {}, at = {};
        for (var q in attr) if (q === "opacity") u2.opacity = attr[q];
        else at[q] = attr[q];
        u2.attr = at;
        tl.set(nn, u2, t2);
      }
      for (var f = 0; f < T.totalFrames; f++) {
        var t = Math.max(0, f / FPS - 6e-4), op = key(s.locker.k, f, 1), kx = 1 - 2 * op, w = Math.abs(kx) < 0.05 ? 0.05 : kx;
        put(lk, "lk", { opacity: !s.only && f >= s.locker.front[0] && f < s.locker.front[1] + 14 ? 1 : 0, transform: "translate(" + (s.locker.x + 56) + " 0) scale(" + n1(-w * 1e3) / 1e3 + " 1)" }, t);
        var p = s.pad[0];
        for (var i = 1; i < s.pad.length; i++) if (f >= s.pad[i][0]) p = s.pad[i];
        var nx = null;
        for (i = 0; i < s.pad.length; i++) if (s.pad[i][0] > f) {
          nx = s.pad[i];
          break;
        }
        var u = nx ? ease((f - p[0]) / Math.max(1, nx[0] - p[0])) : 0, X = p[1], Y = p[2], Q = p[3];
        if (nx && f >= p[0]) {
          X += (nx[1] - X) * u;
          Y += (nx[2] - Y) * u;
          Q += (nx[3] - Q) * u;
        }
        var hit = 0, tick = 0;
        s.hits.forEach(function(h) {
          var v = f - h[0];
          if (v >= 0 && v < 7) hit = h[1] * (1 - v / 7);
          if (v >= 0 && v < (h[2] || 12)) tick = 1;
        });
        var bk = f >= s.behind[0] && f < s.behind[1];
        put(pad, "pad", f >= s.pad[0][0] && bk === !!s.only ? { opacity: 1, transform: "translate(" + n1(X + 26 * hit) + " " + n1(Y) + ") rotate(" + n1(Q + 9 * hit) + ") scale(" + n1((1 - 0.22 * hit) * 100) / 100 + " " + n1((1 + 0.12 * hit) * 100) / 100 + ")" } : { opacity: 0 }, t);
        put(tk, "tk", { opacity: tick }, t);
        put(torn, "torn", { opacity: f >= s.torn ? 1 : 0 }, t);
      }
    });
    return { w: 1080, h: 1920 };
  });
})(window);
