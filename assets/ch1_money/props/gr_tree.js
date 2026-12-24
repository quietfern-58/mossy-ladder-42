(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, C = { green: ["#4FB257", "#2F7E3B"], gold: ["#A6BE3A", "#6D8420"], orange: ["#E88A2E", "#B4541C"] };
  S.registerProp("ch1_money/gr_tree", function(s, k) {
    var n = s.size == null ? 1 : +s.size, B = k.body, l = C[s.leaf] || C.green, bare = s.leaf === "bare" || s.leaf === "bud", O = "#2A180C", top = -60;
    function P(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), B);
    }
    function L(d, w, c) {
      P(d, "none", { stroke: O, "stroke-width": w + 9, "stroke-linecap": "round", "stroke-linejoin": "round" });
      P(d, "none", { stroke: c || "#8A5A36", "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" });
    }
    function leaf(x, y, r, a) {
      P("M0,0 Q" + r * 0.6 + "," + -r * 0.7 + " " + r * 1.5 + ",0 Q" + r * 0.6 + "," + r * 0.7 + " 0,0 Z", l[0], { stroke: "#1E4A24", "stroke-width": 4, transform: "translate(" + x + "," + y + ") rotate(" + a + ")" });
    }
    function blob(x, y, r) {
      el("circle", { cx: x, cy: y, r, fill: l[0], stroke: "#1E4A24", "stroke-width": 7 }, B);
      el("circle", { cx: x - r * 0.25, cy: y - r * 0.28, r: r * 0.55, fill: U.mix(l[0], "#ffffff", 0.22) }, B);
    }
    if (n <= 0) P("M-42,4 Q0,-44 42,4 Z", "#6B4426", { stroke: O, "stroke-width": 5 });
    else if (n === 1) {
      P("M-40,4 Q0,-28 40,4 Z", "#6B4426", { stroke: O, "stroke-width": 5 });
      if (s.roots) L("M0,-6 q-14,18 -24,34 M0,-6 q2,22 -2,44 M0,-6 q14,18 26,30", 3, "#D9C6A0");
      if (s.droop) {
        L("M0,-8 Q2,-62 30,-66 Q50,-62 52,-34", 6, "#5CA24E");
        leaf(52, -36, 24, 80);
        leaf(34, -64, 22, 60);
      } else {
        L("M0,-8 Q-6,-48 0,-84", 7, "#5CA24E");
        leaf(0, -82, 28, -32);
        leaf(0, -80, 28, -148);
      }
      top = -110;
    } else if (n === 2) {
      L("M0,6 Q-8,-90 4,-190 M-2,-96 L-44,-140 M2,-128 L44,-172", 11);
      [[4, -196, -90], [4, -190, -40], [2, -188, -140], [-44, -140, -150], [-44, -140, -90], [44, -172, -30], [44, -172, -90]].forEach(function(q) {
        leaf(q[0], q[1], 30, q[2]);
      });
      top = -250;
    } else if (n === 3) {
      L("M0,8 Q-14,-160 0,-360 M-6,-180 L-92,-290 M0,-240 L88,-350 M0,-350 L-50,-440 M0,-350 L46,-450", 22);
      if (!bare) {
        blob(-96, -310, 62);
        blob(92, -370, 66);
        blob(0, -440, 84);
        blob(-40, -380, 60);
        blob(48, -330, 52);
      } else {
        L("M-92,-290 l-30,-50 M-92,-290 l-46,-10 M88,-350 l40,-34 M88,-350 l6,-56", 9);
        if (s.leaf === "winter") top = -500;
      }
      if (s.leaf === "bud") {
        P("M-6,-250 q-4,-34 22,-46 q22,24 4,48 Z", "#7BD66A", { stroke: "#1E4A24", "stroke-width": 5 });
        el("circle", { cx: 10, cy: -270, r: 40, fill: "#E9FFB0", opacity: 0.45 }, B);
      }
      top = -500;
    } else {
      L("M0,176 Q-34,-300 0,-700 M-14,-420 L-300,-560 M0,-520 L300,-640 M0,-690 L-140,-860 M0,-690 L150,-880", 54);
      L("M-78,182 Q-28,130 -12,30 M84,182 Q30,130 4,30", 30);
      [[-330, -640, 120], [-190, -790, 130], [0, -930, 160], [200, -830, 140], [340, -720, 118], [-60, -740, 110], [110, -730, 104]].forEach(function(q) {
        blob(q[0], q[1], q[2]);
      });
      [[-370, -600], [-220, -720], [-60, -860], [90, -940], [230, -760], [360, -680], [40, -740]].forEach(function(q) {
        el("circle", { cx: q[0], cy: q[1], r: 25, fill: "#F2B33D", stroke: "#8A5A12", "stroke-width": 5 }, B);
      });
      top = -1090;
    }
    return { top, outline: [[-30, 0], [-30, top], [30, top], [30, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
