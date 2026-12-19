// Drawn characters, deliberately not likenesses: a stock face beside a client's name would pass for that client.
const looks = [
  { bg: "#ffd9c7", skin: "#f1c7a5", top: "#e4572e", extra: <path d="M13 17c2-9 20-9 22 0l-1 3c-6-4-14-4-20 0z" fill="#ffffff" /> },
  { bg: "#cfe6ff", skin: "#c98e64", top: "#0069c9", extra: <path d="M13 19c0-15 22-15 22 0l8 1v2H13z" fill="#0b1f3a" /> },
  { bg: "#d9f2df", skin: "#8d5a3b", top: "#1f8a5b", extra: <><circle cx="24" cy="9" r="5" fill="#1d130d" /><path d="M13 21c0-15 22-15 22 0-4-7-18-7-22 0z" fill="#1d130d" /></> },
  { bg: "#e9defc", skin: "#e8b48f", top: "#6b4bb8", extra: <><path d="M13 21c0-15 22-15 22 0-6-3-9-6-10-8-2 4-7 7-12 8z" fill="#5a3420" /><path d="M17 22h6v4h-6zM25 22h6v4h-6zM23 23h2" fill="none" stroke="#0b1220" strokeWidth="1.2" /></> },
];

export default function Avatar({ i }) {
  const l = looks[i % looks.length];
  return (
    <svg className="avatar" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill={l.bg} />
      <path d="M8 43c2-16 30-16 32 0-9 7-23 7-32 0z" fill={l.top} />
      <circle cx="24" cy="23" r="11" fill={l.skin} />
      <g fill="#0b1220"><circle cx="20" cy="24" r="1.4" /><circle cx="28" cy="24" r="1.4" /></g>
      <path d="M20 28.5q4 3.5 8 0" fill="none" stroke="#0b1220" strokeWidth="1.4" strokeLinecap="round" />
      {l.extra}
    </svg>
  );
}
