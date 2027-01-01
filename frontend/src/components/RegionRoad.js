"use client";

// The county filters as a plain row of tabs. `all` is the caller's words for the first tab (its block's own node).
export default function RegionRoad({ tabs, region, onPick, all }) {
  return (
    <div className="rr rr-plain" role="tablist" aria-label="Region">
      {tabs.map(([id, name, count], k) => (
        <button key={k} type="button" role="tab" aria-selected={region === id} onClick={() => onPick(id)}>
          <b>{count}</b>
          <span>{id === "all" ? all : name}</span>
        </button>
      ))}
    </div>
  );
}
