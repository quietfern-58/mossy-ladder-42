(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", TEAL = "#2EE6D6", PINK = "#FF4FA3";
  function n1(v) {
    return Math.round(v * 10) / 10;
  }
  S.registerProp("ch2_focus/feedrope", function(s, k) {
    var o = k.body, r1 = el("path", { fill: "none", stroke: INK, "stroke-width": 17, "stroke-linecap": "round" }, o), r2 = el("path", { fill: "none", stroke: "#F0D9FF", "stroke-width": 9, "stroke-linecap": "round", "stroke-dasharray": "16 7" }, o), hk = el("g", {}, o);
    el("path", { d: "M0 0V30M-26 34Q-26 -30 0 -34Q26 -30 26 34", transform: "rotate(180)", fill: "none", stroke: INK, "stroke-width": 20, "stroke-linecap": "round" }, hk);
    el("path", { d: "M0 0V30M-26 34Q-26 -30 0 -34Q26 -30 26 34", transform: "rotate(180)", fill: "none", stroke: "#E8EEFF", "stroke-width": 10, "stroke-linecap": "round" }, hk);
    var cd = el("g", {}, o);
    el("rect", { x: -46, y: -58, width: 92, height: 116, rx: 16, fill: PINK, opacity: 0.35 }, cd);
    el("rect", { x: -36, y: -48, width: 72, height: 96, rx: 11, fill: "#fff", stroke: INK, "stroke-width": 6 }, cd);
    el("path", { d: "M0 26C-42 -2 -28 -38 0 -16C28 -38 42 -2 0 26Z", fill: PINK }, cd);
    var tm = el("g", { "stroke-linecap": "round" }, o), legs = el("path", { fill: "none", stroke: INK, "stroke-width": 13 }, tm), arms = el("path", { fill: "none", stroke: INK, "stroke-width": 13 }, tm), bell = el("g", {}, tm);
    el("path", { d: "M-22 -98Q-20 -128 0 -128Q20 -128 22 -98Z", fill: PINK, stroke: INK, "stroke-width": 7, "stroke-linejoin": "round" }, bell);
    el("circle", { cx: 0, cy: -132, r: 7, fill: INK }, bell);
    el("circle", { cx: 0, cy: -58, r: 46, fill: "#fff", stroke: INK, "stroke-width": 7 }, tm);
    el("circle", { cx: 0, cy: -58, r: 38, fill: "none", stroke: TEAL, "stroke-width": 8 }, tm);
    [-14, 14].forEach(function(x) {
      el("circle", { cx: x, cy: -64, r: 6, fill: INK }, tm);
    });
    var mo = el("path", { d: "M-10 -42Q0 -34 10 -42", fill: "none", stroke: INK, "stroke-width": 5 }, tm), hand = el("path", { d: "M0 -58V-88", stroke: PINK, "stroke-width": 7 }, tm), rays = el("g", { opacity: 0, stroke: "#fff", "stroke-width": 9 }, tm);
    for (var i = 0; i < 9; i++) {
      var a = -Math.PI + i * Math.PI / 8;
      el("path", { d: "M" + n1(82 * Math.cos(a)) + " " + n1(-70 + 82 * Math.sin(a)) + "L" + n1(112 * Math.cos(a)) + " " + n1(-70 + 112 * Math.sin(a)) }, rays);
    }
    function at(ks, f, n) {
      var a2 = ks[0], b = null;
      for (var i2 = 0; i2 < ks.length; i2++) {
        if (ks[i2][0] <= f) a2 = ks[i2];
        else {
          b = ks[i2];
          break;
        }
      }
      if (f < ks[0][0] || a2.length < 3) return null;
      if (!b || b.length < 3) return a2;
      var u = (f - a2[0]) / Math.max(1, b[0] - a2[0]), out = [f];
      for (i2 = 1; i2 <= n; i2++) out.push(a2[i2] + (b[i2] - a2[i2]) * u);
      return out;
    }
    function mode(f) {
      var m = s.timer[0][4];
      s.timer.forEach(function(q) {
        if (q[0] <= f) m = q[4];
      });
      return m;
    }
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      var last = {};
      function put(nn, id2, attr, t2) {
        var str = JSON.stringify(attr);
        if (last[id2] === str) return;
        last[id2] = str;
        var u = {}, at2 = {};
        for (var q2 in attr) if (q2 === "opacity") u.opacity = attr[q2];
        else at2[q2] = attr[q2];
        u.attr = at2;
        tl.set(nn, u, t2);
      }
      for (var f = 0; f < T.totalFrames; f++) {
        var t = Math.max(0, f / FPS - 6e-4), q = at(s.timer, f, 3), m = mode(f), w = Math.sin(f * 0.9), hop = m === "wave" || m === "cheer" ? -Math.abs(Math.sin(f / 5)) * 22 : 0;
        put(tm, "tm", { transform: "translate(" + n1(q[1] + (m === "ring" ? 5 * Math.sin(f * 2.4) : 0)) + " " + n1(q[2] + hop) + ") rotate(" + n1(q[3]) + ") scale(1.25)" }, t);
        var L = m === "fall" ? "M-16 -16L-34 " + n1(4 + 10 * w) + "M16 -16L34 " + n1(4 - 10 * w) : m === "hold" ? "M-16 -16L-22 10M16 -16L24 8" : "M-16 -16V0M16 -16V0", AR = m === "wave" ? "M-42 -64L" + n1(-72 + 12 * w) + " -112M42 -64L" + n1(72 + 12 * w) + " -112" : m === "cheer" ? "M-42 -64L-66 -108M42 -64L66 -108" : m === "point" ? "M-42 -64L-86 " + n1(-40 + 7 * w) + "M42 -64L70 -104" : m === "fall" ? "M-42 -64L-76 " + n1(-80 + 20 * w) + "M42 -64L76 " + n1(-80 - 20 * w) : m === "hold" ? "M-42 -64L-58 -96M42 -64L20 -20" : m === "reel" ? "M-42 -64L" + n1(-64 + 14 * Math.cos(f * 1.3)) + " " + n1(-52 + 14 * Math.sin(f * 1.3)) + "M42 -64L" + n1(-40 + 14 * Math.cos(f * 1.3)) + " " + n1(-40 + 14 * Math.sin(f * 1.3)) : "M-42 -64L-66 -90M42 -64L66 -90";
        put(legs, "lg", { d: L }, t);
        put(arms, "ar", { d: AR }, t);
        put(rays, "ry", { opacity: m === "ring" && f % 6 < 4 ? 1 : 0 }, t);
        put(bell, "bl", { transform: m === "ring" ? "rotate(" + n1(12 * Math.sin(f * 1.9)) + " 0 -100)" : "rotate(0)" }, t);
        put(hand, "hd", { transform: "rotate(" + (m === "reel" ? f * 38 % 360 : Math.round(f * 1.1) % 360) + " 0 -58)" }, t);
        put(mo, "mo", { d: m === "fall" || m === "wave" ? "M-9 -38Q0 -50 9 -38" : "M-12 -44Q0 -32 12 -44" }, t);
        var p = at(s.rope, f, 5);
        if (!p) {
          put(r1, "r1", { opacity: 0 }, t);
          put(r2, "r2", { opacity: 0 }, t);
          put(hk, "hk", { opacity: 0 }, t);
        } else {
          var d = "M" + n1(p[1]) + " " + n1(p[2]) + "Q" + n1((p[1] + p[3]) / 2 + p[5] * 0.6) + " " + n1((p[2] + p[4]) / 2 + p[5]) + " " + n1(p[3]) + " " + n1(p[4]);
          put(r1, "r1", { opacity: 1, d }, t);
          put(r2, "r2", { opacity: 1, d }, t);
          put(hk, "hk", { opacity: 1, transform: "translate(" + n1(p[1]) + " " + n1(p[2]) + ")" }, t);
        }
        var c = at(s.card, f, 3);
        put(cd, "cd", c ? { opacity: 1, transform: "translate(" + n1(c[1]) + " " + n1(c[2]) + ") rotate(" + n1(c[3]) + ")" } : { opacity: 0 }, t);
      }
    });
    return { w: 1080, h: 1920 };
  });
})(window);
