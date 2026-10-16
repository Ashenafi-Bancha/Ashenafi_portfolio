/**
 * Shared, mutable hero state written by the Hero section (scroll + pointer)
 * and read every frame by the 3D scene. Plain object: no React re-renders.
 */
export const heroState = {
  progress: 0, // 0 = globe, 1 = grid
  mouse: { x: 0, y: 0 }, // normalized -1..1
  inView: true,
};

export const GLOBE_RADIUS = 1.9;

/** Latitude/longitude to a point on the globe (same convention as the shader rotation). */
export const latLonToVec3 = (lat: number, lon: number, radius = GLOBE_RADIUS): [number, number, number] => {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return [-radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta)];
};

export const cities = {
  addis: { name: 'Addis Ababa', lat: 9.03, lon: 38.74 },
  denver: { name: 'Denver', lat: 39.74, lon: -104.99 },
  rome: { name: 'Rome', lat: 41.9, lon: 12.5 },
};
