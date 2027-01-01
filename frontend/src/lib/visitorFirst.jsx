"use client";

import { Fragment, useEffect, useMemo, useState } from "react";

import { getPath } from "@/lib/api";
import { useCmsInitial } from "@/components/cms/CmsDataProvider";
import { useSharedBlock } from "@/lib/sharedBlock";
import { isHidden } from "@/lib/visibility";

/* Hydration guard for blocks inside a <Suspense> boundary that hydrates late (the header menus, the footer form,
   the mobile bar: they stream after the page). On a heavy page the editor's session can arrive before such a
   boundary hydrates, and its editable markup would then differ from the server HTML (a hydration error).
   useVisitorFirst() gives the block's FIRST render exactly what a visitor gets (the published words through the
   same visitor output as the kit's E primitives) and the live, editable block from the moment it has hydrated.
   Visitors see no difference at all. */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}

function lines(text) {
  return String(text).split("\n").map((line, index) => (
    <Fragment key={index}>
      {index > 0 ? <br /> : null}
      {line}
    </Fragment>
  ));
}

// The kit's E primitives as they render for visitors (components/cms/inline.jsx with editing off).
export function visitorPrimitives(data) {
  return {
    Text({ path, multiline = false }) {
      const raw = getPath(data, path);
      const value = raw === undefined || raw === null ? "" : String(raw);
      return multiline && value.includes("\n") ? lines(value) : value;
    },
    Image: () => null,
    Add: () => null,
    Link: () => null,
    Item: ({ path, index }) => <span hidden data-track-item={`${path}.${index}`} />,
  };
}

// `live` is the block's useCms() result; `name` / `defaults` the same as passed to it.
export function useVisitorFirst(name, defaults, live) {
  const hydrated = useHydrated();
  const published = useSharedBlock(name, defaults);
  const blockHidden = isHidden(useCmsInitial(name));
  const E = useMemo(() => visitorPrimitives(published), [published]);
  if (hydrated) return live;
  return { ...live, data: published, E, editMode: false, hidden: blockHidden, editButton: <span hidden data-track-block={name} /> };
}
