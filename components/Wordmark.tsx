type Props = {
  className?: string;
  /** single = one stretched line (header / desktop footer); stacked = two lines (mobile) */
  variant?: "single" | "stacked";
  label?: string;
};

const WIDE = '"ArchivoWide", system-ui, sans-serif';

/**
 * Text-based wordmark for "Shiv Interiors" in the site's stretched wide style.
 * Stacked variant keeps SHIV at natural width (centered) so short letters
 * are never over-stretched; INTERIORS fills the line with a mild stretch.
 * Swap for the official logo SVG when brand assets are available.
 */
export default function Wordmark({
  className = "",
  variant = "single",
  label = "Shiv Interiors",
}: Props) {
  if (variant === "stacked") {
    return (
      <svg
        viewBox="0 0 360 118"
        className={className}
        role="img"
        aria-label={label}
        fill="none"
      >
        <text
          x="180"
          y="52"
          textAnchor="middle"
          fontSize="56"
          fontWeight="900"
          fontFamily={WIDE}
          fill="currentColor"
        >
          SHIV
        </text>
        <text
          x="180"
          y="110"
          textAnchor="middle"
          textLength="344"
          lengthAdjust="spacingAndGlyphs"
          fontSize="56"
          fontWeight="900"
          fontFamily={WIDE}
          fill="currentColor"
        >
          INTERIORS
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 1620 100"
      className={className}
      role="img"
      aria-label={label}
      fill="none"
    >
      <text
        x="0"
        y="86"
        textLength="1620"
        lengthAdjust="spacingAndGlyphs"
        fontSize="98"
        fontWeight="900"
        fontFamily={WIDE}
        fill="currentColor"
      >
        SHIV INTERIORS
      </text>
    </svg>
  );
}
