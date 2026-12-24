(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  S.registerProp("ch1_money/cartshadow", function(s, k) {
    S.util.svgEl("path", { d: "M-1500,120 V-1000 H-560 l0,-60 120,0 0,60 60,0 0,-120 130,0 0,130 h120 L0,-560 l-26,40 24,26 -36,30 26,32 -40,30 L-90,-120 L-40,120 Z", fill: "#0A0210", opacity: +(s.o || 0.5) }, k.body);
    return { top: -1e3, outline: [[-600, 0], [-600, -900], [0, -500], [0, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
