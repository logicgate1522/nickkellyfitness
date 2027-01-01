"use client";

import { createContext, useContext } from "react";

// The contact channels the owner publishes (Settings → Your business, SiteSettings.contact — R27), for client
// components such as the enquiry form's error line. An empty field is a channel that appears nowhere.
const SiteContactContext = createContext({});

export function SiteContactProvider({ contact, children }) {
  return <SiteContactContext.Provider value={contact || {}}>{children}</SiteContactContext.Provider>;
}

export const useSiteContact = () => useContext(SiteContactContext);
