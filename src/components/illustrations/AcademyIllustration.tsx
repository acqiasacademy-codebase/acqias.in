/**
 * Original flat-vector illustration for the About section.
 * The limited palette uses ACQ blue with warm gold, coral and teal accents.
 */
export function AcademyIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 360"
      role="img"
      aria-label="Illustration of an aspirant studying, books and an academic pathway"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Soft, solid-colour backdrop */}
      <path
        d="M86 294C37 258 37 169 78 101C112 46 198 24 281 39C366 55 454 98 470 178C487 262 408 321 321 332C232 344 137 331 86 294Z"
        fill="#EAF1F6"
      />
      <circle cx="400" cy="83" r="39" fill="#F5C66E" />
      <circle cx="400" cy="83" r="25" fill="#F9DDA5" />

      {/* Academic arch and building */}
      <path d="M188 273V145C188 89 233 44 289 44C345 44 390 89 390 145V273H188Z" fill="#D2E4F0" />
      <path d="M211 273V149C211 105 246 70 289 70C332 70 367 105 367 149V273H211Z" fill="#FFFDF9" stroke="#0A3A6E" strokeWidth="3" />
      <path d="M233 272V157C233 125 258 100 289 100C320 100 345 125 345 157V272" fill="#F3F0E8" />
      <path d="M221 273H357" stroke="#0A3A6E" strokeWidth="4" strokeLinecap="round" />
      <path d="M239 273V183M289 273V157M339 273V183" stroke="#79A9C9" strokeWidth="10" strokeLinecap="round" />
      <path d="M229 183H349" stroke="#0A3A6E" strokeWidth="3" strokeLinecap="round" />
      <path d="M216 145L289 92L362 145" stroke="#0A3A6E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M273 124H305V151H273V124Z" fill="#F2B94F" />
      <path d="M286 124V151" stroke="#FFFDF9" strokeWidth="2" />

      {/* Pathway dots leading towards the academy */}
      <path d="M151 283C178 264 191 250 214 239" stroke="#E87D68" strokeWidth="3" strokeLinecap="round" strokeDasharray="3 10" />
      <circle cx="160" cy="275" r="6" fill="#E87D68" />
      <circle cx="183" cy="258" r="4" fill="#F2B94F" />

      {/* Open book */}
      <path d="M45 257C78 244 109 247 137 263V319C109 303 78 300 45 313V257Z" fill="#FFFFFF" stroke="#0A3A6E" strokeWidth="3" strokeLinejoin="round" />
      <path d="M137 263C164 247 194 244 226 257V313C194 300 164 303 137 319V263Z" fill="#D9EAF3" stroke="#0A3A6E" strokeWidth="3" strokeLinejoin="round" />
      <path d="M137 264V319" stroke="#0A3A6E" strokeWidth="3" />
      <path d="M65 272C85 266 104 269 119 276M65 286C86 280 103 284 119 291M155 276C174 268 194 266 209 272M155 291C174 284 194 281 209 286" stroke="#78A9C8" strokeWidth="3" strokeLinecap="round" />
      <path d="M111 252L119 241L127 253" fill="#E87D68" />

      {/* Study desk and aspirant */}
      <path d="M300 292H459" stroke="#0A3A6E" strokeWidth="5" strokeLinecap="round" />
      <path d="M326 292V326M437 292V326" stroke="#0A3A6E" strokeWidth="5" strokeLinecap="round" />
      <path d="M353 203C353 187 366 174 382 174C398 174 411 187 411 203V225H353V203Z" fill="#E87D68" />
      <circle cx="382" cy="162" r="17" fill="#C9855E" />
      <path d="M365 161C365 145 376 137 389 141C398 144 402 151 399 161C391 155 380 154 365 161Z" fill="#263C50" />
      <path d="M365 218L343 248L372 265L394 242L411 261L431 244L410 216" fill="#0A3A6E" />
      <path d="M347 247L328 270M429 244L445 267" stroke="#C9855E" strokeWidth="8" strokeLinecap="round" />
      <path d="M354 269L365 279M416 269L405 279" stroke="#F2B94F" strokeWidth="8" strokeLinecap="round" />
      <path d="M328 278H446" stroke="#0A3A6E" strokeWidth="4" strokeLinecap="round" />
      <path d="M365 232L382 240L398 231" stroke="#F9DDA5" strokeWidth="3" strokeLinecap="round" />

      {/* Notes, pen and small plant */}
      <rect x="298" y="265" width="42" height="25" rx="4" fill="#F5C66E" stroke="#0A3A6E" strokeWidth="2" />
      <path d="M306 273H332M306 281H326" stroke="#0A3A6E" strokeWidth="2" strokeLinecap="round" />
      <path d="M457 291V255" stroke="#287E68" strokeWidth="4" strokeLinecap="round" />
      <path d="M457 269C438 263 435 251 440 244C452 246 459 256 457 269Z" fill="#62B69A" />
      <path d="M457 278C474 270 484 276 484 286C472 292 462 288 457 278Z" fill="#287E68" />
      <path d="M442 292H472" stroke="#0A3A6E" strokeWidth="4" strokeLinecap="round" />

      {/* Small celebratory details */}
      <path d="M113 104L119 119L134 125L119 131L113 147L107 131L92 125L107 119L113 104Z" fill="#F2B94F" />
      <path d="M447 145L451 155L461 159L451 163L447 173L443 163L433 159L443 155L447 145Z" fill="#E87D68" />
      <circle cx="163" cy="124" r="6" fill="#62B69A" />
      <circle cx="481" cy="211" r="5" fill="#78A9C8" />
    </svg>
  );
}
