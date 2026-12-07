# Ribal Transport — Assets

Copy the `public/` folder into the project root.

All raster files are **lossless WebP** masters. They are intended as sources for `next/image`,
which generates optimized, resized variants at request time (served size is controlled by `sizes`).

## Vehicles — `public/images/vehicles/`
| File | Size | Notes |
|---|---|---|
| `ford-transit-white-ribal.webp` | 1153×776 | **Primary hero vehicle.** White Transit with the approved logo (green + gold), full side width. |
| `mercedes-sprinter-black-ribal.webp` | 1043×600 | Black Sprinter with the dark-background logo (cream + gold), full side width. |
| `ford-transit-white.webp` | 1153×776 | Plain white Transit (no logo). |
| `mercedes-sprinter-black.webp` | 1043×600 | Plain black Sprinter (no logo). |

All vehicles: transparent background, tightly cropped, facing LEFT, wheels touch the bottom edge,
body fully opaque (alpha 255), glass opaque, anti-aliased edges only on the outline.

## Wheel layers — `public/images/vehicles/wheels/`
Transparent overlays (stored at 2× for sharpness) that make the wheels visibly roll during the drive-in.
Two layers per wheel, front + rear, for both vans (they also fit the plain no-logo vans — same geometry):
- `*-rim.webp` — full steel rim with the complete ring of holes, rectified to a circle. Rotates while driving,
  fades out at the very end so the original photo wheel is shown at rest.
- `*-blur.webp` — rotationally blurred rim (spin blur) for the fastest first part of the drive-in.

Placement and geometry: `reference/vehicle-wheels.json`
(hub centre as % of the vehicle image, `sizePct` = layer width as % of the vehicle width,
plane rotate/scaleX, `spinDegPerVehicleWidth`).
`reference/drive-in-demo.html` is the working, dependency-free reference (open it locally and click a van).

Technique: each wheel layer is a square element centred on the hub:
`transform: translate(-50%,-50%) rotate(planeRotateDeg) scaleX(planeScaleX)` projects the circle onto the wheel's
ellipse. The inner `<img>` of the rim layer rotates with the SAME duration + easing as the drive-in, from
`rotate(spinDegPerVehicleWidth × travel)` to `rotate(0)` (rolling without slip; moving left ⇒ positive → 0).
Timing used in the demo (2.2 s, `cubic-bezier(.33,1,.68,1)`):
rim opacity 1 from 0–85% → 0 at 100%; blur opacity 1 from 0–12% → 0 at 30%; subtle suspension bob on the chassis.

## Brand — `public/images/brand/`
| File | Size | Use |
|---|---|---|
| `ribal-logo.webp` / `.svg` | 721×211 | Approved logo: #10200F green + gold arc/divider/"TRANSPORT", transparent. For light backgrounds. |
| `ribal-logo-dark.webp` / `.svg` | 895×326 | Logo on a #10200F rounded box (cream + gold). |
| `ribal-logo-dark-transparent.webp` / `.svg` | 721×211 | Cream + gold, transparent. For dark backgrounds (e.g. #10200F header/footer). |

Colors: green `#10200F`, gold `#C59943`, cream `#FBF3E9`.

Note: the SVG files are auto-traced from the raster logo (good up to ~3× display size).
Replace them with the designer's original vector file when available.

## Audio — `public/audio/`
`van-horn.mp3` is not included yet (licensed, < 1 s).
