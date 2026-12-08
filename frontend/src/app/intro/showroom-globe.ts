// Owner-supplied responsive showroom Canvas 2D globe, ported with cleanup on exit.
type GlobePoint = { lat: number; lon: number; cosLat: number; sinLat: number; size: number; bright: number; twinklePhase: number };

export function startShowroomGlobe(globeCanvas: HTMLCanvasElement, animated = true): () => void {
  const context = globeCanvas.getContext('2d');
  if (!context) return () => {};
  const gctx = context;
  const globeSpinning = animated;
  let globeAnimId = 0;
  let stopped = false;
  let lastPaint = -Infinity;
  function mulberry32(seed: number) {
    return function () {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const LAND_CLUSTERS = [
    [49, 10, 18, 9, 150, 1.35],
    [54, -2, 6, 4, 55, 1.3],
    [42, 14, 14, 5, 95, 1.25],
    [58, 22, 16, 7, 70, 1.0],
    [25, 54, 6, 5, 95, 1.65],
    [29, 44, 12, 8, 105, 1.3],
    [37, 36, 12, 5, 85, 1.25],
    [29, 12, 18, 6, 80, 1.1],
    [12, 16, 22, 12, 100, 0.8],
    [-10, 24, 14, 16, 85, 0.78],
    [-28, 24, 9, 6, 60, 1.1],
    [22, 79, 11, 11, 165, 1.35],
    [33, 112, 16, 11, 185, 1.4],
    [36, 138, 5, 6, 75, 1.45],
    [55, 65, 32, 10, 110, 0.85],
    [58, 115, 28, 10, 80, 0.75],
    [14, 103, 9, 8, 85, 1.1],
    [-3, 115, 16, 5, 70, 1.0],
    [-26, 134, 17, 10, 75, 0.95],
    [-34, 148, 6, 5, 55, 1.3],
    [40, -96, 24, 11, 185, 1.35],
    [41, -76, 9, 7, 110, 1.5],
    [35, -118, 7, 7, 85, 1.4],
    [56, -104, 28, 9, 75, 0.75],
    [21, -100, 9, 6, 75, 1.15],
    [72, -40, 12, 6, 45, 0.7],
    [-8, -60, 15, 13, 95, 0.85],
    [-23, -48, 10, 9, 95, 1.25],
    [-35, -62, 8, 12, 70, 1.05]
  ];

  const rand = mulberry32(20261208);
  const globePoints: GlobePoint[] = [];
  for (const [lat0, lon0, rx, ry, count, bright] of LAND_CLUSTERS) {
    for (let i = 0; i < count; i++) {
      const angle = rand() * Math.PI * 2;
      const dist = Math.pow(rand(), 0.58);
      const latDeg = Math.max(-82, Math.min(82, lat0 + Math.sin(angle) * ry * dist));
      const lonDeg = lon0 + Math.cos(angle) * rx * dist;
      const lat = (latDeg * Math.PI) / 180;
      const lon = (lonDeg * Math.PI) / 180;
      const isHub = rand() > 0.86;
      globePoints.push({
        lat,
        lon,
        cosLat: Math.cos(lat),
        sinLat: Math.sin(lat),
        size: isHub ? 1.1 + rand() * 0.85 : 0.45 + rand() * 0.65,
        bright: bright * (isHub ? 1.25 : 0.58 + rand() * 0.45),
        twinklePhase: rand() * Math.PI * 2
      });
    }
  }

  const UAE_HUB = { lat: (25.2 * Math.PI) / 180, lon: (55.3 * Math.PI) / 180 };
  const TRADE_TARGETS = [
    { lat: (51.5 * Math.PI) / 180, lon: (-0.1 * Math.PI) / 180 },
    { lat: (40.7 * Math.PI) / 180, lon: (-74.0 * Math.PI) / 180 },
    { lat: (35.7 * Math.PI) / 180, lon: (139.7 * Math.PI) / 180 },
    { lat: (1.3 * Math.PI) / 180, lon: (103.8 * Math.PI) / 180 },
    { lat: (45.5 * Math.PI) / 180, lon: (9.2 * Math.PI) / 180 }
  ];

  let globeAngle = -0.78;
  let lastGlobeTime = performance.now();
  const AXIAL_TILT = -0.34;
  const cosTilt = Math.cos(AXIAL_TILT);
  const sinTilt = Math.sin(AXIAL_TILT);

  function resizeGlobeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    const size = Math.min(680, Math.max(240, Math.round(globeCanvas.clientWidth * dpr)));
    if (globeCanvas.width !== size || globeCanvas.height !== size) {
      globeCanvas.width = size;
      globeCanvas.height = size;
    }
  }

  function project3D(lat: number, lon: number, rot: number) {
    const l = lon + rot;
    const cosLat = Math.cos(lat);
    const x0 = cosLat * Math.sin(l);
    const y0 = Math.sin(lat);
    const z0 = cosLat * Math.cos(l);
    const y = y0 * cosTilt - z0 * sinTilt;
    const z = y0 * sinTilt + z0 * cosTilt;
    return { x: x0, y: -y, z };
  }

  function drawGlobe(now: number) {
    if (stopped) return;
    if (now - lastPaint < 1000 / 30) { globeAnimId = requestAnimationFrame(drawGlobe); return; }
    lastPaint = now;
    const dt = Math.min(0.05, (now - lastGlobeTime) / 1000);
    lastGlobeTime = now;
    if (globeSpinning) {
      globeAngle += dt * 0.14;
    }

    const W = globeCanvas.width;
    const H = globeCanvas.height;
    const cx = W * 0.5;
    const cy = H * 0.5;
    const R = W * 0.488;

    gctx.clearRect(0, 0, W, H);

    const domeGrad = gctx.createRadialGradient(cx, cy * 0.65, R * 0.2, cx, cy, R);
    domeGrad.addColorStop(0, "rgba(8, 22, 42, 0.04)");
    domeGrad.addColorStop(0.76, "rgba(8, 20, 38, 0.05)");
    domeGrad.addColorStop(0.92, "rgba(245, 184, 88, 0.09)");
    domeGrad.addColorStop(0.975, "rgba(255, 220, 145, 0.30)");
    domeGrad.addColorStop(1, "rgba(255, 210, 120, 0)");
    gctx.fillStyle = domeGrad;
    gctx.beginPath();
    gctx.arc(cx, cy, R, 0, Math.PI * 2);
    gctx.fill();

    gctx.save();
    gctx.lineWidth = Math.max(0.7, W * 0.0012);
    gctx.strokeStyle = "rgba(245, 198, 118, 0.11)";

    for (let latDeg = -45; latDeg <= 75; latDeg += 20) {
      const lat = (latDeg * Math.PI) / 180;
      gctx.beginPath();
      let started = false;
      for (let lonDeg = -180; lonDeg <= 180; lonDeg += 6) {
        const p = project3D(lat, (lonDeg * Math.PI) / 180, globeAngle);
        if (p.z > 0.02) {
          const sx = cx + p.x * R;
          const sy = cy + p.y * R;
          if (!started) { gctx.moveTo(sx, sy); started = true; }
          else gctx.lineTo(sx, sy);
        } else {
          started = false;
        }
      }
      gctx.stroke();
    }

    for (let lonDeg = 0; lonDeg < 360; lonDeg += 24) {
      const lon = (lonDeg * Math.PI) / 180;
      gctx.beginPath();
      let started = false;
      for (let latDeg = -75; latDeg <= 85; latDeg += 5) {
        const p = project3D((latDeg * Math.PI) / 180, lon, globeAngle);
        if (p.z > 0.02) {
          const sx = cx + p.x * R;
          const sy = cy + p.y * R;
          if (!started) { gctx.moveTo(sx, sy); started = true; }
          else gctx.lineTo(sx, sy);
        } else {
          started = false;
        }
      }
      gctx.stroke();
    }
    gctx.restore();

    gctx.save();
    gctx.globalCompositeOperation = "source-over";
    const scalePx = W / 752;
    const tSec = now * 0.0018;

    for (let i = 0; i < globePoints.length; i++) {
      const pt = globePoints[i];
      const l = pt.lon + globeAngle;
      const x0 = pt.cosLat * Math.sin(l);
      const y0 = pt.sinLat;
      const z0 = pt.cosLat * Math.cos(l);
      const y = y0 * cosTilt - z0 * sinTilt;
      const z = y0 * sinTilt + z0 * cosTilt;
      if (z <= -0.02) continue;

      const sx = cx + x0 * R;
      const sy = cy - y * R;

      const rim = Math.pow(1 - Math.max(0, z), 1.45);
      const upperBoost = Math.max(0.35, 1.25 - (sy / H) * 0.95);
      const twinkle = 0.85 + 0.15 * Math.sin(tSec + pt.twinklePhase);
      const alpha = Math.min(0.95, (0.28 + rim * 0.65) * upperBoost * pt.bright * twinkle);
      const rad = pt.size * scalePx * (0.78 + z * 0.42);

      if (rad > 1.15 * scalePx) {
        gctx.fillStyle = "rgba(255, 194, 96, " + (alpha * 0.18).toFixed(3) + ")";
        gctx.beginPath();
        gctx.arc(sx, sy, rad * 2.3, 0, Math.PI * 2);
        gctx.fill();
      }

      gctx.fillStyle = "rgba(255, 224, 152, " + alpha.toFixed(3) + ")";
      gctx.beginPath();
      gctx.arc(sx, sy, rad, 0, Math.PI * 2);
      gctx.fill();
    }

    gctx.lineWidth = Math.max(0.9, 1.35 * scalePx);
    for (let i = 0; i < TRADE_TARGETS.length; i++) {
      const dst = TRADE_TARGETS[i];
      gctx.beginPath();
      let started = false;
      const steps = 28;
      for (let s = 0; s <= steps; s++) {
        const f = s / steps;
        const lat = UAE_HUB.lat * (1 - f) + dst.lat * f;
        let dLon = dst.lon - UAE_HUB.lon;
        if (dLon > Math.PI) dLon -= Math.PI * 2;
        if (dLon < -Math.PI) dLon += Math.PI * 2;
        const lon = UAE_HUB.lon + dLon * f;
        const lift = 1 + Math.sin(f * Math.PI) * 0.055;
        const p = project3D(lat, lon, globeAngle);
        if (p.z > 0.05) {
          const sx = cx + p.x * R * lift;
          const sy = cy + p.y * R * lift;
          if (!started) { gctx.moveTo(sx, sy); started = true; }
          else gctx.lineTo(sx, sy);
        } else {
          started = false;
        }
      }
      gctx.strokeStyle = "rgba(255, 214, 132, 0.26)";
      gctx.stroke();
    }
    gctx.restore();

    const rimStroke = gctx.createLinearGradient(0, 0, 0, H * 0.78);
    rimStroke.addColorStop(0, "rgba(255, 232, 175, 0.85)");
    rimStroke.addColorStop(0.5, "rgba(245, 190, 95, 0.45)");
    rimStroke.addColorStop(1, "rgba(245, 180, 80, 0)");
    gctx.strokeStyle = rimStroke;
    gctx.lineWidth = Math.max(1.8, 3.0 * scalePx);
    gctx.beginPath();
    gctx.arc(cx, cy, R - 1, 0, Math.PI * 2);
    gctx.stroke();

    if (animated) globeAnimId = requestAnimationFrame(drawGlobe);
  }

  resizeGlobeCanvas();
  drawGlobe(performance.now());
  return () => { stopped = true; cancelAnimationFrame(globeAnimId); gctx.clearRect(0, 0, globeCanvas.width, globeCanvas.height); };
}
