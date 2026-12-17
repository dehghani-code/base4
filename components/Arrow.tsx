export default function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 18 10"
      width="18"
      height="10"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M0 5h16.4M12.6 1.2 16.6 5l-4 3.8"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}
