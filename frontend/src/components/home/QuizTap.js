"use client";
import { useEnquire } from "../Enquiry";
import { track } from "@/lib/leads";

// Any card or button that opens the booking studio with a head start.
export default function QuizTap({ preset = {}, className, children, label }) {
  const open = useEnquire();
  return (
    <button type="button" className={className} aria-label={label} onClick={() => { track("studio_tap", preset); open(preset); }}>
      {children}
    </button>
  );
}
