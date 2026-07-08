import Spline from "@splinetool/react-spline/next";

/**
 * Fixed page backdrop: the Spline 3D scene rendered as a native in-page canvas
 * (not an iframe), so it reacts to the cursor and carries no embed badge.
 * Sits at z -10 with a black fallback and a faint scrim so overlaid text stays
 * readable. The canvas keeps its own pointer events; the page content uses a
 * fall-through (`main { pointer-events: none }` in globals.css) so mouse moves
 * over empty regions reach the scene.
 */
export default function Backdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black"
      aria-hidden="true"
    >
      <Spline
        scene="https://prod.spline.design/5ZqBrpTFywfotPEU/scene.splinecode"
        className="pointer-events-auto !absolute inset-0 !h-full !w-full"
      />
      {/* Legibility scrim — must not steal pointer events from the scene. */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(130% 100% at 50% 40%, transparent 55%, rgba(0,0,0,0.5) 100%)",
        }}
      />
    </div>
  );
}
