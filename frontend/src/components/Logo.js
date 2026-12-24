export function Mark({ size = 44 }) {
  return (
    <svg width={size * 1.3} height={size} viewBox="0 0 130 100" aria-hidden="true">
      <path fill="#0b1b33" d="M4 14h20l30 42V14h18v72H53L22 43v43H4z" />
      <path fill="#008cff" d="M78 14h18v30l19-30h22L111 52l27 34h-23L96 60v26H78z" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="logo">
      <Mark />
      <span className="logo-text">
        <strong>NICK KELLY</strong>
        <em>FITNESS</em>
      </span>
    </span>
  );
}
