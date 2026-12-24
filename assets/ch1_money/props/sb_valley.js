(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#1C2A4A", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  function H(x) {
    var a = Math.max(0, Math.min(1, (Math.abs(x) - 120) / 520));
    return 520 * a * a * (3 - 2 * a);
  }
  S.registerProp("ch1_money/sb_valley", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, C = t.C, i, x, d;
    if (s.part === "back") {
      R(-1900, -2600, 5100, 2600, k.vgrad("#8FC4F2", "#F2F8FF"));
      C(-250, -1330, 90, "#FFF6D2");
      C(-250, -1330, 150, "#FFF6D2", { opacity: 0.4 });
      [[-1250, 700], [-820, 560], [-420, 640], [40, 780], [470, 600], [1100, 760], [1700, 640], [2400, 760]].forEach(function(m, i2) {
        P("M" + (m[0] - 460) + ",0 L" + m[0] + "," + (-m[1] - 380) + " L" + (m[0] + 460) + ",0 Z", i2 % 2 ? "#B9D3EE" : "#A8C6E8");
        P("M" + (m[0] - 96) + "," + (-m[1] - 240) + " L" + m[0] + "," + (-m[1] - 380) + " L" + (m[0] + 96) + "," + (-m[1] - 240) + " l-40,-20 l-30,30 l-30,-34 l-36,30 Z", "#FFFFFF");
      });
      for (i = 0; i < 9; i++) {
        x = -760 + i * 360;
        P("M" + x + ",-1500 q24,-60 90,-48 q40,-60 110,-14 q80,-24 100,48 q40,4 40,14 Z", "#FFFFFF", { opacity: 0.85, transform: "translate(0," + (i * 97 % 260 - 130) + ")" });
      }
    } else {
      d = "M-1900,1300 V-520 H-640";
      for (i = 1; i <= 64; i++) {
        x = -640 + i * 20;
        d += " L" + x + "," + -H(x);
      }
      d += " H3200 V1300 Z";
      P(d, k.vgrad("#FFFFFF", "#9DB9E6"), { stroke: OL, "stroke-width": 7, "stroke-linejoin": "round" });
      for (i = 0; i < 46; i++) {
        x = -1700 + i * 271 % 4700;
        var y = -H(x) + 60 + i * 83 % 460;
        el("ellipse", { cx: x, cy: y, rx: 46 + i % 3 * 16, ry: 9, fill: "#C3D6F2", opacity: 0.8 }, k.body);
      }
    }
    return { top: -1400, noLabel: true, outline: [[-1900, 1300], [-1900, -1400], [3200, -1400], [3200, 1300]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
