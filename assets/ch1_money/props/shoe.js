(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken;
  S.registerProp("ch1_money/shoe", function(s, k) {
    var w = +(s.w || 460), u = w / 460, c = s.color || "#5BD1FF", O = "#12061A", g, i;
    k.shadow(w);
    g = el("g", { transform: "scale(" + u + ")" }, k.body);
    function P(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), g);
    }
    P("M-226,-52 L-226,-250 Q-206,-296 -160,-286 Q-120,-240 -66,-292 L-22,-318 L18,-282 L96,-168 Q200,-150 226,-96 L228,-52 Z", c, { stroke: O, "stroke-width": 9, "stroke-linejoin": "round" });
    P("M-226,-52 L-226,-150 Q-140,-130 -110,-52 Z", darken(c, 0.35));
    P("M110,-52 Q120,-140 186,-140 Q224,-120 226,-52 Z", mix(c, "#ffffff", 0.55));
    P("M-80,-96 Q0,-70 90,-150 Q20,-128 -80,-140 Z", "#FFFFFF", { opacity: 0.9 });
    for (i = 0; i < 4; i++) el("line", { x1: -14 + i * 25, y1: -288 + i * 34, x2: -52 + i * 27, y2: -246 + i * 30, stroke: "#FFFFFF", "stroke-width": 11, "stroke-linecap": "round" }, g);
    P("M-238,-58 H238 Q248,-6 210,0 H-222 Q-246,-8 -238,-58 Z", "#FFFFFF", { stroke: O, "stroke-width": 9, "stroke-linejoin": "round" });
    el("rect", { x: -228, y: -26, width: 456, height: 9, fill: "#FF4FA3" }, g);
    P("M-196,-392 h112 l22,34 -22,34 h-112 Z", "#FFD25A", { stroke: O, "stroke-width": 6 });
    el("line", { x1: -140, y1: -324, x2: -150, y2: -284, stroke: "#F3E3EE", "stroke-width": 5 }, g);
    el("text", { x: -140, y: -344, "text-anchor": "middle", "font-size": 40, "font-weight": 900, "font-family": "'Inter','Segoe UI',Arial,sans-serif", fill: O }, g).textContent = "NEW";
    return { top: -392 * u, outline: [[-w / 2, 0], [-w / 2, -270 * u], [0, -300 * u], [w / 2, -100 * u], [w / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
