"use client";

// The county filters as a plain row of tabs.
export default function RegionRoad({ tabs, region, onPick }) {
  return (
    <div className="rr rr-plain" role="tablist" aria-label="Region">
      {tabs.map(([id, name, count]) => (
        <button key={id} type="button" role="tab" aria-selected={region === id} onClick={() => onPick(id)}>
          <b>{count}</b>
          <span>{id === "all" ? "All towns" : name}</span>
        </button>
      ))}
    </div>
  );
}
