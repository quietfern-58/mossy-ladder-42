(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#0B0F24", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif";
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
  S.registerProp("ch1_money/dw_gate", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, C = t.C, i, st = { stroke: OL, "stroke-width": 8, "stroke-linejoin": "round" };
    if (s.part === "top") {
      R(-182, -920, 364, 462, k.vgrad("#5B63B8", "#343B86"), st);
      for (i = 0; i < 5; i++) R(-182 + i * 81, -964, 44, 50, "#5B63B8", st);
      for (i = 0; i < 12; i++) {
        var bx = -160 + i * 97 % 300, by = -890 + i * 71 % 400;
        R(bx, by, 40, 18, "#7780D2", { opacity: 0.45, rx: 3 });
      }
      R(-160, -896, 320, 148, "#141A44", { rx: 14, stroke: "#F2B33D", "stroke-width": 7 });
      t.X(0, -784, 112, "#FFD35A", "2027");
      for (i = 0; i < 11; i++) {
        C(-150 + i * 30, -896, 7, "#FFF3C4");
        C(-150 + i * 30, -748, 7, "#FFF3C4");
      }
      R(-160, -680, 320, 104, "#0B0F24", { rx: 12, stroke: "#7780D2", "stroke-width": 7 });
      R(-182, -478, 364, 22, "#7780D2", st);
    } else {
      R(-170, -470, 340, 470, k.vgrad("#FFE9A8", "#FFF8E0"));
      k.noshard(el("ellipse", { cx: -150, cy: -30, rx: 330, ry: 70, fill: k.grad("r", [[0, "#FFE9A8", 0.75], [1, "#FFE9A8", 0]]) }, k.body));
      R(150, -470, 32, 470, "#343B86", st);
      for (i = 0; i < 5; i++) R(150, -90 - i * 92, 32, 6, "#7780D2");
      R(-182, -470, 18, 470, "#343B86", { stroke: OL, "stroke-width": 6 });
    }
    return { top: -964, noLabel: true, outline: [[-182, 0], [-182, -964], [182, -964], [182, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
