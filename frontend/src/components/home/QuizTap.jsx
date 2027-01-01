"use client";
import { useEnquire } from "../Enquiry";

// Any card or button that opens the booking studio with a head start (clicks are recorded by the kit's trackCapture).
export default function QuizTap({ preset = {}, className, children, label }) {
  const open = useEnquire();
  return (
    <button type="button" className={className} aria-label={label} onClick={() => open(preset)}>
      {children}
    </button>
  );
}
