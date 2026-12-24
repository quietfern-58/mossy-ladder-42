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
  S.registerProp("ch2_focus/leash", function(s, k) {
    var g = el("g", { fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, k.body);
    function cable() {
      return [el("path", { stroke: V, opacity: 0.28 }, g), el("path", { stroke: V }, g), el("path", { stroke: "#E4E0FF", opacity: 0.85 }, g)];
    }
    var A = cable(), B = cable(), ring = el("ellipse", { rx: 17, ry: 8, stroke: V, "stroke-width": 7 }, g);
    var keys = (s.keys || []).map(function(q) {
      return { f: fr(q.b), to: q.to, len: q.len, hand: q.hand };
    });
    var fs = s.snap ? fr(s.snap) : 1e9, fg = s.gone ? fr(s.gone) : 1e9;
    function node(id, j) {
      var q = document.querySelectorAll("#char-" + id + " g");
      for (var i = 0; i < q.length; i++) if (q[i]._p3j === j) return q[i];
      return null;
    }
    function pt(nd, y) {
      var m = nd.getCTM();
      return [m.c * y + m.e, m.d * y + m.f];
    }
    var cache = {};
    function end(w, j, y) {
      if (Array.isArray(w)) return w;
      var key = w + j;
      if (!(key in cache)) cache[key] = node(w, j);
      return cache[key] ? pt(cache[key], y) : [0, 0];
    }
    function curve(a, b, len, f) {
      var d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, r = d / len, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, w = 11;
      if (r < 1) my = Math.min(1292, my + 0.5 * Math.sqrt(len * len - d * d));
      else {
        w = Math.max(2.4, 11 / Math.pow(r, 1.9));
        my += (f % 2 ? 1 : -1) * Math.min(6, (r - 1) * 14);
      }
      return { d: "M" + n1(a[0]) + " " + n1(a[1]) + "Q" + n1(2 * mx - (a[0] + b[0]) / 2) + " " + n1(2 * my - (a[1] + b[1]) / 2) + " " + n1(b[0]) + " " + n1(b[1]), w };
    }
    function put(tl, C, c, t) {
      [2.5, 1, 0.3].forEach(function(m, i) {
        tl.set(C[i], { attr: { d: c ? c.d : "M0 0", "stroke-width": c ? n1(c.w * m) : 0 } }, t);
      });
    }
    later(function(tl) {
      var out = [], mid = null, bEnd = null;
      each(tl, function(f, t) {
        var to = s.to, len = s.len || 300, hd = "r", hf = -99;
        keys.forEach(function(q) {
          if (f >= q.f) {
            if (q.to) to = q.to;
            if (q.len) len = q.len;
            if (q.hand && q.hand !== hd) {
              hd = q.hand;
              hf = q.f;
            }
          }
        });
        var a = end(s.from, "torso", -12), b = end(to, hd + "_el", 54), ca, cb = null, hp = Math.min(1, (f - hf + 1) / 5);
        if (hp < 1 && !Array.isArray(to)) {
          var o0 = end(to, (hd === "r" ? "l" : "r") + "_el", 54);
          b = [o0[0] + (b[0] - o0[0]) * hp, o0[1] + (b[1] - o0[1]) * hp];
        }
        if (f < fs) {
          ca = curve(a, b, len, f);
          mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          bEnd = b;
        } else {
          var p = Math.min(1, (f - fs) / 7), q2 = 1 - (1 - p) * (1 - p), h = [a[0] + 62, 1290];
          ca = f < fg ? curve(a, [mid[0] + (h[0] - mid[0]) * q2, mid[1] + (h[1] - mid[1]) * q2 - 60 * Math.sin(Math.PI * p)], 150, 0) : null;
          if (p < 1) cb = curve([mid[0] + (bEnd[0] - mid[0]) * q2, mid[1] - 50 * Math.sin(Math.PI * p) + (bEnd[1] - mid[1]) * q2], bEnd, 120, 0);
        }
        out.push([t, ca, cb, a, f < fg]);
      });
      out.forEach(function(o) {
        put(tl, A, o[1], o[0]);
        put(tl, B, o[2], o[0]);
        tl.set(ring, { attr: { cx: n1(o[3][0]), cy: n1(o[3][1]) }, opacity: o[4] ? 1 : 0 }, o[0]);
      });
    });
    return { top: -1, outline: [[0, 0], [1, 0], [1, -1]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
