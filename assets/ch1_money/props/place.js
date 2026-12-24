(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken;
  S.registerProp("ch1_money/place", function(s, k) {
    var W = 1500, H = 1400, B = k.body, i, j;
    function R(x, y, w, h, f, o) {
      return el("rect", Object.assign({ x, y, width: w, height: h, fill: f }, o || {}), B);
    }
    function P(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), B);
    }
    function C(x, y, r, f, o) {
      return el("circle", Object.assign({ cx: x, cy: y, r, fill: f }, o || {}), B);
    }
    function T(x, y, t, z, f) {
      el("text", { x, y, "text-anchor": "middle", "font-size": z, "font-weight": 900, "font-family": "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", fill: f }, B).textContent = t;
    }
    var PAL = { shop: ["#160C06", "#40250F", "#5A3516", "#1D1007"], cinema: ["#0C0305", "#2E0A10", "#4A1219", "#120406"], gym: ["#0B0E13", "#232B37", "#3A4454", "#10141B"], home: ["#0B120C", "#22351F", "#4B3622", "#1A120A"] }[s.kind];
    R(-W / 2, -H, W, H, k.vgrad(PAL[0], PAL[1]));
    R(-W / 2, 0, W, 520, k.vgrad(PAL[2], PAL[3]));
    R(-W / 2, -3, W, 6, mix(PAL[2], "#ffffff", 0.25));
    if (s.kind === "shop") {
      for (i = 0; i < 15; i++) P("M" + (-750 + i * 100) + ",-1010 h100 v90 a50,38 0 0 1 -100,0 Z", i % 2 ? "#C9BBA0" : "#A5451F", { opacity: 0.8 });
      R(-750, -1030, 1500, 24, "#5A2A12");
      var col = ["#B8652E", "#C9A24A", "#7E3B2A", "#93743F", "#A84E3A", "#6E5A34"];
      [-760, -560, -360].forEach(function(y, r) {
        R(-720, y, 1440, 16, "#8A5A2C");
        R(-720, y + 16, 1440, 8, "#1D1007");
        for (j = 0; j < 13; j++) {
          var x = -690 + j * 108, h = 62 + (j * 37 + r * 53) % 5 * 15, c = darken(col[(j + r * 2) % 6], 0.35);
          if ((j + r) % 3 === 1) {
            P("M" + (x + 8) + "," + (y - h) + " l20,-14 h22 l20,14 14,26 -18,10 -6,-10 v" + (h - 26) + " h-40 v-" + (h - 26) + " l-6,10 -18,-10 Z", c, { stroke: "#120A05", "stroke-width": 3 });
          } else R(x, y - h, 76, h, c, { rx: 5, stroke: "#120A05", "stroke-width": 3 });
        }
      });
      P("M-90,-880 h180 l34,44 -34,44 h-180 l-34,-44 Z", "#D9482B", { stroke: "#1D0A05", "stroke-width": 6 });
      T(0, -818, "SALE", 56, "#F6E9D2");
    } else if (s.kind === "cinema") {
      R(-470, -1080, 940, 520, "#0A0204");
      R(-440, -1050, 880, 460, k.vgrad("#CFC09A", "#8F7C55"), { opacity: 0.75 });
      C(0, -820, 165, "none", { stroke: "#2A1A10", "stroke-width": 10 });
      C(0, -820, 135, "none", { stroke: "#2A1A10", "stroke-width": 5 });
      R(-440, -823, 880, 5, "#2A1A10", { opacity: 0.6 });
      R(-3, -1050, 6, 460, "#2A1A10", { opacity: 0.6 });
      P("M0,-820 V-985 A165,165 0 0 1 143,-737 Z", "#2A1A10", { opacity: 0.28 });
      T(0, -752, String(s.num || 3), 190, "#2A1A10");
      for (i = 0; i < 12; i++) {
        R(-428 + i * 74, -1042, 34, 22, "#0A0204", { rx: 4 });
        R(-428 + i * 74, -620, 34, 22, "#0A0204", { rx: 4 });
      }
      [-1, 1].forEach(function(d) {
        for (i = 0; i < 5; i++) R(d > 0 ? 480 + i * 52 : -532 - i * 52, -1150, 52, 1e3, i % 2 ? "#5E1019" : "#7C1722");
      });
      P("M-470,-590 L470,-590 L640,0 L-640,0 Z", "#F2DDB0", { opacity: 0.07 });
      for (i = 0; i < 9; i++) {
        var sx = -660 + i * 165;
        R(sx - 66, -250, 132, 250, "#A31E2B", { rx: 34, stroke: "#240507", "stroke-width": 6 });
        R(sx - 46, -230, 92, 96, "#BF2B38", { rx: 22, opacity: 0.75 });
        R(sx - 80, -120, 26, 120, "#4A0C12", { rx: 8 });
        R(sx + 54, -120, 26, 120, "#4A0C12", { rx: 8 });
      }
      R(-W / 2, -260, W, 260, "#0C0305", { opacity: 0.38 });
    } else if (s.kind === "gym") {
      for (i = 0; i < 4; i++) {
        R(-700 + i * 352, -900, 330, 640, k.vgrad("#46566B", "#28323F"), { stroke: "#0D1016", "stroke-width": 8 });
        P("M" + (-660 + i * 352) + ",-300 l170,-560 h50 l-170,560 Z", "#C9DAF0", { opacity: 0.09 });
      }
      R(-W / 2, -250, W, 26, "#E0A92E", { opacity: 0.75 });
      for (i = -3; i < 4; i++) R(i * 230 - 80, -1090, 160, 14, "#F4F0DC", { opacity: 0.75, rx: 5 });
      R(-330, -600, 14, 600, "#5B6476", { stroke: "#0D1016", "stroke-width": 4 });
      R(196, -600, 14, 600, "#5B6476", { stroke: "#0D1016", "stroke-width": 4 });
      R(-460, -585, 800, 14, "#AEB8C9", { stroke: "#0D1016", "stroke-width": 4, rx: 6 });
      [-1, 1].forEach(function(d) {
        [[330, 190, "#C2872A"], [364, 150, "#30353F"], [394, 104, "#C2872A"]].forEach(function(q) {
          R(-60 + d * q[0] - 14, -578 - q[1] / 2, 28, q[1], q[2], { rx: 7, stroke: "#0D1016", "stroke-width": 5 });
        });
      });
      R(436, -1150, 7, 330, "#8B94A6");
      R(384, -830, 112, 330, "#8F2A2A", { rx: 30, stroke: "#1B0909", "stroke-width": 6 });
      R(384, -760, 112, 20, "#D9D2C2", { opacity: 0.7 });
    } else {
      for (i = 0; i < 19; i++) R(-740 + i * 80, -H, 30, H, "#3E5A34", { opacity: 0.16 });
      R(-750, -60, 1500, 57, "#2C2013");
      [[-300, -900, 170, 130, "#B8652E"], [-90, -940, 130, 170, "#C9A24A"]].forEach(function(q) {
        R(q[0], q[1], q[2], q[3], "#1A120A", { stroke: "#8A6A3A", "stroke-width": 12 });
        P("M" + (q[0] + 10) + "," + (q[1] + q[3] - 10) + " l" + q[2] * 0.35 + "," + -q[3] * 0.5 + " " + q[2] * 0.3 + "," + q[3] * 0.25 + " " + q[2] * 0.22 + "," + -q[3] * 0.3 + " V" + (q[1] + q[3] - 10) + " Z", darken(q[4], 0.35));
      });
      k.noshard(P("M-452,-640 L-650,0 H-170 L-372,-640 Z", "#FFCB7A", { opacity: 0.1 }));
      R(-417, -640, 10, 640, "#1A120A");
      R(-452, -10, 80, 12, "#1A120A", { rx: 5 });
      P("M-456,-640 l24,-110 h40 l24,110 Z", "#F2C06A", { stroke: "#4A2F10", "stroke-width": 5 });
      R(222, -560, 236, 560, "#1A120A");
      R(244, -538, 192, 538, k.vgrad("#F2C06A", "#A8642A"), { opacity: 0.85 });
      P("M244,0 H436 L520,190 H170 Z", "#F2C06A", { opacity: 0.16 });
    }
    return { top: -H, noLabel: true };
  });
})(typeof window !== "undefined" ? window : globalThis);
