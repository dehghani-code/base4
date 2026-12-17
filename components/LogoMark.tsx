export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="1" y="1" width="30" height="30" stroke="currentColor" strokeWidth="1" />
      <path d="M8 30V12.5L16 7l8 5.5V30" stroke="currentColor" strokeWidth="1" />
      <path d="M16 7V1" stroke="currentColor" strokeWidth="1" />
      <path d="M12 30V18h8v12" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
