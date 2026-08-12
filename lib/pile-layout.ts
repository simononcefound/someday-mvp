/** Deterministic offsets so piles look tossed, not randomly re-rolled on render. */

const ROTATIONS = [-14, 8, -6, 12, -10, 5, -16, 9, -4, 11, -8, 7];
const DX = [-18, 22, -8, 14, -26, 10, 6, -12, 20, -4, 16, -22];
const DY = [10, -14, 18, -6, 8, -16, 12, -10, 4, -18, 14, -8];
const SCALES = [0.92, 1, 0.96, 1.04, 0.9, 0.98, 1.02, 0.94];

export type PilePose = {
  rotate: number;
  x: number;
  y: number;
  scale: number;
  z: number;
};

export function pilePose(index: number, opts?: { amp?: number }): PilePose {
  const amp = opts?.amp ?? 1;
  return {
    rotate: ROTATIONS[index % ROTATIONS.length] * amp,
    x: DX[index % DX.length] * amp,
    y: DY[index % DY.length] * amp,
    scale: SCALES[index % SCALES.length],
    z: index + 1,
  };
}

export function fanPose(
  index: number,
  total: number,
  opts?: { spread?: number; tilt?: number },
): PilePose {
  const spread = opts?.spread ?? 22;
  const tilt = opts?.tilt ?? 4.5;
  const mid = (total - 1) / 2;
  const offset = index - mid;
  return {
    rotate: offset * tilt + (index % 2 === 0 ? -1.5 : 1.5),
    x: offset * spread,
    y: Math.abs(offset) * 3,
    scale: 1 - Math.abs(offset) * 0.02,
    z: index + 1,
  };
}

export type CollagePose = {
  left: string;
  top: string;
  width: string;
  rotate: number;
  z: number;
};

const ROW_STEP = 158;

/** Mobile-first collage: two loose columns with tossed angles. */
export function collagePose(index: number): CollagePose {
  const row = Math.floor(index / 2);
  const col = index % 2;
  const leftBase = col === 0 ? 1 : 47;
  const leftJitter = DX[index % DX.length] * 0.2;
  const topJitter = DY[index % DY.length] * 0.35;

  return {
    left: `calc(${leftBase}% + ${leftJitter}px)`,
    top: `${row * ROW_STEP + topJitter}px`,
    width: index % 5 === 0 ? "48%" : "44%",
    rotate: ROTATIONS[index % ROTATIONS.length] * 0.85,
    z: index + 1,
  };
}

export function collageMinHeight(count: number): number {
  const rows = Math.max(1, Math.ceil(count / 2));
  return rows * ROW_STEP + 120;
}
