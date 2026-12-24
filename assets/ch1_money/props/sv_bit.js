(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#1B2233", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  S.registerProp("ch1_money/sv_bit", function(s, k) {
    var G = el("g", {}, k.body), t = T(G), R = t.R, P = t.P, C = t.C, i, K = s.kind, B = null, st = { stroke: OL, "stroke-width": 5, "stroke-linejoin": "round" };
    if (K === "cookie") {
      C(0, 0, 25, "#D9A05B", st);
      [[-9, -8], [8, -11], [11, 6], [-5, 9], [-15, 3]].forEach(function(q) {
        C(q[0], q[1], 4.5, "#5B3218");
      });
      B = [50, 50];
    } else if (K === "half") {
      var m = s.right ? 1 : -1;
      P("M0,-25 A25,25 0 0 " + (s.right ? 1 : 0) + " 0,25 l" + 5 * m + ",-9 l" + -6 * m + ",-9 l" + 6 * m + ",-10 l" + -5 * m + ",-9 Z", "#D9A05B", st);
      C(10 * m, -7, 4.5, "#5B3218");
      C(12 * m, 8, 4.5, "#5B3218");
      B = [40, 50];
    } else if (K === "cracker") {
      R(-22, -22, 44, 44, "#EBD9A8", Object.assign({ rx: 5 }, st));
      for (i = 0; i < 9; i++) C(-12 + i % 3 * 12, -12 + Math.floor(i / 3) * 12, 2.5, "#A98C4E");
      B = [44, 44];
    } else if (K === "slice") {
      P("M-34,-22 Q0,-38 34,-22 L0,38 Z", "#F4C04A", st);
      P("M-38,-20 Q0,-42 38,-20 L34,-10 Q0,-30 -34,-10 Z", "#C97F3A", st);
      C(-8, -4, 8, "#D8442F");
      C(10, 2, 7, "#D8442F");
      C(0, 18, 6, "#D8442F");
      B = [76, 76];
    } else if (K === "pizza") {
      C(0, 0, 74, "#C97F3A", st);
      C(0, 0, 60, "#F4C04A");
      for (i = 0; i < 8; i++) C(Math.cos(i * 2.4) * (18 + i * 4.5), Math.sin(i * 2.4) * (18 + i * 4.5), 9, "#D8442F");
      B = [148, 148];
    } else if (K === "ball") {
      C(0, 0, 20, "#F2B33D", st);
      P("M-19,-4 Q0,10 19,-4", "none", { stroke: "#FFFFFF", "stroke-width": 6 });
      B = [40, 40];
    } else if (K === "hammer") {
      G.setAttribute("transform", "rotate(" + (s.turn || 0) + ")");
      R(-7, -20, 14, 120, "#B2763B", st);
      R(-38, -52, 76, 36, "#8B94A8", Object.assign({ rx: 6 }, st));
      B = [80, 150];
    } else if (K === "lid") {
      R(-215, -20, 430, 40, "#D79C5C", Object.assign({ rx: 5 }, st));
      for (i = 0; i < 5; i++) C(-180 + i * 90, 0, 8, "#C9CED8", { stroke: OL, "stroke-width": 4 });
      B = [430, 40];
    } else if (K === "ejar") {
      P("M-50,-46 Q-55,-60 -34,-64 H34 Q55,-60 50,-46 V60 Q50,72 36,72 H-36 Q-50,72 -50,60 Z", "#CFE6F2", { opacity: 0.45 });
      if (s.level) {
        var cid = "svj" + Math.round(s.level[1][0] * 1e3), cp = el("clipPath", { id: cid }, G);
        el("path", { d: "M-42,-46 Q-46,-54 -34,-56 H34 Q46,-54 42,-46 V60 Q42,64 36,64 H-36 Q-42,64 -42,60 Z" }, cp);
        var ci = el("g", {}, el("g", { "clip-path": "url(#" + cid + ")" }, G)), cl = el("g", {}, ci);
        for (i = 0; i < 16; i++) T(cl).R(-120, i * 9.8 + 1, 240, 7.8, "#F2B33D", { rx: 3, stroke: "#A97A22", "stroke-width": 1.5 });
        later(function(tl) {
          steps(tl, ci, s.spin || [[0, 0]], function(q) {
            return { rotation: -q[1], svgOrigin: "0 0" };
          });
          steps(tl, cl, s.level, function(q) {
            return { y: 64 - 98 * q[1] };
          });
        });
      }
      P("M-50,-46 Q-55,-60 -34,-64 H34 Q55,-60 50,-46 V60 Q50,72 36,72 H-36 Q-50,72 -50,60 Z", "none", { stroke: "#F4FAFF", "stroke-width": 7, "stroke-linejoin": "round" });
      R(-40, -76, 80, 14, "#DCE6F5", Object.assign({ rx: 6 }, st));
      P("M-34,-30 V44", "none", { stroke: "#FFFFFF", "stroke-width": 7, "stroke-linecap": "round", opacity: 0.8 });
      B = [110, 150];
    } else if (K === "hat") {
      P("M-26,0 L4,-62 L28,0 Z", "#FF4FA3", st);
      P("M-16,-20 L18,-24 M-6,-42 L12,-44", "none", { stroke: "#FFE066", "stroke-width": 8 });
      C(4, -64, 9, "#FFE066", st);
      B = [54, 72];
    } else if (K === "stool") {
      P("M-34,-118 L-48,0 M34,-118 L48,0 M-42,-46 H42", "none", { stroke: OL, "stroke-width": 18, "stroke-linecap": "round" });
      P("M-34,-118 L-48,0 M34,-118 L48,0 M-42,-46 H42", "none", { stroke: "#C98A4B", "stroke-width": 9, "stroke-linecap": "round" });
      R(-58, -134, 116, 22, "#D79C5C", Object.assign({ rx: 8 }, st));
      B = [116, 134];
    } else if (K === "ladder") {
      P("M-34,0 L-20,-320 M34,0 L20,-320", "none", { stroke: OL, "stroke-width": 17, "stroke-linecap": "round" });
      for (i = 0; i < 6; i++) {
        R(-32 + i * 2, -50 - i * 50, 64 - i * 4, 11, "#E8C789", { stroke: OL, "stroke-width": 4 });
      }
      P("M-34,0 L-20,-320 M34,0 L20,-320", "none", { stroke: "#E8C789", "stroke-width": 9, "stroke-linecap": "round" });
      B = [70, 320];
    } else if (K === "tv") {
      P("M-20,-128 L-52,-176 M20,-128 L48,-180", "none", { stroke: OL, "stroke-width": 7, "stroke-linecap": "round" });
      R(-104, -130, 208, 122, "#39414F", Object.assign({ rx: 14 }, st));
      R(-88, -116, 144, 94, "#6FE0F2", { rx: 10, stroke: OL, "stroke-width": 4 });
      C(80, -92, 9, "#F2B33D");
      C(80, -62, 9, "#E2413B");
      R(-80, -10, 30, 10, OL);
      R(50, -10, 30, 10, OL);
      B = [208, 180];
    } else if (K === "pony") {
      R(-80, -26, 160, 14, "#D79C5C", st);
      C(-56, -12, 15, "#E2413B", st);
      C(56, -12, 15, "#E2413B", st);
      P("M-60,-26 V-84 H-40 V-26 Z M36,-26 V-84 H56 V-26 Z", "#F3EAD6", st);
      P("M-66,-138 Q-10,-124 34,-140 L52,-198 L64,-216 L74,-196 L108,-172 L100,-152 L74,-156 L62,-84 H-66 Q-76,-112 -66,-138 Z", "#F3EAD6", st);
      P("M52,-206 Q26,-180 30,-138 L46,-140 Q44,-176 62,-196 Z", "#B06BE8", st);
      P("M-66,-134 q-34,8 -30,54 q18,-10 26,-26 Z", "#B06BE8", st);
      C(78, -180, 5, OL);
      P("M-26,-136 q22,10 42,-2 v26 h-42 Z", "#E2413B", st);
      B = [190, 216];
    } else if (K === "boxes") {
      for (i = 0; i < (s.n || 3); i++) {
        R(-76 + i * 13 % 20, -34 * (i + 1), 146, 32, i % 2 ? "#F3EAD6" : "#E7D3AE", st);
        R(-26 + i * 13 % 20, -34 * (i + 1) + 9, 46, 13, "#D8442F");
      }
      B = [160, 34 * (s.n || 3)];
    } else if (K === "balloons") {
      [["#E2413B", -44, -300], ["#F2B33D", 46, -326], ["#6FE0F2", 4, -390]].forEach(function(q) {
        P("M0,0 Q" + q[1] * 0.2 + ",-120 " + q[1] + "," + (q[2] + 48), "none", { stroke: "#F3EAD6", "stroke-width": 4 });
        el("ellipse", { cx: q[1], cy: q[2], rx: 42, ry: 50, fill: q[0], stroke: OL, "stroke-width": 5 }, G);
        P("M" + (q[1] - 18) + "," + (q[2] - 20) + " q6,-14 18,-14", "none", { stroke: "#FFFFFF", "stroke-width": 6, "stroke-linecap": "round", opacity: 0.8 });
      });
      B = [180, 440];
    } else if (K === "funjar") {
      P("M-46,-78 Q-48,-90 -34,-92 H34 Q48,-90 46,-78 V-12 Q46,0 32,0 H-32 Q-46,0 -46,-12 Z", "#E6F4FA", { opacity: 0.55 });
      for (i = 0; i < 7; i++) C(-26 + i * 26 % 78 - (i > 2 ? 13 : 0) + (i > 5 ? 26 : 0), -18 - Math.floor(i / 3) * 22, 15, i % 3 ? "#D9A05B" : "#F2B33D", { stroke: OL, "stroke-width": 3 });
      P("M-46,-78 Q-48,-90 -34,-92 H34 Q48,-90 46,-78 V-12 Q46,0 32,0 H-32 Q-46,0 -46,-12 Z", "none", { stroke: "#F4FAFF", "stroke-width": 6 });
      R(-36, -44, 72, 30, "#FF4FA3", Object.assign({ rx: 6 }, st));
      t.X(0, -21, 24, "#FFFFFF", "FUN");
      B = [92, 100];
    }
    if (s.spin) later(function(tl) {
      steps(tl, G, s.spin, function(q) {
        return { rotation: q[1], svgOrigin: "0 0" };
      });
    });
    var c = /stool|ladder|tv|pony|boxes|balloons|funjar|hat/.test(K) ? 0 : B[1] / 2;
    return { top: c - B[1], w: B[0], h: B[1], noLabel: true, outline: [[-B[0] / 2, c], [-B[0] / 2, c - B[1]], [B[0] / 2, c - B[1]], [B[0] / 2, c]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
