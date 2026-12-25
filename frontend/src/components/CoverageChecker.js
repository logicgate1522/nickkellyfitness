"use client";
import Link from "next/link";
import { useId, useState } from "react";
import { checkCoverage, towns, areaPath } from "@/lib/areas";
import { EnquireButton } from "./Enquiry";
import Icon from "./Icon";

// `quick` adds town names that can be tapped instead of typing.
export default function CoverageChecker({ quick = [] }) {
  const id = useId();
  const [value, setValue] = useState("");
  const [result, setResult] = useState(null);
  const near = result?.status === "covered" || result?.status === "likely";

  return (
    <div className="checker">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setResult(checkCoverage(value));
        }}
      >
        <label htmlFor={id}>Do I come to you? Enter your town or postcode</label>
        <div className="checker-row">
          <Icon name="pin" />
          <input id={id} value={value} onChange={(e) => { setValue(e.target.value); setResult(null); }} placeholder="e.g. Kilmington or DT7" autoComplete="postal-code" />
          <button className="btn btn-dark btn-sm">Check</button>
        </div>
      </form>
      {quick.length > 0 && (
        <div className="checker-quick">
          <span>Or tap yours</span>
          {quick.map((t) => <button key={t} type="button" aria-pressed={value === t} onClick={() => { setValue(t); setResult(checkCoverage(t)); }}>{t}</button>)}
        </div>
      )}
      <div aria-live="polite">
        {result && result.status !== "empty" && (
          <div className="checker-result" data-near={near}>
            <p>
              {result.status === "covered" && <><strong>Yes, I cover {result.label}.</strong> Let&apos;s arrange your free call.</>}
              {result.status === "likely" && <><strong>{result.label} looks within reach.</strong> I&apos;ll confirm the journey with you.</>}
              {result.status === "outside" && <><strong>{result.label} is outside my regular home-training area,</strong> but I&apos;d still love to help you through personalised online coaching.</>}
              {result.status === "unsure" && <><strong>I&apos;m not sure about {result.label}.</strong> Ask me and I&apos;ll check, or we can train online.</>}
            </p>
            <div className="checker-actions">
              <EnquireButton className="btn btn-primary btn-sm" train={result.status === "outside" ? "online" : "home"} town={result.label}>
                {result.status === "outside" ? "Request online consultation" : "Request local training"}
              </EnquireButton>
              {result.status === "covered" && towns[result.hub.slug] && (
                <Link className="text-link" href={areaPath(result.hub.slug)}>See {result.hub.name} coaching</Link>
              )}
              {result.status === "unsure" && <EnquireButton className="text-link" train="online">Book a free consultation</EnquireButton>}
            </div>
          </div>
        )}
        {result?.status === "empty" && <p className="field-error">Please enter a town or postcode.</p>}
      </div>
    </div>
  );
}
