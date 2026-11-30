export default function LatticeCorner({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M2 38V2h36" />
      <path d="M2 12L12 2M2 22L22 2M2 32L32 2" />
      <path d="M12 38L38 12M22 38L38 22M32 38L38 32" opacity="0.5" />
    </svg>
  );
}