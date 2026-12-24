(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#170A1E";
  function turned(B, w, h, rot) {
    if (!rot) return el("g", {}, B);
    var a = rot * Math.PI / 180, H = (w * Math.abs(Math.sin(a)) + h * Math.abs(Math.cos(a))) / 2;
    return el("g", { transform: "translate(0," + -H + ") rotate(" + rot + ") translate(0," + h / 2 + ")" }, B);
  }
  function tools(G) {
    return { R: function(x, y, w, h, f, o) {
      return el("rect", Object.assign({ x, y, width: w, height: h, fill: f }, o || {}), G);
    }, P: function(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), G);
    }, C: function(x, y, r, f, o) {
      return el("circle", Object.assign({ cx: x, cy: y, r, fill: f }, o || {}), G);
    } };
  }
  function box(w, h, rot) {
    var t = rot && Math.abs(Math.sin(rot * Math.PI / 180)) > 0.7, W = t ? h : w, H = t ? w : h;
    return { top: -H, w: W, h: H, outline: [[-W / 2, 0], [-W / 2, -H], [W / 2, -H], [W / 2, 0]] };
  }
  S.registerProp("ch1_money/ap_rentdoor", function(s, k) {
    var t = tools(k.body), R = t.R, P = t.P, C = t.C, st = { stroke: "#1C100A", "stroke-width": 6, "stroke-linejoin": "round" };
    if (s.state === "open") {
      k.noshard(P("M-70,-4 H70 L170,120 H-150 Z", "#FFD98A", { opacity: 0.4 }));
      k.noshard(el("ellipse", { cx: 0, cy: -160, rx: 240, ry: 280, fill: k.grad("r", [[0, "#FFD98A", 0.4], [1, "#FFD98A", 0]]) }, k.body));
    }
    R(-88, -350, 176, 350, "#4B3A2C", st);
    R(-88, -350, 14, 350, "#6A5442");
    if (s.state === "open") {
      R(-70, -332, 140, 332, k.vgrad("#FFF0C4", "#F2B45A"));
      R(-48, -250, 44, 56, "#B4632E", { stroke: "#7A3C16", "stroke-width": 5 });
      R(16, -96, 44, 96, "#C98440", { rx: 6 });
      P("M22,-150 l10,-34 h20 l10,34 Z", "#FFF8E0");
      R(34, -150, 7, 54, "#8A5426");
      P("M70,-332 L128,-312 V16 L70,0 Z", "#B9A58C", st);
      R(100, -166, 9, 34, "#E3B54A", { stroke: "#1C100A", "stroke-width": 3 });
    } else {
      R(-70, -332, 140, 332, "#B9A58C", st);
      R(-62, -326, 12, 320, "#D8C7AE", { opacity: 0.6 });
      R(-52, -120, 104, 96, "#A48F76", { stroke: "#7F6C57", "stroke-width": 4 });
      R(-60, -304, 120, 54, "#F7F1E4", { rx: 6, stroke: "#1C100A", "stroke-width": 5 });
      el("text", { x: 0, y: -264, "text-anchor": "middle", "font-size": 41, "font-weight": 900, "font-family": "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", fill: "#1C100A" }, k.body).textContent = "RENT";
      R(-44, -240, 88, 32, "#E3B54A", { rx: 6, stroke: "#1C100A", "stroke-width": 5 });
      R(-30, -228, 60, 9, "#1C100A", { rx: 4 });
      C(50, -166, 9, "#E3B54A", { stroke: "#1C100A", "stroke-width": 4 });
    }
    return { top: -350, w: 176, h: 350, noLabel: true, outline: [[-88, 0], [-88, -350], [88, -350], [88, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
