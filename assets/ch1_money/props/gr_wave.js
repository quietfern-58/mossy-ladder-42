(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var el = S.util.svgEl;
  S.registerProp("ch1_money/gr_wave", function(s, k) {
    var h = +(s.h || 300), g = el("g", { transform: "scale(" + h / 300 + ")" }, k.body);
    el("path", { d: "M-520,60 C-360,40 -260,-60 -190,-180 C-130,-290 20,-330 120,-262 C190,-214 190,-140 130,-120 C150,-170 110,-206 60,-196 C-30,-176 -40,-60 40,0 C120,46 260,56 380,60 Z", fill: k.vgrad("#7FD3E2", "#1F7C9C"), stroke: "#0F4A63", "stroke-width": 8, "stroke-linejoin": "round" }, g);
    el("path", { d: "M-300,20 C-200,-40 -150,-150 -90,-214 M-200,30 C-130,-20 -100,-90 -62,-140", fill: "none", stroke: "#FFFFFF", "stroke-width": 10, opacity: 0.6, "stroke-linecap": "round" }, g);
    [[128, -262, 30], [172, -222, 34], [176, -172, 28], [140, -132, 24], [84, -286, 24]].forEach(function(c) {
      el("circle", { cx: c[0], cy: c[1], r: c[2], fill: "#FFFFFF" }, g);
    });
    return { top: -330 * h / 300, outline: [[-300, 60], [-100, -300], [150, -300], [300, 60]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
