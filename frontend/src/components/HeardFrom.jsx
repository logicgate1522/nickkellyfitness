"use client";
import { useState } from "react";
import { ENQUIRY_BLOCK, enquiryDefaults, heardFromOptions } from "@/lib/blocks/enquiry";
import { followUpForm } from "@/lib/forms";
import { useSharedBlock } from "@/lib/sharedBlock";

// Shown after a booking request: one tap to say where they found Nick. The request is already stored; this only
// adds the answer to it (followUpForm → the form definition's `heard_from` field, followUp: true). The options are
// that field's (the enquiry form's definition); the words come from the thank-you block (`data`, with E).
export default function HeardFrom({ data, form = "enquiry", eventId = "" }) {
  const { E } = data;
  const definition = useSharedBlock(ENQUIRY_BLOCK, enquiryDefaults);
  const options = definition.fields.find((f) => f.name === "heard_from")?.options || heardFromOptions;
  const [picked, setPicked] = useState("");
  function pick(found) {
    setPicked(found);
    followUpForm(form, eventId, { heard_from: found });
  }
  return (
    <div className="hf" role="group" aria-label={data.hfQuestion}>
      <p className="hf-q">{picked ? <><E.Text path="hfThanks" /> {picked}.</> : <E.Text path="hfQuestion" />} <em>{picked ? <E.Text path="hfChange" /> : <E.Text path="hfOptional" />}</em></p>
      <div className="hf-chips">
        {options.map((o, i) => <button key={i} type="button" aria-pressed={picked === o} onClick={() => pick(o)}>{o}</button>)}
      </div>
    </div>
  );
}
