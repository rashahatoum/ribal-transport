import Image from "next/image";
import { useId, type CSSProperties } from "react";
import { driveIn, vehicles, type VehicleId } from "@/config/vehicles";
import { cx } from "@/lib/cx";
import { DriveInButton } from "./drive-in-button";
import styles from "./vehicle-drive-in.module.css";

export type VehicleDriveInLabels = {
  /** Accessible name of the replay button. */
  replay: string;
  /** Alt text of the vehicle photo. */
  alt: string;
  /** Optional visible hint below the van; also describes the button. */
  hint?: string;
};

type VehicleDriveInProps = {
  vehicle?: VehicleId;
  /** True when the photo is the page's LCP image (hero): preloads it. */
  priority?: boolean;
  labels: VehicleDriveInLabels;
  /**
   * Rendered width of the photo. Default fits the planned hero: about half of
   * the 80rem page container beside the quote form on desktop (capped at
   * 640px), 45vw on large screens below that, near full width on phones.
   */
  sizes?: string;
  /**
   * Clip the entering van at the component's own edges (default). Pass false
   * only when an ancestor clips horizontally (e.g. a full-width hero with
   * `overflow-x: clip`), so the van enters from the viewport edge.
   */
  clip?: boolean;
  /** Drive in once on page load (silent; reduced motion: stays static). */
  autoPlay?: boolean;
  className?: string;
};

const defaultSizes = "(min-width: 80rem) 640px, (min-width: 64rem) 45vw, 92vw";

/**
 * A vehicle photo that drives in from the right when activated (click, tap,
 * Enter, Space). Static at rest; only the selected vehicle's images load.
 * Fluid: fills its parent's width at the vehicle's aspect ratio.
 */
export function VehicleDriveIn({
  vehicle = "transit",
  priority = false,
  labels,
  sizes = defaultSizes,
  clip = true,
  autoPlay = false,
  className,
}: VehicleDriveInProps) {
  const hintId = useId();
  const config = vehicles[vehicle];

  const motion = {
    "--vehicle-ratio": `${config.width} / ${config.height}`,
    "--drive-duration": `${driveIn.durationMs}ms`,
    "--drive-ease": driveIn.easing,
    "--drive-travel": driveIn.travel,
    "--wheel-spin": `${config.spinDegPerVehicleWidth * driveIn.travel}deg`,
  } as CSSProperties;

  return (
    <div className={className}>
      <div className={cx(styles.stage, clip && styles.clip)}>
        <DriveInButton
          label={labels.replay}
          describedBy={labels.hint ? hintId : undefined}
          style={motion}
          autoPlay={autoPlay}
        >
          <Image
            src={config.src}
            alt={labels.alt}
            width={config.width}
            height={config.height}
            sizes={sizes}
            preload={priority}
            className={styles.photo}
          />
          {config.wheels.flatMap((wheel) => {
            const placement = {
              left: `${wheel.leftPct}%`,
              top: `${wheel.topPct}%`,
              width: `${wheel.sizePct}%`,
              "--plane-rotate": `${wheel.planeRotateDeg}deg`,
              "--plane-scale": wheel.planeScaleX,
            } as CSSProperties;
            const layers = [
              { kind: "rim", src: wheel.rimSrc, className: styles.rim },
              { kind: "blur", src: wheel.blurSrc, className: styles.blur },
            ];
            return layers.map((layer) => (
              <span
                key={`${wheel.position}-${layer.kind}`}
                className={cx(styles.wheel, layer.className)}
                style={placement}
                aria-hidden="true"
              >
                {/* Already 2× masters, tiny: served as-is. */}
                <Image
                  src={layer.src}
                  alt=""
                  fill
                  unoptimized
                  className={styles.wheelImage}
                />
              </span>
            ));
          })}
        </DriveInButton>
      </div>
      {labels.hint ? (
        <p id={hintId} className="mt-1 text-center text-body-sm text-fg-muted">
          {labels.hint}
        </p>
      ) : null}
    </div>
  );
}
