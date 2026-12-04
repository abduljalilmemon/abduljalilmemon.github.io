/** One shared SVG gradient (the ContactButton colours) that Lucide icons can stroke with: color="url(#jay-grad)". */
export const GRAD = 'url(#jay-grad)';

export default function GradientDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        {/* userSpaceOnUse so straight horizontal/vertical strokes still get the gradient */}
        <linearGradient id="jay-grad" gradientUnits="userSpaceOnUse" x1="2" y1="4" x2="22" y2="20">
          <stop offset="7%" stopColor="#18011F" />
          <stop offset="37%" stopColor="#B600A8" />
          <stop offset="72%" stopColor="#7621B0" />
          <stop offset="100%" stopColor="#BE4C00" />
        </linearGradient>
      </defs>
    </svg>
  );
}
