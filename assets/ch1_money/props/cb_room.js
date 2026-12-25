(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#0B1626", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
  function T(G) {
    return { R: function(x, y, w, h, f, o) {
      return el("rect", Object.assign({ x, y, width: w, height: h, fill: f }, o || {}), G);
    }, P: function(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), G);
    }, C: function(x, y, r, f, o) {
      return el("circle", Object.assign({ cx: x, cy: y, r, fill: f }, o || {}), G);
    }, X: function(x, y, s, f, t, o) {
      el("text", Object.assign({ x, y, "text-anchor": "middle", "font-size": s, "font-weight": 900, "font-family": FONT, fill: f }, o || {}), G).textContent = t;
    } };
  }
  function box(w, h) {
    return { top: -h, w, h, noLabel: true, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  }
  function later(f) {
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (tl) f(tl);
    });
  }
  function steps(tl, e, keys, f) {
    tl.set(e, f(keys[0]), 0);
    for (var n = 1; n < keys.length; n++) {
      var a = keys[n - 1], b = keys[n];
      if (b[0] - a[0] > 0) tl.fromTo(e, f(a), Object.assign({ duration: b[0] - a[0], ease: "none", immediateRender: false }, f(b)), a[0]);
    }
  }
  function show(e, t0, t1) {
    e.style.opacity = t0 > 0 ? "0" : "1";
    later(function(tl) {
      tl.set(e, { opacity: t0 > 0 ? 0 : 1 }, 0);
      if (t0 > 0) tl.set(e, { opacity: 1 }, t0);
      if (t1) tl.set(e, { opacity: 0 }, t1);
    });
  }
  function rnd(i, k) {
    var v = Math.sin(i * 127.1 + (k || 1) * 311.7) * 43758.5453;
    return v - Math.floor(v);
  }
  function ss(u) {
    u = Math.max(0, Math.min(1, u));
    return u * u * (3 - 2 * u);
  }
  function env(G, w, h, tone, stamp) {
    var t = T(G), a = tone === "paid" ? "#E8FBEF" : "#FBF7EE", c = tone === "paid" ? "#1F9D57" : "#E0322F";
    t.R(-w / 2, -h / 2, w, h, a, { rx: 4, stroke: OL, "stroke-width": 3.5 });
    t.P("M" + (-w / 2 + 3) + "," + (-h / 2 + 3) + " L0," + h * 0.08 + " L" + (w / 2 - 3) + "," + (-h / 2 + 3), "none", { stroke: "#AEB6C6", "stroke-width": 3, "stroke-linejoin": "round" });
    if (stamp) {
      var g = el("g", { transform: "translate(0," + h * 0.17 + ") rotate(-7)" }, G), q = T(g), f = h * 0.4;
      q.R(-w * 0.36, -f * 0.62, w * 0.72, f * 1.2, c, { rx: 4 });
      q.X(0, f * 0.3, f * 0.92, "#FFFFFF", stamp);
      return g;
    }
  }
  var ST = { stroke: OL, "stroke-width": 5, "stroke-linejoin": "round" };
  function so(o) {
    return Object.assign({}, ST, o || {});
  }
  S.registerProp("ch1_money/cb_room", function(s, k) {
    var t = T(k.body), d = s.d, i, x;
    function sw(g, W) {
      g.style.opacity = "0";
      later(function(tl) {
        tl.set(g, { opacity: 0 }, 0);
        W.forEach(function(w) {
          tl.set(g, { opacity: 1 }, w[0]);
          if (w[1]) tl.set(g, { opacity: 0 }, w[1]);
        });
      });
    }
    if (s.part === "back") {
      t.R(-222, -900, 444, 930, s.c, ST);
      for (i = 0; i < 9; i++) t.R(-216, -860 + i * 50, 432, 4, OL, { opacity: 0.12 });
      t.P("M-262,-890 L0,-1090 L262,-890 Z", "#EDF3FF", ST);
      t.P("M-262,-890 q26,40 52,0 q30,54 60,0 q24,34 50,0 q30,60 62,0 q26,36 52,0 q30,52 60,0 q26,40 52,0 q26,34 74,0 Z", "#EDF3FF", so({ "stroke-width": 5 }));
      [-120, 120].forEach(function(x2) {
        t.R(x2 - 44, -826, 88, 108, "#18204A", so({ "stroke-width": 6 }));
        t.R(x2 - 3, -826, 6, 108, OL);
        t.R(x2 - 54, -722, 108, 16, "#EDF3FF", so({ "stroke-width": 4 }));
      });
      t.R(-200, -420, 400, 420, "#A67F63");
      t.R(-200, -420, 400, 420, k.vgrad("#C49A78", "#94694F"));
      for (i = 0; i < 5; i++) t.R(-190 + i * 84, -420, 40, 392, "#FFFFFF", { opacity: 0.07 });
      t.R(-200, -28, 400, 28, "#5E4031", so({ "stroke-width": 4 }));
      var L = el("g", {}, k.body), q = T(L), lx = -d * 152;
      q.C(lx, -262, 330, "#FFD98A", { opacity: 0.2 });
      q.C(lx, -262, 200, "#FFE7A8", { opacity: 0.3 });
      t = T(k.body);
      t.R(lx - 4, -240, 8, 214, "#3A2C3E", so({ "stroke-width": 3 }));
      t.R(lx - 26, -34, 52, 12, "#3A2C3E", so({ "stroke-width": 3 }));
      t.P("M" + (lx - 26) + ",-300 h52 l18,62 h-88 Z", "#8A7A5E", ST);
      var hot = el("g", {}, k.body);
      T(hot).P("M" + (lx - 26) + ",-300 h52 l18,62 h-88 Z", "#FFE98A", ST);
      if (s.stove) {
        t.R(-46, -98, 96, 74, "#4A4F66", ST);
        t.R(-32, -78, 68, 34, "#FF9A3C", so({ rx: 6 }));
        t.R(-34, -140, 72, 44, "#C9CFDB", so({ rx: 10 }));
        t.R(-46, -132, 96, 9, "#8A90A8", so({ "stroke-width": 3 }));
        t.R(30, -330, 96, 72, "#FFF3D6", so({ "stroke-width": 6 }));
        t.P("M42,-270 l28,-36 l18,20 l12,-12 l18,28 Z", "#6FAE8B");
      }
      if (s.tv) {
        var V = el("g", {}, k.body), v = T(V), bx = d > 0 ? -60 : 30;
        v.R(bx - 118, -388, 236, 142, "#12162C", so({ rx: 8, "stroke-width": 7 }));
        v.R(bx - 104, -376, 208, 118, "#1E2444");
        var on = el("g", {}, V), o = T(on);
        o.R(bx - 104, -376, 208, 118, "#3FC1F0");
        o.C(bx - 50, -340, 22, "#FFE98A");
        o.P("M" + (bx - 104) + ",-258 l60,-62 l44,38 l50,-56 l54,50 v30 Z", "#6A3FD0");
        var f1 = el("g", {}, on), f2 = el("g", {}, on);
        T(f1).P("M" + (bx - 30) + ",-262 l24,-52 l24,52 Z", "#FF4FA3");
        T(f2).P("M" + (bx + 20) + ",-262 l24,-66 l24,66 Z", "#FFD45A");
        later(function(tl) {
          for (var u = 0, n = 0; u < 37; u += 0.357, n++) {
            tl.set(f1, { opacity: n % 2 }, u);
            tl.set(f2, { opacity: 1 - n % 2 }, u);
          }
          if (s.tvOut) {
            tl.set(V, { opacity: 1 }, 0);
            tl.set(V, { opacity: 0 }, s.tvOut);
          }
        });
        sw(on, s.tv);
      }
      if (s.bulbs) {
        var cs = ["#FF4FA3", "#FFD45A", "#5BE0C0", "#7B8CFF"];
        t.P("M-196,-412 q50,34 100,6 q50,34 98,4 q50,32 98,2 q50,30 96,-12", "none", { stroke: OL, "stroke-width": 4 });
        var B = [el("g", {}, k.body), el("g", {}, k.body)], bo = el("g", {}, k.body);
        for (i = 0; i < 12; i++) {
          x = -178 + i * 32;
          t.C(x, -388 + 6 * (i % 2), 10, "#5A5266", so({ "stroke-width": 3 }));
          T(bo).C(x, -388 + 6 * (i % 2), 17, cs[i % 4], { opacity: 0.35 });
          T(bo).C(x, -388 + 6 * (i % 2), 10, cs[i % 4], so({ "stroke-width": 3 }));
        }
        sw(bo, s.bulbs);
      }
      if (s.heat) {
        var hx = -d * 92;
        t.R(hx - 42, -92, 84, 62, "#C9CFDB", so({ rx: 8, "stroke-width": 5 }));
        for (i = 0; i < 4; i++) t.R(hx - 31 + i * 17, -82, 10, 42, "#6A7088", { rx: 4 });
        var ho = el("g", {}, k.body);
        for (i = 0; i < 4; i++) T(ho).R(hx - 31 + i * 17, -82, 10, 42, "#FF6A3C", { rx: 4 });
        T(ho).P("M" + (hx - 24) + ",-104 q-14,-16 0,-32 q14,-16 0,-32 M" + (hx + 14) + ",-104 q-14,-16 0,-32 q14,-16 0,-32", "none", { stroke: "#FFB48A", "stroke-width": 7, "stroke-linecap": "round" });
        sw(ho, s.heat);
      }
      var dk = T(k.body).R(-200, -420, 400, 420, "#0A1030");
      t = T(k.body);
      t.C(-d * 206, -238, 0, OL);
      later(function(tl) {
        s.lv.forEach(function(w, i2) {
          var a = w[1];
          if (!i2) {
            tl.set([L, hot], { opacity: a }, 0);
            tl.set(dk, { opacity: 0.68 * (1 - a) }, 0);
          } else {
            tl.to([L, hot], { opacity: a, duration: 0.12, ease: "none" }, w[0]);
            tl.to(dk, { opacity: 0.68 * (1 - a), duration: 0.12, ease: "none" }, w[0]);
          }
        });
      });
      var D0 = el("g", {}, k.body), D1 = el("g", {}, k.body);
      T(D0).R(d * 200 - 11, -306, 22, 306, "#8A4B2E", so({ "stroke-width": 5 }));
      T(D0).C(d * 200, -146, 6, "#FFD45A", so({ "stroke-width": 3 }));
      T(D1).P("M" + d * 194 + ",-306 l" + d * 74 + ",22 v300 l" + -d * 74 + ",-16 Z", "#8A4B2E", ST);
      T(D1).C(d * 252, -140, 7, "#FFD45A", so({ "stroke-width": 3 }));
      later(function(tl) {
        tl.set(D0, { opacity: 1 }, 0);
        tl.set(D1, { opacity: 0 }, 0);
        (s.door || []).forEach(function(w) {
          tl.set(D0, { opacity: 0 }, w[0]);
          tl.set(D1, { opacity: 1 }, w[0]);
          tl.set(D0, { opacity: 1 }, w[1]);
          tl.set(D1, { opacity: 0 }, w[1]);
        });
      });
    } else {
      var G = [30, 56, 84, 116].map(function(dp, n) {
        var g = el("g", {}, k.body), p = "M-200,-420 H200 V0 H-200 Z M", pt = [], j, z;
        for (j = 0; j <= 12; j++) pt.push([-200 + j * 33.3, -420 + dp * (j % 2 ? 1.5 : 0.7) * (0.8 + 0.4 * rnd(j, 5))]);
        for (j = 1; j <= 12; j++) pt.push([200 - dp * (j % 2 ? 1.35 : 0.6) * (0.8 + 0.4 * rnd(j, 6)), -420 + j * 35]);
        for (j = 1; j <= 12; j++) pt.push([200 - j * 33.3, -dp * (j % 2 ? 0.9 : 0.35) * (0.8 + 0.4 * rnd(j, 7))]);
        for (j = 1; j < 12; j++) pt.push([-200 + dp * (j % 2 ? 1.35 : 0.6) * (0.8 + 0.4 * rnd(j, 8)), -j * 35]);
        p += pt.map(function(a) {
          return a[0].toFixed(1) + "," + a[1].toFixed(1);
        }).join(" L") + " Z";
        T(g).P(p, "#DDF1FF", { "fill-rule": "evenodd", opacity: 0.86, stroke: "#8FC7F0", "stroke-width": 5, "stroke-linejoin": "round" });
        [[-150, -370], [150, -360], [-160, -60], [156, -70]].forEach(function(a) {
          for (z = 0; z < 3; z++) T(g).P("M" + (a[0] - 6 * (n + 2) * Math.cos(z * 1.047)) + "," + (a[1] - 6 * (n + 2) * Math.sin(z * 1.047)) + " L" + (a[0] + 6 * (n + 2) * Math.cos(z * 1.047)) + "," + (a[1] + 6 * (n + 2) * Math.sin(z * 1.047)), "none", { stroke: "#FFFFFF", "stroke-width": 6, "stroke-linecap": "round" });
        });
        g.style.opacity = "0";
        return g;
      });
      later(function(tl) {
        G.forEach(function(g) {
          tl.set(g, { opacity: 0 }, 0);
        });
        s.frost.forEach(function(w) {
          G.forEach(function(g, n) {
            tl.set(g, { opacity: n === w[1] - 1 ? 1 : 0 }, w[0]);
          });
          if (w[1] && w[0]) tl.fromTo(G[w[1] - 1], { scale: 1.1, svgOrigin: "0 -210" }, { scale: 1, svgOrigin: "0 -210", duration: 0.18, ease: "back.out(2)", immediateRender: false }, w[0]);
        });
      });
      t.P("M" + d * 200 + ",-306 V-420 H" + -d * 200 + " V0", "none", { stroke: OL, "stroke-width": 30, "stroke-linejoin": "round" });
      t.P("M" + d * 200 + ",-306 V-420 H" + -d * 200 + " V0", "none", { stroke: "#EDE3D2", "stroke-width": 18, "stroke-linejoin": "round" });
      t.R(-222, 0, 444, 30, "#7D86A8", so({ "stroke-width": 5 }));
      t.R(d * 212 - 18, -262, 36, 44, "#FFF3D6", so({ rx: 6, "stroke-width": 5 }));
      t.C(d * 212 - 6, -240, 4, OL);
      t.C(d * 212 + 6, -240, 4, OL);
    }
    return { top: -1090, w: 444, h: 1120, noLabel: true, outline: [[-222, 30], [-222, -900], [0, -1090], [222, -900], [222, 30]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
