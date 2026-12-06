/**
 * The clinic's mark: a goniometer at 120° — half-circle scale, fixed arm, the moving arm raised in
 * the accent. Decorative (the name beside it is the text).
 */
export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false">
      <path d="M3 22a13 13 0 0 1 26 0" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M16 22h13.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path className="mark__arm" d="M16 22 9.25 10.3" fill="none" strokeWidth="2.75" strokeLinecap="round" />
      <circle cx="16" cy="22" r="2.4" fill="currentColor" />
    </svg>
  );
}
