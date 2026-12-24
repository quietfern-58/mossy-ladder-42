(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var el = S.util.svgEl;
  var T = { spring: ["#6FC3EE", "#D8F3E6", "#6FB98A", "#FFF6C9", 0.78], summer: ["#3FA9E8", "#FFE9A6", "#7DA84A", "#FFE36B", 0.9], autumn: ["#D98A5B", "#FFD79A", "#9A5A34", "#FFC46B", 0.62], winter: ["#A9BFD2", "#EEF4F8", "#C4D2DE", "#FFFFFF", 0.5], dusk: ["#3B2F63", "#F08A5B", "#4A3350", "#FFB45E", 0.16] };
  S.registerProp("ch1_money/gr_sky", function(s, k) {
    var c = T[s.season] || T.spring, B = k.body, W = 1800, i;
    function P(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), B);
    }
    el("rect", { x: -W / 2, y: -1700, width: W, height: 1702, fill: k.vgrad(c[0], c[1]) }, B);
    var sy = -1300 * c[4] - 80;
    el("circle", { cx: 250, cy: sy, r: 150, fill: c[3], opacity: 0.25 }, B);
    el("circle", { cx: 250, cy: sy, r: 92, fill: c[3] }, B);
    [[-420, -980, 1], [120, -1180, 0.8], [560, -860, 1.15], [-120, -760, 0.7]].forEach(function(q) {
      var g = el("g", { transform: "translate(" + q[0] + "," + q[1] + ") scale(" + q[2] + ")", opacity: s.season === "winter" ? 0.95 : 0.8 }, B);
      [[-80, 0, 52], [-20, -26, 68], [54, -8, 58], [110, 8, 38]].forEach(function(b) {
        el("circle", { cx: b[0], cy: b[1], r: b[2], fill: "#FFFFFF" }, g);
      });
      el("rect", { x: -132, y: 0, width: 280, height: 48, rx: 24, fill: "#FFFFFF" }, g);
    });
    P("M-900,2 L-900,-150 Q-700,-270 -480,-140 T-60,-110 Q160,-240 380,-120 T900,-160 V2 Z", c[2], { opacity: 0.55 });
    P("M-900,2 V-60 Q-600,-130 -300,-50 T300,-56 T900,-70 V2 Z", c[2], { opacity: 0.9 });
    if (s.season === "winter") for (i = 0; i < 60; i++) el("circle", { cx: -880 + i * 337 % 1760, cy: -1500 + i * 211 % 1450, r: 4 + i % 4, fill: "#FFFFFF", opacity: 0.9 }, B);
    return { top: -1700, outline: [[-W / 2, 0], [-W / 2, -1700], [W / 2, -1700], [W / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
