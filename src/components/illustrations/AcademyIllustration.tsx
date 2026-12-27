const styles = `
.acq-float { animation: acq-float 5s ease-in-out infinite; }
.acq-drift { animation: acq-drift 7s ease-in-out infinite alternate; }
.acq-flag { transform-box: fill-box; transform-origin: left center; animation: acq-wave 2.4s ease-in-out infinite alternate; }
.acq-path { animation: acq-flow 1.6s linear infinite; }
.acq-hand { transform-origin: 160px 112px; animation: acq-spin 12s linear infinite; }
.acq-twinkle { transform-box: fill-box; transform-origin: center; animation: acq-twinkle 3s ease-in-out infinite; }
.acq-ring { transform-box: fill-box; transform-origin: center; animation: acq-ring 4.5s ease-out infinite both; }
@keyframes acq-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
@keyframes acq-drift { from { transform: translateX(-6px); } to { transform: translateX(10px); } }
@keyframes acq-wave { from { transform: skewY(-6deg) scaleX(1); } to { transform: skewY(6deg) scaleX(0.9); } }
@keyframes acq-flow { to { stroke-dashoffset: -20; } }
@keyframes acq-spin { to { transform: rotate(360deg); } }
@keyframes acq-twinkle { 0%, 100% { transform: scale(0.6); opacity: 0.35; } 50% { transform: scale(1); opacity: 1; } }
@keyframes acq-ring { 0% { transform: scale(1); opacity: 0.7; } 35%, 100% { transform: scale(1.6); opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .acq-float, .acq-drift, .acq-flag, .acq-path, .acq-hand, .acq-twinkle, .acq-ring { animation: none; }
  .acq-ring { opacity: 0; }
}
`;

// Illustration palette: change the colours here.
const c = {
  brand: "var(--about-accent, #1d4ed8)",
  sky: "#38bdf8",
  violet: "#7c5cfc",
  coral: "#fb7185",
  ink: "#1e2a4a",
  paper: "#ffffff",
  mist: "#e8efff",
};

const sparkle = "M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z";

export function AcademyIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 260" fill="none" aria-hidden="true" className={className}>
      <style>{styles}</style>

      {/* Sky */}
      <circle cx="160" cy="132" r="108" fill={c.mist} />
      <g className="acq-drift" fill={c.paper}>
        <path d="M58 104 a12 12 0 0 1 12-12 a16 16 0 0 1 30 2 a10 10 0 0 1 2 20 H68 a10 10 0 0 1-10-10Z" />
        <path d="M224 122 a9 9 0 0 1 9-9 a12 12 0 0 1 22 2 a8 8 0 0 1 1 15 H231 a8 8 0 0 1-7-8Z" />
      </g>

      {/* Journey path */}
      <path className="acq-path" d="M46 154 C40 72 92 34 160 34 C228 34 280 72 274 154" stroke={c.violet} strokeWidth="2" strokeDasharray="4 6" strokeLinecap="round" />

      {/* Flag */}
      <path d="M160 92 V56" stroke={c.ink} strokeWidth="2.5" strokeLinecap="round" />
      <path className="acq-flag" d="M161 57 H188 L182 65 L188 73 H161 Z" fill={c.coral} />

      {/* Building */}
      <g stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round">
        <path d="M86 136 L160 88 L234 136 Z" fill={c.brand} />
        <path d="M94 136 H226 V214 H94 Z" fill={c.paper} />
        <path d="M90 136 H230 V148 H90 Z" fill={c.sky} />
        <path d="M104 148 H116 V214 H104 Z M129 148 H141 V214 H129 Z M179 148 H191 V214 H179 Z M204 148 H216 V214 H204 Z" fill={c.mist} />
        <path d="M148 214 V180 a12 12 0 0 1 24 0 V214 Z" fill={c.violet} />
        <path d="M84 214 H236 V224 H84 Z M72 224 H248 V234 H72 Z" fill={c.paper} />
      </g>

      {/* Clock */}
      <circle cx="160" cy="112" r="12" fill={c.paper} stroke={c.ink} strokeWidth="2.5" />
      <path className="acq-hand" d="M160 112 V104" stroke={c.coral} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M160 112 H166" stroke={c.ink} strokeWidth="2.5" strokeLinecap="round" />

      {/* Stage 1: Prelims (book) */}
      <circle className="acq-ring" cx="46" cy="154" r="20" stroke={c.sky} strokeWidth="2" />
      <circle cx="46" cy="154" r="20" fill={c.sky} />
      <path d="M46 148 C42 145 38 145 35 146 V161 C38 160 42 160 46 163 C50 160 54 160 57 161 V146 C54 145 50 145 46 148 Z M46 148 V163" stroke={c.paper} strokeWidth="2" strokeLinejoin="round" />

      {/* Stage 2: Mains (pen) */}
      <circle className="acq-ring" cx="160" cy="34" r="20" stroke={c.violet} strokeWidth="2" style={{ animationDelay: "1.5s" }} />
      <circle cx="160" cy="34" r="20" fill={c.violet} />
      <path d="M151 43 L153 36 L165 24 L170 29 L158 41 Z M162 27 L167 32" stroke={c.paper} strokeWidth="2" strokeLinejoin="round" />

      {/* Stage 3: Interview (speech bubble) */}
      <circle className="acq-ring" cx="274" cy="154" r="20" stroke={c.coral} strokeWidth="2" style={{ animationDelay: "3s" }} />
      <circle cx="274" cy="154" r="20" fill={c.coral} />
      <path d="M263 146 H285 V160 H272 L266 165 V160 H263 Z M269 153 H279" stroke={c.paper} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />

      {/* Books */}
      <g stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round">
        <path d="M28 220 H86 V234 H28 Z" fill={c.violet} />
        <path d="M34 207 H82 V220 H34 Z" fill={c.coral} />
        <path d="M30 194 H76 V207 H30 Z" fill={c.sky} />
        <path d="M38 194 V207 M44 207 V220 M38 220 V234" />
      </g>

      {/* Graduation cap */}
      <g className="acq-float">
        <g stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M243 58 V70 C252 77 268 77 277 70 V58" fill={c.brand} />
          <path d="M232 52 L260 40 L288 52 L260 64 Z" fill={c.ink} />
          <path d="M288 52 V72" stroke={c.coral} />
        </g>
        <circle cx="288" cy="74" r="4" fill={c.coral} />
      </g>

      {/* Certificate */}
      <g className="acq-float" style={{ animationDelay: "-2.5s" }}>
        <g stroke={c.ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M244 194 H292 V230 H244 Z" fill={c.paper} />
          <path d="M253 204 H283 M253 212 H272" stroke={c.brand} />
          <path d="M278 224 L274 240 L281 236 L287 240 L284 224" fill={c.coral} />
          <circle cx="281" cy="221" r="7" fill={c.violet} />
        </g>
      </g>

      {/* Sparkles */}
      <g transform="translate(92 50)"><path className="acq-twinkle" d={sparkle} fill={c.coral} /></g>
      <g transform="translate(222 26)"><path className="acq-twinkle" d={sparkle} fill={c.sky} style={{ animationDelay: "-1s" }} /></g>
      <g transform="translate(26 108)"><path className="acq-twinkle" d={sparkle} fill={c.violet} style={{ animationDelay: "-2s" }} /></g>

      {/* Ground */}
      <path d="M20 235 H300" stroke={c.ink} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}