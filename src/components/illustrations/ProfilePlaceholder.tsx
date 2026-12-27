/** Original neutral profile artwork used until approved portraits are supplied. */
export function ProfilePlaceholder({
  className,
  variant = "student",
  index = 0,
}: {
  className?: string;
  variant?: "student" | "faculty";
  index?: number;
}) {
  const tones = ["#e9e7e1", "#efeee9", "#e3e5e5", "#ece9e2"];
  const tone = tones[index % tones.length] ?? tones[0];
  const isFaculty = variant === "faculty";

  return (
    <svg viewBox="0 0 180 180" aria-hidden="true" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="180" height="180" rx="28" fill={tone} />
      <circle cx="90" cy="76" r="48" fill="#ffffff" fillOpacity=".65" />
      <path d="M32 180C36 142 58 121 90 121C122 121 144 142 148 180H32Z" fill={isFaculty ? "#35424e" : "#53616c"} />
      <path d="M63 76C63 55 75 42 91 42C108 42 118 56 118 76C118 97 105 112 90 112C75 112 63 96 63 76Z" fill="#d9aa8c" />
      <path d={isFaculty ? "M63 74C62 48 76 35 94 36C114 37 124 54 117 78C111 65 104 58 92 57C82 57 72 63 63 74Z" : "M63 73C62 53 75 39 91 39C108 39 119 53 117 73C106 63 98 59 88 60C79 61 71 66 63 73Z"} fill="#303943" />
      <path d="M75 125L90 144L105 125" stroke="#f8f7f4" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M78 87H84M96 87H102" stroke="#303943" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M85 101C88 104 93 104 96 101" stroke="#95604f" strokeWidth="2" strokeLinecap="round" />
      <path d="M90 13V25M84 19H96" stroke="#0058a8" strokeWidth="2" strokeLinecap="round" opacity=".8" />
    </svg>
  );
}
