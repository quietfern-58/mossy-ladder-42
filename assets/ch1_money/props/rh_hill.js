(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#24121C", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif";
  function T(G) {
    return { R: function(x, y, w, h, f, o) {
      return el("rect", Object.assign({ x, y, width: w, height: h, fill: f }, o || {}), G);
    }, P: function(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), G);
    }, C: function(x, y, r, f, o) {
      return el("circle", Object.assign({ cx: x, cy: y, r, fill: f }, o || {}), G);
    }, X: function(x, y, s, f, t) {
      el("text", { x, y, "text-anchor": "middle", "font-size": s, "font-weight": 900, "font-family": FONT, fill: f }, G).textContent = t;
    } };
  }
  function box(w, h) {
    return { top: -h, w, h, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  }
  function wheel(t, x, y, r, ph) {
    t.C(x, y, r, "none", { stroke: "#1B1420", "stroke-width": r * 0.2 });
    t.C(x, y, r * 0.86, "none", { stroke: "#C9CED8", "stroke-width": r * 0.09 });
    for (var i = 0; i < 4; i++) {
      var a = (i * 45 + (ph ? 22.5 : 0)) * Math.PI / 180, c = Math.cos(a) * r * 0.86, s = Math.sin(a) * r * 0.86;
      t.P("M" + (x - c) + "," + (y - s) + " L" + (x + c) + "," + (y + s), "none", { stroke: "#E6E9F0", "stroke-width": Math.max(2, r * 0.06) });
    }
    t.C(x, y, r * 0.14, "#E0A93B", { stroke: "#1B1420", "stroke-width": 2 });
  }
  S.registerProp("ch1_money/rh_hill", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, C = t.C, L = s.levels || [340, 680, 1020, 1360], n = L.length, i, j, st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" };
    var top = L[n - 1];
    R(-900, 0, 1800, 500, k.vgrad("#5A3346", "#2C1826"));
    R(-900, 0, 1800, 34, "#5B4A5E", st);
    R(-900, 0, 1800, 8, "#7D6A80");
    P("M-760,0 L-745," + (-top + 140) + " Q-700," + -top + " -560," + -top + " H470 Q610," + -top + " 660," + (-top + 170) + " L760,0 Z", k.vgrad("#A85A4A", "#4E2A3C"), st);
    for (i = 0; i < n; i++) {
      var y = -L[i], low = i ? -L[i - 1] : 0;
      if (i < n) {
        for (j = 0; j < 9; j++) {
          var bx = -640 + (j * 163 + i * 71) % 1240, by = y + 80 + (j * 47 + i * 29) % 150;
          P("M" + bx + "," + by + " l46,-9 l28,20 l-20,24 l-50,-6 Z", "#7E4148", { opacity: 0.55 });
        }
        R(-745, y + 40, 1490, 26, "#3A1C2A", { opacity: 0.35 });
      }
      if (s.stairs && s.stairs[i]) {
        var a = s.stairs[i][0], b = s.stairs[i][1], m = 9;
        for (j = 0; j < m; j++) {
          var x0 = a + (b - a) * j / m, h = (low - y) * (j + 1) / m, sw = Math.abs(b - a) / m + 1;
          R(Math.min(x0, x0 + (b - a) / m), low - h, sw, h, j % 2 ? "#D9A06A" : "#CE935E", { stroke: "#6E3B34", "stroke-width": 3 });
        }
      }
    }
    for (i = 0; i < n; i++) {
      var yy = -L[i], last = i === n - 1;
      if (last) {
        R(-560, yy, 1050, 34, "#C98A4E", st);
        for (j = 0; j < 14; j++) R(-560 + j * 75, yy + 3, 4, 28, "#8F5A33");
      } else {
        R(-752, yy, 1504, 38, "#5B4A5E", st);
        R(-752, yy, 1504, 9, "#7D6A80");
        for (j = 0; j < 12; j++) R(-700 + j * 125, yy + 18, 62, 7, "#F3D27C");
      }
    }
    P("M-540,0 V-230 Q-540,-292 -480,-292 H-110 Q-50,-292 -50,-230 V0 Z", "#1B1018", st);
    R(-520, -14, 450, 14, "#5B4A5E");
    C(-300, -262, 60, "#FF5A4E", { opacity: 0.22 });
    R(-306, -290, 12, 20, "#3A2430");
    P("M-326,-262 h52 l-10,-16 h-32 Z", "#D8433F");
    return { top: -top, noLabel: true, outline: [[-745, 300], [-745, -top], [650, -top], [745, 300]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
