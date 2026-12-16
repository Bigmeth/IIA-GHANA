interface IIALogoProps {
  variant?: "dark" | "light"; // dark = for white backgrounds, light = for navy backgrounds
  size?: "sm" | "md" | "lg";
}

export default function IIALogo({ variant = "light", size = "md" }: IIALogoProps) {
  const scales = { sm: 0.65, md: 1, lg: 1.3 };
  const s = scales[size];

  const textPrimary  = variant === "dark" ? "#0D2B6E" : "#FFFFFF";
  const textSecondary= variant === "dark" ? "#1A5FA8" : "#7DAFCA";
  const textSub      = variant === "dark" ? "#111111" : "#FFFFFF";

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 * s, flexShrink: 0 }}>
      {/* â”€â”€ Globe / Shield SVG icon â”€â”€ */}
      <svg
        width={52 * s}
        height={56 * s}
        viewBox="0 0 52 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Blue curved bands — globe shape */}
        {/* Top band */}
        <path
          d="M8 10 C14 4, 32 2, 44 10 C38 14, 20 15, 8 10Z"
          fill="#1A5FA8"
        />
        {/* Upper-mid band */}
        <path
          d="M5 18 C10 13, 36 13, 46 19 C40 24, 12 24, 5 18Z"
          fill="#1A5FA8"
        />
        {/* Mid band — lime green */}
        <path
          d="M4 27 C8 21, 38 21, 48 27 C42 33, 10 33, 4 27Z"
          fill="#5BBF3E"
        />
        {/* Lower-mid band */}
        <path
          d="M6 36 C11 30, 38 30, 46 36 C40 42, 12 42, 6 36Z"
          fill="#1A5FA8"
        />
        {/* Bottom band — lime green */}
        <path
          d="M10 44 C16 39, 36 39, 42 44 C36 50, 18 50, 10 44Z"
          fill="#5BBF3E"
        />
        {/* Right accent block */}
        <rect x="38" y="14" width="10" height="6" rx="2" fill="#1A5FA8" transform="rotate(10 38 14)" />
      </svg>

      {/* â”€â”€ Text lockup â”€â”€ */}
      <div style={{ lineHeight: 1.1 }}>
        <div style={{
          fontSize: 13 * s,
          fontWeight: 400,
          color: textSub,
          letterSpacing: "0.01em",
          marginBottom: 1,
          opacity: variant === "dark" ? 1 : 0.9,
        }}>
          The Institute of
        </div>
        <div style={{
          fontSize: 15 * s,
          fontWeight: 800,
          color: textPrimary,
          letterSpacing: "-0.01em",
          lineHeight: 1.15,
        }}>
          Internal Auditors
        </div>
        <div style={{
          fontSize: 13 * s,
          fontWeight: 600,
          color: textSecondary,
          fontStyle: "italic",
          marginTop: 2,
          letterSpacing: "0.01em",
        }}>
          Ghana
        </div>
      </div>
    </div>
  );
}
