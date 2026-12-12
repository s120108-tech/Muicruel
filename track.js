function isSkin(r, g, b) {
  return r > 85 && g > 35 && b > 20 && r > g && r > b && (r - g) > 12;
}
window.scanHands = function(d, prev, isDual) {
  let xL = 0, yL = 0, cL = 0, xR = 0, yR = 0, cR = 0;
  for (let i = 0; i < d.length; i += 16) {
    const diff = Math.abs(d[i] - prev[i]) + Math.abs(d[i+1] - prev[i+1]);
    if (diff > 55 && isSkin(d[i], d[i+1], d[i+2])) {
      const mx = 64 - ((i / 4) % 64), my = Math.floor((i / 4) / 64);
      if (!isDual || mx < 32) { xL += mx; yL += my; cL++; }
      else { xR += mx; yR += my; cR++; }
    }
  }
  return {
    L: cL > 10 ? { x: (xL / cL) * 10, y: (yL / cL) * 10 } : null,
    R: cR > 10 ? { x: (xR / cR) * 10, y: (yR / cR) * 10 } : null
  };
};
