(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", TEAL = "#2EE6D6";
  S.registerProp("ch2_focus/libcards", function(s, k) {
    var o = k.body;
    var P = s.pages.map(function(p) {
      var g = el("g", { opacity: 0 }, o);
      el("rect", { x: -52, y: -66, width: 104, height: 132, rx: 5, fill: "#FBFCFE", stroke: INK, "stroke-width": 6 }, g);
      if (!p.plain) {
        el("rect", { x: -40, y: -54, width: 80, height: 24, rx: 4, fill: p.c }, g);
        el("path", { d: "M-38 -14H36M-38 6H28", stroke: p.c, "stroke-width": 11 }, g);
        el("path", { d: "M0 46C-20 30 -12 18 0 27C12 18 20 30 0 46Z", fill: "#FF4F93" }, g);
        el("rect", { x: 40, y: -44, width: 26, height: 18, fill: "#7B6CFF", stroke: INK, "stroke-width": 3 }, g);
      }
      var m = el("rect", { x: -44, y: -56, width: 88, height: 0, fill: "#D9FF4A" }, g);
      if (p.plain) ["7×8=56", "6×9=54", "9×3=27", "8×4=32"].forEach(function(q, i) {
        var t = el("text", { x: 0, y: -34 + i * 28, "font-size": 23, "font-weight": 800, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill: "#33415C" }, g);
        t.textContent = q;
      });
      var h = el("path", { d: "M-30 -40L-8 -30L6 -46L18 -24L38 -16L22 4L32 28L6 20L-10 38L-20 14L-40 8L-24 -12Z", fill: "#3B2A3F", stroke: INK, "stroke-width": 5, opacity: 0 }, g);
      return { g, m, h };
    });
    function tx(g, y, size, str) {
      var t = el("text", { x: 0, y, "font-size": size, "font-weight": 900, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill: "#fff" }, g);
      t.textContent = str;
    }
    var C = s.cards.map(function(c) {
      var g = el("g", { opacity: 0 }, o), a = el("g", {}, g), b = el("g", { opacity: 0 }, g);
      el("rect", { x: -62, y: -68, width: 124, height: 136, rx: 15, fill: "#fff", stroke: INK, "stroke-width": 8 }, a);
      el("rect", { x: -50, y: -56, width: 100, height: 112, rx: 8, fill: "#7B6CFF" }, a);
      tx(a, -8, 46, c.q);
      tx(a, 46, 58, "?");
      el("rect", { x: -62, y: -68, width: 124, height: 136, rx: 15, fill: TEAL, stroke: INK, "stroke-width": 8 }, b);
      tx(b, 0, 66, c.a);
      el("path", { d: "M-24 30L-6 48L28 14", stroke: "#fff", "stroke-width": 14, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, b);
      return { g, a, b };
    });
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      var last = {};
      function put(nd, id, attr, f2) {
        var str = JSON.stringify(attr);
        if (last[id] === str) return;
        last[id] = str;
        var u = {}, at = {};
        for (var q in attr) if (q === "opacity") u.opacity = attr[q];
        else at[q] = attr[q];
        u.attr = at;
        tl.set(nd, u, Math.max(0, f2 / FPS - 6e-4));
      }
      function tr(q) {
        return "translate(" + q[0] + " " + q[1] + ") rotate(" + q[2] + ") scale(" + q[3] + ")";
      }
      for (var f = 0; f < T.totalFrames; f++) {
        s.cards.forEach(function(c, i) {
          var q = c.k[f - c.f0];
          put(C[i].g, "c" + i, q ? { opacity: 1, transform: tr(q) } : { opacity: 0 }, f);
          if (c.tick != null) {
            put(C[i].a, "ca" + i, { opacity: f >= c.tick ? 0 : 1 }, f);
            put(C[i].b, "cb" + i, { opacity: f >= c.tick ? 1 : 0 }, f);
          }
        });
        s.pages.forEach(function(p, i) {
          var q = p.k[f - p.f0];
          put(P[i].g, "p" + i, q ? { opacity: 1, transform: tr(q) } : { opacity: 0 }, f);
          if (p.hole != null) put(P[i].h, "ph" + i, { opacity: f >= p.hole ? 1 : 0 }, f);
          if (p.mark) put(P[i].m, "pm" + i, { height: Math.round(112 * Math.max(0, Math.min(1, (f - p.mark[0]) / (p.mark[1] - p.mark[0])))) }, f);
        });
      }
    });
    return { w: 1080, h: 1920 };
  });
})(window);
