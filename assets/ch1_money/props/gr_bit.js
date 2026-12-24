(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var el = S.util.svgEl;
  S.registerProp("ch1_money/gr_bit", function(s, k) {
    var B = k.body, t = s.kind || "fruit", w = +(s.w || 50), g = el("g", { transform: "scale(" + w / 50 + ")" }, B), h = 50;
    function P(d, f, o) {
      return el("path", Object.assign({ d, fill: f, stroke: "#2A180C", "stroke-width": 4, "stroke-linejoin": "round" }, o || {}), g);
    }
    if (t === "fruit") {
      el("circle", { cx: 0, cy: -25, r: 24, fill: "#F2B33D", stroke: "#8A5A12", "stroke-width": 5 }, g);
      el("circle", { cx: -8, cy: -33, r: 7, fill: "#FFF1C2" }, g);
      P("M0,-48 q14,-22 30,-14 q-10,18 -30,14 Z", "#4FB257");
    } else if (t === "leaf") P("M-24,-10 Q-4,-40 26,-22 Q6,8 -24,-10 Z", s.color || "#E88A2E", { stroke: "#8A4212" });
    else if (t === "stone") P("M-26,0 L-24,-20 L-6,-32 L18,-28 L27,-10 L24,0 Z", "#939BAC");
    else if (t === "mudwall") P("M-26,0 Q-28,-26 -14,-28 Q-8,-38 4,-30 Q18,-34 20,-20 Q30,-14 26,0 Z", "#6B4426");
    else if (t === "lantern") {
      P("M-3,0 V-120", "none", { "stroke-width": 7 });
      el("circle", { cx: 0, cy: -132, r: 62, fill: "#FFD25A", opacity: 0.28 }, g);
      P("M-17,-112 h34 l-5,-42 h-24 Z", "#FFE08A");
      h = 170;
    } else if (t === "pick") {
      var pg = el("g", { transform: "rotate(" + -(s.tilt || 0) + ")" }, g);
      el("path", { d: "M-16,0 H192", stroke: "#150B12", "stroke-width": 21, "stroke-linecap": "round", fill: "none" }, pg);
      el("path", { d: "M-16,0 H192", stroke: "#8B6B47", "stroke-width": 13, "stroke-linecap": "round", fill: "none" }, pg);
      el("path", { d: "M150,-62 Q214,-30 200,0 Q214,30 150,62 Q180,28 176,0 Q180,-28 150,-62 Z", fill: "#B9C2CF", stroke: "#150B12", "stroke-width": 5, "stroke-linejoin": "round" }, pg);
      h = 60;
    } else if (t === "splash") {
      var q, D = [[-40, -30, 5], [-30, -56, 7], [-18, -40, 5], [-12, -78, 8], [0, -58, 6], [8, -90, 6], [16, -66, 8], [27, -46, 5], [34, -70, 6], [43, -34, 5], [-46, -52, 4], [50, -52, 4]];
      P("M-44,4 Q-40,-20 -30,-14 Q-26,-40 -14,-20 Q-6,-50 4,-22 Q14,-44 22,-16 Q34,-28 44,4 Z", "#BFE9F3", { stroke: "#FFFFFF", "stroke-width": 3, opacity: 0.85 });
      for (q = 0; q < D.length; q++) el("path", { d: "M0," + -D[q][2] * 1.7 + " Q" + D[q][2] + ",0 0," + D[q][2] + " Q" + -D[q][2] + ",0 0," + -D[q][2] * 1.7 + " Z", fill: q % 3 ? "#E4F6FB" : "#8FD3E6", transform: "translate(" + D[q][0] + "," + D[q][1] + ") rotate(" + D[q][0] * 0.9 + ")" }, g);
      [[-36, 7], [-20, 10], [0, 11], [20, 10], [37, 7]].forEach(function(f) {
        el("circle", { cx: f[0], cy: 0, r: f[1], fill: "#FFFFFF", opacity: 0.92 }, g);
      });
      h = 100;
    } else {
      P("M-6,0 L-4,-56 L-10,-66 L2,-60 L6,-70 L8,0 Z", "#8A5A36");
      h = 70;
    }
    return { top: -h * w / 50, outline: [[-w / 2, 0], [-w / 2, -h * w / 50], [w / 2, -h * w / 50], [w / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
