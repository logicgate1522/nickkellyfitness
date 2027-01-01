"use client";
import Link from "next/link";
import { useId, useState } from "react";
import { useCms } from "@/components/cms/useCms";
import { checkCoverage, towns, areaPath } from "@/lib/areas";
import { CTA } from "@/lib/cta";
import { EnquireButton } from "./Enquiry";
import Icon from "./Icon";

// ONE shared block, "coverage-checker" (the same words wherever the checker is shown). The place typed or tapped is
// the visitor's; the sentences around it are the block's, with the name set between its pieces.
const defaults = {
  label: "Do I come to you? Enter your town or postcode",
  placeholder: "e.g. Kilmington or DT7",
  check: "Check",
  quick: "Or tap yours",
  covered: "Yes, I cover ",
  coveredEnd: ".",
  coveredText: " Let's arrange your free call.",
  likely: " looks within reach.",
  likelyText: " I'll confirm the journey with you.",
  outside: " is outside my regular home-training area,",
  outsideText: " but I'd still love to help you through personalised online coaching.",
  unsure: "I'm not sure about ",
  unsureEnd: ".",
  unsureText: " Ask me and I'll check, or we can train online.",
  online: "Request online consultation",
  local: "Request local training",
  see: "See ",
  seeEnd: " coaching",
  cta: CTA,
  empty: "Please enter a town or postcode.",
};

// `quick` adds town names that can be tapped instead of typing.
export default function CoverageChecker({ quick = [] }) {
  const { data, hidden, E, editButton } = useCms("coverage-checker", defaults, { label: "Coverage checker", shared: true });
  const id = useId();
  const [value, setValue] = useState("");
  const [result, setResult] = useState(null);
  const near = result?.status === "covered" || result?.status === "likely";

  if (hidden) return null;
  return (
    <div className="checker">
      {editButton}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setResult(checkCoverage(value));
        }}
      >
        <label htmlFor={id}><E.Text path="label" /></label>
        <div className="checker-row">
          <Icon name="pin" />
          <input id={id} value={value} onChange={(e) => { setValue(e.target.value); setResult(null); }} placeholder={data.placeholder} autoComplete="postal-code" />
          <button className="btn btn-dark btn-sm"><E.Text path="check" /></button>
        </div>
      </form>
      {quick.length > 0 && (
        <div className="checker-quick">
          <span><E.Text path="quick" /></span>
          {quick.map((t, k) => <button key={k} type="button" aria-pressed={value === t} onClick={() => { setValue(t); setResult(checkCoverage(t)); }}>{t}</button>)}
        </div>
      )}
      <div aria-live="polite">
        {result && result.status !== "empty" && (
          <div className="checker-result" data-near={near}>
            <p>
              {result.status === "covered" && <><strong><E.Text path="covered" />{result.label}<E.Text path="coveredEnd" /></strong><E.Text path="coveredText" /></>}
              {result.status === "likely" && <><strong>{result.label}<E.Text path="likely" /></strong><E.Text path="likelyText" /></>}
              {result.status === "outside" && <><strong>{result.label}<E.Text path="outside" /></strong><E.Text path="outsideText" /></>}
              {result.status === "unsure" && <><strong><E.Text path="unsure" />{result.label}<E.Text path="unsureEnd" /></strong><E.Text path="unsureText" /></>}
            </p>
            <div className="checker-actions">
              <EnquireButton className="btn btn-primary btn-sm" train={result.status === "outside" ? "online" : "home"} town={result.label}>
                {result.status === "outside" ? <E.Text path="online" /> : <E.Text path="local" />}
              </EnquireButton>
              {result.status === "covered" && towns[result.hub.slug] && (
                <Link className="text-link" href={areaPath(result.hub.slug)}><E.Text path="see" />{result.hub.name}<E.Text path="seeEnd" /></Link>
              )}
              {result.status === "unsure" && <EnquireButton className="text-link" train="online"><E.Text path="cta" /></EnquireButton>}
            </div>
          </div>
        )}
        {result?.status === "empty" && <p className="field-error"><E.Text path="empty" /></p>}
      </div>
    </div>
  );
}
