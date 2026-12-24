(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020";
  function n1(v) {
    return Math.round(v * 10) / 10;
  }
  S.registerProp("ch2_focus/snowdump", function(s, k) {
    var o = k.body, L = s.drops.map(function(d) {
      var lip = el("g", {}, o);
      el("path", { d: "M-34 6Q-40 -26 -8 -28Q6 -44 30 -26Q54 -22 48 6Z", fill: "#F4F9FD", stroke: INK, "stroke-width": 5, "stroke-linejoin": "round" }, lip);
      var cap = el("g", { opacity: 0 }, o);
      el("path", { d: "M-50 16Q-56 -14 -26 -20Q-6 -46 20 -26Q54 -20 50 14Q28 26 10 14Q-10 30 -28 16Q-40 24 -50 16Z", fill: "#F4F9FD", stroke: INK, "stroke-width": 5, "stroke-linejoin": "round" }, cap);
      var bits = [];
      for (var i = 0; i < 9; i++) bits.push(el("circle", { r: 6 + i % 3 * 3, fill: "#F4F9FD", stroke: INK, "stroke-width": 3, opacity: 0 }, o));
      return { lip, cap, bits };
    });
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      var last = {};
      function put(nd, id, attr, t2) {
        var str = JSON.stringify(attr);
        if (last[id] === str) return;
        last[id] = str;
        var u = {}, at = {};
        for (var q in attr) if (q === "opacity") u.opacity = attr[q];
        else at[q] = attr[q];
        u.attr = at;
        tl.set(nd, u, t2);
      }
      for (var f = 0; f < T.totalFrames; f++) {
        var t = Math.max(0, f / FPS - 6e-4);
        s.drops.forEach(function(d, i) {
          var u = Math.max(0, Math.min(1, (f - d[0]) / (d[1] - d[0]))), w = f - d[1], z = d[2], side = i ? 34 : 0, yy = s.at[1] - i * 26, x = s.from[0] + side + (s.at[0] - s.from[0] - side) * Math.min(1, u * 1.6), y = s.from[1] + (yy - s.from[1]) * u * u;
          put(L[i].lip, "l" + i, { opacity: w < 0 ? 1 : 0, transform: "translate(" + n1(x) + " " + n1(y) + ") scale(" + z + ")" }, t);
          var sq = w >= 0 && w < 6 ? 1 + 0.35 * (1 - w / 6) : 1;
          put(L[i].cap, "c" + i, { opacity: w >= 0 ? 1 : 0, transform: "translate(" + s.at[0] + " " + n1(yy) + ") scale(" + n1(z * sq * 100) / 100 + " " + n1(z / sq * 100) / 100 + ")" }, t);
          L[i].bits.forEach(function(b, j) {
            var a = (j - 4) * 0.42;
            put(b, "b" + i + j, w >= 0 && w < 20 ? { opacity: 1, cx: n1(s.at[0] + Math.sin(a) * 9 * w * z), cy: n1(yy - Math.cos(a) * 7 * w * z + 0.62 * w * w) } : { opacity: 0 }, t);
          });
        });
      }
    });
    return { w: 1080, h: 1920 };
  });
})(window);
