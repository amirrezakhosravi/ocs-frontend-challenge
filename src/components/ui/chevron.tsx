export function Chevron({ direction = "left" }: { direction?: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      className={`chevron chevron--${direction}`}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path d="m14.5 4.5-7 7.5 7 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
