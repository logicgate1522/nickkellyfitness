"use client";
import { useState } from "react";
import { track } from "@/lib/leads";

const options = ["Google search", "ChatGPT or other AI", "Facebook", "Instagram", "TikTok", "YouTube", "Recommendation", "Other"];

// Shown after a booking request: one tap to say where they found Nick.
export default function HeardFrom({ name = "" }) {
  const [picked, setPicked] = useState("");
  async function pick(found) {
    setPicked(found);
    track("heard_from", { found });
    try {
      await fetch(process.env.NEXT_PUBLIC_LEAD_ENDPOINT || "/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ followUp: true, name, found }) });
    } catch {}
  }
  return (
    <div className="hf" role="group" aria-label="How did you hear about us?">
      <p className="hf-q">{picked ? `Thanks, noted: ${picked}.` : "How did you hear about us?"} <em>{picked ? "Tap another to change." : "Optional"}</em></p>
      <div className="hf-chips">
        {options.map((o) => <button key={o} type="button" aria-pressed={picked === o} onClick={() => pick(o)}>{o}</button>)}
      </div>
    </div>
  );
}
