// The brand's mark: a moss circle and a lime ribbon turning around its axis. The shapes are the vector paths of the
// brand book (brand/DIMA_FINAL.pdf, page 1), moved into a 100×100 box around the circle: six parts of the ribbon in
// solid lime at the book's own opacities, painted in its order, and the axis on top.
const RIBBON = [
  { d: "M46.5 91.22L46.48 53.66C33.75 58.58 21.71 64.14 21.64 71.49C21.59 77.95 39.45 91.46 46.5 91.22Z", opacity: 0.5 },
  { d: "M22.95 74.56C23.19 80.76 39.59 90.89 46.5 91.22L46.49 66.6C34.89 68.54 22.8 70.63 22.95 74.56Z", opacity: 0.8 },
  { d: "M23.2 36.86C23.16 40.7 34.59 46.27 46.48 48.01L46.47 28.12C35.17 28.14 23.23 32.9 23.2 36.86Z", opacity: 0.5 },
  { d: "M62.38 19.27C62.42 14.81 55.27 8.53 45.96 8.8L45.91 28.12C57.13 28.21 62.34 23.13 62.38 19.27Z", opacity: 0.8 },
  { d: "M69.82 59.07C69.85 55.32 58.17 50.01 45.94 47.93L45.93 66.67C57.73 64.7 69.79 62.81 69.82 59.07Z", opacity: 0.8 },
  { d: "M78.17 35.23C78.23 27.76 61.23 21.18 45.96 14.6L45.93 53.87C61.17 47.97 78.1 42.67 78.17 35.23Z", opacity: 0.5 },
  { d: "M46.5 91.22L46.45 8.76C46.29 8.77 46.12 8.79 45.96 8.8L45.91 91.26C46.11 91.25 46.3 91.23 46.5 91.22Z", opacity: 0.5 },
] as const;

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="50" fill="#3C4927" />
      {RIBBON.map((part) => (
        <path key={part.d} d={part.d} fill="#DFFF75" fillOpacity={part.opacity} />
      ))}
    </svg>
  );
}
