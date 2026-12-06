export default async function build(ctx) {
  let s = ctx.seed || 7;
  const rnd = () => { s = (s * 16807) % 2147483647; return (s % 100000) / 100000; };
  const base = [];
  for (let i = 0; i < 450; i++) {
    const r = 4.6 * Math.sqrt(rnd()), a = rnd() * 6.283;
    base.push([r * Math.cos(a), 0.02 + rnd() * 0.04, r * Math.sin(a), rnd() < 0.15 ? '#cfd8e6' : '#f2f5fa', 0.08]);
  }
  for (let i = 0; i < 180; i++) {
    const x = 1 + rnd() * 4.75, z = (rnd() - 0.5) * 1.6;
    base.push([x, 0.03, z, rnd() < 0.5 ? '#8a6a4a' : '#a07c58', 0.09]);
  }
  for (let y = 0; y < 3.5; y += 0.12)
    for (const [dx, dz] of [[-0.15,-0.15],[0.15,-0.15],[-0.15,0.15],[0.15,0.15],[0,-0.15],[0,0.15],[-0.15,0],[0.15,0]])
      base.push([dx, y, dz, '#7a5232', 0.08]);
  const R = 0.6, cy = 4.1, red = '#c8323c', dark = '#8e1f28';
  for (let x = -1; x <= 1.001; x += 0.1) {
    for (let z = -R; z <= R + 0.001; z += 0.1) base.push([x, 3.5, z, dark, 0.07]);
    for (let y = 3.5; y <= cy; y += 0.1) { base.push([x, y, -R, red, 0.08]); base.push([x, y, R, red, 0.08]); }
    for (let a = 0; a <= Math.PI + 0.001; a += 0.13) base.push([x, cy + R * Math.sin(a), R * Math.cos(a), red, 0.08]);
  }
  for (const ex of [-1.02, 1.02]) {
    for (let z = -R; z <= R; z += 0.09) {
      for (let y = 3.5; y <= cy + Math.sqrt(Math.max(0, R * R - z * z)); y += 0.09) {
        const slot = ex > 0 && Math.abs(z) < 0.35 && Math.abs(y - 4.15) < 0.05;
        base.push([ex, y, z, slot ? '#1a1010' : (ex > 0 ? '#d64550' : dark), 0.07]);
      }
    }
  }
  for (let i = 0; i < 120; i++) {
    const x = -1 + rnd() * 2, a = Math.PI / 2 + (rnd() - 0.5) * 1.6;
    base.push([x, cy + (R + 0.05) * Math.sin(a), (R + 0.05) * Math.cos(a), '#ffffff', 0.09]);
  }
  for (let i = 0; i < 5; i++) {
    const a = i * 1.2566 + Math.PI / 2;
    for (let t = 0; t < 0.35; t += 0.05) base.push([0, 4.95 + t * Math.sin(a), t * Math.cos(a), '#f4c542', 0.06]);
  }
  const pine = (px, pz, h) => {
    for (let i = 0; i < 230; i++) {
      const y = rnd() * h, r = (1 - y / h) * h * 0.38 * Math.sqrt(rnd()), a = rnd() * 6.283;
      const snowy = rnd() < 0.22 && y > 0.3;
      base.push([px + r * Math.cos(a), y + 0.3, pz + r * Math.sin(a), snowy ? '#f4f7fb' : (rnd() < 0.5 ? '#2f6b45' : '#24563a'), 0.09]);
    }
    for (let y = 0; y < 0.3; y += 0.08) base.push([px, y, pz, '#6b4a2e', 0.08]);
  };
  pine(-3.2, -2.6, 3.2); pine(-3.6, 2.4, 2.5); pine(2.8, -3.4, 2.2);

  const frames = [];
  const N = 8;
  const budget = Math.floor(30000 / N);
  for (let f = 0; f < N; f++) {
    const d = base.slice(0, budget - 400);
    const ang = f >= 4 ? Math.min(1, (f - 3) / 2) * Math.PI / 2 : 0;
    for (let t = 0; t < 0.8; t += 0.07) {
      const fx = -0.6 - t * Math.cos(ang), fy = 3.9 + t * Math.sin(ang);
      d.push([fx, fy, R + 0.08, '#e8e0d0', 0.05]);
      if (t > 0.45) for (let w = 0.05; w < 0.3; w += 0.07)
        d.push([fx - w * Math.sin(ang), fy + w * Math.cos(ang), R + 0.08, '#f4c542', 0.06]);
    }
    for (let k = 0; k < 2; k++) {
      const p = ((f + k * 4) % N) / N;
      if (p < 0.1) continue;
      const lx = 1.1 + p * 1.5, ly = 4.15 + p * 9, lz = Math.sin(p * 9 + k) * 0.6;
      for (let u = -0.22; u <= 0.22; u += 0.06)
        for (let v = -0.14; v <= 0.14; v += 0.06)
          d.push([lx, ly + v, lz + u, Math.abs(v - (0.14 - Math.abs(u) * 0.6)) < 0.04 ? '#c8323c' : '#f3ead6', 0.055]);
    }
    for (let i = 0; i < 40; i++) {
      const sx = ((i * 37) % 100) / 100 * 10 - 5, sz = ((i * 53) % 100) / 100 * 10 - 5;
      const sy = 14 - (((i * 71) % 100) / 100 * 14 + f * 1.2) % 14;
      d.push([sx, sy, sz, '#ffffff', 0.05]);
    }
    frames.push(d);
  }
  return { frames, fps: 4 };
}