(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#0B1626", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
  function T(G) {
    return { R: function(x, y, w, h, f, o) {
      return el("rect", Object.assign({ x, y, width: w, height: h, fill: f }, o || {}), G);
    }, P: function(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), G);
    }, C: function(x, y, r, f, o) {
      return el("circle", Object.assign({ cx: x, cy: y, r, fill: f }, o || {}), G);
    }, X: function(x, y, s, f, t, o) {
      el("text", Object.assign({ x, y, "text-anchor": "middle", "font-size": s, "font-weight": 900, "font-family": FONT, fill: f }, o || {}), G).textContent = t;
    } };
  }
  function box(w, h) {
    return { top: -h, w, h, noLabel: true, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  }
  function later(f) {
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (tl) f(tl);
    });
  }
  function steps(tl, e, keys, f) {
    tl.set(e, f(keys[0]), 0);
    for (var n = 1; n < keys.length; n++) {
      var a = keys[n - 1], b = keys[n];
      if (b[0] - a[0] > 0) tl.fromTo(e, f(a), Object.assign({ duration: b[0] - a[0], ease: "none", immediateRender: false }, f(b)), a[0]);
    }
  }
  function show(e, t0, t1) {
    e.style.opacity = t0 > 0 ? "0" : "1";
    later(function(tl) {
      tl.set(e, { opacity: t0 > 0 ? 0 : 1 }, 0);
      if (t0 > 0) tl.set(e, { opacity: 1 }, t0);
      if (t1) tl.set(e, { opacity: 0 }, t1);
    });
  }
  function rnd(i, k) {
    var v = Math.sin(i * 127.1 + (k || 1) * 311.7) * 43758.5453;
    return v - Math.floor(v);
  }
  function ss(u) {
    u = Math.max(0, Math.min(1, u));
    return u * u * (3 - 2 * u);
  }
  function env(G, w, h, tone, stamp) {
    var t = T(G), a = tone === "paid" ? "#E8FBEF" : "#FBF7EE", c = tone === "paid" ? "#1F9D57" : "#E0322F";
    t.R(-w / 2, -h / 2, w, h, a, { rx: 4, stroke: OL, "stroke-width": 3.5 });
    t.P("M" + (-w / 2 + 3) + "," + (-h / 2 + 3) + " L0," + h * 0.08 + " L" + (w / 2 - 3) + "," + (-h / 2 + 3), "none", { stroke: "#AEB6C6", "stroke-width": 3, "stroke-linejoin": "round" });
    if (stamp) {
      var g = el("g", { transform: "translate(0," + h * 0.17 + ") rotate(-7)" }, G), q = T(g), f = h * 0.4;
      q.R(-w * 0.36, -f * 0.62, w * 0.72, f * 1.2, c, { rx: 4 });
      q.X(0, f * 0.3, f * 0.92, "#FFFFFF", stamp);
      return g;
    }
  }
  var ST = { stroke: OL, "stroke-width": 5, "stroke-linejoin": "round" };
  function so(o) {
    return Object.assign({}, ST, o || {});
  }
  S.registerProp("ch1_money/sl_sea", function(s, k) {
    var OUT = el("g", {}, k.body);
    if (s.shore) {
      var ci = "sls" + Math.round(s.shore[4]), u = s.shore[5], d = s.shore[6], cr = el("path", { d: "M60," + -u + " Q-10," + (-u + 160) + " 40," + (-u + 330) + " Q-50,-80 0,60 Q-40," + d * 0.5 + " 30," + d + " H-3600 V" + (-u - 200) + " H60 Z" }, el("clipPath", { id: ci }, k.body));
      OUT.setAttribute("clip-path", "url(#" + ci + ")");
      later(function(tl) {
        tl.set(cr, { x: s.shore[2] - 27, y: s.shore[4] }, 0);
        tl.fromTo(cr, { x: s.shore[2] - 27, y: s.shore[4] }, { x: s.shore[3] - 27, y: s.shore[4], duration: s.shore[1] - s.shore[0], ease: "power2.out", immediateRender: false }, s.shore[0]);
      });
    }
    var g = el("g", {}, OUT), w = "", x, front = s.part === "front", h = s.h;
    for (x = -1500; x < 1700; x += 160) w += " q40,-20 80,0 t80,0";
    T(g).P("M-1500,0" + w + " V" + h + " H-1500 Z", front ? s.c[0] : k.vgrad(s.c[0], s.c[1]), {});
    T(g).P("M-1500,0" + w, "none", { stroke: "#FFFFFF", "stroke-width": 7, opacity: 0.85 });
    if (!front) for (var i = 0; i < 26; i++) T(g).P("M" + (-1500 + rnd(i, 2) * 3200) + "," + (90 + rnd(i, 3) * (h - 110)) + " q24,-14 48,0 t48,0", "none", { stroke: "#FFFFFF", "stroke-width": 5, opacity: 0.35, "stroke-linecap": "round" });
    later(function(tl) {
      var d2 = 160 / s.speed;
      for (var u2 = 0; u2 < 38; u2 += d2) tl.fromTo(g, { x: 0 }, { x: -160, duration: d2, ease: "none", immediateRender: false }, u2);
    });
    return { top: -20, noLabel: true, outline: [[-1400, h], [-1400, -10], [1400, -10], [1400, h]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
