"use client";
import { useEffect, useRef } from "react";

const rad = Math.PI / 180;
const at = (lat, lon) => { const a = lat * rad, o = lon * rad; return [Math.cos(a) * Math.sin(o), Math.sin(a), Math.cos(a) * Math.cos(o)]; };
const home = at(50.78, -3);
// Spread-out points the signal reaches. They illustrate reach, not a list of clients.
const far = [[25, 55], [41, -74], [6, 3], [64, -22], [19, 73], [-12, -40], [60, 40], [35, 20]].map(([a, o]) => at(a, o));
const sphere = Array.from({ length: 900 }, (_, i) => {
  const y = 1 - (2 * i + 1) / 900, r = Math.sqrt(1 - y * y), t = i * 2.39996;
  return [Math.cos(t) * r, y, Math.sin(t) * r];
});

// A turning dotted globe with calls arcing out from East Devon.
export default function Globe() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, x = c.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const draw = (now) => {
      const size = Math.round(c.clientWidth * Math.min(2, window.devicePixelRatio));
      if (c.width !== size) c.width = c.height = size;
      const R = size * 0.38, m = size / 2, spin = Math.sin(now / 5000) * 0.8 + 0.05, tilt = 0.45;
      const project = ([px, py, pz], h = 1) => {
        const xr = px * Math.cos(spin) - pz * Math.sin(spin), zr = px * Math.sin(spin) + pz * Math.cos(spin);
        const yr = py * Math.cos(tilt) - zr * Math.sin(tilt), z = py * Math.sin(tilt) + zr * Math.cos(tilt);
        return [m + xr * R * h, m - yr * R * h, z];
      };
      x.clearRect(0, 0, size, size);
      for (const p of sphere) {
        const [a, b, z] = project(p);
        x.fillStyle = `rgba(124,198,255,${z > 0 ? 0.2 + z * 0.6 : 0.07})`;
        x.beginPath(); x.arc(a, b, size * 0.0033, 0, 7); x.fill();
      }
      far.forEach((end, n) => {
        const t = still ? 1 : (now / 2600 + n / far.length) % 1;
        const point = (k) => {
          const v = home.map((s, i) => s * (1 - k) + end[i] * k), len = Math.hypot(...v);
          return project(v.map((q) => q / len), 1 + Math.sin(k * Math.PI) * 0.28);
        };
        const head = Math.min(1, t * 1.5), tail = Math.max(0, t * 1.5 - 0.6);
        x.strokeStyle = "#ff6b6b"; x.lineWidth = size * 0.004; x.lineCap = "round";
        x.beginPath();
        for (let k = still ? 0 : tail; k <= head; k += 0.02) { const [a, b] = point(k); x.lineTo(a, b); }
        x.stroke();
        const [a, b, z] = project(end);
        if (z > 0 && head === 1) {
          x.fillStyle = "#fff"; x.beginPath(); x.arc(a, b, size * 0.008, 0, 7); x.fill();
          x.strokeStyle = `rgba(255,255,255,${1 - t})`; x.beginPath(); x.arc(a, b, size * (0.008 + (t - 0.66) * 0.09 + 0.001), 0, 7); x.stroke();
        }
      });
      const [a, b] = project(home);
      x.fillStyle = "#008cff"; x.beginPath(); x.arc(a, b, size * 0.018, 0, 7); x.fill();
      x.fillStyle = "#fff"; x.font = `700 ${size * 0.028}px sans-serif`; x.textAlign = "center"; x.fillText("NICK", a, b - size * 0.032);
      if (!still) raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(draw); });
    io.observe(c);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return <canvas ref={ref} className="on-globe" role="img" aria-label="A globe with video calls reaching out from East Devon" />;
}
