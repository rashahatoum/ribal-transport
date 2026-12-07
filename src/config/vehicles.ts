/**
 * Vehicle photos and wheel-layer geometry for the drive-in animation.
 * Ported 1:1 from `reference/vehicle-wheels.json` (measured on the lossless
 * masters in `public/images/vehicles/`). Add a vehicle by adding an entry here;
 * no component changes are needed.
 */

export type WheelPosition = "front" | "rear";

export type VehicleWheel = {
  position: WheelPosition;
  /** Full steel rim, rectified to a circle; rotates while driving. */
  rimSrc: string;
  /** Rotationally blurred rim, shown while the van is fastest. */
  blurSrc: string;
  /** Hub centre as a percentage of the vehicle image width / height. */
  leftPct: number;
  topPct: number;
  /** Layer width as a percentage of the vehicle image width (layers are square). */
  sizePct: number;
  /** Hub centre and wheel diameter in source pixels (reference only). */
  centerPx: readonly [number, number];
  diameterPx: number;
  /** Projects the circular layer onto the wheel's ellipse in the photo. */
  planeRotateDeg: number;
  planeScaleX: number;
};

export type VehicleConfig = {
  src: string;
  width: number;
  height: number;
  /** Rim rotation (deg) for a travel distance of one vehicle width: rolling without slip. */
  spinDegPerVehicleWidth: number;
  /**
   * Right edge of a front-only crop (mobile hero), as a percentage of the image
   * width: just after the logo's R monogram and its gold arc.
   */
  cropEndPct?: number;
  wheels: readonly VehicleWheel[];
};

export const vehicles = {
  transit: {
    src: "/images/vehicles/ford-transit-white-ribal.webp",
    width: 1153,
    height: 776,
    spinDegPerVehicleWidth: 612,
    // R monogram + gold arc end at x ≈ 899 of 1153 px; the divider starts at 902.
    cropEndPct: 78.1,
    wheels: [
      {
        position: "front",
        rimSrc: "/images/vehicles/wheels/ford-transit-white-ribal-front-rim.webp",
        blurSrc: "/images/vehicles/wheels/ford-transit-white-ribal-front-blur.webp",
        leftPct: 46.543,
        topPct: 85.321,
        sizePct: 12.17,
        centerPx: [536.65, 662.09],
        diameterPx: 140.32,
        planeRotateDeg: 1.23,
        planeScaleX: 0.5932,
      },
      {
        position: "rear",
        rimSrc: "/images/vehicles/wheels/ford-transit-white-ribal-rear-rim.webp",
        blurSrc: "/images/vehicles/wheels/ford-transit-white-ribal-rear-blur.webp",
        leftPct: 90.77,
        topPct: 79.077,
        sizePct: 9.994,
        centerPx: [1046.58, 613.64],
        diameterPx: 115.23,
        planeRotateDeg: 0.17,
        planeScaleX: 0.5009,
      },
    ],
  },
  sprinter: {
    src: "/images/vehicles/mercedes-sprinter-black-ribal.webp",
    width: 1043,
    height: 600,
    spinDegPerVehicleWidth: 753,
    wheels: [
      {
        position: "front",
        rimSrc: "/images/vehicles/wheels/mercedes-sprinter-black-ribal-front-rim.webp",
        blurSrc: "/images/vehicles/wheels/mercedes-sprinter-black-ribal-front-blur.webp",
        leftPct: 41.394,
        topPct: 86.282,
        sizePct: 10.116,
        centerPx: [431.74, 517.69],
        diameterPx: 105.51,
        planeRotateDeg: 3.15,
        planeScaleX: 0.6713,
      },
      {
        position: "rear",
        rimSrc: "/images/vehicles/wheels/mercedes-sprinter-black-ribal-rear-rim.webp",
        blurSrc: "/images/vehicles/wheels/mercedes-sprinter-black-ribal-rear-blur.webp",
        leftPct: 87.292,
        topPct: 81.399,
        sizePct: 8.433,
        centerPx: [910.45, 488.4],
        diameterPx: 87.96,
        planeRotateDeg: 0.2,
        planeScaleX: 0.5833,
      },
    ],
  },
} as const satisfies Record<string, VehicleConfig>;

export type VehicleId = keyof typeof vehicles;

/**
 * Drive-in motion, from the approved `reference/drive-in-demo.html`. Movement and
 * wheel spin share one duration and easing so the wheels roll without slipping.
 * Keyframe percentages (rim/blur hand-off, suspension) live in the CSS module.
 */
export const driveIn = {
  durationMs: 2200,
  easing: "cubic-bezier(0.33, 1, 0.68, 1)",
  /** Start offset in vehicle widths (enters from the right). */
  travel: 1.1,
} as const;

/** Horn played once when a drive-in completes. Optional: missing file = silence. */
export const horn = {
  src: "/audio/van-horn.mp3",
  gain: 0.5,
} as const;
