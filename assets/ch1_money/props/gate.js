(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var el = S.util.svgEl;
  S.registerProp("ch1_money/gate", function(s, k) {
    var B = k.body, O = "#1A0C08", i;
    function R(x, y, w, h, f, o) {
      return el("rect", Object.assign({ x, y, width: w, height: h, fill: f }, o || {}), B);
    }
    if (s.part === "blade") {
      R(-38, -900, 76, 880, k.vgrad("#9AA0BC", "#5D6386"), { stroke: O, "stroke-width": 8 });
      for (i = 0; i < 15; i++) R(-34, -880 + i * 58, 68, 10, "#454A68");
      R(-46, -70, 92, 46, "#FFD25A", { stroke: O, "stroke-width": 7 });
      for (i = 0; i < 3; i++) el("path", { d: "M" + (-36 + i * 30) + ",-28 l14,-38 h12 l-14,38 Z", fill: O }, B);
      el("path", { d: "M-46,-24 l15,24 16,-24 15,24 16,-24 15,24 15,-24 Z", fill: "#C9CDE0", stroke: O, "stroke-width": 6, "stroke-linejoin": "round" }, B);
      return { top: -900, outline: [[-46, 0], [-46, -900], [46, -900], [46, 0]] };
    }
    R(-90, -1600, 180, 980, k.vgrad("#5A3A22", "#C98A2B"), { stroke: O, "stroke-width": 9 });
    R(-116, -664, 232, 52, "#E5B04A", { stroke: O, "stroke-width": 8, rx: 6 });
    for (i = 0; i < 13; i++) R(-84, -1560 + i * 68, 168, 5, "#3A2110", { opacity: 0.5 });
    R(-252, -880, 504, 176, "#2A1409", { rx: 20, stroke: "#FFD25A", "stroke-width": 10 });
    el("text", { x: 0, y: -757, "text-anchor": "middle", "font-size": 100, "font-weight": 900, "letter-spacing": 4, "font-family": "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", fill: "#FFD25A" }, B).textContent = s.text || "PAYDAY";
    for (i = 0; i < 9; i++) el("circle", { cx: -224 + i * 56, cy: -700, r: 8, fill: "#FFF1C2" }, B);
    return { top: -880, outline: [[-90, -620], [-90, -1500], [90, -1500], [90, -620]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
