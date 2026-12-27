/** Decorative: a rising staircase with a flag, a graduation cap and sparkles. */
export function CtaIllustration({ className }: { className?: string }) {
  const spark = (x: number, y: number, s: number) => <path key={`${x}${y}`} d={`M${x} ${y - s}L${x + s / 3} ${y - s / 3}L${x + s} ${y}L${x + s / 3} ${y + s / 3}L${x} ${y + s}L${x - s / 3} ${y + s / 3}L${x - s} ${y}L${x - s / 3} ${y - s / 3}Z`} fill="#ffd1ad" />;
  return (
    <svg viewBox="0 0 360 260" role="presentation" aria-hidden className={className}>
      <circle cx="180" cy="140" r="118" fill="#fff" fillOpacity=".07" />
      <circle cx="180" cy="140" r="78" fill="#fff" fillOpacity=".07" />
      <path d="M40 232 C 110 220, 150 170, 214 120" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" />
      <rect x="60" y="188" width="76" height="52" rx="10" fill="#fff" fillOpacity=".16" />
      <rect x="136" y="148" width="76" height="92" rx="10" fill="#fff" fillOpacity=".26" />
      <rect x="212" y="104" width="76" height="136" rx="10" fill="#f47721" />
      <path d="M250 104V54" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <path d="M252 56 L286 68 L252 80Z" fill="#fbe9dc" />
      <g transform="translate(72 70) rotate(-10)">
        <path d="M0 24 L48 4 L96 24 L48 44Z" fill="#fff" />
        <path d="M22 36 V58 C 22 66, 74 66, 74 58 V36 L48 46Z" fill="#fbe9dc" />
        <path d="M88 27 V54" stroke="#f47721" strokeWidth="3" strokeLinecap="round" />
        <circle cx="88" cy="58" r="4" fill="#f47721" />
      </g>
      {spark(40, 80, 12)}{spark(318, 120, 10)}{spark(300, 36, 8)}{spark(120, 24, 7)}
    </svg>
  );
}
