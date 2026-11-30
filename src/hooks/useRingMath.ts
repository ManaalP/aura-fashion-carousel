/**
 * useRingMath.ts
 * Computes exact continuous 3D elliptical carousel transforms
 * 
 * Math from carousel.md:
 * theta_i = ((i - rot) / N) * 2 * PI          // 0 means directly at the front
 * depth   = (cos(theta) + 1) / 2              // 1 at front, 0 at back
 * x       = sin(theta) * RX                   // RX ~ 34vw desktop, 38vw mobile
 * y       = -(1 - depth) * RY                 // RY ~ 7vh : back models sit higher
 * scale   = 0.5 + 0.5 * depth                 // 1.0 front, 0.5 back
 * blur    = (1 - depth) * 7                   // px, 0 front, 7px back
 * opacity = 0.25 + 0.75 * depth^0.8           // back models dim but stay visible
 * zIndex  = round(depth * 100)                // front model draws on top
 * saturate= 0.55 + 0.45 * depth
 */

export interface RingModelTransform {
  x: number;
  y: number;
  scale: number;
  blur: number;
  opacity: number;
  zIndex: number;
  saturate: number;
  rotateY: number;
  depth: number;
}

export function computeRingTransform(
  index: number,
  rot: number,
  totalModels: number,
  rxPx: number,
  ryPx: number
): RingModelTransform {
  // Normalize theta
  const theta = (((index - rot) % totalModels + totalModels) % totalModels / totalModels) * 2 * Math.PI;

  // Depth: 1 directly in front (theta = 0 or 2PI), 0 directly at back (theta = PI)
  const depth = (Math.cos(theta) + 1) / 2;

  // Coordinates
  const x = Math.sin(theta) * rxPx;
  const y = -(1 - depth) * ryPx;

  // Scale: 1.0 at front, 0.52 at back
  const scale = 0.52 + 0.48 * depth;

  // Blur: 0px at front, 7px at back
  const blur = Math.max(0, (1 - depth) * 7);

  // Opacity: 1.0 front, 0.28 back
  const opacity = 0.28 + 0.72 * Math.pow(depth, 0.8);

  // Stacking order
  const zIndex = Math.round(depth * 100);

  // Saturation
  const saturate = 0.55 + 0.45 * depth;

  // Subtle 3D tilt
  const sinVal = Math.sin(theta);
  const rotateY = sinVal * 8; // -8deg to +8deg tilt

  return {
    x,
    y,
    scale,
    blur,
    opacity,
    zIndex,
    saturate,
    rotateY,
    depth,
  };
}
