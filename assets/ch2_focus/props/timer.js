(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, V = "#7B6CFF", TEAL = "#2EE6D6", RED = "#FF3B5C";
  function fr(b) {
    return Math.round(T.offset + (b[0] - 1) * T.barFrames + ((b[1] == null ? 1 : b[1]) - 1) * T.beatFrames);
  }
  function n1(v) {
    return Math.round(v * 10) / 10;
  }
  function later(fn) {
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (tl) fn(tl);
    });
  }
  function each(tl, fn) {
    for (var f = 0; f < T.totalFrames; f++) {
      tl.time(Math.max(2e-3, f / FPS), true);
      fn(f, Math.max(0, f / FPS - 6e-4));
    }
    tl.time(0, true);
  }
  S.registerProp("ch2_focus/timer", function(s, k) {
    var r = s.r || 62, cy = -r - 6, g = k.body;
    el("circle", { cx: 0, cy, r: r + 6, fill: "#0E1428", stroke: "#C9D3E6", "stroke-width": 6 }, g);
    var pie = el("path", { fill: TEAL, opacity: 0.95 }, g), hand = el("path", { stroke: "#F2F5F7", "stroke-width": 7, "stroke-linecap": "round", fill: "none" }, g);
    for (var i = 0; i < 12; i++) {
      var q = i * Math.PI / 6;
      el("path", { d: "M" + n1(Math.sin(q) * (r - 3)) + " " + n1(cy - Math.cos(q) * (r - 3)) + "L" + n1(Math.sin(q) * (r - (i % 3 ? 8 : 14))) + " " + n1(cy - Math.cos(q) * (r - (i % 3 ? 8 : 14))), stroke: "#F2F5F7", "stroke-width": i % 3 ? 2 : 4 }, g);
    }
    el("circle", { cx: 0, cy, r: 6, fill: "#F2F5F7" }, g);
    var ks = s.keys.map(function(q2) {
      return [q2[0] === 0 ? 0 : fr(q2), q2[2]];
    });
    later(function(tl) {
      for (var f = 0; f < T.totalFrames; f++) {
        var v = ks[ks.length - 1][1];
        for (var i2 = 1; i2 < ks.length; i2++) if (f < ks[i2][0]) {
          var a = ks[i2 - 1], b = ks[i2], p = Math.max(0, Math.min(1, (f - a[0]) / Math.max(1, b[0] - a[0])));
          v = a[1] + (b[1] - a[1]) * p;
          break;
        }
        var th = 2 * Math.PI * (1 - v), R = r - 10, x = n1(Math.sin(th) * R), y = n1(cy - Math.cos(th) * R);
        var red = v < 0.25, pulse = red && s.pulse_until && f < fr(s.pulse_until) && Math.floor(f / 5) % 2;
        tl.set(pie, { attr: { d: "M0 " + cy + "L" + x + " " + y + "A" + R + " " + R + " 0 " + (v > 0.5 ? 1 : 0) + " 1 0 " + n1(cy - R) + "Z", fill: red ? pulse ? "#FF9DAE" : RED : TEAL } }, Math.max(0, f / FPS - 6e-4));
        tl.set(hand, { attr: { d: "M0 " + cy + "L" + x + " " + y } }, Math.max(0, f / FPS - 6e-4));
      }
    });
    return { top: -2 * r - 12, outline: [[-r, 0], [-r, -2 * r], [r, -2 * r], [r, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
