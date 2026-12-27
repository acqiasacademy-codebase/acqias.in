/** Decorative line-art students standing on the CTA panel. Colours come from the palette tokens. */
const v = (name: string) => `var(--color-${name})`;
const people: [number, number, string, string, boolean][] = [
  [60, 1, "background-primary-default", "text-primary", true], [150, 0.92, "accent-600", "text-primary", false], [240, 1.05, "accent-100", "accent-800", false],
  [330, 0.95, "background-primary-default", "text-primary", true], [420, 1, "accent-50", "text-primary", false], [510, 1.06, "accent-500", "text-primary", false],
  [600, 0.93, "background-primary-default", "accent-800", true], [690, 1, "accent-200", "text-primary", false], [780, 0.97, "accent-100", "text-primary", false], [870, 1.03, "background-primary-default", "text-primary", true],
];

export function StudentsRow({ className }: { className?: string }) {
  const ink = v("text-primary");
  return (
    <svg viewBox="0 0 960 150" role="presentation" aria-hidden className={className}>
      {people.map(([x, s, shirt, hair, book]) => (
        <g key={x} transform={`translate(${x} 150) scale(${s})`} style={{ stroke: ink }} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-12" y="-54" width="10" height="54" rx="4" style={{ fill: ink }} />
          <rect x="2" y="-54" width="10" height="54" rx="4" style={{ fill: ink }} />
          <rect x="-18" y="-102" width="36" height="52" rx="13" style={{ fill: v(shirt) }} />
          <path d="M-18 -92 q-9 22 -5 42 M18 -92 q9 22 5 42" fill="none" />
          <circle cx="0" cy="-120" r="16" style={{ fill: v("background-primary-default") }} />
          <path d="M-16 -122 a16 16 0 0 1 32 0 q-16 -7 -32 0Z" style={{ fill: v(hair) }} />
          {book && <rect x="-13" y="-72" width="26" height="17" rx="3" style={{ fill: v("accent-50") }} />}
        </g>
      ))}
    </svg>
  );
}
