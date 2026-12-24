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
  S.registerProp("ch1_money/rh_tunnel", function(s, k) {
    var t = T(k.body), P = t.P, d = s.side === "l" ? -1 : 1, h = s.h || 300, st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" }, X = function(x) {
      return x * d;
    };
    P("M" + X(0) + ",2 V-150 Q" + X(4) + ",-196 " + X(60) + ",-206 L" + X(120) + "," + -h + " H" + X(700) + " V2 Z", k.vgrad("#B0604C", "#7E4148"), st);
    P("M" + X(-16) + ",2 V-152 Q" + X(-12) + ",-214 " + X(62) + ",-222 L" + X(62) + ",-196 Q" + X(12) + ",-190 " + X(12) + ",-150 V2 Z", "#E2B486", st);
    [-40, -84, -128].forEach(function(y) {
      P("M" + X(-15) + "," + y + " H" + X(11), "none", { stroke: "#8F5A43", "stroke-width": 4 });
    });
    P("M" + X(150) + ",-70 l40,-10 l24,20 l-18,20 l-44,-4 Z", "#6B3640", { opacity: 0.6 });
    P("M" + X(230) + ",-170 l40,-10 l24,20 l-18,20 l-44,-4 Z", "#6B3640", { opacity: 0.6 });
    return { top: -h, noLabel: true, outline: [[X(0), 0], [X(0), -h], [X(700), -h], [X(700), 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
