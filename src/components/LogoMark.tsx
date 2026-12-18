// The brand's mark: a moss circle with a lime ribbon turning around its axis, the left half fainter. Redrawn by eye from
// brand/DIMA_FINAL.pdf; the designer's vector file replaces it when it arrives.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="50" fill="#3C4927" />
      <g fill="#DFFF75">
        <path d="M50 16 C66 17 74 24 70 30 C66 36 56 36 50 35 Z" />
        <path d="M50 42 C66 42 76 48 73 55 C70 62 58 62 50 61 Z" />
        <path d="M50 68 C62 68 70 72 67 78 C64 84 56 84 50 84 Z" />
      </g>
      <g fill="#DFFF75" opacity="0.62">
        <path d="M50 16 C40 16 31 21 33 27 C35 33 44 35 50 35 Z" />
        <path d="M50 42 C36 42 26 47 28 54 C30 61 42 61 50 61 Z" />
        <path d="M50 68 C40 68 33 72 35 77 C37 83 45 84 50 84 Z" />
      </g>
      <line x1="50" y1="14" x2="50" y2="86" stroke="#DFFF75" strokeWidth="1.2" opacity="0.75" />
    </svg>
  );
}
