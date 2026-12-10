import { useLayoutEffect, useRef } from "react";
import type { CSSProperties } from "react";

const faces = ["6", "7", "", "", "", "", "", ""];

export default function YearCounter({ index, run, duration }: { index: number; run: number; duration: number }) {
  const drum = useRef<HTMLDivElement>(null);
  const cover = index === 0;
  const target = cover || index >= 7 ? 45 : 0;

  useLayoutEffect(() => {
    const element = drum.current;
    if (!element) return;

    const from = cover ? "rotateX(0deg)" : getComputedStyle(element).transform;
    element.getAnimations().forEach((animation) => animation.cancel());
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animation = element.animate(
      [{ transform: from }, { transform: `rotateX(${target}deg)` }],
      {
        duration: cover ? 4300 : duration,
        delay: cover ? 1150 : 0,
        easing: "cubic-bezier(0.55, 0.06, 0.22, 1)",
        fill: "both",
      },
    );
    // The underlying transform already matches the end of the move.
    animation.onfinish = () => animation.cancel();
  }, [cover, duration, index, run, target]);

  return (
    <div className="shared-year" data-object="!!Report-year" aria-hidden="true">
      <span className="year-prefix" data-prefix="202"><span>202</span></span>
      <div className="year-housing">
        <div className="year-window">
          <div className="year-perspective">
            <div ref={drum} className="year-drum" style={{ "--year-turn": `${target}deg` } as CSSProperties}>
              {faces.map((digit, index) => (
                <div className="year-face" key={index} data-digit={digit} style={{ "--face-turn": `${index * -45}deg` } as CSSProperties}>
                  <span>{digit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
