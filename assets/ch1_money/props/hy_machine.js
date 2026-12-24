(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#0B0D1C", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  S.registerProp("ch1_money/hy_machine", function(s, k) {
    var G = el("g", {}, k.body), gp = s.gape, bd = s.bodyKeys, W = 210, TOP = -720, LIP = -46, i;
    var st = { stroke: OL, "stroke-width": 7, "stroke-linejoin": "round" };
    var ang = function(q) {
      return { rotation: q[1], svgOrigin: W + " " + LIP };
    }, bod = function(q) {
      return { x: q[1], y: q[2], scaleX: q[3], scaleY: q[4], rotation: q[5], svgOrigin: "0 0" };
    };
    if (s.part === "back") {
      var th = function(q) {
        var a2 = q[1] * PI / 180, x = W - 2 * W * Math.cos(a2), y = LIP - 2 * W * Math.sin(a2);
        return "M" + (-W + 6) + "," + (LIP + 10) + " L" + (x + 8) + "," + (y - 20) + " L" + (W - 6) + "," + (LIP - 40) + " L" + (W - 6) + "," + (LIP + 10) + " Z";
      }, p = T(G).P(th(gp[0]), "#3A0612", { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" });
      var tg = T(G).P("M-150," + (LIP + 8) + " Q-60," + (LIP - 34) + " 60," + (LIP - 16) + " L190," + LIP + " V" + (LIP + 12) + " H-150 Z", "#E2413B", { stroke: OL, "stroke-width": 5 });
      later(function(tl) {
        steps(tl, p, gp, function(q) {
          return { attr: { d: th(q) } };
        });
        steps(tl, G, bd, bod);
      });
      return { top: TOP, w: 420, h: 720, noLabel: true, outline: [[-W, 0], [-W, TOP], [W, TOP], [W, 0]] };
    }
    var U2 = el("g", {}, G), u = T(U2), L = T(G), teeth = function(t, y, d) {
      for (var n = 0; n < 9; n++) t.P("M" + (-W + 4 + n * 45) + "," + y + " h42 l-21," + d * (n % 2 ? 34 : 42) + " Z", "#FFF8EA", { stroke: OL, "stroke-width": 5, "stroke-linejoin": "round" });
    };
    var tu = el("g", {}, U2);
    teeth(T(tu), LIP - 4, 1);
    var tl2 = el("g", {}, G);
    teeth(T(tl2), LIP + 4, -1);
    G.insertBefore(tl2, U2);
    L.R(-W, LIP, 2 * W, -LIP, "#C22F6E", st);
    L.R(-W, LIP, 2 * W, 12, "#FF7DB9");
    var cover = u.R(-W + 4, LIP - 44, 2 * W - 8, 44, "#E84A96");
    u.P("M" + -W + "," + LIP + " V" + (TOP + 60) + " Q" + -W + "," + TOP + " " + (-W + 60) + "," + TOP + " H" + (W - 60) + " Q" + W + "," + TOP + " " + W + "," + (TOP + 60) + " V" + LIP + " Z", k.vgrad("#FF5CA8", "#B32A6E"), st);
    u.R(-W + 24, TOP + 26, 2 * W - 48, 150, "#1A1030", Object.assign({ rx: 22 }, st));
    for (i = 0; i < 26; i++) {
      var a = i / 26 * 2 * (364 + 122), bx, by;
      if (a < 364) {
        bx = -182 + a;
        by = TOP + 38;
      } else if (a < 486) {
        bx = 182;
        by = TOP + 38 + a - 364;
      } else if (a < 850) {
        bx = 182 - (a - 486);
        by = TOP + 164;
      } else {
        bx = -182;
        by = TOP + 164 - (a - 850);
      }
      u.C(bx, by, 6, i % 2 ? "#FFE066" : "#FFFFFF");
    }
    ["H", "Y", "P", "E"].forEach(function(c, n) {
      var x = -129 + n * 86, off = el("g", {}, U2), g;
      T(off).X(x, TOP + 136, 100, "#3A2A55", c);
      [["#FFE066", 0, s.flip], ["#FF4B4B", s.flip, s.out[n]]].concat(n === 3 && s.wink ? s.wink.map(function(w) {
        return ["#FF4B4B", w[0], w[1]];
      }) : []).forEach(function(q, m) {
        g = el("g", {}, U2);
        T(g).X(x, TOP + 136, 100, q[0], c, { stroke: q[0], "stroke-width": 3 });
        if (m === 0 && s.on > 0) {
          show(g, s.on, q[2]);
        } else show(g, q[1], q[2]);
      });
    });
    var eye = function(cx) {
      var g = el("g", {}, U2), t = T(g), lid, pu;
      t.C(cx, TOP + 268, 52, "#FFFDF3", st);
      pu = el("g", {}, g);
      T(pu).C(cx, TOP + 270, 20, OL);
      T(pu).C(cx - 7, TOP + 262, 6, "#FFFFFF");
      var rd = el("g", {}, g);
      T(rd).C(cx, TOP + 268, 48, "#FFD23A");
      T(rd).P("M" + cx + "," + (TOP + 230) + " q16,38 0,76 q-16,-38 0,-76 Z", "#8A0E1E");
      T(rd).P("M" + (cx - 62) + "," + (TOP + (cx < 0 ? 200 : 236)) + " L" + (cx + 62) + "," + (TOP + (cx < 0 ? 236 : 200)) + " v-26 h-124 Z", "#7A1748", st);
      show(rd, s.flip);
      lid = el("g", {}, g);
      T(lid).C(cx, TOP + 268, 52, "#8E2359", st);
      T(lid).P("M" + (cx - 44) + "," + (TOP + 280) + " q44,24 88,0", "none", { stroke: OL, "stroke-width": 8, "stroke-linecap": "round" });
      show(lid, s.out[3]);
      (s.happy || []).forEach(function(h) {
        var hp = el("g", {}, g);
        T(hp).C(cx, TOP + 268, 52, "#FF7DB9", st);
        T(hp).P("M" + (cx - 34) + "," + (TOP + 282) + " q34,-46 68,0", "none", { stroke: OL, "stroke-width": 11, "stroke-linecap": "round" });
        show(hp, h[0], h[1]);
      });
    };
    eye(-92);
    eye(92);
    u.R(-W + 20, TOP + 358, 96, 128, "#C9CED8", Object.assign({ rx: 12 }, st));
    u.R(-W + 60, TOP + 380, 16, 74, OL, { rx: 8 });
    u.R(-W + 140, TOP + 368, 220, 110, "#1A1030", Object.assign({ rx: 16 }, st));
    u.C(-W + 200, TOP + 423, 32, "#F2B33D", st);
    u.C(-W + 200, TOP + 423, 18, "#FFE08A");
    u.P("M" + (-W + 252) + "," + (TOP + 423) + " h60 m-20,-20 l20,20 l-20,20", "none", { stroke: "#7CF2B0", "stroke-width": 13, "stroke-linecap": "round", "stroke-linejoin": "round" });
    u.R(-W - 14, TOP + 540, 130, 62, "#7A1748", Object.assign({ rx: 12 }, st));
    u.R(-W - 2, TOP + 552, 106, 38, OL, { rx: 8 });
    for (i = 0; i < 6; i++) u.R(-60 + i * 42, TOP + 552, 22, 40, i % 2 ? "#FFE066" : "#FF8FC4", { rx: 8, stroke: OL, "stroke-width": 4 });
    later(function(tl) {
      steps(tl, U2, gp, ang);
      steps(tl, G, bd, bod);
    });
    return { top: TOP, w: 420, h: 720, noLabel: true, outline: [[-W, 0], [-W, TOP], [W, TOP], [W, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
