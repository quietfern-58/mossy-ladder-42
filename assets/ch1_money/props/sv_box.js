(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#1B2233", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  S.registerProp("ch1_money/sv_box", function(s, k) {
    var ev = s.ev || {}, G = el("g", {}, k.body), t = T(G), i, g, keys = s.keys;
    var st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" };
    var arm = el("g", {}, G);
    T(arm).P("M40,-150 q30,-60 74,-46 q34,10 40,44", "none", { stroke: OL, "stroke-width": 30, "stroke-linecap": "round" });
    T(arm).P("M40,-150 q30,-60 74,-46 q34,10 40,44", "none", { stroke: "#FF4FA3", "stroke-width": 19, "stroke-linecap": "round" });
    T(arm).C(155, -146, 17, "#FF4FA3", { stroke: OL, "stroke-width": 6 });
    later(function(tl) {
      tl.fromTo(arm, { rotation: -4, svgOrigin: "40 -150" }, { rotation: 7, svgOrigin: "40 -150", duration: 0.13, repeat: 2, yoyo: true, ease: "none", immediateRender: false }, 0);
      tl.set(arm, { opacity: 0 }, ev.arm);
    });
    t.R(-100, -150, 200, 150, k.vgrad("#C98A4B", "#9C6431"), st);
    for (i = 1; i < 4; i++) t.R(-100, -150 + i * 38, 200, 5, "#7A4A22");
    t.R(-100, -150, 22, 150, "#B2763B", st);
    t.R(78, -150, 22, 150, "#B2763B", st);
    t.R(-109, -172, 218, 26, "#D79C5C", Object.assign({ rx: 4 }, st));
    for (i = 0; i < 6; i++) {
      g = el("g", {}, G);
      T(g).C(-90 + i * 36, -160, 6, "#C9CED8", { stroke: OL, "stroke-width": 3 });
      if (i === 1 || i === 4) (function(e, d) {
        later(function(tl) {
          tl.fromTo(e, { x: 0, y: 0 }, { x: d * 50, y: -120, duration: 0.3, ease: "power2.out", immediateRender: false }, ev.pop);
          tl.fromTo(e, { x: d * 50, y: -120 }, { x: d * 90, y: 160, duration: 0.4, ease: "power2.in", immediateRender: false }, ev.pop + 0.3);
          tl.set(e, { opacity: 0 }, ev.pop + 0.9);
        });
      })(g, i === 1 ? -1 : 1);
    }
    var cr = el("g", {}, G), eye = null;
    T(cr).P("M-74,-84 L-40,-106 L-14,-90 L14,-108 L42,-88 L74,-96 L48,-50 L18,-60 L-8,-40 L-36,-58 Z", "#140A14", { stroke: OL, "stroke-width": 5, "stroke-linejoin": "round" });
    k.noshard(el("ellipse", { cx: 0, cy: -75, rx: 48, ry: 20, fill: "#FF4FA3", opacity: 0.35 }, cr));
    eye = el("g", {}, cr);
    T(eye).C(-19, -75, 12, "#FFF1A8");
    T(eye).C(18, -77, 12, "#FFF1A8");
    T(eye).C(-17, -74, 5, "#140A14");
    T(eye).C(20, -76, 5, "#140A14");
    show(cr, ev.crack);
    later(function(tl) {
      tl.fromTo(cr, { scale: 0.3, svgOrigin: "0 -75" }, { scale: 1, svgOrigin: "0 -75", duration: 0.3, ease: "back.out(2)", immediateRender: false }, ev.crack);
      steps(tl, eye, ev.eye || [[0, 0, 0]], function(q) {
        return { x: q[1], y: q[2] };
      });
    });
    var ch = function(d, at) {
      var c = el("g", {}, G);
      [[OL, 20, ""], ["#AEB6C6", 12, ""], [OL, 4, "6 12"]].forEach(function(q) {
        el("path", { d, fill: "none", stroke: q[0], "stroke-width": q[1], "stroke-dasharray": q[2] }, c);
      });
      show(c, at);
    };
    ch("M-104,-40 L104,-30", ev.chain[0]);
    ch("M-104,-134 L104,-22", ev.chain[1]);
    ch("M104,-134 L-104,-22", ev.chain[2]);
    var pl = el("g", {}, G);
    T(pl).P("M-15,-140 v-14 a15,15 0 0 1 30,0 v14", "none", { stroke: OL, "stroke-width": 15 });
    T(pl).P("M-15,-140 v-14 a15,15 0 0 1 30,0 v14", "none", { stroke: "#C9CED8", "stroke-width": 7 });
    T(pl).R(-24, -146, 48, 38, "#F2B33D", Object.assign({ rx: 6 }, st));
    T(pl).C(0, -128, 5, OL);
    show(pl, ev.lock);
    var tp = el("g", {}, G);
    T(tp).P("M-109,-176 h36 v60 h-36 Z M109,-176 h-36 v60 h36 Z", "#DDE3EA", { stroke: OL, "stroke-width": 4 });
    T(tp).P("M-106,-60 L106,-76 v18 L-106,-42 Z", "#DDE3EA", { stroke: OL, "stroke-width": 4 });
    show(tp, ev.tape);
    var rp = el("g", {}, G);
    T(rp).P("M-44,-174 V0 M44,-174 V0", "none", { stroke: OL, "stroke-width": 14 });
    T(rp).P("M-44,-174 V0 M44,-174 V0", "none", { stroke: "#E8C789", "stroke-width": 8 });
    show(rp, ev.rope);
    G.appendChild(cr);
    var a2 = el("g", {}, G);
    T(a2).P("M30,-96 q60,-20 70,-66", "none", { stroke: OL, "stroke-width": 22, "stroke-linecap": "round" });
    T(a2).P("M30,-96 q60,-20 70,-66", "none", { stroke: "#FF4FA3", "stroke-width": 13, "stroke-linecap": "round" });
    T(a2).C(100, -164, 12, "#FF4FA3", { stroke: OL, "stroke-width": 5 });
    show(a2, ev.snatch[0], ev.snatch[1]);
    later(function(tl) {
      tl.fromTo(a2, { scale: 0.2, svgOrigin: "30 -96" }, { scale: 1, svgOrigin: "30 -96", duration: 0.13, ease: "power2.out", immediateRender: false }, ev.snatch[0]);
      tl.fromTo(a2, { scale: 1, svgOrigin: "30 -96" }, { scale: 0.2, svgOrigin: "30 -96", duration: 0.16, ease: "power2.in", immediateRender: false }, ev.snatch[1] - 0.17);
    });
    later(function(tl) {
      steps(tl, G, keys, function(q) {
        return { x: q[1], y: q[2], scaleX: q[3], scaleY: q[4], rotation: q[5], svgOrigin: "0 0" };
      });
      tl.set(G, { opacity: 0 }, ev.end);
    });
    return box(200, 172);
  });
})(typeof window !== "undefined" ? window : globalThis);
