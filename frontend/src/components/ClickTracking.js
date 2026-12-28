"use client";
import { useEffect } from "react";
import { track } from "@/lib/leads";

// Counts the actions that matter: consultation clicks, phone calls and emails. Sends to Google Tag Manager / GA4 when one is installed.
export default function ClickTracking() {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("tel:")) track("phone_click", { number: href.slice(4) });
      else if (href.startsWith("mailto:")) track("email_click");
      else if (href.startsWith("/book")) track("consultation_click", { from: window.location.pathname, label: (a.textContent || "").trim().slice(0, 60) });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
