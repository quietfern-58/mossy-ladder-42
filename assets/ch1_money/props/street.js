(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken;
  S.registerProp("ch1_money/street", function(s, k) {
    var W = 1202, B = k.body, n = +(s.kind || 0), i, O = "#12061A";
    function R(x, y, w, h, f2, o) {
      return el("rect", Object.assign({ x, y, width: w, height: h, fill: f2 }, o || {}), B);
    }
    function P(d, f2, o) {
      return el("path", Object.assign({ d, fill: f2 }, o || {}), B);
    }
    function C(x, y, r, f2, o) {
      return el("circle", Object.assign({ cx: x, cy: y, r, fill: f2 }, o || {}), B);
    }
    R(-W / 2, -1500, W, 1500, k.vgrad("#14071F", "#5A1A55"));
    for (i = 0; i < 9; i++) {
      var hx = -W / 2 + i * 134, hh = 640 + (i * 53 + n * 97) % 7 * 62;
      R(hx, -hh, 128, hh, "#2B0E35", { opacity: 0.85 });
      for (var q = 0; q < 6; q++) if ((q * 3 + i * 5 + n) % 4 === 0) R(hx + 22 + q % 2 * 48, -hh + 50 + q * 60, 24, 30, "#F6C667", { opacity: 0.45 });
    }
    var N = ["#FF4FA3", "#5BD1FF", "#FFD25A", "#B78CFF", "#FF7A59"];
    [-300, 300].forEach(function(cx, a) {
      var c = N[(n * 2 + a) % 5], g = N[(n * 2 + a + 2) % 5], t = (n * 2 + a) % 6, w = 540, h = 560 + (n + a) % 3 * 40;
      R(cx - w / 2, -h, w, h, k.vgrad("#4B1748", "#2C0F33"), { stroke: O, "stroke-width": 8 });
      R(cx - w / 2 - 14, -h - 26, w + 28, 34, "#6A2360", { rx: 6, stroke: O, "stroke-width": 6 });
      for (i = 0; i < 9; i++) P("M" + (cx - 234 + i * 52) + ",-398 h52 v46 a26,24 0 0 1 -52,0 Z", i % 2 ? "#F3E3EE" : c, { stroke: O, "stroke-width": 3 });
      R(cx - 216, -330, 300, 270, mix(c, "#FFF3DD", 0.72), { stroke: O, "stroke-width": 8 });
      R(cx - 216, -330, 300, 270, c, { opacity: 0.2 });
      R(cx + 116, -340, 112, 340, "#2A0C30", { stroke: O, "stroke-width": 8 });
      R(cx + 130, -322, 84, 190, mix(c, "#FFFFFF", 0.45), { opacity: 0.75 });
      C(cx + 208, -118, 7, "#F6C667");
      R(cx - 130, -h + 26, 260, 112, "#1B0822", { rx: 18, stroke: g, "stroke-width": 7 });
      var y = -h + 82, D = { fill: "none", stroke: g, "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round" };
      if (t === 0) P("M" + (cx - 34) + "," + (y - 28) + " l-34,20 14,22 12,-6 v28 h84 v-28 l12,6 14,-22 -34,-20 a34,22 0 0 1 -68,0 Z", "none", D);
      else if (t === 1) P("M" + (cx - 62) + "," + (y + 26) + " h118 a10,10 0 0 0 6,-18 l-46,-14 -26,-22 -14,14 h-38 Z", "none", D);
      else if (t === 2) {
        P("M" + (cx - 44) + "," + (y - 10) + " h88 v40 h-88 Z M" + cx + "," + (y - 10) + " v40", "none", D);
        P("M" + cx + "," + (y - 12) + " q-40,-30 -10,-20 M" + cx + "," + (y - 12) + " q40,-30 10,-20", "none", D);
      } else if (t === 3) {
        P("M" + (cx - 40) + "," + (y - 24) + " h80 l-26,56 h-28 Z", "none", D);
        C(cx, y - 32, 8, g);
      } else if (t === 4) {
        C(cx - 26, y + 4, 24, "none", D);
        C(cx + 34, y + 4, 24, "none", D);
        P("M" + (cx - 2) + "," + y + " q6,-8 12,0", "none", D);
      } else P("M" + (cx - 54) + "," + (y + 28) + " v-50 l28,24 26,-36 26,36 28,-24 v50 Z", "none", D);
      for (i = 0; i < 4; i++) {
        var gx = cx - 186 + i * 70, gh = 60 + (i * 41 + n * 29 + a * 17) % 5 * 22, gc = darken(N[(i + n + a) % 5], 0.3);
        if ((i + n) % 2) R(gx, -62 - gh, 46, gh, gc, { rx: 6, stroke: O, "stroke-width": 4 });
        else {
          P("M" + (gx - 2) + ",-62 v-" + gh + " h50 v" + gh + " Z", gc, { stroke: O, "stroke-width": 4 });
          P("M" + (gx + 11) + "," + (-62 - gh) + " q12,-34 24,0", "none", { stroke: "#F3E3EE", "stroke-width": 5 });
        }
      }
      P("M" + (cx - 216) + ",20 h300 l60,330 h-420 Z", c, { opacity: 0.13 });
      R(cx - 130, 34, 260, 12, g, { opacity: 0.35, rx: 6 });
      R(cx - 96, 62, 190, 8, g, { opacity: 0.2, rx: 4 });
    });
    var f = R(-W / 2, 0, W, 1100, k.vgrad("#46183F", "#150719"));
    B.insertBefore(f, B.firstChild);
    R(-W / 2, -4, W, 10, "#A24A8C");
    R(-W / 2, 150, W, 6, "#7A2F6C", { opacity: 0.55 });
    for (i = 0; i < 4; i++) R(-W / 2 + 60 + i * 300, 300, 150, 16, "#F6C667", { opacity: 0.35, rx: 4 });
    return { top: -1500, outline: [[-W / 2, 0], [-W / 2, -1500], [W / 2, -1500], [W / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
