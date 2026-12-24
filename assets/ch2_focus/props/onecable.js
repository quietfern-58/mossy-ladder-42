(function(root) {
  var S = root.P3Set, D = root.P3_DATA;
  if (!S || !S.registerProp || !D) return;
  var el = S.util.svgEl, T = D.timing, FPS = 30, INK = "#0B1020", TEAL = "#2EE6D6", V = "#7B6CFF", PINK = "#FF4FA3", LIME = "#D4F25A", N = 0;
  function n1(v) {
    return Math.round(v * 10) / 10;
  }
  function icon(g, kind, c) {
    if (kind === 0) el("path", { d: "M-18 -24L26 0L-18 24Z", fill: c, stroke: c, "stroke-width": 8, "stroke-linejoin": "round" }, g);
    else if (kind === 1) el("path", { d: "M0 30C-52 -4 -34 -48 0 -20C34 -48 52 -4 0 30Z", fill: c }, g);
    else el("path", { d: "M-24 14Q-22 -28 0 -28Q22 -28 24 14ZM-8 22a8 8 0 0 0 16 0Z", fill: c }, g);
  }
  function at(ks, f, n) {
    if (f <= ks[0][0]) return ks[0].slice();
    for (var i = 1; i < ks.length; i++) if (f < ks[i][0]) {
      var a = ks[i - 1], b = ks[i], u = (f - a[0]) / Math.max(1, b[0] - a[0]), r = a.slice();
      u = u * u * (3 - 2 * u);
      for (var j = 1; j <= n; j++) r[j] = a[j] + (b[j] - a[j]) * u;
      r.u = u;
      r.arc = b[5] || 0;
      return r;
    }
    return ks[ks.length - 1].slice();
  }
  S.registerProp("ch2_focus/onecable", function(s, k) {
    var o = k.body, G = s.floor, Y = s.bed, i, id = "onc" + N++, df = el("defs", {}, o);
    var bed = el("g", {}, o);
    root.CH2_BED(bed, Y, G);
    var bl = el("g", {}, o);
    el("path", { d: "M560 " + (Y + 30) + "Q560 " + (Y - 66) + " 640 " + (Y - 72) + "Q760 " + (Y - 92) + " 880 " + (Y - 58) + "Q934 " + (Y - 40) + " 930 " + (Y + 60) + "V" + (Y + 176) + "q-60 22 -120 0t-120 0t-120 0q-22 -80 -10 -146Z", fill: "#4FA3E8", stroke: INK, "stroke-width": 8, "stroke-linejoin": "round" }, bl);
    el("path", { d: "M600 " + (Y + 20) + "V" + (Y + 150) + "M690 " + (Y - 40) + "V" + (Y + 156) + "M780 " + (Y - 40) + "V" + (Y + 150) + "M868 " + (Y - 20) + "V" + (Y + 156), stroke: "#7CC0F4", "stroke-width": 16, "stroke-linecap": "round" }, bl);
    el("path", { d: "M560 " + (Y + 30) + "Q560 " + (Y - 66) + " 640 " + (Y - 72) + "l22 6q-60 20 -58 96Z", fill: "#fff", stroke: INK, "stroke-width": 7, "stroke-linejoin": "round" }, bl);
    var bs = el("path", { d: "M318 " + Y + "H560Q560 " + (Y - 66) + " 640 " + (Y - 72) + "Q760 " + (Y - 92) + " 880 " + (Y - 58) + "Q934 " + (Y - 40) + " 930 " + (Y + 60) + "V" + (G + 14) + "H316Z", fill: "#1B2370", opacity: 0.42 }, o);
    var CC = [PINK, TEAL, V, LIME, "#5AB4FF"], cards = [];
    for (i = 0; i < 26; i++) {
      var g = el("g", { opacity: 0 }, o), c = CC[i % 5];
      el("rect", { x: -42, y: -52, width: 84, height: 104, rx: 12, fill: "#fff", stroke: INK, "stroke-width": 7 }, g);
      icon(g, i % 3, c);
      cards.push(g);
    }
    var sl = s.slipper, sg = el("g", { transform: "translate(" + sl[0] + " " + sl[1] + ")", opacity: 0 }, o);
    el("path", { d: "M-96 0Q-104 -34 -60 -36H70Q112 -34 104 0Z", fill: "#FFC9DA", stroke: INK, "stroke-width": 8, "stroke-linejoin": "round" }, sg);
    var cb0 = el("path", { fill: "none", stroke: INK, "stroke-width": 22, "stroke-linecap": "round" }, o), cb1 = el("path", { fill: "none", stroke: "#fff", "stroke-width": 11, "stroke-linecap": "round" }, o), cb2 = el("path", { fill: "none", "stroke-width": 13, "stroke-dasharray": "34 46", "stroke-linecap": "round" }, o);
    var ph = el("g", { "stroke-linecap": "round", "stroke-linejoin": "round" }, o), halo = el("rect", { x: -78, y: -226, width: 156, height: 226, rx: 36, fill: V, opacity: 0.4 }, ph), l0 = el("path", { fill: "none", stroke: INK, "stroke-width": 15 }, ph);
    el("rect", { x: -58, y: -208, width: 116, height: 186, rx: 22, fill: "#2B2F55", stroke: INK, "stroke-width": 9 }, ph);
    var scr = el("rect", { x: -46, y: -194, width: 92, height: 158, rx: 12, fill: V }, ph), strp = el("g", { opacity: 0 }, ph);
    [0, 1, 2].forEach(function(i2) {
      el("rect", { x: -36, y: -186 + i2 * 54, width: 72, height: 38, rx: 8, fill: "#fff", opacity: 0.35 }, strp);
    });
    var eyes = el("g", {}, ph);
    [-20, 20].forEach(function(x) {
      el("circle", { cx: x, cy: -128, r: 13, fill: "#fff", stroke: INK, "stroke-width": 5 }, eyes);
      el("circle", { cx: x + 3, cy: -127, r: 5.5, fill: INK }, eyes);
    });
    var brow = el("path", { d: "M-34 -152L-10 -142M34 -152L10 -142", stroke: INK, "stroke-width": 8 }, ph), ex = el("path", { d: "M-30 -138l20 20M-10 -138l-20 20M10 -138l20 20M30 -138l-20 20", stroke: "#8C92AE", "stroke-width": 7, opacity: 0 }, ph), mo = el("path", { stroke: INK, "stroke-width": 7 }, ph);
    var tag = el("g", {}, o), tr = el("rect", { x: -62, y: -34, width: 124, height: 44, rx: 13, fill: INK }, tag), tt = el("text", { x: 0, y: 0, "font-size": 32, "font-weight": 800, "font-family": "Inter, Arial, sans-serif", "text-anchor": "middle", fill: "#fff" }, tag);
    tt.textContent = "PHONE";
    var ring = el("path", { fill: "none", stroke: "#fff", "stroke-width": 9, "stroke-linecap": "round", opacity: 0 }, o);
    var pg = el("g", {}, o);
    el("path", { d: "M22 -13H46M22 13H46", stroke: INK, "stroke-width": 15, "stroke-linecap": "round" }, pg);
    el("path", { d: "M22 -13H44M22 13H44", stroke: "#C9D3E6", "stroke-width": 7, "stroke-linecap": "round" }, pg);
    var pb = el("path", { d: "M-34 -14H-12L-4 -28H26V28H-4L-12 14H-34Z", fill: "#fff", stroke: INK, "stroke-width": 8, "stroke-linejoin": "round" }, pg), spk = el("g", { opacity: 0, stroke: "#fff", "stroke-width": 9, "stroke-linecap": "round" }, o);
    for (i = 0; i < 9; i++) {
      var a = i * Math.PI * 2 / 9;
      el("path", { d: "M" + n1(44 * Math.cos(a)) + " " + n1(44 * Math.sin(a)) + "L" + n1(78 * Math.cos(a)) + " " + n1(78 * Math.sin(a)) }, spk);
    }
    var ar = el("path", { fill: "none", stroke: INK, "stroke-width": 15, "stroke-linecap": "round", "stroke-linejoin": "round" }, o);
    var hv = el("g", { opacity: 0 }, o);
    el("rect", { x: -400, y: -400, width: 1900, height: 2900, fill: "#141845" }, hv);
    el("rect", { x: 170, y: 380, width: 740, height: 1240, rx: 90, fill: "#2B2F55", stroke: INK, "stroke-width": 18 }, hv);
    var cl = el("clipPath", { id }, df);
    el("rect", { x: 210, y: 424, width: 660, height: 1152, rx: 60 }, cl);
    var sv = el("g", { "clip-path": "url(#" + id + ")" }, hv);
    el("rect", { x: 210, y: 424, width: 660, height: 1152, fill: V }, sv);
    var fd = el("g", {}, sv);
    for (i = 0; i < 9; i++) {
      el("rect", { x: 250, y: 440 + i * 310, width: 580, height: 270, rx: 34, fill: "#fff", opacity: 0.94 }, fd);
      var ig = el("g", { transform: "translate(540 " + (575 + i * 310) + ") scale(2.5)" }, fd);
      icon(ig, i % 3, CC[i % 5]);
    }
    var hd = el("g", {}, hv), HP = "M430 1980L424 1500Q300 1400 236 1236Q214 1170 262 1146Q306 1130 340 1186L414 1300L380 900Q376 838 424 832Q470 830 480 890L510 1160L520 800Q524 738 570 738Q616 740 616 802L614 1160L656 850Q668 792 712 800Q754 810 748 870L718 1200L784 1010Q806 962 846 978Q884 996 870 1052L800 1330Q776 1450 720 1510L726 1980Z";
    el("path", { d: HP, fill: "#fff", stroke: INK, "stroke-width": 20, "stroke-linejoin": "round" }, hd);
    el("path", { d: "M440 1450Q560 1390 700 1440M452 1330Q520 1270 560 1320", fill: "none", stroke: "#C9D3E6", "stroke-width": 14, "stroke-linecap": "round" }, hd);
    var ho = el("path", { d: HP, fill: "none", stroke: TEAL, "stroke-width": 16, "stroke-linejoin": "round", "stroke-dasharray": "44 26" }, hv);
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (!tl) return;
      var last = {};
      function put(nn, id2, attr, t2) {
        var str = JSON.stringify(attr);
        if (last[id2] === str) return;
        last[id2] = str;
        var u = {}, a2 = {};
        for (var q2 in attr) if (q2 === "opacity") u.opacity = attr[q2];
        else a2[q2] = attr[q2];
        u.attr = a2;
        tl.set(nn, u, t2);
      }
      for (var f = 0; f < T.totalFrames; f++) {
        let w2 = function(x, y) {
          return [n1(X + x * Math.cos(rad) - y * Math.sin(rad)), n1(Yp - hop + x * Math.sin(rad) + y * Math.cos(rad))];
        };
        var w = w2;
        var t = Math.max(0, f / FPS - 6e-4), d = Math.max(0, Math.min(1, (f - s.day[0]) / (s.day[1] - s.day[0])));
        put(bed, "bed", { opacity: f >= s.down ? 0 : 1 }, t);
        put(bs, "bs", { opacity: f >= s.down ? 0 : Math.round(42 * (1 - d)) / 100 }, t);
        var kb = Math.max(0, Math.min(1, (f - s.down) / 9)), ks2 = 1 - 0.66 * kb * (2 - kb);
        put(bl, "bl", { transform: "translate(930 " + (Y + 176) + ") scale(" + ks2.toFixed(3) + " " + (1 - 0.16 * kb + 0.35 * Math.sin(Math.PI * kb)).toFixed(3) + ") translate(-930 " + (-Y - 176) + ")" }, t);
        put(sg, "sg", { opacity: 1 }, t);
        var p = at(s.phone, f, 3), m = p[4], X = p[1], Yp = p[2] - (p.arc ? 4 * p.u * (1 - p.u) * p.arc : 0), hop = m === "dance" ? Math.abs(Math.sin(f / 4)) * 26 : m === "ping" ? Math.abs(Math.sin(f * 0.9)) * 7 : 0, R0 = p[3] + (m === "dance" ? 11 * Math.sin(f / 4) : m === "ping" ? 4 * Math.sin(f * 2) : m === "tug" ? 5 * Math.sin(f / 2) : 0), rad = R0 * Math.PI / 180, dead = m === "dead", lv = 0;
        s.level.forEach(function(q2) {
          if (f >= q2[0]) lv = q2[1];
        });
        put(ph, "ph", { transform: "translate(" + n1(X) + " " + n1(Yp - hop) + ") rotate(" + n1(R0) + ")" }, t);
        put(l0, "l0", { d: m === "dance" ? "M-24 -22L" + n1(-34 - 10 * Math.sin(f / 4)) + " 0M24 -22L" + n1(34 - 10 * Math.sin(f / 4)) + " 0" : m === "drag" ? "M-24 -22L-50 -2M24 -22L52 -10" : m === "scroll" ? "M-24 -22L-26 -4M24 -22L26 -4" : dead ? "M-24 -22L-40 6M24 -22L36 10" : "M-24 -22L-26 0M24 -22L26 0" }, t);
        put(scr, "scr", { fill: dead ? "#1B1E38" : m === "slump" ? "#5A53A8" : V }, t);
        put(halo, "hl", { opacity: dead ? 0 : Math.round((0.12 + 0.5 * lv / 100 + 0.06 * Math.sin(f / 6)) * 20) / 20 }, t);
        put(strp, "st", { opacity: m === "scroll" ? 1 : 0, transform: "translate(0 " + -(f * 3) % 18 + ")" }, t);
        put(eyes, "ey", { opacity: dead ? 0 : 1 }, t);
        put(brow, "br", { opacity: dead || m === "slump" || m === "dance" ? 0 : 1 }, t);
        put(ex, "ex", { opacity: dead ? 1 : 0 }, t);
        put(mo, "mo", dead ? { d: "M-14 -84H14", fill: "none", stroke: "#8C92AE" } : m === "bite" || m === "tug" || m === "drag" ? { d: "M-26 -96H26V-70H-26ZM-13 -96V-70M0 -96V-70M13 -96V-70", fill: "#fff", stroke: INK } : m === "slump" ? { d: "M-16 -78Q0 -94 16 -78", fill: "none", stroke: INK } : { d: "M-24 -98Q0 -64 24 -98Z", fill: "#fff", stroke: INK }, t);
        var tp = w2(0, -250);
        put(tag, "tag", { opacity: f >= s.hand[0] && f < s.hand[1] ? 0 : 1, transform: "translate(" + tp[0] + " " + n1(Math.abs(R0) > 60 ? Yp - 150 : tp[1]) + ")" }, t);
        put(ring, "rg", m === "ping" && f % 10 < 7 ? { opacity: 1, d: "M" + n1(X - 96) + " " + n1(Yp - 170) + "q-26 -40 0 -80M" + n1(X - 126) + " " + n1(Yp - 154) + "q-42 -58 0 -116M" + n1(X + 96) + " " + n1(Yp - 170) + "q26 -40 0 -80M" + n1(X + 126) + " " + n1(Yp - 154) + "q42 -58 0 -116" } : { opacity: 0 }, t);
        var q = at(s.plug, f, 5), b = s.plug[0];
        s.plug.forEach(function(z) {
          if (f >= z[0]) b = z;
        });
        var hv2 = b[6] != null, vx = b[6], vy = b[7] + (hv2 ? 8 * Math.sin(f / 2) : 0), pr = q[3] * Math.PI / 180, ex1 = q[1] - 36 * Math.cos(pr), ey1 = q[2] - 36 * Math.sin(pr), dd = "M122 1254Q" + n1(q[4]) + " " + n1(q[5]) + " " + (hv2 ? n1(vx) + " " + n1(vy) + "L" : "") + n1(ex1) + " " + n1(ey1), who = "";
        s.holder.forEach(function(z) {
          if (f >= z[0]) who = z[1];
        });
        put(cb0, "c0", { d: dd }, t);
        put(cb1, "c1", { d: dd }, t);
        put(cb2, "c2", { d: dd, stroke: who === "phone" ? V : who === "ari" ? TEAL : who === "sleep" ? "#B9B0FF" : "#fff", opacity: who ? 1 : 0, "stroke-dashoffset": -(f * 9) % 80 }, t);
        put(pg, "pg", { transform: "translate(" + n1(q[1]) + " " + n1(q[2]) + ") rotate(" + n1(q[3]) + ")" }, t);
        put(pb, "pb", { fill: who === "phone" ? "#B9B0FF" : who === "ari" ? TEAL : "#fff" }, t);
        var sp = -1;
        s.holder.forEach(function(z) {
          if (z[1] && z[0] > 0 && f >= z[0] && f < z[0] + 9) sp = f - z[0];
        });
        put(spk, "spk", sp >= 0 ? { opacity: 1, transform: "translate(" + n1(q[1]) + " " + n1(q[2]) + ") scale(" + (0.6 + sp * 0.07).toFixed(2) + ")" } : { opacity: 0 }, t);
        var A = w2(-56, -110), B = w2(56, -110), gr = null;
        s.grab.forEach(function(z) {
          if (f >= z[0] && f < z[1]) gr = z;
        });
        var a1, b1;
        if (gr) {
          var gx = hv2 ? vx : q[1], gy2 = hv2 ? vy : q[2], sd = (gx - X) * Math.cos(rad) + (gy2 - Yp) * Math.sin(rad) > 0 ? 56 : -56;
          A = w2(sd, -128);
          B = w2(sd, -76);
          var hx = hv2 ? vx : q[1], hy = hv2 ? vy : q[2];
          a1 = [n1(hx - 8), n1(hy - 6)];
          b1 = [n1(hx + 8), n1(hy + 8)];
        } else {
          var s1 = Math.sin(f / 4);
          a1 = m === "dance" ? w2(-100, -170 - 30 * s1) : m === "ping" ? w2(-96, -176) : m === "scroll" ? w2(-74, -70) : dead ? w2(-70, -60) : w2(-88, -70);
          b1 = m === "dance" ? w2(100, -170 + 30 * s1) : m === "ping" ? w2(96, -176) : m === "scroll" ? w2(74, -70) : dead ? w2(40, -250) : w2(88, -70);
        }
        put(ar, "ar", { d: "M" + A + "L" + a1 + "M" + B + "L" + b1, opacity: f >= s.hand[0] && f < s.hand[1] ? 0 : 1 }, t);
        cards.forEach(function(g2, i2) {
          var f0 = s.cards[0] + i2 * (s.cards[1] - s.cards[0] - 40) / 26, u = f - f0;
          if (u < 0 || f >= s.cards[2]) {
            put(g2, "cd" + i2, { opacity: 0 }, t);
            return;
          }
          var tx = 330 + i2 * 211 % 620, up = 16, stay = i2 > 17, ty = stay ? Y - 60 - i2 % 3 * 18 : G + 60 + i2 % 4 * 40, x, y, r;
          if (u < up) {
            var e = u / up;
            x = 590 + (tx - 590) * e * 0.5;
            y = 960 - 560 * (1 - (1 - e) * (1 - e));
            r = u * 14;
          } else {
            var e2 = Math.min(1, (u - up) / 30);
            x = 590 + (tx - 590) * (0.5 + 0.5 * e2);
            y = 400 + (ty - 400) * e2 * e2;
            r = e2 < 1 ? u * 9 + i2 * 20 : i2 * 47 % 50 - 25;
          }
          put(g2, "cd" + i2, { opacity: !stay && u > up + 60 ? 0 : 1, transform: "translate(" + n1(x) + " " + n1(y) + ") rotate(" + n1(r) + ")" }, t);
        });
        var hf = f - s.hand[0], on = f >= s.hand[0] && f < s.hand[1];
        put(hv, "hv", { opacity: on ? 1 : 0 }, t);
        if (on) {
          put(fd, "fd", { transform: "translate(0 " + n1(-(hf * 7) % 930) + ")" }, t);
          var rise = Math.max(0, 1 - hf / 9), fl = hf < 20 ? 1 : hf < 30 ? [0.4, 0.55, 0.7, 0.85][hf % 4] : hf < 40 ? 0.6 : hf < 48 ? hf % 4 < 2 ? 0.15 : 0.5 : 0.14, mv = "translate(" + n1(14 * Math.sin(hf / 8)) + " " + n1(1100 * rise * rise) + ")";
          put(hd, "hd", { opacity: fl, transform: mv }, t);
          put(ho, "ho", { opacity: hf > 20 ? 1 : 0, transform: mv }, t);
        }
      }
    });
    return { w: 1080, h: 1920 };
  });
})(window);
