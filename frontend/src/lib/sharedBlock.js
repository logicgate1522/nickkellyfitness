"use client";

import { useMemo } from "react";

import { useCmsInitial } from "@/components/cms/CmsDataProvider";
import { isEmpty, mergeDefaults } from "@/lib/api";
import { stripHidden } from "@/lib/visibility";

/* Display-only read of a block that another component owns and edits (useCms): its published words over the
   same defaults, hidden items removed. A block is edited by exactly ONE component on a page (two live copies
   of one block would overwrite each other's drafts); everything else that shows the same facts (the price
   cards in the home hero, a quoted testimonial) reads them with this. The page lists the block in
   <CmsSection names>, so nothing is fetched in the browser. */
export function useSharedBlock(name, defaults) {
  const published = useCmsInitial(name);
  return useMemo(() => stripHidden(mergeDefaults(defaults, isEmpty(published) ? undefined : published)), [defaults, published]);
}
